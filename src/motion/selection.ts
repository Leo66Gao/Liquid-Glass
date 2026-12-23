import type { Rect } from "../protocol";

/** Split overlapping pill margins at the visible column boundary, also in RTL.
 * During capture the first and last columns extend beyond the bar. */
export function tabAt(slots: readonly Rect[], x: number): number {
  let index = -1;
  let best = Infinity;
  for (const [i, slot] of slots.entries()) {
    const distance = Math.max(slot.x - x, x - slot.x - slot.width);
    if (index < 0 || distance < best || (distance === best && slot.x > slots[index]!.x)) {
      best = distance;
      index = i;
    }
  }
  return index;
}
