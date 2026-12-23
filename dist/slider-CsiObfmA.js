import { c as e, i as t, l as n, n as r, r as i, t as a } from "./backdrop-CdXALsJ8.js";
import { B as o, C as s, D as c, H as l, J as u, L as d, M as f, N as p, P as m, Q as h, S as g, U as _, V as v, W as y, Y as b, _ as x, a as S, b as C, d as w, f as T, g as E, h as D, i as O, j as k, k as A, l as j, m as M, p as N, q as P, u as ee, v as te, y as ne, z as re } from "./range-DB6AEthg.js";
// src/core/material.ts
var ie = (e) => Math.min(1, Math.max(0, e)), F = (e, t, n) => e + (t - e) * n;
function ae(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .36 : .25)),
		pull: Math.min(t ? 1.3 : 1, 120 / e),
		falloff: 0
	};
}
var oe = (e, t, n) => ie((e - t) / (n - t));
function se(e) {
	var t;
	let { kind: n, appearance: r, tint: i } = e, a = r === "dark", o = Math.max(1, Math.min(e.width, e.height)), s = (t = e.tintAmount) === "clear" ? 0 : t === "tinted" ? 1 : t === void 0 || t === "default" || !Number.isFinite(t) ? .5 : ie(t), c = ie(s * 2), l = ie(s * 2 - 1), u = {
		kind: n,
		appearance: r,
		tint: i,
		dim: 0,
		solid: ie(e.solid ?? 0)
	};
	if (n === "clear") {
		let t = l > 0;
		return {
			...u,
			frost: t ? 5 : e.floating ? 3 : 0,
			...ae(o, !0),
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
		return ie((e - 64) / 96);
	}(d), p = ie(e.shadowLift ?? 0), m = e.floating ? ue(a, e.floating) : p > 0 ? le(ce(f), ue(a, !0), p) : ce(f), h = a ? .5 * l : .2 * c + .3 * l, g = a ? F(.125, .108, f) : .407, _ = a ? 1.125 : F(.995, 1.05, f);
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
			...ae(o, !1),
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
	let v = F(.6, F(.45, .35, c), oe(d, 64, 104));
	return {
		...u,
		frost: 5,
		...e.floating === "banner" ? {
			bezel: 20,
			pull: 60 / (o / 2),
			falloff: 0
		} : ae(o, !1),
		bleed: f * (a ? .8 : .5),
		sharp: 1 - oe(d, 64, 136),
		lighten: F(.675, .92, c) * (a ? -1 : 1),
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
function ce(e) {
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
function le(e, t, n) {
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
function ue(e, t) {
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
function de(e, t = 0) {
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
var et = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function tt(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var I = {
	light: [.34, .48],
	dark: [.46, .63]
}, nt = .35, rt = .25, it = 1.5, at = .5, ot = .29, st = .55, ct = .06, L = 1, lt = 88;
function ut(e) {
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
function dt(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function R(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? z(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return z(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = I[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function z(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function B(e, t, n, r) {
	if (!n || R(e, r, t) !== R(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = on(n), t = on(r);
		return Math.abs(t.dim - e.dim) >= ct || Math.abs(t.frost - e.frost) >= L;
	}
	return et.some((e) => Math.abs(r[e] - n[e]) > V);
}
var V = .03, en = .45;
function tn(e, t, n) {
	let r = t.kind === "clear" ? en : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of et) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function nn(e, t, n) {
	return B(t, e.tone, e.target, n) ? {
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
function rn(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of et) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of et) n[e] /= t;
	return n;
}
var an = (e) => H(.1, .4, e.detail);
function on(e) {
	let t = an(e);
	return {
		dim: nt * H(.3, .75, Math.max(e.luma, 2 * e.bright)) + rt * t * H(.03, .2, e.bright),
		frost: 3 * t
	};
}
function sn(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? st : ot)), n = o, r = { ...n };
			for (let t of et) r[t] = n[t] + (a[t] - n[t]) * e;
			et.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = t.kind === "regular" && !t.flips, l = R(t, a ?? o, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + i, c || !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, s = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = i / h, g = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), _ = e.mix;
	r || !t.flips || !e.shown ? _ = p : _ !== p && (_ = g(_, p)) !== p && (s = !0);
	let v = +(u === "dark"), y = e.labels;
	return c || r || !e.shown ? y = v : y !== v && (y = g(y, v)) !== v && (s = !0), o === e.shown && u === e.tone && _ === e.mix && y === e.labels && d === e.pending && f === e.pendingFor ? {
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
function cn(e, t, n) {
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
function ln(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = an(t);
	if (e.kind === "clear") {
		let n = on(t), i = Math.max(e.frost, function(e) {
			return Math.round(e / 1.5) * 1.5;
		}(n.frost)), a = r * r * (3 - 2 * r);
		return un({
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
	if (!s) return un(o);
	let c = t.luma * (1 - i) * (1 - H(.1, .4, t.contrast)), l = (1 + it * i) * (1 - at * H(.6, .95, c));
	return un({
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
function un(e) {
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
function dn(e = document.body) {
	let t = document.createElement("div");
	t.className = T, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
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
}, tr = "liquid-glass", nr = "worker.", U = /* @__PURE__ */ new Set();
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
			if (!U.has(e)) {
				U.add(e);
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
var W = {
	extent: 4e5,
	period: 120,
	idleMs: 150,
	haltFrames: 1
};
function ir(e, t) {
	let n = e.scrollLeft, r = e.scrollTop;
	e.style.overflow = "hidden", e.scrollLeft = n, e.scrollTop = r;
	let i = (t) => requestAnimationFrame(() => {
		t > 1 ? i(t - 1) : e.style.overflow = "";
	});
	i(t);
}
function ar(e, t, n) {
	let r = document.createElement("div");
	r.className = x, r.setAttribute("aria-hidden", "true"), r.setAttribute("data-lg-ignore", "");
	let i = document.createElement("div");
	i.className = te, i.dir = "ltr";
	let a = document.createElement("div");
	a.style.width = `${W.extent}px`, a.style.height = `${W.extent}px`, i.append(a), r.append(i), e.append(r);
	let o = W.extent / 2 - W.extent / 2 % W.period, s = new AbortController(), c = {
		passive: !0,
		signal: s.signal
	}, l = 1, u = 0, d = 0, f = null, p = !1, m = 0, h, g = 0, _ = {
		left: 0,
		top: 0
	}, v = null, y = !1, b = () => i.scrollLeft + u, S = () => i.scrollTop + d, C = () => f ? {
		x: f.x - (b() - f.left) / l,
		y: f.y - (S() - f.top) / l
	} : null, w = () => {
		l = Math.max(1, window.devicePixelRatio || 1), i.style.width = `${e.clientWidth * l}px`, i.style.height = `${e.clientHeight * l}px`, i.style.transform = `scale(${1 / l})`;
	}, T = (e = !1) => {
		if (!e && (m > 0 || f || p)) return;
		let t = (e) => {
			let t = e - o;
			return t - t % W.period;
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
		}, W.idleMs);
	}, D = () => {
		let e = C();
		if (n.telemetry.tick(er.inputSample), !e) return;
		let r = {
			left: b(),
			top: S()
		};
		(r.left !== _.left || r.top !== _.top) && (_ = r, n.telemetry.tick(er.inputUnique), p ? t.coast?.(e) : t.move(e));
	}, O = (e) => {
		window.clearTimeout(g), p = !1, f || T(!0), f = {
			x: e.x,
			y: e.y,
			left: b(),
			top: S()
		}, _ = {
			left: f.left,
			top: f.top
		}, v ??= n.addSampler(D), n.wake();
	}, k = (e, n) => {
		y && (y = !1, e && D(), t.up(e, e && n ? A(n) : void 0), e && t.coast ? (p = !0, E()) : (f = null, v?.(), v = null, ir(i, W.haltFrames), E()));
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
	let N = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, P = () => {
		N?.removeEventListener?.("change", P), N = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, N?.addEventListener?.("change", P), w();
	};
	return N?.addEventListener?.("change", P), w(), T(!0), {
		element: r,
		get active() {
			return y;
		},
		destroy() {
			s.abort(), M?.disconnect(), N?.removeEventListener?.("change", P), window.clearTimeout(g), v?.(), r.remove();
		}
	};
}
// src/scene/tripwire.ts
var or = 4, sr = [.05, .95];
function cr(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = ne, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
	let n = !1, r = new IntersectionObserver((t) => {
		n && t.some((e) => e.intersectionRatio <= (sr[0] ?? 0) || e.intersectionRatio >= (sr[1] ?? 1)) && (n = !1, e());
	}, { threshold: sr });
	return r.observe(t), {
		arm() {
			let e = or / (window.devicePixelRatio || 1), r = parseFloat(t.style.top) || 0, i = t.getBoundingClientRect().top;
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
}, lr = 1e3 / G.displayHz - 1e3 / G.displayHz / G.samplesPerFrame / 2, ur = 1e3 / G.displayHz, dr = ur / G.samplesPerFrame;
function ei() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * ur + G.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % ur) / ur;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + G.slackMs) / ur) * ur;
		},
		sampleAfter(e) {
			let t = n();
			return t + Math.ceil((e - t) / dr) * dr;
		},
		sampleBefore(e) {
			let t = n();
			return t + Math.floor((e - t) / dr) * dr;
		}
	};
}
function ti(e) {
	let { gesture: t, boost: n, telemetry: r } = e, i = t ? new MessageChannel() : null, a = !1, o = !1, s = 0, c = 0, l = () => {
		c &&= (window.clearTimeout(c), 0);
	}, u = -1e400, d = !1, f = 0, p = -1e400, m = performance.now(), h = -1e400, g = !1, _ = !1, v = {
		active: !1,
		pinned: !1,
		frame: 0,
		hold: 0
	}, y = ei(), b = (e) => {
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
			if (g && c - p < lr && c - m < lr) {
				E();
				return;
			}
			if (!g && !_ && c - h < lr && c - f <= G.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, G.stepCapFrames / G.displayHz);
		if (l && (i || c - p >= lr) && e.inFlight() < G.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(er.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(er.gap, c - t)), f = c;
		} else l && c - m >= lr ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > G.parkAfterMs ? w() : E();
	}, E = () => {
		a || (i ? d || (d = !0, i.port2.postMessage(0)) : s = requestAnimationFrame(T));
	};
	i && (i.port1.addEventListener("message", () => {
		if (d = !1, a || !o) return;
		let e = performance.now(), t = y.sampleAfter(u + dr / 2);
		l(), t <= e ? (u = y.sampleBefore(e), T()) : (u = t, c = window.setTimeout(() => {
			c = 0, T();
		}, Math.max(0, u - e)));
	}), i.port1.start());
	let D = cr(() => k.wake()), O = () => {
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
function ni(e, t, n) {
	return l([
		K(e.borderTopLeftRadius, t, n),
		K(e.borderTopRightRadius, t, n),
		K(e.borderBottomRightRadius, t, n),
		K(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
var ri = /* @__PURE__ */ new WeakMap();
function ii(e) {
	let t = ri.get(e);
	return t || (t = getComputedStyle(e), ri.set(e, t)), t;
}
var q = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function ai(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * q(n ?? ii(e));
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
		s *= q(e === 0 && n ? n : ii(r)), t.set(r, s);
	}
	return s;
}
function oi(e, t, n, r, i, o) {
	let s = (t.width > 0 ? e.width / t.width : 1) || 1, c = (t.height > 0 ? e.height / t.height : 1) || 1, [l, u, d, f] = n, p = -f, m = -l, h = t.width + u, g = t.height + d, _ = i >= .5 ? i + .5 : 0, v = _ > 0 ? 2.5 * _ + Math.max(4, _) + 2 : 0;
	for (let e of r) {
		let t = e.rect, n = a(e) + v;
		p = Math.min(p, t.x - n), m = Math.min(m, t.y - n), h = Math.max(h, t.x + t.width + n), g = Math.max(g, t.y + t.height + n);
	}
	return e.x + p * s - 1 < o.width && e.x + h * s + 1 > 0 && e.y + m * c - 1 < o.height && e.y + g * c + 1 > 0;
}
function si(e, t, n) {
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
function ci(e) {
	for (let t of J) e.style[t] = "";
}
function li(e, t, n, r, i) {
	let [a, o, s, c] = n, l = r === "child" ? -t.left : i.left, u = r === "child" ? -t.top : i.top;
	return {
		left: l - c,
		top: u - a,
		width: e.width + c + o,
		height: e.height + a + s
	};
}
function ui(e, t, n, r) {
	let i = (t, n) => Math.abs(e.width - t) <= 1 && Math.abs(e.height - n) <= 1, a = t.findLastIndex(({ pixels: e }) => i(e.width, e.height)), { width: o, height: s } = e.style;
	return a >= 0 || i(parseFloat(o) * r, parseFloat(s) * r) ? a : t.findLastIndex(({ frame: e }) => e <= n);
}
function di(e, t, n) {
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
var ea = /* @__PURE__ */ new WeakMap();
function ta(e, t) {
	let n = ea.get(e);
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
		}, ea.set(e, n);
	}
	let r = n;
	return r.wakes.add(t), {
		light: r.light,
		release() {
			r.wakes.delete(t), r.wakes.size === 0 && (r.dispose(), ea.delete(e));
		}
	};
}
var na = -3 * Math.PI / 4;
function ra(e, t, n) {
	if (e.pointer) {
		let r = e.pointer.x - t, i = e.pointer.y - n;
		if (Math.hypot(r, i) > 1) return Math.atan2(i, r);
	}
	if (e.tilt) {
		let t = -Math.SQRT1_2 + e.tilt.x / 40, n = -Math.SQRT1_2 + e.tilt.y / 40;
		if (Math.hypot(t, n) > .05) return Math.atan2(n, t);
	}
	return na;
}
function ia(e, t, n, r = .09) {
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
var aa = (e) => e === void 0 || !Number.isFinite(e) ? 1 : Math.min(1, Math.max(0, e)), oa = (e, t) => e === t || e !== null && t !== null && e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3], sa = (e, t) => e === t || e !== null && t !== null && e.position === t.position && e.zIndex === t.zIndex && e.transform === t.transform && e.transformOrigin === t.transformOrigin && e.opacity === t.opacity && e.visibility === t.visibility, ca = (e, t) => {
	e.style.left = `${t.left}px`, e.style.top = `${t.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}, la = {
	x: 0,
	y: 0,
	width: 0,
	height: 0
}, ua = {}, da = 300, eo = 7, to = 24, no = 120, ro = (e) => !e || e[3] === 0, io = /var\(|currentcolor|light-dark\(|color-mix\(/i, ao = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]", oo = 3, so = (e, t) => t && !e.matches(ao), co = { matches: !1 }, lo = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? co : co, uo = (e, t, r) => e ? tt(n(e, t, r ?? void 0)) : null, es = null;
function ts(e, t) {
	es = {
		createRenderClient: e,
		createCapture: t
	};
}
function ns(a = {}) {
	let o = a.root ?? document.body, c = o.ownerDocument;
	D(c);
	let l = w(), u = rr({ enabled: a.telemetry ?? !1 });
	u.mark("liquid-glass:scene");
	let f = lo("(prefers-color-scheme: dark)"), p = lo("(prefers-reduced-motion: reduce)"), h = lo("(pointer: fine)"), _ = a.toneFlips ?? "auto", v = lo("(pointer: coarse)"), b = a.appearance ?? "auto", x = a.material ?? "regular", S = a.tintAmount, T = a.backdrop, O = a.adaptive ?? !0, k = a.specular ?? !1, A = (e) => e.options.specular ?? k, j = () => b === "auto" ? f.matches ? "dark" : "light" : b, N = (e) => e.options.appearance ?? j(), te = (e) => e.options.adaptive ?? O, ne = (e) => (_ === "auto" ? !h.matches : _) && (e.options.material ?? x) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && function(e, t, n) {
		return !n && Math.min(e, t) <= lt;
	}(e.size.width, e.size.height, !!e.options.floating), ie = 0, F = (e) => {
		let t = e.options.tint, r = e.tintCache;
		if (!t) return r.raw !== null && (r.raw = null, r.dynamic = !1, r.rgba = null, r.tone = null), r;
		if (r.raw === t && (!r.dynamic || r.frame === ie)) return r;
		let i = io.test(t), a = n(t, e.element, e.computedStyle ?? void 0);
		return r.raw = t, r.dynamic = i, r.rgba = a, r.tone = tt(a), r.frame = ie, r;
	}, ae = (e) => ({
		kind: e.options.material ?? x,
		appearance: N(e),
		flips: ne(e),
		tintTone: F(e).tone
	}), oe = null, ce = (e = !1) => {
		if (z || R || !J || !ea) return;
		let t = et();
		oe && t.every((e, t) => e === oe?.[t]) && !e || (oe = t, J.destroy(), J = ea(o, ss, { backdrop: t }));
	}, le = [], ue = null, et = () => {
		let t = null;
		if (T && ue?.option === T ? t = ue.color : T && (t = n(T, o), io.test(T) || (ue = {
			option: T,
			color: t
		})), t) return t;
		let r = 0;
		for (let t = o; t; t = t.parentElement, r += 1) {
			let n = le[r];
			n?.node !== t && (le.length = r, n = {
				node: t,
				style: getComputedStyle(t),
				text: "",
				color: null
			}, le.push(n));
			let i = n.style.backgroundColor;
			i !== n.text && (n.text = i, n.color = e(i));
			let a = n.color;
			if (a && !ro(a)) return a;
		}
		return j() === "dark" ? [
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
	}, I = /* @__PURE__ */ new Map(), nt = /* @__PURE__ */ new Map(), rt = [], it = [], at = (e) => {
		let t = rt;
		t.length = 0;
		for (let n of I.values()) {
			let { body: r, floating: i } = n.options;
			n.visible && r && !i && te(n) && !e(n) && (n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (nt.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = nt, r = it, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= to && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= to, a = (e, t) => (e.options.material ?? x) === (t.options.material ?? x) && N(e) === N(t);
		for (let e = 0; e < t.length; e += 1) {
			let o = t[e];
			for (let s = e + 1; s < t.length; s += 1) {
				let e = t[s];
				if (e.screen.x - (o.screen.x + o.screen.width) > to) break;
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
	}, ot = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Set(), ct = 1, L = 0, R = !1, z = null, B = !0, V = !0, en = !0, an = !0, on = !0, un = "", H = !1, tr = !1, nr = !1, U = 0, W = window.innerWidth, ir = window.innerHeight, or = !1, sr = -1e400, cr = -1e400, lr = /* @__PURE__ */ new Float32Array(), ur = !1, dr = [], ei = 0, K = 0, ri = -1e400, ii = () => {
		ei = 0, !R && !z && u.mark("liquid-glass:drawn");
		let e = dr.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, q = null, J = null, ea = null, co = /* @__PURE__ */ new Set(), ns = null, os = null, Y = /* @__PURE__ */ new Map(), ss = {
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
			if (!nr) return null;
			let t = e instanceof HTMLElement ? I.get(e) : void 0;
			return t ? t.visible ? t.measured ? t.screen : null : la : null;
		},
		scriptedAnimations: () => o.getRootNode() === c ? Z.scriptedAnimations() : null,
		onScrolled() {
			sr = performance.now(), V = !0, $.requestFrame();
		},
		send(e, t) {
			if (q) q.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => H || tr || Z.active,
		telemetry: u
	}, cs = (e, t) => {
		if (!(R || z)) {
			u.mark("liquid-glass:engine"), ea = t, q = e({
				desynchronized: ee(),
				telemetry: u,
				onError: (e) => queueMicrotask(() => rd(e)),
				onLost: () => {
					rc(), ei = 0;
					for (let e of I.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", so(e.element, e.options.body));
				},
				onReady: () => {
					R || z || (B = !0, Q.drawNow());
				}
			}), ns = q.onPresented(cc), os = q.onBackdrop((e) => {
				u.mark("liquid-glass:first-reading"), ie += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = Y.get(t.id);
					e && (e.adapt = tn(e.adapt, ae(e), dt(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = nt.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : rn(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = nn(e.adapt, ae(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of I.values()) q.attach(e.id, e.canvas);
			oe = et(), J = ea(o, ss, { backdrop: oe });
			for (let e of co) e.stop = J.addSource(e.element);
			B = !0, V = !0, en = !0, on = !0, un = "", q.inFlight() < 2 && Q.drawNow();
		}
	}, X = !1, ls = () => {
		X || R || z || (X = !0, queueMicrotask(() => {
			X = !1, !R && !z && B && q && J && q.inFlight() < 2 && Q.drawNow();
		}));
	}, us = l ? dn(c.body) : null, ds = l && c.defaultView ? m(c.defaultView, (e) => {
		R || z || e.closest("[data-lg-ignore]") || (V = !0, $.invalidate(e));
	}) : d, ec = NaN, tc = l ? c.createElement("div") : null;
	tc && (tc.className = M, tc.setAttribute("aria-hidden", "true"), tc.setAttribute("data-lg-ignore", ""), c.body.append(tc));
	let Z = t(c, () => {
		V = !0, $.requestFrame();
	}), Q = ti({
		gesture: l,
		boost: us,
		telemetry: u,
		sample() {
			for (let e of st) e();
		},
		wants(e) {
			if (z) return {
				draw: B || H,
				awake: or
			};
			let t = Z.peek();
			(B || H || t) && (V || tr || t) ? ur = !0 : l || or || e - cr >= 80 ? (cr = e, ur = !1, J?.scrolledFrom(lr) && (B = !0, V = !0, sr = e)) : ur = !0;
			let n = B || H || t || Z.check(!0);
			return {
				draw: n,
				awake: n || or || e - sr < no
			};
		},
		inFlight: () => q?.inFlight() ?? 0,
		draw: (e, t) => td(e, t),
		step(e, t) {
			lu(e, t), B = !0;
		},
		park() {
			H = !1, tr = !1;
		}
	}), nc = 0, rc = () => {
		nc &&= (cancelAnimationFrame(nc), 0);
	}, ic = () => {
		if (nc = 0, R || z) return;
		let e = !1, t = v.matches ? 40 : 12;
		for (let n of I.values()) {
			n.enterFrom > 0 && K >= n.enterFrom ? (n.enterPolls += 1, !sc(n) && n.enterPolls < 12 && (e = !0)) : oc(n) && (n.labelsPolls += 1, sc(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : ui(i, a, K, window.devicePixelRatio || 1);
			o >= 0 && (ca(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? nc = requestAnimationFrame(ic) : ei !== 0 && K >= ei && ii();
	}, ac = () => {
		if (!q || !J || H || Z.active || !J.settled()) return !1;
		for (let e of I.values()) if (e.pendingGeometry || l && g.has(e.element)) return !1;
		for (let e of I.values()) if (e.visible && !e.culled && te(e) && e.adapt.shown === null) return !1;
		return !0;
	}, oc = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && K >= e.labelsFrom && e.labelsPolls < eo && v.matches;
	function sc(e) {
		if (e.enterFrom > 0 && K >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && J?.invalidate(e.element);
		}
		return !oc(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && K >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function cc(e) {
		u.mark("liquid-glass:first-present"), K = e;
		for (let e of I.values()) !sc(e) && (e.enterPolls < 12 || oc(e)) && !nc && (nc = requestAnimationFrame(ic));
		ei !== 0 && e >= ei && !nc && ii();
	}
	let lc = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), uc = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (lc(r.target) || C(r)) continue;
			if (r.attributeName === "data-lg-press" && r.target instanceof HTMLElement) {
				let e = I.get(r.target);
				e && (en = !0, e.styleDirty = !0, t = !0);
				continue;
			}
			if (r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1) || l && r.attributeName === "style" && r.target instanceof HTMLElement && (r.target.hasAttribute("data-lg-slider-fill") || r.target.hasAttribute("data-lg-slider-track")) && i(r.oldValue, r.target.getAttribute("style"))) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") U += 1, en = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && i(r.oldValue, e.getAttribute("style"))) continue;
				U += 1;
				let t = I.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (en = !0, n = !0);
			} else U += 1;
		}
		if (t) {
			if (Z.hint(), n) for (let e of I.values()) e.styleDirty = !0;
			V = !0, $.requestFrame();
		}
	});
	uc.observe(o, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let dc = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		U += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? I.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, dl(e, (e) => e()));
		}
		V = !0, $.requestFrame();
	}) : null;
	dc?.observe(o);
	let el = o.getBoundingClientRect().width, tl = new MutationObserver(() => {
		let { width: e } = o.getBoundingClientRect();
		e !== el && J?.invalidate(), el = e, U += 1, V = !0, $.requestFrame();
	});
	for (let e = o.parentElement; e; e = e.parentElement) tl.observe(e, { attributes: !0 });
	let nl = new AbortController(), rl = {
		passive: !0,
		capture: !0,
		signal: nl.signal
	}, il = (e) => {
		E(e) || (U += 1, sr = performance.now(), V = !0, $.requestFrame());
	};
	window.addEventListener("scroll", il, rl);
	let al = () => {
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
	]) window.addEventListener(e, al, rl);
	window.addEventListener("resize", il, rl), window.visualViewport?.addEventListener("resize", il, rl), window.visualViewport?.addEventListener("scroll", il, rl), window.addEventListener("touchstart", () => {
		or = !0, Q.pin(!0), Q.wake();
	}, rl);
	let ol = (e) => {
		e.touches.length > 0 || (or = !1, Q.pin(!1), Q.wake());
	};
	window.addEventListener("touchend", ol, rl), window.addEventListener("touchcancel", ol, rl);
	let sl = () => {
		if (b === "auto") {
			for (let e of I.values()) e.element.setAttribute("data-lg-appearance", N(e));
			an = !0, $.requestFrame();
		}
	};
	f.addEventListener?.("change", sl);
	let cl = () => {
		_ === "auto" && (an = !0, $.requestFrame());
	};
	h.addEventListener?.("change", cl);
	let ll = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= ni(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : P(e.options.radius, n);
	}, ul = (e, t) => {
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
		}(o ? n : ua, a)) {
			e.visible = !1, e.styleDirty = !0;
			return;
		}
		let c = e.measured;
		e.visible = !0;
		let u = r !== e.size.width || i !== e.size.height;
		if (u) {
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
		let f = l ? g.get(n) : void 0, p = e.surfaceParent?.element, m = l && p ? g.get(p) : void 0;
		e.screen = f ?? (m && p ? s(n.getBoundingClientRect(), p.getBoundingClientRect(), m) : y(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = (a.overflowX !== "visible" || a.overflowY !== "visible") && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !v.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (v.matches || e.options.steady) && (u && dl(e, (e) => nu.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let h = e.screen, _ = da + e.reach;
		if (e.opacity = h.x + h.width < -_ || h.y + h.height < -_ || h.x > W + _ || h.y > ir + _ ? NaN : f ? 1 : ai(n, t, a), u || !c || e.options.radius === null) {
			let t = ll(e, a);
			(u || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, dl = (e, t) => {
		let { canvas: n, element: r, offset: i } = e;
		if (!v.matches && !e.options.steady || e.host !== "child" || !e.placed) return;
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
	}, eu = (e) => {
		let t = e.options.material ?? x, n = N(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = F(e).rgba, { floating: o, solid: s, overhang: c, lensHeight: l, shadowLift: u } = e.options, d = !!o && e.element.hasAttribute("inert") && e.element.matches(ao), f = te(e), { mix: p, shown: m, tone: h, labels: g } = e.adapt, _ = f ? m : null, v = f && ne(e.adaptParent ?? e), y = e.materialInputs, b = y.kind === t && y.tintAmount === S && y.look === n && y.width === r && y.height === i && oa(y.tint, a) && y.floating === o && y.solid === s && y.exiting === d && y.flipping === v && y.mix === p && (y.levels === _ || y.levels !== null && _ !== null && y.levels.luma === _.luma && y.levels.contrast === _.contrast && y.levels.bright === _.bright && y.levels.detail === _.detail) && y.tone === h && y.adapts === f && y.labels === g && y.shadowLift === u;
		if (e.material && b) return e.material;
		y.kind = t, y.tintAmount = S, y.look = n, y.width = r, y.height = i, y.tint = a, y.floating = o, y.solid = s, y.exiting = d, y.flipping = v, y.mix = p, y.levels = _, y.tone = h, y.adapts = f, y.labels = g, y.shadowLift = u;
		let C = _ ? `${_.luma.toFixed(3)},${_.contrast.toFixed(3)},${_.bright.toFixed(3)},${_.detail.toFixed(3)}` : "", w = `${t}|${String(S)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${s}|${d}|${v ? p.toFixed(3) : ""}|${C}|${h}|${f ? g.toFixed(3) : ""}|${u.toFixed(3)}`;
		if (!e.material || w !== e.materialKey) {
			let m = (e) => se({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				solid: s,
				tintAmount: S,
				shadowLift: u
			}), y = v ? cn(m("light"), m("dark"), p) : m(n), b = ln(y, _, h, f ? g : void 0);
			e.material = d ? {
				...b,
				shadow: null
			} : b, e.materialKey = w, e.options.shadowLift > 0 && (e.lifted = !0);
			let x = e.lifted ? se({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: S
			}) : y, C = f ? ln(x, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, h) : x;
			e.reach = e.options.bleed ?? de(C, l) + Math.ceil(c);
		}
		return e.material;
	}, tu = (e) => {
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
	}, nu = [], ru = 0, iu = 0, au = null, ou = !1, su = 1 / 60, cu = () => {
		let e = !1;
		for (let t of I.values()) if (A(t)) {
			e = !0;
			break;
		}
		e && !au ? au = ta(window, () => $.requestFrame()) : !e && au && (au.release(), au = null);
	}, lu = (e, t) => {
		let n = !1, r = !1;
		ec = e;
		for (let i of [!0, !1]) for (let [a, o] of ot) if (o === i) try {
			a(e, t) && (n = !0, o && (tr = r = !0));
		} catch (e) {
			console.error(e);
		}
		return ec = NaN, H = n, tr = r, {
			moving: n,
			layoutMoving: r
		};
	}, uu = /* @__PURE__ */ new Map(), du = /* @__PURE__ */ new Set(), ed = [
		0,
		0,
		0,
		0
	], td = (e, t) => {
		su = t, ie += 1, ou = !1;
		let n = !1;
		for (let e of I.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			uu.clear();
			for (let e of I.values()) e.measured || ul(e, uu);
			uu.clear();
		}
		let i = tr, a = lu(e, t);
		if (B = !1, z || R || !q || !J) return !1;
		if (en) {
			en = !1, an = !0;
			let e = r([...I.keys()].filter((e) => e.isConnected));
			for (let t of I.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? I.get(n) : void 0) ?? null;
			}
		}
		if (on) {
			on = !1;
			let e = is(I.values()), t = e.join();
			t !== un && (un = t, q.prepare(e));
		}
		let o = Z.peek() || !(V || i || a.layoutMoving) && Z.active;
		o && (U += 1);
		let s = V || i || a.layoutMoving || o;
		V = !1;
		let d = uu;
		d.clear();
		let f = !1;
		u.time(er.measure, () => {
			for (let e of I.values()) (s || !e.measured) && (ul(e, d), f = !0);
		});
		let m = (e) => {
			let t = e.surfaceParent;
			return t?.visible && te(t) ? t : null;
		};
		(f || an) && (an = !1, at(m));
		let h = du;
		h.clear();
		let g = (e) => {
			if (h.has(e)) return;
			h.add(e);
			let n = nt.get(e)?.[0];
			e.adaptParent = m(e) ?? (n && n !== e ? n : null), e.adaptParent && g(e.adaptParent);
			let r = ae(e), i = r.tintTone ?? r.appearance;
			if (!te(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...ut(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = sn(e.adapt, r, t, p.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (H = !0);
			}
			let a = te(e) ? e.adapt.tone : i, o = te(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, nu.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), J?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, nu.push(() => {
				e.element.setAttribute("data-lg-tone", a), J?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of I.values()) e.visible && g(e);
		ce(), nr = !0;
		try {
			J.flush();
		} catch (e) {
			return nu.length = 0, rd(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			nr = !1;
		}
		u.mark("liquid-glass:first-capture");
		let _ = J.scrollDeltas();
		cr = e, ur && !as(_, lr) && (sr = e, s || (V = !0, $.requestFrame())), ur = !1, lr = _;
		let v = [], y = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== W) for (let e of I.values()) e.room = null;
		W = b.width, ir = b.height;
		let x = c.documentElement, S = x.scrollWidth - x.clientWidth <= ru + 1, C = x.scrollHeight - x.clientHeight <= iu + 1, w = 0, T = 0;
		for (let e of I.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (nu.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = e.surfaceParent, r = l && !!n && n.element.hasAttribute("data-lg-revealing");
			if (r && e.enterFrom === 0) {
				let e = L + 1 - Math.max(ri, n.enterFrom);
				if (n.enterFrom === 0 || e < oo) continue;
				ri = L + 1;
			}
			if (r && e.placed && !e.pendingGeometry && e.sentShapes === e.shapes && !e.culled && (e.enterFrom === -1 || e.enterFrom > 0 && e.enterPolls < 2)) {
				y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			let i = eu(e);
			if (A(e)) {
				let t = e.screen, n = ia(e.lightAngle, ra(au?.light ?? {}, t.x + t.width / 2, t.y + t.height / 2), su);
				e.lightAngle = n.angle, n.moving && (ou = !0);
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
			let f = [
				a,
				c,
				u,
				a
			];
			e.room && (e.room.every((e, t) => e >= f[t] - 1) ? f = e.room : e.room = null);
			let p = e.bleed;
			f.some((e, t) => e !== p[t]) && (e.bleed = f);
			let m = e.placedBleed;
			if (ed[0] = Math.max(e.bleed[0], m[0]), ed[1] = Math.max(e.bleed[1], m[1]), ed[2] = Math.max(e.bleed[2], m[2]), ed[3] = Math.max(e.bleed[3], m[3]), e.culled = e.pendingGeometry === null && !oi(e.screen, e.size, ed, tu(e), i.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (nu.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = L + 1);
			let h = e.options.labelsInGlass && (!e.options.steady || e.labelsFrom > 0 || J.settled(e.id));
			h !== e.labelsShown && !e.labelsFrom && (e.labelsFrom = L + 1, e.labelsPolls = 0), Number.isNaN(e.opacity) && (e.opacity = ai(e.element, d)), e.placedBleed = e.bleed;
			let g = {
				id: e.id,
				rank: e.rank,
				screen: e.screen,
				size: e.size,
				opacity: e.opacity,
				bleed: e.bleed,
				labelsInGlass: h
			}, _ = tu(e);
			_ !== e.sentShapes && (g.shapes = e.sentShapes = _), i !== e.sentMaterial && (g.material = e.sentMaterial = i), v.push(g);
			let { canvas: E, element: D, host: O } = e, k = li(e.size, e.border, e.bleed, O, e.offset), j = e.style ? di(e.style, e.size, e.bleed) : null, M = e.placed, N = M === null || M.left !== k.left || M.top !== k.top || M.width !== k.width || M.height !== k.height, P = O === "child" ? E.parentNode !== D || D.firstChild !== E : E.nextSibling !== D;
			if (N || M.host !== O || !sa(M.mirrored, j) || P) {
				let t = M !== null && !P && E.style.display !== "none";
				e.placed = {
					host: O,
					...k,
					mirrored: j
				}, nu.push(() => {
					if (P && (si(E, D, O), O === "child" && ci(E)), j && Object.assign(E.style, j), E.style.display = "", t && N) {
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
						}), nc ||= requestAnimationFrame(ic);
					} else e.pendingGeometry = null, ca(E, k);
				});
			}
		}
		ru = w, iu = T, L += 1, q.frame({
			sequence: L,
			time: e,
			...l && { due: performance.timeOrigin + e + G.showAfterMs },
			viewport: b,
			scroll: _,
			surfaces: v,
			offscreen: y
		});
		for (let e of nu.splice(0)) e();
		return d.clear(), h.clear(), ou && (H = !0), dr.length && ac() && (ei = L), !0;
	}, nd = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function rd(e) {
		if (!(z || R)) {
			z = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), rc(), J?.destroy(), J = null, ns?.(), os?.(), q?.dispose(), q = null;
			for (let e of I.values()) nd(e);
			$.requestFrame(), ii();
		}
	}
	let $ = {
		root: o,
		telemetry: u,
		get material() {
			return x;
		},
		get appearance() {
			return j();
		},
		get reducedMotion() {
			return p.matches;
		},
		controllers: l,
		get error() {
			return z;
		},
		addSurface: (e, t = {}) => {
			var n;
			let r = I.get(e);
			if (r) return r.handle.update(t), r.handle;
			let i = ct++, a = !rs.has(e.style.position) && getComputedStyle(e).position === "static", o = e.style.isolation, s = (n = e.ownerDocument.createElement("canvas"), n.width = n.height = 1, n.setAttribute("data-lg-canvas", ""), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", ""), n.tabIndex = -1, e.prepend(n), n);
			a && (e.style.position = "relative"), o || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? j());
			let c = uo(t.tint ?? null, e) ?? t.appearance ?? j();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = aa(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, on = !0), "floating" in t && (n.floating = t.floating ?? !1), "solid" in t && (n.solid = t.solid ?? 0), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", N(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, on = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!z || u.enterFrom !== -1 && so(e, !0))), J?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, cu()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (u.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (v.matches || n.steady)), J?.invalidate(e)), u.material = null, u.shapes = null, an = !0, $.requestFrame();
				},
				remove() {
					if (I.has(e)) {
						I.delete(e), on = !0, cu(), Y.delete(i), u.toneListeners.clear(), u.computedStyle = null, dc?.unobserve(e), !z && !R && q?.detach(i), s.remove(), o || (e.style.isolation = ""), a && (e.style.position = "");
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
						en = !0, R || J?.invalidate(e), $.requestFrame();
					}
				}
			}, u = {
				id: i,
				element: e,
				canvas: s,
				options: {
					radius: t.radius ?? null,
					smoothing: aa(t.smoothing),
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
				lightAngle: na,
				specular: null,
				sentMaterial: null,
				sentShapes: null,
				lifted: t.liftable ?? !1,
				adapt: {
					...ut(t.appearance ?? j()),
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
				radii: re({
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
			return I.set(e, u), cu(), Y.set(i, u), dc?.observe(e, { box: "border-box" }), en = !0, on = !0, z ? nd(u) : (so(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), q?.attach(i, s), J?.invalidate(e)), $.requestFrame(), q && J && ls(), l;
		},
		surfaceOf(e) {
			return e instanceof HTMLElement ? I.get(e)?.handle ?? null : null;
		},
		animate(e, t) {
			return ot.set(e, t?.movesLayout ?? !0), $.requestFrame(), () => {
				ot.delete(e);
			};
		},
		addSource(e) {
			if (J) return J.addSource(e);
			if (R || z) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return co.add(t), () => {
				co.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			l && e instanceof HTMLElement && I.has(e) && (V = !0), J?.invalidate(e), $.requestFrame();
		},
		requestFrame() {
			R || (B = !0, Q.wake());
		},
		get layoutChanged() {
			return V || tr || Z.peek();
		},
		frameOf(e) {
			let t = I.get(e)?.pendingGeometry;
			return {
				next: L + 1,
				shown: t ? -1 : K
			};
		},
		glide(e, t, n) {
			p.matches && ds !== d ? (ds.set(e, null, 0), d.set(e, t, 0)) : ds.set(e, t, Number.isNaN(ec) ? performance.now() : ec, n);
		},
		drawn() {
			return R || z ? Promise.resolve() : new Promise((e) => {
				dr.push(e), L > 0 && K >= L && ac() ? ii() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (x = e.material), "tintAmount" in e && (S = e.tintAmount), e.appearance !== void 0 && (b = e.appearance), e.telemetry !== void 0 && u.setEnabled(e.telemetry), e.toneFlips !== void 0 && (_ = e.toneFlips), e.adaptive !== void 0 && (O = e.adaptive), e.specular !== void 0 && (k = e.specular, cu());
			for (let e of I.values()) e.material = null, e.element.setAttribute("data-lg-appearance", N(e));
			an = !0, e.backdrop !== T && "backdrop" in e && (T = e.backdrop, ce(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return l ? ar(e, t, {
				addSampler(e) {
					return st.add(e), () => st.delete(e);
				},
				wake: () => Q.wake(),
				telemetry: u
			}) : null;
		},
		destroy() {
			if (!R) {
				R = !0, rc(), ii();
				for (let e of I.values()) e.handle.remove();
				Q.destroy(), z || J?.destroy(), ns?.(), os?.(), q?.dispose(), uc.disconnect(), tl.disconnect(), dc?.disconnect(), Z.destroy(), nl.abort(), f.removeEventListener?.("change", sl), h.removeEventListener?.("change", cl), us?.remove(), tc?.remove(), ds.destroy(), ot.clear(), st.clear(), co.clear(), le.length = 0, nt.clear(), nu.length = 0, uu.clear(), du.clear(), Y.clear();
			}
		}
	};
	return Q.wake(), es ? cs(es.createRenderClient, es.createCapture) : Promise.all([import("./client-Cg82AsXL.js"), import("./capture-dYYrNCpC.js")]).then(([e, t]) => {
		ts(e.createRenderClient, t.createCapture), cs(e.createRenderClient, t.createCapture);
	}, (e) => rd(`The glass engine failed to load: ${e instanceof Error ? e.message : String(e)}`)), $;
}
var rs = /* @__PURE__ */ new Set([
	"relative",
	"absolute",
	"fixed",
	"sticky"
]);
function is(e) {
	let t = !1, n = !1;
	for (let { options: r } of e) r.lensHeight > 0 && (r.body ? n = !0 : t = !0);
	let r = [];
	return t && r.push("thumb"), n && r.push("lens"), r;
}
function as(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n += 1) if (e[n] !== t[n]) return !1;
	return !0;
}
// src/motion/constants.ts
var os = {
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
}, ss = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, cs = {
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
}, ls = {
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
function us(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : o((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : o((n - 44) / 116, 0, 1);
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
function ds(e, t = 0) {
	return us(e, t).scale;
}
var ec = {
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
function tc(e) {
	let t = o((e - 122) / 48, 0, 1);
	return 1 - .9 * t * t * (3 - 2 * t);
}
function Z(e = {}) {
	let t = 0, n = 0, r = us(t, n), i = !1, a = !1, s = !1, l = !1, u = {
		x: 0,
		y: 0
	}, d = 0, m = c(1), h = c(), g = c(), v = c(), y = c(), b = c(), x = {
		x: 0,
		y: 0
	}, S = [
		m,
		h,
		g,
		v,
		y,
		b
	], C = e.pullLimit ?? os.pullLimit, w = () => e.reducedMotion?.() ?? !1;
	function T(i, a = u) {
		let s = i ? r.tracking : r.release;
		function c(e, t, n) {
			let i = e - t, a = o(e, 0, n) - o(t, 0, n);
			return Math.sign(i) * Math.min(C / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let l = c(a.x, u.x, t), d = c(a.y, u.y, n);
		f(m, i ? e.scale ?? r.scale : 1, s), f(h, l * t, s), f(g, d * n, s), f(v, Math.abs(l) - Math.abs(d), s), f(y, Number(i), {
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
			let e = A(S), t = a;
			return () => {
				e(), a = t;
			};
		},
		size(e, a) {
			(t !== e || n !== a) && (d += 1, t = e, n = a, r = us(e, a), i && !s && T(!0));
		},
		press(r, o = !1, c = !0) {
			if (s = o, l = c, d += 1, u = r ?? {
				x: t / 2,
				y: n / 2
			}, a = !1, i = !0, s) {
				let r = Math.max(t, n);
				for (let e of S) k(e, 0);
				k(m, w() ? 1 : e.scale ?? (r > 0 ? 1 + ec.growth / r : 1)), k(y, l ? -1 : 0), k(b, tc(r)), x = u;
			} else k(b, 0), T(!0);
		},
		move(e) {
			if (i) {
				if (s) {
					let r = e.x >= 0 && e.x < t && e.y >= 0 && e.y < n;
					d += 1, k(y, r && l ? -1 : 0), f(b, tc(Math.max(t, n)) * (r ? 1 : ec.away.share), ec.away.spring), x = {
						x: o(e.x, 0, t),
						y: o(e.y, 0, n)
					};
				} else w() || (d += 1, T(!0, e));
			}
		},
		release() {
			i && (d += 1, i = !1, s ? (k(y, 0), f(m, 1, ec.release), f(b, 0, ec.fade)) : (a || w()) && T(!1));
		},
		advance(e) {
			if (s) {
				if (w()) for (let e of [m, b]) k(e, e.target);
				else for (let t of [m, b]) p(t, e);
				let r = m.value;
				return {
					body: _({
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
					moving: m.active || b.active
				};
			}
			if (w()) for (let e of S) k(e, e === m ? 1 : e === y ? Number(i) : 0);
			else {
				for (let t of S) p(t, e);
				!a && e > 0 && (a = !0, !i && y.target && T(!1));
			}
			if (!i && a) {
				let e = Math.max(t, n);
				for (let t of [
					h,
					g,
					m,
					v
				]) {
					let n = t === h || t === g ? 1 : e;
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && k(t, t.target);
				}
			}
			let r = m.value, o = Math.max(.01, r + v.value), c = Math.max(.01, r - v.value), l = _({
				x: t / 2 + h.value * o,
				y: n / 2 + g.value * c,
				width: t * o,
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
var Q = (e, t) => [j("body", e.body, l(u(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	glow: e.glow?.strength ? e.glow : void 0,
	stretchLabels: !0
})];
// src/motion/deform.ts
function nc(e, t, n) {
	let r = o(e, t, n), i = (n - t) / 3;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
function rc() {
	let e = c(1), t = c(1), n = c(), r = [
		e,
		t,
		n
	], i = null, a = 0, s = 0, l = !1, u = 0;
	function d() {
		i = null, l = !1, a = s = u = 0, k(e, 1), k(t, 1), k(n, 0);
	}
	return {
		advance: function(c, m, h, g) {
			if (h <= 0 || g <= 0) return d();
			u += c;
			let _ = m + n.value * e.value;
			if (i === null || u > .05 + 1e-9) l = !1, i = _, a = s = u = 0;
			else if (u >= .4 / 120) {
				let e = i + .3 * (_ - i), t = l ? .3 : 1, n = a + t * ((e - i) / u - a), r = (Math.abs(n) - Math.abs(a)) / u;
				s += t * (r - s), a = n, i = e, l = !0, u = 0;
			}
			for (let e of r) p(e, c);
			let v = o((Math.min(h, g) - 37) / 33, 0, 1), y = 10 + 90 * v, b = .9 - .15 * v, x = 1.1 + .05 * v, S = Math.abs(s) < .001 ? 0 : s / (2e3 + 500 * v), C = Math.min(x, 1 + y / h), w = Math.max(b, 1 - y / g), T = nc(1 + S * (C - 1), Math.max(b, 1 - y / h), C), E = nc(1 + S * (w - 1), w, Math.min(x, 1 + y / g)), D = (1 - T) * h / 2 * (a < -.001 ? -1 : 1), O = {
				response: .444 + .056 * v,
				dampingRatio: .56 + .34 * v
			};
			for (let [r, i] of [
				[e, T],
				[t, E],
				[n, D]
			]) (r.target !== i || r.active) && f(r, i, O);
		},
		reset: d,
		save() {
			let e = A(r), t = {
				position: i,
				velocity: a,
				acceleration: s,
				sampled: l,
				elapsed: u
			};
			return () => {
				e(), {position: i, velocity: a, acceleration: s, sampled: l, elapsed: u} = t;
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
var ic = {
	response: .25,
	dampingRatio: 1,
	impulse: 0
}, ac = {
	response: .27,
	dampingRatio: .625,
	impulse: .032
}, oc = {
	response: .5,
	dampingRatio: .7,
	impulse: .016
}, sc = {
	response: .4,
	dampingRatio: 1,
	impulse: 0
}, cc = {
	slider: {
		duration: 150,
		ease: (e) => e * (2 - e)
	},
	switch: {
		duration: 200,
		ease: (e) => e * e * (3 - 2 * e)
	}
};
function lc(e, t, n) {
	let r = (t - e.target) * (2 * Math.PI / n.response) ** 2 * n.impulse;
	f(e, t, n, e.velocity + r);
}
function uc(e) {
	let t = c(), n = c(), r = 0, i = 0, a = null, s = null, l = (e) => {
		if (!s) return 0;
		let { duration: t, ease: n } = cc[s.curve];
		return s.from + (s.to - s.from) * n(o((e - s.start) / t, 0, 1));
	};
	function u(e, i, c) {
		s = {
			curve: e,
			from: s ? l(c) : o(n.value, 0, 1),
			to: i,
			start: c
		}, a = null, r = Math.max(r, c), k(n, i), k(t, i);
	}
	let d = () => !!s && r < s.start + cc[s.curve].duration;
	function f(e) {
		let i = Math.max(0, e - r) / 1e3;
		p(t, i), p(n, i), r = Math.max(r, e);
	}
	function m(i) {
		s ? r = Math.max(r, i) : (a !== null && i >= a && (f(a), a = null, lc(t, 0, e ? oc : ic), lc(n, 0, sc)), f(i));
	}
	return {
		press(r, o) {
			if (m(r), i = r, o) return u(o, 1, r);
			s &&= (k(n, l(r)), k(t, l(r)), null), a = null, i = r, t.target !== 1 && (lc(t, 1, e ? ac : ic), lc(n, 1, e ? ac : ic));
		},
		release(e, n = !1) {
			if (s) return u(s.curve, 0, e);
			t.target === 1 && (a = n ? e : Math.max(e, i + 220)), m(e);
		},
		reset(e) {
			a = null, s = null, k(t, Number(e)), k(n, Number(e));
		},
		advance: m,
		save() {
			let e = A([t, n]), o = {
				time: r,
				raisedAt: i,
				lowerAt: a,
				timed: s
			};
			return () => {
				e(), {time: r, raisedAt: i, lowerAt: a, timed: s} = o;
			};
		},
		get raised() {
			return t.target === 1;
		},
		get expansion() {
			return s ? 1 - (1 - l(r)) ** 1.35 : t.value;
		},
		get progress() {
			return s ? l(r) : o(n.value, 0, 1);
		},
		get clarity() {
			return s ? 1 - (1 - l(r)) ** 2.5 : void 0;
		},
		get moving() {
			return d() || a !== null || t.active || n.active;
		}
	};
}
// src/motion/lens.ts
function dc(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", s = uc(!1), l = rc(), u = Z(n);
	u.size(r.bar.width, r.bar.height);
	let d = a ? 24 : 16, m = (e) => {
		let t = r.segments[o(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, h = () => m(0) > m(r.segments.length - 1), g = () => m(h() ? r.segments.length - 1 : 0), v = () => m(h() ? 0 : r.segments.length - 1), y = (e) => {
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
	}, b = c(m(t)), x = c(y(b.value).width), C = {
		index: null,
		alpha: c(),
		x: c(b.value)
	}, w = null, T = !1, E = !1;
	function D(e, t, n, a = !0) {
		let o = r.segments[e]?.width ?? x.value;
		!a || i() ? (k(b, t), k(x, o)) : ((b.target !== t || b.active) && f(b, t, n), x.target !== o && f(x, o, Y.size));
	}
	function A(e) {
		if (!w || !(e > 0)) return;
		w.lag *= Math.exp(-e / Y.catchUp), Math.abs(w.lag) < .25 && (w.lag = 0);
		let t = w.target + w.lag, n = o((t - b.value) / e, -Y.maxSpeed, Y.maxSpeed);
		b.velocity += (n - b.velocity) * Math.min(1, e / .03), b.value = b.target = t, b.active = w.lag !== 0 || Math.abs(b.velocity) > 1;
	}
	let j = () => {
		let e = C.index;
		return !a || e === null || w || s.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, M = (e) => {
		let { alpha: t, x: n } = C, r = j();
		if (r !== null) {
			let e = m(r);
			i() || t.value <= .001 ? k(n, e) : n.target !== e && f(n, e, ss.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? k(t, a) : t.target !== a && f(t, a, ss.fade), p(t, e), p(n, e);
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
			r = e, u.size(e.bar.width, e.bar.height), t = o(t, 0, Math.max(0, e.segments.length - 1)), w && !e.segments[w.index] && (w = null, u.release(), E = !1, s.reset(!1), l.reset()), w || D(t, m(t), Y.settle, b.active || x.active);
		},
		hover(e) {
			C.index = e;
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
			}, k(C.alpha, 0), !a && !i() && u.press({
				x: t.x - r.bar.x,
				y: t.y - r.bar.y
			}), D(e, m(e), Y.settle), i() || s.press(n));
		},
		move(e) {
			if (!w) return;
			let { bar: t } = r, n = e.x - w.origin, s = function(e) {
				return O(r.segments, e);
			}(e.x);
			if (s >= 0 && (w.highlighted = s), !a && !i() && u.move({
				x: e.x - t.x,
				y: e.y - t.y
			}), !w.dragged && (n === 0 || s === w.index && Math.abs(n) <= ls.tapSlop && b.active)) return;
			let c = o(e.x, g(), v()), l = x.target / 2, d = a ? c + (g() === v() || i() ? 0 : S(e.x - c, 12)) : o(e.x, t.x + l, Math.max(t.x + l, t.x + t.width - l));
			w.dragged ? Math.abs(d - w.target) > l && (w.lag += w.target - d) : w.lag = b.value - d, w.dragged = !0, w.target = d;
			let p = r.segments[w.highlighted]?.width ?? x.value;
			i() ? (k(b, d), k(x, p)) : (b.active = !0, x.target !== p && f(x, p, Y.size));
		},
		release(e, n = performance.now()) {
			if (!w) return t;
			let { highlighted: o, dragged: c, painted: l } = w;
			return w = null, a || u.release(), e && !r.disabled?.[o] && r.segments[o] && (a && t !== o && !s.raised && !i() && s.press(n), t = o), D(t, m(t), Y.settle), T = !a && !c && s.raised && Math.abs(b.value - b.target) >= Y.releaseDistance, E = c && !l && s.raised && !i(), !T && !E && s.release(n, c), t;
		},
		select(e, n = !0) {
			w || (t = e, D(e, m(e), Y.settle, n), (!n || i()) && (T = !1, E = !1, s.reset(!1), l.reset()));
		},
		advance(e, n) {
			i() && (T = !1, E = !1, s.reset(!1), k(b, b.target), k(x, x.target)), w?.dragged && !i() ? A(e) : p(b, e), p(x, e), T && Math.abs(b.value - b.target) < Y.releaseDistance && (T = !1, s.release(n)), s.advance(n), E && s.progress > 0 && (E = !1, s.release(n, !0)), w && (w.painted = !0), M(e);
			let c = r.bar, f = a ? null : u.advance(e), m = f ? {
				...f.body,
				x: c.x + f.body.x,
				y: c.y + f.body.y
			} : c, h = c.width ? m.width / c.width : 1, g = c.height ? m.height / c.height : 1, v = y(b.value), S = +!!s.raised;
			s.raised || s.moving ? l.advance(e, m.x + (b.value - c.x) * h, x.target + d * S, v.height + 16 * S) : l.reset();
			let D = _({
				x: m.x + (b.value - c.x + (w?.dragged ? 0 : l.offset)) * h,
				y: m.y + (v.y - c.y) * g,
				width: (x.value + d * s.expansion) * l.sx * h,
				height: (v.height + 16 * s.expansion) * l.sy * g
			}), O = {
				...y(C.x.value),
				x: C.x.value
			}, j = s.progress, N = o(C.alpha.value, 0, 1);
			return {
				bar: m,
				barLight: f?.light ?? 0,
				pill: D,
				lens: D,
				pillAlpha: 1 - j < 1 / 512 ? 0 : 1 - j,
				lensAlpha: j < 1 / 512 ? 0 : Math.min(1, 4 * j),
				lift: j,
				expansion: s.expansion,
				magnify: 1 + (a ? .19 : .16) * s.expansion,
				hoverPill: N > .001 ? _(O) : null,
				hoverAlpha: N,
				selected: t,
				moving: !!f?.moving || b.active || x.active || s.moving || l.moving || T || C.alpha.active || C.x.active
			};
		}
	};
}
function el(e, t) {
	let n = t.bar === "capsule" ? P("capsule", e.bar) : l(u(P(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [j("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(j("pill", e.hoverPill, tl(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * ss.ink })), e.pillAlpha > .001 && r.push(j("pill", e.pill, tl(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(j("lens", e.lens, P("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function tl(e, t, n, r) {
	if (r !== null) return P(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function nl(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function rl(e = {}) {
	let t = c(), n = c(), r = c(), i = c(), a = c(0), o = [
		t,
		n,
		r,
		i
	], s, l = !1, u = (e, t) => {
		let n = [
			e.x,
			e.y,
			e.width,
			e.height
		];
		o.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? f(e, i, cs.slide) : k(e, i);
		});
	};
	return {
		target(o, c) {
			if (!o) {
				l && f(a, 0, cs.fade), l = !1, s = void 0;
				return;
			}
			let d = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !l) u(o, !1);
			else if (c !== void 0 && c === s) {
				let e = o.x - t.target, a = o.y - n.target;
				(e !== 0 || a !== 0 || o.width !== r.target || o.height !== i.target) && (t.value += e, n.value += a, t.target = o.x, n.target = o.y, t.active || k(t, o.x), n.active || k(n, o.y), f(r, o.width, cs.slide), f(i, o.height, cs.slide), d && u(o, !1));
			} else u(o, !d);
			s = c, l || f(a, 1, cs.fade), l = !0;
		},
		advance(e) {
			let s = !1;
			for (let t of o) s = p(t, e) || s;
			s = p(a, e) || s;
			let c = (e, t) => {
				let n = e.target - e.value;
				return e.velocity * n <= 0 ? 0 : Math.sign(n) * Math.min(Math.abs(n), Math.abs(e.velocity) * cs.leadSeconds, t * cs.maxLead);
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
var il = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = P(t, e.rect), a = r ? v(e.rect, r.size, r.radii, i) : i;
	return [j("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
}, al = {
	width: 37,
	height: 24
};
function ol(e = {}) {
	let t = uc(!0), n = rc(), r = !1;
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
		advance(i, a, o, s = al) {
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
function sl(e, t, n = !1, r = "switch") {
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
	return n ? b(u, f, d) : b(u, d, f);
}
function cl(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = sl(e, t, n, r);
	return [j(r === "slider" ? "slider" : "thumb", i, P("capsule", i), {
		alpha: Math.min(1, t.clarity ?? t.progress),
		lift: t.clarity ?? t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function ll(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = c(+!!e), a = ol(t), s = c(Number(e)), l = null, u = () => t.reducedMotion?.() ?? !1, d = 0;
	function m(e, t = !1) {
		if (i.target !== e && (d += 1), u()) k(i, e);
		else if (i.target !== e) {
			let n = t ? e ? ls.pointerOn : ls.pointerOff : ls.travel;
			f(i, e, n);
		}
	}
	function h(e, t = !1) {
		s.target !== Number(e) && f(s, Number(e), t ? ls.pointerWell : e ? ls.wellOn : ls.wellOff, 0);
	}
	return {
		get pressed() {
			return a.pressed;
		},
		get revision() {
			return d;
		},
		save() {
			let e = [A([i, s]), a.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			d += 1, n = e;
		},
		setChecked(e, t = !0) {
			r = e, l || (t ? (m(Number(e)), h(e)) : (d += 1, k(i, Number(e)), k(s, Number(e))));
		},
		press(e, t, n = !1) {
			l || (d += 1, l = {
				x: e,
				touch: n,
				start: r,
				moved: !1,
				landing: r
			}, a.press(t, !n));
		},
		drag(e) {
			if (!l || n.travel <= 0) return;
			let t = n.rtl ? -1 : 1, r = (e - l.x) * t, i = n.width / 2, a = l.start ? -t : t, s = (l.x - i) * a >= 0, c = n.thumbSize ? n.width - n.thumbSize.width : n.travel, d = s && !l.moved && (e - l.x) * a < c ? l.start : (e - i) * t >= 0;
			if (d !== l.landing && (l.moved = !0, l.landing = d, h(d, !l.touch)), !l.touch) {
				m(Number(d), !0);
				return;
			}
			let f = Number(l.start) * n.travel + r, p = o(f, 0, n.travel);
			m((p + (u() ? 0 : S(f - p, ls.pullLimit))) / n.travel);
		},
		release(e, t, n = !0) {
			if (!l) return null;
			let i = !l.moved && (l.touch || n), o = e ? i ? !r : l.landing : r;
			d += 1;
			let s = !l.touch;
			return l = null, a.release(t), m(Number(o), s), h(o, s), e ? o : null;
		},
		advance(e, t) {
			u() && (k(i, i.target), k(s, s.target)), p(i, e), p(s, e), Math.abs(s.value - s.target) < .001 && Math.abs(s.velocity) < .01 && k(s, s.target);
			let o = i.value * n.travel * (n.rtl ? -1 : 1), c = a.advance(e, t, o, n.thumbSize);
			return {
				...c,
				position: i.value,
				offset: o,
				well: s.value,
				on: l?.landing ?? r,
				moving: i.active || s.active || c.moving
			};
		}
	};
}
// src/motion/slider.ts
function ul(e = {}) {
	let t = ol({
		...e,
		kind: "slider"
	}), n = c(), r = 1, i = !1, a = X.follow, s = !1, l = 1e400, u = !1, d = !1, m = null, h = 0, g = !1, _ = !1;
	return {
		get pressed() {
			return t.pressed || g;
		},
		get revision() {
			return h;
		},
		save() {
			let e = [A([n]), t.save()], r = {
				initialized: s,
				upperLimit: l,
				returning: u,
				seeking: d,
				seekTarget: m,
				glide: _
			};
			return () => {
				for (let t of e) t();
				({initialized: s, upperLimit: l, returning: u, seeking: d, seekTarget: m, glide: _} = r);
			};
		},
		press(e, n = !1, s = !1, c, l = !1, f = !1) {
			if (t.pressed || g) return;
			h += 1;
			let p = c !== void 0 && Number.isFinite(c) ? o(c, 0, 2) : +!s;
			i = p === 0, a = {
				...X.follow,
				response: Math.max(.001, X.follow.response * p)
			}, r = n ? -1 : 1, u = !1, d = l, m = null, (g = _ = f && l) || t.press(e, f);
		},
		project(t, a, c) {
			let l = X.projection * t * r;
			return !s || i || e.reducedMotion?.() || a <= 0 || c <= 0 || Math.abs(l) < X.minimumProjection ? null : o(n.value / a + l / c, 0, 1);
		},
		release(e) {
			h += 1, u = !0, g = !1, t.release(e);
		},
		advance(c, h, v, y = 0, b, x = 1e400) {
			let C = e.reducedMotion?.() ?? !1, w = !i && Number.isFinite(x) && x > 0 && b ? (x + b.width) / x : 1, T = v + ((t.pressed || g) && !C ? y / w : 0), E = t.pressed || g;
			if (_ && !E && !n.active && T === n.target && (_ = !1), d && (m ??= T, T !== m && (d = !1)), !s || C || i && !_ || !E && !n.active && !u && !d) k(n, T);
			else if (T !== n.target) {
				let e = _ ? X.mouseSeek : d ? X.seek : a;
				f(n, T, e);
			}
			s = !0, E || (u = !1, d = !1), p(n, c), Number.isFinite(x) ? l = x : y > 0 ? l = v : v > l && (l = 1e400);
			let D = o(n.value, 0, l), O = S((n.value - D) * w, X.pullLimit), A = t.advance(c, h, (D + O * (X.drift + X.stretch / 2)) * r, b);
			return {
				...A,
				position: D,
				pull: O,
				lensOffset: A.lensOffset ?? 0,
				moving: n.active || A.moving
			};
		}
	};
}
export { ns as _, cl as a, er as b, dc as c, Z as d, ds as f, ls as g, X as h, sl as i, nl as l, os as m, ll as n, rl as o, Q as p, ol as r, il as s, ul as t, el as u, ts as v, ni as y };
