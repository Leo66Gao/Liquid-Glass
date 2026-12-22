/** Koi varieties and how to draw one from above, bending along its spine. */

export type VarietyId = "kohaku" | "sanke" | "showa" | "tancho" | "asagi" | "ogon" | "utsuri" | "chagoi";

/** A marking in body space: t runs nose (0) to tail (1), s runs flank (-1) to flank (1). */
type Patch = { c: string; t: number; s: number; rt: number; rs: number };

export interface Variety {
  id: VarietyId;
  name: string;
  about: string;
  base: string;
  edge: string;
  fin: string;
  scales?: string;
  patches: Patch[];
}

const RED = "#e2401b";
const INK = "#1d1f26";
const p = (c: string, t: number, s: number, rt: number, rs: number): Patch => ({ c, t, s, rt, rs });

export const VARIETIES: Variety[] = [
  { id: "kohaku", name: "Kohaku", about: "White with red. The first koi most keepers fall for.", base: "#fdf8f1", edge: "#d9cfc6", fin: "#fff6ee",
    patches: [p(RED, 0.13, 0.05, 0.075, 0.75), p(RED, 0.4, -0.2, 0.13, 1), p(RED, 0.73, 0.25, 0.09, 0.95)] },
  { id: "sanke", name: "Sanke", about: "Red on white, finished with small brushstrokes of black.", base: "#fcf7ef", edge: "#d6cdc4", fin: "#fff6ee",
    patches: [p(RED, 0.15, -0.1, 0.08, 0.7), p(RED, 0.5, 0.3, 0.15, 0.9), p(INK, 0.33, -0.5, 0.035, 0.36), p(INK, 0.52, 0.45, 0.045, 0.3), p(INK, 0.7, -0.3, 0.04, 0.4), p(INK, 0.86, 0.2, 0.025, 0.5)] },
  { id: "showa", name: "Showa", about: "Black first, with red and white laid over the top.", base: "#23252d", edge: "#0f1015", fin: "#3b3d47",
    patches: [p("#f8f1e8", 0.24, 0.5, 0.07, 0.7), p(RED, 0.13, -0.3, 0.07, 0.65), p(RED, 0.44, -0.15, 0.1, 1), p("#f8f1e8", 0.64, 0.4, 0.07, 0.8), p(RED, 0.8, -0.1, 0.06, 0.9)] },
  { id: "tancho", name: "Tancho", about: "Pure white with one red sun on the head, like the crane.", base: "#fffdf8", edge: "#d5d5d8", fin: "#ffffff",
    patches: [p(RED, 0.145, 0, 0.05, 0.56)] },
  { id: "asagi", name: "Asagi", about: "An old blue variety with a net of scales and warm flanks.", base: "#7f9fb8", edge: "#4c6a86", fin: "#e79a6c", scales: "#dcebf3",
    patches: [p("#e6762f", 0.34, 0.95, 0.2, 0.3), p("#e6762f", 0.34, -0.95, 0.2, 0.3), p("#dfe8ec", 0.08, 0, 0.09, 0.85)] },
  { id: "ogon", name: "Yamabuki ogon", about: "One unbroken sheet of metallic gold.", base: "#f5bd34", edge: "#b87a12", fin: "#ffd978", scales: "#fff0b4", patches: [] },
  { id: "utsuri", name: "Shiro utsuri", about: "Black and white, wrapped like ink in milk.", base: "#f7f5f1", edge: "#c3c3c8", fin: "#ececef",
    patches: [p(INK, 0.1, 0.45, 0.07, 0.5), p(INK, 0.32, -0.35, 0.07, 0.8), p(INK, 0.52, 0.35, 0.075, 0.8), p(INK, 0.76, -0.2, 0.07, 0.95)] },
  { id: "chagoi", name: "Chagoi", about: "Tea brown and famously tame. First to the food.", base: "#a8763f", edge: "#6b4620", fin: "#c79a62", scales: "#d9b17c", patches: [] },
];
export const varietyOf = (id: VarietyId) => VARIETIES.find((v) => v.id === id)!;

export const N = 20;

export interface Koi {
  id: number;
  name: string;
  variety: VarietyId;
  /** Length as a share of a full-grown koi. */
  size: number;
  x: number;
  y: number;
  dir: number;
  speed: number;
  phase: number;
  seed: number;
  eaten: number;
  /** Grows from 0 to 1 as it arrives, back to 0 as it leaves. */
  here: number;
  leaving: boolean;
  spine: { x: number; y: number }[];
}

const PROFILE: [number, number][] = [[0, 0.2], [0.03, 0.44], [0.09, 0.68], [0.17, 0.84], [0.32, 1], [0.48, 0.95], [0.68, 0.66], [0.86, 0.36], [1, 0.22]];
export function girth(t: number): number {
  for (let i = 1; i < PROFILE.length; i++) {
    const [b, vb] = PROFILE[i];
    if (t <= b) {
      const [a, va] = PROFILE[i - 1];
      return va + (vb - va) * ((t - a) / (b - a));
    }
  }
  return PROFILE[PROFILE.length - 1][1];
}

type Pt = [number, number];
type Ctx = CanvasRenderingContext2D;

function smooth(ctx: Ctx, pts: Pt[]) {
  ctx.beginPath();
  const last = pts[pts.length - 1];
  ctx.moveTo((last[0] + pts[0][0]) / 2, (last[1] + pts[0][1]) / 2);
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  }
  ctx.closePath();
}

/** Resolve the koi's shape this frame; returns drawing passes for its shadow and itself. */
export function shapeKoi(koi: Koi, unit: number) {
  const L = unit * koi.size * (0.4 + 0.6 * koi.here);
  const half = L * 0.105;
  const pts = koi.spine.map((q, i): Pt => {
    const prev = koi.spine[Math.max(0, i - 1)];
    const next = koi.spine[Math.min(N - 1, i + 1)];
    const a = Math.atan2(prev.y - next.y, prev.x - next.x);
    const t = i / (N - 1);
    const sway = Math.sin(koi.phase - t * 4.6) * L * 0.045 * t * t * Math.min(1.5, 0.5 + koi.speed / 70);
    return [q.x - Math.sin(a) * sway, q.y + Math.cos(a) * sway];
  });
  const frame = (t: number) => {
    const f = Math.min(0.9999, Math.max(0, t)) * (N - 1);
    const i = Math.floor(f);
    const k = f - i;
    const a = pts[i];
    const b = pts[i + 1];
    const back = pts[Math.max(0, i - 1)];
    const ahead = pts[Math.min(N - 1, i + 2)];
    const dx = back[0] - ahead[0];
    const dy = back[1] - ahead[1];
    const d = Math.hypot(dx, dy) || 1;
    return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, fx: dx / d, fy: dy / d };
  };
  /** Body space to pond space. */
  const at = (t: number, s: number): Pt => {
    const f = frame(t);
    const w = girth(t) * half * s;
    return [f.x - f.fy * w, f.y + f.fx * w];
  };
  /** A point `along` forwards and `out` sideways of the spine at t, in px. */
  const off = (t: number, along: number, out: number): Pt => {
    const f = frame(t);
    return [f.x + f.fx * along - f.fy * out, f.y + f.fy * along + f.fx * out];
  };

  const outline: Pt[] = [];
  for (let i = 0; i <= 16; i++) outline.push(at(i / 16, 1));
  for (let i = 16; i >= 0; i--) outline.push(at(i / 16, -1));

  const flap = Math.sin(koi.phase * 0.5) * 0.16;
  const fins: Pt[][] = [];
  for (const side of [1, -1]) {
    const w = half * side;
    fins.push([off(0.22, 0, w * 0.7), off(0.24, L * (0.0 + flap * 0.2), w * 1.75), off(0.3, -L * 0.035, w * (2.35 + flap)), off(0.36, -L * 0.04, w * 1.75), off(0.31, 0, w * 0.75)]);
    fins.push([off(0.58, 0, w * 0.6), off(0.62, -L * 0.02, w * 1.4), off(0.68, -L * 0.03, w * 1.35), off(0.66, 0, w * 0.5)]);
  }
  const whip = Math.sin(koi.phase - 5.4) * L * 0.055;
  const tail: Pt[] = [off(0.97, 0, half * 0.2), off(1, -L * 0.1, half * 0.75 + whip * 0.7), off(1, -L * 0.24, half * 1.05 + whip), off(1, -L * 0.15, whip * 0.8), off(1, -L * 0.24, -half * 1.05 + whip), off(1, -L * 0.1, -half * 0.75 + whip * 0.7), off(0.97, 0, -half * 0.2)];

  return {
    shadow(ctx: Ctx) {
      for (const shape of [outline, tail, ...fins]) {
        smooth(ctx, shape);
        ctx.fill();
      }
    },
    body(ctx: Ctx) {
      const v = varietyOf(koi.variety);
      ctx.fillStyle = v.fin;
      ctx.strokeStyle = v.edge;
      ctx.lineWidth = Math.max(0.5, L * 0.003);
      for (const fin of [tail, ...fins]) {
        ctx.globalAlpha = koi.here * 0.62;
        smooth(ctx, fin);
        ctx.fill();
        ctx.globalAlpha = koi.here * 0.35;
        const root = fin[0];
        const end = fin[fin.length - 1];
        ctx.beginPath();
        for (let i = 1; i < fin.length - 1; i++) {
          ctx.moveTo((root[0] + end[0]) / 2, (root[1] + end[1]) / 2);
          ctx.lineTo(fin[i][0], fin[i][1]);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = koi.here;
      smooth(ctx, outline);
      ctx.fillStyle = v.base;
      ctx.fill();

      v.patches.forEach((m, n) => {
        const blob: Pt[] = [];
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * Math.PI * 2;
          const wob = v.id === "tancho" ? 1 : 1 + 0.17 * Math.sin(a * 3 + koi.seed + n * 2) + 0.09 * Math.sin(a * 5 + koi.seed * 3);
          const s = Math.max(-1, Math.min(1, m.s + Math.sin(a) * m.rs * wob));
          blob.push(at(m.t + Math.cos(a) * m.rt * wob, s));
        }
        smooth(ctx, blob);
        ctx.fillStyle = m.c;
        ctx.fill();
      });

      if (v.scales) {
        ctx.strokeStyle = v.scales;
        ctx.globalAlpha = koi.here * 0.5;
        ctx.lineWidth = Math.max(0.5, L * 0.0045);
        ctx.beginPath();
        for (let r = 0; r < 19; r++) {
          const t = 0.23 + r * 0.037;
          for (let c = -2; c <= 2; c++) {
            const s = (c + (r % 2 ? 0.5 : 0)) * 0.36;
            if (Math.abs(s) > 0.8) continue;
            const a = at(t, s - 0.17);
            const b = at(t + 0.034, s);
            const d = at(t, s + 0.17);
            ctx.moveTo(a[0], a[1]);
            ctx.quadraticCurveTo(b[0], b[1], d[0], d[1]);
          }
        }
        ctx.stroke();
      }

      // Rounded flanks, then the wet line of light along the back.
      ctx.globalAlpha = koi.here * 0.5;
      ctx.strokeStyle = v.edge;
      ctx.lineWidth = L * 0.014;
      smooth(ctx, outline);
      ctx.stroke();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#fff";
      ctx.globalAlpha = koi.here * 0.34;
      ctx.lineWidth = L * 0.018;
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) {
        const q = at(0.2 + i * 0.055, -0.22);
        if (i) ctx.lineTo(q[0], q[1]);
        else ctx.moveTo(q[0], q[1]);
      }
      ctx.stroke();

      // Eyes and barbels.
      ctx.globalAlpha = koi.here;
      ctx.fillStyle = "#14151a";
      for (const s of [0.86, -0.86]) {
        const e = at(0.085, s);
        ctx.beginPath();
        ctx.arc(e[0], e[1], L * 0.0105, 0, 7);
        ctx.fill();
        const a = at(0.015, s * 0.7);
        const b = off(0, L * 0.028, half * 0.5 * Math.sign(s));
        ctx.strokeStyle = v.edge;
        ctx.lineWidth = L * 0.006;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
