/**
 * When to bring glass back after the browser took its graphics context away.
 *
 * Browsers inside other apps do so in bursts: a context restored at once is taken again within
 * milliseconds. Those count as one interruption, waited out with the CSS look on. A context taken
 * while glass was on screen counts as a flash, and a second one soon after ends it: glass that
 * comes and goes is worse than none.
 */
export declare class Recovery {
    /** When glass last started drawing, or null while it waits. */
    private begunAt;
    private shownLossAt;
    private row;
    /** How long glass lasted each time (0: it hadn't come back yet), ms. */
    readonly lasted: number[];
    /** Glass draws from now on. */
    begin(now: number): void;
    /** The context is gone. How long the next one has to last before it is used, or null to give up. */
    lose(now: number): number | null;
}
