import { useEffect, useState } from "react";

/** Measure browser callbacks during real gestures. Nothing leaves the page. */
export function DeviceCheck() {
  const [result, report] = useState("");
  const [running, start] = useState(false);
  useEffect(() => {
    if (!running) return;
    let last = 0, first = 0, frames = 0, longest = 0, gaps = 0, presses = 0;
    let frame = 0;
    const press = () => presses++;
    const abort = () => {
      if (document.hidden) {
        report("Interrupted. Keep this tab visible and try again.");
        start(false);
      }
    };
    function tick(now: number) {
      if (last) {
        const delta = now - last;
        frames++;
        longest = Math.max(longest, delta);
        if (delta > 33) gaps++;
      } else first = now;
      last = now;
      if (now - first < 6000) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const renderer = document.querySelector("[data-lg-fallback]") ? "Fallback"
        : document.querySelector("[data-lg-canvas]") ? "Glass" : "Loading";
      report(`${innerWidth} × ${innerHeight} @ ${devicePixelRatio}× · ${renderer} · ${presses} presses\n${frames} frames · ${longest.toFixed(1)} ms worst gap · ${gaps} over 33 ms`);
      start(false);
    }
    document.addEventListener("pointerdown", press, true);
    document.addEventListener("visibilitychange", abort);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", abort);
      document.removeEventListener("pointerdown", press, true);
    };
  }, [running]);
  return <section className="check" data-lg-ignore="">
    <button disabled={running} onClick={() => start(true)}>
      {running ? "Drag the slider and toggle Outlines…" : "Run 6-second check"}
    </button>
    <output aria-live="polite">{!running && result}</output>
  </section>;
}
