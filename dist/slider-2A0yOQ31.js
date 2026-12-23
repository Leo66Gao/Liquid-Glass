import { a as e, i as t, l as n, n as r, r as i, t as a, u as o } from "./backdrop-DqeDPpGv.js";
import { A as s, B as c, D as l, F as u, G as d, H as f, K as p, L as m, M as h, R as g, T as _, V as v, X as y, _ as b, a as x, b as S, d as C, f as w, g as T, h as E, i as D, j as O, k, l as A, m as j, p as M, q as N, u as ee, v as te, x as ne, z as re } from "./range-DhYpA9M4.js";
import { n as ie, t as ae } from "./detect-BHTmOupb.js";
// src/core/material.ts
var P = (e) => Math.min(1, Math.max(0, e)), F = (e, t, n) => e + (t - e) * n;
function oe(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .36 : .25)),
		pull: Math.min(t ? 1.3 : 1, 120 / e),
		falloff: 0
	};
}
var se = (e, t, n) => P((e - t) / (n - t));
function ce(e) {
	var t;
	let { kind: n, appearance: r, tint: i } = e, a = r === "dark", o = Math.max(1, Math.min(e.width, e.height)), s = (t = e.tintAmount) === "clear" ? 0 : t === "tinted" ? 1 : t === void 0 || t === "default" || !Number.isFinite(t) ? .5 : P(t), c = P(s * 2), l = P(s * 2 - 1), u = {
		kind: n,
		appearance: r,
		tint: i,
		touch: !!e.touch,
		dim: P(e.dim ?? 0),
		solid: P(e.solid ?? 0)
	};
	if (n === "clear") {
		let t = l > 0;
		return {
			...u,
			frost: t ? 5 : e.floating ? 3 : 0,
			...oe(o, !0),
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
	let d = e.floating === "banner" && !e.touch ? Math.max(160, o) : o, f = function(e) {
		return P((e - 64) / 96);
	}(d), p = P(e.shadowLift ?? 0), m = e.floating === "banner", h = e.floating && !(m && e.touch) ? de(a, e.floating, !!e.touch) : p > 0 ? ue(le(f), de(a, !0), p) : le(f), g = a ? .5 * l : .2 * c + .3 * l, _ = a ? F(.125, .108, f) : .407, v = a ? 1.125 : F(.995, 1.05, f);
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
			...oe(o, !1),
			bleed: 0,
			sharp: 0,
			lighten: 0,
			fill: 0,
			lift: e * (1 - g) + (a ? e : 1) * g,
			gain: t * (1 - g),
			curve: n,
			saturation: r * (1 - g),
			shine: a ? .155 : .132,
			sheen: 0,
			hairline: a ? .237 : .233,
			hairlineCap: a ? -3 : -8,
			shadow: null
		};
	}
	let y = F(.6, F(.45, .35, c), se(d, 64, 104));
	return {
		...u,
		frost: 5,
		...m && !e.touch ? {
			bezel: 20,
			pull: 60 / (o / 2),
			falloff: 0
		} : oe(o, !1),
		bleed: f * (a ? .8 : .5),
		sharp: 1 - se(d, 64, 136),
		lighten: F(.675, .92, c) * (a ? -1 : 1),
		fill: .5 * c + .5 * l,
		lift: _ * (1 - g) + (a ? _ : 1) * g,
		gain: (v - _) * (1 - g),
		curve: a ? 1 - y : 0,
		saturation: (a ? 1.28 : 1.17) * (1 - g),
		shine: a ? .155 : .132,
		sheen: 0,
		hairline: m ? a ? .6 : .27 : a ? .237 : .233,
		hairlineCap: a ? -3 : -8,
		shadow: h,
		...e.touch && e.floating === !0 && !u.dim && !u.solid ? {
			frost: 9,
			spread: 21,
			saturation: (a ? 1.2 : 1) * (1 - g),
			...!a && {
				lift: _ * (1 - g) + g + .01,
				gain: (v - _) * (1 - g) - .022
			}
		} : null
	};
}
function le(e) {
	let t = F(2.2, 12, e);
	return {
		x: 0,
		y: F(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			F(.012, .12, e)
		]
	};
}
function ue(e, t, n) {
	return {
		x: F(e.x, t.x, n),
		y: F(e.y, t.y, n),
		blur: F(e.blur, t.blur, n),
		spread: F(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			F(e.color[3], t.color[3], n)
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
// src/core/adapt.ts
var tt = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function nt(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var rt = {
	light: [.34, .48],
	dark: [.46, .63]
}, it = .35, at = .25, I = 1.5, ot = .5, st = .29, ct = .55, lt = .06, ut = 1, dt = 88;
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
function nn(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (e.kind === "clear" && e.dims === !1) return e.appearance;
	if (!t) return e.kind === "clear" ? rn(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return rn(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = rt[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function rn(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function L(e, t, n, r) {
	if (!n || nn(e, r, t) !== nn(e, n, t)) return !0;
	if (e.kind === "clear") {
		if (e.dims === !1) return !1;
		let t = V(n), i = V(r);
		return Math.abs(i.dim - t.dim) >= lt || Math.abs(i.frost - t.frost) >= ut;
	}
	return tt.some((e) => Math.abs(r[e] - n[e]) > R);
}
var R = .03, z = .45;
function an(e, t, n) {
	let r = t.kind === "clear" ? z : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of tt) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function on(e, t, n) {
	return L(t, e.tone, e.target, n) ? {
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
function sn(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of tt) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of tt) n[e] /= t;
	return n;
}
var B = (e) => U(.1, .4, e.detail);
function V(e) {
	let t = B(e);
	return {
		dim: it * U(.3, .75, Math.max(e.luma, 2 * e.bright)) + at * t * U(.03, .2, e.bright),
		frost: 3 * t
	};
}
function cn(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? ct : st)), n = o, r = { ...n };
			for (let t of tt) r[t] = n[t] + (a[t] - n[t]) * e;
			tt.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = t.kind === "regular" && !t.flips, l = nn(t, a ?? o, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + i, c || !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, s = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = i / y, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), g = e.mix;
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
	let i = B(t);
	if (e.kind === "clear") {
		let n = V(t), i = Math.max(e.frost, function(e) {
			return Math.round(e / 1.5) * 1.5;
		}(n.frost)), a = r * r * (3 - 2 * r);
		return H({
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
	if (!s) return H(o);
	let c = t.luma * (1 - i) * (1 - U(.1, .4, t.contrast)), l = (1 + I * i) * (1 - ot * U(.6, .95, c));
	return H({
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
function H(e) {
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
function U(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/scene/ios/boost.ts
function dn(e = document.body) {
	let t = document.createElement("div");
	t.className = ee, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
	let n = document.createElement("span");
	return n.className = C, {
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
var er = {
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
}, tr = "liquid-glass", nr = "worker.", W = /* @__PURE__ */ new Set();
function rr(e) {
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
			if (!W.has(e)) {
				W.add(e);
				try {
					performance.mark(e, { detail: { source: tr } });
				} catch {
					performance.mark(e);
				}
			}
		},
		merge(e) {
			for (let t of i) t(e);
			if (s) for (let t in e) {
				let n = e[t];
				n && f(t.startsWith(nr) ? t : nr + t, n.count, n.ms);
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
var ir = 500, G = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function ar(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function or(e, t, n) {
	let r = document.createElement("div");
	r.className = E, r.setAttribute("aria-hidden", "true"), r.setAttribute("data-lg-ignore", "");
	let i = document.createElement("div");
	i.className = T, i.dir = "ltr";
	let a = document.createElement("div");
	a.style.width = `${G.extent}px`, a.style.height = `${G.extent}px`, i.append(a), r.append(i), e.append(r);
	let o = G.extent / 2 - G.extent / 2 % G.period, s = new AbortController(), c = {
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
			return t - t % G.period;
		}, n = t(i.scrollLeft), r = t(i.scrollTop);
		if (n === 0 && r === 0) return;
		let a = {
			left: i.scrollLeft,
			top: i.scrollTop
		};
		i.scrollLeft = a.left - n, i.scrollTop = a.top - r, u += a.left - i.scrollLeft, d += a.top - i.scrollTop;
	}, D = () => {
		window.clearTimeout(g), g = window.setTimeout(() => {
			p && (p = !1, v?.(), v = null, f = null, t.rest?.()), w();
		}, G.idleMs);
	}, O = () => {
		let e = S();
		if (n.telemetry.tick(er.inputSample), !e) return;
		let r = {
			left: b(),
			top: x()
		};
		(r.left !== _.left || r.top !== _.top) && (_ = r, n.telemetry.tick(er.inputUnique), p ? t.coast?.(e) : t.move(e));
	}, k = (e) => {
		window.clearTimeout(g), p = !1, f || w(!0), f = {
			x: e.x,
			y: e.y,
			left: b(),
			top: x()
		}, _ = {
			left: f.left,
			top: f.top
		}, v ??= n.addSampler(O), n.wake();
	}, A = (e, n) => {
		y && (y = !1, e && O(), t.up(e, e && n ? j(n) : void 0), e && t.coast ? (p = !0, D()) : (f = null, v?.(), v = null, ar(i, G.haltFrames), D()));
	}, j = (t) => {
		let n = e.getBoundingClientRect(), r = e.offsetWidth / (n.width || 1), i = e.offsetHeight / (n.height || 1);
		return {
			x: (t.clientX - n.left) * r,
			y: (t.clientY - n.top) * i
		};
	};
	i.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "touch" || y) return;
		let n = j(e);
		t.down(n) && (y = !0, k(n));
	}, { signal: s.signal });
	let M = (e) => {
		m = e.targetTouches.length;
		let t = Array.from(e.changedTouches ?? []).find((e) => e.identifier === h);
		(t || m === 0) && (h = void 0, ee = !1, ne(), A(e.type === "touchend", t), D());
	}, N = 0, ee = !1, te = (e) => {
		!e.cancelable || e.targetTouches.length > 1 || (e.preventDefault(), ee = !0);
	}, ne = () => {
		window.clearTimeout(N), i.addEventListener("touchstart", te, {
			passive: !1,
			signal: s.signal
		}), N = window.setTimeout(() => i.removeEventListener("touchstart", te), ir);
	};
	i.addEventListener("touchmove", (e) => {
		let n = ee && y ? e.targetTouches[0] : void 0;
		n && t.move(j(n));
	}, c), i.addEventListener("touchstart", (e) => {
		m || (h = e.targetTouches[0]?.identifier), m = e.targetTouches.length, n.wake();
	}, c), i.addEventListener("touchend", M, c), i.addEventListener("touchcancel", M, c), i.addEventListener("scroll", () => {
		D(), n.wake();
	}, c), i.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: s.signal });
	let re = typeof ResizeObserver < "u" ? new ResizeObserver(C) : null;
	re?.observe(e);
	let ie = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, ae = () => {
		ie?.removeEventListener?.("change", ae), ie = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, ie?.addEventListener?.("change", ae), C();
	};
	return ie?.addEventListener?.("change", ae), C(), w(!0), {
		element: r,
		get active() {
			return y;
		},
		destroy() {
			s.abort(), re?.disconnect(), ie?.removeEventListener?.("change", ae), window.clearTimeout(g), v?.(), r.remove();
		}
	};
}
// src/scene/tripwire.ts
var sr = 4, cr = [.05, .95];
function lr(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = b, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (cr[0] ?? 0) || e.intersectionRatio >= (cr[1] ?? 1)) && (n = !1, e());
	}, { threshold: cr });
	return r.observe(t), {
		arm() {
			let e = sr / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
			t.style.top = `${r - i - e}px`, t.style.height = `${e * 2}px`, n = !0;
		},
		destroy() {
			r.disconnect(), t.remove();
		}
	};
}
// src/scene/pacer.ts
var K = {
	displayHz: 120,
	samplesPerFrame: 2,
	afterVsyncMs: -1,
	showAfterMs: 3,
	slackMs: 1.5,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, ur = 1e3 / K.displayHz - 1e3 / K.displayHz / K.samplesPerFrame / 2, dr = 1e3 / K.displayHz, ei = dr / K.samplesPerFrame;
function ti() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * dr + K.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % dr) / dr;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + K.slackMs) / dr) * dr;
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
		v.active && !v.pinned && (window.clearTimeout(v.hold), v.hold = window.setTimeout(x, K.holdMs));
	}, w = () => {
		s && cancelAnimationFrame(s), s = 0, l(), o = !1, e.park(), D?.arm(), C();
	}, T = (n, i = !1) => {
		if (s = 0, a || !o) return;
		let c = n ?? (t ? y.frameAt(performance.now()) : performance.now());
		if (e.sample(c), !i) {
			if (g && c - p < ur && c - m < ur) {
				E();
				return;
			}
			if (!g && !_ && c - h < ur && c - f <= K.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, K.stepCapFrames / K.displayHz);
		if (l && (i || c - p >= ur) && e.inFlight() < K.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(er.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(er.gap, c - t)), f = c;
		} else l && c - m >= ur ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > K.parkAfterMs ? w() : E();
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
	let D = lr(() => k.wake()), O = () => {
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
function ri(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function ii(e, t, n) {
	return c([
		ri(e.borderTopLeftRadius, t, n),
		ri(e.borderTopRightRadius, t, n),
		ri(e.borderBottomRightRadius, t, n),
		ri(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
var ai = /* @__PURE__ */ new WeakMap();
function oi(e) {
	let t = ai.get(e);
	return t || (t = getComputedStyle(e), ai.set(e, t)), t;
}
var si = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function ci(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * si(n ?? oi(e));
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
		s *= si(e === 0 && n ? n : oi(r)), t.set(r, s);
	}
	return s;
}
function li(e, t, n, r, i, o) {
	let s = (t.width > 0 ? e.width / t.width : 1) || 1, c = (t.height > 0 ? e.height / t.height : 1) || 1, [l, u, d, f] = n, p = -f, m = -l, h = t.width + u, g = t.height + d, _ = i >= .5 ? i + .5 : 0, v = _ > 0 ? 2.5 * _ + Math.max(4, _) + 2 : 0;
	for (let e of r) {
		let t = e.rect, n = a(e) + v;
		p = Math.min(p, t.x - n), m = Math.min(m, t.y - n), h = Math.max(h, t.x + t.width + n), g = Math.max(g, t.y + t.height + n);
	}
	return e.x + p * s - 1 < o.width && e.x + h * s + 1 > 0 && e.y + m * c - 1 < o.height && e.y + g * c + 1 > 0;
}
function ui(e, t, n) {
	n === "child" ? (e.parentNode !== t || t.firstChild !== e) && t.prepend(e) : e.nextSibling !== t && t.before(e);
}
var di = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function ea(e) {
	for (let t of di) e.style[t] = "";
}
function ta(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function na(e, t, n, r) {
	let i = (t, n) => Math.abs(e.width - t) <= 1 && Math.abs(e.height - n) <= 1, a = t.findLastIndex(({ pixels: e }) => i(e.width, e.height)), { width: o, height: s } = e.style;
	return a >= 0 || i(parseFloat(o) * r, parseFloat(s) * r) ? a : t.findLastIndex(({ frame: e }) => e <= n);
}
function ra(e, t, n) {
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
function ia(e, t) {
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
var aa = -3 * Math.PI / 4;
function oa(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return aa;
}
function sa(e, t, n, r = .09) {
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
var ca = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), la = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], ua = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, da = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, eo = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, to = {}, no = 300, ro = 7, io = 24, ao = 120, oo = (e) => !e || e[3] === 0, so = /var\(|currentcolor|light-dark\(|color-mix\(/i, co = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]", lo = 3, uo = (e, t) => t && !e.matches(co), J = { matches: !1 }, es = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? J : J, ts = (e, t, n) => e ? nt(o(e, t, n ?? void 0)) : null, ns = null;
function rs(e, t) {
	ns = {
		createRenderClient: e,
		createCapture: t
	};
}
function is(a = {}) {
	let s = a.root ?? document.body, c = s.ownerDocument;
	M(c);
	let l = ie(), p = rr({ enabled: a.telemetry ?? !1 });
	p.mark("liquid-glass:scene");
	let g = es("(prefers-color-scheme: dark)"), _ = es("(prefers-reduced-motion: reduce)"), v = es("(pointer: fine)"), y = a.toneFlips ?? "auto", b = a.platform ?? "auto", x = () => b === "auto" ? !l && v.matches ? "mac" : "ios" : b, C = () => s.setAttribute("data-lg-platform", x());
	C();
	let T = es("(pointer: coarse)"), E = a.appearance ?? "auto", D = a.material ?? "regular", O = a.tintAmount, k = a.backdrop, A = a.adaptive ?? !0, N = a.specular ?? !1, ee = (e) => e.options.specular ?? N, re = () => E === "auto" ? g.matches ? "dark" : "light" : E, P = (e) => e.options.appearance ?? re(), F = (e) => (y === !0 || x() === "mac") && (e.options.adaptive ?? A), oe = (e) => y === !0 && (e.options.material ?? D) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && function(e, t, n) {
		return !n && Math.min(e, t) <= dt;
	}(e.size.width, e.size.height, !!e.options.floating), se = 0, le = (e) => {
		let t = e.options.tint, n = e.tintCache;
		if (!t) return n.raw !== null && (n.raw = null, n.dynamic = !1, n.rgba = null, n.tone = null), n;
		if (n.raw === t && (!n.dynamic || n.frame === se)) return n;
		let r = so.test(t), i = o(t, e.element, e.computedStyle ?? void 0);
		return n.raw = t, n.dynamic = r, n.rgba = i, n.tone = nt(i), n.frame = se, n;
	}, ue = (e) => ({
		kind: e.options.material ?? D,
		appearance: P(e),
		flips: oe(e),
		dims: y === !0,
		tintTone: le(e).tone
	}), de = null, tt = (e = !1) => {
		if (z || R || !J || !is) return;
		let t = at();
		de && t.every((e, t) => e === de?.[t]) && !e || (de = t, J.destroy(), J = is(s, X, { backdrop: t }));
	}, rt = [], it = null, at = () => {
		let e = null;
		if (k && it?.option === k ? e = it.color : k && (e = o(k, s), so.test(k) || (it = {
			option: k,
			color: e
		})), e) return e;
		let t = 0;
		for (let e = s; e; e = e.parentElement, t += 1) {
			let r = rt[t];
			r?.node !== e && (rt.length = t, r = {
				node: e,
				style: getComputedStyle(e),
				text: "",
				color: null
			}, rt.push(r));
			let i = r.style.backgroundColor;
			i !== r.text && (r.text = i, r.color = n(i));
			let a = r.color;
			if (a && !oo(a)) return a;
		}
		return re() === "dark" ? [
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
	}, I = /* @__PURE__ */ new Map(), ot = /* @__PURE__ */ new Map(), st = [], ct = [], lt = (e) => {
		let t = st;
		t.length = 0;
		for (let n of I.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && F(n) && !e(n) && (n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (ot.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = ot, r = ct, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= io && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= io, a = (e, t) => (e.options.material ?? D) === (t.options.material ?? D) && P(e) === P(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > io) break;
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
	}, ut = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Set(), rn = 1, L = 0, R = !1, z = null, B = !0, V = !0, H = !0, U = !0, tr = !0, nr = "", W = !1, ir = !1, G = !1, ar = 0, sr = window.innerWidth, cr = window.innerHeight, lr = !1, ur = -1e400, dr = -1e400, ei = /* @__PURE__ */ new Float32Array(), ti = !1, ri = [], ai = 0, oi = 0, si = -1e400, di = () => {
		ai = 0, !R && !z && p.mark("liquid-glass:drawn");
		let e = ri.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, q = null, J = null, is = null, cs = /* @__PURE__ */ new Set(), Y = null, ls = null, us = /* @__PURE__ */ new Map(), X = {
		surfaceOf(e) {
			let t = e instanceof HTMLElement ? I.get(e) : void 0;
			return t ? {
				id: t.id,
				labelsInGlass: t.options.labelsInGlass,
				body: t.options.body,
				rank: t.rank || void 0
			} : null;
		},
		surfaces: () => I.keys(),
		surfaceRect(e) {
			if (!G) return null;
			let t = e instanceof HTMLElement ? I.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : eo : null;
		},
		scriptedAnimations: () => s.getRootNode() === c ? ac.scriptedAnimations() : null,
		onScrolled() {
			ur = performance.now(), V = !0, $.requestFrame();
		},
		send(e, t) {
			if (q) q.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => W || ir || ac.active,
		telemetry: p
	}, Z = (e, t) => {
		if (!(R || z)) {
			p.mark("liquid-glass:engine"), is = t, q = e({
				desynchronized: ae(),
				telemetry: p,
				onError: (e) => queueMicrotask(() => sd(e)),
				onLost: () => {
					sc(), ai = 0;
					for (let e of I.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", uo(e.element, e.options.body));
				},
				onReady: () => {
					R || z || (B = !0, Q.drawNow());
				}
			}), Y = q.onPresented(el), ls = q.onBackdrop((e) => {
				p.mark("liquid-glass:first-reading"), se += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = us.get(t.id);
					e && (e.adapt = an(e.adapt, ue(e), tn(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = ot.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : sn(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = on(e.adapt, ue(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of I.values()) q.attach(e.id, e.canvas);
			de = at(), J = is(s, X, { backdrop: de });
			for (let e of cs) e.stop = J.addSource(e.element);
			B = !0, V = !0, H = !0, tr = !0, nr = "", q.inFlight() < 2 && Q.drawNow();
		}
	}, ds = !1, ec = () => {
		ds || R || z || (ds = !0, queueMicrotask(() => {
			ds = !1, !R && !z && B && q && J && q.inFlight() < 2 && Q.drawNow();
		}));
	}, tc = l ? dn(c.body) : null, nc = l && c.defaultView ? h(c.defaultView, (e) => {
		R || z || e.closest("[data-lg-ignore]") || (V = !0, $.invalidate(e));
	}) : u, rc = NaN, ic = l ? c.createElement("div") : null;
	ic && (ic.className = w, ic.setAttribute("aria-hidden", "true"), ic.setAttribute("data-lg-ignore", ""), c.body.append(ic));
	let ac = e(c, () => {
		V = !0, $.requestFrame();
	}), Q = ni({
		gesture: l,
		boost: tc,
		telemetry: p,
		sample() {
			for (let e of nn) e();
		},
		wants(e) {
			if (z) return {
				draw: B || W,
				awake: lr
			};
			let t = ac.peek();
			(B || W || t) && (V || ir || t) ? ti = !0 : l || lr || e - dr >= 80 ? (dr = e, ti = !1, J?.scrolledFrom(ei) && (B = !0, V = !0, ur = e)) : ti = !0;
			let n = B || W || t || ac.check(!0);
			return {
				draw: n,
				awake: n || lr || e - ur < ao
			};
		},
		inFlight: () => q?.inFlight() ?? 0,
		draw: (e, t) => ad(e, t),
		step(e, t) {
			td(e, t), B = !0;
		},
		park() {
			W = !1, ir = !1;
		}
	}), oc = 0, sc = () => {
		oc &&= (cancelAnimationFrame(oc), 0);
	}, cc = () => {
		if (oc = 0, R || z) return;
		let e = !1, t = T.matches ? 40 : 12;
		for (let n of I.values()) {
			n.enterFrom > 0 && oi >= n.enterFrom ? (n.enterPolls += 1, !dc(n) && n.enterPolls < 12 && (e = !0)) : uc(n) && (n.labelsPolls += 1, dc(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : na(i, a, oi, window.devicePixelRatio || 1);
			o >= 0 && (da(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? oc = requestAnimationFrame(cc) : ai !== 0 && oi >= ai && di();
	}, lc = () => {
		if (!q || !J || W || ac.active || !J.settled()) return !1;
		for (let e of I.values()) if (e.pendingGeometry || l && S.has(e.element)) return !1;
		for (let e of I.values()) if (e.visible && !e.culled && F(e) && e.adapt.shown === null) return !1;
		return !0;
	}, uc = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && oi >= e.labelsFrom && e.labelsPolls < ro && T.matches;
	function dc(e) {
		if (e.enterFrom > 0 && oi >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && J?.invalidate(e.element);
		}
		return !uc(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && oi >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function el(e) {
		p.mark("liquid-glass:first-present"), oi = e;
		for (let e of I.values()) !dc(e) && (e.enterPolls < 12 || uc(e)) && !oc && (oc = requestAnimationFrame(cc));
		ai !== 0 && e >= ai && !oc && di();
	}
	let tl = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), nl = new MutationObserver((e) => {
		let n = !1, r = !1, a = /* @__PURE__ */ new Set();
		for (let i of e) {
			if (tl(i.target) || te(i)) continue;
			if (i.attributeName === "data-lg-press" && i.target instanceof HTMLElement) {
				let e = I.get(i.target);
				e && (H = !0, e.styleDirty = !0, n = !0);
				continue;
			}
			if (i.type === "attributes" && (i.attributeName?.startsWith("data-lg-") ?? !1) || l && i.attributeName === "style" && i.target instanceof HTMLElement && (i.target.hasAttribute("data-lg-slider-fill") || i.target.hasAttribute("data-lg-slider-track")) && t(i.oldValue, i.target.getAttribute("style"))) continue;
			n = !0;
			let e = i.target;
			if (i.type === "childList") ar += 1, H = !0, r = !0;
			else if (e instanceof HTMLElement) {
				if (i.attributeName === "style" && t(i.oldValue, e.getAttribute("style"))) continue;
				ar += 1;
				let n = I.get(e);
				n ? (n.cssRadii = null, n.styleDirty = !0) : i.attributeName === "style" || (i.attributeName?.startsWith("aria-value") ?? !1) ? r || a.add(e) : !r && e.querySelector("[data-lg-surface]") && (H = !0, r = !0);
			} else ar += 1;
		}
		if (n) {
			if (ac.hint(), r) for (let e of I.values()) e.styleDirty = !0;
			else for (let e of a) {
				let t = !1;
				for (let n of I.values()) e.contains(n.element) && (t = n.styleDirty = !0);
				t && !H && (H = i(e, I.keys()));
			}
			V = !0, $.requestFrame();
		}
	});
	nl.observe(s, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let rl = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		ar += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? I.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, ru(e, (e) => e()));
		}
		V = !0, $.requestFrame();
	}) : null;
	rl?.observe(s);
	let il = s.getBoundingClientRect().width, al = new MutationObserver(() => {
		let { width: e } = s.getBoundingClientRect();
		e !== il && J?.invalidate(), il = e, ar += 1, V = !0, $.requestFrame();
	});
	for (let e = s.parentElement; e; e = e.parentElement) al.observe(e, { attributes: !0 });
	let ol = new AbortController(), sl = {
		passive: !0,
		capture: !0,
		signal: ol.signal
	}, cl = (e) => {
		j(e) || (ar += 1, ur = performance.now(), V = !0, $.requestFrame());
	};
	window.addEventListener("scroll", cl, sl);
	let ll = () => {
		ar += 1;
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
	]) window.addEventListener(e, ll, sl);
	window.addEventListener("resize", cl, sl), window.visualViewport?.addEventListener("resize", cl, sl), window.visualViewport?.addEventListener("scroll", cl, sl), window.addEventListener("touchstart", () => {
		lr = !0, Q.pin(!0), Q.wake();
	}, sl);
	let ul = (e) => {
		e.touches.length > 0 || (lr = !1, Q.pin(!1), Q.wake());
	};
	window.addEventListener("touchend", ul, sl), window.addEventListener("touchcancel", ul, sl);
	let dl = () => {
		if (E === "auto") {
			for (let e of I.values()) e.element.setAttribute("data-lg-appearance", P(e));
			U = !0, $.requestFrame();
		}
	};
	g.addEventListener?.("change", dl);
	let eu = () => {
		if (b === "auto") {
			C();
			for (let e of I.values()) e.material = null;
			U = !0, $.requestFrame();
		}
	};
	v.addEventListener?.("change", eu);
	let tu = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= ii(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : d(e.options.radius, n);
	}, nu = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== ar;
		if (o && (e.visibilityChecked = ar), !function(e, t) {
			return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
				visibilityProperty: !0,
				contentVisibilityAuto: !0
			}));
		}(o ? n : to, a)) {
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
		let u = e.border;
		(u.left !== n.clientLeft || u.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		});
		let d = l ? S.get(n) : void 0, p = e.surfaceParent?.element, m = l && p ? S.get(p) : void 0;
		e.screen = d ?? (m && p ? ne(n.getBoundingClientRect(), p.getBoundingClientRect(), m) : f(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = (a.overflowX !== "visible" || a.overflowY !== "visible") && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !T.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (T.matches || e.options.steady) && (c && ru(e, (e) => ou.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let h = e.screen, g = no + e.reach;
		if (e.opacity = h.x + h.width < -g || h.y + h.height < -g || h.x > sr + g || h.y > cr + g ? NaN : d ? 1 : ci(n, t, a), c || !s || e.options.radius === null) {
			let t = tu(e, a);
			(c || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, ru = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!T.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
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
	}, iu = (e) => {
		let t = e.options.material ?? D, n = P(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = le(e).rgba, { floating: o, solid: s, dim: c, overhang: l, lensHeight: u, shadowLift: d } = e.options, f = !!o && e.element.hasAttribute("inert") && e.element.matches(co), p = F(e), { mix: m, shown: h, tone: g, labels: _ } = e.adapt, v = p && (t !== "clear" || y === !0) ? h : null, b = p && oe(e.adaptParent ?? e), S = e.materialInputs, C = S.kind === t && S.tintAmount === O && S.look === n && S.width === r && S.height === i && la(S.tint, a) && S.floating === o && S.solid === s && S.dim === c && S.exiting === f && S.flipping === b && S.mix === m && (S.levels === v || S.levels !== null && v !== null && S.levels.luma === v.luma && S.levels.contrast === v.contrast && S.levels.bright === v.bright && S.levels.detail === v.detail) && S.tone === g && S.adapts === p && S.labels === _ && S.shadowLift === d;
		if (e.material && C) return e.material;
		S.kind = t, S.tintAmount = O, S.look = n, S.width = r, S.height = i, S.tint = a, S.floating = o, S.solid = s, S.dim = c, S.exiting = f, S.flipping = b, S.mix = m, S.levels = v, S.tone = g, S.adapts = p, S.labels = _, S.shadowLift = d;
		let w = v ? `${v.luma.toFixed(3)},${v.contrast.toFixed(3)},${v.bright.toFixed(3)},${v.detail.toFixed(3)}` : "", T = `${t}|${String(O)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${s}|${c}|${x()}|${f}|${b ? m.toFixed(3) : ""}|${w}|${g}|${p ? _.toFixed(3) : ""}|${d.toFixed(3)}`;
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
				touch: x() === "ios",
				tintAmount: O,
				shadowLift: d
			}), y = b ? ln(h("light"), h("dark"), m) : h(n), S = un(y, v, g, p ? _ : void 0);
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
				tintAmount: O
			}) : y, w = p ? un(C, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, g) : C;
			e.reach = e.options.bleed ?? et(w, u) + Math.ceil(l);
		}
		return e.material;
	}, au = (e) => {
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
	}, ou = [], su = 0, cu = 0, lu = null, uu = !1, du = 1 / 60, ed = () => {
		let e = !1;
		for (let t of I.values()) if (ee(t)) {
			e = !0;
			break;
		}
		e && !lu ? lu = ia(window, () => $.requestFrame()) : !e && lu && (lu.release(), lu = null);
	}, td = (e, t) => {
		let n = !1, r = !1;
		rc = e;
		for (let i of [!0, !1]) for (let [a, o] of ut) if (o === i) try {
			a(e, t) && (n = !0, o && (ir = r = !0));
		} catch (e) {
			console.error(e);
		}
		return rc = NaN, W = n, ir = r, {
			moving: n,
			layoutMoving: r
		};
	}, nd = /* @__PURE__ */ new Map(), rd = /* @__PURE__ */ new Set(), id = [
		0,
		0,
		0,
		0
	], ad = (e, t) => {
		du = t, se += 1, uu = !1;
		let n = !1;
		for (let e of I.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			nd.clear();
			for (let e of I.values()) e.measured || nu(e, nd);
			nd.clear();
		}
		let i = ir, a = td(e, t);
		if (B = !1, z || R || !q || !J) return !1;
		if (H) {
			H = !1, U = !0;
			let e = r([...I.keys()].filter((e) => e.isConnected));
			for (let t of I.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? I.get(n) : void 0) ?? null;
			}
		}
		if (tr) {
			tr = !1;
			let e = os(I.values()), t = e.join();
			t !== nr && (nr = t, q.prepare(e));
		}
		let o = ac.peek() || !(V || i || a.layoutMoving) && ac.active;
		o && (ar += 1);
		let s = V || i || a.layoutMoving || o;
		V = !1;
		let u = nd;
		u.clear();
		let d = !1;
		p.time(er.measure, () => {
			for (let e of I.values()) (s || !e.measured) && (nu(e, u), d = !0);
		});
		let f = (e) => {
			let t = e.surfaceParent;
			return t?.visible && F(t) ? t : null;
		};
		(d || U) && (U = !1, lt(f));
		let m = rd;
		m.clear();
		let h = (e) => {
			if (m.has(e)) return;
			m.add(e);
			let n = ot.get(e)?.[0];
			e.adaptParent = f(e) ?? (n && n !== e ? n : null), e.adaptParent && h(e.adaptParent);
			let r = ue(e), i = r.tintTone ?? r.appearance;
			if (!F(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...en(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = cn(e.adapt, r, t, _.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (W = !0);
			}
			let a = F(e) ? e.adapt.tone : i, o = F(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, ou.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), J?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, ou.push(() => {
				e.element.setAttribute("data-lg-tone", a), J?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of I.values()) e.visible && h(e);
		tt(), G = !0;
		try {
			J.flush();
		} catch (e) {
			return ou.length = 0, sd(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			G = !1;
		}
		p.mark("liquid-glass:first-capture");
		let g = J.scrollDeltas();
		dr = e, ti && !ss(g, ei) && (ur = e, s || (V = !0, $.requestFrame())), ti = !1, ei = g;
		let v = [], y = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== sr) for (let e of I.values()) e.room = null;
		sr = b.width, cr = b.height;
		let x = c.documentElement, S = x.scrollWidth - x.clientWidth <= su + 1, C = x.scrollHeight - x.clientHeight <= cu + 1, w = 0, T = 0;
		for (let e of I.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (ou.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = e.surfaceParent, r = l && !!n && n.element.hasAttribute("data-lg-revealing");
			if (r && e.enterFrom === 0) {
				let e = L + 1 - Math.max(si, n.enterFrom);
				if (n.enterFrom === 0 || e < lo) continue;
				si = L + 1;
			}
			if (r && e.placed && !e.pendingGeometry && e.sentShapes === e.shapes && !e.culled && (e.enterFrom === -1 || e.enterFrom > 0 && e.enterPolls < 2)) {
				y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			let i = iu(e);
			if (ee(e)) {
				let t = e.screen, n = sa(e.lightAngle, oa(lu?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), du);
				e.lightAngle = n.angle, n.moving && (uu = !0);
				let r = Math.round(n.angle * 1e3) / 1e3, a = e.specular;
				a && a.base === i && a.material.lightAngle === r || (a = e.specular = {
					base: i,
					material: {
						...i,
						lightAngle: r
					}
				}), i = a.material;
			}
			let a = e.reach, o = e.size.width > 0 ? e.screen.width / e.size.width : 1, s = e.size.height > 0 ? e.screen.height / e.size.height : 1, c = a, d = a;
			if (e.style?.position !== "fixed") {
				let t = (x.clientWidth - (e.screen.x + e.screen.width)) / (o || 1);
				S && (c = Math.min(a, Math.max(0, Math.floor(t)))), w = Math.max(w, (a - Math.max(0, t)) * o);
				let n = (x.clientHeight - (e.screen.y + e.screen.height)) / (s || 1);
				C && (d = Math.min(a, Math.max(0, Math.floor(n)))), T = Math.max(T, (a - Math.max(0, n)) * s);
			}
			let f = [
				a,
				c,
				d,
				a
			];
			e.room && (e.room.every((e, t) => e >= f[t] - 1) ? f = e.room : e.room = null);
			let p = e.bleed;
			f.some((e, t) => e !== p[t]) && (e.bleed = f);
			let m = e.placedBleed;
			if (id[0] = Math.max(e.bleed[0], m[0]), id[1] = Math.max(e.bleed[1], m[1]), id[2] = Math.max(e.bleed[2], m[2]), id[3] = Math.max(e.bleed[3], m[3]), e.culled = e.pendingGeometry === null && !li(e.screen, e.size, id, au(e), i.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (ou.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = L + 1);
			let h = e.options.labelsInGlass && (!e.options.steady || e.labelsFrom > 0 || J.settled(e.id));
			h !== e.labelsShown && !e.labelsFrom && (e.labelsFrom = L + 1, e.labelsPolls = 0), Number.isNaN(e.opacity) && (e.opacity = ci(e.element, u)), e.placedBleed = e.bleed;
			let g = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: h
			}, _ = au(e);
			_ !== e.sentShapes && (g.shapes = e.sentShapes = _), i !== e.sentMaterial && (g.material = e.sentMaterial = i), v.push(g);
			let { canvas: E, element: D, host: O } = e, k = ta(e.size, e.border, e.bleed, O, e.offset), A = e.style ? ra(e.style, e.size, e.bleed) : null, j = e.placed, M = j === null || j.left !== k.left || j.top !== k.top || j.width !== k.width || j.height !== k.height, N = O === "child" ? E.parentNode !== D || D.firstChild !== E : E.nextSibling !== D;
			if (M || j.host !== O || !ua(j.mirrored, A) || N) {
				let t = j !== null && !N && E.style.display !== "none";
				e.placed = {
					host: O,
					...k,
					mirrored: A
				}, ou.push(() => {
					if (N && (ui(E, D, O), O === "child" && ea(E)), A && Object.assign(E.style, A), E.style.display = "", t && M) {
						let t = window.devicePixelRatio || 1, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...k,
							frame: L,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(k.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(k.height * t)))
							}
						}), oc ||= requestAnimationFrame(cc);
					} else e.pendingGeometry = null, da(E, k);
				});
			}
		}
		su = w, cu = T, L += 1, q.frame({
			sequence: L,
			time: e,
			...l && { due: performance.timeOrigin + e + K.showAfterMs },
			viewport: b,
			scroll: g,
			surfaces: v,
			offscreen: y
		});
		for (let e of ou.splice(0)) e();
		return u.clear(), m.clear(), uu && (W = !0), ri.length && lc() && (ai = L), !0;
	}, od = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function sd(e) {
		if (!(z || R)) {
			z = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), sc(), J?.destroy(), J = null, Y?.(), ls?.(), q?.dispose(), q = null;
			for (let e of I.values()) od(e);
			$.requestFrame(), di();
		}
	}
	let $ = {
		root: s,
		telemetry: p,
		get material() {
			return D;
		},
		get appearance() {
			return re();
		},
		get reducedMotion() {
			return _.matches;
		},
		controllers: l,
		get platform() {
			return x();
		},
		get error() {
			return z;
		},
		addSurface: (e, t = {}) => {
			var n;
			let r = I.get(e);
			if (r) return r.handle.update(t), r.handle;
			let i = rn++, a = !as.has(e.style.position) && getComputedStyle(e).position === "static", o = e.style.isolation, s = (n = e.ownerDocument.createElement("canvas"), n.width = n.height = 1, n.setAttribute("data-lg-canvas", ""), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", ""), n.tabIndex = -1, e.prepend(n), n);
			a && (e.style.position = "relative"), o || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? re());
			let c = ts(t.tint ?? null, e) ?? t.appearance ?? re();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = ca(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, tr = !0), "floating" in t && (n.floating = t.floating ?? !1), "solid" in t && (n.solid = t.solid ?? 0), "dim" in t && (n.dim = t.dim ?? 0), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", P(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, tr = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!z || u.enterFrom !== -1 && uo(e, !0))), J?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, ed()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (u.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (T.matches || n.steady)), J?.invalidate(e)), u.material = null, u.shapes = null, U = !0, $.requestFrame();
				},
				remove() {
					if (I.has(e)) {
						I.delete(e), tr = !0, ed(), us.delete(i), u.toneListeners.clear(), u.computedStyle = null, rl?.unobserve(e), !z && !R && q?.detach(i), s.remove(), o || (e.style.isolation = ""), a && (e.style.position = "");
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
						H = !0, R || J?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: i,
				element: e,
				canvas: s,
				options: {
					radius: t.radius ?? null,
					smoothing: ca(t.smoothing),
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
				lightAngle: aa,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...en(t.appearance ?? re()),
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
				radii: m({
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
				handle: l
			};
			return I.set(e, u), ed(), us.set(i, u), rl?.observe(e, { box: "border-box" }), H = !0, tr = !0, z ? od(u) : (uo(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), q?.attach(i, s), J?.invalidate(e)), $.requestFrame(), q && J && ec(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? I.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return ut.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				ut.delete(e);
			};
		},
		addSource(e) {
			if (J) return J.addSource(e);
			if (R || z) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return cs.add(t), () => {
				cs.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			l && e instanceof HTMLElement && I.has(e) && (V = !0), J?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			R || (B = !0, Q.wake());
		},
		get layoutChanged() {
			return V || ir || ac.peek();
		},
		frameOf(e) {
			let t = I.get(e)?.pendingGeometry;
			return {
				next: L + 1,
				shown: t ? -1 : oi
			};
		},
		glide(e, t, n) {
			_.matches && nc !== u ? (nc.set(e, null, 0), u.set(e, t, 0)) : nc.set(e, t, Number.isNaN(rc) ? performance.now() : rc, n);
		},
		drawn() {
			return R || z ? Promise.resolve() : new Promise((e) => {
				ri.push(e), L > 0 && oi >= L && lc() ? di() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (D = e.material), "tintAmount" in e && (O = e.tintAmount), e.appearance !== void 0 && (E = e.appearance), e.telemetry !== void 0 && p.setEnabled(e.telemetry), e.toneFlips !== void 0 && (y = e.toneFlips), e.platform !== void 0 && (b = e.platform, C()), e.adaptive !== void 0 && (A = e.adaptive), e.specular !== void 0 && (N = e.specular, ed());
			for (let e of I.values()) e.material = null, e.element.setAttribute("data-lg-appearance", P(e));
			U = !0, e.backdrop !== k && "backdrop" in e && (k = e.backdrop, tt(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return l ? or(e, t, {
				addSampler(e) {
					return nn.add(e), () => nn.delete(e);
				},
				wake: () => Q.wake(),
				telemetry: p
			}) : null;
		},
		destroy() {
			if (!R) {
				R = !0, sc(), di();
				for (let e of I.values()) e.handle.remove();
				Q.destroy(), z || J?.destroy(), Y?.(), ls?.(), q?.dispose(), nl.disconnect(), al.disconnect(), rl?.disconnect(), ac.destroy(), ol.abort(), g.removeEventListener?.("change", dl), v.removeEventListener?.("change", eu), tc?.remove(), ic?.remove(), nc.destroy(), ut.clear(), nn.clear(), cs.clear(), rt.length = 0, ot.clear(), ou.length = 0, nd.clear(), rd.clear(), us.clear();
			}
		}
	};
	return Q.wake(), ns ? Z(ns.createRenderClient, ns.createCapture) : Promise.all([import("./client-CyH_Li6K.js"), import("./capture-_QRrT2iK.js")]).then(([e, t]) => {
		rs(e.createRenderClient, t.createCapture), Z(e.createRenderClient, t.createCapture);
	}, (e) => sd(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var as = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function os(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function ss(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/constants.ts
var cs = {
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
}, ls = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, us = {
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
function ds(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : g((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : g((n - 44) / 116, 0, 1);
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
	let t = g((e - 122) / 48, 0, 1);
	return 1 - .9 * t * t * (3 - 2 * t);
}
function rc(e = {}) {
	let t = 0, n = 0, r = ds(t, n), i = !1, a = !1, o = !1, c = !1, u = {
		x: 0,
		y: 0
	}, d = 0, f = _(1), p = _(), m = _(), h = _(), y = _(), b = _(), x = {
		x: 0,
		y: 0
	}, S = [
		f,
		p,
		m,
		h,
		y,
		b
	], C = e.pullLimit ?? cs.pullLimit, w = () => e.reducedMotion?.() ?? !1;
	function T(i, a = u) {
		let o = i ? r.tracking : r.release;
		function c(e, t, n) {
			let i = e - t, a = g(e, 0, n) - g(t, 0, n);
			return Math.sign(i) * Math.min(C / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let l = c(a.x, u.x, t), d = c(a.y, u.y, n);
		s(f, i ? e.scale ?? r.scale : 1, o), s(p, l * t, o), s(m, d * n, o), s(h, Math.abs(l) - Math.abs(d), o), s(y, Number(i), {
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
			let e = l(S), t = a;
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
				for (let e of S) k(e, 0);
				k(f, w() ? 1 : e.scale ?? (r > 0 ? 1 + tc.growth / r : 1)), k(y, c ? -1 : 0), k(b, nc(r)), x = u;
			} else k(b, 0), x = u, T(!0);
		},
		move(e) {
			if (i) {
				if (o) {
					let r = e.x >= 0 && e.x < t && e.y >= 0 && e.y < n;
					d += 1, k(y, r && c ? -1 : 0), s(b, nc(Math.max(t, n)) * (r ? 1 : tc.away.share), tc.away.spring), x = {
						x: g(e.x, 0, t),
						y: g(e.y, 0, n)
					};
				} else x = {
					x: g(e.x, 0, t),
					y: g(e.y, 0, n)
				}, w() || (d += 1, T(!0, e));
			}
		},
		release() {
			i && (d += 1, i = !1, o ? (k(y, 0), s(f, 1, tc.release), s(b, 0, tc.fade)) : (a || w()) && T(!1));
		},
		advance(e) {
			if (o) {
				if (w()) for (let e of [f, b]) k(e, e.target);
				else for (let t of [f, b]) O(t, e);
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
			if (w()) for (let e of S) k(e, e === f ? 1 : e === y ? Number(i) : 0);
			else {
				for (let t of S) O(t, e);
				!a && e > 0 && (a = !0, !i && y.target && T(!1));
			}
			if (!i && a) {
				let e = Math.max(t, n);
				for (let t of [
					p,
					m,
					f,
					h
				]) {
					let n = t === p || t === m ? 1 : e;
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && k(t, t.target);
				}
			}
			let r = f.value, s = Math.max(.01, r + h.value), c = Math.max(.01, r - h.value), l = v({
				x: t / 2 + p.value * s,
				y: n / 2 + m.value * c,
				width: t * s,
				height: n * c
			}), u = Math.min(t, n);
			return {
				body: l,
				scale: r,
				radiusScale: u > 0 ? Math.min(l.width, l.height) / u : 1,
				light: y.value,
				...y.value > 0 && { glow: {
					...x,
					strength: y.value
				} },
				moving: S.some((e) => e.active)
			};
		}
	};
}
var ic = (e, t) => [A("body", e.body, c(p(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	glow: e.glow?.strength ? e.glow : void 0,
	stretchLabels: !0
})], ac = .04;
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
			return Number.isNaN(e) && (e = t = i), a > 0 && (n += a, i !== t && (r = n > ac ? a : n, n = 0, t = i), r <= a * 1.5 ? (e = t, r = 0) : (e += (t - e) * a / r, r -= a)), e;
		}
	};
}
// src/motion/deform.ts
function oc(e, t, n) {
	let r = g(e, t, n), i = (n - t) / 3;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
function sc() {
	let e = _(1), t = _(1), n = _(), r = [
		e,
		t,
		n
	], i = null, a = 0, o = 0, c = !1, u = 0;
	function d() {
		i = null, c = !1, a = o = u = 0, k(e, 1), k(t, 1), k(n, 0);
	}
	return {
		advance: function(l, f, p, m) {
			if (p <= 0 || m <= 0) return d();
			u += l;
			let h = f + n.value * e.value;
			if (i === null || u > .05 + 1e-9) c = !1, i = h, a = o = u = 0;
			else if (u >= .4 / 120) {
				let e = i + .3 * (h - i), t = c ? .3 : 1, n = a + t * ((e - i) / u - a), r = (Math.abs(n) - Math.abs(a)) / u;
				o += t * (r - o), a = n, i = e, c = !0, u = 0;
			}
			for (let e of r) O(e, l);
			let _ = g((Math.min(p, m) - 37) / 33, 0, 1), v = 10 + 90 * _, y = .9 - .15 * _, b = 1.1 + .05 * _, x = Math.abs(o) < .001 ? 0 : o / (2e3 + 500 * _), S = Math.min(b, 1 + v / p), C = Math.max(y, 1 - v / m), w = oc(1 + x * (S - 1), Math.max(y, 1 - v / p), S), T = oc(1 + x * (C - 1), C, Math.min(b, 1 + v / m)), E = (1 - w) * p / 2 * (a < -.001 ? -1 : 1), D = {
				response: .444 + .056 * _,
				dampingRatio: .56 + .34 * _
			};
			for (let [r, i] of [
				[e, w],
				[t, T],
				[n, E]
			]) (r.target !== i || r.active) && s(r, i, D);
		},
		reset: d,
		save() {
			let e = l(r), t = {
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
var cc = {
	response: .25,
	dampingRatio: 1,
	impulse: 0
}, lc = {
	response: .27,
	dampingRatio: .625,
	impulse: .032
}, uc = {
	response: .5,
	dampingRatio: .7,
	impulse: .016
}, dc = {
	response: .4,
	dampingRatio: 1,
	impulse: 0
}, el = {
	slider: {
		duration: 150,
		ease: (e) => e * (2 - e)
	},
	switch: {
		duration: 200,
		ease: (e) => e * e * (3 - 2 * e)
	}
};
function tl(e, t, n) {
	let r = (t - e.target) * (2 * Math.PI / n.response) ** 2 * n.impulse;
	s(e, t, n, e.velocity + r);
}
function nl(e) {
	let t = _(), n = _(), r = 0, i = 0, a = null, o = null, s = (e) => {
		if (!o) return 0;
		let { duration: t, ease: n } = el[o.curve];
		return o.from + (o.to - o.from) * n(g((e - o.start) / t, 0, 1));
	};
	function c(e, i, c) {
		o = {
			curve: e,
			from: o ? s(c) : g(n.value, 0, 1),
			to: i,
			start: c
		}, a = null, r = Math.max(r, c), k(n, i), k(t, i);
	}
	let u = () => !!o && r < o.start + el[o.curve].duration;
	function d(e) {
		let i = Math.max(0, e - r) / 1e3;
		O(t, i), O(n, i), r = Math.max(r, e);
	}
	function f(i) {
		o ? r = Math.max(r, i) : (a !== null && i >= a && (d(a), a = null, tl(t, 0, e ? uc : cc), tl(n, 0, dc)), d(i));
	}
	return {
		press(r, l) {
			if (f(r), i = r, l) return c(l, 1, r);
			o &&= (k(n, s(r)), k(t, s(r)), null), a = null, i = r, t.target !== 1 && (tl(t, 1, e ? lc : cc), tl(n, 1, e ? lc : cc));
		},
		release(e, n = !1) {
			if (o) return c(o.curve, 0, e);
			t.target === 1 && (a = n ? e : Math.max(e, i + 220)), f(e);
		},
		reset(e) {
			a = null, o = null, k(t, Number(e)), k(n, Number(e));
		},
		advance: f,
		save() {
			let e = l([t, n]), s = {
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
			return o ? s(r) : g(n.value, 0, 1);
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
function rl(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", o = nl(!1), c = sc(), l = rc(n);
	l.size(r.bar.width, r.bar.height);
	let u = a ? 24 : 16, d = (e) => {
		let t = r.segments[g(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, f = () => d(0) > d(r.segments.length - 1), p = () => d(f() ? r.segments.length - 1 : 0), m = () => d(f() ? 0 : r.segments.length - 1), h = (e) => {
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
	}, y = _(d(t)), b = _(h(y.value).width), S = {
		index: null,
		alpha: _(),
		x: _(y.value)
	}, C = null, w = Q(), T = !1, E = !1;
	function A(e, t, n, a = !0) {
		let o = r.segments[e]?.width ?? b.value;
		!a || i() ? (k(y, t), k(b, o)) : ((y.target !== t || y.active) && s(y, t, n), b.target !== o && s(b, o, Y.size));
	}
	function j(e) {
		if (!C || !(e > 0)) return;
		C.lag *= Math.exp(-e / Y.catchUp), Math.abs(C.lag) < .25 && (C.lag = 0);
		let t = w.advance(C.target, e) + C.lag, n = g((t - y.value) / e, -Y.maxSpeed, Y.maxSpeed);
		y.velocity += (n - y.velocity) * Math.min(1, e / .03), y.value = y.target = t, y.active = w.moving || C.lag !== 0 || Math.abs(y.velocity) > 1;
	}
	function M(e) {
		return D(r.segments, e);
	}
	function N(e, t) {
		let n = null;
		return r.segments.forEach((i, a) => {
			let o = (d(a) - d(e)) * t;
			o <= 0 || r.disabled?.[a] || (n === null || o < (d(n) - d(e)) * t) && (n = a);
		}), n;
	}
	function ee(e, n) {
		let i = e.trail.at(-1)?.x ?? e.origin, a = i - e.origin, o = e.highlighted;
		if (e.held && !e.left) Math.abs(a) >= Y.intent && (o = N(o, Math.sign(a)) ?? o);
		else if (Math.abs(a) >= Y.intent) {
			let t = e.trail.filter(({ at: e }) => n >= e && n - e <= 80)[0], a = t ? (i - t.x) / Math.max(.016, (n - t.at) / 1e3) : 0, s = (r.segments[o]?.width ?? 0) * .2;
			o = M(i + g(a * .06, -s, s));
		}
		return r.disabled?.[o] ? N(o, a > 0 ? -1 : 1) ?? t : o;
	}
	let te = () => {
		let e = S.index;
		return !a || e === null || C || o.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, ne = (e) => {
		let { alpha: t, x: n } = S, r = te();
		if (r !== null) {
			let e = d(r);
			i() || t.value <= .001 ? k(n, e) : n.target !== e && s(n, e, ls.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? k(t, a) : t.target !== a && s(t, a, ls.fade), O(t, e), O(n, e);
	};
	return {
		get selected() {
			return t;
		},
		get touching() {
			return !!C;
		},
		get dragging() {
			return C?.dragged ?? !1;
		},
		layout(e) {
			r = e, l.size(e.bar.width, e.bar.height), t = g(t, 0, Math.max(0, e.segments.length - 1)), C && !e.segments[C.index] && (C = null, l.release(), E = !1, o.reset(!1), c.reset()), C || A(t, d(t), Y.settle, y.active || b.active);
		},
		hover(e) {
			S.index = e;
		},
		press(e, n, s = performance.now()) {
			!r.disabled?.[e] && r.segments[e] && (T = !1, E = !1, C = {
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
			}, k(S.alpha, 0), !a && !i() && l.press({
				x: n.x - r.bar.x,
				y: n.y - r.bar.y
			}), A(e, d(e), Y.settle), i() || o.press(s));
		},
		move(e, t = performance.now()) {
			if (!C) return;
			C.trail.push({
				x: e.x,
				at: t
			}), C.trail.length > 24 && C.trail.shift();
			let { bar: n } = r, o = e.x - C.origin, c = M(e.x);
			if (c >= 0 && (C.highlighted = c), c !== C.index && (C.left = !0), !a && !i() && l.move({
				x: e.x - n.x,
				y: e.y - n.y
			}), !C.dragged && (o === 0 || c === C.index && Math.abs(o) <= Z.tapSlop && y.active)) return;
			let u = g(e.x, p(), m()), d = b.target / 2, f = a ? u + (p() === m() || i() ? 0 : x(e.x - u, 12)) : g(e.x, n.x + d, Math.max(n.x + d, n.x + n.width - d));
			C.dragged ? Math.abs(f - C.target) > d && (C.lag += C.target - f) : (C.lag = y.value - f, w.reset()), C.dragged = !0, C.target = f;
			let h = r.segments[C.highlighted]?.width ?? b.value;
			i() ? (k(y, f), k(b, h)) : (y.active = !0, b.target !== h && s(b, h, Y.size));
		},
		release(e, n = performance.now()) {
			if (!C) return t;
			let { dragged: s, painted: c } = C, u = s ? ee(C, n) : C.highlighted;
			return C = null, a || l.release(), e && !r.disabled?.[u] && r.segments[u] && (a && t !== u && !o.raised && !i() && o.press(n), t = u), A(t, d(t), Y.settle), T = !a && !s && o.raised && Math.abs(y.value - y.target) >= Y.releaseDistance, E = s && !c && o.raised && !i(), !T && !E && o.release(n, s), t;
		},
		select(e, n = !0) {
			C || (t = e, A(e, d(e), Y.settle, n), (!n || i()) && (T = !1, E = !1, o.reset(!1), c.reset()));
		},
		advance(e, n) {
			i() && (T = !1, E = !1, o.reset(!1), k(y, y.target), k(b, b.target)), C?.dragged && !i() ? j(e) : O(y, e), O(b, e), T && Math.abs(y.value - y.target) < Y.releaseDistance && (T = !1, o.release(n)), o.advance(n), E && o.progress > 0 && (E = !1, o.release(n, !0)), C && (C.painted = !0), ne(e);
			let s = r.bar, d = a ? null : l.advance(e), f = d ? {
				...d.body,
				x: s.x + d.body.x,
				y: s.y + d.body.y
			} : s, p = s.width ? f.width / s.width : 1, m = s.height ? f.height / s.height : 1, _ = h(y.value), x = +!!o.raised;
			o.raised || o.moving ? c.advance(e, f.x + (y.value - s.x) * p, b.target + u * x, _.height + 16 * x) : c.reset();
			let w = v({
				x: f.x + (y.value - s.x + (C?.dragged ? 0 : c.offset)) * p,
				y: f.y + (_.y - s.y) * m,
				width: (b.value + u * o.expansion) * c.sx * p,
				height: (_.height + 16 * o.expansion) * c.sy * m
			}), D = {
				...h(S.x.value),
				x: S.x.value
			}, A = o.progress, M = g(S.alpha.value, 0, 1);
			return {
				bar: f,
				barLight: d?.light ?? 0,
				pill: w,
				lens: w,
				pillAlpha: 1 - A < 1 / 512 ? 0 : 1 - A,
				lensAlpha: A < 1 / 512 ? 0 : Math.min(1, 4 * A),
				lift: A,
				expansion: o.expansion,
				magnify: 1 + (a ? .19 : .16) * o.expansion,
				hoverPill: M > .001 ? v(D) : null,
				hoverAlpha: M,
				selected: t,
				highlighted: C?.highlighted ?? t,
				raised: o.raised,
				moving: !!d?.moving || y.active || b.active || o.moving || c.moving || T || S.alpha.active || S.x.active
			};
		}
	};
}
function il(e, t) {
	let n = t.bar === "capsule" ? d("capsule", e.bar) : c(p(d(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [A("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(A("pill", e.hoverPill, ol(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * ls.ink })), e.pillAlpha > .001 && r.push(A("pill", e.pill, ol(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(A("lens", e.lens, d("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function al(e) {
	return e.lensAlpha <= .001 ? [] : [A("slider", e.lens, d("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		selectionLens: "segment"
	})];
}
function ol(e, t, n, r) {
	if (r !== null) return d(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function sl(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function cl(e = {}) {
	let t = _(), n = _(), r = _(), i = _(), a = _(0), o = [
		t,
		n,
		r,
		i
	], c, l = !1, u = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		o.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? s(e, i, us.slide) : k(e, i);
		});
	};
	return {
		target(o, d) {
			if (!o) {
				l && s(a, 0, us.fade), l = !1, c = void 0;
				return;
			}
			let f = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !l) u(o, !1);
			else if (d !== void 0 && d === c) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || k(t, o.x), n.active || k(n, o.y), s(r, o.width, us.slide), s(i, o.height, us.slide), f && u(o, !1));
			} else u(o, !f);
			c = d, l || s(a, 1, us.fade), l = !0;
		},
		advance(e) {
			let s = !1;
			for (let t of o) s = O(t, e) || s;
			s = O(a, e) || s;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * us.leadSeconds, t * us.maxLead);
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
var ll = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = d(t, e.rect), a = r ? re(e.rect, r.size, r.radii, i) : i;
	return [A("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
}, ul = {
	width: 37,
	height: 24
};
function dl(e = {}) {
	let t = nl(!0), n = sc(), r = !1;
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
		advance(i, a, o, s = ul) {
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
function eu(e, t, n = !1, r = "switch") {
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
	return n ? N(u, f, d) : N(u, d, f);
}
function tu(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = eu(e, t, n, r);
	return [A(r === "slider" ? "slider" : "thumb", i, d("capsule", i), {
		alpha: Math.min(1, t.clarity ?? t.progress),
		lift: t.clarity ?? t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function nu(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = _(+!!e), a = dl(t), o = _(Number(e)), c = null, u = () => t.reducedMotion?.() ?? !1, d = 0;
	function f(e, t = !1) {
		if (i.target !== e && (d += 1), u()) k(i, e);
		else if (i.target !== e) {
			let n = t ? e ? Z.pointerOn : Z.pointerOff : Z.travel;
			s(i, e, n);
		}
	}
	function p(e, t = !1) {
		o.target !== Number(e) && s(o, Number(e), t ? Z.pointerWell : e ? Z.wellOn : Z.wellOff, 0);
	}
	return {
		get pressed() {
			return a.pressed;
		},
		get revision() {
			return d;
		},
		save() {
			let e = [l([i, o]), a.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			d += 1, n = e;
		},
		setChecked(e, t = !0) {
			r = e, c || (t ? (f(Number(e)), p(e)) : (d += 1, k(i, Number(e)), k(o, Number(e))));
		},
		press(e, t, n = !1) {
			c || (d += 1, c = {
				x: e,
				last: e,
				touch: n,
				start: r,
				moved: !1,
				landing: r
			}, a.press(t, !n));
		},
		drag(e) {
			if (!c || n.travel <= 0) return;
			c.last = e;
			let t = n.rtl ? -1 : 1, r = (e - c.x) * t, i = n.width / 2, a = c.start ? -t : t, o = (c.x - i) * a >= 0, s = n.thumbSize ? n.width - n.thumbSize.width : n.travel, l = o && !c.moved && (e - c.x) * a < s ? c.start : (e - i) * t >= 0;
			if (l !== c.landing && (c.moved = !0, c.landing = l, p(l, !c.touch)), !c.touch) {
				f(Number(l), !0);
				return;
			}
			let d = Number(c.start) * n.travel + r, m = g(d, 0, n.travel);
			f((m + (u() ? 0 : x(d - m, Z.pullLimit))) / n.travel);
		},
		release(e, t, i = !0) {
			if (!c) return null;
			let o = (c.last - c.x) * (n.rtl ? -1 : 1), s = c.moved ? c.landing : Math.abs(o) > Z.tapSlop ? o > 0 : c.touch || i ? !r : r, l = e ? s : r;
			d += 1;
			let u = !c.touch;
			return c = null, a.release(t), f(Number(l), u), p(l, u), e ? l : null;
		},
		advance(e, t) {
			u() && (k(i, i.target), k(o, o.target)), O(i, e), O(o, e), Math.abs(o.value - o.target) < .001 && Math.abs(o.velocity) < .01 && k(o, o.target);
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
function ru(e = {}) {
	let t = dl({
		...e,
		kind: "slider"
	}), n = _(), r = 1, i = !1, a = X.follow, o = !1, c = 1e400, u = !1, d = !1, f = null, p = 0, m = !1, h = !1, v = !1, y = Q();
	return {
		get pressed() {
			return t.pressed || m;
		},
		get revision() {
			return p;
		},
		save() {
			let e = [l([n]), t.save()], r = {
				initialized: o,
				upperLimit: c,
				returning: u,
				seeking: d,
				seekTarget: f,
				glide: v,
				settling: h
			};
			return () => {
				for (let t of e) t();
				({initialized: o, upperLimit: c, returning: u, seeking: d, seekTarget: f, glide: v, settling: h} = r);
			};
		},
		press(e, n = !1, o = !1, s, c = !1, l = !1) {
			if (t.pressed || m) return;
			p += 1;
			let _ = s !== void 0 && Number.isFinite(s) ? g(s, 0, 2) : +!o;
			i = _ === 0, a = {
				...X.follow,
				response: Math.max(.001, X.follow.response * _)
			}, r = n ? -1 : 1, u = h = !1, d = c, f = null, y.reset(), (m = v = l && c) || t.press(e, l);
		},
		project(t, a, s) {
			let c = X.projection * t * r;
			return !o || i || e.reducedMotion?.() || a <= 0 || s <= 0 || Math.abs(c) < X.minimumProjection ? null : g(n.value / a + c / s, 0, 1);
		},
		release(e, n = !1) {
			p += 1, u = !0, h = n, m = !1, t.release(e);
		},
		advance(l, p, _, b = 0, S, C = 1e400) {
			let w = e.reducedMotion?.() ?? !1, T = !i && Number.isFinite(C) && C > 0 && S ? (C + S.width) / C : 1, E = _ + ((t.pressed || m) && !w ? b / T : 0), D = t.pressed || m;
			if (v && !D && !n.active && E === n.target && (v = !1), d && (f ??= E, E !== f && (d = !1)), !o || w || i && !v && !h || !D && !n.active && !u && !d) k(n, i && D && !w ? y.advance(E, l) : E);
			else if (E !== n.target) {
				let e = h ? X.follow : v ? X.mouseSeek : d ? X.seek : a;
				s(n, E, e);
			}
			o = !0, D || (n.active || (h = !1), u = !1, d = !1), O(n, l), Number.isFinite(C) ? c = C : b > 0 ? c = _ : _ > c && (c = 1e400);
			let A = g(n.value, 0, c), j = x((n.value - A) * T, X.pullLimit), M = t.advance(l, p, (A + j * (X.drift + X.stretch / 2)) * r, S);
			return {
				...M,
				position: A,
				pull: j,
				lensOffset: M.lensOffset ?? 0,
				moving: n.active || D && y.moving || M.moving
			};
		}
	};
}
export { Z as _, tu as a, ii as b, rl as c, al as d, rc as f, X as g, cs as h, eu as i, sl as l, ic as m, nu as n, cl as o, ec as p, dl as r, ll as s, ru as t, il as u, is as v, er as x, rs as y };
