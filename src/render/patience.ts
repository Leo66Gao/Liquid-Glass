/** A timer this late means the page was frozen, not that nothing came, ms. */
const LATE_MS = 1000;

/**
 * Runs `run` once `ms` have passed with the page on screen. A page in the background draws
 * nothing and may be frozen with its worker, so that time says nothing about the worker.
 * Returns a function that calls it off.
 */
export function afterSeen(ms: number, run: () => void): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const hidden = () => typeof document !== "undefined" && document.visibilityState === "hidden";
  const arm = () => {
    if (hidden()) return;
    const due = performance.now() + ms;
    timer = setTimeout(() => {
      timer = undefined;
      if (performance.now() > due + LATE_MS) return arm();
      stop();
      run();
    }, ms);
  };
  const onVisibility = () => {
    clearTimeout(timer);
    timer = undefined;
    arm();
  };
  const stop = () => {
    clearTimeout(timer);
    timer = undefined;
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisibility);
  };
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisibility);
  arm();
  return stop;
}
