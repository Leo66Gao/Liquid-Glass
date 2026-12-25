import type { Outline } from "../protocol";

/** Where an outline's edge is: for every texel how far, which way, and how thick its strokes are. */
export interface OutlineField {
  /** RGBA per texel: distance (negative inside, CSS px), the outward normal's x and y, 0. */
  readonly texels: Float32Array;
  /** Half the usual width of a stroke, CSS px. */
  readonly stem: number;
}

const FAR = 1e20;

/** The squared distance to the nearest seed along one line (Felzenszwalb and Huttenlocher). */
function sweep(grid: Float32Array, start: number, stride: number, length: number, f: Float64Array, v: Int32Array, z: Float64Array): void {
  for (let q = 0; q < length; q += 1) f[q] = grid[start + q * stride]!;
  let k = 0;
  v[0] = 0;
  z[0] = -FAR;
  z[1] = FAR;
  for (let q = 1; q < length; q += 1) {
    let s: number;
    do {
      const r = v[k]!;
      s = (f[q]! - f[r]! + q * q - r * r) / (q - r) / 2;
    } while (s <= z[k]! && --k > -1);
    k += 1;
    v[k] = q;
    z[k] = s;
    z[k + 1] = FAR;
  }
  k = 0;
  for (let q = 0; q < length; q += 1) {
    while (z[k + 1]! < q) k += 1;
    const r = v[k]!;
    grid[start + q * stride] = f[r]! + (q - r) * (q - r);
  }
}

export function outlineField({ rect, columns, rows, alpha }: Outline): OutlineField {
  const count = columns * rows;
  const outer = new Float32Array(count);
  const inner = new Float32Array(count);
  let area = 0;
  /** How long the outline is: every step in coverage lies on it. */
  let edge = 0;
  for (let i = 0; i < count; i += 1) {
    const a = alpha[i]! / 255;
    area += a;
    const right = (i + 1) % columns ? alpha[i + 1]! / 255 : a;
    const below = i + columns < count ? alpha[i + columns]! / 255 : a;
    edge += Math.hypot(right - a, below - a);
    // A half covered texel holds the edge itself, that far from its middle.
    outer[i] = a >= 1 ? 0 : a <= 0 ? FAR : Math.max(0, 0.5 - a) ** 2;
    inner[i] = a <= 0 ? 0 : a >= 1 ? FAR : Math.max(0, a - 0.5) ** 2;
  }
  const longest = Math.max(columns, rows);
  const f = new Float64Array(longest);
  const v = new Int32Array(longest);
  const z = new Float64Array(longest + 1);
  for (const grid of [outer, inner]) {
    for (let x = 0; x < columns; x += 1) sweep(grid, x, columns, rows, f, v, z);
    for (let y = 0; y < rows; y += 1) sweep(grid, y * columns, 1, columns, f, v, z);
  }
  const px = rect.width / columns;
  const d = outer;
  for (let i = 0; i < count; i += 1) {
    d[i] = Math.sqrt(outer[i]!) - Math.sqrt(inner[i]!);
  }
  const texels = new Float32Array(count * 4);
  const at = (x: number, y: number) =>
    d[Math.min(rows - 1, Math.max(0, y)) * columns + Math.min(columns - 1, Math.max(0, x))]!;
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      const i = y * columns + x;
      // Sobel over two texels: single ones are too rough to bend light with.
      const nx = 2 * (at(x + 2, y) - at(x - 2, y)) + at(x + 2, y - 2) - at(x - 2, y - 2) + at(x + 2, y + 2) - at(x - 2, y + 2);
      const ny = 2 * (at(x, y + 2) - at(x, y - 2)) + at(x - 2, y + 2) - at(x - 2, y - 2) + at(x + 2, y + 2) - at(x + 2, y - 2);
      // Shorter than 1 where two sides meet, so the bend turns over smoothly there.
      texels[i * 4] = d[i]! * px;
      texels[i * 4 + 1] = nx / 16;
      texels[i * 4 + 2] = ny / 16;
    }
  }
  return { texels, stem: edge ? (area / edge) * px : 0 };
}
