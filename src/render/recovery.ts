/**
 * When to bring glass back after the browser took its graphics context away.
 *
 * Browsers inside other apps do so in bursts: a context restored at once is taken again within
 * milliseconds. Those count as one interruption, waited out with the CSS look on. A context taken
 * while glass was on screen counts as a flash, and a second one soon after ends it: glass that
 * comes and goes is worse than none.
 */

/** Taken away sooner than this after glass came back, it was still the same interruption, ms. */
const BURST_MS = 250;
/** Glass lost on screen twice within this long is lost for good, ms. */
const AGAIN_MS = 60_000;
/** How long a restored context has to last before glass draws with it, by losses in a row, ms. */
const CALM_MS = [1000, 4000, 10_000] as const;

export class Recovery {
  /** When glass last started drawing, or null while it waits. */
  private begunAt: number | null = null;
  private shownLossAt = -Infinity;
  private row = 0;
  /** How long glass lasted each time (0: it hadn't come back yet), ms. */
  readonly lasted: number[] = [];

  /** Glass draws from now on. */
  begin(now: number): void {
    this.begunAt = now;
  }

  /** The context is gone. How long the next one has to last before it is used, or null to give up. */
  lose(now: number): number | null {
    const lived = this.begunAt === null ? 0 : now - this.begunAt;
    this.begunAt = null;
    this.lasted.push(Math.round(lived));
    if (lived >= BURST_MS) {
      const again = now - this.shownLossAt < AGAIN_MS;
      this.shownLossAt = now;
      this.row = 0;
      if (again) return null;
    }
    return CALM_MS[this.row++] ?? null;
  }
}
