import { a as e, i as t, l as n, n as r, r as i, t as a, u as o } from "./backdrop-CW9stNFP.js";
import { $ as s, C as c, D as l, E as u, F as d, G as f, I as p, J as m, K as h, L as g, N as _, Q as v, R as y, S as b, U as x, V as S, W as C, Z as w, _ as T, b as E, d as D, f as O, g as k, h as A, j, m as ee, nt as te, o as ne, q as M, s as N, v as re, w as ie, x as P, y as F } from "./range-8cs6tVQf.js";
import { n as ae, t as I } from "./detect-BHTmOupb.js";
// src/core/material.ts
var L = (e) => Math.min(1, Math.max(0, e)), R = (e, t, n) => e + (t - e) * n;
function oe(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .356 : .25)),
		pull: Math.min(t ? 1.296 : 1, 120.2 / e),
		falloff: 0
	};
}
var se = {
	shine: .22,
	sheen: -.128
}, z = (e, t, n) => L((e - t) / (n - t));
function ce(e) {
	var t;
	let { kind: n, appearance: r, tint: i } = e, a = r === "dark", o = Math.max(1, Math.min(e.width, e.height)), s = (t = e.tintAmount) === "clear" ? 0 : t === "tinted" ? 1 : t === void 0 || t === "default" || !Number.isFinite(t) ? .5 : L(t), c = L(s * 2), l = L(s * 2 - 1), u = {
		kind: n,
		appearance: r,
		tint: i,
		touch: !!e.touch,
		dim: L(e.dim ?? 0),
		solid: L(e.solid ?? 0),
		crisp: e.touch ? .8 : 1
	};
	if (n === "clear") {
		let t = l > 0;
		return {
			...u,
			frost: t ? 5 : e.floating ? 3 : 0,
			...oe(o, !0),
			bleed: 0,
			sharp: e.floating ? 0 : t ? .69 : 1,
			lighten: 0,
			fill: t ? .93 * (1 - (1 - l) ** 1.5) : .62 * c,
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
	let d = e.floating === "banner" && !e.touch ? Math.max(160, o) : o, f = function(e) {
		return L((e - 64) / 96);
	}(d), p = L(e.shadowLift ?? 0), m = e.floating === "banner", h = e.floating && !(m && e.touch) ? de(a, e.floating, !!e.touch) : p > 0 ? ue(le(f, a), de(a, !0), p) : le(f, a), g = !e.touch, _ = a ? .5 * l : (g ? R(.195, .21, f) : .2) * c + .3 * l, v = g && !a ? R(_, .145 * c + .355 * l, f) : _, y = a ? m ? .12 : e.floating ? .1251 : R(.1251, .116, f) : g ? R(.407, .411, f) : .407, b = a ? 1.121 : R(.995, 1.05, f);
	if (e.floating === "sidebar") {
		let [e, t, n, r] = a ? [
			.098,
			.4,
			0,
			.566
		] : [
			.53,
			.546,
			.268,
			.904
		];
		return {
			...u,
			frost: a ? 10 : 8,
			...oe(o, !1),
			bleed: 0,
			sharp: 0,
			lighten: 0,
			fill: 0,
			lift: e * (1 - _) + (a ? e : 1) * _,
			gain: t * (1 - _),
			curve: n,
			saturation: r * (1 - _),
			...se,
			hairline: a ? .11 : .233,
			hairlineCap: a ? -3 : -8,
			shadow: null
		};
	}
	let x = R(.603, R(.45, .357, c), z(d, 63, 104));
	return {
		...u,
		frost: 5,
		...m && !e.touch ? {
			bezel: 20,
			pull: 60 / (o / 2),
			falloff: 0
		} : oe(o, !1),
		bleed: L(2 * f),
		sharp: 1 - z(d, 64, 136),
		lighten: R(.675, .92, c) * (a ? -1 : 1),
		fill: .5 * c + .5 * l,
		lift: y * (1 - _) + (a ? y : 1) * _,
		gain: (b - y) * (1 - _),
		curve: a ? 1 - x : 0,
		saturation: (a ? 1.28 : 1.17) * (1 - v),
		...se,
		hairline: a ? m ? .22 : R(.11, .325, L(2 * f)) : m ? .27 : R(.233, .26, L(2 * f)),
		hairlineCap: a ? -3 : -8,
		shadow: h,
		...e.floating === "popover" && { crisp: e.touch ? 1 : 2 },
		...e.touch && (e.floating === !0 || e.floating === "alert") && { crisp: 1 },
		...!e.touch && e.floating === !0 && { crisp: .75 },
		...e.touch && e.floating === !0 && !u.dim && !u.solid ? {
			frost: 9,
			spread: 21,
			saturation: (a ? 1.2 : 1) * (1 - _),
			...!a && {
				lift: y * (1 - _) + _ + .01,
				gain: (b - y) * (1 - _) - .022
			}
		} : null,
		...e.touch && u.dim > 0 && e.floating !== "popover" ? a ? e.floating === "alert" && {
			lift: .1255,
			gain: .878 * (1 - _),
			curve: .504
		} : e.floating === "alert" ? {
			lift: .417 * (1 - _) + _,
			gain: .739 * (1 - _),
			curve: .179
		} : {
			lift: .402 * (1 - _) + _,
			gain: .649 * (1 - _),
			curve: .05
		} : null
	};
}
function le(e, t) {
	let n = R(2.2, 15, e);
	return {
		x: 0,
		y: R(7, 8, e),
		blur: n * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			R(.012, t ? .18 : .12, e)
		]
	};
}
function ue(e, t, n) {
	return {
		x: R(e.x, t.x, n),
		y: R(e.y, t.y, n),
		blur: R(e.blur, t.blur, n),
		spread: R(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			R(e.color[3], t.color[3], n)
		]
	};
}
function de(e, t, n = !1) {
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
	} : n ? t === "popover" ? {
		x: 0,
		y: 6,
		blur: 26,
		spread: 0,
		color: [
			0,
			0,
			0,
			e ? .145 : .098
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
			e ? .17 : .113
		]
	} : t === "popover" ? {
		x: 0,
		y: 4.5,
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
			e ? .245 : .215
		]
	};
}
function et(e, t = 0) {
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
// src/scene/live-backdrop.ts
var tt = "http://www.w3.org/2000/svg", B = () => {
	let { userAgentData: e } = navigator;
	return !!e?.brands?.some(({ brand: e }) => e === "Chromium");
}, nt = /* @__PURE__ */ new WeakMap(), rt = (e) => Math.round(e * 100) / 100;
function it({ frost: e, sharp: t, fill: n, touch: r }) {
	return e > 0 ? t >= 1 ? .35 : t > .5 ? 2.25 * (2 - 2 * t) : e : Math.max(.35, r ? 1.46 * Math.min(1, 1.242 * n) : 1.8 * n);
}
function at(e, t) {
	let { frost: n, lighten: r, fill: i, gain: a, saturation: o } = t, s = rt(it(t)), c = `saturate(${rt(a > 0 ? o / a : 1)})`;
	return n <= 0 || r === 0 && i === 0 ? `blur(${s}px) ${c}` : B() ? `url(#${ot(e, s, rt(Math.sqrt(n ** 2 + (t.spread ?? 14) ** 2 / 2)), rt(r), rt(i))}) ${c}` : `blur(${Math.max(s, .7)}px) ${c} brightness(${rt(1 + .06 * r)})`;
}
function ot(e, t, n, r, i) {
	let a = nt.get(e);
	if (!a || !a.defs.isConnected) {
		let t = e.createElementNS(tt, "svg");
		t.setAttribute("data-lg-ignore", ""), t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.style.cssText = "position:absolute;pointer-events:none", e.body.append(t), nt.set(e, a = {
			defs: t,
			ids: /* @__PURE__ */ new Map()
		});
	}
	let o = [
		t,
		n,
		r,
		i
	].join("|"), s = a.ids.get(o);
	if (s) return s;
	let c = `lg-live-${a.ids.size + 1}`, l = (t, n, r) => {
		let i = e.createElementNS(tt, n);
		for (let [e, t] of Object.entries(r)) i.setAttribute(e, String(t));
		return t.append(i), i;
	}, u = l(a.defs, "filter", {
		id: c,
		x: 0,
		y: 0,
		width: 1,
		height: 1,
		"color-interpolation-filters": "sRGB"
	}), d = (e, t, n, r) => l(u, "feComposite", {
		in: e,
		in2: t,
		operator: "arithmetic",
		k1: 0,
		k2: n,
		k3: rt(1 - n),
		k4: 0,
		result: r
	});
	return l(u, "feGaussianBlur", {
		in: "SourceGraphic",
		stdDeviation: t,
		result: "seen"
	}), l(u, "feGaussianBlur", {
		in: "SourceGraphic",
		stdDeviation: n,
		result: "veil"
	}), l(u, "feBlend", {
		in: "veil",
		in2: "seen",
		mode: r > 0 ? "lighten" : "darken",
		result: "kept"
	}), d("kept", "seen", Math.min(1, Math.abs(r)), "lit"), i > 0 && d("veil", "lit", Math.min(1, i), "filled"), a.ids.set(o, c), c;
}
// src/core/adapt.ts
var st = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function ct(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var lt = {
	light: [.34, .48],
	dark: [.46, .63]
}, ut = .35, V = .25, H = 1.5, U = .29, dt = .55, W = .06, en = 1, tn = 88;
function nn(e) {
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
function rn(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function an(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (e.kind === "clear" && e.dims === !1) return e.appearance;
	if (!t) return e.kind === "clear" ? on(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return on(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = lt[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function on(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function sn(e, t, n, r) {
	if (!n || an(e, r, t) !== an(e, n, t)) return !0;
	if (e.kind === "clear") {
		if (e.dims === !1) return !1;
		let t = nr(n), i = nr(r);
		return Math.abs(i.dim - t.dim) >= W || Math.abs(i.frost - t.frost) >= en;
	}
	return st.some((e) => Math.abs(r[e] - n[e]) > cn);
}
var cn = .03, ln = .45;
function un(e, t, n) {
	let r = t.kind === "clear" ? ln : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of st) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function dn(e, t, n) {
	return sn(t, e.tone, e.target, n) ? {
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
function er(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of st) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of st) n[e] /= t;
	return n;
}
var tr = (e) => G(.1, .4, e.detail);
function nr(e) {
	let t = tr(e);
	return {
		dim: ut * G(.3, .75, Math.max(e.luma, 2 * e.bright)) + V * t * G(.03, .2, e.bright),
		frost: 3 * t
	};
}
function rr(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? dt : U)), n = o, r = { ...n };
			for (let t of st) r[t] = n[t] + (a[t] - n[t]) * e;
			st.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = t.kind === "regular" && !t.flips, l = an(t, a ?? o, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + i, c || !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, s = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = i / te, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), g = e.mix;
	r || !t.flips || !e.shown ? g = p : g !== p && (g = h(g, p)) !== p && (s = !0);
	let _ = +(u === "dark"), v = e.labels;
	return c || r || !e.shown ? v = _ : v !== _ && (v = h(v, _)) !== _ && (s = !0), o === e.shown && u === e.tone && g === e.mix && v === e.labels && d === e.pending && f === e.pendingFor ? {
		state: e,
		moving: s
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: u,
			mix: g,
			labels: v,
			pending: d,
			pendingFor: f
		},
		moving: s
	};
}
function ir(e, t, n) {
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
function ar(e, t, n) {
	let r = ir(e, t, n);
	if (n <= 0) return r;
	let i = n * n * (3 - 2 * n), a = (e, t) => e + (t - e) * i, o = e.tint ?? t.tint, s = t.tint ?? e.tint;
	return {
		...r,
		shadow: e.shadow,
		crisp: a(e.crisp ?? 1, t.crisp ?? 1),
		tint: o && s && [
			a(o[0], s[0]),
			a(o[1], s[1]),
			a(o[2], s[2]),
			a(e.tint?.[3] ?? 0, t.tint?.[3] ?? 0)
		]
	};
}
function or(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = tr(t);
	if (e.kind === "clear") {
		let n = nr(t), i = Math.max(e.frost, function(e) {
			return Math.round(e / 1.5) * 1.5;
		}(n.frost)), a = r * r * (3 - 2 * r);
		return sr({
			...e,
			frost: i,
			dim: n.dim * a
		});
	}
	let a = e.touch ? 0 : Math.round(i * 12) / 64, o = a === 0 ? e : {
		...e,
		lift: e.lift * (1 - a) + (1 - r) * a,
		gain: e.gain * (1 - a),
		curve: e.curve * (1 - a),
		saturation: e.saturation * (1 - a)
	}, s = o.shadow;
	if (!s) return sr(o);
	let c = 1 + H * i;
	return sr({
		...o,
		shadow: {
			...s,
			color: [
				0,
				0,
				0,
				Math.min(1, s.color[3] * c)
			]
		}
	});
}
function sr(e) {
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
				t(n.color[3], 1 / 256)
			]
		} : null
	};
}
function G(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/scene/ios/boost.ts
function cr(e = document.body) {
	let t = document.createElement("div");
	t.className = A, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
	let n = document.createElement("span");
	return n.className = k, {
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
var lr = {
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
}, ur = "liquid-glass", dr = "worker.", ei = /* @__PURE__ */ new Set();
function ti(e) {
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
			if (!ei.has(e)) {
				ei.add(e);
				try {
					performance.mark(e, { detail: { source: ur } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of i) t(e);
			if (s) for (let t in e) {
				let n = e[t];
				n && f(t.startsWith(dr) ? t : dr + t, n.count, n.ms);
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
var ni = 500, ri = 12, K = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function ii(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function ai(e, t, n, r = !1) {
	let i = r && O(e), a = document.createElement("div");
	a.className = P, a.setAttribute("aria-hidden", "true"), a.setAttribute("data-lg-ignore", "");
	let o = document.createElement("div");
	o.className = b, o.dir = "ltr";
	let s = document.createElement("div");
	s.style.width = `${K.extent}px`, s.style.height = i ? "100%" : `${K.extent}px`, i && o.setAttribute("data-lg-pans", ""), o.append(s), a.append(o), e.append(a);
	let c = K.extent / 2 - K.extent / 2 % K.period, l = new AbortController(), u = {
		passive: !0,
		signal: l.signal
	}, d = 1, f = 0, p = 0, m = null, h = !1, g = 0, _, v = 0, y = {
		left: 0,
		top: 0
	}, x = null, S = !1, C = null, w = 0, T = !1, E = 0, D = () => o.scrollLeft + f, k = () => o.scrollTop + p, A = () => m ? {
		x: m.x - (D() - m.left) / d,
		y: i ? w : m.y - (k() - m.top) / d
	} : null, j = () => {
		d = Math.max(1, window.devicePixelRatio || 1), o.style.width = `${e.clientWidth * d}px`, o.style.height = `${e.clientHeight * d}px`, o.style.transform = `scale(${1 / d})`;
	}, te = (e = !1) => {
		if (!e && (g > 0 || m || h)) return;
		let t = (e) => {
			let t = e - c;
			return t - t % K.period;
		}, n = t(o.scrollLeft), r = t(o.scrollTop);
		if (n === 0 && r === 0) return;
		let i = {
			left: o.scrollLeft,
			top: o.scrollTop
		};
		o.scrollLeft = i.left - n, o.scrollTop = i.top - r, f += i.left - o.scrollLeft, p += i.top - o.scrollTop;
	}, ne = () => {
		window.clearTimeout(v), v = window.setTimeout(() => {
			h && (h = !1, x?.(), x = null, m = null, t.rest?.()), te();
		}, K.idleMs);
	}, M = () => {
		let e = A();
		if (n.telemetry.tick(lr.inputSample), !e) return;
		let r = {
			left: D(),
			top: k()
		};
		(r.left !== y.left || r.top !== y.top) && (y = r, n.telemetry.tick(lr.inputUnique), h ? t.coast?.(e) : t.move(e));
	}, N = (e) => {
		window.clearTimeout(v), h = !1, m || te(!0), w = e.y, m = {
			x: e.x,
			y: e.y,
			left: D(),
			top: k()
		}, y = {
			left: m.left,
			top: m.top
		}, x ??= n.addSampler(M), n.wake();
	}, re = (e, n) => {
		S && (S = !1, e && M(), t.up(e, e && n ? ie(n) : void 0), e && t.coast ? (h = !0, ne()) : (m = null, x?.(), x = null, ii(o, K.haltFrames), ne()));
	}, ie = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	o.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || S) return;
		let n = ie(e);
		t.down(n) && (S = !0, N(n));
	}, { signal: l.signal });
	let F = (e) => {
		g = e.targetTouches.length;
		let t = Array.from(e.changedTouches ?? []).find((e) => e.identifier === _);
		(t || g === 0) && (_ = void 0, I = !1, R(), re(e.type === "touchend", t), ne());
	}, ae = 0, I = !1, L = (e) => {
		!e.cancelable || e.targetTouches.length > 1 || (e.preventDefault(), I = !0);
	}, R = () => {
		window.clearTimeout(ae), o.addEventListener("touchstart", L, {
			passive: !1,
			signal: l.signal
		}), ae = window.setTimeout(() => o.removeEventListener("touchstart", L), ni);
	};
	o.addEventListener("touchmove", (e) => {
		let n = S ? e.targetTouches[0] : void 0;
		if (n) {
			if (i && (w = ie(n).y, T && C)) {
				let t = ee(n.clientX - C.x, n.clientY - C.y, e.timeStamp - C.at);
				if (t && (T = !1), t === "scroll" && !I) return re(!1);
			}
			!I && !T && C && D() === y.left && k() === y.top && Math.hypot(n.clientX - C.x, n.clientY - C.y) > ri && (E += 1) > 2 && (I = !0), I && t.move(ie(n));
		}
	}, u), o.addEventListener("touchstart", (e) => {
		let t = e.targetTouches[0];
		g || (_ = t?.identifier, T = i, E = 0, C = t ? {
			x: t.clientX,
			y: t.clientY,
			at: e.timeStamp
		} : null), g = e.targetTouches.length, n.wake();
	}, u), o.addEventListener("touchend", F, u), o.addEventListener("touchcancel", F, u), o.addEventListener("scroll", () => {
		ne(), n.wake();
	}, u), o.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: l.signal });
	let oe = typeof ResizeObserver < "u" ? new ResizeObserver(j) : null;
	oe?.observe(e);
	let se = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, z = () => {
		se?.removeEventListener?.("change", z), se = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, se?.addEventListener?.("change", z), j();
	};
	return se?.addEventListener?.("change", z), j(), te(!0), {
		element: a,
		get active() {
			return S;
		},
		destroy() {
			l.abort(), oe?.disconnect(), se?.removeEventListener?.("change", z), window.clearTimeout(v), x?.(), a.remove();
		}
	};
}
// src/scene/tripwire.ts
var oi = 4, si = [.05, .95];
function ci(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = c, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (si[0] ?? 0) || e.intersectionRatio >= (si[1] ?? 1)) && (n = !1, e());
	}, { threshold: si });
	return r.observe(t), {
		arm() {
			let e = oi / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
// src/scene/pacer.ts
var q = {
	displayHz: 120,
	samplesPerFrame: 2,
	afterVsyncMs: -1,
	showAfterMs: 3,
	slackMs: 1.5,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, li = 1e3 / q.displayHz - 1e3 / q.displayHz / q.samplesPerFrame / 2, J = 1e3 / q.displayHz, ui = J / q.samplesPerFrame;
function di() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * J + q.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % J) / J;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + q.slackMs) / J) * J;
		},
		sampleAfter(e) {
			let t = n();
			return t + Math.ceil((e - t) / ui) * ui;
		},
		sampleBefore(e) {
			let t = n();
			return t + Math.floor((e - t) / ui) * ui;
		}
	};
}
function ea(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = -1e400, d = !1, f = 0, p = -1e400, m = performance.now(), h = -1e400, g = !1, _ = !1, v = {
		active: !1,
		pinned: !1,
		frame: 0,
		hold: 0
	}, y = di(), b = (e) => {
		v.active && !a && (y.see(e), v.frame = requestAnimationFrame(b));
	}, x = () => {
		window.clearTimeout(v.hold), cancelAnimationFrame(v.frame), n?.rest(), v.active = !1;
	}, S = () => {
		t && !a && (window.clearTimeout(v.hold), v.active || (v.active = !0, n?.start(), v.frame = requestAnimationFrame(b)));
	}, C = () => {
		v.active && !v.pinned && (window.clearTimeout(v.hold), v.hold = window.setTimeout(x, q.holdMs));
	}, w = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), D?.arm(), C();
	}, T = (n, i = !1) => {
		if (s = 0, a || !o) return;
		let c = n ?? (t ? y.frameAt(performance.now()) : performance.now());
		if (e.sample(c), !i) {
			if (g && c - p < li && c - m < li) {
				E();
				return;
			}
			if (!g && !_ && c - h < li && c - f <= q.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, q.stepCapFrames / q.displayHz);
		if (l && (i || c - p >= li) && e.inFlight() < q.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(lr.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(lr.gap, c - t)), f = c;
		} else l && c - m >= li ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > q.parkAfterMs ? w() : E();
	}, E = () => {
		a || (i ? d || (d = !0, i.port2.postMessage(0)) : s = requestAnimationFrame(T));
	};
	i && (i.port1.addEventListener("message", () => {
		if (d = !1, a || !o) return;
		let e = performance.now(), t = y.sampleAfter(u + ui / 2);
		l(), t <= e ? (u = y.sampleBefore(e), T()) : (u = t, c = window.setTimeout(() => {
			c = 0, T();
		}, Math.max(0, u - e)));
	}), i.port1.start());
	let D = ci(() => k.wake()), O = () => {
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
function ta(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function na(e, t, n) {
	return h([
		ta(e.borderTopLeftRadius, t, n),
		ta(e.borderTopRightRadius, t, n),
		ta(e.borderBottomRightRadius, t, n),
		ta(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
var ra = /* @__PURE__ */ new WeakMap();
function ia(e) {
	let t = ra.get(e);
	return t || (t = getComputedStyle(e), ra.set(e, t)), t;
}
var aa = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function oa(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * aa(n ?? ia(e));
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
		s *= aa(e === 0 && n ? n : ia(r)), t.set(r, s);
	}
	return s;
}
function sa(e, t, n, r, i, o, s = 0) {
	let c = (t.width > 0 ? e.width / t.width : 1) || 1, l = (t.height > 0 ? e.height / t.height : 1) || 1, [u, d, f, p] = n, m = -p, h = -u, g = t.width + d, _ = t.height + f, v = i >= .5 ? i + .5 : 0, y = v > 0 ? 2.5 * v + Math.max(4, v) + 2 : 0;
	for (let e of r) {
		let t = e.rect, n = a(e) + y;
		m = Math.min(m, t.x - n), h = Math.min(h, t.y - n), g = Math.max(g, t.x + t.width + n), _ = Math.max(_, t.y + t.height + n);
	}
	return e.x + m * c - 1 < o.width + s && e.x + g * c + 1 > -s && e.y + h * l - 1 < o.height + s && e.y + _ * l + 1 > -s;
}
function ca(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var la = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function ua(e) {
	for (let t of la) e.style[t] = "";
}
function da(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function eo(e, t, n, r) {
	let i = e?.axis ?? (t.width >= t.height ? "width" : "height"), a = t[i];
	if (e && e.length >= a && e.length <= 4 * a + 256) return e;
	let o = Math.ceil(Math.max(1.25 * a, Math.min(2 * a, n[i])) / 32) * 32;
	return o <= r ? {
		axis: i,
		length: o
	} : null;
}
function to(e, t, n, r, i = null) {
	let a = (t, n) => Math.abs(e.width - t) <= 1 && Math.abs(e.height - n) <= 1, o = t.findLastIndex(({ pixels: e }) => a(e.width, e.height)), { width: s, height: c } = e.style;
	return o >= 0 || (i ? a(i.width, i.height) : a(parseFloat(s) * r, parseFloat(c) * r)) ? o : t.findLastIndex(({ frame: e }) => e <= n);
}
function no(e, t, n) {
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
var ro = /* @__PURE__ */ new WeakMap();
function io(e, t) {
	let n = ro.get(e);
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
		}, ro.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), ro.delete(e));
		}
	};
}
var ao = -3 * Math.PI / 4;
function oo(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return ao;
}
function so(e, t, n, r = .09) {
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
var co = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), lo = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], uo = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, Y = (e, t) => {
	let n = t ? "cover" : "";
	e.style.objectFit !== n && (e.style.objectFit = n, e.style.objectPosition = t ? "0 0" : "");
}, es = (e, t) => {
	Y(e, t.crop), e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, ts = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, ns = {}, rs = 300, is = .6, as = 320, os = 220, ss = 200, cs = 600, ls = 800, us = 7, ds = 24, ec = 120, tc = (e) => !e || e[3] === 0, nc = /var\(|currentcolor|light-dark\(|color-mix\(/i, rc = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]", ic = 3, ac = (e, t) => t && !e.matches(rc), X = { matches: !1 }, oc = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? X : X, sc = (e, t, n) => e ? ct(o(e, t, n ?? void 0)) : null, cc = null;
function lc(e, t) {
	cc = {
		createRenderClient: e,
		createCapture: t
	};
}
function uc(a = {}) {
	let s = a.root ?? document.body, c = s.ownerDocument;
	F(c);
	let d = ae(), f = ti({ enabled: a.telemetry ?? !1 });
	f.mark("liquid-glass:scene");
	let p = oc("(prefers-color-scheme: dark)"), h = oc("(prefers-reduced-motion: reduce)"), g = oc("(pointer: fine)"), _ = a.toneFlips ?? "auto", v = a.platform ?? "auto", b = () => v === "auto" ? !d && g.matches ? "mac" : "ios" : v, C = () => s.setAttribute("data-lg-platform", b());
	C();
	let D = oc("(pointer: coarse)"), O = a.appearance ?? "auto", k = a.material ?? "regular", A = a.tintAmount, j = a.backdrop, ee = a.adaptive ?? !0, te = a.specular ?? !1, ne = (e) => e.options.specular ?? te, M = () => O === "auto" ? p.matches ? "dark" : "light" : O, N = (e) => e.options.appearance ?? M(), P = (e) => (_ === !0 || b() === "mac") && (e.options.adaptive ?? ee), L = (e) => _ === !0 && (e.options.material ?? k) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && function(e, t, n) {
		return !n && Math.min(e, t) <= tn;
	}(e.size.width, e.size.height, !!e.options.floating), R = 0, oe = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === R)) return n;
		let r = nc.test(t), i = o(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = ct(i), n.frame = R, n;
	}, se = (e) => ({
		kind: e.options.material ?? k,
		appearance: N(e),
		flips: L(e),
		dims: _ === !0,
		tintTone: oe(e).tone
	}), z = null, le = (e = !1) => {
		if (U || H || !X) return;
		let t = tt();
		z && t.every((e, t) => e === z?.[t]) && !e || (z = t, X.setBackdrop(t));
	}, ue = [], de = null, tt = () => {
		let e = null;
		if (j && de?.option === j ? e = de.color : j && (e = o(j, s), nc.test(j) || (de = {
			option: j,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = s; e; e = e.parentElement, t += 1) {
			let r = ue[t];
			r?.node !== e && (ue.length = t, r = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, ue.push(r));
			let i = r.style.backgroundColor;
			i !== r.text && (r.text = i, r.color = n(i));
			let a = r.color;
			if (a && !tc(a)) return a;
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
	}, B = /* @__PURE__ */ new Map(), nt = /* @__PURE__ */ new Map(), rt = [], it = [], ot = (e) => {
		let t = rt;
		t.length = 0;
		for (let n of B.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && P(n) && !e(n) && (oe(n).tone || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (nt.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = nt, r = it, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= ds && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= ds, a = (e, t) => (e.options.material ?? k) === (t.options.material ?? k) && N(e) === N(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > ds) break;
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
	}, st = /* @__PURE__ */ new Map(), lt = /* @__PURE__ */ new Set(), ut = 1, V = 0, H = !1, U = null, dt = !0, W = !0, en = !1, an = 0, on = window.scrollX, sn = window.scrollY, cn = () => {
		let e = window.scrollX, t = window.scrollY;
		return e === on && t === sn ? !1 : (an += Math.abs(e - on) + Math.abs(t - sn), on = e, sn = t, !0);
	}, ln = !0, tr = !0, nr = !0, sr = "", G = !1, ur = !1, dr = !1, ei = 0, ni = window.innerWidth, ri = window.innerHeight, K = !1, ii = -1e400, oi = -1e400, si = typeof CSS < "u" && !!CSS.supports && (CSS.supports("backdrop-filter", "blur(1px)") || CSS.supports("-webkit-backdrop-filter", "blur(1px)")), ci = -1e400, li = -1e400, J = /* @__PURE__ */ new Float32Array(), ui = !1, di = [], ta = 0, ra = 0, ia = /* @__PURE__ */ new Set(), aa = (e = !1) => e && !d, la = -1e400, ro = () => {
		ta = 0, !H && !U && f.mark("liquid-glass:drawn");
		let e = di.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, Y = null, X = null, uc = null, nl = /* @__PURE__ */ new Set(), Z = null, rl = null, il = /* @__PURE__ */ new Map(), Q = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? B.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => B.keys(),
		surfaceRect(e) {
			if (!dr) return null;
			let t = e instanceof HTMLElement ? B.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : ts : null;
		},
		scriptedAnimations: () => s.getRootNode() === c ? eu.scriptedAnimations() : null,
		onScrolled(e) {
			ci = performance.now(), e ? en = !0 : W = !0, $.requestFrame();
		},
		send(e, t) {
			if (Y) Y.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => G || ur || eu.active,
		telemetry: f
	}, al = (e, t) => {
		if (!(H || U)) {
			f.mark("liquid-glass:engine"), uc = t, Y = e({
				desynchronized: I(),
				telemetry: f,
				onError: (e) => queueMicrotask(() => cp(e)),
				onLost: () => {
					ru(), ta = 0;
					for (let e of B.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", ac(e.element, e.options.body));
				},
				onReady: () => {
					H || U || (dt = !0, tu.drawNow());
				}
			}), Z = Y.onPresented(du), rl = Y.onBackdrop((e) => {
				f.mark("liquid-glass:first-reading"), R += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = il.get(t.id);
					e && (e.adapt = un(e.adapt, se(e), rn(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = nt.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : er(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = dn(e.adapt, se(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of B.values()) Y.attach(e.id, e.canvas, aa(e.options.roomy));
			z = tt(), X = uc(s, Q, { backdrop: z });
			for (let e of nl) e.stop = X.addSource(e.element);
			dt = !0, W = !0, ln = !0, nr = !0, sr = "", Y.inFlight() < 2 && tu.drawNow();
		}
	}, ol = !1, sl = () => {
		ol || H || U || (ol = !0, queueMicrotask(() => {
			ol = !1, !H && !U && dt && Y && X && Y.inFlight() < 2 && tu.drawNow();
		}));
	}, cl = d ? cr(c.body) : null, ll = d && c.defaultView ? y(c.defaultView, (e) => {
		H || U || e.closest("[data-lg-ignore]") || (W = !0, $.invalidate(e));
	}) : S, ul = NaN, dl = d ? c.createElement("div") : null;
	dl && (dl.className = re, dl.setAttribute("aria-hidden", "true"), dl.setAttribute("data-lg-ignore", ""), c.body.append(dl));
	let eu = e(c, () => {
		W = !0, $.requestFrame();
	}), tu = ea({
		gesture: d,
		boost: cl,
		telemetry: f,
		sample() {
			for (let e of lt) e();
		},
		wants(e) {
			if (U) return {
				draw: dt || G,
				awake: K
			};
			let t = eu.peek();
			(dt || G || t) && (W || en || ur || t) ? ui = !0 : d || K || e - li >= 80 ? (li = e, ui = !1, X?.scrolledFrom(J) && (dt = !0, cn() ? en = !0 : W = !0, ci = e)) : ui = !0;
			let n = dt || G || t || eu.check(!0);
			return {
				draw: n,
				awake: n || K || e - ci < ec
			};
		},
		inFlight: () => Y?.inFlight() ?? 0,
		draw: (e, t) => op(e, t),
		step(e, t) {
			np(e, t), dt = !0;
		},
		park() {
			G = !1, ur = !1;
		}
	}), nu = 0, ru = () => {
		nu &&= (cancelAnimationFrame(nu), 0);
	}, iu = () => {
		if (nu = 0, H || U) return;
		let e = !1, t = D.matches ? 40 : 12;
		for (let n of B.values()) {
			n.enterFrom > 0 && ra >= n.enterFrom ? (n.enterPolls += 1, !su(n) && n.enterPolls < 12 && (e = !0)) : ou(n) && (n.labelsPolls += 1, su(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : to(i, a, ra, window.devicePixelRatio || 1, n.cropped);
			if (o >= 0) {
				let e = a[o];
				es(i, e), n.cropped = e.crop ? e.pixels : null, a.splice(0, o + 1), r.polls = 0;
			}
			a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? nu = requestAnimationFrame(iu) : ta !== 0 && ra >= ta && ro();
	}, au = () => {
		if (!Y || !X || G || eu.active || !X.settled()) return !1;
		for (let e of B.values()) if (e.pendingGeometry || d && u.has(e.element)) return !1;
		for (let e of B.values()) if (e.visible && !e.culled && P(e) && e.adapt.shown === null) return !1;
		return !0;
	}, ou = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && ra >= e.labelsFrom && e.labelsPolls < us && D.matches;
	function su(e) {
		if (e.enterFrom > 0 && ra >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1 || e.options.labelsInGlass && e.enterPolls === 0) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && X?.invalidate(e.element);
		}
		return !ou(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && ra >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function cu(e, t, n, r, i, a) {
		let o = i.filter(({ role: e }) => e === "body").length;
		if (t && si && e.host === "child" && e.enterFrom === -1 && e.pendingGeometry === null && (!e.surfaceParent || e.surfaceParent.riding !== !1) && e.options.body && o === 1 && i.every(({ role: e }) => e === "body" || e === "pill")) {
			if (e.landing = 0, e.slowedAt = 0, e.riding === !1) {
				e.riding = V + (n ? 1 : 2);
				let { style: t } = e.element, i = e.radii.map((e) => `${e}px`).join(" ");
				sf.push(() => {
					let n = e.surfaceParent ? "none" : at(c, r);
					t.setProperty("--_lg-ride-filter", n), t.setProperty("--_lg-ride-radius", i), e.element.setAttribute("data-lg-riding", "");
				});
			}
			return +(V + 1 >= e.riding);
		}
		if (e.riding === !1) return 0;
		e.slowedAt ||= a;
		let s = i.length && e.host === "child" ? (a - e.slowedAt) / os : 1;
		return s < 1 ? (G = !0, 1 - s * s * (3 - 2 * s) || 1) : (e.riding = !1, e.slowedAt = 0, e.landing = V + 1, 0);
	}
	function lu(e) {
		(e.riding !== !1 || e.landing) && (e.riding = !1, e.slowedAt = 0, e.landing = 0, sf.push(() => e.element.removeAttribute("data-lg-riding")));
	}
	function uu(e) {
		for (let t of B.values()) {
			let { landing: n } = t;
			!n || e < n || requestAnimationFrame(() => requestAnimationFrame(() => {
				t.landing === n && (t.landing = 0, t.element.removeAttribute("data-lg-riding"));
			}));
		}
	}
	function du(e) {
		uu(e), f.mark("liquid-glass:first-present"), ra = e;
		for (let e of ia) e();
		for (let e of B.values()) !su(e) && (e.enterPolls < 12 || ou(e)) && !nu && (nu = requestAnimationFrame(iu));
		ta !== 0 && e >= ta && !nu && ro();
	}
	let ed = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), td = new MutationObserver((e) => {
		let n = !1, r = !1, a = /* @__PURE__ */ new Set();
		for (let i of e) {
			if (ed(i.target) || ie(i)) continue;
			if (i.attributeName === "data-lg-press" && i.target instanceof HTMLElement) {
				let e = B.get(i.target);
				e && (ln = !0, e.styleDirty = !0, n = !0);
				continue;
			}
			if (i.type === "attributes" && (i.attributeName?.startsWith("data-lg-") ?? !1) || d && i.attributeName === "style" && i.target instanceof HTMLElement && (i.target.hasAttribute("data-lg-slider-fill") || i.target.hasAttribute("data-lg-slider-track")) && t(i.oldValue, i.target.getAttribute("style"))) continue;
			n = !0;
			let e = i.target;
			if (i.type === "childList") ei += 1, ln = !0, r = !0;
			else if (e instanceof HTMLElement) {
				if (i.attributeName === "style" && t(i.oldValue, e.getAttribute("style"))) continue;
				ei += 1;
				let n = B.get(e);
				n ? (n.cssRadii = null, n.styleDirty = !0) : i.attributeName === "style" || (i.attributeName?.startsWith("aria-value") ?? !1) ? r || a.add(e) : !r && e.querySelector("[data-lg-surface]") && (ln = !0, r = !0);
			} else ei += 1;
		}
		if (n) {
			if (eu.hint(), r) for (let e of B.values()) e.styleDirty = !0;
			else for (let e of a) {
				let t = !1;
				for (let n of B.values()) e.contains(n.element) && (t = n.styleDirty = !0);
				t && !ln && (ln = i(e, B.keys()));
			}
			W = !0, $.requestFrame();
		}
	});
	td.observe(s, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let nd = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		ei += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? B.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, nf(e, (e) => e()));
		}
		W = !0, $.requestFrame();
	}) : null;
	nd?.observe(s);
	let rd = s.getBoundingClientRect().width, id = new MutationObserver(() => {
		let { width: e } = s.getBoundingClientRect();
		e !== rd && X?.invalidate(), rd = e, ei += 1, W = !0, $.requestFrame();
	});
	for (let e = s.parentElement; e; e = e.parentElement) id.observe(e, { attributes: !0 });
	let ad = new AbortController(), od = {
		passive: !0,
		capture: !0,
		signal: ad.signal
	}, sd = (e) => {
		E(e) || (ei += 1, ci = performance.now(), e.target === c ? en = !0 : W = !0, $.requestFrame());
	};
	window.addEventListener("scroll", sd, od);
	let cd = () => {
		ei += 1;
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
	]) window.addEventListener(e, cd, od);
	window.addEventListener("resize", sd, od), window.visualViewport?.addEventListener("resize", sd, od), window.visualViewport?.addEventListener("scroll", sd, od), window.addEventListener("touchstart", () => {
		K = !0, tu.pin(!0), tu.wake();
	}, od);
	let ld = (e) => {
		e.touches.length > 0 || (K = !1, tu.pin(!1), tu.wake());
	};
	window.addEventListener("touchend", ld, od), window.addEventListener("touchcancel", ld, od);
	let ud = () => {
		if (O === "auto") {
			for (let e of B.values()) e.element.setAttribute("data-lg-appearance", N(e));
			tr = !0, $.requestFrame();
		}
	};
	p.addEventListener?.("change", ud);
	let dd = () => {
		if (v === "auto") {
			C();
			for (let e of B.values()) e.material = null;
			tr = !0, $.requestFrame();
		}
	};
	g.addEventListener?.("change", dd);
	let ef = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= na(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : w(e.options.radius, n);
	}, tf = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== ei;
		if (o && (e.visibilityChecked = ei), !function(e, t) {
			return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
				visibilityProperty: !0,
				contentVisibilityAuto: !0
			}));
		}(o ? n : ns, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let s = e.measured;
		e.visible = !0;
		let c = r !== e.size.width || i !== e.size.height;
		if (c) {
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
		let f = e.border;
		(f.left !== n.clientLeft || f.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		});
		let p = d ? u.get(n) : void 0, h = e.surfaceParent?.element, g = d && h ? u.get(h) : void 0;
		e.screen = p ?? (g && h ? l(n.getBoundingClientRect(), h.getBoundingClientRect(), g) : m(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = (a.overflowX !== "visible" || a.overflowY !== "visible") && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !D.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (D.matches || e.options.steady) && (c && nf(e, (e) => sf.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let _ = e.screen;
		e.place = null, e.farUntil = an + Math.max(-_.x - _.width, -_.y - _.height, _.x - ni, _.y - ri) - ls - e.reach;
		let v = rs + e.reach;
		if (e.opacity = _.x + _.width < -v || _.y + _.height < -v || _.x > ni + v || _.y > ri + v ? NaN : p ? 1 : oa(n, t, a), c || !s || e.options.radius === null) {
			let t = ef(e, a);
			(c || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, nf = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!D.matches && !e.options.steady || e.host !== "child" || !e.placed || e.kept && !e.pendingGeometry) {
			e.kept && (e.offset = {
				left: r.offsetLeft,
				top: r.offsetTop
			});
			return;
		}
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
	}, rf = (e) => {
		let t = e.options.material ?? k, n = N(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = oe(e).rgba, { floating: o, solid: s, dim: c, overhang: l, lensHeight: u, shadowLift: d } = e.options, f = !!o && e.element.hasAttribute("inert") && e.element.matches(rc), p = P(e), { mix: m, shown: h, tone: g, labels: v } = e.adapt, y = p && (t !== "clear" || _ === !0) ? h : null, x = p && L(e.adaptParent ?? e), S = e.materialInputs, C = S.kind === t && S.tintAmount === A && S.look === n && S.width === r && S.height === i && lo(S.tint, a) && S.floating === o && S.solid === s && S.dim === c && S.exiting === f && S.flipping === x && S.mix === m && (S.levels === y || S.levels !== null && y !== null && S.levels.luma === y.luma && S.levels.contrast === y.contrast && S.levels.bright === y.bright && S.levels.detail === y.detail) && S.tone === g && S.adapts === p && S.labels === v && S.shadowLift === d;
		if (e.material && C) return e.material;
		S.kind = t, S.tintAmount = A, S.look = n, S.width = r, S.height = i, S.tint = a, S.floating = o, S.solid = s, S.dim = c, S.exiting = f, S.flipping = x, S.mix = m, S.levels = y, S.tone = g, S.adapts = p, S.labels = v, S.shadowLift = d;
		let w = y ? `${y.luma.toFixed(3)},${y.contrast.toFixed(3)},${y.bright.toFixed(3)},${y.detail.toFixed(3)}` : "", T = `${t}|${String(A)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${s}|${c}|${b()}|${f}|${x ? m.toFixed(3) : ""}|${w}|${g}|${p ? v.toFixed(3) : ""}|${d.toFixed(3)}`;
		if (!e.material || T !== e.materialKey) {
			let h = (e) => ce({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				solid: s,
				dim: c,
				touch: b() === "ios",
				tintAmount: A,
				shadowLift: d
			}), _ = x ? ir(h("light"), h("dark"), m) : h(n), S = or(_, y, g, p ? v : void 0);
			e.material = f ? {
				...S,
				shadow: null
			} : S, e.materialKey = T, e.options.shadowLift > 0 && (e.lifted = !0);
			let C = e.lifted ? ce({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: A
			}) : _, w = p ? or(C, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, g) : C;
			e.reach = e.options.bleed ?? et(w, u) + Math.ceil(l);
		}
		return e.material;
	}, af = (e) => {
		let t = rf(e), { become: n } = e.options, r = n && n.amount > 0 ? B.get(n.element) : void 0;
		if (!n || !r) return t;
		let i = rf(r), a = e.becoming;
		return (a?.base !== t || a.other !== i || a.amount !== n.amount) && (e.becoming = {
			base: t,
			other: i,
			amount: n.amount,
			material: ar(t, i, n.amount)
		}), e.becoming.material;
	}, of = (e) => {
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
	}, sf = [], cf = 0, lf = 0, uf = null, df = !1, ep = 1 / 60, tp = () => {
		let e = !1;
		for (let t of B.values()) if (ne(t)) {
			e = !0;
			break;
		}
		e && !uf ? uf = io(window, () => $.requestFrame()) : !e && uf && (uf.release(), uf = null);
	}, np = (e, t) => {
		let n = !1, r = !1;
		ul = e;
		for (let i of [!0, !1]) for (let [a, o] of st) if (o === i) try {
			a(e, t) && (n = !0, o && (ur = r = !0));
		} catch (e) {
			console.error(e);
		}
		return ul = NaN, G = n, ur = r, {
			moving: n,
			layoutMoving: r
		};
	}, rp = /* @__PURE__ */ new Map(), ip = /* @__PURE__ */ new Set(), ap = [
		0,
		0,
		0,
		0
	], op = (e, t) => {
		ep = t, R += 1, df = !1;
		let n = !1;
		for (let e of B.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			rp.clear();
			for (let e of B.values()) e.measured || tf(e, rp);
			rp.clear();
		}
		let i = ur, a = np(e, t);
		if (dt = !1, U || H || !Y || !X) return !1;
		if (ln) {
			ln = !1, tr = !0;
			let e = r([...B.keys()].filter((e) => e.isConnected));
			for (let t of B.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? B.get(n) : void 0) ?? null;
			}
		}
		if (nr) {
			nr = !1;
			let e = el(B.values()), t = e.join();
			t !== sr && (sr = t, Y.prepare(e));
		}
		let o = eu.peek() || !(W || en || i || a.layoutMoving) && eu.active;
		o && (ei += 1);
		let s = W || i || a.layoutMoving || o, l = s || en;
		W = en = !1, cn();
		let u = (e) => !s && e.measured && !e.styleDirty && an < e.farUntil, p = rp;
		p.clear();
		let m = !1;
		f.time(lr.measure, () => {
			for (let e of B.values()) !l && e.measured || u(e) || (tf(e, p), m = !0);
		});
		let g = (e) => {
			let t = e.surfaceParent;
			return t?.visible && P(t) ? t : null;
		};
		(m || tr) && (tr = !1, ot(g));
		let _ = ip;
		_.clear();
		let v = (e) => {
			if (_.has(e)) return;
			_.add(e);
			let n = nt.get(e)?.[0];
			e.adaptParent = g(e) ?? (n && n !== e ? n : null), e.adaptParent && v(e.adaptParent);
			let r = se(e), i = r.tintTone ?? r.appearance;
			if (!P(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...nn(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = rr(e.adapt, r, t, h.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (G = !0);
			}
			let a = P(e) ? e.adapt.tone : i, o = P(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, sf.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), X?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, sf.push(() => {
				e.element.setAttribute("data-lg-tone", a), X?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of B.values()) e.visible && v(e);
		le(), dr = !0;
		try {
			X.flush();
		} catch (e) {
			return sf.length = 0, cp(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			dr = !1;
		}
		f.mark("liquid-glass:first-capture");
		let y = X.scrollDeltas();
		li = e, ui && !tl(y, J) && (ci = e, l || (cn() ? en = !0 : W = !0, $.requestFrame())), ui = !1;
		let b = 0;
		if (y.length === J.length) for (let e = 0; e < y.length; e += 3) y[e] === J[e] && (b = Math.max(b, Math.abs(y[e + 1] - J[e + 1]), Math.abs(y[e + 2] - J[e + 2])));
		let x = b / Math.max(4, e - ii), S = e - ii > 30;
		ii = e, x > (S || e < oi ? is / 5 : is) && (oi = e + as);
		let C = e < oi;
		C && (G = !0), J = y;
		let w = [], T = [], E = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (E.width !== ni) for (let e of B.values()) e.room = null;
		ni = E.width, ri = E.height;
		let D = c.documentElement, O = D.scrollWidth - D.clientWidth <= cf + 1, k = D.scrollHeight - D.clientHeight <= lf + 1, A = 0, j = 0;
		for (let t of B.values()) {
			let n = t.element.hasAttribute("data-lg-hidden");
			if (!t.visible || n) {
				lu(t), (n || t.host === "sibling") && t.canvas.style.display !== "none" && (sf.push(() => t.canvas.style.display = "none"), t.placed = null);
				continue;
			}
			let r = t.surfaceParent, i = d && !!r && r.element.hasAttribute("data-lg-revealing");
			if (i && t.enterFrom === 0) {
				let e = V + 1 - Math.max(la, r.enterFrom);
				if (r.enterFrom === 0 || e < ic) continue;
				la = V + 1;
			}
			if (i && t.placed && !t.pendingGeometry && t.sentShapes === t.shapes && !t.culled && (t.enterFrom === -1 || t.enterFrom > 0 && t.enterPolls < 2)) {
				T.push({
					id: t.id,
					screen: t.screen,
					size: t.size
				});
				continue;
			}
			if (t.culled && u(t)) {
				T.push(t.place ??= {
					id: t.id,
					screen: t.screen,
					size: t.size
				});
				continue;
			}
			let a = af(t);
			if (ne(t)) {
				let e = t.screen, n = so(t.lightAngle, oo(uf?.light ?? {}, e.x + e.width / 2, e.y + e.height / 2), ep);
				t.lightAngle = n.angle, n.moving && (df = !0);
				let r = Math.round(n.angle * 1e3) / 1e3, i = t.specular;
				i && i.base === a && i.material.lightAngle === r || (i = t.specular = {
					base: a,
					material: {
						...a,
						lightAngle: r
					}
				}), a = i.material;
			}
			let o = t.reach, s = t.size.width > 0 ? t.screen.width / t.size.width : 1, c = t.size.height > 0 ? t.screen.height / t.size.height : 1, l = o, f = o;
			if (t.style?.position !== "fixed") {
				let e = (D.clientWidth - (t.screen.x + t.screen.width)) / (s || 1);
				O && (l = Math.min(o, Math.max(0, Math.floor(e)))), A = Math.max(A, (o - Math.max(0, e)) * s);
				let n = (D.clientHeight - (t.screen.y + t.screen.height)) / (c || 1);
				k && (f = Math.min(o, Math.max(0, Math.floor(n)))), j = Math.max(j, (o - Math.max(0, n)) * c);
			}
			let m = [
				o,
				l,
				f,
				o
			];
			t.room && (t.room.every((e, t) => e >= m[t] - 1) ? m = t.room : t.room = null);
			let h = m;
			if (t.options.roomy && t.host === "child" && !t.options.steady && !d) {
				if (t.kept = eo(t.kept, {
					width: t.size.width + 2 * o,
					height: t.size.height + 2 * o
				}, E, 8192 / E.dpr), t.kept) {
					let { axis: e, length: n } = t.kept;
					m = e === "width" ? [
						h[0],
						n - t.size.width - o,
						h[2],
						h[3]
					] : [
						h[0],
						h[1],
						n - t.size.height - o,
						h[3]
					];
				}
			} else t.kept = null;
			let g = t.bleed;
			m.some((e, t) => e !== g[t]) && (t.bleed = m);
			let _ = t.placedBleed;
			if (ap[0] = Math.max(t.bleed[0], _[0]), ap[1] = Math.max(t.bleed[1], _[1]), ap[2] = Math.max(t.bleed[2], _[2]), ap[3] = Math.max(t.bleed[3], _[3]), t.culled = t.pendingGeometry === null && !sa(t.screen, t.size, ap, of(t), a.frost, E, t.enterFrom !== -1 && e - ci < ss ? cs : 0), t.culled) {
				if (lu(t), t.host === "sibling" && t.canvas.style.display !== "none") sf.push(() => t.canvas.style.display = "none"), t.placed = null;
				else if (t.host === "child") {
					let { style: e } = t.canvas, n = an < t.farUntil;
					n !== (e.display === "none") && (n && (t.placed = null), sf.push(() => e.display = n ? "none" : ""));
				}
				T.push({
					id: t.id,
					screen: t.screen,
					size: t.size
				});
				continue;
			}
			t.enterFrom === 0 && (t.enterFrom = V + 1);
			let v = t.options.labelsInGlass && (!t.options.steady || t.labelsFrom > 0 || X.settled(t.id));
			v !== t.labelsShown && !t.labelsFrom && (t.labelsFrom = V + 1, t.labelsPolls = 0), Number.isNaN(t.opacity) && (t.opacity = oa(t.element, p)), t.placedBleed = t.bleed;
			let y = Number.isNaN(t.restX), x = !(Math.abs(t.screen.x - t.restX) >= .5) && !(Math.abs(t.screen.y - t.restY) >= .5);
			t.restX = t.screen.x, t.restY = t.screen.y, !x || y ? t.carriedAt = e : b > 2 && (t.stayed = e);
			let ee = t.stayed > t.carriedAt && e - t.carriedAt > 1e3, te = cu(t, C && ee, S, a, of(t), e), M = {
				id: t.id,
				rank: t.rank,
				screen: t.screen,
				size: t.size,
				opacity: t.opacity,
				bleed: t.bleed,
				labelsInGlass: v,
				through: te
			}, N = of(t);
			N !== t.sentShapes && (M.shapes = t.sentShapes = N), a !== t.sentMaterial && (M.material = t.sentMaterial = a), w.push(M);
			let { canvas: re, element: ie, host: P } = t, F = da(t.size, t.border, h, P, t.offset), ae = t.kept !== null, I = ae ? {
				width: t.size.width + t.bleed[1] + t.bleed[3],
				height: t.size.height + t.bleed[0] + t.bleed[2]
			} : {
				width: F.width,
				height: F.height
			}, L = t.style ? no(t.style, t.size, t.bleed) : null, R = t.placed, oe = R === null || R.left !== F.left || R.top !== F.top || R.width !== F.width || R.height !== F.height || R.picture.width !== I.width || R.picture.height !== I.height, se = ae && R !== null && R.left === F.left && R.top === F.top && R.picture.width === I.width && R.picture.height === I.height, z = P === "child" ? re.parentNode !== ie || ie.firstChild !== re : re.nextSibling !== ie;
			if (oe || R.host !== P || !uo(R.mirrored, L) || z) {
				let e = R !== null && !z && re.style.display !== "none";
				t.placed = {
					host: P,
					...F,
					picture: I,
					mirrored: L
				}, sf.push(() => {
					z && (ca(re, ie, P), P === "child" && ua(re)), L && Object.assign(re.style, L), re.style.display = "";
					let n = window.devicePixelRatio || 1, r = {
						width: Math.min(8192, Math.max(1, Math.ceil(I.width * n))),
						height: Math.min(8192, Math.max(1, Math.ceil(I.height * n)))
					}, i = t.pendingGeometry?.boxes;
					if (e && se && i?.length) {
						let { frame: e } = i.pop();
						i.push({
							...F,
							crop: ae,
							frame: e,
							pixels: r
						});
					} else if (e && oe && !se) {
						let e = t.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						e.boxes.length >= 12 && e.boxes.shift(), e.boxes.push({
							...F,
							crop: ae,
							frame: V,
							pixels: r
						}), nu ||= requestAnimationFrame(iu);
					} else t.pendingGeometry = null, es(re, {
						...F,
						crop: ae
					}), t.cropped = ae ? r : null;
				});
			}
		}
		cf = A, lf = j, V += 1, Y.frame({
			sequence: V,
			time: e,
			...d && { due: performance.timeOrigin + e + q.showAfterMs },
			viewport: E,
			scroll: y,
			surfaces: w,
			offscreen: T
		});
		for (let e of sf.splice(0)) e();
		return p.clear(), _.clear(), df && (G = !0), di.length && au() && (ta = V), !0;
	}, sp = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function cp(e) {
		if (!(U || H)) {
			U = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), ru(), X?.destroy(), X = null, Z?.(), rl?.(), Y?.dispose(), Y = null;
			for (let e of B.values()) sp(e);
			$.requestFrame(), ro();
		}
	}
	let $ = {
		root: s,
		telemetry: f,
		get material() {
			return k;
		},
		get appearance() {
			return M();
		},
		get reducedMotion() {
			return h.matches;
		},
		controllers: d,
		get platform() {
			return b();
		},
		get error() {
			return U;
		},
		addSurface: (e, t = {}) => {
			var n;
			let r = B.get(e);
			if (r) return r.handle.update(t), r.handle;
			let i = ut++, a = !dc.has(e.style.position) && getComputedStyle(e).position === "static", o = e.style.isolation, s = (n = e.ownerDocument.createElement("canvas"), n.width = n.height = 1, n.setAttribute("data-lg-canvas", ""), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", ""), n.tabIndex = -1, e.prepend(n), n);
			a && (e.style.position = "relative"), o || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), T(e, t), e.setAttribute("data-lg-appearance", t.appearance ?? M());
			let c = sc(t.tint ?? null, e) ?? t.appearance ?? M();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = co(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), e.hasAttribute("data-lg-fallback") && T(e, n), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, nr = !0), "floating" in t && (n.floating = t.floating ?? !1), "solid" in t && (n.solid = t.solid ?? 0), "dim" in t && (n.dim = t.dim ?? 0), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", N(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, nr = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!U || u.enterFrom !== -1 && ac(e, !0))), X?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "become" in t && (n.become = t.become ?? null), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, tp()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (u.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (D.matches || n.steady)), X?.invalidate(e)), u.material = null, u.shapes = null, tr = !0, $.requestFrame();
				},
				remove() {
					if (B.has(e)) {
						B.delete(e), nr = !0, tp(), il.delete(i), u.toneListeners.clear(), u.computedStyle = null, nd?.unobserve(e), !U && !H && Y?.detach(i), s.remove(), o || (e.style.isolation = ""), a && (e.style.position = ""), e.style.removeProperty("--_lg-fallback-radius"), e.style.removeProperty("--_lg-fallback-tint");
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
						ln = !0, H || X?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: i,
				element: e,
				canvas: s,
				options: {
					radius: t.radius ?? null,
					smoothing: co(t.smoothing),
					material: t.material ?? null,
					tint: t.tint ?? null,
					labelsInGlass: t.labelsInGlass ?? !1,
					bleed: t.bleed ?? null,
					overhang: t.overhang ?? 0,
					lensHeight: t.lensHeight ?? 0,
					floating: t.floating ?? !1,
					solid: t.solid ?? 0,
					dim: t.dim ?? 0,
					appearance: t.appearance ?? null,
					body: t.body ?? !0,
					adaptive: t.adaptive ?? null,
					shadowLift: t.shadowLift ?? 0,
					become: t.become ?? null,
					steady: t.steady ?? !1,
					roomy: t.roomy ?? !1,
					specular: t.specular ?? null
				},
				lightAngle: ao,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...nn(t.appearance ?? M()),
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
				radii: x({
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
				farUntil: -1e400,
				riding: !1,
				landing: 0,
				slowedAt: 0,
				restX: NaN,
				restY: NaN,
				carriedAt: -1e400,
				stayed: -1e400,
				place: null,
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
					dim: 0,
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
				kept: null,
				cropped: null,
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
			return B.set(e, u), tp(), il.set(i, u), nd?.observe(e, { box: "border-box" }), ln = !0, nr = !0, U ? sp(u) : (ac(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), Y?.attach(i, s, aa(t.roomy)), X?.invalidate(e)), $.requestFrame(), Y && X && sl(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? B.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return st.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				st.delete(e);
			};
		},
		addSource(e) {
			if (X) return X.addSource(e);
			if (H || U) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return nl.add(t), () => {
				nl.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			d && e instanceof HTMLElement && B.has(e) && (W = !0), X?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			H || (dt = !0, tu.wake());
		},
		get layoutChanged() {
			return W || en || ur || eu.peek();
		},
		frameOf(e) {
			let t = B.get(e)?.pendingGeometry;
			return {
				next: V + 1,
				shown: t ? -1 : ra
			};
		},
		onShown(e) {
			return ia.add(e), () => ia.delete(e);
		},
		glide(e, t, n) {
			h.matches && ll !== S ? (ll.set(e, null, 0), S.set(e, t, 0)) : ll.set(e, t, Number.isNaN(ul) ? performance.now() : ul, n);
		},
		drawn() {
			return H || U ? Promise.resolve() : new Promise((e) => {
				di.push(e), V > 0 && ra >= V && au() ? ro() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (k = e.material), "tintAmount" in e && (A = e.tintAmount), e.appearance !== void 0 && (O = e.appearance), e.telemetry !== void 0 && f.setEnabled(e.telemetry), e.toneFlips !== void 0 && (_ = e.toneFlips), e.platform !== void 0 && (v = e.platform, C()), e.adaptive !== void 0 && (ee = e.adaptive), e.specular !== void 0 && (te = e.specular, tp());
			for (let e of B.values()) e.material = null, e.element.setAttribute("data-lg-appearance", N(e));
			tr = !0, e.backdrop !== j && "backdrop" in e && (j = e.backdrop, le(!0)), $.requestFrame();
		},
		createDragPad(e, t, n) {
			return d ? ai(e, t, {
				addSampler(e) {
					return lt.add(e), () => lt.delete(e);
				},
				wake: () => tu.wake(),
				telemetry: f
			}, n) : null;
		},
		destroy() {
			if (!H) {
				H = !0, ru(), ro();
				for (let e of B.values()) e.handle.remove();
				tu.destroy(), U || X?.destroy(), Z?.(), rl?.(), Y?.dispose(), td.disconnect(), id.disconnect(), nd?.disconnect(), eu.destroy(), ad.abort(), p.removeEventListener?.("change", ud), g.removeEventListener?.("change", dd), cl?.remove(), dl?.remove(), ll.destroy(), st.clear(), lt.clear(), nl.clear(), ue.length = 0, nt.clear(), sf.length = 0, rp.clear(), ip.clear(), il.clear();
			}
		}
	};
	return tu.wake(), cc ? al(cc.createRenderClient, cc.createCapture) : Promise.all([import("./client-j3HDT2H0.js"), import("./capture-CadX2kOS.js")]).then(([e, t]) => {
		lc(e.createRenderClient, t.createCapture), al(e.createRenderClient, t.createCapture);
	}, (e) => cp(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var dc = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function el(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function tl(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/constants.ts
var nl = {
	pullLimit: 32,
	actionLimit: 4
}, Z = {
	settle: {
		dampingRatio: .85,
		response: .4
	},
	catchUp: .03,
	maxSpeed: 1800,
	overshoot: 2,
	size: {
		dampingRatio: 1,
		response: .25
	},
	releaseDistance: 8,
	intent: 10
}, rl = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, il = {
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
}, Q = {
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
	catchUp: .03,
	pullLimit: 12,
	trackSqueeze: .068,
	stretch: .03,
	drift: .045,
	projection: .099,
	minimumProjection: 10
}, al = {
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
function ol(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : C((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : C((n - 44) / 116, 0, 1);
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
function sl(e, t = 0) {
	return ol(e, t).scale;
}
var cl = {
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
function ll(e) {
	let t = C((e - 122) / 48, 0, 1);
	return 1 - .9 * t * t * (3 - 2 * t);
}
function ul(e = {}) {
	let t = 0, n = 0, r = ol(t, n), i = !1, a = !1, o = !1, s = !1, c = {
		x: 0,
		y: 0
	}, l = 0, u = j(1), f = j(), m = j(), h = j(), v = j(), y = j(), b = {
		x: 0,
		y: 0
	}, x = [
		u,
		f,
		m,
		h,
		v,
		y
	], S = e.pullLimit ?? nl.pullLimit, w = () => e.reducedMotion?.() ?? !1;
	function T(i, a = c) {
		let o = i ? r.tracking : r.release;
		function s(e, t, n) {
			let i = e - t, a = C(e, 0, n) - C(t, 0, n);
			return Math.sign(i) * Math.min(S / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let l = s(a.x, c.x, t), d = s(a.y, c.y, n);
		p(u, i ? e.scale ?? r.scale : 1, o), p(f, l * t, o), p(m, d * n, o), p(h, Math.abs(l) - Math.abs(d), o), p(v, Number(i), {
			response: i ? .1 : .5,
			dampingRatio: 1
		});
	}
	return {
		get pressed() {
			return i;
		},
		get revision() {
			return l;
		},
		save() {
			let e = _(x), t = a;
			return () => {
				e(), a = t;
			};
		},
		size(e, a) {
			(t !== e || n !== a) && (l += 1, t = e, n = a, r = ol(e, a), i && !o && T(!0));
		},
		press(r, f = !1, p = !0) {
			if (o = f, s = p, l += 1, c = r ?? {
				x: t / 2,
				y: n / 2
			}, a = !1, i = !0, o) {
				let r = Math.max(t, n);
				for (let e of x) d(e, 0);
				d(u, w() ? 1 : e.scale ?? (r > 0 ? 1 + cl.growth / r : 1)), d(v, s ? -1 : 0), d(y, ll(r)), b = c;
			} else d(y, 0), b = c, T(!0);
		},
		move(e) {
			if (i) {
				if (o) {
					let r = e.x >= 0 && e.x < t && e.y >= 0 && e.y < n;
					l += 1, d(v, r && s ? -1 : 0), p(y, ll(Math.max(t, n)) * (r ? 1 : cl.away.share), cl.away.spring), b = {
						x: C(e.x, 0, t),
						y: C(e.y, 0, n)
					};
				} else b = {
					x: C(e.x, 0, t),
					y: C(e.y, 0, n)
				}, w() || (l += 1, T(!0, e));
			}
		},
		release() {
			i && (l += 1, i = !1, o ? (d(v, 0), p(u, 1, cl.release), p(y, 0, cl.fade)) : (a || w()) && T(!1));
		},
		advance(e) {
			if (o) {
				if (w()) for (let e of [u, y]) d(e, e.target);
				else for (let t of [u, y]) g(t, e);
				let r = u.value;
				return {
					body: M({
						x: t / 2,
						y: n / 2,
						width: t * r,
						height: n * r
					}),
					scale: r,
					light: v.value,
					glow: {
						...b,
						strength: y.value
					},
					moving: u.active || y.active
				};
			}
			if (w()) for (let e of x) d(e, e === u ? 1 : e === v ? Number(i) : 0);
			else {
				for (let t of x) g(t, e);
				!a && e > 0 && (a = !0, !i && v.target && T(!1));
			}
			if (!i && a) {
				let e = Math.max(t, n);
				for (let t of [
					f,
					m,
					u,
					h
				]) {
					let n = t === f || t === m ? 1 : e;
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && d(t, t.target);
				}
			}
			let r = u.value, s = Math.max(.01, r + h.value), c = Math.max(.01, r - h.value), l = M({
				x: t / 2 + f.value * s,
				y: n / 2 + m.value * c,
				width: t * s,
				height: n * c
			}), p = Math.min(t, n);
			return {
				body: l,
				scale: r,
				radiusScale: p > 0 ? Math.min(l.width, l.height) / p : 1,
				light: v.value,
				...v.value > 0 && { glow: {
					...b,
					strength: v.value
				} },
				moving: x.some((e) => e.active)
			};
		}
	};
}
var dl = (e, t) => [D("body", e.body, h(v(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	glow: e.glow?.strength ? e.glow : void 0,
	stretchLabels: !0
})], eu = .04;
function tu() {
	let e = NaN, t = NaN, n = 1e400, r = 0;
	return {
		get moving() {
			return r > 0;
		},
		reset() {
			e = t = NaN, n = 1e400, r = 0;
		},
		advance(i, a) {
			return Number.isNaN(e) && (e = t = i), a > 0 && (n += a, i !== t && (r = n > eu ? a : n, n = 0, t = i), r <= a * 1.5 ? (e = t, r = 0) : (e += (t - e) * a / r, r -= a)), e;
		}
	};
}
// src/motion/deform.ts
function nu(e, t, n) {
	let r = C(e, t, n), i = (n - t) / 10;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
var ru = 1 / 120;
function iu() {
	let e = j(1), t = j(1), n = j(), r = [
		e,
		t,
		n
	], i = null, a = 0, o = 0, s = !1, c = 0, l = null;
	function u() {
		i = l = null, s = !1, a = o = c = 0, d(e, 1), d(t, 1), d(n, 0);
	}
	function f(l, d, f, m) {
		if (f <= 0 || m <= 0) return u();
		c += l;
		let h = d + n.value * e.value;
		if (i === null || c > .05 + 1e-9) s = !1, i = h, a = o = c = 0;
		else if (c >= .4 / 120) {
			let e = i + .3 * (h - i), t = s ? .3 : 1, n = a + t * ((e - i) / c - a), r = (Math.abs(n) - Math.abs(a)) / c;
			o += t * (r - o), a = n, i = e, s = !0, c = 0;
		}
		for (let e of r) g(e, l);
		let _ = C((Math.min(f, m) - 37) / 33, 0, 1), v = 10 + 90 * _, y = .9 - .15 * _, b = 1.1 + .05 * _, x = Math.abs(o) < .001 ? 0 : o / (2e3 + 500 * _), S = Math.min(b, 1 + v / f), w = Math.max(y, 1 - v / m), T = nu(1 + x * (S - 1), Math.max(y, 1 - v / f), S), E = nu(1 + x * (w - 1), w, Math.min(b, 1 + v / m)), D = (1 - T) * f / 2 * (a < -.001 ? -1 : 1), O = {
			response: .444 + .056 * _,
			dampingRatio: .56 + .34 * _
		};
		for (let [r, i] of [
			[e, T],
			[t, E],
			[n, D]
		]) (r.target !== i || r.active) && p(r, i, O);
	}
	return {
		advance: function(e, t, n, r) {
			let i = l ?? t;
			l = t;
			let a = Math.max(1, Math.round(e / ru));
			for (let o = 1; o <= a; o += 1) f(e / a, i + (t - i) * o / a, n, r);
		},
		reset: u,
		save() {
			let e = _(r), t = {
				position: i,
				velocity: a,
				acceleration: o,
				sampled: s,
				elapsed: c,
				last: l
			};
			return () => {
				e(), {position: i, velocity: a, acceleration: o, sampled: s, elapsed: c, last: l} = t;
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
var au = {
	response: .25,
	dampingRatio: 1,
	impulse: 0
}, ou = {
	response: .27,
	dampingRatio: .625,
	impulse: .032
}, su = {
	response: .5,
	dampingRatio: .7,
	impulse: .016
}, cu = {
	response: .4,
	dampingRatio: 1,
	impulse: 0
}, lu = {
	slider: {
		duration: 150,
		ease: (e) => e * (2 - e)
	},
	switch: {
		duration: 200,
		ease: (e) => e * e * (3 - 2 * e)
	}
};
function uu(e, t, n) {
	let r = (t - e.target) * (2 * Math.PI / n.response) ** 2 * n.impulse;
	p(e, t, n, e.velocity + r);
}
function du(e) {
	let t = j(), n = j(), r = 0, i = 0, a = null, o = null, s = (e) => {
		if (!o) return 0;
		let { duration: t, ease: n } = lu[o.curve];
		return o.from + (o.to - o.from) * n(C((e - o.start) / t, 0, 1));
	};
	function c(e, i, c) {
		o = {
			curve: e,
			from: o ? s(c) : C(n.value, 0, 1),
			to: i,
			start: c
		}, a = null, r = Math.max(r, c), d(n, i), d(t, i);
	}
	let l = () => !!o && r < o.start + lu[o.curve].duration;
	function u(e) {
		let i = Math.max(0, e - r) / 1e3;
		g(t, i), g(n, i), r = Math.max(r, e);
	}
	function f(i) {
		o ? r = Math.max(r, i) : (a !== null && i >= a && (u(a), a = null, uu(t, 0, e ? su : au), uu(n, 0, cu)), u(i));
	}
	return {
		press(r, l) {
			if (f(r), i = r, l) return c(l, 1, r);
			o &&= (d(n, s(r)), d(t, s(r)), null), a = null, i = r, t.target !== 1 && (uu(t, 1, e ? ou : au), uu(n, 1, e ? ou : au));
		},
		release(e, n = !1) {
			if (o) return c(o.curve, 0, e);
			t.target === 1 && (a = n ? e : Math.max(e, i + 220)), f(e);
		},
		reset(e) {
			a = null, o = null, d(t, Number(e)), d(n, Number(e));
		},
		advance: f,
		save() {
			let e = _([t, n]), s = {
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
			return o ? 1 - (1 - s(r)) ** 1.35 : t.value;
		},
		get progress() {
			return o ? s(r) : C(n.value, 0, 1);
		},
		get clarity() {
			return o ? 1 - (1 - s(r)) ** 2.5 : void 0;
		},
		get moving() {
			return l() || a !== null || t.active || n.active;
		}
	};
}
// src/motion/lens.ts
function ed(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", o = du(!1), s = iu(), c = ul(n);
	c.size(r.bar.width, r.bar.height);
	let l = a ? 24 : 16, u = (e) => {
		let t = r.segments[C(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, f = () => u(0) > u(r.segments.length - 1), m = () => u(f() ? r.segments.length - 1 : 0), h = () => u(f() ? 0 : r.segments.length - 1), _ = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = f(), a = (e) => {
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
	}, v = (e) => {
		if (a) return e;
		let { bar: t } = r, n = b.target / 2, i = C(e, t.x + n, Math.max(t.x + n, t.x + t.width - n));
		return i + Z.overshoot * Math.tanh((e - i) / Z.overshoot);
	}, y = j(u(t)), b = j(_(y.value).width), x = {
		index: null,
		alpha: j(),
		x: j(y.value)
	}, S = null, w = tu(), T = !1, E = !1;
	function D(e, t, n, a = !0) {
		let o = r.segments[e]?.width ?? b.value;
		!a || i() ? (d(y, t), d(b, o)) : ((y.target !== t || y.active) && p(y, t, n), b.target !== o && p(b, o, Z.size));
	}
	function O(e) {
		if (!S || !(e > 0)) return;
		S.lag *= Math.exp(-e / Z.catchUp), Math.abs(S.lag) < .25 && (S.lag = 0);
		let t = w.advance(S.target, e) + S.lag, n = C((t - y.value) / e, -Z.maxSpeed, Z.maxSpeed);
		y.velocity += (n - y.velocity) * Math.min(1, e / .03), y.value = y.target = t, y.active = w.moving || S.lag !== 0 || Math.abs(y.velocity) > 1;
	}
	function k(e) {
		return ne(r.segments, e);
	}
	function A(e, t) {
		let n = null;
		return r.segments.forEach((i, a) => {
			let o = (u(a) - u(e)) * t;
			o <= 0 || r.disabled?.[a] || (n === null || o < (u(n) - u(e)) * t) && (n = a);
		}), n;
	}
	function ee(e, n) {
		let i = e.trail.at(-1)?.x ?? e.origin, a = i - e.origin, o = e.highlighted;
		if (e.held && !e.left) Math.abs(a) >= Z.intent && (o = A(o, Math.sign(a)) ?? o);
		else if (Math.abs(a) >= Z.intent) {
			let t = e.trail.filter(({ at: e }) => n >= e && n - e <= 80)[0], a = t ? (i - t.x) / Math.max(.016, (n - t.at) / 1e3) : 0, s = (r.segments[o]?.width ?? 0) * .2;
			o = k(i + C(a * .06, -s, s));
		}
		return r.disabled?.[o] ? A(o, a > 0 ? -1 : 1) ?? t : o;
	}
	let te = () => {
		let e = x.index;
		return !a || e === null || S || o.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, re = (e) => {
		let { alpha: t, x: n } = x, r = te();
		if (r !== null) {
			let e = u(r);
			i() || t.value <= .001 ? d(n, e) : n.target !== e && p(n, e, rl.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? d(t, a) : t.target !== a && p(t, a, rl.fade), g(t, e), g(n, e);
	};
	return {
		get selected() {
			return t;
		},
		get touching() {
			return !!S;
		},
		get dragging() {
			return S?.dragged ?? !1;
		},
		layout(e) {
			r = e, c.size(e.bar.width, e.bar.height), t = C(t, 0, Math.max(0, e.segments.length - 1)), S && !e.segments[S.index] && (S = null, c.release(), E = !1, o.reset(!1), s.reset()), S || D(t, u(t), Z.settle, y.active || b.active);
		},
		hover(e) {
			x.index = e;
		},
		press(e, n, s = performance.now()) {
			!r.disabled?.[e] && r.segments[e] && (T = !1, E = !1, S = {
				index: e,
				origin: n.x,
				highlighted: e,
				dragged: !1,
				painted: !1,
				target: y.value,
				lag: 0,
				held: e === t,
				left: !1,
				trail: [{
					x: n.x,
					at: s
				}]
			}, d(x.alpha, 0), !a && !i() && c.press({
				x: n.x - r.bar.x,
				y: n.y - r.bar.y
			}), D(e, u(e), Z.settle), i() || o.press(s));
		},
		move(e, t = performance.now()) {
			if (!S) return;
			S.trail.push({
				x: e.x,
				at: t
			}), S.trail.length > 24 && S.trail.shift();
			let { bar: n } = r, o = e.x - S.origin, s = k(e.x);
			if (s >= 0 && (S.highlighted = s), s !== S.index && (S.left = !0), !a && !i() && c.move({
				x: e.x - n.x,
				y: e.y - n.y
			}), !S.dragged && (o === 0 || s === S.index && Math.abs(o) <= al.tapSlop && y.active)) return;
			let l = C(e.x, m(), h()), u = b.target / 2, f = a ? l + (m() === h() || i() ? 0 : N(e.x - l, 12)) : C(e.x, n.x + u, Math.max(n.x + u, n.x + n.width - u));
			S.dragged ? Math.abs(f - S.target) > u && (S.lag += S.target - f) : (S.lag = y.value - f, w.reset()), S.dragged = !0, S.target = f;
			let g = r.segments[S.highlighted]?.width ?? b.value;
			i() ? (d(y, f), d(b, g)) : (y.active = !0, b.target !== g && p(b, g, Z.size));
		},
		release(e, n = performance.now()) {
			if (!S) return t;
			let { dragged: s, painted: l } = S, d = s ? ee(S, n) : S.highlighted;
			return S = null, a || c.release(), e && !r.disabled?.[d] && r.segments[d] && (a && t !== d && !o.raised && !i() && o.press(n), t = d), D(t, u(t), Z.settle), T = !a && !s && o.raised && Math.abs(y.value - y.target) >= Z.releaseDistance, E = s && !l && o.raised && !i(), !T && !E && o.release(n, s), t;
		},
		select(e, n = !0) {
			S || (t = e, D(e, u(e), Z.settle, n), (!n || i()) && (T = !1, E = !1, o.reset(!1), s.reset()));
		},
		advance(e, n) {
			i() && (T = !1, E = !1, o.reset(!1), d(y, y.target), d(b, b.target)), S?.dragged && !i() ? O(e) : g(y, e), g(b, e), T && Math.abs(y.value - y.target) < Z.releaseDistance && (T = !1, o.release(n)), o.advance(n), E && o.progress > 0 && (E = !1, o.release(n, !0)), S && (S.painted = !0), re(e);
			let u = r.bar, f = a ? null : c.advance(e), p = f ? {
				...f.body,
				x: u.x + f.body.x,
				y: u.y + f.body.y
			} : u, m = u.width ? p.width / u.width : 1, h = u.height ? p.height / u.height : 1, w = _(y.value), D = +!!o.raised;
			o.raised || o.moving ? s.advance(e, p.x + (v(y.value) - u.x) * m, b.target + l * D, w.height + 16 * D) : s.reset();
			let k = M({
				x: p.x + (v(y.value + (S?.dragged ? 0 : s.offset)) - u.x) * m,
				y: p.y + (w.y - u.y) * h,
				width: (b.value + l * o.expansion) * s.sx * m,
				height: (w.height + 16 * o.expansion) * s.sy * h
			}), A = {
				..._(x.x.value),
				x: x.x.value
			}, j = o.progress, ee = C(x.alpha.value, 0, 1);
			return {
				bar: p,
				barLight: f?.light ?? 0,
				pill: k,
				lens: k,
				pillAlpha: 1 - j < 1 / 512 ? 0 : 1 - j,
				lensAlpha: j < 1 / 512 ? 0 : Math.min(1, 4 * j),
				lift: j,
				expansion: o.expansion,
				magnify: 1 + (a ? .19 : .16) * o.expansion,
				hoverPill: ee > .001 ? M(A) : null,
				hoverAlpha: ee,
				selected: t,
				highlighted: S?.highlighted ?? t,
				raised: o.raised,
				moving: !!f?.moving || y.active || b.active || o.moving || s.moving || T || x.alpha.active || x.x.active
			};
		}
	};
}
function td(e, t) {
	let n = t.bar === "capsule" ? w("capsule", e.bar) : h(v(w(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [D("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(D("pill", e.hoverPill, rd(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * rl.ink })), e.pillAlpha > .001 && r.push(D("pill", e.pill, rd(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(D("lens", e.lens, w("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function nd(e) {
	return e.lensAlpha <= .001 ? [] : [D("slider", e.lens, w("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		selectionLens: "segment"
	})];
}
function rd(e, t, n, r) {
	if (r !== null) return w(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function id(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function ad(e = {}) {
	let t = j(), n = j(), r = j(), i = j(), a = j(0), o = [
		t,
		n,
		r,
		i
	], s, c = !1, l = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		o.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? p(e, i, il.slide) : d(e, i);
		});
	};
	return {
		target(o, u) {
			if (!o) {
				c && p(a, 0, il.fade), c = !1, s = void 0;
				return;
			}
			let f = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !c) l(o, !1);
			else if (u !== void 0 && u === s) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || d(t, o.x), n.active || d(n, o.y), p(r, o.width, il.slide), p(i, o.height, il.slide), f && l(o, !1));
			} else l(o, !f);
			s = u, c || p(a, 1, il.fade), c = !0;
		},
		advance(e) {
			let s = !1;
			for (let t of o) s = g(t, e) || s;
			s = g(a, e) || s;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * il.leadSeconds, t * il.maxLead);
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
var od = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = w(t, e.rect), a = r ? f(e.rect, r.size, r.radii, i) : i;
	return [D("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
}, sd = {
	width: 37,
	height: 24
};
function cd(e = {}) {
	let t = du(!0), n = iu(), r = !1;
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
		advance(i, a, o, s = sd) {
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
function ld(e, t, n = !1, r = "switch") {
	let i = n ? e.height : e.width, a = n ? e.width : e.height, o = t.lensOffset ?? 0, c = t.expansion ?? t.progress, l = (r === "slider" ? .275 : 10.5 / 37) * i * c, u = (r === "slider" ? .275 : 43 / 144) * a * c, d = n ? {
		x: -u,
		y: o - l,
		width: e.width + u * 2,
		height: e.height + l * 2
	} : {
		x: o - l,
		y: -u,
		width: e.width + l * 2,
		height: e.height + u * 2
	}, f = 1 + t.stretch, p = t.crossScale ?? 1 / f;
	return n ? s(d, p, f) : s(d, f, p);
}
function ud(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = ld(e, t, n, r);
	return [D(r === "slider" ? "slider" : "thumb", i, w("capsule", i), {
		alpha: Math.min(1, t.clarity ?? t.progress),
		lift: t.clarity ?? t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function dd(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = j(+!!e), a = cd(t), o = j(Number(e)), s = null, c = () => t.reducedMotion?.() ?? !1, l = 0;
	function u(e, t = !1) {
		if (i.target !== e && (l += 1), c()) d(i, e);
		else if (i.target !== e) {
			let n = t ? e ? al.pointerOn : al.pointerOff : al.travel;
			p(i, e, n);
		}
	}
	function f(e, t = !1) {
		o.target !== Number(e) && p(o, Number(e), t ? al.pointerWell : e ? al.wellOn : al.wellOff, 0);
	}
	return {
		get pressed() {
			return a.pressed;
		},
		get revision() {
			return l;
		},
		save() {
			let e = [_([i, o]), a.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			l += 1, n = e;
		},
		setChecked(e, t = !0) {
			r = e, s || (t ? (u(Number(e)), f(e)) : (l += 1, d(i, Number(e)), d(o, Number(e))));
		},
		press(e, t, n = !1) {
			s || (l += 1, s = {
				x: e,
				last: e,
				touch: n,
				start: r,
				moved: !1,
				landing: r
			}, a.press(t, !n));
		},
		drag(e) {
			if (!s || n.travel <= 0) return;
			s.last = e;
			let t = n.rtl ? -1 : 1, r = (e - s.x) * t, i = n.width / 2, a = s.start ? -t : t, o = (s.x - i) * a >= 0, l = n.thumbSize ? n.width - n.thumbSize.width : n.travel, d = o && !s.moved && (e - s.x) * a < l ? s.start : (e - i) * t >= 0;
			if (d !== s.landing && (s.moved = !0, s.landing = d, f(d, !s.touch)), !s.touch) {
				u(Number(d), !0);
				return;
			}
			let p = Number(s.start) * n.travel + r, m = C(p, 0, n.travel);
			u((m + (c() ? 0 : N(p - m, al.pullLimit))) / n.travel);
		},
		release(e, t, i = !0) {
			if (!s) return null;
			let o = (s.last - s.x) * (n.rtl ? -1 : 1), c = s.moved ? s.landing : Math.abs(o) > al.tapSlop ? o > 0 : s.touch || i ? !r : r, d = e ? c : r;
			l += 1;
			let p = !s.touch;
			return s = null, a.release(t), u(Number(d), p), f(d, p), e ? d : null;
		},
		advance(e, t) {
			c() && (d(i, i.target), d(o, o.target)), g(i, e), g(o, e), Math.abs(o.value - o.target) < .001 && Math.abs(o.velocity) < .01 && d(o, o.target);
			let l = i.value * n.travel * (n.rtl ? -1 : 1), u = a.advance(e, t, l, n.thumbSize);
			return {
				...u,
				position: i.value,
				offset: l,
				well: o.value,
				on: s?.landing ?? r,
				moving: i.active || o.active || u.moving
			};
		}
	};
}
// src/motion/slider.ts
function ef(e = {}) {
	let t = cd({
		...e,
		kind: "slider"
	}), n = j(), r = 1, i = !1, a = Q.follow, o = !1, s = 1e400, c = !1, l = !1, u = null, f = 0, m = !1, h = !1, v = !1, y = 0, b = tu();
	return {
		get pressed() {
			return t.pressed || m;
		},
		get revision() {
			return f;
		},
		save() {
			let e = [_([n]), t.save()], r = {
				initialized: o,
				upperLimit: s,
				returning: c,
				seeking: l,
				seekTarget: u,
				glide: v,
				settling: h,
				lag: y
			};
			return () => {
				for (let t of e) t();
				({initialized: o, upperLimit: s, returning: c, seeking: l, seekTarget: u, glide: v, settling: h, lag: y} = r);
			};
		},
		press(e, n = !1, o = !1, s, d = !1, p = !1) {
			if (t.pressed || m) return;
			f += 1;
			let g = s !== void 0 && Number.isFinite(s) ? C(s, 0, 2) : +!o;
			i = g === 0, a = {
				...Q.follow,
				response: Math.max(.001, Q.follow.response * g)
			}, r = n ? -1 : 1, c = h = !1, l = d, u = null, y = 0, b.reset(), (m = v = p && d) || t.press(e, p);
		},
		project(t, a, s) {
			let c = Q.projection * t * r;
			return !o || i || e.reducedMotion?.() || a <= 0 || s <= 0 || Math.abs(c) < Q.minimumProjection ? null : C(n.value / a + c / s, 0, 1);
		},
		release(e, n = !1) {
			f += 1, c = !0, h = n, m = !1, t.release(e);
		},
		advance(f, _, x, S = 0, w, T = 1e400) {
			let E = e.reducedMotion?.() ?? !1, D = !i && Number.isFinite(T) && T > 0 && w ? (T + w.width) / T : 1, O = x + ((t.pressed || m) && !E ? S / D : 0), k = t.pressed || m;
			if (v && !k && !n.active && O === n.target && (v = !1), l && (u ??= O, O !== u && (l = !1, v && k && i && !E && (v = !1, y = n.value - O))), y &&= k && Math.abs(y) > .25 ? y * Math.exp(-f / Q.catchUp) : 0, !o || E || i && !v && !h || !k && !n.active && !c && !l) d(n, i && k && !E ? b.advance(O, f) + y : O);
			else if (O !== n.target) {
				let e = h ? Q.follow : v ? Q.mouseSeek : l ? Q.seek : a;
				p(n, O, e);
			}
			o = !0, k || (n.active || (h = !1), c = !1, l = !1), g(n, f), Number.isFinite(T) ? s = T : S > 0 ? s = x : x > s && (s = 1e400);
			let A = C(n.value, 0, s), j = N((n.value - A) * D, Q.pullLimit), ee = t.advance(f, _, (A + j * (Q.drift + Q.stretch / 2)) * r, w);
			return {
				...ee,
				position: A,
				pull: j,
				lensOffset: ee.lensOffset ?? 0,
				moving: n.active || k && (b.moving || y !== 0) || ee.moving
			};
		}
	};
}
export { al as _, ud as a, na as b, ed as c, nd as d, ul as f, Q as g, nl as h, ld as i, id as l, dl as m, dd as n, ad as o, sl as p, cd as r, od as s, ef as t, td as u, uc as v, lr as x, lc as y };
