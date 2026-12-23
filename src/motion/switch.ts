/**
 * Touch follows the grab. A pointer moves the lens between stops.
 * Only release commits a choice. A tap carries the lifted lens to the other side.
 */

import { clamp } from "../core/geometry";
import { rubberBand } from "../core/rubber-band";
import { createSpring, saveSprings, springSet, springTo, stepSpring } from "../core/spring";
import { thumb as config } from "./constants";
import { createThumbMachine } from "./thumb";
import type { ThumbFrame } from "./thumb";

export interface SwitchLayout {
  /** The switch's width, px. */
  readonly width: number;
  /** How far the thumb travels from off to on, px. */
  readonly travel: number;
  readonly rtl: boolean;
  readonly thumbSize?: { width: number; height: number };
}

export interface SwitchFrame extends ThumbFrame {
  /** 0 off, 1 on, with a little elastic travel past each end. */
  readonly position: number;
  /** The thumb's offset from its off place, px (negative in right-to-left). */
  readonly offset: number;
  /** The side to show as chosen: where a drag would land, else the checked state. */
  readonly on: boolean;
  readonly well: number;
}

export interface SwitchMachine {
  layout(layout: SwitchLayout): void;
  /** The checked state from outside. Animated unless `animate` is false. */
  setChecked(checked: boolean, animate?: boolean): void;
  /** A press at `x` (px from the switch's left edge). */
  press(x: number, now: number, touch?: boolean): void;
  drag(x: number): void;
  /**
   * The press ended. With `commit`, returns the state the switch lands on: a drag lands on the
   * side it was taken toward, a tap toggles. Without, it returns to the current state and returns null.
   */
  release(commit: boolean, now: number, inside?: boolean): boolean | null;
  advance(dt: number, now: number): SwitchFrame;
  readonly pressed: boolean;
  /** Changes whenever input changes where the motion is heading. */
  readonly revision: number;
  /** Remember the motion as it is; the returned function puts it back (see `forecast`). */
  save(): () => void;
}

export function createSwitchMachine(
  checked: boolean,
  options: { reducedMotion?: () => boolean } = {},
): SwitchMachine {
  let layout: SwitchLayout = { width: 0, travel: 0, rtl: false };
  let current = checked;
  const position = createSpring(checked ? 1 : 0);
  const thumb = createThumbMachine(options);
  const well = createSpring(Number(checked));
  let drag: {
    x: number;
    last: number;
    start: boolean;
    moved: boolean;
    landing: boolean;
    touch: boolean;
  } | null = null;
  const reduced = () => options.reducedMotion?.() ?? false;
  let revision = 0;

  function goTo(target: number, pointerDrag = false) {
    if (position.target !== target) revision += 1;
    if (reduced()) springSet(position, target);
    else if (position.target !== target) {
      const curve = pointerDrag ? (target ? config.pointerOn : config.pointerOff) : config.travel;
      springTo(position, target, curve);
    }
  }
  function preview(on: boolean, mouse = false) {
    if (well.target !== Number(on))
      springTo(well, Number(on), mouse ? config.pointerWell : on ? config.wellOn : config.wellOff, 0);
  }
  return {
    get pressed() {
      return thumb.pressed;
    },
    get revision() {
      return revision;
    },
    save() {
      const parts = [saveSprings([position, well]), thumb.save()];
      return () => {
        for (const restore of parts) restore();
      };
    },
    layout(next) {
      revision += 1;
      layout = next;
    },
    setChecked(next, animate = true) {
      current = next;
      if (drag) return;
      if (animate) {
        goTo(Number(next));
        preview(next);
      } else {
        revision += 1;
        springSet(position, Number(next));
        springSet(well, Number(next));
      }
    },
    press(x, now, touch = false) {
      if (drag) return;
      revision += 1;
      drag = { x, last: x, touch, start: current, moved: false, landing: current };
      thumb.press(now, !touch);
    },
    drag(x) {
      if (!drag || layout.travel <= 0) return;
      drag.last = x;
      const sign = layout.rtl ? -1 : 1;
      const delta = (x - drag.x) * sign;
      // Touch provisionally shares the Mac midpoint rule. Unverified on iOS.
      // NSSwitch on macOS 27.3. A thumb-side grab previews at the
      // midpoint. A grab on the empty half still acts as a click until
      // it travels the track width less the resting knob width.
      const center = layout.width / 2;
      const toward = drag.start ? -sign : sign;
      const empty = (drag.x - center) * toward >= 0;
      const span = layout.thumbSize ? layout.width - layout.thumbSize.width : layout.travel;
      const waiting = empty && !drag.moved && (x - drag.x) * toward < span;
      const side = waiting ? drag.start : (x - center) * sign >= 0;
      if (side !== drag.landing) {
        drag.moved = true;
        drag.landing = side;
        preview(side, !drag.touch);
      }
      // AppKit holds the lifted lens at a stop until a crossing. Retargeting
      // the spring carries its velocity through a reversal. Touch is unverified.
      if (!drag.touch) {
        goTo(Number(side), true);
        return;
      }
      const raw = Number(drag.start) * layout.travel + delta;
      const edge = clamp(raw, 0, layout.travel);
      const pull = reduced() ? 0 : rubberBand(raw - edge, config.pullLimit);
      goTo((edge + pull) / layout.travel);
    },
    release(commit, now, inside = true) {
      if (!drag) return null;
      // A drag that crossed over lands on that side. A shorter one goes the way it was pulled,
      // wherever it is let go. (NSSwitch drops it when it ends outside.) Anything less inside is
      // a click. Cancellation always wins.
      const pulled = (drag.last - drag.x) * (layout.rtl ? -1 : 1);
      const chosen = drag.moved
        ? drag.landing
        : Math.abs(pulled) > config.tapSlop
          ? pulled > 0
          : drag.touch || inside
            ? !current
            : current;
      const result = commit ? chosen : current;
      revision += 1;
      const mouse = !drag.touch;
      drag = null;
      thumb.release(now);
      goTo(Number(result), mouse);
      preview(result, mouse);
      return commit ? result : null;
    },
    advance(dt, now) {
      if (reduced()) {
        springSet(position, position.target);
        springSet(well, well.target);
      }
      stepSpring(position, dt);
      stepSpring(well, dt);
      // The well uses the 0.001 settling residual of UiUi's replacement animation.
      if (Math.abs(well.value - well.target) < 0.001 && Math.abs(well.velocity) < 0.01)
        springSet(well, well.target);
      const offset = position.value * layout.travel * (layout.rtl ? -1 : 1);
      const frame = thumb.advance(dt, now, offset, layout.thumbSize);
      return {
        ...frame,
        position: position.value,
        offset,
        well: well.value,
        on: drag?.landing ?? current,
        moving: position.active || well.active || frame.moving,
      };
    },
  };
}
