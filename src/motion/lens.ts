/** Selection geometry in the bar's local coordinates, projected through the platter's Flex transform. */
import { createSteady } from "./steady";
import type { Radii, Rect, Rgba, Shape } from "../protocol";
import type { Box, RadiusSpec } from "../core/geometry";
import { clamp, fitRadii, fromBox, resolveRadii, scaleRadii } from "../core/geometry";
import { createSpring, springSet, springTo, stepSpring } from "../core/spring";
import type { SpringParams } from "../core/spring";

import { lens as config, lensHover, thumb } from "./constants";
import { rubberBand } from "../core/rubber-band";
import { createDeform } from "./deform";
import { createLensLift } from "./lift";
import { createPressMachine } from "./press";
import { tabAt } from "./selection";
import { shape } from "./shape";

export interface LensLayout {
  /** The bar in its own px, usually (0, 0, width, height). */
  readonly bar: Rect;
  /** Each segment's resting pill in bar px, in order along the bar. */
  readonly segments: readonly Rect[];
  /** Segments a drag must not settle on. */
  readonly disabled?: readonly boolean[];
  /** Device pixels per CSS px. */
  readonly dpr: number;
}

export interface LensFrame {
  /** The bar, grown and stretched by the press. */
  readonly bar: Rect;
  readonly barLight: number;
  readonly pill: Rect;
  readonly pillAlpha: number;
  readonly lens: Rect;
  readonly lensAlpha: number;
  /** 0..1: how lifted the lens is (drives magnification and shadow). */
  readonly lift: number;
  readonly expansion?: number;
  /** The lens's centre magnification. */
  readonly magnify: number;
  /** The faint pill on the hovered segment, null while there is none to draw. */
  readonly hoverPill: Rect | null;
  readonly hoverAlpha: number;
  readonly selected: number;
  /** The segment a finger is over, or the selected one. */
  readonly highlighted: number;
  /** Held up as a lens, or on its way there. */
  readonly raised: boolean;
  readonly moving: boolean;
}

export interface LensMachine {
  /** New measurements. Without a touch the lens stays on the selected segment. */
  layout(layout: LensLayout): void;
  /** A pointer hovers over segment `index`, or over none (null). */
  hover(index: number | null): void;
  /**
   * A finger or pointer went down on segment `index` at `point` (bar px); `now` is
   * performance.now() in ms.
   */
  press(index: number, point: { x: number; y: number }, now?: number): void;
  /** The finger moved (bar px). */
  move(point: { x: number; y: number }, now?: number): void;
  /**
   * The finger lifted. With `commit` the lens settles where a drag was heading, or on the
   * pressed segment after a tap; without, it returns to the selection. Returns the segment
   * now selected. `now` is performance.now() in ms.
   */
  release(commit: boolean, now?: number): number;
  /** The selection changed from outside (keyboard, a controlled value). */
  select(index: number, animate?: boolean): void;
  /** Advance by `dt` seconds; `now` is performance.now() in ms. */
  advance(dt: number, now: number): LensFrame;
  readonly selected: number;
  readonly touching: boolean;
  readonly dragging: boolean;
}

/**
 * "tabBar": a floating tab bar (the bar swells, the lens trails the finger on a soft spring and
 * squashes with speed). "segmented": a segmented control with a stationary bar.
 */
export type LensProfile = "tabBar" | "segmented";

export function createLensMachine(
  initial: LensLayout,
  selected: number,
  options: { reducedMotion?: () => boolean; profile?: LensProfile } = {},
): LensMachine {
  let layout = initial;
  const reduced = () => options.reducedMotion?.() ?? false;
  const quiet = options.profile === "segmented";

  const lift = createLensLift(false);
  const flex = createDeform();
  const platter = createPressMachine(options);
  platter.size(layout.bar.width, layout.bar.height);
  const outset = quiet ? 24 : 16;

  const centre = (index: number): number => {
    const seg = layout.segments[clamp(index, 0, Math.max(0, layout.segments.length - 1))];
    return seg ? seg.x + seg.width / 2 : layout.bar.x + layout.bar.width / 2;
  };
  const reversed = () => centre(0) > centre(layout.segments.length - 1);
  const first = () => centre(reversed() ? layout.segments.length - 1 : 0);
  const last = () => centre(reversed() ? 0 : layout.segments.length - 1);

  /** The resting pill size and vertical centre where the lens is, interpolated between segments. */
  const faceAt = (x: number): { width: number; height: number; y: number } => {
    const segs = layout.segments;
    const fallback = {
      width: layout.bar.height,
      height: layout.bar.height,
      y: layout.bar.y + layout.bar.height / 2,
    };
    if (segs.length === 0) return fallback;
    const rtl = reversed();
    const at = (i: number) => {
      const s = segs[rtl ? segs.length - 1 - i : i] ?? segs[0]!;
      return { c: s.x + s.width / 2, width: s.width, height: s.height, y: s.y + s.height / 2 };
    };
    let lower = at(0);
    if (x <= lower.c || segs.length === 1) return lower;
    for (let i = 1; i < segs.length; i += 1) {
      const upper = at(i);
      if (x <= upper.c) {
        const t = upper.c > lower.c ? (x - lower.c) / (upper.c - lower.c) : 0;
        return {
          width: lower.width + (upper.width - lower.width) * t,
          height: lower.height + (upper.height - lower.height) * t,
          y: lower.y + (upper.y - lower.y) * t,
        };
      }
      lower = upper;
    }
    return lower;
  };

  /**
   * Where the lens is drawn. Thrown at the end of a tab bar it would fly out of it, by up to 39 px:
   * it goes hardly further than a drag can take it.
   */
  const kept = (x: number): number => {
    if (quiet) return x;
    const { bar } = layout;
    const half = width.target / 2;
    const edge = clamp(x, bar.x + half, Math.max(bar.x + half, bar.x + bar.width - half));
    return edge + config.overshoot * Math.tanh((x - edge) / config.overshoot);
  };

  const x = createSpring(centre(selected));
  const width = createSpring(faceAt(x.value).width);
  const hover = { index: null as number | null, alpha: createSpring(), x: createSpring(x.value) };
  let contact: { index: number; origin: number; highlighted: number; dragged: boolean; painted: boolean; target: number; lag: number;
    /** The drag began on the selection. */ held: boolean;
    /** It has reached another segment. */ left: boolean;
    /** Where the pointer was, over the last moments. */ trail: { x: number; at: number }[] } | null =
    null;
  const steady = createSteady();
  let waitingForArrival = false;
  let releaseAfterFrame = false;
  function travel(index: number, target: number, spring: SpringParams, animate = true) {
    const nextWidth = layout.segments[index]?.width ?? width.value;
    if (!animate || reduced()) {
      springSet(x, target);
      springSet(width, nextWidth);
    } else {
      if (x.target !== target || x.active) springTo(x, target, spring);
      if (width.target !== nextWidth) springTo(width, nextWidth, config.size);
    }
  }

  /** One frame of a drag. Only frames move the lens, so a release settles from what was drawn. */
  function follow(dt: number) {
    if (!contact || !(dt > 0)) return;
    contact.lag *= Math.exp(-dt / config.catchUp);
    if (Math.abs(contact.lag) < 0.25) contact.lag = 0;
    const next = steady.advance(contact.target, dt) + contact.lag;
    // The speed carries into the settle, within what the bar can show.
    const speed = clamp((next - x.value) / dt, -config.maxSpeed, config.maxSpeed);
    x.velocity += (speed - x.velocity) * Math.min(1, dt / 0.03);
    x.value = x.target = next;
    x.active = steady.moving || contact.lag !== 0 || Math.abs(x.velocity) > 1;
  }

  function hit(px: number) {
    return tabAt(layout.segments, px);
  }

  /** The next segment from `index` that way along the bar which can be chosen. */
  function beside(index: number, way: number): number | null {
    let best: number | null = null;
    layout.segments.forEach((_, i) => {
      const gap = (centre(i) - centre(index)) * way;
      if (gap <= 0 || layout.disabled?.[i]) return;
      if (best === null || gap < (centre(best) - centre(index)) * way) best = i;
    });
    return best;
  }

  /**
   * Where a drag was heading, which counts for more than the exact point it was let go at. Pulling
   * the selection any clear distance moves it at least one segment, a fast drag reaches a little
   * ahead of the pointer, and past the end it is the last one. (Apple's controls go by the point
   * alone, so a short or quick drag falls back.)
   */
  function landing(from: NonNullable<typeof contact>, now: number): number {
    const px = from.trail.at(-1)?.x ?? from.origin;
    const moved = px - from.origin;
    let index = from.highlighted;
    if (from.held && !from.left) {
      if (Math.abs(moved) >= config.intent) index = beside(index, Math.sign(moved)) ?? index;
    } else if (Math.abs(moved) >= config.intent) {
      const recent = from.trail.filter(({ at }) => now >= at && now - at <= 80);
      const since = recent[0];
      const speed = since ? (px - since.x) / Math.max(0.016, (now - since.at) / 1000) : 0;
      const reach = (layout.segments[index]?.width ?? 0) * 0.2;
      index = hit(px + clamp(speed * 0.06, -reach, reach));
    }
    if (!layout.disabled?.[index]) return index;
    return beside(index, moved > 0 ? -1 : 1) ?? selected;
  }

  const hovered = (): number | null => {
    const index = hover.index;
    if (!quiet || index === null || contact || lift.progress > 0.001 || index === selected)
      return null;
    if (index < 0 || index >= layout.segments.length || layout.disabled?.[index]) return null;
    return index;
  };

  const stepHover = (dt: number) => {
    const { alpha, x: hoverX } = hover;
    const index = hovered();
    if (index !== null) {
      const target = centre(index);
      // A pill fading in appears in place; a shown one slides to the next segment.
      if (reduced() || alpha.value <= 0.001) springSet(hoverX, target);
      else if (hoverX.target !== target) springTo(hoverX, target, lensHover.slide);
    }
    const shown = index === null ? 0 : 1;
    if (reduced()) springSet(alpha, shown);
    else if (alpha.target !== shown) springTo(alpha, shown, lensHover.fade);
    stepSpring(alpha, dt);
    stepSpring(hoverX, dt);
  };

  return {
    get selected() {
      return selected;
    },
    get touching() {
      return !!contact;
    },
    get dragging() {
      return contact?.dragged ?? false;
    },
    layout(next) {
      layout = next;
      platter.size(next.bar.width, next.bar.height);
      selected = clamp(selected, 0, Math.max(0, next.segments.length - 1));
      if (contact && !next.segments[contact.index]) {
        contact = null;
        platter.release();
        releaseAfterFrame = false;
        lift.reset(false);
        flex.reset();
      }
      if (!contact) travel(selected, centre(selected), config.settle, x.active || width.active);
    },
    hover(index) {
      hover.index = index;
    },
    press(index, point, now = performance.now()) {
      if (layout.disabled?.[index] || !layout.segments[index]) return;
      waitingForArrival = false;
      releaseAfterFrame = false;
      contact = { index, origin: point.x, highlighted: index, dragged: false,
        painted: false, target: x.value, lag: 0, held: index === selected, left: false,
        trail: [{ x: point.x, at: now }] };
      springSet(hover.alpha, 0);
      if (!quiet && !reduced())
        platter.press({ x: point.x - layout.bar.x, y: point.y - layout.bar.y });
      // Give a pressed item its lens immediately, even before selection commits.
      travel(index, centre(index), config.settle);
      if (!reduced()) lift.press(now);
    },
    move(point, now = performance.now()) {
      if (!contact) return;
      contact.trail.push({ x: point.x, at: now });
      if (contact.trail.length > 24) contact.trail.shift();
      const { bar } = layout;
      const delta = point.x - contact.origin;
      const next = hit(point.x);
      if (next >= 0) contact.highlighted = next;
      if (next !== contact.index) contact.left = true;
      if (!quiet && !reduced()) platter.move({ x: point.x - bar.x, y: point.y - bar.y });
      // A tiny mouse wobble (including fractional pointerup coordinates) must
      // not replace an in-flight tap spring with an immediate position write.
      if (!contact.dragged && (delta === 0 || (next === contact.index &&
          Math.abs(delta) <= thumb.tapSlop && x.active))) return;
      // The lens centres on the pointer, wherever the segment was grabbed, so what is under the
      // pointer is what a release selects.
      const edge = clamp(point.x, first(), last());
      const half = width.target / 2;
      const target = quiet
        ? edge + (first() === last() || reduced() ? 0 : rubberBand(point.x - edge, 12))
        : clamp(point.x, bar.x + half, Math.max(bar.x + half, bar.x + bar.width - half));
      // Continuous samples track exactly. The distance to the pointer when a drag starts, and a
      // jump too long to be one step of a drag, are caught up over the next few frames.
      if (!contact.dragged) {
        contact.lag = x.value - target;
        steady.reset();
      }
      else if (Math.abs(target - contact.target) > half) contact.lag += contact.target - target;
      contact.dragged = true;
      contact.target = target;
      const wide = layout.segments[contact.highlighted]?.width ?? width.value;
      if (reduced()) {
        springSet(x, target);
        springSet(width, wide);
      } else {
        x.active = true;
        if (width.target !== wide) springTo(width, wide, config.size);
      }
    },
    release(commit, now = performance.now()) {
      if (!contact) return selected;
      const { dragged, painted } = contact;
      const highlighted = dragged ? landing(contact, now) : contact.highlighted;
      contact = null;
      if (!quiet) platter.release();
      if (commit && !layout.disabled?.[highlighted] && layout.segments[highlighted]) {
        if (quiet && selected !== highlighted && !lift.raised && !reduced()) lift.press(now);
        selected = highlighted;
      }
      travel(selected, centre(selected), config.settle);
      waitingForArrival =
        !quiet && !dragged && lift.raised && Math.abs(x.value - x.target) >= config.releaseDistance;
      // A sub-frame flick needs a visible rise, but no tap hold timer.
      releaseAfterFrame = dragged && !painted && lift.raised && !reduced();
      if (!waitingForArrival && !releaseAfterFrame) lift.release(now, dragged);
      return selected;
    },
    select(index, animate = true) {
      if (contact) return;
      selected = index;
      travel(index, centre(index), config.settle, animate);
      if (!animate || reduced()) {
        waitingForArrival = false;
        releaseAfterFrame = false;
        lift.reset(false);
        flex.reset();
      }
    },
    advance(dt, now) {
      if (reduced()) {
        waitingForArrival = false;
        releaseAfterFrame = false;
        lift.reset(false);
        springSet(x, x.target);
        springSet(width, width.target);
      }
      if (contact?.dragged && !reduced()) follow(dt);
      else stepSpring(x, dt);
      stepSpring(width, dt);
      if (waitingForArrival && Math.abs(x.value - x.target) < config.releaseDistance) {
        waitingForArrival = false;
        lift.release(now);
      }
      lift.advance(now);
      if (releaseAfterFrame && lift.progress > 0) {
        releaseAfterFrame = false;
        lift.release(now, true);
      }
      if (contact) {
        contact.painted = true;
      }
      stepHover(dt);
      const bar = layout.bar;
      const press = quiet ? null : platter.advance(dt);
      const body = press
        ? { ...press.body, x: bar.x + press.body.x, y: bar.y + press.body.y }
        : bar;
      const sx = bar.width ? body.width / bar.width : 1;
      const sy = bar.height ? body.height / bar.height : 1;
      const face = faceAt(x.value);
      const model = lift.raised ? 1 : 0;
      if (lift.raised || lift.moving)
        flex.advance(
          dt,
          body.x + (kept(x.value) - bar.x) * sx,
          width.target + outset * model,
          face.height + 16 * model,
        );
      else flex.reset();
      const selection = fromBox({
        x: body.x + (kept(x.value + (contact?.dragged ? 0 : flex.offset)) - bar.x) * sx,
        y: body.y + (face.y - bar.y) * sy,
        width: (width.value + outset * lift.expansion) * flex.sx * sx,
        height: (face.height + 16 * lift.expansion) * flex.sy * sy,
      });
      const hoverFace = faceAt(hover.x.value);
      const hoverBox: Box = { ...hoverFace, x: hover.x.value };
      const progress = lift.progress;
      const hoverAlpha = clamp(hover.alpha.value, 0, 1);
      return {
        bar: body,
        barLight: press?.light ?? 0,
        pill: selection,
        lens: selection,
        pillAlpha: 1 - progress < 1 / 512 ? 0 : 1 - progress,
        lensAlpha: progress < 1 / 512 ? 0 : Math.min(1, 4 * progress),
        lift: progress,
        expansion: lift.expansion,
        magnify: 1 + (quiet ? 0.19 : 0.16) * lift.expansion,
        hoverPill: hoverAlpha > 0.001 ? fromBox(hoverBox) : null,
        hoverAlpha,
        selected,
        highlighted: contact?.highlighted ?? selected,
        raised: lift.raised,
        moving:
          !!press?.moving ||
          x.active ||
          width.active ||
          lift.moving ||
          flex.moving ||
          waitingForArrival ||
          hover.alpha.active ||
          hover.x.active,
      };
    },
  };
}

/**
 * The shapes of one lens frame: the bar's body, the pill and the lens. A `segment` radius of
 * null makes the pill concentric with the bar: the bar's radius less the pill's inset from it.
 */
export function lensShapes(
  frame: LensFrame,
  radius: {
    bar: RadiusSpec;
    segment: RadiusSpec | null;
    restBar: Rect;
    selectionColor?: Rgba;
    tabBar?: boolean;
  },
): Shape[] {
  // Numeric corners scale with the bar's growth so its shape is kept; capsules stay capsules.
  const barRadii =
    radius.bar === "capsule"
      ? resolveRadii("capsule", frame.bar)
      : fitRadii(
          scaleRadii(
            resolveRadii(radius.bar, radius.restBar),
            Math.min(frame.bar.width, frame.bar.height) /
              Math.max(1, Math.min(radius.restBar.width, radius.restBar.height)),
          ),
          frame.bar,
        );
  const shapes: Shape[] = [
    shape("body", frame.bar, barRadii, {
      // The lifted tab catches light at the rim without whitening the whole track.
      light: radius.tabBar ? 0 : frame.barLight,
      selectionColor: radius.selectionColor,
    }),
  ];
  // Under the selected pill, which covers it where they meet.
  if (frame.hoverPill && frame.hoverAlpha > 0.001)
    shapes.push(
      shape(
        "pill",
        frame.hoverPill,
        pillRadii(frame.bar, frame.hoverPill, barRadii, radius.segment),
        { alpha: frame.hoverAlpha * lensHover.ink },
      ),
    );
  if (frame.pillAlpha > 0.001)
    shapes.push(
      shape("pill", frame.pill, pillRadii(frame.bar, frame.pill, barRadii, radius.segment), {
        alpha: frame.pillAlpha,
      }),
    );
  if (frame.lensAlpha > 0.001)
    shapes.push(
      shape("lens", frame.lens, resolveRadii("capsule", frame.lens), {
        alpha: frame.lensAlpha,
        lift: frame.lift,
        expansion: frame.expansion,
        magnify: frame.magnify,
        selectionLens: radius.tabBar ? "tab" : "segment",
      }),
    );
  return shapes;
}

/** The clear lens an iPhone's solid pill turns into, alone: its track and pill are the page's. */
export function liftedShapes(frame: LensFrame): Shape[] {
  if (frame.lensAlpha <= 0.001) return [];
  return [
    shape("slider", frame.lens, resolveRadii("capsule", frame.lens), {
      alpha: frame.lensAlpha,
      lift: frame.lift,
      selectionLens: "segment",
    }),
  ];
}

/** A pill's corners: as given, or the bar's less the pill's inset (concentric). */
function pillRadii(bar: Rect, pill: Rect, barRadii: Radii, segment: RadiusSpec | null): Radii {
  if (segment !== null) return resolveRadii(segment, pill);
  const inset = Math.max(0, Math.min(pill.y - bar.y, bar.y + bar.height - pill.y - pill.height));
  const half = Math.min(pill.width, pill.height) / 2;
  return [
    Math.min(half, Math.max(0, barRadii[0] - inset)),
    Math.min(half, Math.max(0, barRadii[1] - inset)),
    Math.min(half, Math.max(0, barRadii[2] - inset)),
    Math.min(half, Math.max(0, barRadii[3] - inset)),
  ];
}

/**
 * The room a lens needs around its bar: the height of the lens the surface's shadow ring is
 * sized for, and how far the lens can reach past the bar's edges at its largest.
 */
export function lensRoom(
  layout: LensLayout,
  profile: LensProfile,
): { lensHeight: number; overhang: number } {
  const pill = Math.max(0, ...layout.segments.map((s) => s.height));
  const bar = layout.bar;
  const floating = profile === "tabBar";

  const lensHeight = pill + 16;
  const widest = Math.max(0, ...layout.segments.map((s) => s.width)) + (floating ? 16 : 24);
  // Allow for the Flex translation and scaling as well as end overscroll.
  const overhang = Math.max((lensHeight * 1.4 - bar.height) / 2, widest * 0.26 + 12);
  return {
    lensHeight: Math.ceil(lensHeight),
    overhang: Math.ceil(overhang + (floating ? 66 : 12)),
  };
}
