/**
 * Slider value math. Its own module with no imports, so the React entry can place a slider's
 * thumb and fill on first render without loading the motion machines.
 */

export interface SliderRange {
  readonly min: number;
  readonly max: number;
  /** 0 or less for continuous. */
  readonly step: number;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/** A value kept in range and on a step (steps count from `min`). */
export function snapValue(value: number, { min, max, step }: SliderRange): number {
  if (!(max > min)) return min;
  let next = clamp(value, min, max);
  if (step > 0) {
    next = min + Math.round((next - min) / step) * step;
    // Undo float drift so 0.1 steps give 0.3, not 0.30000000000000004.
    const decimals = (String(step).split(".")[1] ?? "").length;
    next = clamp(Number(next.toFixed(decimals)), min, max);
  }
  return next;
}

/**
 * Where a slider ends: at the last whole step, as Apple's does. From 0 to 10 in steps of 3 that is 9,
 * and the thumb reaches the very end of the track there. (SwiftUI's Slider, iOS 27.3.)
 */
export function lastStop({ min, max, step }: SliderRange): number {
  if (!(max > min) || !(step > 0) || step > max - min) return max;
  const decimals = Math.max(...[min, step].map((n) => (String(n).split(".")[1] ?? "").length));
  return Math.min(max, Number((min + Math.floor((max - min) / step + 1e-6) * step).toFixed(decimals)));
}

/** The step of a slider that names none: 1, or none in a range too short for that, such as 0 to 1. */
export const defaultStep = (min: number, max: number): number =>
  max - min > 1 || !(max > min) ? 1 : 0;

/** 0..1 along the track for a value. */
export const valueFraction = (value: number, { min, max }: SliderRange): number =>
  max > min ? clamp((value - min) / (max - min), 0, 1) : 0;

/** The value at `along` px of a track `length` px long (from its start edge). */
export const valueAt = (along: number, length: number, range: SliderRange): number =>
  snapValue(
    range.min + (length > 0 ? clamp(along / length, 0, 1) : 0) * (range.max - range.min),
    range,
  );
