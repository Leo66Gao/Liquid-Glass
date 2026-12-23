import { clamp } from "../core/geometry";
import {
  createSpring,
  saveSprings,
  springSet,
  springTo,
  stepSpring,
  type Spring,
} from "../core/spring";

// UiUi LiquidLensView. Geometry can overshoot while the optical mix stays bounded.
const large = { response: 0.25, dampingRatio: 1, impulse: 0 };
const rise = { response: 0.27, dampingRatio: 0.625, impulse: 0.032 };
const fall = { response: 0.5, dampingRatio: 0.7, impulse: 0.016 };
const fade = { response: 0.4, dampingRatio: 1, impulse: 0 };

/**
 * What AppKit does under a mouse, filmed from NSSlider and NSSwitch on macOS 27.3: a fixed ease
 * that starts at once, with no overshoot and no least time in the air. Durations in ms.
 */
export type LiftCurve = "slider" | "switch";
const eases = {
  slider: { duration: 150, ease: (t: number) => t * (2 - t) },
  switch: { duration: 200, ease: (t: number) => t * t * (3 - 2 * t) },
} as const;

function retarget(s: Spring, target: number, params: typeof large) {
  const kick = (target - s.target) * ((2 * Math.PI) / params.response) ** 2 * params.impulse;
  springTo(s, target, params, s.velocity + kick);
}

export function createLensLift(small: boolean) {
  const size = createSpring();
  const material = createSpring();
  let time = 0;
  let raisedAt = 0;
  let lowerAt: number | null = null;
  // The mouse's ease: from where, to where, since when. Null while the springs are in charge.
  let timed: { curve: LiftCurve; from: number; to: number; start: number } | null = null;

  const easeAt = (now: number) => {
    if (!timed) return 0;
    const { duration, ease } = eases[timed.curve];
    return timed.from + (timed.to - timed.from) * ease(clamp((now - timed.start) / duration, 0, 1));
  };
  function easeTo(curve: LiftCurve, to: number, now: number) {
    const from = timed ? easeAt(now) : clamp(material.value, 0, 1);
    timed = { curve, from, to, start: now };
    lowerAt = null;
    time = Math.max(time, now);
    // The springs mirror the ease, so a touch that follows starts from what is shown.
    springSet(material, to);
    springSet(size, to);
  }
  const easing = () => !!timed && time < timed.start + eases[timed.curve].duration;

  function step(now: number) {
    const dt = Math.max(0, now - time) / 1000;
    stepSpring(size, dt);
    stepSpring(material, dt);
    time = Math.max(time, now);
  }

  function advance(now: number) {
    if (timed) {
      time = Math.max(time, now);
      return;
    }
    // Split a sparse frame exactly where the 220 ms hang timer fires.
    if (lowerAt !== null && now >= lowerAt) {
      step(lowerAt);
      lowerAt = null;
      retarget(size, 0, small ? fall : large);
      retarget(material, 0, fade);
    }
    step(now);
  }

  return {
    press(now: number, curve?: LiftCurve) {
      advance(now);
      raisedAt = now;
      if (curve) return easeTo(curve, 1, now);
      if (timed) {
        springSet(material, easeAt(now));
        springSet(size, easeAt(now));
        timed = null;
      }
      lowerAt = null;
      raisedAt = now;
      if (size.target === 1) return;
      retarget(size, 1, small ? rise : large);
      retarget(material, 1, small ? rise : large);
    },
    release(now: number, dragged = false) {
      if (timed) return easeTo(timed.curve, 0, now);
      if (size.target === 1) lowerAt = dragged ? now : Math.max(now, raisedAt + 220);
      advance(now);
    },
    reset(raised: boolean) {
      lowerAt = null;
      timed = null;
      springSet(size, Number(raised));
      springSet(material, Number(raised));
    },
    advance,
    save() {
      const springs = saveSprings([size, material]);
      const before = { time, raisedAt, lowerAt, timed };
      return () => {
        springs();
        ({ time, raisedAt, lowerAt, timed } = before);
      };
    },
    get raised() {
      return size.target === 1;
    },
    get expansion() {
      // The lens grows a little ahead of its fade.
      return timed ? 1 - (1 - easeAt(time)) ** 1.35 : size.value;
    },
    get progress() {
      return timed ? easeAt(time) : clamp(material.value, 0, 1);
    },
    /** How far the glass itself has formed: under a mouse it is there well before the knob clears. */
    get clarity() {
      return timed ? 1 - (1 - easeAt(time)) ** 2.5 : undefined;
    },
    get moving() {
      return easing() || lowerAt !== null || size.active || material.active;
    },
  };
}
