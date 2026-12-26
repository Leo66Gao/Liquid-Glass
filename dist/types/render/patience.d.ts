/**
 * Runs `run` once `ms` have passed with the page on screen. A page in the background draws
 * nothing and may be frozen with its worker, so that time says nothing about the worker.
 * Returns a function that calls it off.
 */
export declare function afterSeen(ms: number, run: () => void): () => void;
