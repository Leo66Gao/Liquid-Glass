import type { Radii, Rect, Shape } from "../protocol";
import { clamp, fitRadii, fromBox, scaleRadii } from "../core/geometry";
import { createSpring, saveSprings, springSet, springTo, stepSpring } from "../core/spring";
import { press as config } from "./constants";
import { shape } from "./shape";

export interface PressOptions {
  /** Scale at full press. Default: from the button's dimensions. */
  readonly scale?: number;
  /** Limit the pull on actions sharing a larger surface. */
  readonly pullLimit?: number;
  readonly reducedMotion?: () => boolean;
}

export interface PressFrame {
  readonly body: Rect;
  readonly scale: number;
  /** Corner scale including the pull. Defaults to the uniform press scale. */
  readonly radiusScale?: number;
  readonly light: number;
  /** Light around the pointer or the finger of a press, in the button's px. */
  readonly glow?: { readonly x: number; readonly y: number; readonly strength: number };
  readonly moving: boolean;
}

export interface PressMachine {
  /** The button's own size, in its px. */
  size(width: number, height: number): void;
  /** `desktop`: a mouse press. `shade`: its face also darkens (light) or brightens (dark). */
  press(point?: { x: number; y: number }, desktop?: boolean, shade?: boolean): void;
  /** Where the finger is now, in the button's px. */
  move(point: { x: number; y: number }): void;
  release(): void;
  advance(dt: number): PressFrame;
  readonly pressed: boolean;
  /** Changes whenever input changes where the motion is heading. */
  readonly revision: number;
  /** Remember the motion as it is; the returned function puts it back (see `forecast`). */
  save(): () => void;
}

// FlexInteraction's automatic variant interpolates lift by the short side,
// spring response by the long side. Compact buttons use the ultra-small preset.
function flexSize(width: number, height: number) {
  const long = Math.max(width, height);
  const compact = long < 120;
  const t = compact ? 0 : clamp((Math.min(width, height) - 44) / 116, 0, 1);
  const spring = compact ? 0 : clamp((long - 44) / 116, 0, 1);
  return {
    scale: long > 0 ? 1 + (16 - 12 * t) / long : 1,
    threshold: compact ? 2000 : 6000 + 18000 * t,
    tracking: { response: 0.262 + 0.052 * spring, dampingRatio: 0.625 },
    release: { response: 0.4 - 0.04 * spring, dampingRatio: 0.375 + 0.225 * spring },
  };
}

export function pressScale(width: number, height = 0): number {
  return flexSize(width, height).scale;
}

/**
 * A mouse press on macOS 27.3 glass, filmed on SwiftUI and AppKit buttons and toolbars from 21 to
 * 191 pt: every kind of glass takes its pressed look at once, 3 pt longer and lit around the
 * pointer, and eases back when let go. Past 120 pt the light fades, down to a tenth.
 */
const mouse = {
  growth: 3,
  release: { response: 0.24, dampingRatio: 1 },
  fade: { response: 0.5, dampingRatio: 1 },
  away: { share: 0.62, spring: { response: 0.2, dampingRatio: 1 } },
};
function mouseLight(long: number) {
  const t = clamp((long - 122) / 48, 0, 1);
  return 1 - 0.9 * t * t * (3 - 2 * t);
}

export function createPressMachine(options: PressOptions = {}): PressMachine {
  let width = 0,
    height = 0;
  let spec = flexSize(width, height);
  let held = false,
    sampled = false;
  let desktop = false;
  let shaded = false;
  let origin = { x: 0, y: 0 };
  let revision = 0;
  const growth = createSpring(1);
  const x = createSpring(),
    y = createSpring(),
    strain = createSpring(),
    light = createSpring(),
    glow = createSpring();
  let spot = { x: 0, y: 0 };
  const channels = [growth, x, y, strain, light, glow];
  const limit = options.pullLimit ?? config.pullLimit;
  const reduced = () => options.reducedMotion?.() ?? false;
  function target(active: boolean, point = origin) {
    const spring = active ? spec.tracking : spec.release;
    function amount(p: number, start: number, length: number) {
      const travel = p - start;
      const inside = clamp(p, 0, length) - clamp(start, 0, length);
      return (
        Math.sign(travel) *
        Math.min(
          limit / Math.max(1, length),
          (Math.abs(travel) - 0.75 * Math.abs(inside)) / spec.threshold,
        )
      );
    }
    const dx = amount(point.x, origin.x, width);
    const dy = amount(point.y, origin.y, height);
    springTo(growth, active ? (options.scale ?? spec.scale) : 1, spring);
    springTo(x, dx * width, spring);
    springTo(y, dy * height, spring);
    springTo(strain, Math.abs(dx) - Math.abs(dy), spring);
    springTo(light, Number(active), { response: active ? 0.1 : 0.5, dampingRatio: 1 });
  }
  return {
    get pressed() {
      return held;
    },
    get revision() {
      return revision;
    },
    save() {
      const springs = saveSprings(channels);
      const before = sampled;
      return () => {
        springs();
        sampled = before;
      };
    },
    size(w, h) {
      if (width === w && height === h) return;
      revision += 1;
      width = w;
      height = h;
      spec = flexSize(w, h);
      if (held && !desktop) target(true);
    },
    press(point, isMouse = false, shade = true) {
      desktop = isMouse;
      shaded = shade;
      revision += 1;
      origin = point ?? { x: width / 2, y: height / 2 };
      sampled = false;
      held = true;
      if (desktop) {
        const long = Math.max(width, height);
        for (const channel of channels) springSet(channel, 0);
        springSet(growth, reduced() ? 1 : (options.scale ?? (long > 0 ? 1 + mouse.growth / long : 1)));
        springSet(light, shaded ? -1 : 0);
        springSet(glow, mouseLight(long));
        spot = origin;
      } else {
        springSet(glow, 0);
        spot = origin;
        target(true);
      }
    },
    move(point) {
      if (!held) return;
      if (desktop) {
        const inside = point.x >= 0 && point.x < width && point.y >= 0 && point.y < height;
        revision += 1;
        springSet(light, inside && shaded ? -1 : 0);
        springTo(glow, mouseLight(Math.max(width, height)) * (inside ? 1 : mouse.away.share), mouse.away.spring);
        spot = { x: clamp(point.x, 0, width), y: clamp(point.y, 0, height) };
        return;
      }
      spot = { x: clamp(point.x, 0, width), y: clamp(point.y, 0, height) };
      if (reduced()) return;
      revision += 1;
      target(true, point);
    },
    release() {
      if (!held) return;
      revision += 1;
      held = false;
      if (desktop) {
        springSet(light, 0);
        springTo(growth, 1, mouse.release);
        springTo(glow, 0, mouse.fade);
      }
      else if (sampled || reduced()) target(false);
    },
    advance(dt) {
      if (desktop) {
        if (reduced()) for (const s of [growth, glow]) springSet(s, s.target);
        else for (const s of [growth, glow]) stepSpring(s, dt);
        const scale = growth.value;
        return {
          body: fromBox({ x: width / 2, y: height / 2, width: width * scale, height: height * scale }),
          scale,
          light: light.value,
          glow: { ...spot, strength: glow.value },
          moving: growth.active || glow.active,
        };
      }
      if (reduced()) {
        for (const s of channels) springSet(s, s === growth ? 1 : s === light ? Number(held) : 0);
      } else {
        for (const s of channels) stepSpring(s, dt);
        if (!sampled && dt > 0) {
          sampled = true;
          if (!held && light.target) target(false);
        }
      }
      // Measure the tail in screen pixels so the focus ring and the worker
      // return to rest together, even on a large surface.
      if (!held && sampled) {
        const extent = Math.max(width, height);
        for (const axis of [x, y, growth, strain]) {
          const unit = axis === x || axis === y ? 1 : extent;
          if (
            Math.abs(axis.value - axis.target) * unit < 0.01 &&
            Math.abs(axis.velocity) * unit < 0.2
          )
            springSet(axis, axis.target);
        }
      }
      const scale = growth.value;
      const sx = Math.max(0.01, scale + strain.value);
      const sy = Math.max(0.01, scale - strain.value);
      const body = fromBox({
        x: width / 2 + x.value * sx,
        y: height / 2 + y.value * sy,
        width: width * sx,
        height: height * sy,
      });
      const short = Math.min(width, height);
      return {
        body,
        scale,
        radiusScale: short > 0 ? Math.min(body.width, body.height) / short : 1,
        light: light.value,
        ...(light.value > 0 && { glow: { ...spot, strength: light.value } }),
        moving: channels.some((s) => s.active),
      };
    },
  };
}

/** Scale the resting corners with the stretched body, keeping adjacent corners within each edge. */
export const pressShapes = (frame: PressFrame, radii: Radii): Shape[] => [
  shape(
    "body",
    frame.body,
    fitRadii(scaleRadii(radii, frame.radiusScale ?? frame.scale), frame.body),
    {
      light: frame.light,
      glow: frame.glow?.strength ? frame.glow : undefined,
      stretchLabels: true,
    },
  ),
];
