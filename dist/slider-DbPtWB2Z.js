import { a as e, i as t, l as n, n as r, r as i, t as a, u as o } from "./backdrop-DeEurX5G.js";
import { B as s, C as c, D as l, H as u, J as d, L as f, M as p, N as m, P as h, Q as g, S as _, U as v, V as y, W as b, Y as x, _ as S, a as C, b as w, d as T, f as E, g as D, h as O, i as k, j as A, k as j, l as M, m as ee, p as N, q as te, u as ne, v as re, y as ie, z as ae } from "./range-DB6AEthg.js";
// src/core/material.ts
var oe = (e) => Math.min(1, Math.max(0, e)), P = (e, t, n) => e + (t - e) * n;
function se(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .36 : .25)),
		pull: Math.min(t ? 1.3 : 1, 120 / e),
		falloff: 0
	};
}
var ce = (e, t, n) => oe((e - t) / (n - t));
function le(e) {
	var t;
	let { kind: n, appearance: r, tint: i } = e, a = r === "dark", o = Math.max(1, Math.min(e.width, e.height)), s = (t = e.tintAmount) === "clear" ? 0 : t === "tinted" ? 1 : t === void 0 || t === "default" || !Number.isFinite(t) ? .5 : oe(t), c = oe(s * 2), l = oe(s * 2 - 1), u = {
		kind: n,
		appearance: r,
		tint: i,
		dim: 0,
		solid: oe(e.solid ?? 0)
	};
	if (n === "clear") {
		let t = l > 0;
		return {
			...u,
			frost: t ? 5 : e.floating ? 3 : 0,
			...se(o, !0),
			bleed: 0,
			sharp: e.floating ? 0 : t ? .75 : 1,
			lighten: 0,
			fill: t ? .93 * (1 - (1 - l) ** 1.5) : .5 * c,
			lift: .12,
			gain: .967,
			curve: 0,
			saturation: 1.06,
			shine: .3,
			sheen: .43,
			hairline: .25,
			hairlineCap: .26,
			shadow: null
		};
	}
	let d = e.floating === "banner" ? Math.max(160, o) : o, f = function(e) {
		return oe((e - 64) / 96);
	}(d), p = oe(e.shadowLift ?? 0), m = e.floating ? et(a, e.floating) : p > 0 ? de(ue(f), et(a, !0), p) : ue(f), h = a ? .5 * l : .2 * c + .3 * l, g = a ? P(.125, .108, f) : .407, _ = a ? 1.125 : P(.995, 1.05, f);
	if (e.floating === "sidebar") {
		let [e, t, n, r] = a ? [
			.092,
			.484,
			.167,
			.776
		] : [
			.532,
			.544,
			.266,
			1.174
		];
		return {
			...u,
			frost: a ? 10 : 8,
			...se(o, !1),
			bleed: 0,
			sharp: 0,
			lighten: 0,
			fill: 0,
			lift: e * (1 - h) + (a ? e : 1) * h,
			gain: t * (1 - h),
			curve: n,
			saturation: r * (1 - h),
			shine: a ? .155 : .132,
			sheen: 0,
			hairline: a ? .237 : .233,
			hairlineCap: a ? -3 : -8,
			shadow: null
		};
	}
	let v = P(.6, P(.45, .35, c), ce(d, 64, 104));
	return {
		...u,
		frost: 5,
		...e.floating === "banner" ? {
			bezel: 20,
			pull: 60 / (o / 2),
			falloff: 0
		} : se(o, !1),
		bleed: f * (a ? .8 : .5),
		sharp: 1 - ce(d, 64, 136),
		lighten: P(.675, .92, c) * (a ? -1 : 1),
		fill: .5 * c + .5 * l,
		lift: g * (1 - h) + (a ? g : 1) * h,
		gain: (_ - g) * (1 - h),
		curve: a ? 1 - v : 0,
		saturation: (a ? 1.28 : 1.17) * (1 - h),
		shine: a ? .155 : .132,
		sheen: 0,
		hairline: e.floating === "banner" ? a ? .6 : .27 : a ? .237 : .233,
		hairlineCap: a ? -3 : -8,
		shadow: m
	};
}
function ue(e) {
	let t = P(2.2, 12, e);
	return {
		x: 0,
		y: P(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			P(.012, .12, e)
		]
	};
}
function de(e, t, n) {
	return {
		x: P(e.x, t.x, n),
		y: P(e.y, t.y, n),
		blur: P(e.blur, t.blur, n),
		spread: P(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			P(e.color[3], t.color[3], n)
		]
	};
}
function et(e, t) {
	return t === "banner" ? {
		x: 0,
		y: 10,
		blur: 34,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .185 : .135
		]
	} : t === "popover" ? {
		x: 0,
		y: 5.5,
		blur: 16,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .3 : .25
		]
	} : {
		x: 0,
		y: 10.5,
		blur: 34,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .27 : .24
		]
	};
}
function tt(e, t = 0) {
	let n = 2, r = e.shadow;
	if (r && r.color[3] > 0) {
		let e = r.blur / 2;
		n = Math.max(n, 2.5 * e + Math.max(Math.abs(r.x), Math.abs(r.y)) + Math.max(0, r.spread));
	}
	if (t > 0) {
		let e = Math.min(1.5, Math.max(.25, t / 2 / 42));
		n = Math.max(n, 22.5 * e + 6 * e);
	}
	return Math.ceil(n);
}
// src/core/adapt.ts
var nt = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function rt(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var F = {
	light: [.34, .48],
	dark: [.46, .63]
}, it = .35, at = .25, ot = 1.5, st = .5, ct = .29, lt = .55, ut = .06, I = 1, dt = 88;
function en(e) {
	return {
		target: null,
		heard: null,
		shown: null,
		tone: e,
		mix: +(e === "dark"),
		labels: +(e === "dark"),
		pending: null,
		pendingFor: 0
	};
}
function tn(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function L(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? R(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return R(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = F[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function R(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function z(e, t, n, r) {
	if (!n || L(e, r, t) !== L(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = sn(n), t = sn(r);
		return Math.abs(t.dim - e.dim) >= ut || Math.abs(t.frost - e.frost) >= I;
	}
	return nt.some((e) => Math.abs(r[e] - n[e]) > B);
}
var B = .03, V = .45;
function nn(e, t, n) {
	let r = t.kind === "clear" ? V : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of nt) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function rn(e, t, n) {
	return z(t, e.tone, e.target, n) ? {
		state: {
			...e,
			target: n
		},
		changed: !0
	} : {
		state: e,
		changed: !1
	};
}
function an(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of nt) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of nt) n[e] /= t;
	return n;
}
var on = (e) => H(.1, .4, e.detail);
function sn(e) {
	let t = on(e);
	return {
		dim: it * H(.3, .75, Math.max(e.luma, 2 * e.bright)) + at * t * H(.03, .2, e.bright),
		frost: 3 * t
	};
}
function cn(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? lt : ct)), n = o, r = { ...n };
			for (let t of nt) r[t] = n[t] + (a[t] - n[t]) * e;
			nt.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = t.kind === "regular" && !t.flips, l = L(t, a ?? o, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + i, c || !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, s = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = i / g, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), _ = e.mix;
	r || !t.flips || !e.shown ? _ = p : _ !== p && (_ = h(_, p)) !== p && (s = !0);
	let v = +(u === "dark"), y = e.labels;
	return c || r || !e.shown ? y = v : y !== v && (y = h(y, v)) !== v && (s = !0), o === e.shown && u === e.tone && _ === e.mix && y === e.labels && d === e.pending && f === e.pendingFor ? {
		state: e,
		moving: s
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: u,
			mix: _,
			labels: y,
			pending: d,
			pendingFor: f
		},
		moving: s
	};
}
function ln(e, t, n) {
	if (n <= 0) return e;
	if (n >= 1) return t;
	let r = n * n * (3 - 2 * n), i = (e, t) => e + (t - e) * r, a = e.shadow && t.shadow ? {
		x: i(e.shadow.x, t.shadow.x),
		y: i(e.shadow.y, t.shadow.y),
		blur: i(e.shadow.blur, t.shadow.blur),
		spread: i(e.shadow.spread, t.shadow.spread),
		color: [
			0,
			0,
			0,
			i(e.shadow.color[3], t.shadow.color[3])
		]
	} : r < .5 ? e.shadow : t.shadow;
	return {
		...r < .5 ? e : t,
		frost: i(e.frost, t.frost),
		bezel: i(e.bezel, t.bezel),
		pull: i(e.pull, t.pull),
		falloff: i(e.falloff, t.falloff),
		sharp: i(e.sharp, t.sharp),
		bleed: i(e.bleed, t.bleed),
		lighten: i(e.lighten, t.lighten),
		fill: i(e.fill, t.fill),
		spread: i(e.spread ?? 14, t.spread ?? 14),
		lift: i(e.lift, t.lift),
		gain: i(e.gain, t.gain),
		curve: i(e.curve, t.curve),
		saturation: i(e.saturation, t.saturation),
		shine: i(e.shine, t.shine),
		sheen: i(e.sheen, t.sheen),
		hairline: i(e.hairline, t.hairline),
		hairlineCap: i(e.hairlineCap, t.hairlineCap),
		dim: i(e.dim, t.dim),
		shadow: a
	};
}
function un(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = on(t);
	if (e.kind === "clear") {
		let n = sn(t), i = Math.max(e.frost, function(e) {
			return Math.round(e / 1.5) * 1.5;
		}(n.frost)), a = r * r * (3 - 2 * r);
		return dn({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	let a = Math.round(i * 12) / 64, o = a === 0 ? e : {
		...e,
		lift: e.lift * (1 - a) + (1 - r) * a,
		gain: e.gain * (1 - a),
		curve: e.curve * (1 - a),
		saturation: e.saturation * (1 - a)
	}, s = o.shadow;
	if (!s) return dn(o);
	let c = t.luma * (1 - i) * (1 - H(.1, .4, t.contrast)), l = (1 + ot * i) * (1 - st * H(.6, .95, c));
	return dn({
		...o,
		shadow: {
			...s,
			color: [
				0,
				0,
				0,
				Math.min(1, s.color[3] * l)
			]
		}
	});
}
function dn(e) {
	let t = (e, t) => Math.round(e / t) * t, n = e.shadow;
	return {
		...e,
		dim: t(e.dim, 1 / 128),
		shadow: n ? {
			...n,
			color: [
				0,
				0,
				0,
				t(n.color[3], 1 / 128)
			]
		} : null
	};
}
function H(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/scene/ios/boost.ts
function er(e = document.body) {
	let t = document.createElement("div");
	t.className = E, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
	let n = document.createElement("span");
	return n.className = N, {
		start() {
			n.isConnected || t.append(n);
		},
		rest() {
			n.remove();
		},
		remove() {
			t.remove();
		}
	};
}
// src/scene/telemetry.ts
var tr = {
	frame: "page.frame",
	measure: "page.measure",
	capture: "page.capture",
	captureItems: "page.capture.items",
	gap: "page.gap",
	inFlight: "page.inflight",
	inputSample: "input.sample",
	inputUnique: "input.unique",
	workerPresent: "worker.present",
	workerUnderlay: "worker.underlay",
	workerFrost: "worker.frost",
	workerGlass: "worker.glass",
	workerCopy: "worker.copy"
}, nr = "liquid-glass", rr = "worker.", U = /* @__PURE__ */ new Set();
function ir(e) {
	let t = e.reportEveryMs ?? 1e3, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = e.enabled, c, l = 0, u = () => s || i.size > 0, d = (e) => {
		let t = u();
		e();
		let n = u();
		if (n !== t) for (let e of a) e(n);
	}, f = (e, t, n) => {
		let r = o.get(e);
		r ? (r.count += t, r.ms += n) : o.set(e, {
			count: t,
			ms: n
		});
	}, p = () => {
		let e = performance.now(), t = {};
		for (let [e, n] of o) t[e] = n;
		o = /* @__PURE__ */ new Map();
		let r = {
			at: e,
			intervalMs: e - l,
			counters: t
		};
		l = e;
		for (let e of n) e(r);
	}, m = () => {
		let e = s && n.size > 0;
		e && c === void 0 ? (o = /* @__PURE__ */ new Map(), l = performance.now(), c = setInterval(p, t)) : !e && c !== void 0 && (clearInterval(c), c = void 0);
	};
	return {
		get enabled() {
			return s;
		},
		tick(e, t = 0) {
			s && f(e, 1, t);
		},
		time(e, t) {
			if (!s) return t();
			let n = performance.now();
			try {
				return t();
			} finally {
				f(e, 1, performance.now() - n);
			}
		},
		mark(e) {
			if (!U.has(e)) {
				U.add(e);
				try {
					performance.mark(e, { detail: { source: nr } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of i) t(e);
			if (s) for (let t in e) {
				let n = e[t];
				n && f(t.startsWith(rr) ? t : rr + t, n.count, n.ms);
			}
		},
		subscribeWorker(e) {
			return d(() => i.add(e)), () => d(() => i.delete(e));
		},
		get workerWanted() {
			return u();
		},
		watchWorkerWanted(e) {
			return a.add(e), () => a.delete(e);
		},
		subscribeFrames(e) {
			return r.add(e), () => {
				r.delete(e);
			};
		},
		get tracing() {
			return r.size > 0;
		},
		frame(e, t) {
			for (let n of r) n(e, t);
		},
		subscribe(e) {
			return n.add(e), m(), () => {
				n.delete(e), m();
			};
		},
		setEnabled(e) {
			e !== s && (d(() => s = e), o = /* @__PURE__ */ new Map(), m());
		}
	};
}
// src/scene/ios/drag-pad.ts
var ar = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function or(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function sr(e, t, n) {
	let r = document.createElement("div");
	r.className = S, r.setAttribute("aria-hidden", "true"), r.setAttribute("data-lg-ignore", "");
	let i = document.createElement("div");
	i.className = re, i.dir = "ltr";
	let a = document.createElement("div");
	a.style.width = `${ar.extent}px`, a.style.height = `${ar.extent}px`, i.append(a), r.append(i), e.append(r);
	let o = ar.extent / 2 - ar.extent / 2 % ar.period, s = new AbortController(), c = {
		passive: !0,
		signal: s.signal
	}, l = 1, u = 0, d = 0, f = null, p = !1, m = 0, h, g = 0, _ = {
		left: 0,
		top: 0
	}, v = null, y = !1, b = () => i.scrollLeft + u, x = () => i.scrollTop + d, C = () => f ? {
		x: f.x - (b() - f.left) / l,
		y: f.y - (x() - f.top) / l
	} : null, w = () => {
		l = Math.max(1, window.devicePixelRatio || 1), i.style.width = `${e.clientWidth * l}px`, i.style.height = `${e.clientHeight * l}px`, i.style.transform = `scale(${1 / l})`;
	}, T = (e = !1) => {
		if (!e && (m > 0 || f || p)) return;
		let t = (e) => {
			let t = e - o;
			return t - t % ar.period;
		}, n = t(i.scrollLeft), r = t(i.scrollTop);
		if (n === 0 && r === 0) return;
		let a = {
			left: i.scrollLeft,
			top: i.scrollTop
		};
		i.scrollLeft = a.left - n, i.scrollTop = a.top - r, u += a.left - i.scrollLeft, d += a.top - i.scrollTop;
	}, E = () => {
		window.clearTimeout(g), g = window.setTimeout(() => {
			p && (p = !1, v?.(), v = null, f = null, t.rest?.()), T();
		}, ar.idleMs);
	}, D = () => {
		let e = C();
		if (n.telemetry.tick(tr.inputSample), !e) return;
		let r = {
			left: b(),
			top: x()
		};
		(r.left !== _.left || r.top !== _.top) && (_ = r, n.telemetry.tick(tr.inputUnique), p ? t.coast?.(e) : t.move(e));
	}, O = (e) => {
		window.clearTimeout(g), p = !1, f || T(!0), f = {
			x: e.x,
			y: e.y,
			left: b(),
			top: x()
		}, _ = {
			left: f.left,
			top: f.top
		}, v ??= n.addSampler(D), n.wake();
	}, k = (e, n) => {
		y && (y = !1, e && D(), t.up(e, e && n ? A(n) : void 0), e && t.coast ? (p = !0, E()) : (f = null, v?.(), v = null, or(i, ar.haltFrames), E()));
	}, A = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	i.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || y) return;
		let n = A(e);
		t.down(n) && (y = !0, O(n));
	}, { signal: s.signal });
	let j = (e) => {
		m = e.targetTouches.length;
		let t = Array.from(e.changedTouches ?? []).find((e) => e.identifier === h);
		(t || m === 0) && (h = void 0, k(e.type === "touchend", t), E());
	};
	i.addEventListener("touchstart", (e) => {
		m || (h = e.targetTouches[0]?.identifier), m = e.targetTouches.length, n.wake();
	}, c), i.addEventListener("touchend", j, c), i.addEventListener("touchcancel", j, c), i.addEventListener("scroll", () => {
		E(), n.wake();
	}, c), i.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: s.signal });
	let M = typeof ResizeObserver < "u" ? new ResizeObserver(w) : null;
	M?.observe(e);
	let ee = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, N = () => {
		ee?.removeEventListener?.("change", N), ee = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, ee?.addEventListener?.("change", N), w();
	};
	return ee?.addEventListener?.("change", N), w(), T(!0), {
		element: r,
		get active() {
			return y;
		},
		destroy() {
			s.abort(), M?.disconnect(), ee?.removeEventListener?.("change", N), window.clearTimeout(g), v?.(), r.remove();
		}
	};
}
// src/scene/tripwire.ts
var cr = 4, lr = [.05, .95];
function ur(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = ie, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (lr[0] ?? 0) || e.intersectionRatio >= (lr[1] ?? 1)) && (n = !1, e());
	}, { threshold: lr });
	return r.observe(t), {
		arm() {
			let e = cr / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
// src/scene/pacer.ts
var W = {
	displayHz: 120,
	samplesPerFrame: 2,
	afterVsyncMs: -1,
	showAfterMs: 3,
	slackMs: 1.5,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, dr = 1e3 / W.displayHz - 1e3 / W.displayHz / W.samplesPerFrame / 2, G = 1e3 / W.displayHz, ei = G / W.samplesPerFrame;
function ti() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * G + W.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % G) / G;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + W.slackMs) / G) * G;
		},
		sampleAfter(e) {
			let t = n();
			return t + Math.ceil((e - t) / ei) * ei;
		},
		sampleBefore(e) {
			let t = n();
			return t + Math.floor((e - t) / ei) * ei;
		}
	};
}
function ni(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = -1e400, d = !1, f = 0, p = -1e400, m = performance.now(), h = -1e400, g = !1, _ = !1, v = {
		active: !1,
		pinned: !1,
		frame: 0,
		hold: 0
	}, y = ti(), b = (e) => {
		v.active && !a && (y.see(e), v.frame = requestAnimationFrame(b));
	}, x = () => {
		window.clearTimeout(v.hold), cancelAnimationFrame(v.frame), n?.rest(), v.active = !1;
	}, S = () => {
		t && !a && (window.clearTimeout(v.hold), v.active || (v.active = !0, n?.start(), v.frame = requestAnimationFrame(b)));
	}, C = () => {
		v.active && !v.pinned && (window.clearTimeout(v.hold), v.hold = window.setTimeout(x, W.holdMs));
	}, w = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), D?.arm(), C();
	}, T = (n, i = !1) => {
		if (s = 0, a || !o) return;
		let c = n ?? (t ? y.frameAt(performance.now()) : performance.now());
		if (e.sample(c), !i) {
			if (g && c - p < dr && c - m < dr) {
				E();
				return;
			}
			if (!g && !_ && c - h < dr && c - f <= W.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, W.stepCapFrames / W.displayHz);
		if (l && (i || c - p >= dr) && e.inFlight() < W.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(tr.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(tr.gap, c - t)), f = c;
		} else l && c - m >= dr ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > W.parkAfterMs ? w() : E();
	}, E = () => {
		a || (i ? d || (d = !0, i.port2.postMessage(0)) : s = requestAnimationFrame(T));
	};
	i && (i.port1.addEventListener("message", () => {
		if (d = !1, a || !o) return;
		let e = performance.now(), t = y.sampleAfter(u + ei / 2);
		l(), t <= e ? (u = y.sampleBefore(e), T()) : (u = t, c = window.setTimeout(() => {
			c = 0, T();
		}, Math.max(0, u - e)));
	}), i.port1.start());
	let D = ur(() => k.wake()), O = () => {
		document.visibilityState === "visible" ? k.wake() : o && (s && cancelAnimationFrame(s), s = 0, l(), o = !1, x());
	};
	document.addEventListener("visibilitychange", O);
	let k = {
		get running() {
			return o;
		},
		drawNow() {
			a || document.visibilityState === "hidden" || (s && cancelAnimationFrame(s), s = 0, l(), f = performance.now(), u = f, _ = !0, S(), o = !0, T(void 0, !0));
		},
		wake() {
			a || document.visibilityState === "hidden" || (f = performance.now(), _ = !0, S(), o || (m = performance.now(), u = -1e400, g = !1, o = !0, E()));
		},
		pin(e) {
			v.pinned = e, e ? S() : o || C();
		},
		destroy() {
			a = !0, o = !1, s && cancelAnimationFrame(s), s = 0, l(), x(), i?.port1.close(), i?.port2.close(), D?.destroy(), document.removeEventListener("visibilitychange", O);
		}
	};
	return k;
}
// src/scene/surface.ts
function K(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function ri(e, t, n) {
	return u([
		K(e.borderTopLeftRadius, t, n),
		K(e.borderTopRightRadius, t, n),
		K(e.borderBottomRightRadius, t, n),
		K(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
var ii = /* @__PURE__ */ new WeakMap();
function ai(e) {
	let t = ii.get(e);
	return t || (t = getComputedStyle(e), ii.set(e, t)), t;
}
var q = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function oi(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * q(n ?? ai(e));
		return t.set(e, r), r;
	}
	let o = [], s = 1;
	for (let n = e; n; n = n.parentElement) {
		let e = t.get(n);
		if (e !== void 0) {
			s = e;
			break;
		}
		o.push(n);
	}
	for (let e = o.length - 1; e >= 0; --e) {
		let r = o[e];
		s *= q(e === 0 && n ? n : ai(r)), t.set(r, s);
	}
	return s;
}
function si(e, t, n, r, i, o) {
	let s = (t.width > 0 ? e.width / t.width : 1) || 1, c = (t.height > 0 ? e.height / t.height : 1) || 1, [l, u, d, f] = n, p = -f, m = -l, h = t.width + u, g = t.height + d, _ = i >= .5 ? i + .5 : 0, v = _ > 0 ? 2.5 * _ + Math.max(4, _) + 2 : 0;
	for (let e of r) {
		let t = e.rect, n = a(e) + v;
		p = Math.min(p, t.x - n), m = Math.min(m, t.y - n), h = Math.max(h, t.x + t.width + n), g = Math.max(g, t.y + t.height + n);
	}
	return e.x + p * s - 1 < o.width && e.x + h * s + 1 > 0 && e.y + m * c - 1 < o.height && e.y + g * c + 1 > 0;
}
function ci(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var J = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function li(e) {
	for (let t of J) e.style[t] = "";
}
function ui(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function di(e, t, n, r) {
	let i = (t, n) => Math.abs(e.width - t) <= 1 && Math.abs(e.height - n) <= 1, a = t.findLastIndex(({ pixels: e }) => i(e.width, e.height)), { width: o, height: s } = e.style;
	return a >= 0 || i(parseFloat(o) * r, parseFloat(s) * r) ? a : t.findLastIndex(({ frame: e }) => e <= n);
}
function ea(e, t, n) {
	let r = [], i = e.translate;
	if (i && i !== "none") {
		let [e = "0px", n = "0px", a = "0px"] = i.split(/\s+/), o = (e, t) => e.endsWith("%") ? `${parseFloat(e) / 100 * t}px` : e;
		r.push(`translate3d(${o(e, t.width)}, ${o(n, t.height)}, ${a})`);
	}
	let a = e.rotate;
	if (a && a !== "none") {
		let e = a.split(/\s+/), t = {
			x: "1, 0, 0",
			y: "0, 1, 0",
			z: "0, 0, 1"
		}[e[0] ?? ""];
		e.length === 1 ? r.push(`rotate(${e[0]})`) : t ? r.push(`rotate3d(${t}, ${e[1]})`) : r.push(`rotate3d(${e.join(", ")})`);
	}
	let o = e.scale;
	o && o !== "none" && r.push(`scale3d(${[
		...o.split(/\s+/),
		"1",
		"1"
	].slice(0, 3).join(", ")})`), e.transform && e.transform !== "none" && r.push(e.transform);
	let [s = "0px", c = "0px", l = "0px"] = e.transformOrigin.split(/\s+/), [u, , , d] = n;
	return {
		position: e.position === "fixed" ? "fixed" : "absolute",
		zIndex: e.zIndex,
		transform: r.join(" "),
		transformOrigin: `${parseFloat(s) + d}px ${parseFloat(c) + u}px ${l}`,
		opacity: e.opacity,
		visibility: e.visibility
	};
}
// src/scene/light.ts
var ta = /* @__PURE__ */ new WeakMap();
function na(e, t) {
	let n = ta.get(e);
	if (!n) {
		let t = {}, r = /* @__PURE__ */ new Set(), i = () => r.forEach((e) => e()), a = (e) => {
			(e.pointerType !== "touch" || e.type !== "pointermove" || e.buttons) && (t.pointer = {
				x: e.clientX,
				y: e.clientY
			}, i());
		}, o = () => {
			t.pointer = void 0, i();
		}, s = (e) => {
			e.pointerType === "touch" && o();
		}, c = (e) => {
			e.relatedTarget || o();
		}, l, u = (e) => {
			e.beta !== null && e.gamma !== null && (l ??= {
				beta: e.beta,
				gamma: e.gamma
			}, l.beta += (e.beta - l.beta) * .02, l.gamma += (e.gamma - l.gamma) * .02, t.tilt = {
				x: e.gamma - l.gamma,
				y: e.beta - l.beta
			}, i());
		}, d = {
			capture: !0,
			passive: !0
		};
		e.addEventListener("pointermove", a, d), e.addEventListener("pointerdown", a, d), e.addEventListener("pointerup", s, d), e.addEventListener("pointercancel", s, d), e.document.addEventListener("mouseout", c, d), e.addEventListener("blur", o);
		let f = typeof e.DeviceOrientationEvent?.requestPermission != "function" && "DeviceOrientationEvent" in e;
		f && e.addEventListener("deviceorientation", u, { passive: !0 }), n = {
			light: t,
			wakes: r,
			dispose() {
				e.removeEventListener("pointermove", a, d), e.removeEventListener("pointerdown", a, d), e.removeEventListener("pointerup", s, d), e.removeEventListener("pointercancel", s, d), e.document.removeEventListener("mouseout", c, d), e.removeEventListener("blur", o), f && e.removeEventListener("deviceorientation", u);
			}
		}, ta.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), ta.delete(e));
		}
	};
}
var ra = -3 * Math.PI / 4;
function ia(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return ra;
}
function aa(e, t, n, r = .09) {
	let i = (t - e) % Math.PI;
	return i > Math.PI / 2 && (i -= Math.PI), i < -Math.PI / 2 && (i += Math.PI), Math.abs(i) < .002 ? {
		angle: e + i,
		moving: !1
	} : {
		angle: e + i * (1 - Math.exp(-Math.max(0, n) / r)),
		moving: !0
	};
}
// src/scene/scene.ts
var oa = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), sa = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], ca = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, la = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, ua = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, da = {}, eo = 300, to = 7, no = 24, ro = 120, io = (e) => !e || e[3] === 0, ao = /var\(|currentcolor|light-dark\(|color-mix\(/i, oo = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]", so = 3, co = (e, t) => t && !e.matches(oo), lo = { matches: !1 }, uo = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? lo : lo, es = (e, t, n) => e ? rt(o(e, t, n ?? void 0)) : null, ts = null;
function ns(e, t) {
	ts = {
		createRenderClient: e,
		createCapture: t
	};
}
function rs(a = {}) {
	let s = a.root ?? document.body, l = s.ownerDocument;
	O(l);
	let u = T(), d = ir({ enabled: a.telemetry ?? !1 });
	d.mark("liquid-glass:scene");
	let p = uo("(prefers-color-scheme: dark)"), m = uo("(prefers-reduced-motion: reduce)"), g = uo("(pointer: fine)"), v = a.toneFlips ?? "auto", y = uo("(pointer: coarse)"), x = a.appearance ?? "auto", S = a.material ?? "regular", C = a.tintAmount, E = a.backdrop, k = a.adaptive ?? !0, A = a.specular ?? !1, j = (e) => e.options.specular ?? A, M = () => x === "auto" ? p.matches ? "dark" : "light" : x, N = (e) => e.options.appearance ?? M(), re = (e) => e.options.adaptive ?? k, ie = (e) => (v === "auto" ? !g.matches : v) && (e.options.material ?? S) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && function(e, t, n) {
		return !n && Math.min(e, t) <= dt;
	}(e.size.width, e.size.height, !!e.options.floating), oe = 0, P = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === oe)) return n;
		let r = ao.test(t), i = o(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = rt(i), n.frame = oe, n;
	}, se = (e) => ({
		kind: e.options.material ?? S,
		appearance: N(e),
		flips: ie(e),
		tintTone: P(e).tone
	}), ce = null, ue = (e = !1) => {
		if (R || L || !J || !ta) return;
		let t = nt();
		ce && t.every((e, t) => e === ce?.[t]) && !e || (ce = t, J.destroy(), J = ta(s, cs, { backdrop: t }));
	}, de = [], et = null, nt = () => {
		let e = null;
		if (E && et?.option === E ? e = et.color : E && (e = o(E, s), ao.test(E) || (et = {
			option: E,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = s; e; e = e.parentElement, t += 1) {
			let r = de[t];
			r?.node !== e && (de.length = t, r = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, de.push(r));
			let i = r.style.backgroundColor;
			i !== r.text && (r.text = i, r.color = n(i));
			let a = r.color;
			if (a && !io(a)) return a;
		}
		return M() === "dark" ? [
			0,
			0,
			0,
			1
		] : [
			1,
			1,
			1,
			1
		];
	}, F = /* @__PURE__ */ new Map(), it = /* @__PURE__ */ new Map(), at = [], ot = [], st = (e) => {
		let t = at;
		t.length = 0;
		for (let n of F.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && re(n) && !e(n) && (n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (it.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = it, r = ot, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= no && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= no, a = (e, t) => (e.options.material ?? S) === (t.options.material ?? S) && N(e) === N(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > no) break;
				if (!a(o, e) || !i(o.screen, e.screen)) continue;
				let c = n.get(o), l = n.get(e);
				if (c && l) {
					if (c === l) continue;
					for (let e of l) c.push(e), n.set(e, c);
					l.length = 0;
				} else if (c) c.push(e), n.set(e, c);
				else if (l) l.push(o), n.set(o, l);
				else {
					let t = [o, e];
					r.push(t), n.set(o, t), n.set(e, t);
				}
			}
		}
		let o = (e) => e.screen.width * e.screen.height;
		for (let e of r) e.sort((e, t) => o(t) - o(e) || e.id - t.id);
		r.length = 0, t.length = 0;
	}, ct = /* @__PURE__ */ new Map(), lt = /* @__PURE__ */ new Set(), ut = 1, I = 0, L = !1, R = null, z = !0, B = !0, V = !0, on = !0, sn = !0, dn = "", H = !1, nr = !1, rr = !1, U = 0, ar = window.innerWidth, or = window.innerHeight, cr = !1, lr = -1e400, ur = -1e400, dr = /* @__PURE__ */ new Float32Array(), G = !1, ei = [], ti = 0, K = 0, ii = -1e400, ai = () => {
		ti = 0, !L && !R && d.mark("liquid-glass:drawn");
		let e = ei.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, q = null, J = null, ta = null, lo = /* @__PURE__ */ new Set(), rs = null, ss = null, Y = /* @__PURE__ */ new Map(), cs = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? F.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => F.keys(),
		surfaceRect(e) {
			if (!rr) return null;
			let t = e instanceof HTMLElement ? F.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : ua : null;
		},
		scriptedAnimations: () => s.getRootNode() === l ? Z.scriptedAnimations() : null,
		onScrolled() {
			lr = performance.now(), B = !0, $.requestFrame();
		},
		send(e, t) {
			if (q) q.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => H || nr || Z.active,
		telemetry: d
	}, ls = (e, t) => {
		if (!(L || R)) {
			d.mark("liquid-glass:engine"), ta = t, q = e({
				desynchronized: ne(),
				telemetry: d,
				onError: (e) => queueMicrotask(() => id(e)),
				onLost: () => {
					ic(), ti = 0;
					for (let e of F.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", co(e.element, e.options.body));
				},
				onReady: () => {
					L || R || (z = !0, Q.drawNow());
				}
			}), rs = q.onPresented(lc), ss = q.onBackdrop((e) => {
				d.mark("liquid-glass:first-reading"), oe += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = Y.get(t.id);
					e && (e.adapt = nn(e.adapt, se(e), tn(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = it.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : an(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = rn(e.adapt, se(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of F.values()) q.attach(e.id, e.canvas);
			ce = nt(), J = ta(s, cs, { backdrop: ce });
			for (let e of lo) e.stop = J.addSource(e.element);
			z = !0, B = !0, V = !0, sn = !0, dn = "", q.inFlight() < 2 && Q.drawNow();
		}
	}, X = !1, us = () => {
		X || L || R || (X = !0, queueMicrotask(() => {
			X = !1, !L && !R && z && q && J && q.inFlight() < 2 && Q.drawNow();
		}));
	}, ds = u ? er(l.body) : null, ec = u && l.defaultView ? h(l.defaultView, (e) => {
		L || R || e.closest("[data-lg-ignore]") || (B = !0, $.invalidate(e));
	}) : f, tc = NaN, nc = u ? l.createElement("div") : null;
	nc && (nc.className = ee, nc.setAttribute("aria-hidden", "true"), nc.setAttribute("data-lg-ignore", ""), l.body.append(nc));
	let Z = e(l, () => {
		B = !0, $.requestFrame();
	}), Q = ni({
		gesture: u,
		boost: ds,
		telemetry: d,
		sample() {
			for (let e of lt) e();
		},
		wants(e) {
			if (R) return {
				draw: z || H,
				awake: cr
			};
			let t = Z.peek();
			(z || H || t) && (B || nr || t) ? G = !0 : u || cr || e - ur >= 80 ? (ur = e, G = !1, J?.scrolledFrom(dr) && (z = !0, B = !0, lr = e)) : G = !0;
			let n = z || H || t || Z.check(!0);
			return {
				draw: n,
				awake: n || cr || e - lr < ro
			};
		},
		inFlight: () => q?.inFlight() ?? 0,
		draw: (e, t) => nd(e, t),
		step(e, t) {
			uu(e, t), z = !0;
		},
		park() {
			H = !1, nr = !1;
		}
	}), rc = 0, ic = () => {
		rc &&= (cancelAnimationFrame(rc), 0);
	}, ac = () => {
		if (rc = 0, L || R) return;
		let e = !1, t = y.matches ? 40 : 12;
		for (let n of F.values()) {
			n.enterFrom > 0 && K >= n.enterFrom ? (n.enterPolls += 1, !cc(n) && n.enterPolls < 12 && (e = !0)) : sc(n) && (n.labelsPolls += 1, cc(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : di(i, a, K, window.devicePixelRatio || 1);
			o >= 0 && (la(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? rc = requestAnimationFrame(ac) : ti !== 0 && K >= ti && ai();
	}, oc = () => {
		if (!q || !J || H || Z.active || !J.settled()) return !1;
		for (let e of F.values()) if (e.pendingGeometry || u && _.has(e.element)) return !1;
		for (let e of F.values()) if (e.visible && !e.culled && re(e) && e.adapt.shown === null) return !1;
		return !0;
	}, sc = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && K >= e.labelsFrom && e.labelsPolls < to && y.matches;
	function cc(e) {
		if (e.enterFrom > 0 && K >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && J?.invalidate(e.element);
		}
		return !sc(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && K >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function lc(e) {
		d.mark("liquid-glass:first-present"), K = e;
		for (let e of F.values()) !cc(e) && (e.enterPolls < 12 || sc(e)) && !rc && (rc = requestAnimationFrame(ac));
		ti !== 0 && e >= ti && !rc && ai();
	}
	let uc = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), dc = new MutationObserver((e) => {
		let n = !1, r = !1, a = /* @__PURE__ */ new Set();
		for (let i of e) {
			if (uc(i.target) || w(i)) continue;
			if (i.attributeName === "data-lg-press" && i.target instanceof HTMLElement) {
				let e = F.get(i.target);
				e && (V = !0, e.styleDirty = !0, n = !0);
				continue;
			}
			if (i.type === "attributes" && (i.attributeName?.startsWith("data-lg-") ?? !1) || u && i.attributeName === "style" && i.target instanceof HTMLElement && (i.target.hasAttribute("data-lg-slider-fill") || i.target.hasAttribute("data-lg-slider-track")) && t(i.oldValue, i.target.getAttribute("style"))) continue;
			n = !0;
			let e = i.target;
			if (i.type === "childList") U += 1, V = !0, r = !0;
			else if (e instanceof HTMLElement) {
				if (i.attributeName === "style" && t(i.oldValue, e.getAttribute("style"))) continue;
				U += 1;
				let n = F.get(e);
				n ? (n.cssRadii = null, n.styleDirty = !0) : i.attributeName === "style" || (i.attributeName?.startsWith("aria-value") ?? !1) ? r || a.add(e) : !r && e.querySelector("[data-lg-surface]") && (V = !0, r = !0);
			} else U += 1;
		}
		if (n) {
			if (Z.hint(), r) for (let e of F.values()) e.styleDirty = !0;
			else for (let e of a) {
				let t = !1;
				for (let n of F.values()) e.contains(n.element) && (t = n.styleDirty = !0);
				t && !V && (V = i(e, F.keys()));
			}
			B = !0, $.requestFrame();
		}
	});
	dc.observe(s, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let el = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		U += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? F.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, eu(e, (e) => e()));
		}
		B = !0, $.requestFrame();
	}) : null;
	el?.observe(s);
	let tl = s.getBoundingClientRect().width, nl = new MutationObserver(() => {
		let { width: e } = s.getBoundingClientRect();
		e !== tl && J?.invalidate(), tl = e, U += 1, B = !0, $.requestFrame();
	});
	for (let e = s.parentElement; e; e = e.parentElement) nl.observe(e, { attributes: !0 });
	let rl = new AbortController(), il = {
		passive: !0,
		capture: !0,
		signal: rl.signal
	}, al = (e) => {
		D(e) || (U += 1, lr = performance.now(), B = !0, $.requestFrame());
	};
	window.addEventListener("scroll", al, il);
	let ol = () => {
		U += 1;
	};
	for (let e of [
		"contentvisibilityautostatechange",
		"change",
		"focusin",
		"focusout",
		"hashchange",
		"toggle",
		"transitionend",
		"transitioncancel",
		"animationend",
		"animationcancel"
	]) window.addEventListener(e, ol, il);
	window.addEventListener("resize", al, il), window.visualViewport?.addEventListener("resize", al, il), window.visualViewport?.addEventListener("scroll", al, il), window.addEventListener("touchstart", () => {
		cr = !0, Q.pin(!0), Q.wake();
	}, il);
	let sl = (e) => {
		e.touches.length > 0 || (cr = !1, Q.pin(!1), Q.wake());
	};
	window.addEventListener("touchend", sl, il), window.addEventListener("touchcancel", sl, il);
	let cl = () => {
		if (x === "auto") {
			for (let e of F.values()) e.element.setAttribute("data-lg-appearance", N(e));
			on = !0, $.requestFrame();
		}
	};
	p.addEventListener?.("change", cl);
	let ll = () => {
		v === "auto" && (on = !0, $.requestFrame());
	};
	g.addEventListener?.("change", ll);
	let ul = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= ri(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : te(e.options.radius, n);
	}, dl = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== U;
		if (o && (e.visibilityChecked = U), !function(e, t) {
			return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
				visibilityProperty: !0,
				contentVisibilityAuto: !0
			}));
		}(o ? n : da, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let l = r !== e.size.width || i !== e.size.height;
		if (l) {
			if (e.options.steady && e.placed) {
				let [t, n, a, o] = e.room ?? e.placedBleed;
				e.room = [
					t,
					n + e.size.width - r,
					a + e.size.height - i,
					o
				];
			}
			e.size = {
				width: r,
				height: i
			}, e.cssRadii = null, e.styleDirty = !0;
		}
		let d = e.border;
		(d.left !== n.clientLeft || d.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		});
		let f = u ? _.get(n) : void 0, p = e.surfaceParent?.element, m = u && p ? _.get(p) : void 0;
		e.screen = f ?? (m && p ? c(n.getBoundingClientRect(), p.getBoundingClientRect(), m) : b(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = (a.overflowX !== "visible" || a.overflowY !== "visible") && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !y.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (y.matches || e.options.steady) && (l && eu(e, (e) => ru.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let h = e.screen, g = eo + e.reach;
		if (e.opacity = h.x + h.width < -g || h.y + h.height < -g || h.x > ar + g || h.y > or + g ? NaN : f ? 1 : oi(n, t, a), l || !s || e.options.radius === null) {
			let t = ul(e, a);
			(l || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, eu = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!y.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
		let a = r.offsetLeft - i.left, o = r.offsetTop - i.top;
		if (a || o) {
			if (e.offset = {
				left: i.left + a,
				top: i.top + o
			}, e.options.steady) {
				let [t, n, r, i] = e.room ?? e.placedBleed;
				e.room = [
					t + o,
					n - a,
					r - o,
					i + a
				];
			}
			e.placed = {
				...e.placed,
				left: NaN
			}, t(() => {
				for (let t of e.pendingGeometry?.boxes ?? []) t.left -= a, t.top -= o;
				n.style.left = `${parseFloat(n.style.left) - a}px`, n.style.top = `${parseFloat(n.style.top) - o}px`;
			});
		}
	}, tu = (e) => {
		let t = e.options.material ?? S, n = N(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = P(e).rgba, { floating: o, solid: s, overhang: c, lensHeight: l, shadowLift: u } = e.options, d = !!o && e.element.hasAttribute("inert") && e.element.matches(oo), f = re(e), { mix: p, shown: m, tone: h, labels: g } = e.adapt, _ = f ? m : null, v = f && ie(e.adaptParent ?? e), y = e.materialInputs, b = y.kind === t && y.tintAmount === C && y.look === n && y.width === r && y.height === i && sa(y.tint, a) && y.floating === o && y.solid === s && y.exiting === d && y.flipping === v && y.mix === p && (y.levels === _ || y.levels !== null && _ !== null && y.levels.luma === _.luma && y.levels.contrast === _.contrast && y.levels.bright === _.bright && y.levels.detail === _.detail) && y.tone === h && y.adapts === f && y.labels === g && y.shadowLift === u;
		if (e.material && b) return e.material;
		y.kind = t, y.tintAmount = C, y.look = n, y.width = r, y.height = i, y.tint = a, y.floating = o, y.solid = s, y.exiting = d, y.flipping = v, y.mix = p, y.levels = _, y.tone = h, y.adapts = f, y.labels = g, y.shadowLift = u;
		let x = _ ? `${_.luma.toFixed(3)},${_.contrast.toFixed(3)},${_.bright.toFixed(3)},${_.detail.toFixed(3)}` : "", w = `${t}|${String(C)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${s}|${d}|${v ? p.toFixed(3) : ""}|${x}|${h}|${f ? g.toFixed(3) : ""}|${u.toFixed(3)}`;
		if (!e.material || w !== e.materialKey) {
			let m = (e) => le({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				solid: s,
				tintAmount: C,
				shadowLift: u
			}), y = v ? ln(m("light"), m("dark"), p) : m(n), b = un(y, _, h, f ? g : void 0);
			e.material = d ? {
				...b,
				shadow: null
			} : b, e.materialKey = w, e.options.shadowLift > 0 && (e.lifted = !0);
			let x = e.lifted ? le({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: C
			}) : y, S = f ? un(x, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, h) : x;
			e.reach = e.options.bleed ?? tt(S, l) + Math.ceil(c);
		}
		return e.material;
	}, nu = (e) => {
		if (e.shapes) return e.shapes;
		let t = [];
		for (let n of e.layers.values()) t.push(...n);
		let n = t.some((e) => e.role === "body"), r = e.options.smoothing;
		return e.shapes = [...e.options.body && !n ? [{
			role: "body",
			rect: {
				x: 0,
				y: 0,
				width: e.size.width,
				height: e.size.height
			},
			radii: e.radii,
			smoothing: r,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		}] : [], ...t.map((e) => e.smoothing === void 0 ? {
			...e,
			smoothing: r
		} : e)], e.shapes;
	}, ru = [], iu = 0, au = 0, ou = null, su = !1, cu = 1 / 60, lu = () => {
		let e = !1;
		for (let t of F.values()) if (j(t)) {
			e = !0;
			break;
		}
		e && !ou ? ou = na(window, () => $.requestFrame()) : !e && ou && (ou.release(), ou = null);
	}, uu = (e, t) => {
		let n = !1, r = !1;
		tc = e;
		for (let i of [!0, !1]) for (let [a, o] of ct) if (o === i) try {
			a(e, t) && (n = !0, o && (nr = r = !0));
		} catch (e) {
			console.error(e);
		}
		return tc = NaN, H = n, nr = r, {
			moving: n,
			layoutMoving: r
		};
	}, du = /* @__PURE__ */ new Map(), ed = /* @__PURE__ */ new Set(), td = [
		0,
		0,
		0,
		0
	], nd = (e, t) => {
		cu = t, oe += 1, su = !1;
		let n = !1;
		for (let e of F.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			du.clear();
			for (let e of F.values()) e.measured || dl(e, du);
			du.clear();
		}
		let i = nr, a = uu(e, t);
		if (z = !1, R || L || !q || !J) return !1;
		if (V) {
			V = !1, on = !0;
			let e = r([...F.keys()].filter((e) => e.isConnected));
			for (let t of F.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? F.get(n) : void 0) ?? null;
			}
		}
		if (sn) {
			sn = !1;
			let e = as(F.values()), t = e.join();
			t !== dn && (dn = t, q.prepare(e));
		}
		let o = Z.peek() || !(B || i || a.layoutMoving) && Z.active;
		o && (U += 1);
		let s = B || i || a.layoutMoving || o;
		B = !1;
		let c = du;
		c.clear();
		let f = !1;
		d.time(tr.measure, () => {
			for (let e of F.values()) (s || !e.measured) && (dl(e, c), f = !0);
		});
		let p = (e) => {
			let t = e.surfaceParent;
			return t?.visible && re(t) ? t : null;
		};
		(f || on) && (on = !1, st(p));
		let h = ed;
		h.clear();
		let g = (e) => {
			if (h.has(e)) return;
			h.add(e);
			let n = it.get(e)?.[0];
			e.adaptParent = p(e) ?? (n && n !== e ? n : null), e.adaptParent && g(e.adaptParent);
			let r = se(e), i = r.tintTone ?? r.appearance;
			if (!re(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...en(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = cn(e.adapt, r, t, m.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (H = !0);
			}
			let a = re(e) ? e.adapt.tone : i, o = re(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, ru.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), J?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, ru.push(() => {
				e.element.setAttribute("data-lg-tone", a), J?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of F.values()) e.visible && g(e);
		ue(), rr = !0;
		try {
			J.flush();
		} catch (e) {
			return ru.length = 0, id(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			rr = !1;
		}
		d.mark("liquid-glass:first-capture");
		let _ = J.scrollDeltas();
		ur = e, G && !os(_, dr) && (lr = e, s || (B = !0, $.requestFrame())), G = !1, dr = _;
		let v = [], y = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== ar) for (let e of F.values()) e.room = null;
		ar = b.width, or = b.height;
		let x = l.documentElement, S = x.scrollWidth - x.clientWidth <= iu + 1, C = x.scrollHeight - x.clientHeight <= au + 1, w = 0, T = 0;
		for (let e of F.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (ru.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = e.surfaceParent, r = u && !!n && n.element.hasAttribute("data-lg-revealing");
			if (r && e.enterFrom === 0) {
				let e = I + 1 - Math.max(ii, n.enterFrom);
				if (n.enterFrom === 0 || e < so) continue;
				ii = I + 1;
			}
			if (r && e.placed && !e.pendingGeometry && e.sentShapes === e.shapes && !e.culled && (e.enterFrom === -1 || e.enterFrom > 0 && e.enterPolls < 2)) {
				y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			let i = tu(e);
			if (j(e)) {
				let t = e.screen, n = aa(e.lightAngle, ia(ou?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), cu);
				e.lightAngle = n.angle, n.moving && (su = !0);
				let r = Math.round(n.angle * 1e3) / 1e3, a = e.specular;
				a && a.base === i && a.material.lightAngle === r || (a = e.specular = {
					base: i,
					material: {
						...i,
						lightAngle: r
					}
				}), i = a.material;
			}
			let a = e.reach, o = e.size.width > 0 ? e.screen.width / e.size.width : 1, s = e.size.height > 0 ? e.screen.height / e.size.height : 1, l = a, d = a;
			if (e.style?.position !== "fixed") {
				let t = (x.clientWidth - (e.screen.x + e.screen.width)) / (o || 1);
				S && (l = Math.min(a, Math.max(0, Math.floor(t)))), w = Math.max(w, (a - Math.max(0, t)) * o);
				let n = (x.clientHeight - (e.screen.y + e.screen.height)) / (s || 1);
				C && (d = Math.min(a, Math.max(0, Math.floor(n)))), T = Math.max(T, (a - Math.max(0, n)) * s);
			}
			let f = [
				a,
				l,
				d,
				a
			];
			e.room && (e.room.every((e, t) => e >= f[t] - 1) ? f = e.room : e.room = null);
			let p = e.bleed;
			f.some((e, t) => e !== p[t]) && (e.bleed = f);
			let m = e.placedBleed;
			if (td[0] = Math.max(e.bleed[0], m[0]), td[1] = Math.max(e.bleed[1], m[1]), td[2] = Math.max(e.bleed[2], m[2]), td[3] = Math.max(e.bleed[3], m[3]), e.culled = e.pendingGeometry === null && !si(e.screen, e.size, td, nu(e), i.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (ru.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = I + 1);
			let h = e.options.labelsInGlass && (!e.options.steady || e.labelsFrom > 0 || J.settled(e.id));
			h !== e.labelsShown && !e.labelsFrom && (e.labelsFrom = I + 1, e.labelsPolls = 0), Number.isNaN(e.opacity) && (e.opacity = oi(e.element, c)), e.placedBleed = e.bleed;
			let g = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: h
			}, _ = nu(e);
			_ !== e.sentShapes && (g.shapes = e.sentShapes = _), i !== e.sentMaterial && (g.material = e.sentMaterial = i), v.push(g);
			let { canvas: E, element: D, host: O } = e, k = ui(e.size, e.border, e.bleed, O, e.offset), A = e.style ? ea(e.style, e.size, e.bleed) : null, M = e.placed, ee = M === null || M.left !== k.left || M.top !== k.top || M.width !== k.width || M.height !== k.height, N = O === "child" ? E.parentNode !== D || D.firstChild !== E : E.nextSibling !== D;
			if (ee || M.host !== O || !ca(M.mirrored, A) || N) {
				let t = M !== null && !N && E.style.display !== "none";
				e.placed = {
					host: O,
					...k,
					mirrored: A
				}, ru.push(() => {
					if (N && (ci(E, D, O), O === "child" && li(E)), A && Object.assign(E.style, A), E.style.display = "", t && ee) {
						let t = window.devicePixelRatio || 1, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...k,
							frame: I,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(k.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(k.height * t)))
							}
						}), rc ||= requestAnimationFrame(ac);
					} else e.pendingGeometry = null, la(E, k);
				});
			}
		}
		iu = w, au = T, I += 1, q.frame({
			sequence: I,
			time: e,
			...u && { due: performance.timeOrigin + e + W.showAfterMs },
			viewport: b,
			scroll: _,
			surfaces: v,
			offscreen: y
		});
		for (let e of ru.splice(0)) e();
		return c.clear(), h.clear(), su && (H = !0), ei.length && oc() && (ti = I), !0;
	}, rd = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function id(e) {
		if (!(R || L)) {
			R = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), ic(), J?.destroy(), J = null, rs?.(), ss?.(), q?.dispose(), q = null;
			for (let e of F.values()) rd(e);
			$.requestFrame(), ai();
		}
	}
	let $ = {
		root: s,
		telemetry: d,
		get material() {
			return S;
		},
		get appearance() {
			return M();
		},
		get reducedMotion() {
			return m.matches;
		},
		controllers: u,
		get error() {
			return R;
		},
		addSurface: (e, t = {}) => {
			var n;
			let r = F.get(e);
			if (r) return r.handle.update(t), r.handle;
			let i = ut++, a = !is.has(e.style.position) && getComputedStyle(e).position === "static", o = e.style.isolation, s = (n = e.ownerDocument.createElement("canvas"), n.width = n.height = 1, n.setAttribute("data-lg-canvas", ""), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", ""), n.tabIndex = -1, e.prepend(n), n);
			a && (e.style.position = "relative"), o || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? M());
			let c = es(t.tint ?? null, e) ?? t.appearance ?? M();
			e.setAttribute("data-lg-tone", c);
			let l = {
				id: i,
				element: e,
				get size() {
					return u.size;
				},
				get radii() {
					return u.radii;
				},
				get smoothing() {
					return u.options.smoothing;
				},
				get tone() {
					return u.tone;
				},
				onTone(e) {
					return u.toneListeners.add(e), () => {
						u.toneListeners.delete(e);
					};
				},
				setShapes(e, t = "") {
					e.length === 0 ? u.layers.delete(t) : u.layers.set(t, e), u.shapes = null, $.requestFrame();
				},
				update(t) {
					let n = u.options;
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = oa(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, sn = !0), "floating" in t && (n.floating = t.floating ?? !1), "solid" in t && (n.solid = t.solid ?? 0), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", N(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, sn = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!R || u.enterFrom !== -1 && co(e, !0))), J?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, lu()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (u.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (y.matches || n.steady)), J?.invalidate(e)), u.material = null, u.shapes = null, on = !0, $.requestFrame();
				},
				remove() {
					if (F.has(e)) {
						F.delete(e), sn = !0, lu(), Y.delete(i), u.toneListeners.clear(), u.computedStyle = null, el?.unobserve(e), !R && !L && q?.detach(i), s.remove(), o || (e.style.isolation = ""), a && (e.style.position = "");
						for (let t of [
							"data-lg-surface",
							"data-lg-labels",
							"data-lg-ink",
							"data-lg-entered",
							"data-lg-fallback",
							"data-lg-appearance",
							"data-lg-tone",
							"data-lg-fading"
						]) e.removeAttribute(t);
						V = !0, L || J?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: i,
				element: e,
				canvas: s,
				options: {
					radius: t.radius ?? null,
					smoothing: oa(t.smoothing),
					material: t.material ?? null,
					tint: t.tint ?? null,
					labelsInGlass: t.labelsInGlass ?? !1,
					bleed: t.bleed ?? null,
					overhang: t.overhang ?? 0,
					lensHeight: t.lensHeight ?? 0,
					floating: t.floating ?? !1,
					solid: t.solid ?? 0,
					appearance: t.appearance ?? null,
					body: t.body ?? !0,
					adaptive: t.adaptive ?? null,
					shadowLift: t.shadowLift ?? 0,
					steady: t.steady ?? !1,
					specular: t.specular ?? null
				},
				lightAngle: ra,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...en(t.appearance ?? M()),
					tone: c,
					labels: +(c === "dark")
				},
				tone: c,
				adaptParent: null,
				fading: !1,
				toneListeners: /* @__PURE__ */ new Set(),
				layers: /* @__PURE__ */ new Map(),
				shapes: null,
				cssRadii: null,
				styleDirty: !0,
				surfaceParent: null,
				radii: ae({
					width: 0,
					height: 0
				}),
				size: {
					width: 0,
					height: 0
				},
				border: {
					left: 0,
					top: 0
				},
				screen: {
					x: 0,
					y: 0,
					width: 0,
					height: 0
				},
				opacity: 1,
				visible: !1,
				culled: !1,
				measured: !1,
				material: null,
				materialKey: "",
				materialInputs: {
					kind: null,
					tintAmount: void 0,
					look: null,
					width: NaN,
					height: NaN,
					tint: null,
					floating: !1,
					solid: 0,
					exiting: !1,
					flipping: !1,
					mix: NaN,
					levels: null,
					tone: null,
					adapts: !1,
					labels: NaN,
					shadowLift: NaN
				},
				tintCache: {
					raw: null,
					dynamic: !1,
					rgba: null,
					tone: null,
					frame: -1
				},
				reach: 0,
				bleed: [
					0,
					0,
					0,
					0
				],
				placedBleed: [
					0,
					0,
					0,
					0
				],
				room: null,
				host: "child",
				offset: {
					left: 0,
					top: 0
				},
				style: null,
				computedStyle: null,
				visibilityChecked: -1,
				placed: null,
				pendingGeometry: null,
				enterFrom: 0,
				enterPolls: 0,
				labelsShown: !1,
				labelsFrom: 0,
				labelsPolls: 0,
				rank: 0,
				handle: l
			};
			return F.set(e, u), lu(), Y.set(i, u), el?.observe(e, { box: "border-box" }), V = !0, sn = !0, R ? rd(u) : (co(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), q?.attach(i, s), J?.invalidate(e)), $.requestFrame(), q && J && us(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? F.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return ct.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				ct.delete(e);
			};
		},
		addSource(e) {
			if (J) return J.addSource(e);
			if (L || R) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return lo.add(t), () => {
				lo.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			u && e instanceof HTMLElement && F.has(e) && (B = !0), J?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			L || (z = !0, Q.wake());
		},
		get layoutChanged() {
			return B || nr || Z.peek();
		},
		frameOf(e) {
			let t = F.get(e)?.pendingGeometry;
			return {
				next: I + 1,
				shown: t ? -1 : K
			};
		},
		glide(e, t, n) {
			m.matches && ec !== f ? (ec.set(e, null, 0), f.set(e, t, 0)) : ec.set(e, t, Number.isNaN(tc) ? performance.now() : tc, n);
		},
		drawn() {
			return L || R ? Promise.resolve() : new Promise((e) => {
				ei.push(e), I > 0 && K >= I && oc() ? ai() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (S = e.material), "tintAmount" in e && (C = e.tintAmount), e.appearance !== void 0 && (x = e.appearance), e.telemetry !== void 0 && d.setEnabled(e.telemetry), e.toneFlips !== void 0 && (v = e.toneFlips), e.adaptive !== void 0 && (k = e.adaptive), e.specular !== void 0 && (A = e.specular, lu());
			for (let e of F.values()) e.material = null, e.element.setAttribute("data-lg-appearance", N(e));
			on = !0, e.backdrop !== E && "backdrop" in e && (E = e.backdrop, ue(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return u ? sr(e, t, {
				addSampler(e) {
					return lt.add(e), () => lt.delete(e);
				},
				wake: () => Q.wake(),
				telemetry: d
			}) : null;
		},
		destroy() {
			if (!L) {
				L = !0, ic(), ai();
				for (let e of F.values()) e.handle.remove();
				Q.destroy(), R || J?.destroy(), rs?.(), ss?.(), q?.dispose(), dc.disconnect(), nl.disconnect(), el?.disconnect(), Z.destroy(), rl.abort(), p.removeEventListener?.("change", cl), g.removeEventListener?.("change", ll), ds?.remove(), nc?.remove(), ec.destroy(), ct.clear(), lt.clear(), lo.clear(), de.length = 0, it.clear(), ru.length = 0, du.clear(), ed.clear(), Y.clear();
			}
		}
	};
	return Q.wake(), ts ? ls(ts.createRenderClient, ts.createCapture) : Promise.all([import("./client-DG9CeOPx.js"), import("./capture-BbtO_-n8.js")]).then(([e, t]) => {
		ns(e.createRenderClient, t.createCapture), ls(e.createRenderClient, t.createCapture);
	}, (e) => id(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var is = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function as(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function os(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/constants.ts
var ss = {
	pullLimit: 32,
	actionLimit: 4
}, Y = {
	settle: {
		dampingRatio: .85,
		response: .4
	},
	catchUp: .03,
	maxSpeed: 1800,
	size: {
		dampingRatio: 1,
		response: .25
	},
	releaseDistance: 8
}, cs = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, ls = {
	fade: {
		dampingRatio: 1,
		response: .28
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	leadSeconds: .012,
	maxLead: .18
}, X = {
	follow: {
		dampingRatio: 1,
		response: .4
	},
	seek: {
		dampingRatio: .8,
		response: .4
	},
	mouseSeek: {
		dampingRatio: 1,
		response: .3
	},
	pullLimit: 12,
	trackSqueeze: 4 / 6,
	stretch: .73,
	drift: .77,
	projection: .099,
	minimumProjection: 10
}, us = {
	pointerOn: {
		dampingRatio: .7,
		response: .495
	},
	pointerOff: {
		dampingRatio: .76,
		response: .445
	},
	travel: {
		dampingRatio: 1,
		response: .3
	},
	wellOn: {
		dampingRatio: 1,
		response: .68
	},
	wellOff: {
		dampingRatio: 1,
		response: .4
	},
	pointerWell: {
		dampingRatio: 1,
		response: .3
	},
	pullLimit: 12,
	tapSlop: 6,
	dragCommit: 25
};
// src/motion/press.ts
function ds(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : s((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : s((n - 44) / 116, 0, 1);
	return {
		scale: n > 0 ? 1 + (16 - 12 * i) / n : 1,
		threshold: r ? 2e3 : 6e3 + 18e3 * i,
		tracking: {
			response: .262 + .052 * a,
			dampingRatio: .625
		},
		release: {
			response: .4 - .04 * a,
			dampingRatio: .375 + .225 * a
		}
	};
}
function ec(e, t = 0) {
	return ds(e, t).scale;
}
var tc = {
	growth: 3,
	release: {
		response: .24,
		dampingRatio: 1
	},
	fade: {
		response: .5,
		dampingRatio: 1
	},
	away: {
		share: .62,
		spring: {
			response: .2,
			dampingRatio: 1
		}
	}
};
function nc(e) {
	let t = s((e - 122) / 48, 0, 1);
	return 1 - .9 * t * t * (3 - 2 * t);
}
function Z(e = {}) {
	let t = 0, n = 0, r = ds(t, n), i = !1, a = !1, o = !1, c = !1, u = {
		x: 0,
		y: 0
	}, d = 0, f = l(1), h = l(), g = l(), _ = l(), y = l(), b = l(), x = {
		x: 0,
		y: 0
	}, S = [
		f,
		h,
		g,
		_,
		y,
		b
	], C = e.pullLimit ?? ss.pullLimit, w = () => e.reducedMotion?.() ?? !1;
	function T(i, a = u) {
		let o = i ? r.tracking : r.release;
		function c(e, t, n) {
			let i = e - t, a = s(e, 0, n) - s(t, 0, n);
			return Math.sign(i) * Math.min(C / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let l = c(a.x, u.x, t), d = c(a.y, u.y, n);
		p(f, i ? e.scale ?? r.scale : 1, o), p(h, l * t, o), p(g, d * n, o), p(_, Math.abs(l) - Math.abs(d), o), p(y, Number(i), {
			response: i ? .1 : .5,
			dampingRatio: 1
		});
	}
	return {
		get pressed() {
			return i;
		},
		get revision() {
			return d;
		},
		save() {
			let e = j(S), t = a;
			return () => {
				e(), a = t;
			};
		},
		size(e, a) {
			(t !== e || n !== a) && (d += 1, t = e, n = a, r = ds(e, a), i && !o && T(!0));
		},
		press(r, s = !1, l = !0) {
			if (o = s, c = l, d += 1, u = r ?? {
				x: t / 2,
				y: n / 2
			}, a = !1, i = !0, o) {
				let r = Math.max(t, n);
				for (let e of S) A(e, 0);
				A(f, w() ? 1 : e.scale ?? (r > 0 ? 1 + tc.growth / r : 1)), A(y, c ? -1 : 0), A(b, nc(r)), x = u;
			} else A(b, 0), T(!0);
		},
		move(e) {
			if (i) {
				if (o) {
					let r = e.x >= 0 && e.x < t && e.y >= 0 && e.y < n;
					d += 1, A(y, r && c ? -1 : 0), p(b, nc(Math.max(t, n)) * (r ? 1 : tc.away.share), tc.away.spring), x = {
						x: s(e.x, 0, t),
						y: s(e.y, 0, n)
					};
				} else w() || (d += 1, T(!0, e));
			}
		},
		release() {
			i && (d += 1, i = !1, o ? (A(y, 0), p(f, 1, tc.release), p(b, 0, tc.fade)) : (a || w()) && T(!1));
		},
		advance(e) {
			if (o) {
				if (w()) for (let e of [f, b]) A(e, e.target);
				else for (let t of [f, b]) m(t, e);
				let r = f.value;
				return {
					body: v({
						x: t / 2,
						y: n / 2,
						width: t * r,
						height: n * r
					}),
					scale: r,
					light: y.value,
					glow: {
						...x,
						strength: b.value
					},
					moving: f.active || b.active
				};
			}
			if (w()) for (let e of S) A(e, e === f ? 1 : e === y ? Number(i) : 0);
			else {
				for (let t of S) m(t, e);
				!a && e > 0 && (a = !0, !i && y.target && T(!1));
			}
			if (!i && a) {
				let e = Math.max(t, n);
				for (let t of [
					h,
					g,
					f,
					_
				]) {
					let n = t === h || t === g ? 1 : e;
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && A(t, t.target);
				}
			}
			let r = f.value, s = Math.max(.01, r + _.value), c = Math.max(.01, r - _.value), l = v({
				x: t / 2 + h.value * s,
				y: n / 2 + g.value * c,
				width: t * s,
				height: n * c
			}), u = Math.min(t, n);
			return {
				body: l,
				scale: r,
				radiusScale: u > 0 ? Math.min(l.width, l.height) / u : 1,
				light: y.value,
				moving: S.some((e) => e.active)
			};
		}
	};
}
var Q = (e, t) => [M("body", e.body, u(d(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	glow: e.glow?.strength ? e.glow : void 0,
	stretchLabels: !0
})];
// src/motion/deform.ts
function rc(e, t, n) {
	let r = s(e, t, n), i = (n - t) / 3;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
function ic() {
	let e = l(1), t = l(1), n = l(), r = [
		e,
		t,
		n
	], i = null, a = 0, o = 0, c = !1, u = 0;
	function d() {
		i = null, c = !1, a = o = u = 0, A(e, 1), A(t, 1), A(n, 0);
	}
	return {
		advance: function(l, f, h, g) {
			if (h <= 0 || g <= 0) return d();
			u += l;
			let _ = f + n.value * e.value;
			if (i === null || u > .05 + 1e-9) c = !1, i = _, a = o = u = 0;
			else if (u >= .4 / 120) {
				let e = i + .3 * (_ - i), t = c ? .3 : 1, n = a + t * ((e - i) / u - a), r = (Math.abs(n) - Math.abs(a)) / u;
				o += t * (r - o), a = n, i = e, c = !0, u = 0;
			}
			for (let e of r) m(e, l);
			let v = s((Math.min(h, g) - 37) / 33, 0, 1), y = 10 + 90 * v, b = .9 - .15 * v, x = 1.1 + .05 * v, S = Math.abs(o) < .001 ? 0 : o / (2e3 + 500 * v), C = Math.min(x, 1 + y / h), w = Math.max(b, 1 - y / g), T = rc(1 + S * (C - 1), Math.max(b, 1 - y / h), C), E = rc(1 + S * (w - 1), w, Math.min(x, 1 + y / g)), D = (1 - T) * h / 2 * (a < -.001 ? -1 : 1), O = {
				response: .444 + .056 * v,
				dampingRatio: .56 + .34 * v
			};
			for (let [r, i] of [
				[e, T],
				[t, E],
				[n, D]
			]) (r.target !== i || r.active) && p(r, i, O);
		},
		reset: d,
		save() {
			let e = j(r), t = {
				position: i,
				velocity: a,
				acceleration: o,
				sampled: c,
				elapsed: u
			};
			return () => {
				e(), {position: i, velocity: a, acceleration: o, sampled: c, elapsed: u} = t;
			};
		},
		get sx() {
			return e.value;
		},
		get sy() {
			return t.value;
		},
		get offset() {
			return n.value * e.value;
		},
		get moving() {
			return r.some((e) => e.active);
		}
	};
}
// src/motion/lift.ts
var ac = {
	response: .25,
	dampingRatio: 1,
	impulse: 0
}, oc = {
	response: .27,
	dampingRatio: .625,
	impulse: .032
}, sc = {
	response: .5,
	dampingRatio: .7,
	impulse: .016
}, cc = {
	response: .4,
	dampingRatio: 1,
	impulse: 0
}, lc = {
	slider: {
		duration: 150,
		ease: (e) => e * (2 - e)
	},
	switch: {
		duration: 200,
		ease: (e) => e * e * (3 - 2 * e)
	}
};
function uc(e, t, n) {
	let r = (t - e.target) * (2 * Math.PI / n.response) ** 2 * n.impulse;
	p(e, t, n, e.velocity + r);
}
function dc(e) {
	let t = l(), n = l(), r = 0, i = 0, a = null, o = null, c = (e) => {
		if (!o) return 0;
		let { duration: t, ease: n } = lc[o.curve];
		return o.from + (o.to - o.from) * n(s((e - o.start) / t, 0, 1));
	};
	function u(e, i, l) {
		o = {
			curve: e,
			from: o ? c(l) : s(n.value, 0, 1),
			to: i,
			start: l
		}, a = null, r = Math.max(r, l), A(n, i), A(t, i);
	}
	let d = () => !!o && r < o.start + lc[o.curve].duration;
	function f(e) {
		let i = Math.max(0, e - r) / 1e3;
		m(t, i), m(n, i), r = Math.max(r, e);
	}
	function p(i) {
		o ? r = Math.max(r, i) : (a !== null && i >= a && (f(a), a = null, uc(t, 0, e ? sc : ac), uc(n, 0, cc)), f(i));
	}
	return {
		press(r, s) {
			if (p(r), i = r, s) return u(s, 1, r);
			o &&= (A(n, c(r)), A(t, c(r)), null), a = null, i = r, t.target !== 1 && (uc(t, 1, e ? oc : ac), uc(n, 1, e ? oc : ac));
		},
		release(e, n = !1) {
			if (o) return u(o.curve, 0, e);
			t.target === 1 && (a = n ? e : Math.max(e, i + 220)), p(e);
		},
		reset(e) {
			a = null, o = null, A(t, Number(e)), A(n, Number(e));
		},
		advance: p,
		save() {
			let e = j([t, n]), s = {
				time: r,
				raisedAt: i,
				lowerAt: a,
				timed: o
			};
			return () => {
				e(), {time: r, raisedAt: i, lowerAt: a, timed: o} = s;
			};
		},
		get raised() {
			return t.target === 1;
		},
		get expansion() {
			return o ? 1 - (1 - c(r)) ** 1.35 : t.value;
		},
		get progress() {
			return o ? c(r) : s(n.value, 0, 1);
		},
		get clarity() {
			return o ? 1 - (1 - c(r)) ** 2.5 : void 0;
		},
		get moving() {
			return d() || a !== null || t.active || n.active;
		}
	};
}
// src/motion/lens.ts
function el(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", o = dc(!1), c = ic(), u = Z(n);
	u.size(r.bar.width, r.bar.height);
	let d = a ? 24 : 16, f = (e) => {
		let t = r.segments[s(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, h = () => f(0) > f(r.segments.length - 1), g = () => f(h() ? r.segments.length - 1 : 0), _ = () => f(h() ? 0 : r.segments.length - 1), y = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = h(), a = (e) => {
			let n = t[i ? t.length - 1 - e : e] ?? t[0];
			return {
				c: n.x + n.width / 2,
				width: n.width,
				height: n.height,
				y: n.y + n.height / 2
			};
		}, o = a(0);
		if (e <= o.c || t.length === 1) return o;
		for (let n = 1; n < t.length; n += 1) {
			let t = a(n);
			if (e <= t.c) {
				let n = t.c > o.c ? (e - o.c) / (t.c - o.c) : 0;
				return {
					width: o.width + (t.width - o.width) * n,
					height: o.height + (t.height - o.height) * n,
					y: o.y + (t.y - o.y) * n
				};
			}
			o = t;
		}
		return o;
	}, b = l(f(t)), x = l(y(b.value).width), S = {
		index: null,
		alpha: l(),
		x: l(b.value)
	}, w = null, T = !1, E = !1;
	function D(e, t, n, a = !0) {
		let o = r.segments[e]?.width ?? x.value;
		!a || i() ? (A(b, t), A(x, o)) : ((b.target !== t || b.active) && p(b, t, n), x.target !== o && p(x, o, Y.size));
	}
	function O(e) {
		if (!w || !(e > 0)) return;
		w.lag *= Math.exp(-e / Y.catchUp), Math.abs(w.lag) < .25 && (w.lag = 0);
		let t = w.target + w.lag, n = s((t - b.value) / e, -Y.maxSpeed, Y.maxSpeed);
		b.velocity += (n - b.velocity) * Math.min(1, e / .03), b.value = b.target = t, b.active = w.lag !== 0 || Math.abs(b.velocity) > 1;
	}
	let j = () => {
		let e = S.index;
		return !a || e === null || w || o.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, M = (e) => {
		let { alpha: t, x: n } = S, r = j();
		if (r !== null) {
			let e = f(r);
			i() || t.value <= .001 ? A(n, e) : n.target !== e && p(n, e, cs.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? A(t, a) : t.target !== a && p(t, a, cs.fade), m(t, e), m(n, e);
	};
	return {
		get selected() {
			return t;
		},
		get touching() {
			return !!w;
		},
		get dragging() {
			return w?.dragged ?? !1;
		},
		layout(e) {
			r = e, u.size(e.bar.width, e.bar.height), t = s(t, 0, Math.max(0, e.segments.length - 1)), w && !e.segments[w.index] && (w = null, u.release(), E = !1, o.reset(!1), c.reset()), w || D(t, f(t), Y.settle, b.active || x.active);
		},
		hover(e) {
			S.index = e;
		},
		press(e, t, n = performance.now()) {
			!r.disabled?.[e] && r.segments[e] && (T = !1, E = !1, w = {
				index: e,
				origin: t.x,
				highlighted: e,
				dragged: !1,
				painted: !1,
				target: b.value,
				lag: 0
			}, A(S.alpha, 0), !a && !i() && u.press({
				x: t.x - r.bar.x,
				y: t.y - r.bar.y
			}), D(e, f(e), Y.settle), i() || o.press(n));
		},
		move(e) {
			if (!w) return;
			let { bar: t } = r, n = e.x - w.origin, o = function(e) {
				return k(r.segments, e);
			}(e.x);
			if (o >= 0 && (w.highlighted = o), !a && !i() && u.move({
				x: e.x - t.x,
				y: e.y - t.y
			}), !w.dragged && (n === 0 || o === w.index && Math.abs(n) <= us.tapSlop && b.active)) return;
			let c = s(e.x, g(), _()), l = x.target / 2, d = a ? c + (g() === _() || i() ? 0 : C(e.x - c, 12)) : s(e.x, t.x + l, Math.max(t.x + l, t.x + t.width - l));
			w.dragged ? Math.abs(d - w.target) > l && (w.lag += w.target - d) : w.lag = b.value - d, w.dragged = !0, w.target = d;
			let f = r.segments[w.highlighted]?.width ?? x.value;
			i() ? (A(b, d), A(x, f)) : (b.active = !0, x.target !== f && p(x, f, Y.size));
		},
		release(e, n = performance.now()) {
			if (!w) return t;
			let { highlighted: s, dragged: c, painted: l } = w;
			return w = null, a || u.release(), e && !r.disabled?.[s] && r.segments[s] && (a && t !== s && !o.raised && !i() && o.press(n), t = s), D(t, f(t), Y.settle), T = !a && !c && o.raised && Math.abs(b.value - b.target) >= Y.releaseDistance, E = c && !l && o.raised && !i(), !T && !E && o.release(n, c), t;
		},
		select(e, n = !0) {
			w || (t = e, D(e, f(e), Y.settle, n), (!n || i()) && (T = !1, E = !1, o.reset(!1), c.reset()));
		},
		advance(e, n) {
			i() && (T = !1, E = !1, o.reset(!1), A(b, b.target), A(x, x.target)), w?.dragged && !i() ? O(e) : m(b, e), m(x, e), T && Math.abs(b.value - b.target) < Y.releaseDistance && (T = !1, o.release(n)), o.advance(n), E && o.progress > 0 && (E = !1, o.release(n, !0)), w && (w.painted = !0), M(e);
			let l = r.bar, f = a ? null : u.advance(e), p = f ? {
				...f.body,
				x: l.x + f.body.x,
				y: l.y + f.body.y
			} : l, h = l.width ? p.width / l.width : 1, g = l.height ? p.height / l.height : 1, _ = y(b.value), C = +!!o.raised;
			o.raised || o.moving ? c.advance(e, p.x + (b.value - l.x) * h, x.target + d * C, _.height + 16 * C) : c.reset();
			let D = v({
				x: p.x + (b.value - l.x + (w?.dragged ? 0 : c.offset)) * h,
				y: p.y + (_.y - l.y) * g,
				width: (x.value + d * o.expansion) * c.sx * h,
				height: (_.height + 16 * o.expansion) * c.sy * g
			}), k = {
				...y(S.x.value),
				x: S.x.value
			}, j = o.progress, ee = s(S.alpha.value, 0, 1);
			return {
				bar: p,
				barLight: f?.light ?? 0,
				pill: D,
				lens: D,
				pillAlpha: 1 - j < 1 / 512 ? 0 : 1 - j,
				lensAlpha: j < 1 / 512 ? 0 : Math.min(1, 4 * j),
				lift: j,
				expansion: o.expansion,
				magnify: 1 + (a ? .19 : .16) * o.expansion,
				hoverPill: ee > .001 ? v(k) : null,
				hoverAlpha: ee,
				selected: t,
				moving: !!f?.moving || b.active || x.active || o.moving || c.moving || T || S.alpha.active || S.x.active
			};
		}
	};
}
function tl(e, t) {
	let n = t.bar === "capsule" ? te("capsule", e.bar) : u(d(te(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [M("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(M("pill", e.hoverPill, nl(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * cs.ink })), e.pillAlpha > .001 && r.push(M("pill", e.pill, nl(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(M("lens", e.lens, te("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function nl(e, t, n, r) {
	if (r !== null) return te(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function rl(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function il(e = {}) {
	let t = l(), n = l(), r = l(), i = l(), a = l(0), o = [
		t,
		n,
		r,
		i
	], s, c = !1, u = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		o.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? p(e, i, ls.slide) : A(e, i);
		});
	};
	return {
		target(o, l) {
			if (!o) {
				c && p(a, 0, ls.fade), c = !1, s = void 0;
				return;
			}
			let d = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !c) u(o, !1);
			else if (l !== void 0 && l === s) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || A(t, o.x), n.active || A(n, o.y), p(r, o.width, ls.slide), p(i, o.height, ls.slide), d && u(o, !1));
			} else u(o, !d);
			s = l, c || p(a, 1, ls.fade), c = !0;
		},
		advance(e) {
			let s = !1;
			for (let t of o) s = m(t, e) || s;
			s = m(a, e) || s;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * ls.leadSeconds, t * ls.maxLead);
			}, l = c(t, r.value), u = c(n, i.value);
			return {
				rect: {
					x: t.value + Math.min(l, 0),
					y: n.value + Math.min(u, 0),
					width: r.value + Math.abs(l),
					height: i.value + Math.abs(u)
				},
				alpha: Math.max(0, Math.min(1, a.value)),
				moving: s
			};
		}
	};
}
var al = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = te(t, e.rect), a = r ? y(e.rect, r.size, r.radii, i) : i;
	return [M("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
}, ol = {
	width: 37,
	height: 24
};
function sl(e = {}) {
	let t = dc(!0), n = ic(), r = !1;
	return {
		get pressed() {
			return r;
		},
		save() {
			let e = [t.save(), n.save()];
			return () => {
				for (let t of e) t();
			};
		},
		press(n, i) {
			r || (r = !0, t.press(n, i ? e.kind ?? "switch" : void 0));
		},
		release(e) {
			r && (r = !1, t.release(e));
		},
		advance(i, a, o, s = ol) {
			let c = e.reducedMotion?.() ?? !1;
			if (c ? t.reset(r) : t.advance(a), c || !t.raised && !t.moving) n.reset();
			else {
				let r = e.kind === "slider";
				n.advance(i, o, s.width * (t.raised ? r ? 1.55 : 58 / 37 : 1), s.height * (t.raised ? r ? 1.55 : 115 / 72 : 1));
			}
			return {
				progress: t.progress,
				stretch: n.sx - 1,
				...t.clarity !== void 0 && t.progress > 0 && { clarity: t.clarity },
				...t.expansion !== t.progress && { expansion: t.expansion },
				...(n.sy !== 1 || n.sx !== 1) && { crossScale: n.sy },
				...n.offset !== 0 && { lensOffset: n.offset },
				moving: t.moving || n.moving
			};
		}
	};
}
function cl(e, t, n = !1, r = "switch") {
	let i = n ? e.height : e.width, a = n ? e.width : e.height, o = t.lensOffset ?? 0, s = t.expansion ?? t.progress, c = (r === "slider" ? .275 : 10.5 / 37) * i * s, l = (r === "slider" ? .275 : 43 / 144) * a * s, u = n ? {
		x: -l,
		y: o - c,
		width: e.width + l * 2,
		height: e.height + c * 2
	} : {
		x: o - c,
		y: -l,
		width: e.width + c * 2,
		height: e.height + l * 2
	}, d = 1 + t.stretch, f = t.crossScale ?? 1 / d;
	return n ? x(u, f, d) : x(u, d, f);
}
function ll(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = cl(e, t, n, r);
	return [M(r === "slider" ? "slider" : "thumb", i, te("capsule", i), {
		alpha: Math.min(1, t.clarity ?? t.progress),
		lift: t.clarity ?? t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function ul(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = l(+!!e), a = sl(t), o = l(Number(e)), c = null, u = () => t.reducedMotion?.() ?? !1, d = 0;
	function f(e, t = !1) {
		if (i.target !== e && (d += 1), u()) A(i, e);
		else if (i.target !== e) {
			let n = t ? e ? us.pointerOn : us.pointerOff : us.travel;
			p(i, e, n);
		}
	}
	function h(e, t = !1) {
		o.target !== Number(e) && p(o, Number(e), t ? us.pointerWell : e ? us.wellOn : us.wellOff, 0);
	}
	return {
		get pressed() {
			return a.pressed;
		},
		get revision() {
			return d;
		},
		save() {
			let e = [j([i, o]), a.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			d += 1, n = e;
		},
		setChecked(e, t = !0) {
			r = e, c || (t ? (f(Number(e)), h(e)) : (d += 1, A(i, Number(e)), A(o, Number(e))));
		},
		press(e, t, n = !1) {
			c || (d += 1, c = {
				x: e,
				touch: n,
				start: r,
				moved: !1,
				landing: r
			}, a.press(t, !n));
		},
		drag(e) {
			if (!c || n.travel <= 0) return;
			let t = n.rtl ? -1 : 1, r = (e - c.x) * t, i = n.width / 2, a = c.start ? -t : t, o = (c.x - i) * a >= 0, l = n.thumbSize ? n.width - n.thumbSize.width : n.travel, d = o && !c.moved && (e - c.x) * a < l ? c.start : (e - i) * t >= 0;
			if (d !== c.landing && (c.moved = !0, c.landing = d, h(d, !c.touch)), !c.touch) {
				f(Number(d), !0);
				return;
			}
			let p = Number(c.start) * n.travel + r, m = s(p, 0, n.travel);
			f((m + (u() ? 0 : C(p - m, us.pullLimit))) / n.travel);
		},
		release(e, t, n = !0) {
			if (!c) return null;
			let i = !c.moved && (c.touch || n), o = e ? i ? !r : c.landing : r;
			d += 1;
			let s = !c.touch;
			return c = null, a.release(t), f(Number(o), s), h(o, s), e ? o : null;
		},
		advance(e, t) {
			u() && (A(i, i.target), A(o, o.target)), m(i, e), m(o, e), Math.abs(o.value - o.target) < .001 && Math.abs(o.velocity) < .01 && A(o, o.target);
			let s = i.value * n.travel * (n.rtl ? -1 : 1), l = a.advance(e, t, s, n.thumbSize);
			return {
				...l,
				position: i.value,
				offset: s,
				well: o.value,
				on: c?.landing ?? r,
				moving: i.active || o.active || l.moving
			};
		}
	};
}
// src/motion/slider.ts
function dl(e = {}) {
	let t = sl({
		...e,
		kind: "slider"
	}), n = l(), r = 1, i = !1, a = X.follow, o = !1, c = 1e400, u = !1, d = !1, f = null, h = 0, g = !1, _ = !1;
	return {
		get pressed() {
			return t.pressed || g;
		},
		get revision() {
			return h;
		},
		save() {
			let e = [j([n]), t.save()], r = {
				initialized: o,
				upperLimit: c,
				returning: u,
				seeking: d,
				seekTarget: f,
				glide: _
			};
			return () => {
				for (let t of e) t();
				({initialized: o, upperLimit: c, returning: u, seeking: d, seekTarget: f, glide: _} = r);
			};
		},
		press(e, n = !1, o = !1, c, l = !1, p = !1) {
			if (t.pressed || g) return;
			h += 1;
			let m = c !== void 0 && Number.isFinite(c) ? s(c, 0, 2) : +!o;
			i = m === 0, a = {
				...X.follow,
				response: Math.max(.001, X.follow.response * m)
			}, r = n ? -1 : 1, u = !1, d = l, f = null, (g = _ = p && l) || t.press(e, p);
		},
		project(t, a, c) {
			let l = X.projection * t * r;
			return !o || i || e.reducedMotion?.() || a <= 0 || c <= 0 || Math.abs(l) < X.minimumProjection ? null : s(n.value / a + l / c, 0, 1);
		},
		release(e) {
			h += 1, u = !0, g = !1, t.release(e);
		},
		advance(l, h, v, y = 0, b, x = 1e400) {
			let S = e.reducedMotion?.() ?? !1, w = !i && Number.isFinite(x) && x > 0 && b ? (x + b.width) / x : 1, T = v + ((t.pressed || g) && !S ? y / w : 0), E = t.pressed || g;
			if (_ && !E && !n.active && T === n.target && (_ = !1), d && (f ??= T, T !== f && (d = !1)), !o || S || i && !_ || !E && !n.active && !u && !d) A(n, T);
			else if (T !== n.target) {
				let e = _ ? X.mouseSeek : d ? X.seek : a;
				p(n, T, e);
			}
			o = !0, E || (u = !1, d = !1), m(n, l), Number.isFinite(x) ? c = x : y > 0 ? c = v : v > c && (c = 1e400);
			let D = s(n.value, 0, c), O = C((n.value - D) * w, X.pullLimit), k = t.advance(l, h, (D + O * (X.drift + X.stretch / 2)) * r, b);
			return {
				...k,
				position: D,
				pull: O,
				lensOffset: k.lensOffset ?? 0,
				moving: n.active || k.moving
			};
		}
	};
}
export { rs as _, ll as a, tr as b, el as c, Z as d, ec as f, us as g, X as h, cl as i, rl as l, ss as m, ul as n, il as o, Q as p, sl as r, al as s, dl as t, tl as u, ns as v, ri as y };
