import type { GlassScene } from "mizu-glass";

// Keep the optional readout outside the captured root. Page callbacks and worker
// completions are different clocks. Neither measures physical screen scanout.
export function showMeter(scene: GlassScene) {
  const meter = document.createElement("button");
  meter.type = "button";
  meter.title = "Reset frame statistics";
  meter.style.cssText = "position:fixed;left:8px;top:calc(145px + env(safe-area-inset-top));z-index:60;padding:6px 9px;border:0;border-radius:6px;background:#111e;color:white;font:12px/1.5 monospace;text-align:left;white-space:pre";
  document.body.appendChild(meter);
  let page = 0, glass = 0, late = 0, worst = 0, last = 0, update = 0, raf = 0;
  let start = performance.now();
  function reset() {
    start = performance.now();
    page = glass = late = worst = last = update = 0;
    meter.textContent = "Sampling…";
  }
  const stop = scene.telemetry.subscribeFrames(() => { glass++; });
  function frame() {
    if (document.hidden) return;
    const now = performance.now();
    if (last) {
      const dt = now - last;
      page++;
      if (dt > 20) late++;
      worst = Math.max(worst, dt);
    } else start = now;
    last = now;
    if (now - update >= 500 && page) {
      update = now;
      const seconds = (now - start) / 1000;
      const rate = (n: number) => Math.round(n / seconds);
      const worker = scene.error ? "CSS fallback" : `Glass ${rate(glass)}/s`;
      meter.textContent = `Page ${rate(page)}/s   ${worker}\nMax ${Math.round(worst)} ms   >20 ms ${(late / page * 100).toFixed(1)}%\n${Math.round(seconds)} s · Tap to reset`;
    }
    raf = requestAnimationFrame(frame);
  }
  function resume() {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      reset();
      raf = requestAnimationFrame(frame);
    }
  }
  meter.addEventListener("click", reset);
  document.addEventListener("visibilitychange", resume);
  resume();
  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener("visibilitychange", resume);
    stop();
    meter.remove();
  };
}
