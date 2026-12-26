/**
 * When to draw again after the browser took the graphics context away, as browsers inside other
 * apps do again and again. The glass already on screen stays there meanwhile (see `client.ts`), so
 * a restart is quick at first, and later the more often the new context is taken at once.
 */
/** How long to wait before asking again for a context the browser refused, ms. */
export declare const REFUSED_MS: readonly [250, 500, 1000, 2000, 4000];
export declare class Recovery {
    /** When glass last started drawing, or null while it waits. */
    private begunAt;
    private row;
    private times;
    private readonly lasted;
    /** Glass draws from now on. */
    begin(now: number): void;
    /** The context is gone. How long the next one has to last before it is used, or null to give up. */
    lose(now: number): number | null;
    /** Whether contexts keep going: nothing is prepared ahead then, which only gives them more to do. */
    get shaky(): boolean;
    /** How often, and how long glass lasted before each of the last ones (0: it hadn't come back). */
    get story(): string;
}
