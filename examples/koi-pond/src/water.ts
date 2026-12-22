// Only the colour varies with the season. Build the two alpha masks once,
// in short tasks so neither start-up nor a drag has to wait for 655,360
// iterations of the wave equation.
export const tileSize = 256;

export function* waterMasks() {
  const S = tileSize;
  const TAU = Math.PI * 2;
  for (const time of [23, 31]) {
    const mask = new Uint8ClampedArray(S * S);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const px = (x / S) * TAU - 250;
        const py = (y / S) * TAU - 250;
        let ix = px;
        let iy = py;
        let v = 1;
        for (let n = 0; n < 5; n++) {
          const t = time * (1 - 3.5 / (n + 1));
          const nx = px + Math.cos(t - ix) + Math.sin(t + iy);
          const ny = py + Math.sin(t - iy) + Math.cos(t + ix);
          ix = nx;
          iy = ny;
          v += 1 / Math.hypot(px / (Math.sin(ix + t) / 0.005), py / (Math.cos(iy + t) / 0.005));
        }
        v = Math.abs(1.17 - (v / 5) ** 1.4) ** 8;
        mask[y * S + x] = Math.min(1, v) * 255;
      }
      yield y === S - 1 ? mask : null;
    }
  }
}

export function prepareWater(ready: (masks: Uint8ClampedArray[]) => void) {
  const channel = new MessageChannel();
  const rows = waterMasks();
  const masks: Uint8ClampedArray[] = [];
  const schedule = () => {
    if (!document.hidden) channel.port2.postMessage(null);
  };
  const stop = () => {
    document.removeEventListener("visibilitychange", schedule);
    channel.port1.close();
    channel.port2.close();
  };
  channel.port1.onmessage = () => {
    if (document.hidden) return;
    const until = performance.now() + 1;
    do {
      const row = rows.next();
      if (row.done) {
        stop();
        ready(masks);
        return;
      }
      if (row.value) masks.push(row.value);
    } while (performance.now() < until);
    schedule();
  };
  document.addEventListener("visibilitychange", schedule);
  schedule();
  return stop;
}
