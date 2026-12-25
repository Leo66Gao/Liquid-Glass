import { c as e, i as t, l as n, o as r, s as i } from "./backdrop-8Fawyo_E.js";
import { W as a, w as o } from "./range-DpTvqxvj.js";
// src/capture/css.ts
var s = [
	0,
	0,
	0,
	0
], c = (e) => {
	let t = Number.parseFloat(e);
	return Number.isFinite(t) ? t : 0;
};
function l(e, t) {
	let n = [], r = 0, i = "", a = 0;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o];
		if (i) s === i && (i = "");
		else if (s === "\"" || s === "'") i = s;
		else if (s === "(") r += 1;
		else if (s === ")") --r;
		else if (r === 0 && (t === " " ? s === " " || s === "\n" || s === "	" : s === t)) {
			let t = e.slice(a, o).trim();
			t && n.push(t), a = o + 1;
		}
	}
	let o = e.slice(a).trim();
	return o && n.push(o), n;
}
function u(e, t) {
	let n = /^(-?[\d.]+(?:e-?\d+)?)(px|%)?$/i.exec(e);
	if (!n) return null;
	let r = Number.parseFloat(n[1] ?? "");
	return Number.isFinite(r) ? n[2] === "%" ? r / 100 * t : r : null;
}
function d(e, t, n) {
	if (e === "0px" || e === "") return [0, 0];
	let [r = "0", i = r] = e.split(" ");
	return [Math.max(0, u(r, t) ?? c(r)), Math.max(0, u(i, n) ?? c(i))];
}
function f(e, t, n, r) {
	let i = e.borderTopLeftRadius, a = e.borderTopRightRadius, o = e.borderBottomRightRadius, c = e.borderBottomLeftRadius;
	if (i === "0px" && a === "0px" && o === "0px" && c === "0px") return s;
	let l = d(i, t, n), u = d(a, t, n), f = d(o, t, n), p = d(c, t, n), m = 1, h = (e, t) => {
		e > t && e > 0 && (m = Math.min(m, t / e));
	};
	h(l[0] + u[0], t), h(p[0] + f[0], t), h(l[1] + p[1], n), h(u[1] + f[1], n);
	let g = (e) => Math.min(e[0], e[1]) * m * r;
	return [
		g(l),
		g(u),
		g(f),
		g(p)
	];
}
function p(e, t, n, r, i) {
	return [
		Math.max(0, e[0] - Math.max(t, i)),
		Math.max(0, e[1] - Math.max(t, n)),
		Math.max(0, e[2] - Math.max(r, n)),
		Math.max(0, e[3] - Math.max(r, i))
	];
}
function m(e, t, n, r, i) {
	return {
		x: e.x + i,
		y: e.y + t,
		width: Math.max(0, e.width - i - n),
		height: Math.max(0, e.height - t - r)
	};
}
var h = (e) => /^-?[\d.]+(?:e-?\d+)?(px)?$/i.test(e);
function g(e, t) {
	if (e === "none" || e === "") return [];
	let r = [];
	for (let i of l(e, ",")) {
		let e = l(i, " ");
		if (e.includes("inset")) continue;
		let a = [], o = "";
		for (let n of e) h(n) ? a.push(c(n) * t) : o = o ? `${o} ${n}` : n;
		let s = n(o || "currentcolor");
		!s || s[3] <= 0 || a.length < 2 || r.push({
			x: a[0] ?? 0,
			y: a[1] ?? 0,
			blur: Math.max(0, a[2] ?? 0),
			spread: a[3] ?? 0,
			color: s
		});
	}
	return r;
}
function _(e) {
	if (e === "none" || e === "") return [];
	let t = [];
	for (let r of l(e, ",")) {
		let e = [], i = "";
		for (let t of l(r, " ")) h(t) ? e.push(c(t)) : i = i ? `${i} ${t}` : t;
		let a = n(i || "currentcolor");
		!a || a[3] <= 0 || t.push([
			e[0] ?? 0,
			e[1] ?? 0,
			Math.max(0, e[2] ?? 0),
			i
		]);
	}
	return t.slice(0, 4);
}
var v = /^matrix\(([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),/, y = /^matrix3d\(([^,]+),\s*([^,]+),\s*([^,]+),\s*[^,]+,\s*([^,]+),\s*([^,]+),/;
function b(e, t, n) {
	let r = 1;
	if (e !== "none") {
		let t = v.exec(e);
		if (t) r = Math.hypot(Number(t[1]), Number(t[2])) || 1;
		else {
			let t = y.exec(e);
			t && (r = Math.hypot(Number(t[1]), Number(t[2])) || 1);
		}
	}
	if (t !== "none" && t !== "") {
		let e = Number.parseFloat(t);
		Number.isFinite(e) && e > 0 && (r *= t.trim().split(/\s+/)[0]?.endsWith("%") ? e / 100 : e);
	}
	if (n && n !== "1" && n !== "normal") {
		let e = Number.parseFloat(n);
		Number.isFinite(e) && e > 0 && (r *= n.endsWith("%") ? e / 100 : e);
	}
	return r;
}
var x = (e, t, n = .01) => Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n && Math.abs(e.width - t.width) < n && Math.abs(e.height - t.height) < n, S = (e, t) => e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height, C = (e, t) => t.x >= e.x && t.y >= e.y && t.x + t.width <= e.x + e.width && t.y + t.height <= e.y + e.height, w = (e, t, n) => ({
	x: e.x - t,
	y: e.y - n,
	width: e.width + t * 2,
	height: e.height + n * 2
}), T = (e, t, n) => ({
	x: e.x + t,
	y: e.y + n,
	width: e.width,
	height: e.height
}), E = /* @__PURE__ */ new WeakSet();
function D(e) {
	let t = e.transferToImageBitmap();
	return E.add(t), t;
}
function O(e) {
	return E.has(e);
}
// src/capture/media.ts
var k = /* @__PURE__ */ new Map(), A;
function j(e) {
	if (!(A ??= new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 }))) return !1;
	try {
		return A.clearRect(0, 0, 1, 1), A.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 1), A.getImageData(0, 0, 1, 1), !0;
	} catch {
		return A = void 0, !1;
	}
}
var M = (e) => {
	if (e.startsWith("data:") || e.startsWith("blob:")) return !0;
	try {
		return new URL(e, location.href).origin === location.origin;
	} catch {
		return !1;
	}
}, N = (e) => /\.(?:jpe?g|png|webp|avif|gif)(?:[?#]|$)/i.test(e), P = (e) => /^data:image\/svg\+xml[;,]/i.test(e);
function F(e, t) {
	if (M(t) && !P(t) || e.crossOrigin !== null && N(t)) return !0;
	let n = `${e.crossOrigin ?? ""}|${t}`, r = k.get(n);
	if (r !== void 0) return r;
	let i = j(e);
	return k.size > 2048 && k.clear(), k.set(n, i), i;
}
function I(e) {
	if (e.srcObject) return !0;
	let t = e.currentSrc || e.src;
	return t ? M(t) || e.crossOrigin !== null : !1;
}
var L = /* @__PURE__ */ new WeakSet();
function ee(e) {
	return !L.has(e);
}
function R(e, t, n) {
	if (!e) return t / 2;
	switch (e) {
		case "left":
		case "top": return 0;
		case "right":
		case "bottom": return t;
		case "center": return t / 2;
	}
	let r = /^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(e);
	if (r) {
		let e = Number(r[3]) * n;
		return Number(r[1]) / 100 * t + (r[2] === "-" ? -e : e);
	}
	return e.endsWith("%") ? Number.parseFloat(e) / 100 * t : (u(e, t) ?? t / 2) * (e.endsWith("px") ? n : 1);
}
function z(e, t, n, r, i) {
	let a = r.width, o = r.height;
	if (!(a > 0 && o > 0 && n.width > 0 && n.height > 0)) return null;
	let s = n.width, c = n.height, u = Math.min(n.width / a, n.height / o), d = Math.max(n.width / a, n.height / o);
	switch (e) {
		case "contain":
			s = a * u, c = o * u;
			break;
		case "cover":
			s = a * d, c = o * d;
			break;
		case "none":
			s = a * i, c = o * i;
			break;
		case "scale-down": {
			let e = Math.min(u, i);
			s = a * e, c = o * e;
		}
	}
	let [f = "50%", p = "50%"] = l(t, " "), m = n.x + R(f, n.width - s, i), h = n.y + R(p, n.height - c, i), g = Math.max(n.x, m), _ = Math.max(n.y, h), v = Math.min(n.x + n.width, m + s), y = Math.min(n.y + n.height, h + c);
	if (v <= g || y <= _) return null;
	let b = a / s, x = o / c;
	return {
		dest: {
			x: g,
			y: _,
			width: v - g,
			height: y - _
		},
		source: {
			x: (g - m) * b,
			y: (_ - h) * x,
			width: (v - g) * b,
			height: (y - _) * x
		},
		object: {
			width: s,
			height: c
		}
	};
}
var B = 4096;
function V(e, t, n, r) {
	let i = Math.max(1, t.width * n), a = r ? i / e.width : Math.min(1, i / e.width);
	return a = Math.min(a, B / e.width, B / e.height), {
		width: Math.max(1, Math.round(e.width * a)),
		height: Math.max(1, Math.round(e.height * a))
	};
}
var H = (e) => /\.svgz?(\?|#|$)/i.test(e) || e.startsWith("data:image/svg");
function U(e, t) {
	let n = H(e.currentSrc || e.src);
	return e.naturalWidth > 0 && e.naturalHeight > 0 ? {
		width: e.naturalWidth,
		height: e.naturalHeight,
		vector: n
	} : {
		width: Math.max(1, t.width),
		height: Math.max(1, t.height),
		vector: !0
	};
}
var te = /* @__PURE__ */ new WeakSet();
function W(e) {
	if (typeof structuredClone != "function") return j(e) ? e : null;
	try {
		return structuredClone(e, { transfer: [e] });
	} catch {
		return null;
	}
}
var ne = 9216;
async function re(e, t) {
	let n = e.currentSrc || e.src;
	if (e.naturalWidth * e.naturalHeight < ne || H(n)) return null;
	let r = e.crossOrigin !== null;
	if (!n.startsWith("blob:") && !(/^https?:/.test(n) && (r || M(n)))) return null;
	try {
		let r = e.crossOrigin === "use-credentials" ? "include" : "same-origin", i = await fetch(n, {
			cache: "force-cache",
			credentials: r
		});
		return i.ok ? await createImageBitmap(await i.blob(), t) : null;
	} catch {
		return null;
	}
}
async function G(e, t, n) {
	let r = {
		resizeWidth: t,
		resizeHeight: n,
		resizeQuality: "high",
		premultiplyAlpha: "premultiply"
	};
	if (e instanceof HTMLImageElement) {
		let t = await re(e, r);
		if (t) return t;
	}
	try {
		let t = await createImageBitmap(e, r);
		if (e instanceof HTMLImageElement) return t;
		let n = te.has(e) ? W(t) : j(t) ? t : null;
		return n ? (te.add(e), n) : (t.close(), e instanceof HTMLCanvasElement && L.add(e), null);
	} catch {
		try {
			let r = new OffscreenCanvas(t, n), i = r.getContext("2d");
			if (!i) return null;
			i.drawImage(e, 0, 0, t, n);
			let a = D(r);
			return j(a) ? a : (a.close(), null);
		} catch {
			return null;
		}
	}
}
var K = 512, q = /* @__PURE__ */ new Map();
function J(e, t, n) {
	let r = q.get(e);
	if (!r) {
		if (q.size >= K) {
			for (let [e, t] of q) if (t.state !== "loading" && (q.delete(e), q.size < K)) break;
		}
		let t = new Image();
		M(e) || (t.crossOrigin = "anonymous"), t.decoding = "async";
		let n = {
			image: t,
			state: "loading",
			waiting: /* @__PURE__ */ new Map()
		};
		r = n, q.set(e, n), t.src = e, t.decode().then(() => {
			n.state = F(t, e) ? "ready" : "failed";
			for (let [e, t] of n.waiting) t(e);
			n.waiting.clear();
		}, () => {
			n.state = "failed", n.waiting.clear();
		});
	}
	return r.state === "ready" ? r.image : (r.state === "loading" && r.waiting.set(t, n), null);
}
// src/capture/previews.ts
var ie = 240, ae = 260, oe = 3e6, se = 120;
function ce(e) {
	let { left: t, top: n, right: r, bottom: i } = e.getBoundingClientRect();
	return Math.max(0, -i, n - innerHeight) + Math.max(0, -r, t - innerWidth);
}
var le = (e, t) => {
	let n = Math.min(1, ie / Math.max(e, t, 1));
	return [Math.max(1, Math.round(e * n)), Math.max(1, Math.round(t * n))];
}, ue = class {
	store;
	root;
	made = /* @__PURE__ */ new Map();
	tried = /* @__PURE__ */ new Set();
	timer;
	working = !1;
	looks = 0;
	stopped = !1;
	constructor(e, t) {
		this.store = e, this.root = t;
	}
	get(e) {
		let t = this.made.get(e);
		if (t) return this.made.delete(e), this.made.set(e, t), t;
	}
	async from(e, t) {
		if (this.made.has(e) || this.stopped) return;
		let [n, r] = le(t.width, t.height);
		try {
			let i = {
				resizeWidth: n,
				resizeHeight: r,
				resizeQuality: "medium"
			};
			this.keep(e, await createImageBitmap(t, i));
		} catch {}
	}
	keep(e, t) {
		if (this.stopped || this.made.has(e)) {
			t.close();
			return;
		}
		let n = this.store.putSync(`small|${e}`, t);
		if (this.store.acquire(n), this.made.set(e, n), this.made.size <= ae) return;
		let [r, i] = this.made.entries().next().value;
		this.made.delete(r), this.store.release(i);
	}
	soon() {
		this.looks = 0, this.later(se);
	}
	later(e) {
		this.timer !== void 0 || this.working || this.stopped || (this.timer = setTimeout(() => {
			this.timer = void 0, this.work();
		}, e));
	}
	async work() {
		this.working = !0;
		let e = [...this.root.querySelectorAll("img")].filter((e) => this.wants(e)).map((e) => ({
			img: e,
			far: ce(e)
		})).sort((e, t) => e.far - t.far).slice(0, 160);
		for (let { img: t } of e) {
			for (; this.store.busy && !this.stopped;) await new Promise((e) => setTimeout(e, 16));
			if (this.stopped) break;
			if (!this.wants(t)) continue;
			let e = t.currentSrc || t.src;
			this.tried.add(e);
			let [n, r] = le(t.naturalWidth, t.naturalHeight), i = await G(t, n, r);
			i && this.keep(e, i);
		}
		this.working = !1;
		let t = [...this.root.querySelectorAll("img")].some((e) => !e.complete && e.loading !== "lazy");
		e.length ? this.later(se) : (t || this.looks < 3) && (this.looks += 1, this.looks < 30 && this.later(500));
	}
	wants(e) {
		let t = e.currentSrc || e.src;
		return !t || !e.complete || !e.naturalWidth || e.naturalWidth * e.naturalHeight > oe ? !1 : !this.made.has(t) && !this.tried.has(t) && F(e, t);
	}
	stop() {
		this.stopped = !0, clearTimeout(this.timer);
	}
}, de = 8388608, et = 512, tt = 3, nt = class {
	onReady;
	byKey = /* @__PURE__ */ new Map();
	idle = /* @__PURE__ */ new Set();
	idleDrawn = /* @__PURE__ */ new Set();
	drawn = /* @__PURE__ */ new WeakSet();
	idlePixels = 0;
	nextId = 1;
	uploads = /* @__PURE__ */ new Map();
	releases = [];
	sent = /* @__PURE__ */ new Set();
	disposed = !1;
	producing = 0;
	queue = /* @__PURE__ */ new Map();
	decoding = 0;
	constructor(e) {
		this.onReady = e;
	}
	get(e) {
		let t = this.byKey.get(e);
		return t && this.wake(t), t;
	}
	wake(e) {
		(this.idle.delete(e) || this.idleDrawn.delete(e)) && (this.idlePixels -= e.width * e.height);
	}
	create(e, t, n) {
		let r = {
			key: e,
			keep: n,
			bitmap: this.nextId++,
			state: "pending",
			width: 0,
			height: 0,
			refs: 0,
			waiting: /* @__PURE__ */ new Set(),
			owned: t,
			meta: null,
			generation: 0
		};
		return t || this.byKey.set(e, r), r;
	}
	putSync(e, t) {
		let n = this.create(e, !1, !0);
		return this.drawn.add(n), this.ready(n, t), n;
	}
	putAsync(e, t) {
		let n = this.create(e, !1, !0);
		return this.producing += 1, t().then((t) => {
			if (--this.producing, !t) return this.fail(n);
			this.disposed || this.byKey.get(e) !== n ? t.close() : (this.ready(n, t), this.onReady(n));
		}, () => {
			--this.producing, this.fail(n);
		}), n;
	}
	putDecoded(e, t, n) {
		let r = this.create(e, !1, !0);
		return this.queue.set(r, {
			distance: t,
			produce: n
		}), this.producing += 1, this.queue.size === 1 && queueMicrotask(this.next), r;
	}
	next = () => {
		for (; !this.disposed && this.decoding < tt && this.queue.size;) {
			let e = null, t = 1e400;
			for (let [n, { distance: r }] of this.queue) {
				let i = r();
				e && i >= t || (e = n, t = i);
			}
			let n = e, { produce: r } = this.queue.get(n);
			this.queue.delete(n), this.decoding += 1;
			let i = (e) => {
				--this.decoding, --this.producing, e ? this.disposed || this.byKey.get(n.key) !== n ? e.close() : (this.ready(n, e), this.onReady(n)) : this.fail(n), this.next();
			};
			r().then(i, () => i(null));
		}
	};
	get busy() {
		return this.producing > 0;
	}
	owned(e) {
		return this.create(e, !0, !1);
	}
	replace(e, t) {
		if (this.disposed) {
			t.close();
			return;
		}
		let n = e.state === "ready", r = e.width !== t.width || e.height !== t.height;
		this.ready(e, t), r && n && (e.generation += 1), (!n || r) && this.onReady(e);
	}
	ready(e, t) {
		e.state = "ready", e.width = t.width, e.height = t.height;
		let n = this.uploads.get(e.bitmap);
		n && n !== t && n.close(), this.uploads.set(e.bitmap, t);
	}
	fail(e) {
		e.state = "failed", e.waiting.clear(), !this.disposed && e.refs && this.onReady(e);
	}
	acquire(e) {
		e.refs += 1, e.refs === 1 && this.wake(e);
	}
	release(e) {
		--e.refs, e.refs > 0 || e.owned || (e.refs = 0, this.queue.delete(e) ? (--this.producing, this.free(e)) : e.state === "failed" ? this.byKey.delete(e.key) : e.keep ? ((this.drawn.has(e) ? this.idleDrawn : this.idle).add(e), this.idlePixels += e.width * e.height, this.trim(de, et)) : this.free(e));
	}
	trim(e, t) {
		for (let n of [this.idleDrawn, this.idle]) for (let r of n) {
			if (this.idlePixels <= e && this.idle.size + this.idleDrawn.size <= t) return;
			n.delete(r), this.idlePixels -= r.width * r.height, this.free(r);
		}
	}
	drop(e) {
		this.free(e);
	}
	free(e) {
		this.byKey.get(e.key) === e && this.byKey.delete(e.key), e.waiting.clear();
		let t = this.uploads.get(e.bitmap);
		t && (t.close(), this.uploads.delete(e.bitmap)), this.sent.delete(e.bitmap) && this.releases.push(e.bitmap), e.state = "failed";
	}
	hasPending() {
		return this.uploads.size > 0 || this.releases.length > 0;
	}
	take() {
		let e = [], t = [];
		for (let [n, r] of this.uploads) e.push({
			id: n,
			image: r,
			snapshot: O(r)
		}), t.push(r), this.sent.add(n);
		this.uploads = /* @__PURE__ */ new Map();
		let n = this.releases;
		return this.releases = [], {
			bitmaps: e,
			transfer: t,
			releases: n
		};
	}
	dispose() {
		this.disposed = !0, this.queue.clear();
		for (let e of this.uploads.values()) e.close();
		this.uploads.clear(), this.byKey.clear(), this.idle.clear(), this.idleDrawn.clear();
	}
}, Y = /* @__PURE__ */ new Float32Array(24), rt = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], it = class {
	scrollers = /* @__PURE__ */ new Map();
	scrollerOf = /* @__PURE__ */ new WeakMap();
	pinOf = /* @__PURE__ */ new Map();
	clips = /* @__PURE__ */ new Map();
	clipOf = /* @__PURE__ */ new WeakMap();
	nextScroller = 2;
	nextClip = 1;
	changedScrollers = /* @__PURE__ */ new Set();
	changedClips = /* @__PURE__ */ new Set();
	chains = /* @__PURE__ */ new Map();
	constructor() {
		this.scrollers.set(0, this.state(0, null, -1, 1)), this.scrollers.set(1, this.state(1, null, 0, 1)), this.changedScrollers.add(1);
	}
	state(e, t, n, r, i = !1) {
		let a = i && t ? this.place(t, n) : t ? {
			x: t.scrollLeft,
			y: t.scrollTop
		} : e === 0 ? {
			x: scrollX,
			y: scrollY
		} : {
			x: 0,
			y: 0
		};
		return {
			id: e,
			el: t,
			parent: n,
			baseX: a.x,
			baseY: a.y,
			zoom: r,
			cull: null,
			clip: 0,
			sticky: /* @__PURE__ */ new Set(),
			pinned: i,
			moved: !1
		};
	}
	begin() {
		this.chains.clear();
	}
	own(e) {
		let t = this.scrollers.get(e);
		if (!t) return {
			x: 0,
			y: 0
		};
		if (e === 0) return {
			x: scrollX - t.baseX,
			y: scrollY - t.baseY
		};
		if (e === 1) {
			let e = this.own(0);
			return {
				x: -e.x,
				y: -e.y
			};
		}
		let n = t.el;
		if (!n) return {
			x: 0,
			y: 0
		};
		if (t.pinned) {
			let e = this.place(n, t.parent);
			return {
				x: t.baseX - e.x,
				y: t.baseY - e.y
			};
		}
		return {
			x: (n.scrollLeft - t.baseX) * t.zoom,
			y: (n.scrollTop - t.baseY) * t.zoom
		};
	}
	place(e, t) {
		let { left: n, top: r } = e.getBoundingClientRect();
		for (let e = t, i = 0; e >= 0 && i < 64; i += 1) {
			let t = this.own(e);
			n += t.x, r += t.y, e = this.scrollers.get(e)?.parent ?? -1;
		}
		return {
			x: n,
			y: r
		};
	}
	pin(e, t) {
		let n = this.pinOf.get(e), r = n === void 0 ? void 0 : this.scrollers.get(n);
		return r && r.parent !== t && (this.unpin(e), r = void 0), r || (r = this.state(this.nextScroller++, e, t, 1, !0), this.scrollers.set(r.id, r), this.pinOf.set(e, r.id), this.changedScrollers.add(r.id)), r.id;
	}
	unpin(e) {
		let t = this.pinOf.get(e);
		t !== void 0 && (this.pinOf.delete(e), this.scrollers.delete(t), this.changedScrollers.delete(t), this.chains.clear());
	}
	isPinned(e) {
		return this.scrollers.get(e)?.pinned ?? !1;
	}
	chain(e) {
		let t = this.chains.get(e);
		if (t) return t;
		let n = 0, r = 0, i = 0;
		for (let t = e; t >= 0 && i < 64; i += 1) {
			let e = this.own(t);
			n += e.x, r += e.y, t = this.scrollers.get(t)?.parent ?? -1;
		}
		let a = {
			x: n,
			y: r
		};
		return this.chains.set(e, a), a;
	}
	normalise(e, t) {
		let n = this.chain(t);
		return {
			x: e.left + n.x,
			y: e.top + n.y,
			width: e.width,
			height: e.height
		};
	}
	scrollerFor(e) {
		let t = this.scrollerOf.get(e);
		return t === void 0 ? void 0 : this.scrollers.get(t);
	}
	ensureScroller(e, t, n, r) {
		let i = this.scrollerOf.get(e), a = i === void 0 ? void 0 : this.scrollers.get(i);
		return a ? a.parent !== t && (a.parent = t, this.changedScrollers.add(a.id), this.chains.clear()) : (a = this.state(this.nextScroller++, e, t, n), this.scrollers.set(a.id, a), this.scrollerOf.set(e, a.id), this.changedScrollers.add(a.id)), a.zoom = n, a.clip = r, a;
	}
	ensureClip(e, t, n, r, i) {
		let a = this.clipOf.get(e), o = a === void 0 ? void 0 : this.clips.get(a);
		if (o) return o.parent === t && o.scroller === n && x(o.rect, r) && rt(o.radii, i) || (o.parent = t, o.scroller = n, o.rect = r, o.radii = i, this.changedClips.add(o.id)), o.id;
		let s = this.nextClip++;
		return this.clips.set(s, {
			id: s,
			el: e,
			parent: t,
			scroller: n,
			rect: r,
			radii: i
		}), this.clipOf.set(e, s), this.changedClips.add(s), s;
	}
	clipRect(e) {
		return this.clips.get(e)?.rect ?? null;
	}
	clipScroller(e) {
		return this.clips.get(e)?.scroller ?? 0;
	}
	shiftClip(e, t, n) {
		let r = this.clips.get(e);
		r && (r.rect = {
			x: r.rect.x + t,
			y: r.rect.y + n,
			width: r.rect.width,
			height: r.rect.height
		}, this.changedClips.add(e));
	}
	deltas() {
		let e = new Float32Array(this.scrollers.size * 3);
		return this.fillDeltas(e), e;
	}
	movedFrom(e) {
		if (e.length !== this.scrollers.size * 3) return !0;
		Y.length < e.length && (Y = new Float32Array(e.length)), this.fillDeltas(Y);
		for (let t = 0; t < e.length; t += 1) if (Y[t] !== e[t]) return !0;
		return !1;
	}
	fillDeltas(e) {
		let t = scrollX, n = scrollY, r = this.scrollers.get(0), i = 0;
		for (let a of this.scrollers.values()) {
			let o, s;
			a.id === 0 ? (o = t - a.baseX, s = n - a.baseY) : a.id === 1 ? (o = r ? r.baseX - t : 0, s = r ? r.baseY - n : 0) : a.pinned ? {x: o, y: s} = this.own(a.id) : a.el ? (o = (a.el.scrollLeft - a.baseX) * a.zoom, s = (a.el.scrollTop - a.baseY) * a.zoom) : (o = 0, s = 0), e[i] = a.id, e[i + 1] = o, e[i + 2] = s, i += 3;
		}
	}
	prune() {
		for (let [e, t] of this.scrollers) t.el && !t.el.isConnected && (this.scrollers.delete(e), t.pinned ? this.pinOf.delete(t.el) : this.scrollerOf.delete(t.el));
		for (let [e, t] of this.clips) t.el.isConnected || (this.clips.delete(e), this.clipOf.delete(t.el), this.changedClips.delete(e));
	}
	hasChanges() {
		return this.changedScrollers.size > 0 || this.changedClips.size > 0;
	}
	take(e) {
		let t = [], n = [], r = e ? this.scrollers.keys() : this.changedScrollers.values();
		for (let e of r) {
			let n = this.scrollers.get(e);
			n && e !== 0 && t.push({
				id: e,
				parent: n.parent
			});
		}
		let i = e ? this.clips.keys() : this.changedClips.values();
		for (let e of i) {
			let t = this.clips.get(e);
			t && n.push({
				id: e,
				parent: t.parent,
				scroller: t.scroller,
				rect: t.rect,
				radii: t.radii
			});
		}
		return this.changedScrollers.clear(), this.changedClips.clear(), {
			scrollers: t,
			clips: n
		};
	}
};
// src/capture/order.ts
function at(e) {
	let t = [], n = [];
	ot(e, t, n);
	for (let e = 0; e < n.length; e += 1) {
		let r = n[e];
		r && ot(r, t, n);
	}
	return t;
}
function ot(e, t, n) {
	for (let n of e.drafts) t.push(n);
	let r = [], i = [];
	ct(e, i, r, n), r.length > 1 && r.sort((e, t) => e.z - t.z);
	let a = 0;
	for (; a < r.length && (r[a]?.z ?? 0) < 0; a += 1) st(r[a], t, n);
	for (let e of i) t.push(e);
	for (; a < r.length; a += 1) st(r[a], t, n);
}
function st(e, t, n) {
	if (e.context) ot(e, t, n);
	else {
		for (let n of e.drafts) t.push(n);
		ct(e, t, null, n);
	}
}
function ct(e, t, n, r) {
	for (let i of e.children) if (i.kind === "text") for (let e of i.drafts) t.push(e);
	else if (i.state === "drawn") {
		if (i.top) r.push(i);
		else if (i.layered) n && (n.push(i), i.context || lt(i, n));
		else {
			for (let e of i.drafts) t.push(e);
			ct(i, t, n, r);
		}
	}
}
function lt(e, t) {
	for (let n of e.children) n.kind === "text" || n.state !== "drawn" || n.top || (n.layered ? (t.push(n), n.context || lt(n, t)) : lt(n, t));
}
var X = 1024, ut = 1e-4, dt = 1e12;
function en(e, t) {
	let n = e.length, r = [], i = new Int32Array(n).fill(-1);
	for (let t = 0; t < n; t += 1) {
		let n = e[t]?.order ?? NaN;
		if (!Number.isFinite(n) || Math.abs(n) > dt) continue;
		let a = 0, o = r.length;
		for (; a < o;) {
			let t = a + o >> 1;
			(e[r[t] ?? 0]?.order ?? 0) < n ? a = t + 1 : o = t;
		}
		a > 0 && (i[t] = r[a - 1] ?? -1), r[a] = t;
	}
	let a = new Uint8Array(n);
	for (let e = r.length ? r[r.length - 1] ?? -1 : -1; e >= 0; e = i[e] ?? -1) a[e] = 1;
	let o = (e, n) => {
		e.order !== n && (e.order = n, t(e));
	}, s = (t, n, r, i) => {
		let a = n - t, s, c;
		if (a <= 0) return !0;
		if (!Number.isFinite(r) && !Number.isFinite(i)) s = 0, c = X;
		else if (!Number.isFinite(r)) s = i - X * (a + 1), c = X;
		else if (!Number.isFinite(i)) s = r, c = X;
		else if (c = (i - r) / (a + 1), s = r, c < ut) return !1;
		for (let n = 0; n < a; n += 1) {
			let r = e[t + n];
			r && o(r, s + c * (n + 1));
		}
		return !0;
	}, c = !0, l = -1, u = -1e400;
	for (let t = 0; t < n && c; t += 1) {
		if (!a[t]) continue;
		let n = e[t]?.order ?? 0;
		c = s(l + 1, t, u, n), l = t, u = n;
	}
	if (!(c &&= s(l + 1, n, u, 1e400))) for (let t = 0; t < n; t += 1) {
		let n = e[t];
		n && o(n, (t + 1) * X);
	}
}
// src/capture/ledger.ts
var tn = class {
	store;
	live = /* @__PURE__ */ new Map();
	sent = /* @__PURE__ */ new Map();
	touched = /* @__PURE__ */ new Map();
	retired = /* @__PURE__ */ new Set();
	released = [];
	structural = !1;
	upserts = /* @__PURE__ */ new Map();
	removes = /* @__PURE__ */ new Set();
	constructor(e) {
		this.store = e;
	}
	adopt(e) {
		let t = this.touched.get(e.key) ?? this.live.get(e.key);
		t && !Number.isFinite(e.order) && (e.order = t.order), this.touched.set(e.key, e), e.kind === "bitmap" && this.store.acquire(e.res), t && Number.isFinite(e.order) || (this.structural = !0);
	}
	retire(e) {
		this.touched.get(e.key) === e && this.touched.delete(e.key), this.retired.add(e.key), e.kind === "bitmap" && this.released.push(e.res);
	}
	markStructural() {
		this.structural = !0;
	}
	touch(e) {
		this.touched.set(e.key, e);
	}
	get pending() {
		return this.touched.size > 0 || this.retired.size > 0 || this.upserts.size > 0 || this.removes.size > 0;
	}
	commit(e) {
		this.structural && e && en(at(e), (e) => this.touched.set(e.key, e));
		for (let e of this.retired) !this.touched.has(e) && this.live.has(e) && (this.live.delete(e), this.upserts.delete(e), this.sent.delete(e) && this.removes.add(e));
		for (let e of this.touched.values()) this.live.set(e.key, e), this.emit(e);
		for (let e of this.released) this.store.release(e);
		this.touched.clear(), this.retired.clear(), this.released.length = 0, this.structural = !1;
	}
	ready(e) {
		let t = [...e.waiting];
		e.waiting.clear();
		for (let n of t) {
			let t = this.live.get(n);
			t && t.kind === "bitmap" && t.res === e && this.emit(t);
		}
	}
	emit(e) {
		if (!Number.isFinite(e.order)) return;
		let t;
		if (e.kind === "bitmap" && e.res.state !== "ready") {
			if (e.res.state !== "pending") return;
			e.res.waiting.add(e.key);
			let { small: n } = e;
			if (n?.state !== "ready") return;
			t = nn(e, n);
		} else t = nn(e);
		let n = this.sent.get(e.key);
		n && rn(n, t) || (this.sent.set(e.key, t), this.upserts.set(e.key, t), this.removes.delete(e.key));
	}
	take() {
		let e = [...this.upserts.values()], t = [...this.removes];
		return this.upserts.clear(), this.removes.clear(), {
			upsert: e,
			remove: t
		};
	}
	clearSent() {
		this.sent.clear(), this.upserts.clear(), this.removes.clear();
	}
};
function nn(e, t) {
	let n = {
		key: e.key,
		owner: e.owner,
		order: e.order,
		scroller: e.scroller,
		clip: e.clip,
		opacity: e.opacity,
		rect: e.rect,
		radii: e.radii
	};
	if (e.kind === "box") return {
		kind: "box",
		...n,
		fill: e.fill,
		border: e.border,
		borderColor: e.borderColor,
		shadows: e.shadows
	};
	if (!t) return {
		kind: "bitmap",
		...n,
		bitmap: e.res.bitmap,
		source: e.source
	};
	let r = t.width / (e.expects?.width || 1), i = t.height / (e.expects?.height || 1), { x: a, y: o, width: s, height: c } = e.source, l = {
		x: a * r,
		y: o * i,
		width: s * r,
		height: c * i
	};
	return {
		kind: "bitmap",
		...n,
		bitmap: t.bitmap,
		source: l
	};
}
var Z = (e, t) => Math.abs(e - t) < .001;
function rn(e, t) {
	return e.kind !== t.kind || e.owner !== t.owner || e.order !== t.order || e.scroller !== t.scroller || e.clip !== t.clip || !Z(e.opacity, t.opacity) || !Z(e.rect.x, t.rect.x) || !Z(e.rect.y, t.rect.y) || !Z(e.rect.width, t.rect.width) || !Z(e.rect.height, t.rect.height) || e.radii.some((e, n) => !Z(e, t.radii[n] ?? 0)) ? !1 : e.kind === "bitmap" && t.kind === "bitmap" ? e.bitmap === t.bitmap && Z(e.source.x, t.source.x) && Z(e.source.y, t.source.y) && Z(e.source.width, t.source.width) && Z(e.source.height, t.source.height) : e.kind === "box" && t.kind === "box" && e.fill.every((e, n) => e === t.fill[n]) && e.borderColor.every((e, n) => e === t.borderColor[n]) && e.border.every((e, n) => Z(e, t.border[n] ?? 0)) && e.shadows.length === t.shadows.length && e.shadows.every((e, n) => {
		let r = t.shadows[n];
		return !!r && e.x === r.x && e.y === r.y && e.blur === r.blur && e.spread === r.spread && e.color.every((e, t) => e === r.color[t]);
	});
}
// src/capture/sources.ts
var an = class {
	store;
	onFrame;
	invalidate;
	bindings = /* @__PURE__ */ new Map();
	next = 1;
	constructor(e, t, n) {
		this.store = e, this.onFrame = t, this.invalidate = n;
	}
	resourceOf(e, t) {
		let n = this.bindings.get(e);
		return n ? (t && (n.size = t), n.resource) : null;
	}
	add(e) {
		let t = this.bindings.get(e);
		if (t) return () => this.remove(e, t);
		let n = this.store.owned(`source|${this.next++}`), r = !1, i = [], a = {
			element: e,
			resource: n,
			size: null,
			busy: !1,
			stop: () => {
				r = !0;
				for (let e of i) e();
			}
		};
		this.bindings.set(e, a);
		let o = () => {
			if (r || a.busy || n.state === "ready" && n.refs === 0) return;
			let t = e instanceof HTMLVideoElement ? e : null, i = t ? {
				width: t.videoWidth,
				height: t.videoHeight
			} : {
				width: e.width,
				height: e.height
			};
			if (!(i.width > 0 && i.height > 0) || (t ? !I(t) || t.readyState < 2 : !ee(e))) return;
			let o = a.size ?? i;
			a.busy = !0, G(e, o.width, o.height).then((t) => {
				if (a.busy = !1, !t) return;
				if (r) {
					t.close();
					return;
				}
				let i = n.state === "ready" && (n.width !== t.width || n.height !== t.height), o = n.state !== "ready";
				this.store.replace(n, t), (i || o) && this.invalidate(e), this.onFrame();
			}, () => {
				a.busy = !1;
			});
		};
		if (e instanceof HTMLVideoElement) {
			if (typeof e.requestVideoFrameCallback == "function") {
				let t = 0, n = () => {
					r || (t = e.requestVideoFrameCallback(n), o());
				};
				t = e.requestVideoFrameCallback(n), i.push(() => e.cancelVideoFrameCallback(t));
			} else {
				let t = 0, n = () => {
					t = 0, r || e.paused || e.ended || (o(), t = requestAnimationFrame(n));
				}, a = () => {
					t ||= requestAnimationFrame(n);
				};
				e.addEventListener("play", a), i.push(() => {
					e.removeEventListener("play", a), cancelAnimationFrame(t);
				}), a();
			}
			let t = () => o();
			e.addEventListener("seeked", t), e.addEventListener("loadeddata", t), i.push(() => {
				e.removeEventListener("seeked", t), e.removeEventListener("loadeddata", t);
			});
		} else {
			let t = 0, n = !0, a = () => {
				t = 0, !r && n && (o(), t = requestAnimationFrame(a));
			}, s = typeof IntersectionObserver < "u" ? new IntersectionObserver((e) => {
				(n = e.some((e) => e.isIntersecting)) && !t && (t = requestAnimationFrame(a));
			}) : null;
			s?.observe(e), i.push(() => {
				s?.disconnect(), cancelAnimationFrame(t);
			}), t = requestAnimationFrame(a);
		}
		return o(), this.invalidate(e), () => this.remove(e, a);
	}
	remove(e, t) {
		this.bindings.get(e) === t && (t.stop(), this.bindings.delete(e), this.store.drop(t.resource), this.invalidate(e));
	}
	dispose() {
		for (let e of this.bindings.values()) e.stop();
		this.bindings.clear();
	}
}, on = /* @__PURE__ */ "fill.fill-opacity.fill-rule.stroke.stroke-width.stroke-opacity.stroke-linecap.stroke-linejoin.stroke-dasharray.stroke-dashoffset.stroke-miterlimit.opacity.color.stop-color.stop-opacity.flood-color.flood-opacity.clip-rule.paint-order.vector-effect.visibility.font-family.font-size.font-weight.font-style.text-anchor.dominant-baseline.letter-spacing".split("."), sn = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakMap(), ln = null;
function un(e) {
	sn.set(e, (sn.get(e) ?? 0) + 1);
}
var dn = /url\(\s*["']?#([^"')\s]+)["']?\s*\)/g;
function er(e, t, n, r) {
	let i = [
		sn.get(e) ?? 0,
		t.color,
		t.fill,
		t.stroke,
		t.strokeWidth,
		t.opacity,
		Math.round(n * 100),
		Math.round(r * 100)
	].join("|"), a = cn.get(e);
	if (a && a.signature === i) return a.markup;
	let o = e.cloneNode(!0), s = [e, ...e.querySelectorAll("*")], c = [o, ...o.querySelectorAll("*")];
	for (let e = 0; e < s.length; e += 1) {
		let n = s[e], r = c[e];
		if (!n || !r || !(r instanceof SVGElement)) continue;
		let i = e === 0 ? t : getComputedStyle(n);
		if (i.display === "none") {
			r.setAttribute("display", "none");
			continue;
		}
		let a = e === 0 ? "" : n.getAttribute("style") ?? "";
		a && !a.trimEnd().endsWith(";") && (a += ";");
		for (let e of on) {
			let t = i.getPropertyValue(e);
			t && (a += `${e}:${t};`);
		}
		e > 0 && !n.hasAttribute("transform") && i.transform !== "none" && (a += `transform:${i.transform};transform-origin:${i.transformOrigin};transform-box:${i.transformBox};`), r.setAttribute("style", a);
	}
	o.setAttribute("xmlns", "http://www.w3.org/2000/svg"), o.setAttribute("width", `${n}`), o.setAttribute("height", `${r}`), o.removeAttribute("class");
	let l = /* @__PURE__ */ new Set();
	for (let e of o.querySelectorAll("use")) {
		let t = e.getAttribute("href") ?? e.getAttribute("xlink:href") ?? "";
		t.startsWith("#") && l.add(t.slice(1));
	}
	let u = o.outerHTML;
	for (let e of u.matchAll(dn)) e[1] && l.add(e[1]);
	let d = [];
	for (let t of l) {
		if (o.querySelector(`#${CSS.escape(t)}`)) continue;
		let n = e.ownerDocument.getElementById(t);
		n && n !== e && !n.contains(e) && d.push(n.cloneNode(!0));
	}
	if (d.length) {
		let t = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "defs");
		for (let e of d) t.appendChild(e);
		o.insertBefore(t, o.firstChild);
	}
	ln ??= new XMLSerializer();
	let f = ln.serializeToString(o);
	return cn.set(e, {
		signature: i,
		markup: f
	}), f;
}
async function tr(e, t, n) {
	let r = new Image();
	r.decoding = "async", r.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
	try {
		await r.decode();
	} catch {
		return null;
	}
	let i = new OffscreenCanvas(t, n), a = i.getContext("2d");
	return a ? (a.drawImage(r, 0, 0, t, n), D(i)) : null;
}
// src/capture/text.ts
var nr = {
	"50%": "ultra-condensed",
	"62.5%": "extra-condensed",
	"75%": "condensed",
	"87.5%": "semi-condensed",
	"100%": "normal",
	"112.5%": "semi-expanded",
	"125%": "expanded",
	"150%": "extra-expanded",
	"200%": "ultra-expanded"
};
function rr(e, t) {
	let r = e.webkitTextFillColor || e.color, i = n(r);
	if (!i || i[3] <= 0) return null;
	let a = c(e.fontSize);
	if (!(a > 0)) return null;
	let o = e.fontStyle.startsWith("oblique") ? "oblique" : e.fontStyle, s = e.fontVariantCaps || "normal", l = nr[e.fontStretch] ?? (e.fontStretch.endsWith("%") ? "normal" : e.fontStretch || "normal"), u = e.fontWeight, d = `${o} ${s === "small-caps" ? "small-caps " : ""}${u} ${a}px ${e.fontFamily}`, f = e.letterSpacing === "normal" ? 0 : c(e.letterSpacing), p = e.wordSpacing === "normal" ? 0 : c(e.wordSpacing), m = e.textAlign, h = m === "justify", g = e.whiteSpace, v = e.textTransform, y = e.direction === "rtl" ? "rtl" : "ltr", b = e.fontKerning || "auto", x = _(e.textShadow), S = Number.parseFloat(e.tabSize) || 8, C = t.map((e) => `${e.underline ? "u" : ""}${e.overline ? "o" : ""}${e.lineThrough ? "s" : ""}${e.color}/${e.thickness}/${e.offset}`).join(";");
	return {
		font: d,
		size: a,
		color: r,
		direction: y,
		letterSpacing: f,
		wordSpacing: p,
		justify: h,
		align: m,
		whiteSpace: g,
		transform: v,
		stretch: l,
		caps: s,
		kerning: b,
		shadows: x,
		decorations: t,
		tabSize: S,
		key: [
			d,
			r,
			y,
			f,
			p,
			l,
			s,
			b,
			x.map((e) => e.join(" ")).join(","),
			C
		].join("|")
	};
}
var ir = null, ar = "";
function or() {
	return ir ||= new OffscreenCanvas(1, 1).getContext("2d");
}
function sr(e, t) {
	e.font = t.font, e.fontKerning = t.kerning === "none" ? "none" : t.kerning === "normal" ? "normal" : "auto", e.fontStretch = t.stretch, t.caps !== "small-caps" && (e.fontVariantCaps = t.caps), e.letterSpacing = `${t.letterSpacing}px`, e.wordSpacing = `${t.wordSpacing}px`;
}
var cr = () => {
	let e = or();
	return !!e && "letterSpacing" in e && "wordSpacing" in e;
}, lr = null, ur = () => lr ??= cr(), dr = /* @__PURE__ */ new Map();
function ei(e) {
	let t = dr.get(e.font);
	if (t) return t;
	let n = or(), r = {
		ascent: e.size * .8,
		descent: e.size * .2,
		xHeight: e.size * .5
	};
	if (n) {
		n.font = e.font, ar = "";
		let t = n.measureText("Hxg"), i = n.measureText("x"), a = t.fontBoundingBoxAscent, o = t.fontBoundingBoxDescent;
		r = {
			ascent: Number.isFinite(a) && a > 0 ? a : t.actualBoundingBoxAscent || e.size * .8,
			descent: Number.isFinite(o) && o >= 0 ? o : t.actualBoundingBoxDescent || e.size * .2,
			xHeight: i.actualBoundingBoxAscent || e.size * .5
		};
	}
	return dr.size > 512 && dr.clear(), dr.set(e.font, r), r;
}
function Q(e, t) {
	let n = or();
	if (!n) return e.length * t.size * .5;
	ar !== t.key && (sr(n, t), ar = t.key);
	let r = n.measureText(e).width;
	return ur() ? r : r + t.letterSpacing * [...e].length;
}
function ti(e) {
	let t = [], n = null;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		!i || i.width <= 0 || i.height <= 0 || (n && Math.min(n.bottom, i.bottom) - Math.max(n.top, i.top) > Math.min(n.bottom - n.top, i.height) * .5 ? (n.left = Math.min(n.left, i.left), n.right = Math.max(n.right, i.right), n.top = Math.min(n.top, i.top), n.bottom = Math.max(n.bottom, i.bottom)) : (n = {
			left: i.left,
			right: i.right,
			top: i.top,
			bottom: i.bottom
		}, t.push(n)));
	}
	return t;
}
var ni = /\s/;
function ri(e) {
	return e <= 32 ? e === 32 || e >= 9 && e <= 13 : e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function ii(e) {
	let t = [];
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (!ri(r) && (t.push(n), r >= 55296 && r <= 56319)) {
			let t = e.charCodeAt(n + 1);
			t >= 56320 && t <= 57343 && (n += 1);
		}
	}
	return t;
}
function ai(e, t, n, r, i) {
	let a = t.data, o = n.length, s = Array(o + 1).fill(-1);
	if (s[0] = 0, s[o] = a.length, o <= 1) return s;
	let c = i === "pre" ? oi(a, n.length) : null;
	if (c) return c;
	let l = ii(a), u = l.length, d = /* @__PURE__ */ new Map(), f = (e) => {
		let t = 0, r = o - 1;
		for (; t < r;) {
			let i = t + r + 1 >> 1;
			(n[i]?.top ?? 0) <= e ? t = i : r = i - 1;
		}
		return t;
	}, p = (n) => {
		let r = d.get(n);
		if (r !== void 0) return r;
		let i = l[n] ?? a.length, o = a.codePointAt(i) ?? 0;
		e.setStart(t, i), e.setEnd(t, Math.min(a.length, i + (o > 65535 ? 2 : 1)));
		let s = e.getClientRects(), c = -1;
		for (let e = 0; e < s.length; e += 1) {
			let t = s[e];
			if (t && t.height > 0) {
				c = f((t.top + t.bottom) / 2);
				break;
			}
		}
		return d.set(n, c), c;
	}, m = (e, t, n) => {
		let r = t, i = u;
		if (r >= u) return u;
		let a = Math.min(u - 1, Math.max(r, n));
		if (p(a) >= e) {
			i = a;
			for (let t = 1;; t *= 2) {
				let n = a - t;
				if (n < r) break;
				if (p(n) < e) {
					r = n + 1;
					break;
				}
				a = i = n;
			}
		} else {
			r = a + 1;
			for (let t = 1;; t *= 2) {
				let n = a + t;
				if (n >= u) break;
				if (p(n) >= e) {
					i = n;
					break;
				}
				r = n + 1, a = n;
			}
		}
		for (; r < i;) {
			let t = r + i >> 1;
			p(t) >= e ? i = t : r = t + 1;
		}
		return r;
	}, h = u / o, g = /* @__PURE__ */ new Set();
	for (let e of r) e > 0 && g.add(e), e + 1 < o && g.add(e + 1);
	let _ = [...g].sort((e, t) => e - t), v = 0, y = 0;
	for (let e of _) {
		let t = v + Math.round(h * (e - y)), n = m(e, v, t);
		s[e] = n < u ? l[n] ?? a.length : a.length, v = n, y = e;
	}
	return s;
}
function oi(e, t) {
	if (!e.includes("\n")) return null;
	let n = [], r = 0;
	for (let t of e.split("\n")) t.length > 0 && n.push(r), r += t.length + 1;
	return n.length === t ? (n.push(e.length), n) : null;
}
function si(e, t, n) {
	e.setStart(t, n), e.setEnd(t, n + 1);
	let r = e.getClientRects();
	for (let e = 0; e < r.length; e += 1) if ((r[e]?.width ?? 0) > .5) return !0;
	return !1;
}
var ci = /[\t\n\r\f ]+/g;
function li(e, t, n, r) {
	let i = e, a = t.whiteSpace;
	if (a === "pre" || a === "pre-wrap" || a === "break-spaces" ? (i = i.replace(/\r?\n/g, "")).includes("	") && (i = ui(i, t.tabSize)) : (i = i.replace(ci, " "), !n && i.startsWith(" ") && (i = i.slice(1))), (i = i.replace(/\s+$/u, "")).includes("­")) {
		let e = !r && i.endsWith("­");
		i = i.replaceAll("­", "") + (e ? "-" : "");
	}
	return co(i, t.transform);
}
function ui(e, t) {
	let n = "", r = 0;
	for (let i of e) if (i === "	") {
		let e = t - r % t;
		n += " ".repeat(e), r += e;
	} else n += i, r += 1;
	return n;
}
function di(e, t, n) {
	if (Q(e, t) <= n + .5) return e;
	let r = [...e], i = 0, a = r.length;
	for (; i < a;) {
		let e = i + a + 1 >> 1;
		Q(`${r.slice(0, e).join("")}…`, t) <= n + .5 ? i = e : a = e - 1;
	}
	return `${r.slice(0, i).join("")}…`;
}
var ea = (e) => {
	for (let t = 0; t < e.length; t += 1) if (!ni.test(e[t] ?? "")) return !0;
	return !1;
};
function ta(e, t) {
	return t * (Math.abs(e - 1) < .01 ? 1 : Math.min(4, Math.max(.125, Math.round(e * 8) / 8)));
}
var na = (e, t) => {
	let n = e * t;
	return Math.round((n - Math.floor(n)) * 4) / 4;
}, ra = (e) => e.subpixel !== !1 && Math.abs(e.zoom - 1) < .01 ? na(e.box.x, e.dpr) : 0;
function ia(e) {
	let t = ta(e.zoom, e.dpr), n = Math.round(e.box.width / e.zoom * 4), r = Math.round(e.box.height / e.zoom * 4), i = ra(e);
	return `t|${e.text}|${e.style.key}|${t}|${n}x${r}|${i}|${+!!e.fill}`;
}
var aa = null, oa = null, sa = null, ca = null, la = 8192;
function ua(e) {
	let { style: t, zoom: n } = e, r = ta(n, e.dpr), i = e.box.width / n, a = e.box.height / n, o = ei(t), s = a * (o.ascent / (o.ascent + o.descent || 1)), c = 0, l = 0, u = 0, d = 0;
	for (let [e, n, r] of t.shadows) c = Math.max(c, r - e), l = Math.max(l, r + e), u = Math.max(u, r - n), d = Math.max(d, r + n);
	let f = t.size * .35, p = t.size * .3 + u, m = t.size * .4 + d;
	(i + f * 2 + c + l) * r > la && (r = la / (i + f * 2 + c + l));
	let h = Math.ceil((f + c) * r), g = Math.ceil(p * r), _ = ra(e), v = Math.max(1, h + Math.ceil(i * r + _) + Math.ceil((f + l) * r)), y = g + Math.round(s * r), b = Math.max(1, y + Math.ceil((a - s + m) * r));
	if (b > la) return null;
	let x = (h + _) / r;
	return {
		scale: r,
		width: i,
		height: a,
		left: h,
		phase: _,
		baseline: y,
		ascent: s,
		pixelWidth: v,
		pixelHeight: b,
		meta: {
			left: x,
			baseline: y,
			ascent: s,
			scale: r
		}
	};
}
function da(e, t, n, r, i, a, o) {
	let { style: s } = t, { scale: c, width: l, baseline: u, pixelWidth: d, pixelHeight: f } = n, p = o && s.shadows.length > 0;
	p && (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.beginPath(), e.rect(r, i, d, f), e.clip()), e.setTransform(c, 0, 0, c, r, i), (p || a !== s.key) && (sr(e, s), e.textBaseline = "alphabetic", e.direction = s.direction, e.textAlign = "start", a = s.key), e.fillStyle = s.color;
	let m = n.meta.left, h = u / c, g = s.direction === "rtl", _ = g ? m + l : m, v = t.text, y = 0;
	if (t.fill && v.includes(" ")) {
		let e = Q(v, s), t = v.split(" ").length - 1;
		l - e > .5 && t > 0 && (y = (l - e) / t);
	}
	let b = (t) => {
		y > 0 && !ur() ? ao(e, v, s, _ + t, h, y, g) : (y > 0 && (e.wordSpacing = `${s.wordSpacing + y}px`), s.letterSpacing !== 0 && !ur() && !g ? function(e, t, n, r, i) {
			let a = oo ? Array.from(oo.segment(t), (e) => e.segment) : [...t], o = r;
			for (let t of a) e.fillText(t, o, i), o += Q(t, n);
		}(e, v, s, _ + t, h) : e.fillText(v, _ + t, h));
	};
	if (s.shadows.length) {
		for (let t = s.shadows.length - 1; t >= 0; --t) {
			let n = s.shadows[t];
			n && (e.shadowColor = n[3], e.shadowBlur = n[2] * c, e.shadowOffsetX = (n[0] + 4096) * c, e.shadowOffsetY = n[1] * c, b(-4096));
		}
		e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetX = 0, e.shadowOffsetY = 0;
	}
	if (b(0), y > 0 && ur() && (e.wordSpacing = `${s.wordSpacing}px`), s.decorations.length) {
		let t = ei(s);
		for (let n of s.decorations) {
			e.fillStyle = n.color;
			let r = n.thickness > 0 ? n.thickness : Math.max(1 / c, s.size / 14), i = m;
			if (n.underline) {
				let t = h + Math.max(1 / c, s.size * .09) + n.offset;
				e.fillRect(i, ro(t, c), l, io(r, c));
			}
			n.overline && e.fillRect(i, ro(h - t.ascent, c), l, io(r, c)), n.lineThrough && e.fillRect(i, ro(h - t.xHeight / 2 - r / 2, c), l, io(r, c));
		}
	}
	return p ? (e.restore(), "") : a;
}
function eo(e, t) {
	if (typeof OffscreenCanvas > "u") return null;
	let n = t ?? ua(e);
	if (!n) return null;
	aa ? (aa.width = n.pixelWidth, aa.height = n.pixelHeight) : (aa = new OffscreenCanvas(n.pixelWidth, n.pixelHeight), oa = aa.getContext("2d"));
	let r = oa;
	return !aa || !r ? null : (da(r, e, n, 0, 0, "", !1), {
		image: D(aa),
		meta: n.meta
	});
}
function to(e, t, n) {
	if (typeof OffscreenCanvas > "u" || !e.length) return null;
	sa ? (sa.width = t, sa.height = n) : (sa = new OffscreenCanvas(t, n), ca = sa.getContext("2d"));
	let r = ca;
	if (!sa || !r) return null;
	let i = e.length > 1 ? [...e].sort(no) : e, a = "";
	for (let e = 0; e < i.length; e += 1) {
		let t = i[e];
		a = da(r, t.run, t.layout, t.x, t.y, a, !0);
	}
	return D(sa);
}
function no(e, t) {
	let n = e.run.style.key, r = t.run.style.key;
	return n < r ? -1 : +(n > r);
}
var ro = (e, t) => Math.round(e * t) / t, io = (e, t) => Math.max(1, Math.round(e * t)) / t;
function ao(e, t, n, r, i, a, o) {
	let s = t.split(" "), c = Q(" ", n) + a, l = r;
	for (let t of s) {
		t && e.fillText(t, l, i);
		let r = Q(t, n) + c;
		l += o ? -r : r;
	}
}
var oo = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function so(e, t, n, r, i) {
	let a = t / r.scale, o = e.x - r.left * t, s = e.y + r.ascent * t - r.baseline * a;
	return Math.abs(t - 1) < .01 && (o = Math.round(o * n) / n, s = Math.round((e.y + r.ascent) * n) / n - r.baseline / r.scale), {
		x: o,
		y: s,
		width: i.width * a,
		height: i.height * a
	};
}
function co(e, t) {
	switch (t) {
		case "uppercase": return e.toUpperCase();
		case "lowercase": return e.toLowerCase();
		case "capitalize": return e.replace(/(^|[\s\p{P}])(\p{Ll})/gu, (e, t, n) => t + n.toUpperCase());
		default: return e;
	}
}
// src/capture/paint.ts
var lo = /^url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^)]*))\s*\)$/, uo = /^(repeating-)?(linear|radial|conic)-gradient\(/, es = 4194304, ts = 384, ns = (e, t) => e[t] ?? e[t % Math.max(1, e.length)] ?? "", rs = null, is = null;
function as(e, t, n, r, i, a, o, s, u) {
	let d = l(n, ",");
	if (!d.length || !(r > 0 && i > 0)) return null;
	let f = l(t.backgroundSize, ","), p = l(t.backgroundPositionX, ","), m = l(t.backgroundPositionY, ","), h = l(t.backgroundRepeat, ","), g = l(t.backgroundOrigin, ","), _ = l(t.backgroundClip, ","), v = [], y = "";
	for (let t = 0; t < d.length; t += 1) {
		let n = d[t] ?? "none", r = ns(_, t) || "border-box";
		if (n === "none" || r === "text") continue;
		let i = null, a = null, o = lo.exec(n);
		if (o) {
			if (!(i = (o[1] ?? o[2] ?? o[3] ?? "").replace(/\\(.)/g, "$1").trim()) || !(a = J(i, e, u))) continue;
			y += `${a.naturalWidth}x${a.naturalHeight};`;
		} else if (!uo.test(n)) continue;
		v.push({
			text: n,
			url: i,
			image: a,
			size: ns(f, t) || "auto",
			x: ns(p, t) || "0%",
			y: ns(m, t) || "0%",
			repeat: ns(h, t) || "repeat",
			origin: ns(g, t) || "padding-box",
			clip: r
		});
	}
	if (!v.length) return null;
	let b = r / o, x = i / o, S = a.map((e) => e / o), C = [
		c(t.paddingTop),
		c(t.paddingRight),
		c(t.paddingBottom),
		c(t.paddingLeft)
	], w = s * o;
	if (v.every((e) => !e.url && !e.text.startsWith("repeating-"))) {
		let e = Math.max(b, x);
		e * w > ts && (w = ts / e);
	}
	b * x * w * w > es && (w = Math.sqrt(es / (b * x))), w = Math.min(w, 4096 / b, 4096 / x);
	let T = [
		"bg",
		n,
		y,
		t.backgroundSize,
		t.backgroundPositionX,
		t.backgroundPositionY,
		t.backgroundRepeat,
		t.backgroundOrigin,
		t.backgroundClip,
		Math.round(b * 4),
		Math.round(x * 4),
		S.join(","),
		C.join(","),
		w.toFixed(3)
	].join("|"), E = (e) => {
		if (e === "border-box") return {
			x: 0,
			y: 0,
			width: b,
			height: x
		};
		let t = e === "content-box" ? [
			S[0] + C[0],
			S[1] + C[1],
			S[2] + C[2],
			S[3] + C[3]
		] : S;
		return {
			x: t[3] ?? 0,
			y: t[0] ?? 0,
			width: Math.max(0, b - (t[1] ?? 0) - (t[3] ?? 0)),
			height: Math.max(0, x - (t[0] ?? 0) - (t[2] ?? 0))
		};
	};
	return {
		key: T,
		draw: () => {
			let e = Math.max(1, Math.ceil(b * w)), t = Math.max(1, Math.ceil(x * w));
			rs ? (rs.width = e, rs.height = t) : (rs = new OffscreenCanvas(e, t), is = rs.getContext("2d"));
			let n = rs, r = is;
			if (!r) return null;
			r.scale(w, w);
			for (let e = v.length - 1; e >= 0; --e) {
				let t = v[e];
				t && cs(r, t, E(t.origin), E(t.clip), w);
			}
			return D(n);
		}
	};
}
function os(e, t) {
	let n = e.split(" ");
	if (n.length === 2) {
		let e = u(n[1] ?? "", t) ?? 0;
		return n[0] === "right" || n[0] === "bottom" ? t - e : e;
	}
	switch (e) {
		case "left":
		case "top": return 0;
		case "right":
		case "bottom": return t;
		case "center": return t / 2;
	}
	let r = /^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(e);
	return r ? Number(r[1]) / 100 * t + (r[2] === "-" ? -1 : 1) * Number(r[3]) : u(e, t) ?? 0;
}
function ss(e, t, n) {
	if (e === "cover" || e === "contain") {
		if (!n) return {
			width: t.width,
			height: t.height
		};
		let r = e === "cover" ? Math.max(t.width / n.width, t.height / n.height) : Math.min(t.width / n.width, t.height / n.height);
		return {
			width: n.width * r,
			height: n.height * r
		};
	}
	let [r = "auto", i = "auto"] = e.split(" "), a = r === "auto" ? null : u(r, t.width), o = i === "auto" ? null : u(i, t.height);
	return n ? a === null && o === null ? {
		width: n.width,
		height: n.height
	} : (a === null && (a = (o ?? 0) * n.width / n.height), o === null && (o = a * n.height / n.width), {
		width: a,
		height: o
	}) : {
		width: a ?? t.width,
		height: o ?? t.height
	};
}
function cs(e, t, n, r, i) {
	if (r.width <= 0 || r.height <= 0) return;
	let a = t.image ? {
		width: t.image.naturalWidth || 1,
		height: t.image.naturalHeight || 1
	} : null, o = ss(t.size, n, a);
	if (!(o.width > 0 && o.height > 0)) return;
	let s = n.x + os(t.x, n.width - o.width), c = n.y + os(t.y, n.height - o.height), [l, u] = ls(t.repeat);
	if (e.save(), e.beginPath(), e.rect(r.x, r.y, r.width, r.height), e.clip(), !l && !u) {
		t.image ? e.drawImage(t.image, s, c, o.width, o.height) : (e.translate(s, c), nl(e, t.text, o.width, o.height)), e.restore();
		return;
	}
	let d = t.image, f = a?.width ?? 1, p = a?.height ?? 1;
	if (!d) {
		f = Math.max(1, Math.round(o.width * i)), p = Math.max(1, Math.round(o.height * i));
		let n = new OffscreenCanvas(f, p), r = n.getContext("2d");
		if (!r) {
			e.restore();
			return;
		}
		r.scale(f / o.width, p / o.height), nl(r, t.text, o.width, o.height), d = n;
	}
	let m = e.createPattern(d, l && u ? "repeat" : l ? "repeat-x" : "repeat-y");
	m && (m.setTransform(new DOMMatrix().translateSelf(s, c).scaleSelf(o.width / f, o.height / p)), e.fillStyle = m, e.fillRect(r.x, r.y, r.width, r.height)), e.restore();
}
function ls(e) {
	switch (e) {
		case "no-repeat": return [!1, !1];
		case "repeat-x": return [!0, !1];
		case "repeat-y": return [!1, !0];
	}
	let [t = "repeat", n = t] = e.split(" ");
	return [t !== "no-repeat", n !== "no-repeat"];
}
var us = /* @__PURE__ */ new Set([
	"to",
	"at",
	"from",
	"in",
	"circle",
	"ellipse",
	"closest-side",
	"closest-corner",
	"farthest-side",
	"farthest-corner"
]), ds = /^-?[\d.]+(?:e-?\d+)?(deg|rad|grad|turn|px|%)?$/i;
function ec(e) {
	let t = /^(-?[\d.]+(?:e-?\d+)?)(deg|rad|grad|turn)?$/i.exec(e);
	if (!t) return null;
	let n = Number(t[1]);
	switch ((t[2] ?? "deg").toLowerCase()) {
		case "rad": return n;
		case "grad": return n * Math.PI / 200;
		case "turn": return n * Math.PI * 2;
		default: return n * Math.PI / 180;
	}
}
function tc(e, t) {
	if (e.endsWith("%")) return Number.parseFloat(e) / 100;
	if (e.endsWith("px")) return t > 0 ? Number.parseFloat(e) / t : 0;
	let n = ec(e);
	if (n !== null && /[a-z]$/i.test(e)) return n / (Math.PI * 2);
	let r = Number.parseFloat(e);
	return Number.isFinite(r) && r === 0 ? 0 : null;
}
function nc(e, t) {
	let r = [];
	for (let i of e) {
		let e = l(i, " "), a = [];
		for (; e.length > 1 && ds.test(e[e.length - 1] ?? "");) a.unshift(e.pop() ?? "");
		if (e.length === 1 && ds.test(e[0] ?? "")) continue;
		let o = n(e.join(" "));
		if (o) {
			a.length || r.push({
				color: o,
				pos: null
			});
			for (let e of a) r.push({
				color: o,
				pos: tc(e, t)
			});
		}
	}
	return r;
}
function rc(e) {
	if (!e.length) return [];
	let t = e[0], n = e[e.length - 1];
	t && t.pos === null && (t.pos = 0), n && n.pos === null && (n.pos = 1);
	let r = -1e400;
	for (let t of e) t.pos !== null && (t.pos = Math.max(t.pos, r), r = t.pos);
	let i = 0;
	for (let t = 1; t < e.length; t += 1) if (e[t]?.pos !== null) {
		let n = e[i]?.pos ?? 0, r = e[t]?.pos ?? n;
		for (let a = i + 1; a < t; a += 1) {
			let o = e[a];
			o && (o.pos = n + (r - n) * (a - i) / (t - i));
		}
		i = t;
	}
	return e.map((e) => ({
		color: e.color,
		pos: e.pos ?? 0
	}));
}
function ic(e, t, n) {
	let r = e[0]?.pos ?? 0, i = (e[e.length - 1]?.pos ?? 0) - r;
	if (!(i > 1e-6)) return e;
	let a = Math.floor((t - r) / i), o = Math.ceil((n - r) / i), s = [];
	for (let t = a; t <= o && s.length < 2048; t += 1) for (let n of e) s.push({
		color: n.color,
		pos: n.pos + t * i
	});
	return s;
}
var ac = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4, oc = (e) => e <= .0031308 ? e * 12.92 : 1.055 * Math.max(0, e) ** (1 / 2.4) - .055;
function sc([e, t, n]) {
	let r = ac(e), i = ac(t), a = ac(n), o = Math.cbrt(.4122214708 * r + .5363325363 * i + .0514459929 * a), s = Math.cbrt(.2119034982 * r + .6806995451 * i + .1073969566 * a), c = Math.cbrt(.0883024619 * r + .2817188376 * i + .6299787005 * a);
	return [
		.2104542553 * o + .793617785 * s - .0040720468 * c,
		1.9779984951 * o - 2.428592205 * s + .4505937099 * c,
		.0259040371 * o + .7827717662 * s - .808675766 * c
	];
}
function cc([e, t, n]) {
	let r = (e + .3963377774 * t + .2158037573 * n) ** 3, i = (e - .1055613458 * t - .0638541728 * n) ** 3, a = (e - .0894841775 * t - 1.291485548 * n) ** 3;
	return [
		oc(4.0767416621 * r - 3.3077115913 * i + .2309699292 * a),
		oc(-1.2684380046 * r + 2.6097574011 * i - .3413193965 * a),
		oc(-.0041960863 * r - .7034186147 * i + 1.707614701 * a)
	];
}
function lc(e, t, n, r) {
	let i = e[3] + (t[3] - e[3]) * n;
	if (i <= 0) return [
		0,
		0,
		0,
		0
	];
	if (r) {
		let r = sc(e), a = sc(t), [o, s, c] = cc([
			0,
			1,
			2
		].map((o) => ((r[o] ?? 0) * e[3] + ((a[o] ?? 0) * t[3] - (r[o] ?? 0) * e[3]) * n) / i));
		return [
			o,
			s,
			c,
			i
		];
	}
	let a = (r) => (e[r] * e[3] + (t[r] * t[3] - e[r] * e[3]) * n) / i;
	return [
		a(0),
		a(1),
		a(2),
		i
	];
}
var uc = 8, dc = (e, t) => e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3];
function el(t, n, r, i, a) {
	let o = i - r || 1, s = (e) => Math.min(1, Math.max(0, (e - r) / o));
	for (let o = 0; o < n.length; o += 1) {
		let c = n[o];
		if (!c) continue;
		t.addColorStop(s(c.pos), e(c.color));
		let l = n[o + 1];
		if (!(!l || l.pos <= c.pos || dc(c.color, l.color)) && !(c.pos < r && l.pos < r || c.pos > i && l.pos > i)) for (let n = 1; n < uc; n += 1) {
			let r = n / uc;
			t.addColorStop(s(c.pos + (l.pos - c.pos) * r), e(lc(c.color, l.color, r, a)));
		}
	}
}
function tl(e) {
	let t = e.indexOf("in");
	if (t < 0) return !1;
	let n = e[t + 1] ?? "", r = t + 2;
	return e[r + 1] === "hue" && (r += 2), e.splice(t, r - t), n === "oklab" || n === "oklch";
}
function nl(e, t, n, r) {
	let i = uo.exec(t);
	if (!i) return;
	let a = !!i[1], o = i[2], s = l(t.slice(i[0].length, t.lastIndexOf(")")), ","), c = l(s[0] ?? "", " "), d = us.has(c[0] ?? "") || ds.test(c[0] ?? ""), f = d ? c : [], p = d ? s.slice(1) : s, m = tl(f);
	if (o === "linear") {
		let t = Math.PI;
		if (f[0] === "to") {
			let e = new Set(f.slice(1)), i = e.has("right") ? 1 : e.has("left") ? -1 : 0, a = e.has("bottom") ? 1 : e.has("top") ? -1 : 0;
			t = i && a ? Math.atan2(i * r, -(a * n)) : i > 0 ? Math.PI / 2 : i < 0 ? -Math.PI / 2 : a < 0 ? 0 : Math.PI;
		} else f[0] && (t = ec(f[0]) ?? Math.PI);
		let i = Math.sin(t), o = Math.cos(t), s = Math.abs(n * i) + Math.abs(r * o), c = rc(nc(p, s));
		if (!c.length) return;
		a && (c = ic(c, 0, 1));
		let l = c[0]?.pos ?? 0, u = c[c.length - 1]?.pos ?? 1;
		u - l < 1e-6 && (u = l + 1e-6);
		let d = n / 2, h = r / 2, g = (e) => [d + i * s * (e - .5), h - o * s * (e - .5)], [_, v] = g(l), [y, b] = g(u), x = e.createLinearGradient(_, v, y, b);
		el(x, c, l, u, m), e.fillStyle = x, e.fillRect(0, 0, n, r);
		return;
	}
	let h = f.indexOf("at"), g = n / 2, _ = r / 2;
	if (h >= 0) {
		let [e = "center", t = "center"] = f.slice(h + 1);
		(e === "top" || e === "bottom" || t === "left" || t === "right") && ([e, t] = [t, e]), g = os(e, n), _ = os(t, r);
	}
	let v = h >= 0 ? f.slice(0, h) : f;
	if (o === "conic") {
		let t = v.indexOf("from"), i = t >= 0 ? ec(v[t + 1] ?? "0") ?? 0 : 0, o = rc(nc(p, 1));
		if (!o.length) return;
		a && (o = ic(o, 0, 1));
		let s = e.createConicGradient(i - Math.PI / 2, g, _);
		el(s, o, 0, 1, m), e.fillStyle = s, e.fillRect(0, 0, n, r);
		return;
	}
	let y = v.includes("circle") || !v.includes("ellipse") && v.filter((e) => ds.test(e)).length === 1, b = v.filter((e) => ds.test(e)), x = v.find((e) => e.startsWith("closest-") || e.startsWith("farthest-")) ?? "farthest-corner", S = [g, n - g].map(Math.abs), C = [_, r - _].map(Math.abs), w = {
		x: Math.min(...S),
		y: Math.min(...C)
	}, T = {
		x: Math.max(...S),
		y: Math.max(...C)
	}, E, D;
	if (b.length) E = u(b[0] ?? "0", n) ?? 0, D = y ? E : u(b[1] ?? b[0] ?? "0", r) ?? E;
	else {
		let e = x.endsWith("side"), t = x.startsWith("closest") ? w : T;
		y ? (E = D = e ? Math.min(t.x, t.y) : Math.hypot(t.x, t.y), e && x.startsWith("farthest") && (E = D = Math.max(t.x, t.y))) : e ? (E = t.x, D = t.y) : (E = t.x * Math.SQRT2, D = t.y * Math.SQRT2);
	}
	E = Math.max(E, .001), D = Math.max(D, .001);
	let O = rc(nc(p, E));
	if (!O.length) return;
	for (let e of O) e.pos = Math.max(0, e.pos);
	if (a) {
		let e = Math.max(...[0, n].flatMap((e) => [0, r].map((t) => Math.hypot((e - g) / E, (t - _) / D))));
		O = ic(O, 0, e);
	}
	let k = O[0]?.pos ?? 0, A = O[O.length - 1]?.pos ?? 1;
	A - k < 1e-6 && (A = k + 1e-6);
	let j = e.createRadialGradient(g, _, k * E, g, _, A * E);
	el(j, O, k, A, m);
	let M = D / E;
	e.save(), e.translate(0, _), e.scale(1, M), e.translate(0, -_), e.fillStyle = j, e.fillRect(0, _ - _ / M, n, r / M), e.restore();
}
// src/capture/walk.ts
var rl = /* @__PURE__ */ new Set([
	"SCRIPT",
	"STYLE",
	"LINK",
	"META",
	"TITLE",
	"HEAD",
	"BASE",
	"NOSCRIPT",
	"TEMPLATE",
	"SOURCE",
	"TRACK",
	"PARAM",
	"AREA",
	"MAP",
	"DATALIST",
	"BR",
	"WBR",
	"AUDIO",
	"OPTION",
	"OPTGROUP"
]), il = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"hidden",
	"image"
]), al = /* @__PURE__ */ new Set([
	"button",
	"submit",
	"reset"
]), ol = [
	.5,
	.5,
	.5,
	.18
], sl = 1e7, cl = "data-lg-labels", ll = "data-lg-ink", ul = "data-lg-lifted", dl = 1024, eu = 512, tu = 1, nu = {
	key: "",
	bitmap: 0,
	state: "pending",
	width: 0,
	height: 0,
	refs: 0,
	waiting: /* @__PURE__ */ new Set(),
	owned: !0,
	keep: !1,
	meta: null,
	generation: 0
}, ru = {
	...nu,
	state: "failed",
	waiting: /* @__PURE__ */ new Set()
}, iu = 0, au = 1, ou = 2, su = (e) => e === 0 ? iu : 4 + e * 2, cu = (e) => 3 + e * 2, lu = (e) => e.nodeType === 1, uu = (e) => e.nodeType === 3;
function du(e, t) {
	try {
		return e.matches(t);
	} catch {
		return !1;
	}
}
function ed(e, t) {
	return e.owner === t.owner && e.flow.scroller === t.flow.scroller && e.flow.clip === t.flow.clip && e.abs.scroller === t.abs.scroller && e.abs.clip === t.abs.clip && e.fixed.scroller === t.fixed.scroller && e.fixed.clip === t.fixed.clip && Math.abs(e.opacity - t.opacity) < 1e-4 && Math.abs(e.zoom - t.zoom) < 1e-4 && e.flexItem === t.flexItem && e.decorations.length === t.decorations.length && e.decorations.every((e, n) => {
		let r = t.decorations[n];
		return !!r && e.underline === r.underline && e.overline === r.overline && e.lineThrough === r.lineThrough && e.color === r.color && e.thickness === r.thickness && e.offset === r.offset;
	}) && (e.ellipsis === t.ellipsis || !!e.ellipsis && !!t.ellipsis && e.ellipsis.left === t.ellipsis.left && e.ellipsis.right === t.ellipsis.right);
}
function td(e) {
	let t = 1;
	for (let n = e.parentElement; n; n = n.parentElement) {
		let e = getComputedStyle(n);
		t *= b(e.transform, e.scale, e.zoom);
	}
	return t;
}
function nd(e) {
	let t = {
		scroller: 0,
		clip: 0
	};
	return {
		owner: 0,
		flow: t,
		abs: t,
		fixed: {
			scroller: 1,
			clip: 0
		},
		opacity: 1,
		zoom: td(e),
		decorations: [],
		ellipsis: null,
		flexItem: !1
	};
}
function rd(e) {
	if (e.shadowRoot) return e.shadowRoot.childNodes;
	if (e instanceof HTMLSlotElement) {
		let t = e.assignedNodes({ flatten: !0 });
		return t.length ? t : e.childNodes;
	}
	return e.childNodes;
}
var id = class {
	root;
	frames;
	store;
	ledger;
	host;
	previews;
	records = /* @__PURE__ */ new Map();
	labelHosts = /* @__PURE__ */ new Set();
	forms = /* @__PURE__ */ new Set();
	keys = /* @__PURE__ */ new WeakMap();
	textCache = /* @__PURE__ */ new Map();
	pendingText = /* @__PURE__ */ new Map();
	nextSheet = 1;
	nextKey = 1;
	range = document.createRange();
	lifted = [];
	snapshots = /* @__PURE__ */ new WeakMap();
	dpr = 1;
	epoch = 0;
	constructor(e, t, n, r, i, a) {
		this.root = e, this.frames = t, this.store = n, this.ledger = r, this.host = i, this.previews = a;
	}
	begin(e, t) {
		this.dpr = devicePixelRatio || 1, this.frames.begin();
		let n = this.frames.scrollers.get(0), r = this.frames.scrollers.get(1);
		if (n && (t || !n.cull)) {
			let e = this.frames.chain(0), t = innerWidth, r = innerHeight;
			n.cull = w({
				x: e.x,
				y: e.y,
				width: t,
				height: r
			}, t, r);
		}
		r && (t || !r.cull) && (r.cull = w({
			x: 0,
			y: 0,
			width: innerWidth,
			height: innerHeight
		}, innerWidth / 4, innerHeight / 4));
		for (let t of this.labelHosts) t.isConnected ? e.some((e) => t.contains(e) || e.contains(t)) && this.lift(t) : this.labelHosts.delete(t);
	}
	end() {
		this.pendingText.clear();
		for (let { host: e, attribute: t } of this.lifted) e.setAttribute(t, ""), e.removeAttribute(ul);
		this.lifted = [];
	}
	flushText() {
		if (!this.pendingText.size) return;
		let e = [], t = [];
		for (let n of this.pendingText.values()) {
			let r = n.waiters.filter((e) => e.draft.res === nu);
			if (r.length) {
				n.waiters.length = 0;
				for (let e of r) n.waiters.push(e);
				n.layout.pixelWidth <= dl && n.layout.pixelHeight <= eu ? t.push(n) : e.push(n);
			}
		}
		this.pendingText.clear(), t.length === 1 && e.push(t.pop());
		for (let t of e) {
			let e = eo(t.run, t.layout);
			if (!e) {
				this.discardPending(t);
				continue;
			}
			let n = this.store.putSync(t.cacheKey, e.image);
			n.meta = e.meta;
			let r = {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			};
			for (let { draft: e } of t.waiters) e.res = n, e.source = r, this.ledger.adopt(e);
		}
		if (t.length) {
			t.sort((e, t) => t.layout.pixelHeight - e.layout.pixelHeight);
			let e = (e, t, n) => {
				if (!e.length) return;
				let r = to(e.map(({ group: e, x: t, y: n }) => ({
					run: e.run,
					layout: e.layout,
					x: t,
					y: n
				})), t, n);
				if (!r) {
					for (let { group: t } of e) this.discardPending(t);
					return;
				}
				let i = this.store.putSync(`ts|${this.epoch}|${this.nextSheet++}`, r);
				for (let { group: t, x: n, y: r } of e) {
					let e = {
						x: n,
						y: r,
						width: t.layout.pixelWidth,
						height: t.layout.pixelHeight
					};
					this.textCache.set(t.cacheKey, {
						res: i,
						source: e,
						meta: t.layout.meta
					});
					for (let { draft: n } of t.waiters) n.res = i, n.source = e, this.ledger.adopt(n);
				}
			}, n = [], r = 0, i = 0, a = 0, o = 0;
			for (let s of t) {
				let t = s.layout.pixelWidth, c = s.layout.pixelHeight;
				r > 0 && r + t > dl && (i += a + tu, r = 0, a = 0), i + c > eu && n.length > 0 && (e(n, o, i + a), n = [], r = 0, i = 0, a = 0, o = 0), n.push({
					group: s,
					x: r,
					y: i
				}), (r += t + tu) - tu > o && (o = r - tu), c > a && (a = c);
			}
			if (n.length && e(n, o, i + a), this.textCache.size > 1024) for (let [e, t] of this.textCache) t.res.state !== "ready" && this.textCache.delete(e);
		}
	}
	discardPending(e) {
		for (let { draft: t, record: n } of e.waiters) {
			t.res = ru;
			let e = n.drafts.indexOf(t);
			e >= 0 && n.drafts.splice(e, 1);
		}
		this.ledger.markStructural();
	}
	lift(e) {
		let t = e.hasAttribute(cl) ? cl : ll;
		e.hasAttribute(t) && (e.setAttribute(ul, ""), e.removeAttribute(t), this.lifted.push({
			host: e,
			attribute: t
		}));
	}
	key(e, t) {
		let n = this.keys.get(e);
		n || this.keys.set(e, n = []);
		let r = n[t];
		return r === void 0 && (r = this.nextKey++, n[t] = r), r;
	}
	cullOf(e) {
		return this.frames.scrollers.get(e)?.cull ?? null;
	}
	visible(e, t) {
		let n = this.cullOf(t.scroller);
		if (n && !S(e, n)) return !1;
		if (t.clip && this.frames.clipScroller(t.clip) === t.scroller) {
			let n = this.frames.clipRect(t.clip);
			if (n && !S(e, n)) return !1;
		}
		return !0;
	}
	walk(e, t, n, r) {
		if (t.owner) for (let t of this.labelHosts) t !== e && !t.hasAttribute(ul) && t.contains(e) && this.lift(t);
		let i = this.records.get(e), a = !i, o = i ? i.children : [], s = i?.state, c = i?.layered, l = i?.context, u = i?.z, d = i?.top, f = i ? i.drafts.map((e) => e.key) : null, p = i ? i.children.map((e) => e.kind === "text" ? e.drafts.map((e) => e.key) : null) : null;
		if (i ? (this.retireOwn(i), i.parent = n, i.input = t) : (i = {
			kind: "element",
			el: e,
			parent: n,
			input: t,
			state: "hidden",
			rect: {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			},
			boxScroller: 0,
			drafts: [],
			children: [],
			layered: !1,
			context: !1,
			z: 0,
			top: !1,
			fixed: !1,
			scroller: 0,
			clip: 0,
			value: null
		}, this.records.set(e, i)), i.drafts = [], i.children = [], i.layered = !1, i.context = !1, i.z = 0, i.top = !1, i.fixed = !1, i.scroller = 0, i.clip = 0, i.value = null, this.fill(i, r), o.length) {
			let e = new Set(i.children);
			for (let t of o) e.has(t) || (t.kind !== "element" || t.parent === i) && this.drop(t);
		}
		return !a && s === i.state && c === i.layered && l === i.context && u === i.z && d === i.top && ad(f, i.drafts) && od(o, p, i.children) || this.ledger.markStructural(), i;
	}
	reconcile(e) {
		if (e.state === "hidden") return;
		let t = e.el.getBoundingClientRect(), n = this.frames.normalise(t, e.boxScroller);
		if (e.state === "culled") {
			let t = this.cullOf(e.boxScroller);
			!t || S(n, t) ? this.walk(e.el, e.input, e.parent, !0) : e.rect = n;
		} else x(n, e.rect) || (Math.abs(n.width - e.rect.width) < .01 && Math.abs(n.height - e.rect.height) < .01 ? this.translate(e, n.x - e.rect.x, n.y - e.rect.y) : this.walk(e.el, e.input, e.parent, !1));
	}
	translate(e, t, n) {
		e.rect = T(e.rect, t, n);
		for (let r of e.drafts) this.move(r, t, n);
		if (e.clip && this.frames.shiftClip(e.clip, t, n), e.scroller) {
			let r = this.frames.scrollers.get(e.scroller);
			r?.cull && (r.cull = T(r.cull, t, n));
		}
		for (let r of e.children) if (r.kind === "text") {
			for (let e of r.drafts) this.move(e, t, n);
			r.covered &&= {
				top: r.covered.top + n,
				bottom: r.covered.bottom + n
			};
		} else r.fixed || r.top || this.frames.isPinned(r.boxScroller) || this.translate(r, t, n);
	}
	move(e, t, n) {
		e.rect = T(e.rect, t, n), this.ledger.touch(e);
	}
	retireDraft(e) {
		if (e.kind === "bitmap") {
			if (e.res === nu) {
				e.res = ru;
				return;
			}
			if (e.res === ru) return;
		}
		this.ledger.retire(e);
	}
	retireOwn(e) {
		for (let t of e.drafts) this.retireDraft(t);
		e.drafts = [], this.frames.scrollers.get(e.boxScroller)?.sticky.delete(e), this.forms.delete(e);
	}
	drop(e) {
		if (e.kind === "text") {
			for (let t of e.drafts) this.retireDraft(t);
			e.drafts = [];
		} else {
			this.records.get(e.el) === e && this.records.delete(e.el), this.frames.unpin(e.el), this.retireOwn(e);
			for (let t of e.children) (t.kind !== "element" || t.parent === e) && this.drop(t);
			e.children = [];
		}
	}
	adopt(e, t) {
		t.drafts.push(e), (e.kind !== "bitmap" || e.res !== nu) && this.ledger.adopt(e);
	}
	fill(e, t) {
		let n = e.el, r = e.input, i = this.host.surfaceOf(n);
		i?.labelsInGlass && (this.labelHosts.add(n), this.lift(n));
		let a = getComputedStyle(n), o = a.display;
		if (o === "none") {
			e.state = "hidden", e.rect = {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
			return;
		}
		let s = a.position, l = n.tagName;
		e.top = l === "DIALOG" && du(n, ":modal") || n.hasAttribute("popover") && du(n, ":popover-open");
		let u = e.top ? {
			scroller: 1,
			clip: 0
		} : s === "absolute" ? r.abs : s === "fixed" ? r.fixed : r.flow;
		e.boxScroller = u.scroller, e.fixed = s === "fixed" || e.top;
		let d = n.getBoundingClientRect(), h = this.frames.normalise(d, u.scroller);
		if (e.rect = h, d.width > 0 && d.height > 0 && !this.visible(h, u)) {
			e.state = "culled";
			return;
		}
		let g = a.visibility, _ = Number.parseFloat(a.opacity);
		if (g !== "visible" || a.contentVisibility === "hidden" || !(_ > 0)) {
			e.state = "hidden";
			return;
		}
		e.state = "drawn";
		let v = s === "sticky" && !e.top && (d.height <= innerHeight * 2 || a.overflowY !== "visible");
		v && (u = {
			scroller: this.frames.pin(n, u.scroller),
			clip: u.clip
		}, h = this.frames.normalise(d, u.scroller), e.rect = h, e.boxScroller = u.scroller);
		let y = a.transform, x = a.scale, S = a.rotate, C = a.translate, E = r.zoom * b(y, x, a.zoom), D = s !== "static", O = a.zIndex, k = (D || r.flexItem) && O !== "auto" ? Number.parseInt(O, 10) || 0 : null, A = (e) => !!e && e !== "none", j = y !== "none" || A(x) || A(S) || A(C), M = a.filter, N = a.contain, P = N !== "none" && /paint|strict|content|layout/.test(N);
		e.context = n === this.root || k !== null || s === "fixed" || s === "sticky" || _ < 1 || j || M !== "none" || a.isolation === "isolate" || a.mixBlendMode !== "normal" || P, e.layered = n !== this.root && (D || e.context), e.z = k ?? 0, s === "sticky" && !v && this.frames.scrollers.get(u.scroller)?.sticky.add(e);
		let F = r.opacity * _, I = {
			owner: r.owner,
			scroller: u.scroller,
			clip: u.clip,
			opacity: F
		}, L = [
			c(a.borderTopWidth) * E,
			c(a.borderRightWidth) * E,
			c(a.borderBottomWidth) * E,
			c(a.borderLeftWidth) * E
		], ee = null, R = () => ee ??= f(a, h.width / E, h.height / E, E), z = n === document.documentElement || n === document.body;
		if (!i?.body) {
			this.box(e, a, h, L, I, o, E, R, z);
			let t = a.backgroundImage;
			t !== "none" && !z && this.background(e, a, t, h, L, I, E, R);
		}
		let B = i ? i.id : r.owner;
		if (o === "list-item" && this.marker(e, a, h, L, {
			...I,
			owner: B
		}, E), this.content(e, a, l, h, L, I, E, R)) return;
		let V = u, H = a.overflowX, U = a.overflowY, te = o === "inline" ? r.ellipsis : null;
		if ((H !== "visible" || U !== "visible") && !z) {
			let t = m(h, L[0], L[1], L[2], L[3]), r = {
				x: H === "visible" ? t.x - sl : t.x,
				y: U === "visible" ? t.y - sl : t.y,
				width: H === "visible" ? t.width + sl * 2 : t.width,
				height: U === "visible" ? t.height + sl * 2 : t.height
			}, i = this.frames.ensureClip(n, u.clip, u.scroller, r, p(R(), L[0], L[1], L[2], L[3]));
			e.clip = i;
			let o = /^(auto|scroll)$/.test(H) || /^(auto|scroll)$/.test(U), s = (H === "hidden" || U === "hidden") && (n.scrollTop !== 0 || n.scrollLeft !== 0 || !!this.frames.scrollerFor(n));
			if (o || s) {
				let r = this.frames.ensureScroller(n, u.scroller, E, i);
				e.scroller = r.id;
				let a = this.frames.chain(u.scroller), o = this.frames.chain(r.id), s = T(t, o.x - a.x, o.y - a.y);
				r.cull = w(s, Math.max(s.width, 256), Math.max(s.height, 256)), V = {
					scroller: r.id,
					clip: i
				}, this.host.watch(n);
			} else if (V = {
				scroller: u.scroller,
				clip: i
			}, a.textOverflow === "ellipsis" && H !== "visible") {
				let e = m(t, c(a.paddingTop) * E, c(a.paddingRight) * E, c(a.paddingBottom) * E, c(a.paddingLeft) * E);
				te = {
					scroller: u.scroller,
					left: e.x,
					right: e.x + e.width
				};
			}
		}
		let W = a.textDecorationLine, ne = o.startsWith("inline-") || s === "absolute" || s === "fixed" ? [] : r.decorations;
		if (W && W !== "none") {
			let e = {
				underline: W.includes("underline"),
				overline: W.includes("overline"),
				lineThrough: W.includes("line-through"),
				color: a.textDecorationColor,
				thickness: a.textDecorationThickness.endsWith("px") ? c(a.textDecorationThickness) : 0,
				offset: a.textUnderlineOffset.endsWith("px") ? c(a.textUnderlineOffset) : 0
			};
			ne = [...ne, e];
		}
		let re = {
			owner: B,
			flow: V,
			abs: D || e.top ? V : r.abs,
			fixed: j || M !== "none" || P || e.top ? V : r.fixed,
			opacity: F,
			zoom: E,
			decorations: ne,
			ellipsis: te,
			flexItem: /flex|grid/.test(o)
		};
		n.shadowRoot && this.host.shadow(n.shadowRoot), this.children(e, a, re, t);
	}
	children(e, t, n, r) {
		let i = rd(e.el), a;
		for (let o = 0; o < i.length; o += 1) {
			let s = i[o];
			if (!s) continue;
			if (uu(s)) {
				if (!ea(s.data) || (a === void 0 && (a = rr(t, n.decorations)), !a)) continue;
				e.children.push(this.text(s, a, n));
				continue;
			}
			if (!lu(s) || rl.has(s.tagName) || s.hasAttribute("data-lg-ignore") || s.hasAttribute("data-lg-canvas")) continue;
			let c = this.records.get(s);
			!r && c && c.parent === e && ed(c.input, n) ? (this.reconcile(c), e.children.push(c)) : e.children.push(this.walk(s, n, e, !0));
		}
	}
	box(e, t, r, a, o, c, l, u, d) {
		let p = n(t.backgroundColor) ?? i, m = i;
		for (let e = 0; e < 4; e += 1) {
			if ((a[e] ?? 0) <= 0) continue;
			let r = e === 0 ? t.borderTopColor : e === 1 ? t.borderRightColor : e === 2 ? t.borderBottomColor : t.borderLeftColor;
			m = n(r) ?? i;
			break;
		}
		let h = m[3] > 0, _ = d ? [] : g(t.boxShadow, l);
		if (p[3] <= 0 && !h && !_.length) return;
		let v = (e, t, n) => ({
			kind: "box",
			key: e,
			...o,
			order: NaN,
			rect: t,
			radii: n,
			fill: p,
			border: h ? a : [
				0,
				0,
				0,
				0
			],
			borderColor: m,
			shadows: _
		});
		if (d) {
			if (p[3] <= 0) return;
			let t = v(this.key(e.el, iu), {
				x: 0,
				y: 0,
				width: innerWidth,
				height: innerHeight
			}, s);
			t.scroller = 1, t.clip = 0, t.kind === "box" && (t.border = [
				0,
				0,
				0,
				0
			]), this.adopt(t, e);
		} else {
			if (c === "inline") {
				let n = e.el.getClientRects();
				if (n.length > 1) {
					for (let r = 0; r < n.length; r += 1) {
						let i = n[r];
						if (!i || i.width <= 0 || i.height <= 0) continue;
						let a = this.frames.normalise(i, o.scroller);
						this.adopt(v(this.key(e.el, su(r)), a, f(t, a.width / l, a.height / l, l)), e);
					}
					return;
				}
			}
			r.width <= 0 || r.height <= 0 || this.adopt(v(this.key(e.el, iu), r, u()), e);
		}
	}
	background(e, t, n, r, i, a, o, s) {
		if (r.width <= 0 || r.height <= 0) return;
		let c = as(e.el, t, n, r.width, r.height, i, o, this.dpr, (e) => this.host.loaded(e));
		if (!c) return;
		let l = this.store.get(c.key);
		if (!l) {
			let e = c.draw();
			if (!e) return;
			l = this.store.putSync(c.key, e);
		}
		this.adopt(this.bitmap(this.key(e.el, au), a, r, s(), l), e);
	}
	bitmap(e, t, n, r, i, a) {
		return {
			kind: "bitmap",
			key: e,
			...t,
			order: NaN,
			rect: n,
			radii: r,
			res: i,
			source: a ?? {
				x: 0,
				y: 0,
				width: i.width,
				height: i.height
			}
		};
	}
	text(e, t, n) {
		let r = n.flow, i = {
			kind: "text",
			node: e,
			drafts: [],
			covered: null,
			scroller: r.scroller
		}, a = this.range;
		a.selectNodeContents(e);
		let o = ti(a.getClientRects());
		if (!o.length) return i;
		let s = this.frames.chain(r.scroller), c = this.cullOf(r.scroller), l = r.clip && this.frames.clipScroller(r.clip) === r.scroller ? this.frames.clipRect(r.clip) : null, u = [], d = [];
		for (let e = 0; e < o.length; e += 1) {
			let t = o[e];
			if (!t) continue;
			let n = {
				x: t.left + s.x,
				y: t.top + s.y,
				width: t.right - t.left,
				height: t.bottom - t.top
			};
			u.push(n), c && !S(n, c) || l && !S(n, l) || d.push(e);
		}
		if (d.length < o.length && c && (i.covered = {
			top: c.y,
			bottom: c.y + c.height
		}), !d.length) return i;
		let f = e.data, p = o.length === 1 ? [0, f.length] : ai(a, e, o, d, t.whiteSpace), m = !/^(pre|pre-wrap|break-spaces)$/.test(t.whiteSpace), h = {
			owner: n.owner,
			scroller: r.scroller,
			clip: r.clip,
			opacity: n.opacity
		};
		for (let s of d) {
			let c = p[s] ?? -1, l = p[s + 1] ?? -1, d = u[s];
			if (c < 0 || l <= c || !d) continue;
			let g = f.slice(c, l), _ = li(g, t, m && /^\s/.test(g) && si(a, e, c), s === o.length - 1);
			if (!_) continue;
			let v = n.ellipsis;
			if (v && v.scroller === r.scroller) {
				if (t.direction === "ltr" && d.x + d.width > v.right + .5) {
					let e = Math.max(0, v.right - d.x);
					_ = di(_, t, e / n.zoom), d = {
						...d,
						width: e
					};
				} else if (t.direction === "rtl" && d.x < v.left - .5) {
					let e = Math.max(0, d.x + d.width - v.left);
					_ = di(_, t, e / n.zoom), d = {
						...d,
						x: v.left,
						width: e
					};
				}
			}
			let y = t.justify && s < o.length - 1, b = this.run(this.key(e, s), _, t, d, n.zoom, h, y, i, this.labelDpr(e.parentElement, h.owner));
			b && this.adopt(b, i);
		}
		return i;
	}
	labelDpr(e, t) {
		return t && this.dpr < 2 && e?.closest("[data-lg-segmented]:not([data-lg-native-labels])") ? this.dpr * 2 : this.dpr;
	}
	run(e, t, n, r, i, a, o, c, l = this.dpr) {
		if (r.width <= 0 || r.height <= 0) return null;
		let u = {
			text: t,
			style: n,
			box: r,
			zoom: i,
			dpr: l,
			fill: o,
			subpixel: a.owner !== 0
		}, d = `${this.epoch}${ia(u)}`, f = this.textCache.get(d);
		if (f) {
			if (f.res.state === "ready") return this.store.get(f.res.key), this.bitmap(e, a, so(r, i, l, f.meta, f.source), s, f.res, f.source);
			this.textCache.delete(d);
		}
		let p = this.store.get(d);
		if (p?.meta) return this.bitmap(e, a, so(r, i, l, p.meta, p), s, p);
		let m = ua(u);
		if (!m) return null;
		let h = {
			width: m.pixelWidth,
			height: m.pixelHeight
		}, g = this.bitmap(e, a, so(r, i, l, m.meta, h), s, nu, {
			x: 0,
			y: 0,
			width: m.pixelWidth,
			height: m.pixelHeight
		}), _ = this.pendingText.get(d);
		return _ || (_ = {
			cacheKey: d,
			run: u,
			layout: m,
			waiters: []
		}, this.pendingText.set(d, _)), _.waiters.push({
			draft: g,
			record: c
		}), g;
	}
	marker(e, t, r, a, o, l) {
		let u = t.listStyleType;
		if (u === "none") return;
		let d = rr(getComputedStyle(e.el, "::marker"), []) ?? rr(t, []);
		if (!d) return;
		let f = ei(d), p = r.y + a[0] + c(t.paddingTop) * l, m = (f.ascent + f.descent) * l, h = sd(e.el);
		if (h) {
			this.range.selectNodeContents(h);
			let e = ti(this.range.getClientRects())[0];
			e && (p = e.top + this.frames.chain(o.scroller).y, m = e.bottom - e.top);
		}
		let g = t.listStylePosition === "inside", _ = t.direction === "rtl", v = r.x + a[3] + c(t.paddingLeft) * l, y = r.x + r.width - a[1] - c(t.paddingRight) * l, b = this.key(e.el, ou);
		if (u === "disc" || u === "circle" || u === "square") {
			let t = f.ascent, r = (t * 2 / 3 + 1) / 2, a = p + m * (t / (t + f.descent || 1)), c = d.size * .78, h = r * l, x = _ ? g ? y - h : y + c * l : g ? v : v - (r + c) * l, S = a - t / 2 * l, C = n(d.color) ?? i, w = u === "circle", T = Math.max(1, r / 5) * l;
			this.adopt({
				kind: "box",
				key: b,
				...o,
				order: NaN,
				rect: {
					x,
					y: S,
					width: h,
					height: h
				},
				radii: u === "square" ? s : [
					h / 2,
					h / 2,
					h / 2,
					h / 2
				],
				fill: w ? i : C,
				border: w ? [
					T,
					T,
					T,
					T
				] : [
					0,
					0,
					0,
					0
				],
				borderColor: w ? C : i,
				shadows: []
			}, e);
			return;
		}
		let x = dd(e.el, u);
		if (!x) return;
		let S = Q(x, d) * l, C = Q(" ", d) * l, w = _ ? g ? y - S : y + C : g ? v : v - C - S, T = this.run(b, x, d, {
			x: w,
			y: p,
			width: S,
			height: m
		}, l, o, !1, e);
		T && this.adopt(T, e);
	}
	content(e, t, n, r, i, a, o, s) {
		let l = e.el, u = () => m(r, i[0] + c(t.paddingTop) * o, i[1] + c(t.paddingRight) * o, i[2] + c(t.paddingBottom) * o, i[3] + c(t.paddingLeft) * o), d = (e) => p(s(), e.y - r.y, r.x + r.width - e.x - e.width, r.y + r.height - e.y - e.height, e.x - r.x);
		return l instanceof HTMLImageElement ? (this.image(e, l, t, u(), a, o, d), !0) : l instanceof SVGSVGElement ? (this.svg(e, l, t, r, a, o), !0) : l instanceof HTMLVideoElement || l instanceof HTMLCanvasElement ? (this.media(e, l, t, u(), a, o, d), !0) : l instanceof HTMLInputElement || l instanceof HTMLTextAreaElement || l instanceof HTMLSelectElement ? (this.form(e, l, t, r, i, u(), a, o, s), !0) : n === "IFRAME" || n === "OBJECT" || n === "EMBED" || l instanceof SVGElement;
	}
	placeholder(e, t, n, r) {
		this.host.tainted(), this.adopt({
			kind: "box",
			key: this.key(e.el, cu(0)),
			...r,
			order: NaN,
			rect: t,
			radii: n,
			fill: ol,
			border: [
				0,
				0,
				0,
				0
			],
			borderColor: i,
			shadows: []
		}, e);
	}
	image(e, t, n, r, i, a, o) {
		let c = t.currentSrc || t.src;
		if (!c || !t.complete) return;
		let l = U(t, r);
		if (t.naturalWidth === 0 && !l.vector) return;
		let u = z(n.objectFit, n.objectPosition, r, l, a);
		if (!u) return;
		let d = x(u.dest, r) ? o(r) : s, f = F(t, c) ? t : J(c, t, (e) => this.host.loaded(e));
		if (!f) {
			this.placeholder(e, u.dest, d, i);
			return;
		}
		let p = V(l, u.object, this.dpr, l.vector), m = `img|${p.width}x${p.height}|${c}`, h = this.store.get(m) ?? this.store.putDecoded(m, () => ce(t), async () => {
			let e = await G(f, p.width, p.height);
			return e && await this.previews.from(c, e), e;
		}), g = p.width / l.width, _ = {
			x: u.source.x * g,
			y: u.source.y * g,
			width: u.source.width * g,
			height: u.source.height * g
		}, v = this.bitmap(this.key(t, cu(0)), i, u.dest, d, h, _);
		h.state === "pending" && (v.small = this.previews.get(c), v.expects = p), this.adopt(v, e);
	}
	svg(e, t, n, r, i, a) {
		let o = r.width / a, c = r.height / a;
		if (!(o > 0 && c > 0)) return;
		let l = Math.min(ta(a, this.labelDpr(t, i.owner)), 4096 / o, 4096 / c), u = Math.max(1, Math.round(o * l)), d = Math.max(1, Math.round(c * l)), f = er(t, n, o, c), p = `svg|${u}x${d}|${f}`, m = this.store.get(p) ?? this.store.putAsync(p, () => tr(f, u, d)), h = {
			x: 0,
			y: 0,
			width: u,
			height: d
		};
		this.adopt(this.bitmap(this.key(t, cu(0)), i, r, s, m, h), e);
	}
	media(e, t, n, r, i, a, o) {
		let c = t instanceof HTMLVideoElement ? t : null, l = c ? {
			width: c.videoWidth,
			height: c.videoHeight
		} : {
			width: t.width,
			height: t.height
		};
		if (!(l.width > 0 && l.height > 0)) {
			c?.poster && this.poster(e, c, n, r, i, a, o);
			return;
		}
		let u = z(n.objectFit, n.objectPosition, r, l, a);
		if (!u) return;
		let d = x(u.dest, r) ? o(r) : s, f = this.key(t, cu(0)), p = V(l, u.object, this.dpr, !1), m = this.host.sourceOf(t, p);
		if (m) {
			let t = m.state === "ready" ? m.width / l.width : 0, n = {
				x: u.source.x * t,
				y: u.source.y * t,
				width: u.source.width * t,
				height: u.source.height * t
			};
			this.adopt(this.bitmap(f, i, u.dest, d, m, n), e);
			return;
		}
		if (!(c ? I(c) && c.readyState >= 2 : ee(t))) {
			c?.poster ? this.poster(e, c, n, r, i, a, o) : c && this.placeholder(e, u.dest, d, i);
			return;
		}
		let h = (this.snapshots.get(t) ?? 0) + 1;
		this.snapshots.set(t, h);
		let g = this.store.putAsync(`still|${f}|${h}`, () => G(t, p.width, p.height)), _ = p.width / l.width, v = {
			x: u.source.x * _,
			y: u.source.y * _,
			width: u.source.width * _,
			height: u.source.height * _
		};
		this.adopt(this.bitmap(f, i, u.dest, d, g, v), e);
	}
	poster(e, t, n, r, i, a, o) {
		let c = J(t.poster, t, (e) => this.host.loaded(e));
		if (!c) return;
		let l = {
			width: c.naturalWidth,
			height: c.naturalHeight
		}, u = z(n.objectFit, n.objectPosition, r, l, a);
		if (!u) return;
		let d = V(l, u.object, this.dpr, !1), f = `img|${d.width}x${d.height}|${t.poster}`, p = this.store.get(f) ?? this.store.putAsync(f, () => G(c, d.width, d.height)), m = d.width / l.width, h = {
			x: u.source.x * m,
			y: u.source.y * m,
			width: u.source.width * m,
			height: u.source.height * m
		}, g = x(u.dest, r) ? o(r) : s;
		this.adopt(this.bitmap(this.key(t, cu(0)), i, u.dest, g, p, h), e);
	}
	form(e, t, n, r, i, a, o, s, l) {
		let u;
		if (t instanceof HTMLSelectElement) u = t.selectedOptions[0]?.text ?? "";
		else if (t instanceof HTMLInputElement) {
			if (il.has(t.type)) return;
			u = t.value, al.has(t.type) && !u ? u = t.type === "reset" ? "Reset" : t.type === "submit" ? "Submit" : "" : t.type === "password" && (u = "•".repeat([...u].length));
		} else u = t.value;
		e.value = t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value, this.forms.add(e);
		let d = !u && !(t instanceof HTMLSelectElement) ? t.placeholder : "", f = u || d;
		if (!f) return;
		let h = rr(d ? getComputedStyle(t, "::placeholder") : n, []);
		if (!h) return;
		let g = m(r, i[0], i[1], i[2], i[3]), _ = this.frames.ensureClip(t, o.clip, o.scroller, g, p(l(), i[0], i[1], i[2], i[3]));
		e.clip = _;
		let v = {
			...o,
			clip: _
		}, y = ei(h), b = (y.ascent + y.descent) * s, x = h.direction === "rtl", S = h.align, C = (n, r, i) => {
			let o = Q(n, h) * s, c = S === "center" ? a.x + (a.width - o) / 2 : S === "right" || S === "end" && !x || S === "start" && x ? a.x + a.width - o : a.x;
			c -= t.scrollLeft * s;
			let l = this.run(this.key(t, cu(i)), n, h, {
				x: c,
				y: r,
				width: o,
				height: b
			}, s, v, !1, e);
			l && this.adopt(l, e);
		}, w = co(f, h.transform);
		if (!(t instanceof HTMLTextAreaElement)) {
			C(w.replace(/[\r\n]+/g, " "), a.y + (a.height - b) / 2, 0);
			return;
		}
		let T = (n.lineHeight === "normal" ? h.size * 1.2 : c(n.lineHeight)) * s, E = ef(w, h, a.width / s), D = a.y - t.scrollTop * s + (T - b) / 2;
		for (let e = 0; e < E.length; e += 1) {
			let t = D + e * T;
			if (t > a.y + a.height) break;
			t + b < a.y || C(E[e] ?? "", t, e);
		}
	}
	recull(e, t) {
		let n = this.cullOf(t);
		if (!n) return;
		let r = w(n, n.width / 3, n.height / 3), i = (e) => {
			for (let a of e.children) {
				if (a.kind === "text") continue;
				if (a.boxScroller === t) {
					if (a.state === "culled" && S(a.rect, n)) {
						this.walk(a.el, a.input, a.parent, !0);
						continue;
					}
					if (a.state === "drawn" && a.rect.width > 0 && a.rect.height > 0 && !S(a.rect, r)) {
						this.release(a);
						continue;
					}
					if (a.state === "drawn" && this.partial(a, n)) {
						this.walk(a.el, a.input, a.parent, !1);
						continue;
					}
				}
				let e = a.state === "drawn" ? this.frames.scrollers.get(a.boxScroller) : null;
				if (e?.pinned && e.el === a.el && e.parent === t) {
					let n = this.frames.own(e.id);
					if (a.rect.width > 0 && a.rect.height > 0) {
						let e = T(a.rect, -n.x, -n.y);
						if (!S(e, r)) {
							this.release(a), this.frames.unpin(a.el), a.boxScroller = t, a.rect = e;
							continue;
						}
					}
				}
				a.state === "drawn" && i(a);
			}
		};
		this.partial(e, n) && this.walk(e.el, e.input, e.parent, !1), i(e);
	}
	partial(e, t) {
		for (let n of e.children) if (n.kind === "text" && n.covered && (n.covered.top > t.y || n.covered.bottom < t.y + t.height)) return !0;
		return !1;
	}
	release(e) {
		for (let t of e.children) (t.kind !== "element" || t.parent === e) && this.drop(t);
		this.retireOwn(e), e.children = [], e.state = "culled", this.ledger.markStructural();
	}
};
function ad(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]?.key) return !1;
	return !0;
}
function od(e, t, n) {
	if (e.length !== n.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = n[r];
		if (i.kind !== a.kind) return !1;
		if (i.kind === "element") {
			if (i !== a) return !1;
		} else if (a.kind === "text") {
			if (i.node !== a.node) return !1;
			let e = t[r];
			if (!e || !ad(e, a.drafts)) return !1;
		}
	}
	return !0;
}
function sd(e) {
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, { acceptNode: (e) => ea(e.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP }).nextNode();
	return t instanceof Text ? t : null;
}
function cd(e, t) {
	let n = "", r = e;
	for (; r > 0;) --r, n = String.fromCharCode(97 + r % 26) + n, r = Math.floor(r / 26);
	return t ? n.toUpperCase() : n;
}
function ld(e, t) {
	if (e <= 0 || e >= 4e3) return `${e}`;
	let n = [
		[1e3, "m"],
		[900, "cm"],
		[500, "d"],
		[400, "cd"],
		[100, "c"],
		[90, "xc"],
		[50, "l"],
		[40, "xl"],
		[10, "x"],
		[9, "ix"],
		[5, "v"],
		[4, "iv"],
		[1, "i"]
	], r = "", i = e;
	for (let [e, t] of n) for (; i >= e;) r += t, i -= e;
	return t ? r.toUpperCase() : r;
}
function ud(e) {
	let t = e.parentElement;
	if (e instanceof HTMLLIElement && e.hasAttribute("value")) return e.value;
	if (!t) return 1;
	let n = [...t.children].filter((e) => e.tagName === "LI"), r = t instanceof HTMLOListElement && t.reversed, i = t instanceof HTMLOListElement && t.hasAttribute("start") ? t.start : r ? n.length : 1;
	for (let t of n) {
		if (t instanceof HTMLLIElement && t.hasAttribute("value") && (i = t.value), t === e) return i;
		i += r ? -1 : 1;
	}
	return i;
}
function dd(e, t) {
	switch (t) {
		case "disc": return "•";
		case "circle": return "◦";
		case "square": return "▪";
		case "disclosure-closed": return "▸";
		case "disclosure-open": return "▾";
	}
	if (t.startsWith("\"") || t.startsWith("'")) return t.slice(1, -1);
	let n = ud(e);
	switch (t) {
		case "decimal-leading-zero": return `${n < 10 && n >= 0 ? "0" : ""}${n}.`;
		case "lower-alpha":
		case "lower-latin": return `${cd(n, !1)}.`;
		case "upper-alpha":
		case "upper-latin": return `${cd(n, !0)}.`;
		case "lower-roman": return `${ld(n, !1)}.`;
		case "upper-roman": return `${ld(n, !0)}.`;
		default: return `${n}.`;
	}
}
function ef(e, t, n) {
	let r = [];
	for (let i of e.split(/\r?\n/)) {
		if (!i) {
			r.push("");
			continue;
		}
		let e = "";
		for (let a of i.split(/(?<=\s)/)) {
			let i = e + a;
			e && Q(i.trimEnd(), t) > n ? (r.push(e.trimEnd()), e = a) : e = i;
		}
		if (r.push(e.trimEnd()), r.length > 500) break;
	}
	return r;
}
// src/capture/index.ts
var tf = 80, nf = 1e3, rf = 300, af = 250, of = 3, sf = [
	"class",
	"style",
	"dir",
	"lang",
	"data-theme",
	"data-mode",
	"data-color-scheme"
];
function cf(e) {
	if (!(e instanceof SVGElement)) return null;
	let t = e instanceof SVGSVGElement ? e : e.ownerSVGElement;
	for (; t?.ownerSVGElement;) t = t.ownerSVGElement;
	return t;
}
var $ = (e) => {
	if (e.assignedSlot) return e.assignedSlot;
	if (e.parentElement) return e.parentElement;
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : null;
};
function lf(e, n, i) {
	let s = n.telemetry, { backdrop: c } = i, l = !1, u = !1, d = !0, f = new it(), p = new nt((e) => {
		m.ready(e), n.requestFrame();
	}), m = new tn(p), h = new an(p, () => n.requestFrame(), (e) => on(e)), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new WeakSet(), D = /* @__PURE__ */ new WeakSet(), O = /* @__PURE__ */ new WeakSet(), k = new AbortController(), A = k.signal, j = new ue(p, e), M = new id(e, f, p, m, {
		surfaceOf: (e) => n.surfaceOf(e),
		sourceOf: (e, t) => h.resourceOf(e, t),
		loaded: (e) => {
			N(e, "deep"), I();
		},
		shadow: (e) => {
			O.has(e) || (O.add(e), ne.observe(e, L), K(e, "scroll", et));
		},
		watch: (e) => {
			E.has(e) || (E.add(e), G?.observe(e));
		},
		tainted: () => s.tick("page.capture.tainted")
	}, j);
	function N(t, n) {
		if (u || !t) return null;
		let r = t.nodeType === 1 ? t : t instanceof ShadowRoot ? t.host : t.parentElement, i = n;
		for (; r && !M.records.has(r);) r = $(r), i = "shallow";
		return r ? (g.get(r) !== "deep" && g.set(r, i), r) : M.records.has(e) ? null : (g.set(e, "deep"), e);
	}
	let P = null, F = typeof requestIdleCallback == "function";
	function I() {
		u || P !== null || (P = F ? requestIdleCallback(rn, { timeout: 250 }) : window.setTimeout(rn, 50));
	}
	let L = {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0,
		characterData: !0
	}, ee = (e) => e.nodeType === 1 ? e.hasAttribute("data-lg-canvas") || e.hasAttribute("data-lg-ignore") : e.nodeType === 8, R = (e) => !!(e.nodeType === 1 ? e : e.parentElement)?.closest("[data-lg-ignore],[data-lg-canvas]"), z = /* @__PURE__ */ new WeakMap(), B = 0, V = /* @__PURE__ */ new WeakMap();
	function H(e) {
		let t = V.get(e);
		if (t?.generation === B) return t.value;
		let r = e.drafts.length === 0;
		for (let t of e.children) {
			if (!r) break;
			r = t.kind === "element" ? n.surfaceOf(t.el) ? t.drafts.length === 0 : H(t) : !1;
		}
		return t ? (t.generation = B, t.value = r) : V.set(e, {
			generation: B,
			value: r
		}), r;
	}
	let U = /* @__PURE__ */ new Set();
	function te() {
		for (let e of U) {
			let t = e.el;
			if (M.records.get(t) === e && e.state === "culled") {
				let n = f.scrollers.get(e.boxScroller)?.cull, r = t.getBoundingClientRect();
				if (n && r.width > 0 && r.height > 0) {
					let t = f.normalise(r, e.boxScroller);
					if (!S(t, n)) {
						e.rect = t;
						continue;
					}
				}
			}
			N(t, "deep") && I();
		}
		U.clear();
	}
	function W(e, n, r) {
		if (!(e instanceof HTMLElement)) return !1;
		let i = M.records.get(e);
		if (!i) return !1;
		if (r === "style" && i.state !== "hidden" && H(i) && t(n, e.getAttribute("style"))) {
			if (i.state === "culled") return U.add(i), !0;
			if (z.has(e)) return !0;
		}
		if (i.state !== "drawn" || !H(i)) return !1;
		let a = getComputedStyle(e), o = [
			a.display,
			a.visibility,
			a.opacity,
			a.backgroundColor,
			a.backgroundImage,
			a.borderTopWidth,
			a.borderRightWidth,
			a.borderBottomWidth,
			a.borderLeftWidth,
			a.borderTopColor,
			a.boxShadow,
			a.outlineStyle,
			a.filter,
			a.clipPath,
			a.overflow,
			a.zIndex,
			a.position,
			e.offsetWidth,
			e.offsetHeight
		].join("|"), s = z.get(e);
		return z.set(e, o), s === o;
	}
	let ne = new MutationObserver((e) => {
		let t = !1;
		for (let n of e) {
			let e = n.target;
			if (!R(e)) {
				if (n.type === "attributes") {
					let r = n.attributeName ?? "";
					if (r.startsWith("data-lg-") || o(n) || (r === "style" || r === "class") && W(e, n.oldValue, r)) continue;
					let i = cf(e);
					i && un(i), t = N(i ?? e, "deep") !== null || t;
				} else if (n.type === "characterData") {
					let n = cf(e.parentElement);
					n && un(n), t = N(n ?? e.parentElement, n ? "deep" : "shallow") !== null || t;
				} else {
					let r = [...n.addedNodes, ...n.removedNodes];
					if (r.length && r.every(ee)) continue;
					let i = cf(e);
					i && un(i), t = N(i ?? e, i ? "deep" : "shallow") !== null || t;
				}
			}
		}
		t && I();
	});
	ne.observe(e, L);
	let re = new MutationObserver(() => {
		N(e, "deep"), I();
	});
	for (let t of [document.documentElement, document.body]) t && !e.contains(t) && t !== e && re.observe(t, {
		attributes: !0,
		attributeFilter: sf
	});
	let G = typeof ResizeObserver < "u" ? new ResizeObserver((t) => {
		let n = !1;
		for (let r of t) D.has(r.target) ? n = N(r.target, r.target === e ? "deep" : "shallow") !== null || n : D.add(r.target);
		n && I();
	}) : null;
	E.add(e), G?.observe(e);
	let K = (e, t, n) => e.addEventListener(t, n, {
		capture: !0,
		passive: !0,
		signal: A
	}), q = (e) => {
		let t = e.composedPath()[0] ?? e.target;
		return t instanceof Element ? t : null;
	}, J = (e) => !!e.closest("[data-lg-ignore]"), ie = (e) => {
		let t = q(e);
		t && !J(t) && N(t, "deep") && I();
	};
	for (let t of [
		"load",
		"error",
		"input",
		"change",
		"toggle",
		"focusin",
		"focusout"
	]) K(e, t, ie);
	let ae = (e) => {
		e && !J(e) && (y.add(e), n.requestFrame());
	}, oe = (e) => {
		if (!e || !y.delete(e)) return;
		let t = N(e, "deep");
		t && (v.add(t), I(), n.requestFrame());
	};
	K(e, "transitionrun", (e) => ae(q(e))), K(e, "animationstart", (e) => ae(q(e)));
	for (let t of [
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) K(e, t, (e) => oe(q(e)));
	let se = /* @__PURE__ */ new WeakSet();
	function ce() {
		let t = n.scriptedAnimations ? n.scriptedAnimations() : null;
		if (t === null && typeof e.getAnimations != "function") return;
		let i = t ?? e.getAnimations({ subtree: !0 });
		for (let n of i) {
			if (!r(n) || se.has(n) || n.playState !== "running") continue;
			let i = n.effect instanceof KeyframeEffect ? n.effect.target : null;
			if (t !== null && i && e !== document.body && !e.contains(i) || (se.add(n), !i || J(i))) continue;
			ae(i);
			let a = () => oe(i);
			n.addEventListener("finish", a, {
				once: !0,
				signal: A
			}), n.addEventListener("cancel", a, {
				once: !0,
				signal: A
			}), n.addEventListener("remove", a, {
				once: !0,
				signal: A
			});
		}
	}
	let le = (t) => {
		let n = q(t);
		if (!n || J(n)) return;
		let r = t.relatedTarget, i = n;
		if (r instanceof Node) {
			let t = 0;
			for (let a = $(n); a && a !== e && !a.contains(r) && t < of; a = $(a)) i = a, t += 1;
		}
		N(i, "deep") && I();
	};
	K(e, "pointerover", le), K(e, "pointerout", le);
	let de = (e) => {
		e.moved = !0;
		for (let t of e.sticky) b.add(t);
		n.onScrolled ? n.onScrolled(e.id === 0) : n.requestFrame();
	}, et = (e) => {
		let t = e.target;
		if (t === document || t === document.documentElement || t === document.body || !(t instanceof Element) || J(t)) return;
		let r = f.scrollerFor(t);
		r ? de(r) : M.records.has(t) && N(t, "deep") && (_.add(t), n.onScrolled ? n.onScrolled(!1) : n.requestFrame());
	};
	K(e, "scroll", et), window.addEventListener("scroll", () => {
		let e = f.scrollers.get(0);
		e && de(e);
	}, {
		passive: !0,
		signal: A
	}), window.visualViewport?.addEventListener("scroll", () => n.requestFrame(), {
		passive: !0,
		signal: A
	}), window.visualViewport?.addEventListener("resize", () => n.requestFrame(), {
		passive: !0,
		signal: A
	}), window.addEventListener("resize", () => {
		N(e, "deep"), I();
	}, {
		passive: !0,
		signal: A
	});
	let tt = () => {
		typeof matchMedia == "function" && matchMedia(`(resolution: ${devicePixelRatio}dppx)`)?.addEventListener?.("change", () => {
			M.epoch += 1, N(e, "deep"), _.add(e), n.requestFrame(), tt();
		}, {
			once: !0,
			signal: A
		});
	};
	tt(), document.fonts?.addEventListener("loadingdone", () => {
		M.epoch += 1, dr.clear(), ar = "", N(e, "deep"), I();
	}, { signal: A });
	let Y = null;
	function rt() {
		if (Y) return Y;
		Y = [];
		let e = {
			x: 0,
			y: 0,
			width: innerWidth,
			height: innerHeight
		};
		for (let t of n.surfaces()) {
			if (!t.isConnected) continue;
			let r = n.surfaceOf(t);
			if (!r) continue;
			let i = n.surfaceRect?.(t), a;
			if (i) {
				if (i.width <= 0 || i.height <= 0) continue;
				a = w(i, tf, tf);
			} else {
				let e = t.getBoundingClientRect();
				if (e.width <= 0 || e.height <= 0) continue;
				a = w({
					x: e.left,
					y: e.top,
					width: e.width,
					height: e.height
				}, tf, tf);
			}
			Y.push({
				id: r.id,
				labelsInGlass: r.labelsInGlass,
				rank: r.rank,
				rect: a,
				onScreen: S(a, e)
			});
		}
		return Y;
	}
	function at(e) {
		let t = M.records.get(e);
		for (let n = e; !t && n; n = $(n)) t = M.records.get(n);
		if (!t) return !1;
		let r = n.surfaceOf(t.el), i = r ? r.id : t.input.owner, a = rt();
		if (i !== 0 && (r?.labelsInGlass || a.some((e) => e.id === i && e.labelsInGlass))) return !0;
		let o = t.rect, s = t.boxScroller;
		for (let e = t.parent; (o.width <= 0 || o.height <= 0) && e; e = e.parent) o = e.rect, s = e.boxScroller;
		let c = f.chain(s), l = T(o, -c.x, -c.y);
		if (i === 0) return a.some((e) => e.onScreen && S(e.rect, l));
		let u = a.find((e) => e.id === i)?.rank;
		return a.some((e) => e.onScreen && e.id !== i && (u === void 0 || e.rank === void 0 || e.rank > u) && S(e.rect, l));
	}
	let ot = (e) => {
		let t = 0;
		for (let n = $(e); n; n = $(n)) t += 1;
		return t;
	};
	function st(e) {
		let t = f.chain(e.id);
		if (e.id === 0) return {
			x: t.x,
			y: t.y,
			width: innerWidth,
			height: innerHeight
		};
		let n = f.clipRect(e.clip);
		if (!n) return null;
		let r = f.chain(e.parent);
		return T(n, t.x - r.x, t.y - r.y);
	}
	function ct(e) {
		let t = st(e);
		if (!t || !e.cull) return 0;
		let n = Math.max(t.width, 256), r = Math.max(t.height, 256), i = w(e.cull, -n * .85, -r * .85);
		return !C(i, t) || e.pace && !C(i, T(t, e.pace.aheadX * .85, e.pace.aheadY * .85)) ? 2 : +!C(w(e.cull, -n * .5, -r * .5), t);
	}
	function lt(t) {
		let n = st(t), r = t.id === 0 ? M.records.get(e) : t.el ? M.records.get(t.el) : void 0;
		if (!n || !r) return;
		let i = w(n, Math.max(n.width, 256), Math.max(n.height, 256)), o = performance.now(), s = t.pace, c = s ? o - s.at : 1e400, l = (e, t) => c < af ? a(e / Math.max(c, 8) * rf, -t * 2, t * 2) : 0, u = s ? l(n.x - s.x, n.width) : 0, d = s ? l(n.y - s.y, n.height) : 0;
		t.pace = {
			x: n.x,
			y: n.y,
			at: o,
			aheadX: u,
			aheadY: d
		}, t.cull = {
			x: i.x + Math.min(0, u),
			y: i.y + Math.min(0, d),
			width: i.width + Math.abs(u),
			height: i.height + Math.abs(d)
		}, M.recull(r, t.id);
	}
	let X = 1, ut = NaN;
	function dt() {
		let { width: t } = e.getBoundingClientRect();
		if (t === ut) return !1;
		ut = t;
		let n = X;
		return X = td(e), Math.abs(X - n) > .001;
	}
	function en(t, n, r) {
		s.time("page.capture", () => {
			let i = dt() || !M.records.has(e), a = i || t.some(([t, n]) => t === e && n === "deep"), o = t.map(([e]) => e);
			for (let e of r) o.push(e.el);
			M.begin(o, a);
			try {
				if (i) M.walk(e, nd(e), null, !0);
				else {
					let e = t.map(([e, t]) => ({
						element: e,
						mode: t,
						depth: ot(e)
					}));
					e.sort((e, t) => e.depth - t.depth);
					let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
					for (let { element: t, mode: i } of e) {
						let e = !1;
						for (let r = $(t); r && !e; r = $(r)) e = n.has(r);
						if (e) continue;
						let a = M.records.get(t);
						if (!a) continue;
						let o = a.rect;
						M.walk(t, a.input, a.parent, i === "deep"), i === "deep" && n.add(t), a.parent && !x(o, a.rect) && r.add(a.parent);
					}
					let i = [...r].sort((e, t) => ot(t.el) - ot(e.el)), a = /* @__PURE__ */ new Set();
					for (let e of i) for (let t = e; t && !a.has(t) && (a.add(t), M.records.get(t.el) === t); t = t.parent) {
						let e = t.rect;
						if (M.walk(t.el, t.input, t.parent, !1), x(e, t.rect)) break;
					}
				}
				for (let e of r) M.records.get(e.el) === e && e.state !== "hidden" && M.reconcile(e);
				for (let e of n) lt(e);
				M.flushText(), m.commit(M.records.get(e) ?? null);
			} finally {
				M.end(), j.soon(), B += 1;
			}
		});
	}
	function nn() {
		if (!M.records.has(e) || !d && !l && !m.pending && !p.hasPending() && !f.hasChanges()) return !1;
		let { upsert: t, remove: r } = m.take(), { bitmaps: i, transfer: a, releases: o } = p.take(), { scrollers: u, clips: h } = f.take(d);
		if (!d && !l && !t.length && !r.length && !i.length && !o.length && !u.length && !h.length) return !1;
		let g = {
			reset: d,
			scrollers: u,
			clips: h,
			upsert: t,
			remove: r,
			bitmaps: i,
			releaseBitmaps: o,
			backdrop: c
		};
		return d = !1, l = !1, s.tick("page.capture.items", t.length), n.send(g, a), !0;
	}
	let Z = -1e400;
	function rn() {
		if (P = null, u) return;
		if (M.records.has(e) && n.busy?.()) {
			let e = performance.now();
			if (Z === -1e400 && (Z = e), e - Z < nf) {
				I();
				return;
			}
		}
		Z = -1e400, Y = null, f.begin(), te();
		let t = [...g];
		g.clear(), _.clear(), v.clear();
		let r = [];
		for (let e of f.scrollers.values()) e.moved && (e.moved = !1, ct(e) > 0 && r.push(e));
		let i = [...b];
		b.clear(), (t.length || r.length || i.length) && en(t, r, i), f.prune(), nn() && n.requestFrame();
	}
	function on(t) {
		if (u) return;
		B += 1;
		let r = N(t ?? e, "deep");
		r && _.add(r), I(), n.requestFrame();
	}
	return g.set(e, "deep"), _.add(e), I(), {
		scrollDeltas: () => f.deltas(),
		scrolledFrom: (e) => f.movedFrom(e),
		setBackdrop(e) {
			c = e, l = !0, on();
		},
		invalidate: on,
		flush: function() {
			if (u) return;
			Y = null, f.begin(), te();
			for (let e of M.forms) {
				let t = e.el;
				!t.isConnected || M.records.get(t) !== e ? M.forms.delete(e) : (t instanceof HTMLSelectElement ? `${t.selectedIndex}` : t.value) !== e.value && N(t, "deep") && (at(t) && _.add(t), I());
			}
			ce();
			let t = !1;
			for (let e of y) {
				if (!e.isConnected) {
					y.delete(e);
					continue;
				}
				if (!at(e)) continue;
				let n = N(e, "deep");
				n && (_.add(n), t = !0);
			}
			let r = [];
			for (let [t, n] of g) (t === e && !M.records.has(e) || _.has(t) || at(t)) && r.push([t, n]);
			for (let [e] of r) g.delete(e), _.delete(e);
			v.clear();
			let i = [], a = !1;
			for (let e of f.scrollers.values()) {
				if (!e.moved) continue;
				let t = ct(e);
				t === 2 ? (e.moved = !1, i.push(e)) : t === 1 ? a = !0 : e.moved = !1;
			}
			let o = [...b];
			b.clear(), (r.length || i.length || o.length) && en(r, i, o), (a || g.size) && I(), nn(), t && n.requestFrame();
		},
		addSource: (e) => h.add(e),
		scrollerOf: (e) => f.scrollerFor(e)?.id ?? null,
		settled(t) {
			if (t === void 0) return M.records.has(e) && _.size === 0 && v.size === 0 && !p.busy;
			if (p.busy) {
				for (let e of m.live.values()) if (e.owner === t && e.kind === "bitmap" && !e.res.owned && e.res.state === "pending") return !1;
			}
			return !0;
		},
		destroy() {
			u || (u = !0, P !== null && (F ? cancelIdleCallback(P) : clearTimeout(P), P = null), k.abort(), ne.disconnect(), re.disconnect(), G?.disconnect(), h.dispose(), j.stop(), p.dispose(), g.clear(), _.clear(), v.clear(), y.clear(), b.clear(), U.clear());
		}
	};
}
export { lf as createCapture };
