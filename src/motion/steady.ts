/** A pause longer than this between two samples is a rest, not a rate, s. */
const REST = 0.04;

/**
 * Keeps a dragged thumb moving on every frame. Glass draws up to 120 times a second, but a mouse
 * often reports its place only 60 times: followed as it comes, the thumb steps, stands, steps and
 * stands. This spreads each step evenly until the next is due. Samples as frequent as the frames
 * pass straight through, without any delay.
 */
export function createSteady() {
  let value = NaN;
  let target = NaN;
  let since = Infinity;
  let left = 0;
  return {
    /** Still on its way to the last sample. */
    get moving() {
      return left > 0;
    },
    /** Start over: the next sample is taken as it is. */
    reset(): void {
      value = target = NaN;
      since = Infinity;
      left = 0;
    },
    /** Where to draw the thumb, `dt` seconds on, with the newest sample at `next`. */
    advance(next: number, dt: number): number {
      if (Number.isNaN(value)) value = target = next;
      if (!(dt > 0)) return value;
      since += dt;
      if (next !== target) {
        left = since > REST ? dt : since;
        since = 0;
        target = next;
      }
      // Frames are never exactly even: a remainder shorter than half of one is not worth a frame.
      if (left <= dt * 1.5) {
        value = target;
        left = 0;
      } else {
        value += ((target - value) * dt) / left;
        left -= dt;
      }
      return value;
    },
  };
}
