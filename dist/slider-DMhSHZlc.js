import { a as e, i as t, l as n, n as r, r as i, t as a, u as o } from "./backdrop-C3qjNAWy.js";
import { $ as s, A as c, B as l, C as u, F as d, G as f, H as p, J as m, M as h, N as g, O as _, P as v, R as y, U as b, V as x, W as S, X as C, Y as w, _ as T, b as E, d as D, f as O, g as k, h as A, m as j, o as M, p as ee, s as te, v as ne, w as re, x as ie, y as ae } from "./range-Bq3Sqbbm.js";
import { n as oe, t as se } from "./detect-BHTmOupb.js";
// src/core/material.ts
var N = (e) => Math.min(1, Math.max(0, e)), P = (e, t, n) => e + (t - e) * n;
function ce(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .356 : .25)),
		pull: Math.min(t ? 1.296 : 1, 120.2 / e),
		falloff: 0
	};
}
var le = {
	shine: .22,
	sheen: -.128
}, ue = (e, t, n) => N((e - t) / (n - t));
function de(e) {
	var t;
	let { kind: n, appearance: r, tint: i } = e, a = r === "dark", o = Math.max(1, Math.min(e.width, e.height)), s = (t = e.tintAmount) === "clear" ? 0 : t === "tinted" ? 1 : t === void 0 || t === "default" || !Number.isFinite(t) ? .5 : N(t), c = N(s * 2), l = N(s * 2 - 1), u = {
		kind: n,
		appearance: r,
		tint: i,
		touch: !!e.touch,
		dim: N(e.dim ?? 0),
		solid: N(e.solid ?? 0),
		crisp: e.touch ? .8 : 1
	};
	if (n === "clear") {
		let t = l > 0;
		return {
			...u,
			frost: t ? 5 : e.floating ? 3 : 0,
			...ce(o, !0),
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
		return N((e - 64) / 96);
	}(d), p = N(e.shadowLift ?? 0), m = e.floating === "banner", h = e.floating && !(m && e.touch) ? nt(a, e.floating, !!e.touch) : p > 0 ? tt(et(f, a), nt(a, !0), p) : et(f, a), g = !e.touch, _ = a ? .5 * l : (g ? P(.195, .21, f) : .2) * c + .3 * l, v = g && !a ? P(_, .145 * c + .355 * l, f) : _, y = a ? m ? .12 : e.floating ? .1251 : P(.1251, .116, f) : g ? P(.407, .411, f) : .407, b = a ? 1.121 : P(.995, 1.05, f);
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
			...ce(o, !1),
			bleed: 0,
			sharp: 0,
			lighten: 0,
			fill: 0,
			lift: e * (1 - _) + (a ? e : 1) * _,
			gain: t * (1 - _),
			curve: n,
			saturation: r * (1 - _),
			...le,
			hairline: a ? .11 : .233,
			hairlineCap: a ? -3 : -8,
			shadow: null
		};
	}
	let x = P(.603, P(.45, .357, c), ue(d, 63, 104));
	return {
		...u,
		frost: 5,
		...m && !e.touch ? {
			bezel: 20,
			pull: 60 / (o / 2),
			falloff: 0
		} : ce(o, !1),
		bleed: N(2 * f),
		sharp: 1 - ue(d, 64, 136),
		lighten: P(.675, .92, c) * (a ? -1 : 1),
		fill: .5 * c + .5 * l,
		lift: y * (1 - _) + (a ? y : 1) * _,
		gain: (b - y) * (1 - _),
		curve: a ? 1 - x : 0,
		saturation: (a ? 1.28 : 1.17) * (1 - v),
		...le,
		hairline: a ? m ? .22 : P(.11, .325, N(2 * f)) : m ? .27 : P(.233, .26, N(2 * f)),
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
function et(e, t) {
	let n = P(2.2, 15, e);
	return {
		x: 0,
		y: P(7, 8, e),
		blur: n * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			P(.012, t ? .18 : .12, e)
		]
	};
}
function tt(e, t, n) {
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
function nt(e, t, n = !1) {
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
function rt(e, t = 0) {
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
var it = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function at(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var ot = {
	light: [.34, .48],
	dark: [.46, .63]
}, st = .35, F = .25, ct = 1.5, lt = .29, ut = .55, dt = .06, en = 1, tn = 88;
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
	let [r, i] = ot[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function on(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function I(e, t, n, r) {
	if (!n || an(e, r, t) !== an(e, n, t)) return !0;
	if (e.kind === "clear") {
		if (e.dims === !1) return !1;
		let t = B(n), i = B(r);
		return Math.abs(i.dim - t.dim) >= dt || Math.abs(i.frost - t.frost) >= en;
	}
	return it.some((e) => Math.abs(r[e] - n[e]) > L);
}
var L = .03, R = .45;
function sn(e, t, n) {
	let r = t.kind === "clear" ? R : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of it) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function cn(e, t, n) {
	return I(t, e.tone, e.target, n) ? {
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
function ln(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of it) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of it) n[e] /= t;
	return n;
}
var z = (e) => tr(.1, .4, e.detail);
function B(e) {
	let t = z(e);
	return {
		dim: st * tr(.3, .75, Math.max(e.luma, 2 * e.bright)) + F * t * tr(.03, .2, e.bright),
		frost: 3 * t
	};
}
function un(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, c = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? ut : lt)), n = o, r = { ...n };
			for (let t of it) r[t] = n[t] + (a[t] - n[t]) * e;
			it.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, c = !0) : o = a;
		}
	}
	let l = t.kind === "regular" && !t.flips, u = an(t, a ?? o, e.tone), d = e.tone, f = null, p = 0;
	u !== e.tone && (p = (e.pending === u ? e.pendingFor : 0) + i, l || !e.shown || t.tintTone || p >= .35 ? (d = u, p = 0) : (f = u, c = !0));
	let m = +((t.kind === "clear" || !t.flips ? t.appearance : d) === "dark"), h = i / s, g = (e, t) => t > e ? Math.min(t, e + h) : Math.max(t, e - h), _ = e.mix;
	r || !t.flips || !e.shown ? _ = m : _ !== m && (_ = g(_, m)) !== m && (c = !0);
	let v = +(d === "dark"), y = e.labels;
	return l || r || !e.shown ? y = v : y !== v && (y = g(y, v)) !== v && (c = !0), o === e.shown && d === e.tone && _ === e.mix && y === e.labels && f === e.pending && p === e.pendingFor ? {
		state: e,
		moving: c
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: d,
			mix: _,
			labels: y,
			pending: f,
			pendingFor: p
		},
		moving: c
	};
}
function dn(e, t, n) {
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
function er(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = z(t);
	if (e.kind === "clear") {
		let n = B(t), i = Math.max(e.frost, function(e) {
			return Math.round(e / 1.5) * 1.5;
		}(n.frost)), a = r * r * (3 - 2 * r);
		return V({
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
	if (!s) return V(o);
	let c = 1 + ct * i;
	return V({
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
function V(e) {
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
function tr(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/scene/ios/boost.ts
function nr(e = document.body) {
	let t = document.createElement("div");
	t.className = O, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
	let n = document.createElement("span");
	return n.className = ee, {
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
var rr = {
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
}, ir = "liquid-glass", ar = "worker.", H = /* @__PURE__ */ new Set();
function or(e) {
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
			if (!H.has(e)) {
				H.add(e);
				try {
					performance.mark(e, { detail: { source: ir } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of i) t(e);
			if (s) for (let t in e) {
				let n = e[t];
				n && f(t.startsWith(ar) ? t : ar + t, n.count, n.ms);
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
var sr = 500, U = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function W(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function cr(e, t, n) {
	let r = document.createElement("div");
	r.className = ne, r.setAttribute("aria-hidden", "true"), r.setAttribute("data-lg-ignore", "");
	let i = document.createElement("div");
	i.className = ae, i.dir = "ltr";
	let a = document.createElement("div");
	a.style.width = `${U.extent}px`, a.style.height = `${U.extent}px`, i.append(a), r.append(i), e.append(r);
	let o = U.extent / 2 - U.extent / 2 % U.period, s = new AbortController(), c = {
		passive: !0,
		signal: s.signal
	}, l = 1, u = 0, d = 0, f = null, p = !1, m = 0, h, g = 0, _ = {
		left: 0,
		top: 0
	}, v = null, y = !1, b = () => i.scrollLeft + u, x = () => i.scrollTop + d, S = () => f ? {
		x: f.x - (b() - f.left) / l,
		y: f.y - (x() - f.top) / l
	} : null, C = () => {
		l = Math.max(1, window.devicePixelRatio || 1), i.style.width = `${e.clientWidth * l}px`, i.style.height = `${e.clientHeight * l}px`, i.style.transform = `scale(${1 / l})`;
	}, w = (e = !1) => {
		if (!e && (m > 0 || f || p)) return;
		let t = (e) => {
			let t = e - o;
			return t - t % U.period;
		}, n = t(i.scrollLeft), r = t(i.scrollTop);
		if (n === 0 && r === 0) return;
		let a = {
			left: i.scrollLeft,
			top: i.scrollTop
		};
		i.scrollLeft = a.left - n, i.scrollTop = a.top - r, u += a.left - i.scrollLeft, d += a.top - i.scrollTop;
	}, T = () => {
		window.clearTimeout(g), g = window.setTimeout(() => {
			p && (p = !1, v?.(), v = null, f = null, t.rest?.()), w();
		}, U.idleMs);
	}, E = () => {
		let e = S();
		if (n.telemetry.tick(rr.inputSample), !e) return;
		let r = {
			left: b(),
			top: x()
		};
		(r.left !== _.left || r.top !== _.top) && (_ = r, n.telemetry.tick(rr.inputUnique), p ? t.coast?.(e) : t.move(e));
	}, D = (e) => {
		window.clearTimeout(g), p = !1, f || w(!0), f = {
			x: e.x,
			y: e.y,
			left: b(),
			top: x()
		}, _ = {
			left: f.left,
			top: f.top
		}, v ??= n.addSampler(E), n.wake();
	}, O = (e, n) => {
		y && (y = !1, e && E(), t.up(e, e && n ? k(n) : void 0), e && t.coast ? (p = !0, T()) : (f = null, v?.(), v = null, W(i, U.haltFrames), T()));
	}, k = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	i.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || y) return;
		let n = k(e);
		t.down(n) && (y = !0, D(n));
	}, { signal: s.signal });
	let A = (e) => {
		m = e.targetTouches.length;
		let t = Array.from(e.changedTouches ?? []).find((e) => e.identifier === h);
		(t || m === 0) && (h = void 0, M = !1, te(), O(e.type === "touchend", t), T());
	}, j = 0, M = !1, ee = (e) => {
		!e.cancelable || e.targetTouches.length > 1 || (e.preventDefault(), M = !0);
	}, te = () => {
		window.clearTimeout(j), i.addEventListener("touchstart", ee, {
			passive: !1,
			signal: s.signal
		}), j = window.setTimeout(() => i.removeEventListener("touchstart", ee), sr);
	};
	i.addEventListener("touchmove", (e) => {
		let n = M && y ? e.targetTouches[0] : void 0;
		n && t.move(k(n));
	}, c), i.addEventListener("touchstart", (e) => {
		m || (h = e.targetTouches[0]?.identifier), m = e.targetTouches.length, n.wake();
	}, c), i.addEventListener("touchend", A, c), i.addEventListener("touchcancel", A, c), i.addEventListener("scroll", () => {
		T(), n.wake();
	}, c), i.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: s.signal });
	let re = typeof ResizeObserver < "u" ? new ResizeObserver(C) : null;
	re?.observe(e);
	let ie = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, oe = () => {
		ie?.removeEventListener?.("change", oe), ie = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, ie?.addEventListener?.("change", oe), C();
	};
	return ie?.addEventListener?.("change", oe), C(), w(!0), {
		element: r,
		get active() {
			return y;
		},
		destroy() {
			s.abort(), re?.disconnect(), ie?.removeEventListener?.("change", oe), window.clearTimeout(g), v?.(), r.remove();
		}
	};
}
// src/scene/tripwire.ts
var lr = 4, ur = [.05, .95];
function dr(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = E, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (ur[0] ?? 0) || e.intersectionRatio >= (ur[1] ?? 1)) && (n = !1, e());
	}, { threshold: ur });
	return r.observe(t), {
		arm() {
			let e = lr / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
// src/scene/pacer.ts
var G = {
	displayHz: 120,
	samplesPerFrame: 2,
	afterVsyncMs: -1,
	showAfterMs: 3,
	slackMs: 1.5,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, ei = 1e3 / G.displayHz - 1e3 / G.displayHz / G.samplesPerFrame / 2, ti = 1e3 / G.displayHz, ni = ti / G.samplesPerFrame;
function ri() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * ti + G.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % ti) / ti;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + G.slackMs) / ti) * ti;
		},
		sampleAfter(e) {
			let t = n();
			return t + Math.ceil((e - t) / ni) * ni;
		},
		sampleBefore(e) {
			let t = n();
			return t + Math.floor((e - t) / ni) * ni;
		}
	};
}
function ii(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = -1e400, d = !1, f = 0, p = -1e400, m = performance.now(), h = -1e400, g = !1, _ = !1, v = {
		active: !1,
		pinned: !1,
		frame: 0,
		hold: 0
	}, y = ri(), b = (e) => {
		v.active && !a && (y.see(e), v.frame = requestAnimationFrame(b));
	}, x = () => {
		window.clearTimeout(v.hold), cancelAnimationFrame(v.frame), n?.rest(), v.active = !1;
	}, S = () => {
		t && !a && (window.clearTimeout(v.hold), v.active || (v.active = !0, n?.start(), v.frame = requestAnimationFrame(b)));
	}, C = () => {
		v.active && !v.pinned && (window.clearTimeout(v.hold), v.hold = window.setTimeout(x, G.holdMs));
	}, w = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), D?.arm(), C();
	}, T = (n, i = !1) => {
		if (s = 0, a || !o) return;
		let c = n ?? (t ? y.frameAt(performance.now()) : performance.now());
		if (e.sample(c), !i) {
			if (g && c - p < ei && c - m < ei) {
				E();
				return;
			}
			if (!g && !_ && c - h < ei && c - f <= G.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, G.stepCapFrames / G.displayHz);
		if (l && (i || c - p >= ei) && e.inFlight() < G.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(rr.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(rr.gap, c - t)), f = c;
		} else l && c - m >= ei ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > G.parkAfterMs ? w() : E();
	}, E = () => {
		a || (i ? d || (d = !0, i.port2.postMessage(0)) : s = requestAnimationFrame(T));
	};
	i && (i.port1.addEventListener("message", () => {
		if (d = !1, a || !o) return;
		let e = performance.now(), t = y.sampleAfter(u + ni / 2);
		l(), t <= e ? (u = y.sampleBefore(e), T()) : (u = t, c = window.setTimeout(() => {
			c = 0, T();
		}, Math.max(0, u - e)));
	}), i.port1.start());
	let D = dr(() => k.wake()), O = () => {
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
function ai(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function oi(e, t, n) {
	return b([
		ai(e.borderTopLeftRadius, t, n),
		ai(e.borderTopRightRadius, t, n),
		ai(e.borderBottomRightRadius, t, n),
		ai(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
var si = /* @__PURE__ */ new WeakMap();
function K(e) {
	let t = si.get(e);
	return t || (t = getComputedStyle(e), si.set(e, t)), t;
}
var ci = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function li(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * ci(n ?? K(e));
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
		s *= ci(e === 0 && n ? n : K(r)), t.set(r, s);
	}
	return s;
}
function ui(e, t, n, r, i, o) {
	let s = (t.width > 0 ? e.width / t.width : 1) || 1, c = (t.height > 0 ? e.height / t.height : 1) || 1, [l, u, d, f] = n, p = -f, m = -l, h = t.width + u, g = t.height + d, _ = i >= .5 ? i + .5 : 0, v = _ > 0 ? 2.5 * _ + Math.max(4, _) + 2 : 0;
	for (let e of r) {
		let t = e.rect, n = a(e) + v;
		p = Math.min(p, t.x - n), m = Math.min(m, t.y - n), h = Math.max(h, t.x + t.width + n), g = Math.max(g, t.y + t.height + n);
	}
	return e.x + p * s - 1 < o.width && e.x + h * s + 1 > 0 && e.y + m * c - 1 < o.height && e.y + g * c + 1 > 0;
}
function di(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var ea = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function ta(e) {
	for (let t of ea) e.style[t] = "";
}
function na(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function ra(e, t, n, r) {
	let i = (t, n) => Math.abs(e.width - t) <= 1 && Math.abs(e.height - n) <= 1, a = t.findLastIndex(({ pixels: e }) => i(e.width, e.height)), { width: o, height: s } = e.style;
	return a >= 0 || i(parseFloat(o) * r, parseFloat(s) * r) ? a : t.findLastIndex(({ frame: e }) => e <= n);
}
function ia(e, t, n) {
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
var q = /* @__PURE__ */ new WeakMap();
function aa(e, t) {
	let n = q.get(e);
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
		}, q.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), q.delete(e));
		}
	};
}
var oa = -3 * Math.PI / 4;
function sa(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return oa;
}
function ca(e, t, n, r = .09) {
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
var la = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), ua = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], da = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, eo = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, to = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, no = {}, ro = 300, io = 7, ao = 24, oo = 120, so = (e) => !e || e[3] === 0, co = /var\(|currentcolor|light-dark\(|color-mix\(/i, lo = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]", uo = 3, es = (e, t) => t && !e.matches(lo), J = { matches: !1 }, ts = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? J : J, ns = (e, t, n) => e ? at(o(e, t, n ?? void 0)) : null, rs = null;
function is(e, t) {
	rs = {
		createRenderClient: e,
		createCapture: t
	};
}
function as(a = {}) {
	let s = a.root ?? document.body, c = s.ownerDocument;
	k(c);
	let p = oe(), h = or({ enabled: a.telemetry ?? !1 });
	h.mark("liquid-glass:scene");
	let g = ts("(prefers-color-scheme: dark)"), _ = ts("(prefers-reduced-motion: reduce)"), v = ts("(pointer: fine)"), b = a.toneFlips ?? "auto", x = a.platform ?? "auto", S = () => x === "auto" ? !p && v.matches ? "mac" : "ios" : x, C = () => s.setAttribute("data-lg-platform", S());
	C();
	let w = ts("(pointer: coarse)"), E = a.appearance ?? "auto", D = a.material ?? "regular", O = a.tintAmount, M = a.backdrop, ee = a.adaptive ?? !0, te = a.specular ?? !1, ne = (e) => e.options.specular ?? te, ae = () => E === "auto" ? g.matches ? "dark" : "light" : E, N = (e) => e.options.appearance ?? ae(), P = (e) => (b === !0 || S() === "mac") && (e.options.adaptive ?? ee), ce = (e) => b === !0 && (e.options.material ?? D) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && function(e, t, n) {
		return !n && Math.min(e, t) <= tn;
	}(e.size.width, e.size.height, !!e.options.floating), le = 0, ue = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === le)) return n;
		let r = co.test(t), i = o(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = at(i), n.frame = le, n;
	}, et = (e) => ({
		kind: e.options.material ?? D,
		appearance: N(e),
		flips: ce(e),
		dims: b === !0,
		tintTone: ue(e).tone
	}), tt = null, nt = (e = !1) => {
		if (R || L || !J || !as) return;
		let t = st();
		tt && t.every((e, t) => e === tt?.[t]) && !e || (tt = t, J.destroy(), J = as(s, X, { backdrop: t }));
	}, it = [], ot = null, st = () => {
		let e = null;
		if (M && ot?.option === M ? e = ot.color : M && (e = o(M, s), co.test(M) || (ot = {
			option: M,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = s; e; e = e.parentElement, t += 1) {
			let r = it[t];
			r?.node !== e && (it.length = t, r = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, it.push(r));
			let i = r.style.backgroundColor;
			i !== r.text && (r.text = i, r.color = n(i));
			let a = r.color;
			if (a && !so(a)) return a;
		}
		return ae() === "dark" ? [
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
	}, F = /* @__PURE__ */ new Map(), ct = /* @__PURE__ */ new Map(), lt = [], ut = [], dt = (e) => {
		let t = lt;
		t.length = 0;
		for (let n of F.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && P(n) && !e(n) && (ue(n).tone || n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (ct.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ct, r = ut, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= ao && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= ao, a = (e, t) => (e.options.material ?? D) === (t.options.material ?? D) && N(e) === N(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > ao) break;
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
	}, en = /* @__PURE__ */ new Map(), an = /* @__PURE__ */ new Set(), on = 1, I = 0, L = !1, R = null, z = !0, B = !0, V = !0, tr = !0, ir = !0, ar = "", H = !1, sr = !1, U = !1, W = 0, lr = window.innerWidth, ur = window.innerHeight, dr = !1, ei = -1e400, ti = -1e400, ni = /* @__PURE__ */ new Float32Array(), ri = !1, ai = [], si = 0, K = 0, ci = -1e400, ea = () => {
		si = 0, !L && !R && h.mark("liquid-glass:drawn");
		let e = ai.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, q = null, J = null, as = null, ls = /* @__PURE__ */ new Set(), Y = null, us = null, ds = /* @__PURE__ */ new Map(), X = {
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
			if (!U) return null;
			let t = e instanceof HTMLElement ? F.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : to : null;
		},
		scriptedAnimations: () => s.getRootNode() === c ? oc.scriptedAnimations() : null,
		onScrolled() {
			ei = performance.now(), B = !0, $.requestFrame();
		},
		send(e, t) {
			if (q) q.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => H || sr || oc.active,
		telemetry: h
	}, Z = (e, t) => {
		if (!(L || R)) {
			h.mark("liquid-glass:engine"), as = t, q = e({
				desynchronized: se(),
				telemetry: h,
				onError: (e) => queueMicrotask(() => cd(e)),
				onLost: () => {
					cc(), si = 0;
					for (let e of F.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", es(e.element, e.options.body));
				},
				onReady: () => {
					L || R || (z = !0, Q.drawNow());
				}
			}), Y = q.onPresented(tl), us = q.onBackdrop((e) => {
				h.mark("liquid-glass:first-reading"), le += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = ds.get(t.id);
					e && (e.adapt = sn(e.adapt, et(e), rn(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ct.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : ln(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = cn(e.adapt, et(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of F.values()) q.attach(e.id, e.canvas);
			tt = st(), J = as(s, X, { backdrop: tt });
			for (let e of ls) e.stop = J.addSource(e.element);
			z = !0, B = !0, V = !0, ir = !0, ar = "", q.inFlight() < 2 && Q.drawNow();
		}
	}, ec = !1, tc = () => {
		ec || L || R || (ec = !0, queueMicrotask(() => {
			ec = !1, !L && !R && z && q && J && q.inFlight() < 2 && Q.drawNow();
		}));
	}, nc = p ? nr(c.body) : null, rc = p && c.defaultView ? d(c.defaultView, (e) => {
		L || R || e.closest("[data-lg-ignore]") || (B = !0, $.invalidate(e));
	}) : y, ic = NaN, ac = p ? c.createElement("div") : null;
	ac && (ac.className = A, ac.setAttribute("aria-hidden", "true"), ac.setAttribute("data-lg-ignore", ""), c.body.append(ac));
	let oc = e(c, () => {
		B = !0, $.requestFrame();
	}), Q = ii({
		gesture: p,
		boost: nc,
		telemetry: h,
		sample() {
			for (let e of an) e();
		},
		wants(e) {
			if (R) return {
				draw: z || H,
				awake: dr
			};
			let t = oc.peek();
			(z || H || t) && (B || sr || t) ? ri = !0 : p || dr || e - ti >= 80 ? (ti = e, ri = !1, J?.scrolledFrom(ni) && (z = !0, B = !0, ei = e)) : ri = !0;
			let n = z || H || t || oc.check(!0);
			return {
				draw: n,
				awake: n || dr || e - ei < oo
			};
		},
		inFlight: () => q?.inFlight() ?? 0,
		draw: (e, t) => od(e, t),
		step(e, t) {
			nd(e, t), z = !0;
		},
		park() {
			H = !1, sr = !1;
		}
	}), sc = 0, cc = () => {
		sc &&= (cancelAnimationFrame(sc), 0);
	}, lc = () => {
		if (sc = 0, L || R) return;
		let e = !1, t = w.matches ? 40 : 12;
		for (let n of F.values()) {
			n.enterFrom > 0 && K >= n.enterFrom ? (n.enterPolls += 1, !el(n) && n.enterPolls < 12 && (e = !0)) : dc(n) && (n.labelsPolls += 1, el(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : ra(i, a, K, window.devicePixelRatio || 1);
			o >= 0 && (eo(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? sc = requestAnimationFrame(lc) : si !== 0 && K >= si && ea();
	}, uc = () => {
		if (!q || !J || H || oc.active || !J.settled()) return !1;
		for (let e of F.values()) if (e.pendingGeometry || p && u.has(e.element)) return !1;
		for (let e of F.values()) if (e.visible && !e.culled && P(e) && e.adapt.shown === null) return !1;
		return !0;
	}, dc = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && K >= e.labelsFrom && e.labelsPolls < io && w.matches;
	function el(e) {
		if (e.enterFrom > 0 && K >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && J?.invalidate(e.element);
		}
		return !dc(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && K >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function tl(e) {
		h.mark("liquid-glass:first-present"), K = e;
		for (let e of F.values()) !el(e) && (e.enterPolls < 12 || dc(e)) && !sc && (sc = requestAnimationFrame(lc));
		si !== 0 && e >= si && !sc && ea();
	}
	let nl = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), rl = new MutationObserver((e) => {
		let n = !1, r = !1, a = /* @__PURE__ */ new Set();
		for (let i of e) {
			if (nl(i.target) || ie(i)) continue;
			if (i.attributeName === "data-lg-press" && i.target instanceof HTMLElement) {
				let e = F.get(i.target);
				e && (V = !0, e.styleDirty = !0, n = !0);
				continue;
			}
			if (i.type === "attributes" && (i.attributeName?.startsWith("data-lg-") ?? !1) || p && i.attributeName === "style" && i.target instanceof HTMLElement && (i.target.hasAttribute("data-lg-slider-fill") || i.target.hasAttribute("data-lg-slider-track")) && t(i.oldValue, i.target.getAttribute("style"))) continue;
			n = !0;
			let e = i.target;
			if (i.type === "childList") W += 1, V = !0, r = !0;
			else if (e instanceof HTMLElement) {
				if (i.attributeName === "style" && t(i.oldValue, e.getAttribute("style"))) continue;
				W += 1;
				let n = F.get(e);
				n ? (n.cssRadii = null, n.styleDirty = !0) : i.attributeName === "style" || (i.attributeName?.startsWith("aria-value") ?? !1) ? r || a.add(e) : !r && e.querySelector("[data-lg-surface]") && (V = !0, r = !0);
			} else W += 1;
		}
		if (n) {
			if (oc.hint(), r) for (let e of F.values()) e.styleDirty = !0;
			else for (let e of a) {
				let t = !1;
				for (let n of F.values()) e.contains(n.element) && (t = n.styleDirty = !0);
				t && !V && (V = i(e, F.keys()));
			}
			B = !0, $.requestFrame();
		}
	});
	rl.observe(s, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let il = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		W += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? F.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, iu(e, (e) => e()));
		}
		B = !0, $.requestFrame();
	}) : null;
	il?.observe(s);
	let al = s.getBoundingClientRect().width, ol = new MutationObserver(() => {
		let { width: e } = s.getBoundingClientRect();
		e !== al && J?.invalidate(), al = e, W += 1, B = !0, $.requestFrame();
	});
	for (let e = s.parentElement; e; e = e.parentElement) ol.observe(e, { attributes: !0 });
	let sl = new AbortController(), cl = {
		passive: !0,
		capture: !0,
		signal: sl.signal
	}, ll = (e) => {
		T(e) || (W += 1, ei = performance.now(), B = !0, $.requestFrame());
	};
	window.addEventListener("scroll", ll, cl);
	let ul = () => {
		W += 1;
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
	]) window.addEventListener(e, ul, cl);
	window.addEventListener("resize", ll, cl), window.visualViewport?.addEventListener("resize", ll, cl), window.visualViewport?.addEventListener("scroll", ll, cl), window.addEventListener("touchstart", () => {
		dr = !0, Q.pin(!0), Q.wake();
	}, cl);
	let dl = (e) => {
		e.touches.length > 0 || (dr = !1, Q.pin(!1), Q.wake());
	};
	window.addEventListener("touchend", dl, cl), window.addEventListener("touchcancel", dl, cl);
	let eu = () => {
		if (E === "auto") {
			for (let e of F.values()) e.element.setAttribute("data-lg-appearance", N(e));
			tr = !0, $.requestFrame();
		}
	};
	g.addEventListener?.("change", eu);
	let tu = () => {
		if (x === "auto") {
			C();
			for (let e of F.values()) e.material = null;
			tr = !0, $.requestFrame();
		}
	};
	v.addEventListener?.("change", tu);
	let nu = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= oi(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : m(e.options.radius, n);
	}, ru = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== W;
		if (o && (e.visibilityChecked = W), !function(e, t) {
			return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
				visibilityProperty: !0,
				contentVisibilityAuto: !0
			}));
		}(o ? n : no, a)) {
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
		let l = e.border;
		(l.left !== n.clientLeft || l.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		});
		let d = p ? u.get(n) : void 0, m = e.surfaceParent?.element, h = p && m ? u.get(m) : void 0;
		e.screen = d ?? (h && m ? re(n.getBoundingClientRect(), m.getBoundingClientRect(), h) : f(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = (a.overflowX !== "visible" || a.overflowY !== "visible") && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !w.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (w.matches || e.options.steady) && (c && iu(e, (e) => su.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let g = e.screen, _ = ro + e.reach;
		if (e.opacity = g.x + g.width < -_ || g.y + g.height < -_ || g.x > lr + _ || g.y > ur + _ ? NaN : d ? 1 : li(n, t, a), c || !s || e.options.radius === null) {
			let t = nu(e, a);
			(c || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, iu = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!w.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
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
	}, au = (e) => {
		let t = e.options.material ?? D, n = N(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = ue(e).rgba, { floating: o, solid: s, dim: c, overhang: l, lensHeight: u, shadowLift: d } = e.options, f = !!o && e.element.hasAttribute("inert") && e.element.matches(lo), p = P(e), { mix: m, shown: h, tone: g, labels: _ } = e.adapt, v = p && (t !== "clear" || b === !0) ? h : null, y = p && ce(e.adaptParent ?? e), x = e.materialInputs, C = x.kind === t && x.tintAmount === O && x.look === n && x.width === r && x.height === i && ua(x.tint, a) && x.floating === o && x.solid === s && x.dim === c && x.exiting === f && x.flipping === y && x.mix === m && (x.levels === v || x.levels !== null && v !== null && x.levels.luma === v.luma && x.levels.contrast === v.contrast && x.levels.bright === v.bright && x.levels.detail === v.detail) && x.tone === g && x.adapts === p && x.labels === _ && x.shadowLift === d;
		if (e.material && C) return e.material;
		x.kind = t, x.tintAmount = O, x.look = n, x.width = r, x.height = i, x.tint = a, x.floating = o, x.solid = s, x.dim = c, x.exiting = f, x.flipping = y, x.mix = m, x.levels = v, x.tone = g, x.adapts = p, x.labels = _, x.shadowLift = d;
		let w = v ? `${v.luma.toFixed(3)},${v.contrast.toFixed(3)},${v.bright.toFixed(3)},${v.detail.toFixed(3)}` : "", T = `${t}|${String(O)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${s}|${c}|${S()}|${f}|${y ? m.toFixed(3) : ""}|${w}|${g}|${p ? _.toFixed(3) : ""}|${d.toFixed(3)}`;
		if (!e.material || T !== e.materialKey) {
			let h = (e) => de({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				solid: s,
				dim: c,
				touch: S() === "ios",
				tintAmount: O,
				shadowLift: d
			}), b = y ? dn(h("light"), h("dark"), m) : h(n), x = er(b, v, g, p ? _ : void 0);
			e.material = f ? {
				...x,
				shadow: null
			} : x, e.materialKey = T, e.options.shadowLift > 0 && (e.lifted = !0);
			let C = e.lifted ? de({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: O
			}) : b, w = p ? er(C, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, g) : C;
			e.reach = e.options.bleed ?? rt(w, u) + Math.ceil(l);
		}
		return e.material;
	}, ou = (e) => {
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
	}, su = [], cu = 0, lu = 0, uu = null, du = !1, ed = 1 / 60, td = () => {
		let e = !1;
		for (let t of F.values()) if (ne(t)) {
			e = !0;
			break;
		}
		e && !uu ? uu = aa(window, () => $.requestFrame()) : !e && uu && (uu.release(), uu = null);
	}, nd = (e, t) => {
		let n = !1, r = !1;
		ic = e;
		for (let i of [!0, !1]) for (let [a, o] of en) if (o === i) try {
			a(e, t) && (n = !0, o && (sr = r = !0));
		} catch (e) {
			console.error(e);
		}
		return ic = NaN, H = n, sr = r, {
			moving: n,
			layoutMoving: r
		};
	}, rd = /* @__PURE__ */ new Map(), id = /* @__PURE__ */ new Set(), ad = [
		0,
		0,
		0,
		0
	], od = (e, t) => {
		ed = t, le += 1, du = !1;
		let n = !1;
		for (let e of F.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			rd.clear();
			for (let e of F.values()) e.measured || ru(e, rd);
			rd.clear();
		}
		let i = sr, a = nd(e, t);
		if (z = !1, R || L || !q || !J) return !1;
		if (V) {
			V = !1, tr = !0;
			let e = r([...F.keys()].filter((e) => e.isConnected));
			for (let t of F.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? F.get(n) : void 0) ?? null;
			}
		}
		if (ir) {
			ir = !1;
			let e = ss(F.values()), t = e.join();
			t !== ar && (ar = t, q.prepare(e));
		}
		let o = oc.peek() || !(B || i || a.layoutMoving) && oc.active;
		o && (W += 1);
		let s = B || i || a.layoutMoving || o;
		B = !1;
		let l = rd;
		l.clear();
		let u = !1;
		h.time(rr.measure, () => {
			for (let e of F.values()) (s || !e.measured) && (ru(e, l), u = !0);
		});
		let d = (e) => {
			let t = e.surfaceParent;
			return t?.visible && P(t) ? t : null;
		};
		(u || tr) && (tr = !1, dt(d));
		let f = id;
		f.clear();
		let m = (e) => {
			if (f.has(e)) return;
			f.add(e);
			let n = ct.get(e)?.[0];
			e.adaptParent = d(e) ?? (n && n !== e ? n : null), e.adaptParent && m(e.adaptParent);
			let r = et(e), i = r.tintTone ?? r.appearance;
			if (!P(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...nn(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = un(e.adapt, r, t, _.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (H = !0);
			}
			let a = P(e) ? e.adapt.tone : i, o = P(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, su.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), J?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, su.push(() => {
				e.element.setAttribute("data-lg-tone", a), J?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of F.values()) e.visible && m(e);
		nt(), U = !0;
		try {
			J.flush();
		} catch (e) {
			return su.length = 0, cd(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			U = !1;
		}
		h.mark("liquid-glass:first-capture");
		let g = J.scrollDeltas();
		ti = e, ri && !cs(g, ni) && (ei = e, s || (B = !0, $.requestFrame())), ri = !1, ni = g;
		let v = [], y = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== lr) for (let e of F.values()) e.room = null;
		lr = b.width, ur = b.height;
		let x = c.documentElement, S = x.scrollWidth - x.clientWidth <= cu + 1, C = x.scrollHeight - x.clientHeight <= lu + 1, w = 0, T = 0;
		for (let e of F.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (su.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = e.surfaceParent, r = p && !!n && n.element.hasAttribute("data-lg-revealing");
			if (r && e.enterFrom === 0) {
				let e = I + 1 - Math.max(ci, n.enterFrom);
				if (n.enterFrom === 0 || e < uo) continue;
				ci = I + 1;
			}
			if (r && e.placed && !e.pendingGeometry && e.sentShapes === e.shapes && !e.culled && (e.enterFrom === -1 || e.enterFrom > 0 && e.enterPolls < 2)) {
				y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			let i = au(e);
			if (ne(e)) {
				let t = e.screen, n = ca(e.lightAngle, sa(uu?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), ed);
				e.lightAngle = n.angle, n.moving && (du = !0);
				let r = Math.round(n.angle * 1e3) / 1e3, a = e.specular;
				a && a.base === i && a.material.lightAngle === r || (a = e.specular = {
					base: i,
					material: {
						...i,
						lightAngle: r
					}
				}), i = a.material;
			}
			let a = e.reach, o = e.size.width > 0 ? e.screen.width / e.size.width : 1, s = e.size.height > 0 ? e.screen.height / e.size.height : 1, c = a, u = a;
			if (e.style?.position !== "fixed") {
				let t = (x.clientWidth - (e.screen.x + e.screen.width)) / (o || 1);
				S && (c = Math.min(a, Math.max(0, Math.floor(t)))), w = Math.max(w, (a - Math.max(0, t)) * o);
				let n = (x.clientHeight - (e.screen.y + e.screen.height)) / (s || 1);
				C && (u = Math.min(a, Math.max(0, Math.floor(n)))), T = Math.max(T, (a - Math.max(0, n)) * s);
			}
			let d = [
				a,
				c,
				u,
				a
			];
			e.room && (e.room.every((e, t) => e >= d[t] - 1) ? d = e.room : e.room = null);
			let f = e.bleed;
			d.some((e, t) => e !== f[t]) && (e.bleed = d);
			let m = e.placedBleed;
			if (ad[0] = Math.max(e.bleed[0], m[0]), ad[1] = Math.max(e.bleed[1], m[1]), ad[2] = Math.max(e.bleed[2], m[2]), ad[3] = Math.max(e.bleed[3], m[3]), e.culled = e.pendingGeometry === null && !ui(e.screen, e.size, ad, ou(e), i.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (su.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = I + 1);
			let h = e.options.labelsInGlass && (!e.options.steady || e.labelsFrom > 0 || J.settled(e.id));
			h !== e.labelsShown && !e.labelsFrom && (e.labelsFrom = I + 1, e.labelsPolls = 0), Number.isNaN(e.opacity) && (e.opacity = li(e.element, l)), e.placedBleed = e.bleed;
			let g = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: h
			}, _ = ou(e);
			_ !== e.sentShapes && (g.shapes = e.sentShapes = _), i !== e.sentMaterial && (g.material = e.sentMaterial = i), v.push(g);
			let { canvas: E, element: D, host: O } = e, k = na(e.size, e.border, e.bleed, O, e.offset), A = e.style ? ia(e.style, e.size, e.bleed) : null, j = e.placed, M = j === null || j.left !== k.left || j.top !== k.top || j.width !== k.width || j.height !== k.height, ee = O === "child" ? E.parentNode !== D || D.firstChild !== E : E.nextSibling !== D;
			if (M || j.host !== O || !da(j.mirrored, A) || ee) {
				let t = j !== null && !ee && E.style.display !== "none";
				e.placed = {
					host: O,
					...k,
					mirrored: A
				}, su.push(() => {
					if (ee && (di(E, D, O), O === "child" && ta(E)), A && Object.assign(E.style, A), E.style.display = "", t && M) {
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
						}), sc ||= requestAnimationFrame(lc);
					} else e.pendingGeometry = null, eo(E, k);
				});
			}
		}
		cu = w, lu = T, I += 1, q.frame({
			sequence: I,
			time: e,
			...p && { due: performance.timeOrigin + e + G.showAfterMs },
			viewport: b,
			scroll: g,
			surfaces: v,
			offscreen: y
		});
		for (let e of su.splice(0)) e();
		return l.clear(), f.clear(), du && (H = !0), ai.length && uc() && (si = I), !0;
	}, sd = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function cd(e) {
		if (!(R || L)) {
			R = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), cc(), J?.destroy(), J = null, Y?.(), us?.(), q?.dispose(), q = null;
			for (let e of F.values()) sd(e);
			$.requestFrame(), ea();
		}
	}
	let $ = {
		root: s,
		telemetry: h,
		get material() {
			return D;
		},
		get appearance() {
			return ae();
		},
		get reducedMotion() {
			return _.matches;
		},
		controllers: p,
		get platform() {
			return S();
		},
		get error() {
			return R;
		},
		addSurface: (e, t = {}) => {
			var n;
			let r = F.get(e);
			if (r) return r.handle.update(t), r.handle;
			let i = on++, a = !os.has(e.style.position) && getComputedStyle(e).position === "static", o = e.style.isolation, s = (n = e.ownerDocument.createElement("canvas"), n.width = n.height = 1, n.setAttribute("data-lg-canvas", ""), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", ""), n.tabIndex = -1, e.prepend(n), n);
			a && (e.style.position = "relative"), o || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), j(e, t), e.setAttribute("data-lg-appearance", t.appearance ?? ae());
			let c = ns(t.tint ?? null, e) ?? t.appearance ?? ae();
			e.setAttribute("data-lg-tone", c);
			let u = {
				id: i,
				element: e,
				get size() {
					return d.size;
				},
				get radii() {
					return d.radii;
				},
				get smoothing() {
					return d.options.smoothing;
				},
				get tone() {
					return d.tone;
				},
				onTone(e) {
					return d.toneListeners.add(e), () => {
						d.toneListeners.delete(e);
					};
				},
				setShapes(e, t = "") {
					e.length === 0 ? d.layers.delete(t) : d.layers.set(t, e), d.shapes = null, $.requestFrame();
				},
				update(t) {
					let n = d.options;
					"radius" in t && (n.radius = t.radius ?? null, d.cssRadii = null, d.styleDirty = !0, d.measured = !1), "smoothing" in t && (n.smoothing = la(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), e.hasAttribute("data-lg-fallback") && j(e, n), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, ir = !0), "floating" in t && (n.floating = t.floating ?? !1), "solid" in t && (n.solid = t.solid ?? 0), "dim" in t && (n.dim = t.dim ?? 0), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", N(d))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, ir = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!R || d.enterFrom !== -1 && es(e, !0))), J?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, td()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, d.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (d.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (w.matches || n.steady)), J?.invalidate(e)), d.material = null, d.shapes = null, tr = !0, $.requestFrame();
				},
				remove() {
					if (F.has(e)) {
						F.delete(e), ir = !0, td(), ds.delete(i), d.toneListeners.clear(), d.computedStyle = null, il?.unobserve(e), !R && !L && q?.detach(i), s.remove(), o || (e.style.isolation = ""), a && (e.style.position = ""), e.style.removeProperty("--_lg-fallback-radius"), e.style.removeProperty("--_lg-fallback-tint");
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
			}, d = {
				id: i,
				element: e,
				canvas: s,
				options: {
					radius: t.radius ?? null,
					smoothing: la(t.smoothing),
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
					steady: t.steady ?? !1,
					specular: t.specular ?? null
				},
				lightAngle: oa,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...nn(t.appearance ?? ae()),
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
				radii: l({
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
				handle: u
			};
			return F.set(e, d), td(), ds.set(i, d), il?.observe(e, { box: "border-box" }), V = !0, ir = !0, R ? sd(d) : (es(e, d.options.body) && e.setAttribute("data-lg-fallback", ""), q?.attach(i, s), J?.invalidate(e)), $.requestFrame(), q && J && tc(), u;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? F.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return en.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				en.delete(e);
			};
		},
		addSource(e) {
			if (J) return J.addSource(e);
			if (L || R) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return ls.add(t), () => {
				ls.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			p && e instanceof HTMLElement && F.has(e) && (B = !0), J?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			L || (z = !0, Q.wake());
		},
		get layoutChanged() {
			return B || sr || oc.peek();
		},
		frameOf(e) {
			let t = F.get(e)?.pendingGeometry;
			return {
				next: I + 1,
				shown: t ? -1 : K
			};
		},
		glide(e, t, n) {
			_.matches && rc !== y ? (rc.set(e, null, 0), y.set(e, t, 0)) : rc.set(e, t, Number.isNaN(ic) ? performance.now() : ic, n);
		},
		drawn() {
			return L || R ? Promise.resolve() : new Promise((e) => {
				ai.push(e), I > 0 && K >= I && uc() ? ea() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (D = e.material), "tintAmount" in e && (O = e.tintAmount), e.appearance !== void 0 && (E = e.appearance), e.telemetry !== void 0 && h.setEnabled(e.telemetry), e.toneFlips !== void 0 && (b = e.toneFlips), e.platform !== void 0 && (x = e.platform, C()), e.adaptive !== void 0 && (ee = e.adaptive), e.specular !== void 0 && (te = e.specular, td());
			for (let e of F.values()) e.material = null, e.element.setAttribute("data-lg-appearance", N(e));
			tr = !0, e.backdrop !== M && "backdrop" in e && (M = e.backdrop, nt(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return p ? cr(e, t, {
				addSampler(e) {
					return an.add(e), () => an.delete(e);
				},
				wake: () => Q.wake(),
				telemetry: h
			}) : null;
		},
		destroy() {
			if (!L) {
				L = !0, cc(), ea();
				for (let e of F.values()) e.handle.remove();
				Q.destroy(), R || J?.destroy(), Y?.(), us?.(), q?.dispose(), rl.disconnect(), ol.disconnect(), il?.disconnect(), oc.destroy(), sl.abort(), g.removeEventListener?.("change", eu), v.removeEventListener?.("change", tu), nc?.remove(), ac?.remove(), rc.destroy(), en.clear(), an.clear(), ls.clear(), it.length = 0, ct.clear(), su.length = 0, rd.clear(), id.clear(), ds.clear();
			}
		}
	};
	return Q.wake(), rs ? Z(rs.createRenderClient, rs.createCapture) : Promise.all([import("./client-KDtCcpX8.js"), import("./capture-BFkxen0o.js")]).then(([e, t]) => {
		is(e.createRenderClient, t.createCapture), Z(e.createRenderClient, t.createCapture);
	}, (e) => cd(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var os = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function ss(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function cs(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/constants.ts
var ls = {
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
	releaseDistance: 8,
	intent: 10
}, us = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, ds = {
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
}, Z = {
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
function ec(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : x((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : x((n - 44) / 116, 0, 1);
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
function tc(e, t = 0) {
	return ec(e, t).scale;
}
var nc = {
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
function rc(e) {
	let t = x((e - 122) / 48, 0, 1);
	return 1 - .9 * t * t * (3 - 2 * t);
}
function ic(e = {}) {
	let t = 0, n = 0, r = ec(t, n), i = !1, a = !1, o = !1, s = !1, l = {
		x: 0,
		y: 0
	}, u = 0, d = _(1), f = _(), p = _(), m = _(), y = _(), b = _(), C = {
		x: 0,
		y: 0
	}, w = [
		d,
		f,
		p,
		m,
		y,
		b
	], T = e.pullLimit ?? ls.pullLimit, E = () => e.reducedMotion?.() ?? !1;
	function D(i, a = l) {
		let o = i ? r.tracking : r.release;
		function s(e, t, n) {
			let i = e - t, a = x(e, 0, n) - x(t, 0, n);
			return Math.sign(i) * Math.min(T / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let c = s(a.x, l.x, t), u = s(a.y, l.y, n);
		g(d, i ? e.scale ?? r.scale : 1, o), g(f, c * t, o), g(p, u * n, o), g(m, Math.abs(c) - Math.abs(u), o), g(y, Number(i), {
			response: i ? .1 : .5,
			dampingRatio: 1
		});
	}
	return {
		get pressed() {
			return i;
		},
		get revision() {
			return u;
		},
		save() {
			let e = c(w), t = a;
			return () => {
				e(), a = t;
			};
		},
		size(e, a) {
			(t !== e || n !== a) && (u += 1, t = e, n = a, r = ec(e, a), i && !o && D(!0));
		},
		press(r, c = !1, f = !0) {
			if (o = c, s = f, u += 1, l = r ?? {
				x: t / 2,
				y: n / 2
			}, a = !1, i = !0, o) {
				let r = Math.max(t, n);
				for (let e of w) h(e, 0);
				h(d, E() ? 1 : e.scale ?? (r > 0 ? 1 + nc.growth / r : 1)), h(y, s ? -1 : 0), h(b, rc(r)), C = l;
			} else h(b, 0), C = l, D(!0);
		},
		move(e) {
			if (i) {
				if (o) {
					let r = e.x >= 0 && e.x < t && e.y >= 0 && e.y < n;
					u += 1, h(y, r && s ? -1 : 0), g(b, rc(Math.max(t, n)) * (r ? 1 : nc.away.share), nc.away.spring), C = {
						x: x(e.x, 0, t),
						y: x(e.y, 0, n)
					};
				} else C = {
					x: x(e.x, 0, t),
					y: x(e.y, 0, n)
				}, E() || (u += 1, D(!0, e));
			}
		},
		release() {
			i && (u += 1, i = !1, o ? (h(y, 0), g(d, 1, nc.release), g(b, 0, nc.fade)) : (a || E()) && D(!1));
		},
		advance(e) {
			if (o) {
				if (E()) for (let e of [d, b]) h(e, e.target);
				else for (let t of [d, b]) v(t, e);
				let r = d.value;
				return {
					body: S({
						x: t / 2,
						y: n / 2,
						width: t * r,
						height: n * r
					}),
					scale: r,
					light: y.value,
					glow: {
						...C,
						strength: b.value
					},
					moving: d.active || b.active
				};
			}
			if (E()) for (let e of w) h(e, e === d ? 1 : e === y ? Number(i) : 0);
			else {
				for (let t of w) v(t, e);
				!a && e > 0 && (a = !0, !i && y.target && D(!1));
			}
			if (!i && a) {
				let e = Math.max(t, n);
				for (let t of [
					f,
					p,
					d,
					m
				]) {
					let n = t === f || t === p ? 1 : e;
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && h(t, t.target);
				}
			}
			let r = d.value, s = Math.max(.01, r + m.value), c = Math.max(.01, r - m.value), l = S({
				x: t / 2 + f.value * s,
				y: n / 2 + p.value * c,
				width: t * s,
				height: n * c
			}), u = Math.min(t, n);
			return {
				body: l,
				scale: r,
				radiusScale: u > 0 ? Math.min(l.width, l.height) / u : 1,
				light: y.value,
				...y.value > 0 && { glow: {
					...C,
					strength: y.value
				} },
				moving: w.some((e) => e.active)
			};
		}
	};
}
var ac = (e, t) => [D("body", e.body, b(w(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	glow: e.glow?.strength ? e.glow : void 0,
	stretchLabels: !0
})], oc = .04;
function Q() {
	let e = NaN, t = NaN, n = 1e400, r = 0;
	return {
		get moving() {
			return r > 0;
		},
		reset() {
			e = t = NaN, n = 1e400, r = 0;
		},
		advance(i, a) {
			return Number.isNaN(e) && (e = t = i), a > 0 && (n += a, i !== t && (r = n > oc ? a : n, n = 0, t = i), r <= a * 1.5 ? (e = t, r = 0) : (e += (t - e) * a / r, r -= a)), e;
		}
	};
}
// src/motion/deform.ts
function sc(e, t, n) {
	let r = x(e, t, n), i = (n - t) / 3;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
function cc() {
	let e = _(1), t = _(1), n = _(), r = [
		e,
		t,
		n
	], i = null, a = 0, o = 0, s = !1, l = 0;
	function u() {
		i = null, s = !1, a = o = l = 0, h(e, 1), h(t, 1), h(n, 0);
	}
	return {
		advance: function(c, d, f, p) {
			if (f <= 0 || p <= 0) return u();
			l += c;
			let m = d + n.value * e.value;
			if (i === null || l > .05 + 1e-9) s = !1, i = m, a = o = l = 0;
			else if (l >= .4 / 120) {
				let e = i + .3 * (m - i), t = s ? .3 : 1, n = a + t * ((e - i) / l - a), r = (Math.abs(n) - Math.abs(a)) / l;
				o += t * (r - o), a = n, i = e, s = !0, l = 0;
			}
			for (let e of r) v(e, c);
			let h = x((Math.min(f, p) - 37) / 33, 0, 1), _ = 10 + 90 * h, y = .9 - .15 * h, b = 1.1 + .05 * h, S = Math.abs(o) < .001 ? 0 : o / (2e3 + 500 * h), C = Math.min(b, 1 + _ / f), w = Math.max(y, 1 - _ / p), T = sc(1 + S * (C - 1), Math.max(y, 1 - _ / f), C), E = sc(1 + S * (w - 1), w, Math.min(b, 1 + _ / p)), D = (1 - T) * f / 2 * (a < -.001 ? -1 : 1), O = {
				response: .444 + .056 * h,
				dampingRatio: .56 + .34 * h
			};
			for (let [r, i] of [
				[e, T],
				[t, E],
				[n, D]
			]) (r.target !== i || r.active) && g(r, i, O);
		},
		reset: u,
		save() {
			let e = c(r), t = {
				position: i,
				velocity: a,
				acceleration: o,
				sampled: s,
				elapsed: l
			};
			return () => {
				e(), {position: i, velocity: a, acceleration: o, sampled: s, elapsed: l} = t;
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
var lc = {
	response: .25,
	dampingRatio: 1,
	impulse: 0
}, uc = {
	response: .27,
	dampingRatio: .625,
	impulse: .032
}, dc = {
	response: .5,
	dampingRatio: .7,
	impulse: .016
}, el = {
	response: .4,
	dampingRatio: 1,
	impulse: 0
}, tl = {
	slider: {
		duration: 150,
		ease: (e) => e * (2 - e)
	},
	switch: {
		duration: 200,
		ease: (e) => e * e * (3 - 2 * e)
	}
};
function nl(e, t, n) {
	let r = (t - e.target) * (2 * Math.PI / n.response) ** 2 * n.impulse;
	g(e, t, n, e.velocity + r);
}
function rl(e) {
	let t = _(), n = _(), r = 0, i = 0, a = null, o = null, s = (e) => {
		if (!o) return 0;
		let { duration: t, ease: n } = tl[o.curve];
		return o.from + (o.to - o.from) * n(x((e - o.start) / t, 0, 1));
	};
	function l(e, i, c) {
		o = {
			curve: e,
			from: o ? s(c) : x(n.value, 0, 1),
			to: i,
			start: c
		}, a = null, r = Math.max(r, c), h(n, i), h(t, i);
	}
	let u = () => !!o && r < o.start + tl[o.curve].duration;
	function d(e) {
		let i = Math.max(0, e - r) / 1e3;
		v(t, i), v(n, i), r = Math.max(r, e);
	}
	function f(i) {
		o ? r = Math.max(r, i) : (a !== null && i >= a && (d(a), a = null, nl(t, 0, e ? dc : lc), nl(n, 0, el)), d(i));
	}
	return {
		press(r, c) {
			if (f(r), i = r, c) return l(c, 1, r);
			o &&= (h(n, s(r)), h(t, s(r)), null), a = null, i = r, t.target !== 1 && (nl(t, 1, e ? uc : lc), nl(n, 1, e ? uc : lc));
		},
		release(e, n = !1) {
			if (o) return l(o.curve, 0, e);
			t.target === 1 && (a = n ? e : Math.max(e, i + 220)), f(e);
		},
		reset(e) {
			a = null, o = null, h(t, Number(e)), h(n, Number(e));
		},
		advance: f,
		save() {
			let e = c([t, n]), s = {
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
			return o ? s(r) : x(n.value, 0, 1);
		},
		get clarity() {
			return o ? 1 - (1 - s(r)) ** 2.5 : void 0;
		},
		get moving() {
			return u() || a !== null || t.active || n.active;
		}
	};
}
// src/motion/lens.ts
function il(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", o = rl(!1), s = cc(), c = ic(n);
	c.size(r.bar.width, r.bar.height);
	let l = a ? 24 : 16, u = (e) => {
		let t = r.segments[x(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, d = () => u(0) > u(r.segments.length - 1), f = () => u(d() ? r.segments.length - 1 : 0), p = () => u(d() ? 0 : r.segments.length - 1), m = (e) => {
		let t = r.segments, n = {
			width: r.bar.height,
			height: r.bar.height,
			y: r.bar.y + r.bar.height / 2
		};
		if (t.length === 0) return n;
		let i = d(), a = (e) => {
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
	}, y = _(u(t)), b = _(m(y.value).width), C = {
		index: null,
		alpha: _(),
		x: _(y.value)
	}, w = null, T = Q(), E = !1, D = !1;
	function O(e, t, n, a = !0) {
		let o = r.segments[e]?.width ?? b.value;
		!a || i() ? (h(y, t), h(b, o)) : ((y.target !== t || y.active) && g(y, t, n), b.target !== o && g(b, o, Y.size));
	}
	function k(e) {
		if (!w || !(e > 0)) return;
		w.lag *= Math.exp(-e / Y.catchUp), Math.abs(w.lag) < .25 && (w.lag = 0);
		let t = T.advance(w.target, e) + w.lag, n = x((t - y.value) / e, -Y.maxSpeed, Y.maxSpeed);
		y.velocity += (n - y.velocity) * Math.min(1, e / .03), y.value = y.target = t, y.active = T.moving || w.lag !== 0 || Math.abs(y.velocity) > 1;
	}
	function A(e) {
		return M(r.segments, e);
	}
	function j(e, t) {
		let n = null;
		return r.segments.forEach((i, a) => {
			let o = (u(a) - u(e)) * t;
			o <= 0 || r.disabled?.[a] || (n === null || o < (u(n) - u(e)) * t) && (n = a);
		}), n;
	}
	function ee(e, n) {
		let i = e.trail.at(-1)?.x ?? e.origin, a = i - e.origin, o = e.highlighted;
		if (e.held && !e.left) Math.abs(a) >= Y.intent && (o = j(o, Math.sign(a)) ?? o);
		else if (Math.abs(a) >= Y.intent) {
			let t = e.trail.filter(({ at: e }) => n >= e && n - e <= 80)[0], a = t ? (i - t.x) / Math.max(.016, (n - t.at) / 1e3) : 0, s = (r.segments[o]?.width ?? 0) * .2;
			o = A(i + x(a * .06, -s, s));
		}
		return r.disabled?.[o] ? j(o, a > 0 ? -1 : 1) ?? t : o;
	}
	let ne = () => {
		let e = C.index;
		return !a || e === null || w || o.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, re = (e) => {
		let { alpha: t, x: n } = C, r = ne();
		if (r !== null) {
			let e = u(r);
			i() || t.value <= .001 ? h(n, e) : n.target !== e && g(n, e, us.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? h(t, a) : t.target !== a && g(t, a, us.fade), v(t, e), v(n, e);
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
			r = e, c.size(e.bar.width, e.bar.height), t = x(t, 0, Math.max(0, e.segments.length - 1)), w && !e.segments[w.index] && (w = null, c.release(), D = !1, o.reset(!1), s.reset()), w || O(t, u(t), Y.settle, y.active || b.active);
		},
		hover(e) {
			C.index = e;
		},
		press(e, n, s = performance.now()) {
			!r.disabled?.[e] && r.segments[e] && (E = !1, D = !1, w = {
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
			}, h(C.alpha, 0), !a && !i() && c.press({
				x: n.x - r.bar.x,
				y: n.y - r.bar.y
			}), O(e, u(e), Y.settle), i() || o.press(s));
		},
		move(e, t = performance.now()) {
			if (!w) return;
			w.trail.push({
				x: e.x,
				at: t
			}), w.trail.length > 24 && w.trail.shift();
			let { bar: n } = r, o = e.x - w.origin, s = A(e.x);
			if (s >= 0 && (w.highlighted = s), s !== w.index && (w.left = !0), !a && !i() && c.move({
				x: e.x - n.x,
				y: e.y - n.y
			}), !w.dragged && (o === 0 || s === w.index && Math.abs(o) <= Z.tapSlop && y.active)) return;
			let l = x(e.x, f(), p()), u = b.target / 2, d = a ? l + (f() === p() || i() ? 0 : te(e.x - l, 12)) : x(e.x, n.x + u, Math.max(n.x + u, n.x + n.width - u));
			w.dragged ? Math.abs(d - w.target) > u && (w.lag += w.target - d) : (w.lag = y.value - d, T.reset()), w.dragged = !0, w.target = d;
			let m = r.segments[w.highlighted]?.width ?? b.value;
			i() ? (h(y, d), h(b, m)) : (y.active = !0, b.target !== m && g(b, m, Y.size));
		},
		release(e, n = performance.now()) {
			if (!w) return t;
			let { dragged: s, painted: l } = w, d = s ? ee(w, n) : w.highlighted;
			return w = null, a || c.release(), e && !r.disabled?.[d] && r.segments[d] && (a && t !== d && !o.raised && !i() && o.press(n), t = d), O(t, u(t), Y.settle), E = !a && !s && o.raised && Math.abs(y.value - y.target) >= Y.releaseDistance, D = s && !l && o.raised && !i(), !E && !D && o.release(n, s), t;
		},
		select(e, n = !0) {
			w || (t = e, O(e, u(e), Y.settle, n), (!n || i()) && (E = !1, D = !1, o.reset(!1), s.reset()));
		},
		advance(e, n) {
			i() && (E = !1, D = !1, o.reset(!1), h(y, y.target), h(b, b.target)), w?.dragged && !i() ? k(e) : v(y, e), v(b, e), E && Math.abs(y.value - y.target) < Y.releaseDistance && (E = !1, o.release(n)), o.advance(n), D && o.progress > 0 && (D = !1, o.release(n, !0)), w && (w.painted = !0), re(e);
			let u = r.bar, d = a ? null : c.advance(e), f = d ? {
				...d.body,
				x: u.x + d.body.x,
				y: u.y + d.body.y
			} : u, p = u.width ? f.width / u.width : 1, g = u.height ? f.height / u.height : 1, _ = m(y.value), T = +!!o.raised;
			o.raised || o.moving ? s.advance(e, f.x + (y.value - u.x) * p, b.target + l * T, _.height + 16 * T) : s.reset();
			let O = S({
				x: f.x + (y.value - u.x + (w?.dragged ? 0 : s.offset)) * p,
				y: f.y + (_.y - u.y) * g,
				width: (b.value + l * o.expansion) * s.sx * p,
				height: (_.height + 16 * o.expansion) * s.sy * g
			}), A = {
				...m(C.x.value),
				x: C.x.value
			}, j = o.progress, M = x(C.alpha.value, 0, 1);
			return {
				bar: f,
				barLight: d?.light ?? 0,
				pill: O,
				lens: O,
				pillAlpha: 1 - j < 1 / 512 ? 0 : 1 - j,
				lensAlpha: j < 1 / 512 ? 0 : Math.min(1, 4 * j),
				lift: j,
				expansion: o.expansion,
				magnify: 1 + (a ? .19 : .16) * o.expansion,
				hoverPill: M > .001 ? S(A) : null,
				hoverAlpha: M,
				selected: t,
				highlighted: w?.highlighted ?? t,
				raised: o.raised,
				moving: !!d?.moving || y.active || b.active || o.moving || s.moving || E || C.alpha.active || C.x.active
			};
		}
	};
}
function al(e, t) {
	let n = t.bar === "capsule" ? m("capsule", e.bar) : b(w(m(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [D("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(D("pill", e.hoverPill, sl(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * us.ink })), e.pillAlpha > .001 && r.push(D("pill", e.pill, sl(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(D("lens", e.lens, m("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function ol(e) {
	return e.lensAlpha <= .001 ? [] : [D("slider", e.lens, m("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		selectionLens: "segment"
	})];
}
function sl(e, t, n, r) {
	if (r !== null) return m(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function cl(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function ll(e = {}) {
	let t = _(), n = _(), r = _(), i = _(), a = _(0), o = [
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
			t ? g(e, i, ds.slide) : h(e, i);
		});
	};
	return {
		target(o, u) {
			if (!o) {
				c && g(a, 0, ds.fade), c = !1, s = void 0;
				return;
			}
			let d = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !c) l(o, !1);
			else if (u !== void 0 && u === s) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || h(t, o.x), n.active || h(n, o.y), g(r, o.width, ds.slide), g(i, o.height, ds.slide), d && l(o, !1));
			} else l(o, !d);
			s = u, c || g(a, 1, ds.fade), c = !0;
		},
		advance(e) {
			let s = !1;
			for (let t of o) s = v(t, e) || s;
			s = v(a, e) || s;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * ds.leadSeconds, t * ds.maxLead);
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
var ul = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = m(t, e.rect), a = r ? p(e.rect, r.size, r.radii, i) : i;
	return [D("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
}, dl = {
	width: 37,
	height: 24
};
function eu(e = {}) {
	let t = rl(!0), n = cc(), r = !1;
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
		advance(i, a, o, s = dl) {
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
function tu(e, t, n = !1, r = "switch") {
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
	return n ? C(u, f, d) : C(u, d, f);
}
function nu(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = tu(e, t, n, r);
	return [D(r === "slider" ? "slider" : "thumb", i, m("capsule", i), {
		alpha: Math.min(1, t.clarity ?? t.progress),
		lift: t.clarity ?? t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function ru(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = _(+!!e), a = eu(t), o = _(Number(e)), s = null, l = () => t.reducedMotion?.() ?? !1, u = 0;
	function d(e, t = !1) {
		if (i.target !== e && (u += 1), l()) h(i, e);
		else if (i.target !== e) {
			let n = t ? e ? Z.pointerOn : Z.pointerOff : Z.travel;
			g(i, e, n);
		}
	}
	function f(e, t = !1) {
		o.target !== Number(e) && g(o, Number(e), t ? Z.pointerWell : e ? Z.wellOn : Z.wellOff, 0);
	}
	return {
		get pressed() {
			return a.pressed;
		},
		get revision() {
			return u;
		},
		save() {
			let e = [c([i, o]), a.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			u += 1, n = e;
		},
		setChecked(e, t = !0) {
			r = e, s || (t ? (d(Number(e)), f(e)) : (u += 1, h(i, Number(e)), h(o, Number(e))));
		},
		press(e, t, n = !1) {
			s || (u += 1, s = {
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
			let t = n.rtl ? -1 : 1, r = (e - s.x) * t, i = n.width / 2, a = s.start ? -t : t, o = (s.x - i) * a >= 0, c = n.thumbSize ? n.width - n.thumbSize.width : n.travel, u = o && !s.moved && (e - s.x) * a < c ? s.start : (e - i) * t >= 0;
			if (u !== s.landing && (s.moved = !0, s.landing = u, f(u, !s.touch)), !s.touch) {
				d(Number(u), !0);
				return;
			}
			let p = Number(s.start) * n.travel + r, m = x(p, 0, n.travel);
			d((m + (l() ? 0 : te(p - m, Z.pullLimit))) / n.travel);
		},
		release(e, t, i = !0) {
			if (!s) return null;
			let o = (s.last - s.x) * (n.rtl ? -1 : 1), c = s.moved ? s.landing : Math.abs(o) > Z.tapSlop ? o > 0 : s.touch || i ? !r : r, l = e ? c : r;
			u += 1;
			let p = !s.touch;
			return s = null, a.release(t), d(Number(l), p), f(l, p), e ? l : null;
		},
		advance(e, t) {
			l() && (h(i, i.target), h(o, o.target)), v(i, e), v(o, e), Math.abs(o.value - o.target) < .001 && Math.abs(o.velocity) < .01 && h(o, o.target);
			let c = i.value * n.travel * (n.rtl ? -1 : 1), u = a.advance(e, t, c, n.thumbSize);
			return {
				...u,
				position: i.value,
				offset: c,
				well: o.value,
				on: s?.landing ?? r,
				moving: i.active || o.active || u.moving
			};
		}
	};
}
// src/motion/slider.ts
function iu(e = {}) {
	let t = eu({
		...e,
		kind: "slider"
	}), n = _(), r = 1, i = !1, a = X.follow, o = !1, s = 1e400, l = !1, u = !1, d = null, f = 0, p = !1, m = !1, y = !1, b = Q();
	return {
		get pressed() {
			return t.pressed || p;
		},
		get revision() {
			return f;
		},
		save() {
			let e = [c([n]), t.save()], r = {
				initialized: o,
				upperLimit: s,
				returning: l,
				seeking: u,
				seekTarget: d,
				glide: y,
				settling: m
			};
			return () => {
				for (let t of e) t();
				({initialized: o, upperLimit: s, returning: l, seeking: u, seekTarget: d, glide: y, settling: m} = r);
			};
		},
		press(e, n = !1, o = !1, s, c = !1, h = !1) {
			if (t.pressed || p) return;
			f += 1;
			let g = s !== void 0 && Number.isFinite(s) ? x(s, 0, 2) : +!o;
			i = g === 0, a = {
				...X.follow,
				response: Math.max(.001, X.follow.response * g)
			}, r = n ? -1 : 1, l = m = !1, u = c, d = null, b.reset(), (p = y = h && c) || t.press(e, h);
		},
		project(t, a, s) {
			let c = X.projection * t * r;
			return !o || i || e.reducedMotion?.() || a <= 0 || s <= 0 || Math.abs(c) < X.minimumProjection ? null : x(n.value / a + c / s, 0, 1);
		},
		release(e, n = !1) {
			f += 1, l = !0, m = n, p = !1, t.release(e);
		},
		advance(c, f, _, S = 0, C, w = 1e400) {
			let T = e.reducedMotion?.() ?? !1, E = !i && Number.isFinite(w) && w > 0 && C ? (w + C.width) / w : 1, D = _ + ((t.pressed || p) && !T ? S / E : 0), O = t.pressed || p;
			if (y && !O && !n.active && D === n.target && (y = !1), u && (d ??= D, D !== d && (u = !1)), !o || T || i && !y && !m || !O && !n.active && !l && !u) h(n, i && O && !T ? b.advance(D, c) : D);
			else if (D !== n.target) {
				let e = m ? X.follow : y ? X.mouseSeek : u ? X.seek : a;
				g(n, D, e);
			}
			o = !0, O || (n.active || (m = !1), l = !1, u = !1), v(n, c), Number.isFinite(w) ? s = w : S > 0 ? s = _ : _ > s && (s = 1e400);
			let k = x(n.value, 0, s), A = te((n.value - k) * E, X.pullLimit), j = t.advance(c, f, (k + A * (X.drift + X.stretch / 2)) * r, C);
			return {
				...j,
				position: k,
				pull: A,
				lensOffset: j.lensOffset ?? 0,
				moving: n.active || O && b.moving || j.moving
			};
		}
	};
}
export { Z as _, nu as a, oi as b, il as c, ol as d, ic as f, X as g, ls as h, tu as i, cl as l, ac as m, ru as n, ll as o, tc as p, eu as r, ul as s, iu as t, al as u, as as v, rr as x, is as y };
