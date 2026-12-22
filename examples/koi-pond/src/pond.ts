import { prepareWater, tileSize } from "./water";
import { type Koi, N, shapeKoi, type VarietyId } from "./koi";

export type Season = "spring" | "summer" | "autumn" | "winter";
export type Time = "day" | "dusk" | "night";

export interface Water {
  current: number;
  clarity: number;
  rain: boolean;
  lantern: string;
}

const SEASONS: Record<Season, { kanji: string; deep: string; shallow: string; stones: string[]; light: string }> = {
  spring: { kanji: "春", deep: "#14685a", shallow: "#5dbb95", stones: ["#2f7f6b", "#4b9b82", "#75b69a", "#3a6f66"], light: "#f3ffe0" },
  summer: { kanji: "夏", deep: "#00506f", shallow: "#14a3ae", stones: ["#137a92", "#2f9caa", "#5cbdbd", "#1b6880"], light: "#e2fffb" },
  autumn: { kanji: "秋", deep: "#33291f", shallow: "#8a6a3c", stones: ["#5a4630", "#7a603d", "#96794d", "#463a2d"], light: "#ffe3a8" },
  winter: { kanji: "冬", deep: "#1f3450", shallow: "#6b8caa", stones: ["#3b5673", "#557391", "#7f9ab3", "#2f4660"], light: "#eaf5ff" },
};

interface Floater { kind: "pad" | "lotus" | "petal" | "maple" | "ice" | "lantern"; x: number; y: number; r: number; a: number; spin: number; vx: number; vy: number; hue: number; grow: number; gone: boolean }
interface Ripple { x: number; y: number; r: number; max: number; w: number }
interface Food { x: number; y: number; vx: number; vy: number; age: number }

const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const turn = (from: number, to: number) => ((to - from + Math.PI * 3) % TAU) - Math.PI;

function sheet(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

function causticTile(color: string, mask: Uint8ClampedArray) {
  const c = sheet(tileSize, tileSize);
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(tileSize, tileSize);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  for (let i = 0; i < mask.length; i++) {
    img.data[4 * i] = r;
    img.data[4 * i + 1] = g;
    img.data[4 * i + 2] = b;
    img.data[4 * i + 3] = mask[i];
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export class Pond {
  koi: Koi[] = [];
  water: Water = { current: 25, clarity: 88, rain: false, lantern: "#ffa23a" };
  season: Season = "summer";
  time: Time = "day";
  loupe = { on: true, x: 0, y: 0, r: 88 };
  follow: number | null = null;
  selected: number | null = null;
  /** Called every frame the loupe moves, and when the koi under it changes. */
  onLoupe: (x: number, y: number) => void = () => {};
  onSpot: (koi: Koi | null) => void = () => {};

  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private floor: HTMLCanvasElement | null = null;
  private oldFloor: HTMLCanvasElement | null = null;
  private fade = 1;
  private masks: Uint8ClampedArray[] = [];
  private tiles = new Map<Season, HTMLCanvasElement[]>();
  private floaters: Floater[] = [];
  private ripples: Ripple[] = [];
  private food: Food[] = [];
  private flakes: { x: number; y: number; z: number }[] = [];
  private dusk = 0;
  private night = 0;
  private raf = 0;
  private last = 0;
  private clock = 0;
  private nextId = 1;
  private spotted: number | null = null;
  private calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d", { alpha: false })!;
  }

  start() {
    const size = () => {
      const { innerWidth: w, innerHeight: h } = window;
      if (!w || !h) return;
      const first = !this.w;
      const kx = this.w ? w / this.w : 1;
      const ky = this.h ? h / this.h : 1;
      this.w = w;
      this.h = h;
      this.dpr = Math.min(1.5, devicePixelRatio || 1);
      this.canvas.width = Math.round(w * this.dpr);
      this.canvas.height = Math.round(h * this.dpr);
      this.floor = this.paintFloor();
      this.oldFloor = null;
      this.loupe.r = w < 700 ? 70 : 92;
      if (first) {
        this.loupe.x = w * (w < 700 ? 0.5 : 0.64);
        this.loupe.y = h * (w < 700 ? 0.42 : 0.46);
        this.dress();
      } else {
        for (const o of [...this.floaters, ...this.food, ...this.koi, this.loupe]) {
          o.x *= kx;
          o.y *= ky;
        }
        for (const k of this.koi) for (const s of k.spine) { s.x *= kx; s.y *= ky; }
      }
      this.onLoupe(this.loupe.x, this.loupe.y);
    };
    size();
    const stopWater = prepareWater((masks) => { this.masks = masks; });
    addEventListener("resize", size);
    // The floor's lettering needs its brush face; paint again once it is here.
    let disposed = false;
    document.fonts.load('200px "Yuji Boku"', "春夏秋冬").then(() => { if (!disposed && this.w) this.floor = this.paintFloor(); }, () => {});
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - this.last) / 1000 || 0.016);
      this.last = now;
      this.step(dt);
      this.draw();
      this.raf = requestAnimationFrame(frame);
    };
    const resume = () => {
      cancelAnimationFrame(this.raf);
      if (!document.hidden) {
        this.last = performance.now();
        this.raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", resume);
    resume();
    return () => {
      disposed = true;
      document.removeEventListener("visibilitychange", resume);
      stopWater();
      cancelAnimationFrame(this.raf);
      removeEventListener("resize", size);
    };
  }

  private get unit() {
    return Math.max(150, Math.min(250, Math.sqrt(this.w * this.h) * 0.2));
  }

  add(name: string, variety: VarietyId, size = rnd(0.72, 1), arrive = false): Koi {
    const edge = Math.random() < 0.5;
    const x = arrive ? (edge ? -60 : this.w + 60) : rnd(0.12, 0.88) * this.w;
    const y = rnd(0.2, 0.8) * this.h;
    const dir = arrive ? (edge ? 0 : Math.PI) : rnd(0, TAU);
    const seg = (this.unit * size) / N;
    const koi: Koi = {
      id: this.nextId++, name, variety, size, x, y, dir, speed: 40, phase: rnd(0, TAU), seed: rnd(0, 9), eaten: 0, here: arrive ? 0.3 : 1, leaving: false,
      spine: Array.from({ length: N }, (_, i) => ({ x: x - Math.cos(dir) * seg * i, y: y - Math.sin(dir) * seg * i })),
    };
    this.koi.push(koi);
    return koi;
  }

  release(id: number) {
    const koi = this.koi.find((k) => k.id === id);
    if (koi) koi.leaving = true;
    if (this.follow === id) this.follow = null;
    if (this.selected === id) this.selected = null;
  }

  setSeason(season: Season) {
    if (season === this.season) return;
    this.season = season;
    this.oldFloor = this.floor;
    this.floor = this.paintFloor();
    this.fade = 0;
    this.dress();
  }

  setTime(time: Time) {
    this.time = time;
    this.dress();
  }

  feed(x: number, y: number, n = 7) {
    this.ripple(x, y, 90);
    for (let i = 0; i < n; i++) {
      const a = rnd(0, TAU);
      const v = rnd(8, 60);
      this.food.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0 });
    }
    if (this.food.length > 90) this.food.splice(0, this.food.length - 90);
  }

  scatter() {
    for (let i = 0; i < 6; i++) this.feed(rnd(0.2, 0.8) * this.w, rnd(0.25, 0.7) * this.h, 5);
  }

  hit(x: number, y: number, slack = 6): Koi | null {
    let best: Koi | null = null;
    let near = this.unit * 0.13 + slack;
    for (const k of this.koi) {
      if (k.leaving) continue;
      for (const s of k.spine) {
        const d = Math.hypot(s.x - x, s.y - y);
        if (d < near) { near = d; best = k; }
      }
    }
    return best;
  }

  moveLoupe(x: number, y: number) {
    this.loupe.x = Math.max(20, Math.min(this.w - 20, x));
    this.loupe.y = Math.max(20, Math.min(this.h - 20, y));
    this.onLoupe(this.loupe.x, this.loupe.y);
  }

  private ripple(x: number, y: number, max: number, w = 1) {
    this.ripples.push({ x, y, r: 2, max, w });
    if (this.ripples.length > 70) this.ripples.shift();
  }

  /** Set out what floats on the water for the season and the hour. */
  private dress() {
    for (const f of this.floaters) f.gone = true;
    const { w, h } = this;
    const k = Math.sqrt(w * h) / 1000;
    const put = (kind: Floater["kind"], n: number, r0: number, r1: number, drift: number, edge = false) => {
      for (let i = 0; i < Math.round(n); i++) {
        let x = rnd(0, w);
        let y = rnd(0, h);
        if (edge) {
          const side = Math.floor(Math.random() * 4);
          if (side < 2) x = side ? w - rnd(-20, w * 0.1) : rnd(-20, w * 0.1);
          else y = side === 2 ? rnd(-20, h * 0.12) : h - rnd(-20, h * 0.12);
        }
        this.floaters.push({ kind, x, y, r: rnd(r0, r1), a: rnd(0, TAU), spin: rnd(-0.12, 0.12) * (drift ? 1 : 0.15), vx: rnd(-1, 1) * drift, vy: rnd(-1, 1) * drift, hue: Math.random(), grow: -rnd(0, 0.6), gone: false });
      }
    };
    if (this.season === "spring") { put("pad", 7 * k, 26, 52, 0, true); put("petal", 70 * k * k + 15, 7, 13, 9); }
    if (this.season === "summer") { put("pad", 20 * k, 34, 86, 0, true); put("lotus", 5 * k + 1, 30, 44, 0, true); }
    if (this.season === "autumn") put("maple", 34 * k * k + 12, 15, 31, 7);
    if (this.season === "winter") put("ice", 18 * k, 50, 130, 0, true);
    if (this.time !== "day") put("lantern", (this.time === "night" ? 8 : 5) * k + 1, 20, 27, 6);
  }

  private step(dt: number) {
    const pace = this.calm ? 0.45 : 1;
    this.clock += dt * pace;
    this.fade = Math.min(1, this.fade + dt / 1.1);
    if (this.fade === 1) this.oldFloor = null;
    const ease = 1 - Math.exp(-dt * 2.2);
    this.dusk += ((this.time === "dusk" ? 1 : 0) - this.dusk) * ease;
    this.night += ((this.time === "night" ? 1 : 0) - this.night) * ease;
    const flow = this.water.current / 100;
    const { w, h } = this;

    for (const f of this.food) {
      f.age += dt;
      f.vx *= 0.96;
      f.vy *= 0.96;
      f.x += (f.vx + flow * 16) * dt;
      f.y += f.vy * dt;
    }
    this.food = this.food.filter((f) => f.age < 22);

    for (const k of this.koi) {
      const L = this.unit * k.size;
      k.here = k.leaving ? k.here - dt * 0.35 : Math.min(1, k.here + dt * 0.5);
      let want = k.dir + Math.sin(this.clock * 0.35 + k.seed * 5) * 0.7 + Math.sin(this.clock * 0.13 + k.seed * 11) * 0.5;
      let speed = 26 + 24 * (0.5 + 0.5 * Math.sin(this.clock * 0.5 + k.seed * 7)) + flow * 34;
      let agility = 1.1;
      const m = L * 0.75;
      if (k.x < m || k.x > w - m || k.y < m || k.y > h - m) {
        want = Math.atan2(h / 2 - k.y, w / 2 - k.x);
        agility = 1.7;
      }
      for (const o of this.koi) {
        if (o === k) continue;
        const dx = k.x - o.x;
        const dy = k.y - o.y;
        const d = Math.hypot(dx, dy);
        if (d < L * 0.45) want = k.dir + turn(k.dir, Math.atan2(dy, dx)) * 0.5;
      }
      let meal: Food | null = null;
      let near = L * (k.variety === "chagoi" ? 5 : 3.2);
      for (const f of this.food) {
        const d = Math.hypot(f.x - k.x, f.y - k.y);
        if (d < near && f.age > 0.4) { near = d; meal = f; }
      }
      if (meal && !k.leaving) {
        want = Math.atan2(meal.y - k.y, meal.x - k.x);
        speed = Math.min(170, 60 + near) * (Math.abs(turn(k.dir, want)) > 1.2 ? 0.45 : 1);
        agility = 4;
        if (near < L * 0.09) {
          this.food.splice(this.food.indexOf(meal), 1);
          this.ripple(meal.x, meal.y, 46, 0.8);
          k.eaten++;
          k.size = Math.min(1.25, k.size + 0.004);
        }
      }
      if (k.leaving) { speed = 190; want = k.x > w / 2 ? 0 : Math.PI; agility = 3; }
      const dt2 = dt * pace;
      k.dir += Math.max(-agility, Math.min(agility, turn(k.dir, want) * 1.6)) * dt2;
      k.speed += (speed - k.speed) * Math.min(1, dt * 2.4);
      k.phase += dt2 * (2.2 + k.speed * 0.075);
      k.x += (Math.cos(k.dir) * k.speed + flow * 6) * dt2;
      k.y += Math.sin(k.dir) * k.speed * dt2;
      const seg = (L * 0.8 * (0.4 + 0.6 * Math.max(0, k.here))) / (N - 1);
      k.spine[0].x = k.x;
      k.spine[0].y = k.y;
      for (let i = 1; i < N; i++) {
        const a = k.spine[i - 1];
        const b = k.spine[i];
        const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        b.x = a.x + ((b.x - a.x) / d) * seg;
        b.y = a.y + ((b.y - a.y) / d) * seg;
      }
    }
    this.koi = this.koi.filter((k) => k.here > 0);

    for (const r of this.ripples) r.r += dt * (34 + r.max * 0.35);
    this.ripples = this.ripples.filter((r) => r.r < r.max);
    if (this.water.rain && Math.random() < dt * (this.calm ? 6 : 34)) this.ripple(rnd(0, w), rnd(0, h), rnd(18, 44), 0.75);

    for (const f of this.floaters) {
      f.grow = f.gone ? f.grow - dt * 1.6 : Math.min(1, f.grow + dt * 1.1);
      const light = f.kind === "petal" || f.kind === "maple" || f.kind === "lantern";
      if (light) {
        for (const r of this.ripples) {
          const dx = f.x - r.x;
          const dy = f.y - r.y;
          const d = Math.hypot(dx, dy) || 1;
          if (Math.abs(d - r.r) < 14) { f.vx += (dx / d) * 26 * dt * r.w; f.vy += (dy / d) * 26 * dt * r.w; }
        }
        f.vx *= 1 - dt * 0.12;
        f.vy *= 1 - dt * 0.12;
        f.x += (f.vx + flow * 30 + 2) * dt * pace;
        f.y += (f.vy + Math.sin(this.clock * 0.4 + f.hue * 9) * 3) * dt * pace;
        const e = f.r * 3;
        if (f.x > w + e) f.x = -e;
        if (f.x < -e) f.x = w + e;
        if (f.y > h + e) f.y = -e;
        if (f.y < -e) f.y = h + e;
      }
      f.a += f.spin * dt * pace + (light ? 0 : Math.sin(this.clock * 0.6 + f.hue * 9) * 0.0004);
    }
    this.floaters = this.floaters.filter((f) => !f.gone || f.grow > 0);

    if (this.season === "winter" && this.flakes.length < 70) this.flakes.push({ x: rnd(0, w), y: rnd(0, h), z: 1 });
    for (const f of this.flakes) { f.z -= dt * 0.28 * pace; f.x += dt * 14; }
    this.flakes = this.flakes.filter((f) => f.z > 0);

    const chased = this.follow === null ? null : this.koi.find((k) => k.id === this.follow);
    if (chased && this.loupe.on) {
      const c = chased.spine[5];
      const e = 1 - Math.exp(-dt * 5);
      this.moveLoupe(this.loupe.x + (c.x - this.loupe.x) * e, this.loupe.y + (c.y - this.loupe.y) * e);
    }
    let spot: Koi | null = null;
    let near = this.loupe.r * 0.8;
    if (this.loupe.on)
      for (const k of this.koi)
        for (const s of k.spine) {
          const d = Math.hypot(s.x - this.loupe.x, s.y - this.loupe.y);
          if (d < near) { near = d; spot = k; }
        }
    if ((spot?.id ?? null) !== this.spotted) {
      this.spotted = spot?.id ?? null;
      this.onSpot(spot);
    }
  }

  private paintFloor() {
    const s = SEASONS[this.season];
    const { w, h } = this;
    const c = sheet(w * this.dpr, h * this.dpr);
    const ctx = c.getContext("2d")!;
    ctx.scale(this.dpr, this.dpr);
    const g = ctx.createRadialGradient(w * 0.42, h * 0.36, 0, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.6);
    g.addColorStop(0, s.shallow);
    g.addColorStop(1, s.deep);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < (w * h) / 2600; i++) {
      const r = rnd(5, 30) * (Math.random() < 0.12 ? 1.9 : 1);
      ctx.globalAlpha = rnd(0.1, 0.32);
      ctx.fillStyle = s.stones[i % 4];
      ctx.beginPath();
      ctx.ellipse(rnd(0, w), rnd(0, h), r, r * rnd(0.6, 0.95), rnd(0, TAU), 0, TAU);
      ctx.fill();
    }
    // The season, brushed on the bottom of the pond.
    const size = Math.min(w * 0.86, h * 0.8);
    ctx.globalAlpha = 0.27;
    ctx.fillStyle = s.light;
    ctx.font = `${size}px "Yuji Boku", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(s.kanji, w * 0.5, h * 0.5);
    ctx.globalAlpha = 1;
    return c;
  }

  private draw() {
    const { ctx, w, h, dpr } = this;
    if (!w || !this.floor) return;
    const s = SEASONS[this.season];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    if (this.oldFloor) ctx.drawImage(this.oldFloor, 0, 0, w, h);
    ctx.globalAlpha = this.fade;
    ctx.drawImage(this.floor, 0, 0, w, h);

    const sun = 1 - this.dusk * 0.45 - this.night * 0.8;
    ctx.fillStyle = "#04141c";
    for (const f of this.floaters) {
      if (f.grow <= 0 || f.kind === "ice") continue;
      ctx.globalAlpha = 0.2 * sun * f.grow;
      ctx.beginPath();
      ctx.ellipse(f.x + 20, f.y + 28, f.r * 0.95 * f.grow, f.r * (f.kind === "petal" ? 0.6 : 0.9) * f.grow, f.a, 0, TAU);
      ctx.fill();
    }
    const shapes = this.koi.map((k) => shapeKoi(k, this.unit));
    this.koi.forEach((k, i) => {
      ctx.save();
      ctx.translate(16, 24);
      ctx.fillStyle = "#04141c";
      ctx.globalAlpha = 0.24 * k.here;
      shapes[i].shadow(ctx);
      ctx.restore();
    });
    for (const shape of shapes) shape.body(ctx);

    // Murk: less clarity, more water between you and them.
    ctx.globalAlpha = (1 - this.water.clarity / 100) * 0.72;
    ctx.fillStyle = s.deep;
    ctx.fillRect(0, 0, w, h);

    this.caustics(sun * (0.35 + this.water.clarity / 150) * (this.water.rain ? 0.4 : 1));

    for (const r of this.ripples) {
      const k = 1 - r.r / r.max;
      for (const [gap, a] of [[0, 0.55], [7, 0.3]] as const) {
        if (r.r - gap < 1) continue;
        ctx.globalAlpha = a * k * r.w;
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.6 * r.w;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r - gap, 0, TAU);
        ctx.stroke();
      }
    }
    for (const f of this.food) {
      ctx.globalAlpha = Math.min(1, (22 - f.age) / 3);
      ctx.fillStyle = "#7c451c";
      ctx.beginPath();
      ctx.arc(f.x, f.y, 3.6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#d9944f";
      ctx.beginPath();
      ctx.arc(f.x - 0.8, f.y - 0.9, 2, 0, TAU);
      ctx.fill();
    }
    for (const f of this.floaters) if (f.kind !== "lantern") this.floater(f);
    ctx.fillStyle = "#fff";
    for (const f of this.flakes) {
      ctx.globalAlpha = Math.min(1, (1 - f.z) * 3) * Math.min(1, f.z * 4) * 0.9;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 1.4 + f.z * 4, 0, TAU);
      ctx.fill();
    }

    // The hour.
    ctx.globalCompositeOperation = "multiply";
    if (this.dusk > 0.01) {
      const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
      g.addColorStop(0, "#ffb27c");
      g.addColorStop(0.55, "#c9729a");
      g.addColorStop(1, "#5a4f9c");
      ctx.globalAlpha = this.dusk * 0.88;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    if (this.night > 0.01) {
      ctx.globalAlpha = this.night * 0.9;
      ctx.fillStyle = "#283b78";
      ctx.fillRect(0, 0, w, h);
    }
    for (const f of this.floaters) if (f.kind === "lantern") this.lantern(f);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    if (this.loupe.on) {
      const { x, y, r } = this.loupe;
      const zoom = 1.55;
      const q = (r / zoom) * dpr;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.clip();
      ctx.drawImage(this.canvas, x * dpr - q, y * dpr - q, q * 2, q * 2, x - r, y - r, r * 2, r * 2);
      ctx.restore();
    }
  }

  private caustics(alpha: number) {
    if (alpha <= 0 || !this.masks.length) return;
    const { ctx, w, h, clock } = this;
    let tiles = this.tiles.get(this.season);
    if (!tiles) {
      const c = SEASONS[this.season].light;
      this.tiles.set(this.season, (tiles = this.masks.map((mask) => causticTile(c, mask))));
    }
    ctx.globalCompositeOperation = "lighter";
    const flow = 5 + this.water.current * 0.22;
    tiles.forEach((tile, i) => {
      const size = i ? 430 : 610;
      // Whole device pixels, or the tiles' soft edges add up to visible seams.
      const wrap = (v: number) => Math.round(((((v % size) + size) % size) - size) * this.dpr) / this.dpr;
      const ox = wrap(clock * flow * (i ? 1 : 0.6) + Math.sin(clock * 0.3 + i) * 22);
      const oy = wrap((i ? -1 : 1) * clock * 5 + Math.cos(clock * 0.24 + i) * 22);
      ctx.globalAlpha = alpha * (i ? 0.2 : 0.3);
      for (let x = ox; x < w; x += size) for (let y = oy; y < h; y += size) ctx.drawImage(tile, x, y, size, size);
    });
    ctx.globalCompositeOperation = "source-over";
  }

  private lantern(f: Floater) {
    if (f.grow <= 0) return;
    const { ctx } = this;
    const c = this.water.lantern;
    const lit = f.grow * (0.93 + 0.07 * Math.sin(this.clock * 7 + f.hue * 20));
    ctx.globalCompositeOperation = "lighter";
    const R = f.r * 9;
    const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, R);
    g.addColorStop(0, c + "b0");
    g.addColorStop(0.3, c + "48");
    g.addColorStop(1, c + "00");
    ctx.globalAlpha = lit;
    ctx.fillStyle = g;
    ctx.fillRect(f.x - R, f.y - R, R * 2, R * 2);
    ctx.globalCompositeOperation = "source-over";
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.a);
    const r = f.r * f.grow;
    ctx.fillStyle = "#3c2516";
    ctx.beginPath();
    ctx.roundRect(-r, -r, r * 2, r * 2, 4);
    ctx.fill();
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.roundRect(-r * 0.84, -r * 0.84, r * 1.68, r * 1.68, 3);
    ctx.fill();
    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    core.addColorStop(0, "#fffdf0");
    core.addColorStop(1, "#fffdf000");
    ctx.fillStyle = core;
    ctx.fillRect(-r * 0.84, -r * 0.84, r * 1.68, r * 1.68);
    ctx.strokeStyle = "#3c251699";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-r, -r); ctx.lineTo(r, r); ctx.moveTo(r, -r); ctx.lineTo(-r, r);
    ctx.stroke();
    ctx.restore();
  }

  private floater(f: Floater) {
    if (f.grow <= 0) return;
    const { ctx } = this;
    const k = 1 - (1 - f.grow) ** 3;
    const r = f.r;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.a);
    ctx.scale(k, k);
    ctx.globalAlpha = 1;
    if (f.kind === "pad") {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, f.hue < 0.5 ? "#9ccb56" : "#7dbb58");
      g.addColorStop(1, f.hue < 0.5 ? "#3f8a3c" : "#2c7747");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, 0.16, TAU - 0.16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#d6eea088";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let i = 1; i < 12; i++) {
        const a = (i / 12) * TAU;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
      }
      ctx.stroke();
    } else if (f.kind === "lotus") {
      for (const [n, len, c] of [[9, 1, "#f59ac0"], [8, 0.78, "#fbbdd6"], [6, 0.54, "#ffe3ee"]] as const) {
        ctx.fillStyle = c;
        ctx.strokeStyle = "#d9628f55";
        ctx.lineWidth = 0.8;
        for (let i = 0; i < n; i++) {
          ctx.save();
          ctx.rotate((i / n) * TAU + len);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(r * 0.3 * len, -r * 0.34, r * 0.85 * len, -r * 0.24, r * len, 0);
          ctx.bezierCurveTo(r * 0.85 * len, r * 0.24, r * 0.3 * len, r * 0.34, 0, 0);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.fillStyle = "#f7c948";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.18, 0, TAU);
      ctx.fill();
    } else if (f.kind === "petal") {
      ctx.fillStyle = ["#ffd3e2", "#ffb9d2", "#fff0f5"][Math.floor(f.hue * 3)];
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.bezierCurveTo(-r * 0.4, -r * 0.8, r * 0.6, -r * 0.75, r, -r * 0.2);
      ctx.lineTo(r * 0.78, 0);
      ctx.lineTo(r, r * 0.2);
      ctx.bezierCurveTo(r * 0.6, r * 0.75, -r * 0.4, r * 0.8, -r, 0);
      ctx.fill();
    } else if (f.kind === "maple") {
      ctx.fillStyle = ["#d9341c", "#ee6a1f", "#f2a127", "#b3221f"][Math.floor(f.hue * 4)];
      ctx.beginPath();
      const lobes = [0.5, 0.82, 1, 0.82, 0.5];
      ctx.moveTo(-r * 0.25, 0);
      lobes.forEach((len, i) => {
        const a = (i - 2) * 0.82;
        ctx.lineTo(Math.cos(a - 0.17) * r * len * 0.62, Math.sin(a - 0.17) * r * len * 0.62);
        ctx.lineTo(Math.cos(a) * r * len, Math.sin(a) * r * len);
        ctx.lineTo(Math.cos(a + 0.17) * r * len * 0.62, Math.sin(a + 0.17) * r * len * 0.62);
        if (i < 4) ctx.lineTo(Math.cos(a + 0.41) * r * 0.27, Math.sin(a + 0.41) * r * 0.27);
      });
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#5e1a1277";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i - 2) * 0.82;
        ctx.moveTo(-r * 0.2, 0);
        ctx.lineTo(Math.cos(a) * r * lobes[i] * 0.8, Math.sin(a) * r * lobes[i] * 0.8);
      }
      ctx.moveTo(-r * 0.2, 0);
      ctx.lineTo(-r * 0.8, r * 0.1);
      ctx.stroke();
    } else if (f.kind === "ice") {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        const q = r * (0.78 + 0.22 * Math.sin(i * 2.4 + f.hue * 20));
        ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q);
      }
      ctx.closePath();
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = "#e6f3fc";
      ctx.fill();
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, -r * 0.1); ctx.lineTo(r * 0.05, r * 0.08); ctx.lineTo(r * 0.5, -r * 0.35);
      ctx.moveTo(r * 0.05, r * 0.08); ctx.lineTo(r * 0.2, r * 0.6);
      ctx.stroke();
    }
    ctx.restore();
  }
}
