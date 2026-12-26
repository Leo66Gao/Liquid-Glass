/**
 * When to draw again after the browser took the graphics context away, as browsers inside other
 * apps do again and again. The glass already on screen stays there meanwhile (see `client.ts`), so
 * a restart is quick at first, and later the more often the new context is taken at once.
 */

/** Taken away sooner than this after drawing began, it was still the same interruption, ms. */
const BURST_MS = 250;
/** How long a restored context has to last before glass draws with it, by losses in a row, ms. */
const CALM_MS = [30, 100, 250, 500, 1000, 1000, 2000, 4000, 8000, 15_000, 30_000] as const;
/** How long to wait before asking again for a context the browser refused, ms. */
export const REFUSED_MS = [250, 500, 1000, 2000, 4000] as const;
const KEPT = 6;

export class Recovery {
  /** When glass last started drawing, or null while it waits. */
  private begunAt: number | null = null;
  private row = 0;
  private times = 0;
  private readonly lasted: number[] = [];

  /** Glass draws from now on. */
  begin(now: number): void {
    this.begunAt = now;
  }

  /** The context is gone. How long the next one has to last before it is used, or null to give up. */
  lose(now: number): number | null {
    const lived = this.begunAt === null ? 0 : now - this.begunAt;
    this.begunAt = null;
    this.times += 1;
    this.lasted.push(Math.round(lived));
    if (this.lasted.length > KEPT) this.lasted.shift();
    if (lived >= BURST_MS) this.row = 0;
    return CALM_MS[this.row++] ?? null;
  }

  /** Whether contexts keep going: nothing is prepared ahead then, which only gives them more to do. */
  get shaky(): boolean {
    return this.times > 1;
  }

  /** How often, and how long glass lasted before each of the last ones (0: it hadn't come back). */
  get story(): string {
    return `${this.times} times, lasting ${this.lasted.join(", ")} ms`;
  }
}
