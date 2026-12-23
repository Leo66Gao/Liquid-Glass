import { c as e, i as t, l as n, n as r, r as i, t as a } from "./backdrop-B7NVVXUO.js";
import { A as o, B as s, D as c, F as l, G as u, H as d, K as f, L as p, M as m, R as h, T as g, V as _, X as v, _ as y, a as b, b as x, c as S, d as C, f as w, g as T, h as E, i as D, j as O, k, l as A, m as j, p as M, q as N, u as P, v as ee, x as te, z as ne } from "./range-DZHoE0Yu.js";
// src/core/adapt.ts
var re = [
	"luma",
	"contrast",
	"bright",
	"detail"
];
function ie(e) {
	if (!e || e[3] < .45) return null;
	let t = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return t < .52 ? "dark" : t > .78 ? "light" : null;
}
var ae = {
	light: [.34, .48],
	dark: [.46, .63]
}, oe = .35, se = .25, ce = 1.5, le = .5, ue = .29, de = .55, et = .06, F = 1, tt = 88;
function nt(e) {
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
function rt(e) {
	return {
		luma: e.luma,
		contrast: e.contrast,
		bright: e.bright,
		detail: e.detail
	};
}
function it(e, t, n) {
	if (e.tintTone) return e.tintTone;
	if (!t) return e.kind === "clear" ? at(e.appearance, null) : e.appearance;
	if (e.kind === "clear") return at(n, t);
	if (!e.flips) return e.appearance;
	let [r, i] = ae[e.appearance];
	return t.luma > i ? "light" : t.luma < r ? "dark" : n;
}
function at(e, t) {
	if (!t) return e;
	let n = t.luma > .7 && t.contrast < .22, r = t.luma < .6 || t.contrast > .32;
	return e === "light" ? r ? "dark" : "light" : n ? "light" : "dark";
}
function ot(e, t, n, r) {
	if (!n || it(e, r, t) !== it(e, n, t)) return !0;
	if (e.kind === "clear") {
		let e = tn(n), t = tn(r);
		return Math.abs(t.dim - e.dim) >= et || Math.abs(t.frost - e.frost) >= F;
	}
	return re.some((e) => Math.abs(r[e] - n[e]) > st);
}
var st = .03, ct = .45;
function lt(e, t, n) {
	let r = t.kind === "clear" ? ct : 1;
	if (!e.heard || r >= 1) return {
		...e,
		heard: n
	};
	let i = e.heard, a = { ...i };
	for (let e of re) a[e] = i[e] + (n[e] - i[e]) * r;
	return {
		...e,
		heard: a
	};
}
function ut(e, t, n) {
	return ot(t, e.tone, e.target, n) ? {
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
function dt(e) {
	let t = 0, n = {
		luma: 0,
		contrast: 0,
		bright: 0,
		detail: 0
	};
	for (let { levels: r, weight: i } of e) if (i > 0) {
		t += i;
		for (let e of re) n[e] += r[e] * i;
	}
	if (t <= 0) return null;
	for (let e of re) n[e] /= t;
	return n;
}
var en = (e) => L(.1, .4, e.detail);
function tn(e) {
	let t = en(e);
	return {
		dim: oe * L(.3, .75, Math.max(e.luma, 2 * e.bright)) + se * t * L(.03, .2, e.bright),
		frost: 3 * t
	};
}
function nn(e, t, n, r) {
	let i = Math.max(0, Math.min(n, .1)), a = e.target, o = e.shown, s = !1;
	if (a) {
		if (!o || r) o = a;
		else {
			let e = 1 - Math.exp(-i / (t.kind === "clear" ? de : ue)), n = o, r = { ...n };
			for (let t of re) r[t] = n[t] + (a[t] - n[t]) * e;
			re.some((e) => Math.abs(r[e] - a[e]) > .004) ? (o = r, s = !0) : o = a;
		}
	}
	let c = t.kind === "regular" && !t.flips, l = it(t, a ?? o, e.tone), u = e.tone, d = null, f = 0;
	l !== e.tone && (f = (e.pending === l ? e.pendingFor : 0) + i, c || !e.shown || t.tintTone || f >= .35 ? (u = l, f = 0) : (d = l, s = !0));
	let p = +((t.kind === "clear" || !t.flips ? t.appearance : u) === "dark"), m = i / v, h = (e, t) => t > e ? Math.min(t, e + m) : Math.max(t, e - m), g = e.mix;
	r || !t.flips || !e.shown ? g = p : g !== p && (g = h(g, p)) !== p && (s = !0);
	let _ = +(u === "dark"), y = e.labels;
	return c || r || !e.shown ? y = _ : y !== _ && (y = h(y, _)) !== _ && (s = !0), o === e.shown && u === e.tone && g === e.mix && y === e.labels && d === e.pending && f === e.pendingFor ? {
		state: e,
		moving: s
	} : {
		state: {
			...e,
			target: a,
			shown: o,
			tone: u,
			mix: g,
			labels: y,
			pending: d,
			pendingFor: f
		},
		moving: s
	};
}
function rn(e, t, n) {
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
function an(e, t, n, r = +(n === "dark")) {
	if (!t) return e;
	let i = en(t);
	if (e.kind === "clear") {
		let n = tn(t), i = Math.max(e.frost, function(e) {
			return Math.round(e / 1.5) * 1.5;
		}(n.frost)), a = r * r * (3 - 2 * r);
		return I({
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
	if (!s) return I(o);
	let c = t.luma * (1 - i) * (1 - L(.1, .4, t.contrast)), l = (1 + ce * i) * (1 - le * L(.6, .95, c));
	return I({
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
function I(e) {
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
function L(e, t, n) {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}
// src/core/material.ts
var R = (e) => Math.min(1, Math.max(0, e)), z = (e, t, n) => e + (t - e) * n;
function B(e, t) {
	return {
		bezel: Math.min(20, e * (t ? .36 : .25)),
		pull: Math.min(t ? 1.3 : 1, 120 / e),
		falloff: 0
	};
}
var on = (e, t, n) => R((e - t) / (n - t));
function sn(e) {
	var t;
	let { kind: n, appearance: r, tint: i } = e, a = r === "dark", o = Math.max(1, Math.min(e.width, e.height)), s = (t = e.tintAmount) === "clear" ? 0 : t === "tinted" ? 1 : t === void 0 || t === "default" || !Number.isFinite(t) ? .5 : R(t), c = R(s * 2), l = R(s * 2 - 1), u = {
		kind: n,
		appearance: r,
		tint: i,
		dim: 0,
		solid: R(e.solid ?? 0)
	};
	if (n === "clear") return {
		...u,
		frost: e.floating ? 3 : 0,
		...B(o, !0),
		bleed: 0,
		sharp: +!e.floating,
		lighten: 0,
		fill: .5 * c + .25 * l,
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
	let d = e.floating === "banner" ? Math.max(160, o) : o, f = function(e) {
		return R((e - 64) / 96);
	}(d), p = R(e.shadowLift ?? 0), m = e.floating ? un(a, e.floating) : p > 0 ? ln(cn(f), un(a, !0), p) : cn(f), h = a ? .5 * l : .2 * c + .3 * l, g = a ? z(.125, .108, f) : .407, _ = a ? 1.125 : z(.995, 1.05, f);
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
			...B(o, !1),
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
	let v = z(.6, z(.45, .35, c), on(d, 64, 104));
	return {
		...u,
		frost: 5,
		...e.floating === "banner" ? {
			bezel: 20,
			pull: 60 / (o / 2),
			falloff: 0
		} : B(o, !1),
		bleed: f * (a ? .8 : .5),
		sharp: 1 - on(d, 64, 136),
		lighten: z(.675, .9, c) * (a ? -1 : 1),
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
function cn(e) {
	let t = z(2.2, 12, e);
	return {
		x: 0,
		y: z(7, 8, e),
		blur: t * 2,
		spread: 0,
		color: [
			0,
			0,
			0,
			z(.012, .12, e)
		]
	};
}
function ln(e, t, n) {
	return {
		x: z(e.x, t.x, n),
		y: z(e.y, t.y, n),
		blur: z(e.blur, t.blur, n),
		spread: z(e.spread, t.spread, n),
		color: [
			0,
			0,
			0,
			z(e.color[3], t.color[3], n)
		]
	};
}
function un(e, t) {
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
function dn(e, t = 0) {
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
// src/scene/ios/boost.ts
function er(e = document.body) {
	let t = document.createElement("div");
	t.className = P, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), e.append(t);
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
}, V = "liquid-glass", nr = "worker.", rr = /* @__PURE__ */ new Set();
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
			if (!rr.has(e)) {
				rr.add(e);
				try {
					performance.mark(e, { detail: { source: V } });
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
var H = {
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
	a.style.width = `${H.extent}px`, a.style.height = `${H.extent}px`, i.append(a), r.append(i), e.append(r);
	let o = H.extent / 2 - H.extent / 2 % H.period, s = new AbortController(), c = {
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
			return t - t % H.period;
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
		}, H.idleMs);
	}, O = () => {
		let e = S();
		if (n.telemetry.tick(tr.inputSample), !e) return;
		let r = {
			left: b(),
			top: x()
		};
		(r.left !== _.left || r.top !== _.top) && (_ = r, n.telemetry.tick(tr.inputUnique), p ? t.coast?.(e) : t.move(e));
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
		y && (y = !1, e && O(), t.up(e, e && n ? j(n) : void 0), e && t.coast ? (p = !0, D()) : (f = null, v?.(), v = null, ar(i, H.haltFrames), D()));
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
		(t || m === 0) && (h = void 0, A(e.type === "touchend", t), D());
	};
	i.addEventListener("touchstart", (e) => {
		m || (h = e.targetTouches[0]?.identifier), m = e.targetTouches.length, n.wake();
	}, c), i.addEventListener("touchend", M, c), i.addEventListener("touchcancel", M, c), i.addEventListener("scroll", () => {
		D(), n.wake();
	}, c), i.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: s.signal });
	let N = typeof ResizeObserver < "u" ? new ResizeObserver(C) : null;
	N?.observe(e);
	let P = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, ee = () => {
		P?.removeEventListener?.("change", ee), P = typeof matchMedia == "function" ? matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`) : null, P?.addEventListener?.("change", ee), C();
	};
	return P?.addEventListener?.("change", ee), C(), w(!0), {
		element: r,
		get active() {
			return y;
		},
		destroy() {
			s.abort(), N?.disconnect(), P?.removeEventListener?.("change", ee), window.clearTimeout(g), v?.(), r.remove();
		}
	};
}
// src/scene/tripwire.ts
var sr = 4, cr = [.05, .95];
function lr(e) {
	if (typeof IntersectionObserver > "u" || document.scrollingElement !== document.documentElement) return null;
	let t = document.createElement("div");
	t.className = y, t.setAttribute("aria-hidden", "true"), t.setAttribute("data-lg-ignore", ""), document.body.append(t);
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
var U = {
	displayHz: 120,
	samplesPerFrame: 2,
	afterVsyncMs: -1,
	showAfterMs: 3,
	slackMs: 1.5,
	holdMs: 1e3,
	parkAfterMs: 400,
	framesInFlight: 2,
	stepCapFrames: 12
}, ur = 1e3 / U.displayHz - 1e3 / U.displayHz / U.samplesPerFrame / 2, dr = 1e3 / U.displayHz, ei = dr / U.samplesPerFrame;
function ti() {
	let e = 0, t = 0, n = () => Math.atan2(t, e) / (2 * Math.PI) * dr + U.afterVsyncMs;
	return {
		see(n) {
			let r = 2 * Math.PI * (n % dr) / dr;
			e = e * .9 + Math.cos(r), t = t * .9 + Math.sin(r);
		},
		frameAt(e) {
			let t = n();
			return t + Math.floor((e - t + U.slackMs) / dr) * dr;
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
		v.active && !v.pinned && (window.clearTimeout(v.hold), v.hold = window.setTimeout(x, U.holdMs));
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
			if (!g && !_ && c - h < ur && c - f <= U.parkAfterMs) {
				m = Math.max(m, c), E();
				return;
			}
		}
		_ = !1, h = c;
		let { draw: l, awake: u } = e.wants(c), d = Math.min(Math.max(0, c - m) / 1e3, U.stepCapFrames / U.displayHz);
		if (l && (i || c - p >= ur) && e.inFlight() < U.framesInFlight) {
			m = Math.max(m, c);
			let t = p;
			p = c, e.draw(c, d) && (r.tick(tr.frame), g && c - t >= 20 && Number.isFinite(t) && r.tick(tr.gap, c - t)), f = c;
		} else l && c - m >= ur ? (m = c, e.step(c, d), f = c) : !l && !u && (m = Math.max(m, c));
		g = l, !l && !u && c - f > U.parkAfterMs ? w() : E();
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
function W(e, t, n) {
	let r = e.trim().split(/\s+/), i = (e, t) => {
		if (!e) return 0;
		let n = parseFloat(e);
		return Number.isFinite(n) ? e.endsWith("%") ? n / 100 * t : n : 0;
	}, a = i(r[0], t), o = r.length > 1 ? i(r[1], n) : r[0]?.endsWith("%") ? i(r[0], n) : a;
	return Math.min(a, o);
}
function ri(e, t, n) {
	return s([
		W(e.borderTopLeftRadius, t, n),
		W(e.borderTopRightRadius, t, n),
		W(e.borderBottomRightRadius, t, n),
		W(e.borderBottomLeftRadius, t, n)
	], {
		width: t,
		height: n
	});
}
var G = /* @__PURE__ */ new WeakMap();
function ii(e) {
	let t = G.get(e);
	return t || (t = getComputedStyle(e), G.set(e, t)), t;
}
var ai = (e) => {
	let t = parseFloat(e.opacity);
	return Number.isFinite(t) ? t : 1;
};
function oi(e, t, n) {
	let r = t.get(e);
	if (r !== void 0) return r;
	let i = e.parentElement, a = i ? t.get(i) : 1;
	if (a !== void 0) {
		let r = a * ai(n ?? ii(e));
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
		s *= ai(e === 0 && n ? n : ii(r)), t.set(r, s);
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
var K = [
	"position",
	"zIndex",
	"transform",
	"transformOrigin",
	"opacity",
	"visibility"
];
function li(e) {
	for (let t of K) e.style[t] = "";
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
var q = /* @__PURE__ */ new WeakMap();
function ta(e, t) {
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
}, ua = {}, da = 300, eo = 7, to = 24, no = 120, ro = (e) => !e || e[3] === 0, io = /var\(|currentcolor|light-dark\(|color-mix\(/i, ao = "[data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]", oo = 3, so = (e, t) => t && !e.matches(ao), co = { matches: !1 }, lo = (e) => typeof matchMedia == "function" ? matchMedia(e) ?? co : co, uo = (e, t, r) => e ? ie(n(e, t, r ?? void 0)) : null, es = null;
function ts(e, t) {
	es = {
		createRenderClient: e,
		createCapture: t
	};
}
function ns(a = {}) {
	let o = a.root ?? document.body, s = o.ownerDocument;
	M(s);
	let c = A(), f = ir({ enabled: a.telemetry ?? !1 });
	f.mark("liquid-glass:scene");
	let h = lo("(prefers-color-scheme: dark)"), g = lo("(prefers-reduced-motion: reduce)"), _ = lo("(pointer: fine)"), v = a.toneFlips ?? "auto", y = lo("(pointer: coarse)"), b = a.appearance ?? "auto", C = a.material ?? "regular", T = a.tintAmount, E = a.backdrop, D = a.adaptive ?? !0, O = a.specular ?? !1, k = (e) => e.options.specular ?? O, N = () => b === "auto" ? h.matches ? "dark" : "light" : b, P = (e) => e.options.appearance ?? N(), ne = (e) => e.options.adaptive ?? D, re = (e) => (v === "auto" ? !_.matches : v) && (e.options.material ?? C) === "regular" && e.options.appearance === null && e.options.tint === null && e.options.body && function(e, t, n) {
		return !n && Math.min(e, t) <= tt;
	}(e.size.width, e.size.height, !!e.options.floating), ae = 0, oe = (e) => {
		let t = e.options.tint, r = e.tintCache;
		if (!t) return r.raw !== null && (r.raw = null, r.dynamic = !1, r.rgba = null, r.tone = null), r;
		if (r.raw === t && (!r.dynamic || r.frame === ae)) return r;
		let i = io.test(t), a = n(t, e.element, e.computedStyle ?? void 0);
		return r.raw = t, r.dynamic = i, r.rgba = a, r.tone = ie(a), r.frame = ae, r;
	}, se = (e) => ({
		kind: e.options.material ?? C,
		appearance: P(e),
		flips: re(e),
		tintTone: oe(e).tone
	}), ce = null, le = (e = !1) => {
		if (R || L || !q || !co) return;
		let t = et();
		ce && t.every((e, t) => e === ce?.[t]) && !e || (ce = t, q.destroy(), q = co(o, cs, { backdrop: t }));
	}, ue = [], de = null, et = () => {
		let t = null;
		if (E && de?.option === E ? t = de.color : E && (t = n(E, o), io.test(E) || (de = {
			option: E,
			color: t
		})), t) return t;
		let r = 0;
		for (let t = o; t; t = t.parentElement, r += 1) {
			let n = ue[r];
			n?.node !== t && (ue.length = r, n = {
				node: t,
				style: getComputedStyle(t),
				text: "",
				color: null
			}, ue.push(n));
			let i = n.style.backgroundColor;
			i !== n.text && (n.text = i, n.color = e(i));
			let a = n.color;
			if (a && !ro(a)) return a;
		}
		return N() === "dark" ? [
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
			n.visible && r && !i && ne(n) && !e(n) && (n.screen.width <= 0 || n.screen.height <= 0 || t.push(n));
		}
		if (it.clear(), t.length < 2) {
			t.length = 0;
			return;
		}
		t.sort((e, t) => e.screen.x - t.screen.x);
		let n = it, r = ot, i = (e, t) => Math.max(e.x - (t.x + t.width), t.x - (e.x + e.width)) <= to && Math.max(e.y - (t.y + t.height), t.y - (e.y + e.height)) <= to, a = (e, t) => (e.options.material ?? C) === (t.options.material ?? C) && P(e) === P(t);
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
	}, ct = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Set(), tn = 1, I = 0, L = !1, R = null, z = !0, B = !0, on = !0, cn = !0, ln = !0, un = "", V = !1, nr = !1, rr = !1, H = 0, ar = window.innerWidth, sr = window.innerHeight, cr = !1, lr = -1e400, ur = -1e400, dr = /* @__PURE__ */ new Float32Array(), ei = !1, ti = [], W = 0, G = 0, ii = -1e400, ai = () => {
		W = 0, !L && !R && f.mark("liquid-glass:drawn");
		let e = ti.splice(0);
		e.length && requestAnimationFrame(() => e.forEach((e) => e()));
	}, K = null, q = null, co = null, ns = /* @__PURE__ */ new Set(), os = null, J = null, ss = /* @__PURE__ */ new Map(), cs = {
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
			return t ? t.visible ? t.measured ? t.screen : null : la : null;
		},
		scriptedAnimations: () => o.getRootNode() === s ? Z.scriptedAnimations() : null,
		onScrolled() {
			lr = performance.now(), B = !0, $.requestFrame();
		},
		send(e, t) {
			if (K) K.display(e, t);
			else for (let t of e.bitmaps) t.image.close();
		},
		requestFrame() {
			$.requestFrame();
		},
		busy: () => V || nr || Z.active,
		telemetry: f
	}, Y = (e, t) => {
		if (!(L || R)) {
			f.mark("liquid-glass:engine"), co = t, K = e({
				desynchronized: S(),
				telemetry: f,
				onError: (e) => queueMicrotask(() => rd(e)),
				onLost: () => {
					rc(), W = 0;
					for (let e of F.values()) e.enterFrom = 0, e.enterPolls = 0, e.labelsFrom = 0, e.labelsShown = !1, e.placed = null, e.pendingGeometry = null, e.canvas.style.display = "none", e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.element.toggleAttribute("data-lg-fallback", so(e.element, e.options.body));
				},
				onReady: () => {
					L || R || (z = !0, Q.drawNow());
				}
			}), os = K.onPresented(cc), J = K.onBackdrop((e) => {
				f.mark("liquid-glass:first-reading"), ae += 1;
				let t = !1, n = /* @__PURE__ */ new Set();
				for (let t of e) {
					let e = ss.get(t.id);
					e && (e.adapt = lt(e.adapt, se(e), rt(t)), n.add(e));
				}
				let r = /* @__PURE__ */ new Set();
				for (let e of n) {
					let n = it.get(e) ?? [e], i = n.length === 1 ? e.adapt.heard : dt(n.flatMap((e) => e.adapt.heard ? [{
						levels: e.adapt.heard,
						weight: e.screen.width * e.screen.height
					}] : []));
					if (i) for (let e of n) {
						if (r.has(e)) continue;
						r.add(e);
						let n = ut(e.adapt, se(e), i);
						e.adapt = n.state, n.changed && (t = !0);
					}
				}
				t && $.requestFrame();
			});
			for (let e of F.values()) K.attach(e.id, e.canvas);
			ce = et(), q = co(o, cs, { backdrop: ce });
			for (let e of ns) e.stop = q.addSource(e.element);
			z = !0, B = !0, on = !0, ln = !0, un = "", K.inFlight() < 2 && Q.drawNow();
		}
	}, X = !1, ls = () => {
		X || L || R || (X = !0, queueMicrotask(() => {
			X = !1, !L && !R && z && K && q && K.inFlight() < 2 && Q.drawNow();
		}));
	}, us = c ? er(s.body) : null, ds = c && s.defaultView ? m(s.defaultView, (e) => {
		L || R || e.closest("[data-lg-ignore]") || (B = !0, $.invalidate(e));
	}) : l, ec = NaN, tc = c ? s.createElement("div") : null;
	tc && (tc.className = w, tc.setAttribute("aria-hidden", "true"), tc.setAttribute("data-lg-ignore", ""), s.body.append(tc));
	let Z = t(s, () => {
		B = !0, $.requestFrame();
	}), Q = ni({
		gesture: c,
		boost: us,
		telemetry: f,
		sample() {
			for (let e of en) e();
		},
		wants(e) {
			if (R) return {
				draw: z || V,
				awake: cr
			};
			let t = Z.peek();
			(z || V || t) && (B || nr || t) ? ei = !0 : c || cr || e - ur >= 80 ? (ur = e, ei = !1, q?.scrolledFrom(dr) && (z = !0, B = !0, lr = e)) : ei = !0;
			let n = z || V || t || Z.check(!0);
			return {
				draw: n,
				awake: n || cr || e - lr < no
			};
		},
		inFlight: () => K?.inFlight() ?? 0,
		draw: (e, t) => td(e, t),
		step(e, t) {
			lu(e, t), z = !0;
		},
		park() {
			V = !1, nr = !1;
		}
	}), nc = 0, rc = () => {
		nc &&= (cancelAnimationFrame(nc), 0);
	}, ic = () => {
		if (nc = 0, L || R) return;
		let e = !1, t = y.matches ? 40 : 12;
		for (let n of F.values()) {
			n.enterFrom > 0 && G >= n.enterFrom ? (n.enterPolls += 1, !sc(n) && n.enterPolls < 12 && (e = !0)) : oc(n) && (n.labelsPolls += 1, sc(n) || (e = !0));
			let r = n.pendingGeometry;
			if (!r) continue;
			r.polls += 1;
			let i = n.canvas, { boxes: a } = r, o = r.polls > t ? a.length - 1 : di(i, a, G, window.devicePixelRatio || 1);
			o >= 0 && (ca(i, a[o]), a.splice(0, o + 1), r.polls = 0), a.length ? e = !0 : n.pendingGeometry = null;
		}
		e ? nc = requestAnimationFrame(ic) : W !== 0 && G >= W && ai();
	}, ac = () => {
		if (!K || !q || V || Z.active || !q.settled()) return !1;
		for (let e of F.values()) if (e.pendingGeometry || c && x.has(e.element)) return !1;
		for (let e of F.values()) if (e.visible && !e.culled && ne(e) && e.adapt.shown === null) return !1;
		return !0;
	}, oc = (e) => e.options.steady && e.options.labelsInGlass && !e.labelsShown && e.labelsFrom > 0 && G >= e.labelsFrom && e.labelsPolls < eo && y.matches;
	function sc(e) {
		if (e.enterFrom > 0 && G >= e.enterFrom) {
			if (e.canvas.width === 1 && e.canvas.height === 1) return !1;
			e.enterFrom = -1, e.element.removeAttribute("data-lg-fallback"), e.element.setAttribute("data-lg-entered", ""), e.options.labelsInGlass && q?.invalidate(e.element);
		}
		return !oc(e) && (e.labelsShown !== e.options.labelsInGlass && e.labelsFrom > 0 && G >= e.labelsFrom && (e.labelsShown = e.options.labelsInGlass, e.element.toggleAttribute("data-lg-labels", e.labelsShown), e.element.removeAttribute("data-lg-ink")), !0);
	}
	function cc(e) {
		f.mark("liquid-glass:first-present"), G = e;
		for (let e of F.values()) !sc(e) && (e.enterPolls < 12 || oc(e)) && !nc && (nc = requestAnimationFrame(ic));
		W !== 0 && e >= W && !nc && ai();
	}
	let lc = (e) => e instanceof Element && (e.hasAttribute("data-lg-canvas") || e.closest("[data-lg-ignore]") !== null), uc = new MutationObserver((e) => {
		let t = !1, n = !1;
		for (let r of e) {
			if (lc(r.target) || ee(r)) continue;
			if (r.attributeName === "data-lg-press" && r.target instanceof HTMLElement) {
				let e = F.get(r.target);
				e && (on = !0, e.styleDirty = !0, t = !0);
				continue;
			}
			if (r.type === "attributes" && (r.attributeName?.startsWith("data-lg-") ?? !1) || c && r.attributeName === "style" && r.target instanceof HTMLElement && (r.target.hasAttribute("data-lg-slider-fill") || r.target.hasAttribute("data-lg-slider-track")) && i(r.oldValue, r.target.getAttribute("style"))) continue;
			t = !0;
			let e = r.target;
			if (r.type === "childList") H += 1, on = !0, n = !0;
			else if (e instanceof HTMLElement) {
				if (r.attributeName === "style" && i(r.oldValue, e.getAttribute("style"))) continue;
				H += 1;
				let t = F.get(e);
				t ? (t.cssRadii = null, t.styleDirty = !0) : !n && e.querySelector("[data-lg-surface]") && (on = !0, n = !0);
			} else H += 1;
		}
		if (t) {
			if (Z.hint(), n) for (let e of F.values()) e.styleDirty = !0;
			B = !0, $.requestFrame();
		}
	});
	uc.observe(o, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeOldValue: !0
	});
	let dc = typeof ResizeObserver < "u" ? new ResizeObserver((e) => {
		H += 1;
		for (let t of e) {
			let e = t.target instanceof HTMLElement ? F.get(t.target) : void 0;
			e && (e.cssRadii = null, e.styleDirty = !0, dl(e, (e) => e()));
		}
		B = !0, $.requestFrame();
	}) : null;
	dc?.observe(o);
	let el = o.getBoundingClientRect().width, tl = new MutationObserver(() => {
		let { width: e } = o.getBoundingClientRect();
		e !== el && q?.invalidate(), el = e, H += 1, B = !0, $.requestFrame();
	});
	for (let e = o.parentElement; e; e = e.parentElement) tl.observe(e, { attributes: !0 });
	let nl = new AbortController(), rl = {
		passive: !0,
		capture: !0,
		signal: nl.signal
	}, il = (e) => {
		j(e) || (H += 1, lr = performance.now(), B = !0, $.requestFrame());
	};
	window.addEventListener("scroll", il, rl);
	let al = () => {
		H += 1;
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
		cr = !0, Q.pin(!0), Q.wake();
	}, rl);
	let ol = (e) => {
		e.touches.length > 0 || (cr = !1, Q.pin(!1), Q.wake());
	};
	window.addEventListener("touchend", ol, rl), window.addEventListener("touchcancel", ol, rl);
	let sl = () => {
		if (b === "auto") {
			for (let e of F.values()) e.element.setAttribute("data-lg-appearance", P(e));
			cn = !0, $.requestFrame();
		}
	};
	h.addEventListener?.("change", sl);
	let cl = () => {
		v === "auto" && (cn = !0, $.requestFrame());
	};
	_.addEventListener?.("change", cl);
	let ll = (e, t) => {
		let { size: n } = e;
		return e.options.radius === null ? (e.cssRadii ??= ri(t ?? getComputedStyle(e.element), n.width, n.height), e.cssRadii) : u(e.options.radius, n);
	}, ul = (e, t) => {
		let { element: n } = e, r = n.offsetWidth, i = n.offsetHeight;
		if (!n.isConnected || r <= 0 || i <= 0) {
			n.isConnected || (e.computedStyle = null), e.visible = !1, e.styleDirty = !0;
			return;
		}
		let a = e.computedStyle ??= getComputedStyle(n), o = !e.visible || e.styleDirty || e.visibilityChecked !== H;
		if (o && (e.visibilityChecked = H), !function(e, t) {
			return !(t.visibility !== "visible" || t.contentVisibility === "hidden" || typeof e.checkVisibility == "function" && !e.checkVisibility({
				visibilityProperty: !0,
				contentVisibilityAuto: !0
			}));
		}(o ? n : ua, a)) {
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
		let u = e.border;
		(u.left !== n.clientLeft || u.top !== n.clientTop) && (e.border = {
			left: n.clientLeft,
			top: n.clientTop
		});
		let f = c ? x.get(n) : void 0, p = e.surfaceParent?.element, m = c && p ? x.get(p) : void 0;
		e.screen = f ?? (m && p ? te(n.getBoundingClientRect(), p.getBoundingClientRect(), m) : d(n.getBoundingClientRect())), (e.styleDirty || e.host === "sibling") && (e.styleDirty = !1, e.host = (a.overflowX !== "visible" || a.overflowY !== "visible") && a.position !== "sticky" ? "sibling" : "child", e.style = e.host === "sibling" ? a : null, !y.matches && !e.options.steady && (e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		})), (y.matches || e.options.steady) && (l && dl(e, (e) => nu.push(e)), e.offset = {
			left: n.offsetLeft,
			top: n.offsetTop
		});
		let h = e.screen, g = da + e.reach;
		if (e.opacity = h.x + h.width < -g || h.y + h.height < -g || h.x > ar + g || h.y > sr + g ? NaN : f ? 1 : oi(n, t, a), l || !s || e.options.radius === null) {
			let t = ll(e, a);
			(l || t.some((t, n) => t !== e.radii[n])) && (e.radii = t, e.shapes = null);
		}
		e.measured = !0;
	}, dl = (e, t) => {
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
	}, eu = (e) => {
		let t = e.options.material ?? C, n = P(e), r = Math.round(e.size.width), i = Math.round(e.size.height), a = oe(e).rgba, { floating: o, solid: s, overhang: c, lensHeight: l, shadowLift: u } = e.options, d = !!o && e.element.hasAttribute("inert") && e.element.matches(ao), f = ne(e), { mix: p, shown: m, tone: h, labels: g } = e.adapt, _ = f ? m : null, v = f && re(e.adaptParent ?? e), y = e.materialInputs, b = y.kind === t && y.tintAmount === T && y.look === n && y.width === r && y.height === i && oa(y.tint, a) && y.floating === o && y.solid === s && y.exiting === d && y.flipping === v && y.mix === p && (y.levels === _ || y.levels !== null && _ !== null && y.levels.luma === _.luma && y.levels.contrast === _.contrast && y.levels.bright === _.bright && y.levels.detail === _.detail) && y.tone === h && y.adapts === f && y.labels === g && y.shadowLift === u;
		if (e.material && b) return e.material;
		y.kind = t, y.tintAmount = T, y.look = n, y.width = r, y.height = i, y.tint = a, y.floating = o, y.solid = s, y.exiting = d, y.flipping = v, y.mix = p, y.levels = _, y.tone = h, y.adapts = f, y.labels = g, y.shadowLift = u;
		let x = _ ? `${_.luma.toFixed(3)},${_.contrast.toFixed(3)},${_.bright.toFixed(3)},${_.detail.toFixed(3)}` : "", S = `${t}|${String(T)}|${n}|${r}|${i}|${a?.join(",") ?? ""}|${o}|${s}|${d}|${v ? p.toFixed(3) : ""}|${x}|${h}|${f ? g.toFixed(3) : ""}|${u.toFixed(3)}`;
		if (!e.material || S !== e.materialKey) {
			let m = (e) => sn({
				kind: t,
				appearance: e,
				width: r,
				height: i,
				tint: a,
				floating: o,
				solid: s,
				tintAmount: T,
				shadowLift: u
			}), y = v ? rn(m("light"), m("dark"), p) : m(n), b = an(y, _, h, f ? g : void 0);
			e.material = d ? {
				...b,
				shadow: null
			} : b, e.materialKey = S, e.options.shadowLift > 0 && (e.lifted = !0);
			let x = e.lifted ? sn({
				kind: t,
				appearance: n,
				width: r,
				height: i,
				tint: a,
				floating: !0,
				tintAmount: T
			}) : y, C = f ? an(x, {
				luma: 0,
				contrast: 1,
				bright: 0,
				detail: 1
			}, h) : x;
			e.reach = e.options.bleed ?? dn(C, l) + Math.ceil(c);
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
		for (let t of F.values()) if (k(t)) {
			e = !0;
			break;
		}
		e && !au ? au = ta(window, () => $.requestFrame()) : !e && au && (au.release(), au = null);
	}, lu = (e, t) => {
		let n = !1, r = !1;
		ec = e;
		for (let i of [!0, !1]) for (let [a, o] of ct) if (o === i) try {
			a(e, t) && (n = !0, o && (nr = r = !0));
		} catch (e) {
			console.error(e);
		}
		return ec = NaN, V = n, nr = r, {
			moving: n,
			layoutMoving: r
		};
	}, uu = /* @__PURE__ */ new Map(), du = /* @__PURE__ */ new Set(), ed = [
		0,
		0,
		0,
		0
	], td = (e, t) => {
		su = t, ae += 1, ou = !1;
		let n = !1;
		for (let e of F.values()) if (!e.measured) {
			n = !0;
			break;
		}
		if (n) {
			uu.clear();
			for (let e of F.values()) e.measured || ul(e, uu);
			uu.clear();
		}
		let i = nr, a = lu(e, t);
		if (z = !1, R || L || !K || !q) return !1;
		if (on) {
			on = !1, cn = !0;
			let e = r([...F.keys()].filter((e) => e.isConnected));
			for (let t of F.values()) {
				t.rank = e.get(t.element) ?? 0;
				let n = t.element.parentElement?.closest("[data-lg-surface]");
				t.surfaceParent = (n instanceof HTMLElement ? F.get(n) : void 0) ?? null;
			}
		}
		if (ln) {
			ln = !1;
			let e = is(F.values()), t = e.join();
			t !== un && (un = t, K.prepare(e));
		}
		let o = Z.peek() || !(B || i || a.layoutMoving) && Z.active;
		o && (H += 1);
		let l = B || i || a.layoutMoving || o;
		B = !1;
		let u = uu;
		u.clear();
		let d = !1;
		f.time(tr.measure, () => {
			for (let e of F.values()) (l || !e.measured) && (ul(e, u), d = !0);
		});
		let p = (e) => {
			let t = e.surfaceParent;
			return t?.visible && ne(t) ? t : null;
		};
		(d || cn) && (cn = !1, st(p));
		let m = du;
		m.clear();
		let h = (e) => {
			if (m.has(e)) return;
			m.add(e);
			let n = it.get(e)?.[0];
			e.adaptParent = p(e) ?? (n && n !== e ? n : null), e.adaptParent && h(e.adaptParent);
			let r = se(e), i = r.tintTone ?? r.appearance;
			if (!ne(e)) (e.adapt.tone !== i || e.adapt.shown) && (e.adapt = {
				...nt(r.appearance),
				tone: i,
				labels: +(i === "dark")
			});
			else {
				let n = nn(e.adapt, r, t, g.matches), i = e.adaptParent?.adapt, a = n.state;
				e.adapt = i && (a.tone !== i.tone || a.mix !== i.mix || a.labels !== i.labels || a.pending !== i.pending || a.pendingFor !== i.pendingFor) ? {
					...a,
					tone: i.tone,
					mix: i.mix,
					labels: i.labels,
					pending: i.pending,
					pendingFor: i.pendingFor
				} : a, n.moving && (V = !0);
			}
			let a = ne(e) ? e.adapt.tone : i, o = ne(e) && e.adapt.labels !== +(a === "dark");
			o !== e.fading && (e.fading = o, nu.push(() => {
				o ? e.element.setAttribute("data-lg-fading", "") : (e.element.removeAttribute("data-lg-fading"), q?.invalidate(e.element));
			})), a !== e.tone && (e.tone = a, nu.push(() => {
				e.element.setAttribute("data-lg-tone", a), q?.invalidate(e.element);
				for (let t of e.toneListeners) t(a);
			}));
		};
		for (let e of F.values()) e.visible && h(e);
		le(), rr = !0;
		try {
			q.flush();
		} catch (e) {
			return nu.length = 0, rd(`Could not capture the glass backdrop: ${e instanceof Error ? e.message : String(e)}`), !1;
		} finally {
			rr = !1;
		}
		f.mark("liquid-glass:first-capture");
		let _ = q.scrollDeltas();
		ur = e, ei && !as(_, dr) && (lr = e, l || (B = !0, $.requestFrame())), ei = !1, dr = _;
		let v = [], y = [], b = {
			width: window.innerWidth,
			height: window.innerHeight,
			dpr: window.devicePixelRatio || 1
		};
		if (b.width !== ar) for (let e of F.values()) e.room = null;
		ar = b.width, sr = b.height;
		let x = s.documentElement, S = x.scrollWidth - x.clientWidth <= ru + 1, C = x.scrollHeight - x.clientHeight <= iu + 1, w = 0, T = 0;
		for (let e of F.values()) {
			let t = e.element.hasAttribute("data-lg-hidden");
			if (!e.visible || t) {
				(t || e.host === "sibling") && e.canvas.style.display !== "none" && (nu.push(() => e.canvas.style.display = "none"), e.placed = null);
				continue;
			}
			let n = e.surfaceParent, r = c && !!n && n.element.hasAttribute("data-lg-revealing");
			if (r && e.enterFrom === 0) {
				let e = I + 1 - Math.max(ii, n.enterFrom);
				if (n.enterFrom === 0 || e < oo) continue;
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
			let i = eu(e);
			if (k(e)) {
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
			if (ed[0] = Math.max(e.bleed[0], m[0]), ed[1] = Math.max(e.bleed[1], m[1]), ed[2] = Math.max(e.bleed[2], m[2]), ed[3] = Math.max(e.bleed[3], m[3]), e.culled = e.pendingGeometry === null && !si(e.screen, e.size, ed, tu(e), i.frost, b), e.culled) {
				e.host === "sibling" && e.canvas.style.display !== "none" && (nu.push(() => e.canvas.style.display = "none"), e.placed = null), y.push({
					id: e.id,
					screen: e.screen,
					size: e.size
				});
				continue;
			}
			e.enterFrom === 0 && (e.enterFrom = I + 1);
			let h = e.options.labelsInGlass && (!e.options.steady || e.labelsFrom > 0 || q.settled(e.id));
			h !== e.labelsShown && !e.labelsFrom && (e.labelsFrom = I + 1, e.labelsPolls = 0), Number.isNaN(e.opacity) && (e.opacity = oi(e.element, u)), e.placedBleed = e.bleed;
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
			let { canvas: E, element: D, host: O } = e, A = ui(e.size, e.border, e.bleed, O, e.offset), j = e.style ? ea(e.style, e.size, e.bleed) : null, M = e.placed, N = M === null || M.left !== A.left || M.top !== A.top || M.width !== A.width || M.height !== A.height, P = O === "child" ? E.parentNode !== D || D.firstChild !== E : E.nextSibling !== D;
			if (N || M.host !== O || !sa(M.mirrored, j) || P) {
				let t = M !== null && !P && E.style.display !== "none";
				e.placed = {
					host: O,
					...A,
					mirrored: j
				}, nu.push(() => {
					if (P && (ci(E, D, O), O === "child" && li(E)), j && Object.assign(E.style, j), E.style.display = "", t && N) {
						let t = window.devicePixelRatio || 1, n = e.pendingGeometry ??= {
							boxes: [],
							polls: 0
						};
						n.boxes.length >= 12 && n.boxes.shift(), n.boxes.push({
							...A,
							frame: I,
							pixels: {
								width: Math.min(8192, Math.max(1, Math.ceil(A.width * t))),
								height: Math.min(8192, Math.max(1, Math.ceil(A.height * t)))
							}
						}), nc ||= requestAnimationFrame(ic);
					} else e.pendingGeometry = null, ca(E, A);
				});
			}
		}
		ru = w, iu = T, I += 1, K.frame({
			sequence: I,
			time: e,
			...c && { due: performance.timeOrigin + e + U.showAfterMs },
			viewport: b,
			scroll: _,
			surfaces: v,
			offscreen: y
		});
		for (let e of nu.splice(0)) e();
		return u.clear(), m.clear(), ou && (V = !0), ti.length && ac() && (W = I), !0;
	}, nd = (e) => {
		e.canvas.remove(), e.element.removeAttribute("data-lg-entered"), e.element.removeAttribute("data-lg-labels"), e.options.body && e.element.setAttribute("data-lg-fallback", "");
	};
	function rd(e) {
		if (!(R || L)) {
			R = e, console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${e}`), rc(), q?.destroy(), q = null, os?.(), J?.(), K?.dispose(), K = null;
			for (let e of F.values()) nd(e);
			$.requestFrame(), ai();
		}
	}
	let $ = {
		root: o,
		telemetry: f,
		get material() {
			return C;
		},
		get appearance() {
			return N();
		},
		get reducedMotion() {
			return g.matches;
		},
		controllers: c,
		get error() {
			return R;
		},
		addSurface: (e, t = {}) => {
			var n;
			let r = F.get(e);
			if (r) return r.handle.update(t), r.handle;
			let i = tn++, a = !rs.has(e.style.position) && getComputedStyle(e).position === "static", o = e.style.isolation, s = (n = e.ownerDocument.createElement("canvas"), n.width = n.height = 1, n.setAttribute("data-lg-canvas", ""), n.setAttribute("aria-hidden", "true"), n.setAttribute("data-lg-ignore", ""), n.tabIndex = -1, e.prepend(n), n);
			a && (e.style.position = "relative"), o || (e.style.isolation = "isolate"), e.setAttribute("data-lg-surface", ""), e.setAttribute("data-lg-appearance", t.appearance ?? N());
			let c = uo(t.tint ?? null, e) ?? t.appearance ?? N();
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
					"radius" in t && (n.radius = t.radius ?? null, u.cssRadii = null, u.styleDirty = !0, u.measured = !1), "smoothing" in t && (n.smoothing = aa(t.smoothing)), "material" in t && (n.material = t.material ?? null), "tint" in t && (n.tint = t.tint ?? null), "bleed" in t && (n.bleed = t.bleed ?? null), "overhang" in t && (n.overhang = t.overhang ?? 0), "lensHeight" in t && (n.lensHeight = t.lensHeight ?? 0, ln = !0), "floating" in t && (n.floating = t.floating ?? !1), "solid" in t && (n.solid = t.solid ?? 0), "appearance" in t && (n.appearance = t.appearance ?? null, e.setAttribute("data-lg-appearance", P(u))), "body" in t && (t.body ?? !0) !== n.body && (n.body = t.body ?? !0, ln = !0, e.toggleAttribute("data-lg-fallback", n.body && (!!R || u.enterFrom !== -1 && so(e, !0))), q?.invalidate(e)), "adaptive" in t && (n.adaptive = t.adaptive ?? null), "shadowLift" in t && (n.shadowLift = t.shadowLift ?? 0), "steady" in t && (n.steady = t.steady ?? !1), "specular" in t && (n.specular = t.specular ?? null, cu()), "labelsInGlass" in t && (t.labelsInGlass ?? !1) !== n.labelsInGlass && (n.labelsInGlass = t.labelsInGlass ?? !1, u.labelsFrom = 0, (!n.steady || n.labelsInGlass) && (u.labelsShown = !1, e.removeAttribute("data-lg-labels")), e.toggleAttribute("data-lg-ink", n.labelsInGlass && (y.matches || n.steady)), q?.invalidate(e)), u.material = null, u.shapes = null, cn = !0, $.requestFrame();
				},
				remove() {
					if (F.has(e)) {
						F.delete(e), ln = !0, cu(), ss.delete(i), u.toneListeners.clear(), u.computedStyle = null, dc?.unobserve(e), !R && !L && K?.detach(i), s.remove(), o || (e.style.isolation = ""), a && (e.style.position = "");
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
						on = !0, L || q?.invalidate(e), $.requestFrame();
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
					...nt(t.appearance ?? N()),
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
				radii: p({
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
			return F.set(e, u), cu(), ss.set(i, u), dc?.observe(e, { box: "border-box" }), on = !0, ln = !0, R ? nd(u) : (so(e, u.options.body) && e.setAttribute("data-lg-fallback", ""), K?.attach(i, s), q?.invalidate(e)), $.requestFrame(), K && q && ls(), l;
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
			if (q) return q.addSource(e);
			if (L || R) return () => {};
			let t = {
				element: e,
				stop: null
			};
			return ns.add(t), () => {
				ns.delete(t), t.stop?.();
			};
		},
		invalidate(e) {
			c && e instanceof HTMLElement && F.has(e) && (B = !0), q?.invalidate(e), $.requestFrame();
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
				shown: t ? -1 : G
			};
		},
		glide(e, t, n) {
			g.matches && ds !== l ? (ds.set(e, null, 0), l.set(e, t, 0)) : ds.set(e, t, Number.isNaN(ec) ? performance.now() : ec, n);
		},
		drawn() {
			return L || R ? Promise.resolve() : new Promise((e) => {
				ti.push(e), I > 0 && G >= I && ac() ? ai() : $.requestFrame();
			});
		},
		configure(e) {
			e.material !== void 0 && (C = e.material), "tintAmount" in e && (T = e.tintAmount), e.appearance !== void 0 && (b = e.appearance), e.telemetry !== void 0 && f.setEnabled(e.telemetry), e.toneFlips !== void 0 && (v = e.toneFlips), e.adaptive !== void 0 && (D = e.adaptive), e.specular !== void 0 && (O = e.specular, cu());
			for (let e of F.values()) e.material = null, e.element.setAttribute("data-lg-appearance", P(e));
			cn = !0, e.backdrop !== E && "backdrop" in e && (E = e.backdrop, le(!0)), $.requestFrame();
		},
		createDragPad(e, t) {
			return c ? or(e, t, {
				addSampler(e) {
					return en.add(e), () => en.delete(e);
				},
				wake: () => Q.wake(),
				telemetry: f
			}) : null;
		},
		destroy() {
			if (!L) {
				L = !0, rc(), ai();
				for (let e of F.values()) e.handle.remove();
				Q.destroy(), R || q?.destroy(), os?.(), J?.(), K?.dispose(), uc.disconnect(), tl.disconnect(), dc?.disconnect(), Z.destroy(), nl.abort(), h.removeEventListener?.("change", sl), _.removeEventListener?.("change", cl), us?.remove(), tc?.remove(), ds.destroy(), ct.clear(), en.clear(), ns.clear(), ue.length = 0, it.clear(), nu.length = 0, uu.clear(), du.clear(), ss.clear();
			}
		}
	};
	return Q.wake(), es ? Y(es.createRenderClient, es.createCapture) : Promise.all([import("./client-DZS3V83q.js"), import("./capture-Ds4kocKk.js")]).then(([e, t]) => {
		ts(e.createRenderClient, t.createCapture), Y(e.createRenderClient, t.createCapture);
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
}, J = {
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
}, Y = {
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
}, X = {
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
}, ls = (e, t, n, r = {}) => ({
	role: e,
	rect: t,
	radii: n,
	lift: r.lift ?? 0,
	...r.expansion === void 0 ? {} : { expansion: r.expansion },
	magnify: r.magnify ?? 1,
	alpha: r.alpha ?? 1,
	merge: r.merge ?? 0,
	tint: r.tint ?? null,
	light: r.light ?? 0,
	...r.stretchLabels && { stretchLabels: !0 },
	...r.selectionColor && { selectionColor: r.selectionColor },
	...r.selectionLens && { selectionLens: r.selectionLens },
	...r.smoothing === void 0 ? {} : { smoothing: r.smoothing }
});
function us(e, t, n = .001) {
	if (e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r], a = t[r];
		if (!i || !a || i.role !== a.role || i.tint !== a.tint || i.selectionColor !== a.selectionColor || i.selectionLens !== a.selectionLens || i.stretchLabels !== a.stretchLabels || i.containerSpacing !== a.containerSpacing || i.taperMerge !== a.taperMerge || i.smoothing !== a.smoothing || Math.abs(i.rect.x - a.rect.x) > n || Math.abs(i.rect.y - a.rect.y) > n || Math.abs(i.rect.width - a.rect.width) > n || Math.abs(i.rect.height - a.rect.height) > n || Math.abs(i.radii[0] - a.radii[0]) > n || Math.abs(i.radii[1] - a.radii[1]) > n || Math.abs(i.radii[2] - a.radii[2]) > n || Math.abs(i.radii[3] - a.radii[3]) > n || Math.abs(i.lift - a.lift) > n || Math.abs((i.expansion ?? i.lift) - (a.expansion ?? a.lift)) > n || Math.abs(i.magnify - a.magnify) > n || Math.abs(i.alpha - a.alpha) > n || Math.abs(i.merge - a.merge) > n || Math.abs(i.light - a.light) > n) return !1;
	}
	return !0;
}
// src/motion/press.ts
function ds(e, t) {
	let n = Math.max(e, t), r = n < 120, i = r ? 0 : h((Math.min(e, t) - 44) / 116, 0, 1), a = r ? 0 : h((n - 44) / 116, 0, 1);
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
function tc(e = {}) {
	let t = 0, n = 0, r = ds(t, n), i = !1, a = !1, s = !1, l = {
		x: 0,
		y: 0
	}, u = 0, d = g(1), f = g(), p = g(), m = g(), v = g(), y = [
		d,
		f,
		p,
		m,
		v
	], b = e.pullLimit ?? os.pullLimit, x = () => e.reducedMotion?.() ?? !1;
	function S(i, a = l) {
		let s = i ? r.tracking : r.release;
		function c(e, t, n) {
			let i = e - t, a = h(e, 0, n) - h(t, 0, n);
			return Math.sign(i) * Math.min(b / Math.max(1, n), (Math.abs(i) - .75 * Math.abs(a)) / r.threshold);
		}
		let u = c(a.x, l.x, t), g = c(a.y, l.y, n);
		o(d, i ? e.scale ?? r.scale : 1, s), o(f, u * t, s), o(p, g * n, s), o(m, Math.abs(u) - Math.abs(g), s), o(v, Number(i), {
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
			let e = c(y), t = a;
			return () => {
				e(), a = t;
			};
		},
		size(e, a) {
			(t !== e || n !== a) && (u += 1, t = e, n = a, r = ds(e, a), i && !s && S(!0));
		},
		press(e, r = !1) {
			if (s = r, u += 1, l = e ?? {
				x: t / 2,
				y: n / 2
			}, a = !1, i = !0, s) {
				for (let e of y) k(e, +(e === d));
				k(v, -1);
			} else S(!0);
		},
		move(e) {
			i && (s ? k(v, e.x >= 0 && e.x < t && e.y >= 0 && e.y < n ? -1 : 0) : x() || (u += 1, S(!0, e)));
		},
		release() {
			i && (u += 1, i = !1, s ? k(v, 0) : (a || x()) && S(!1));
		},
		advance(e) {
			if (s) return {
				body: {
					x: 0,
					y: 0,
					width: t,
					height: n
				},
				scale: 1,
				light: v.value,
				moving: !1
			};
			if (x()) for (let e of y) k(e, e === d ? 1 : e === v ? Number(i) : 0);
			else {
				for (let t of y) O(t, e);
				!a && e > 0 && (a = !0, !i && v.target && S(!1));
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
					Math.abs(t.value - t.target) * n < .01 && Math.abs(t.velocity) * n < .2 && k(t, t.target);
				}
			}
			let r = d.value, o = Math.max(.01, r + m.value), c = Math.max(.01, r - m.value), l = _({
				x: t / 2 + f.value * o,
				y: n / 2 + p.value * c,
				width: t * o,
				height: n * c
			}), u = Math.min(t, n);
			return {
				body: l,
				scale: r,
				radiusScale: u > 0 ? Math.min(l.width, l.height) / u : 1,
				light: v.value,
				moving: y.some((e) => e.active)
			};
		}
	};
}
var Z = (e, t) => [ls("body", e.body, s(f(t, e.radiusScale ?? e.scale), e.body), {
	light: e.light,
	stretchLabels: !0
})];
// src/motion/deform.ts
function Q(e, t, n) {
	let r = h(e, t, n), i = (n - t) / 3;
	return i > 0 ? r + i * Math.tanh(.55 * (e - r) / i) : r;
}
function nc() {
	let e = g(1), t = g(1), n = g(), r = [
		e,
		t,
		n
	], i = null, a = 0, s = 0, l = !1, u = 0;
	function d() {
		i = null, l = !1, a = s = u = 0, k(e, 1), k(t, 1), k(n, 0);
	}
	return {
		advance: function(c, f, p, m) {
			if (p <= 0 || m <= 0) return d();
			u += c;
			let g = f + n.value * e.value;
			if (i === null || u > .05 + 1e-9) l = !1, i = g, a = s = u = 0;
			else if (u >= .4 / 120) {
				let e = i + .3 * (g - i), t = l ? .3 : 1, n = a + t * ((e - i) / u - a), r = (Math.abs(n) - Math.abs(a)) / u;
				s += t * (r - s), a = n, i = e, l = !0, u = 0;
			}
			for (let e of r) O(e, c);
			let _ = h((Math.min(p, m) - 37) / 33, 0, 1), v = 10 + 90 * _, y = .9 - .15 * _, b = 1.1 + .05 * _, x = Math.abs(s) < .001 ? 0 : s / (2e3 + 500 * _), S = Math.min(b, 1 + v / p), C = Math.max(y, 1 - v / m), w = Q(1 + x * (S - 1), Math.max(y, 1 - v / p), S), T = Q(1 + x * (C - 1), C, Math.min(b, 1 + v / m)), E = (1 - w) * p / 2 * (a < -.001 ? -1 : 1), D = {
				response: .444 + .056 * _,
				dampingRatio: .56 + .34 * _
			};
			for (let [r, i] of [
				[e, w],
				[t, T],
				[n, E]
			]) (r.target !== i || r.active) && o(r, i, D);
		},
		reset: d,
		save() {
			let e = c(r), t = {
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
var rc = {
	response: .25,
	dampingRatio: 1,
	impulse: 0
}, ic = {
	response: .27,
	dampingRatio: .625,
	impulse: .032
}, ac = {
	response: .5,
	dampingRatio: .7,
	impulse: .016
}, oc = {
	response: .4,
	dampingRatio: 1,
	impulse: 0
}, sc = {
	slider: {
		duration: 150,
		ease: (e) => e * (2 - e)
	},
	switch: {
		duration: 200,
		ease: (e) => e * e * (3 - 2 * e)
	}
};
function cc(e, t, n) {
	let r = (t - e.target) * (2 * Math.PI / n.response) ** 2 * n.impulse;
	o(e, t, n, e.velocity + r);
}
function lc(e) {
	let t = g(), n = g(), r = 0, i = 0, a = null, o = null, s = (e) => {
		if (!o) return 0;
		let { duration: t, ease: n } = sc[o.curve];
		return o.from + (o.to - o.from) * n(h((e - o.start) / t, 0, 1));
	};
	function l(e, i, c) {
		o = {
			curve: e,
			from: o ? s(c) : h(n.value, 0, 1),
			to: i,
			start: c
		}, a = null, r = Math.max(r, c), k(n, i), k(t, i);
	}
	let u = () => !!o && r < o.start + sc[o.curve].duration;
	function d(e) {
		let i = Math.max(0, e - r) / 1e3;
		O(t, i), O(n, i), r = Math.max(r, e);
	}
	function f(i) {
		o ? r = Math.max(r, i) : (a !== null && i >= a && (d(a), a = null, cc(t, 0, e ? ac : rc), cc(n, 0, oc)), d(i));
	}
	return {
		press(r, c) {
			if (f(r), i = r, c) return l(c, 1, r);
			o &&= (k(n, s(r)), k(t, s(r)), null), a = null, i = r, t.target !== 1 && (cc(t, 1, e ? ic : rc), cc(n, 1, e ? ic : rc));
		},
		release(e, n = !1) {
			if (o) return l(o.curve, 0, e);
			t.target === 1 && (a = n ? e : Math.max(e, i + 220)), f(e);
		},
		reset(e) {
			a = null, o = null, k(t, Number(e)), k(n, Number(e));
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
			return o ? s(r) : h(n.value, 0, 1);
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
function uc(e, t, n = {}) {
	let r = e, i = () => n.reducedMotion?.() ?? !1, a = n.profile === "segmented", s = lc(!1), c = nc(), l = tc(n);
	l.size(r.bar.width, r.bar.height);
	let u = a ? 24 : 16, d = (e) => {
		let t = r.segments[h(e, 0, Math.max(0, r.segments.length - 1))];
		return t ? t.x + t.width / 2 : r.bar.x + r.bar.width / 2;
	}, f = () => d(0) > d(r.segments.length - 1), p = () => d(f() ? r.segments.length - 1 : 0), m = () => d(f() ? 0 : r.segments.length - 1), v = (e) => {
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
	}, y = g(d(t)), x = g(v(y.value).width), S = {
		index: null,
		alpha: g(),
		x: g(y.value)
	}, C = null, w = !1, T = !1;
	function E(e, t, n, a = !0) {
		let s = r.segments[e]?.width ?? x.value;
		!a || i() ? (k(y, t), k(x, s)) : ((y.target !== t || y.active) && o(y, t, n), x.target !== s && o(x, s, J.size));
	}
	function A(e) {
		if (!C || !(e > 0)) return;
		C.lag *= Math.exp(-e / J.catchUp), Math.abs(C.lag) < .25 && (C.lag = 0);
		let t = C.target + C.lag, n = h((t - y.value) / e, -J.maxSpeed, J.maxSpeed);
		y.velocity += (n - y.velocity) * Math.min(1, e / .03), y.value = y.target = t, y.active = C.lag !== 0 || Math.abs(y.velocity) > 1;
	}
	let j = () => {
		let e = S.index;
		return !a || e === null || C || s.progress > .001 || e === t || e < 0 || e >= r.segments.length || r.disabled?.[e] ? null : e;
	}, M = (e) => {
		let { alpha: t, x: n } = S, r = j();
		if (r !== null) {
			let e = d(r);
			i() || t.value <= .001 ? k(n, e) : n.target !== e && o(n, e, ss.slide);
		}
		let a = r === null ? 0 : 1;
		i() ? k(t, a) : t.target !== a && o(t, a, ss.fade), O(t, e), O(n, e);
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
			r = e, l.size(e.bar.width, e.bar.height), t = h(t, 0, Math.max(0, e.segments.length - 1)), C && !e.segments[C.index] && (C = null, l.release(), T = !1, s.reset(!1), c.reset()), C || E(t, d(t), J.settle, y.active || x.active);
		},
		hover(e) {
			S.index = e;
		},
		press(e, t, n = performance.now()) {
			!r.disabled?.[e] && r.segments[e] && (w = !1, T = !1, C = {
				index: e,
				origin: t.x,
				highlighted: e,
				dragged: !1,
				painted: !1,
				target: y.value,
				lag: 0
			}, k(S.alpha, 0), !a && !i() && l.press({
				x: t.x - r.bar.x,
				y: t.y - r.bar.y
			}), E(e, d(e), J.settle), i() || s.press(n));
		},
		move(e) {
			if (!C) return;
			let { bar: t } = r, n = e.x - C.origin, s = function(e) {
				return D(r.segments, e);
			}(e.x);
			if (s >= 0 && (C.highlighted = s), !a && !i() && l.move({
				x: e.x - t.x,
				y: e.y - t.y
			}), !C.dragged && (n === 0 || s === C.index && Math.abs(n) <= X.tapSlop && y.active)) return;
			let c = h(e.x, p(), m()), u = x.target / 2, d = a ? c + (p() === m() || i() ? 0 : b(e.x - c, 12)) : h(e.x, t.x + u, Math.max(t.x + u, t.x + t.width - u));
			C.dragged ? Math.abs(d - C.target) > u && (C.lag += C.target - d) : C.lag = y.value - d, C.dragged = !0, C.target = d;
			let f = r.segments[C.highlighted]?.width ?? x.value;
			i() ? (k(y, d), k(x, f)) : (y.active = !0, x.target !== f && o(x, f, J.size));
		},
		release(e, n = performance.now()) {
			if (!C) return t;
			let { highlighted: o, dragged: c, painted: u } = C;
			return C = null, a || l.release(), e && !r.disabled?.[o] && r.segments[o] && (a && t !== o && !s.raised && !i() && s.press(n), t = o), E(t, d(t), J.settle), w = !a && !c && s.raised && Math.abs(y.value - y.target) >= J.releaseDistance, T = c && !u && s.raised && !i(), !w && !T && s.release(n, c), t;
		},
		select(e, n = !0) {
			C || (t = e, E(e, d(e), J.settle, n), (!n || i()) && (w = !1, T = !1, s.reset(!1), c.reset()));
		},
		advance(e, n) {
			i() && (w = !1, T = !1, s.reset(!1), k(y, y.target), k(x, x.target)), C?.dragged && !i() ? A(e) : O(y, e), O(x, e), w && Math.abs(y.value - y.target) < J.releaseDistance && (w = !1, s.release(n)), s.advance(n), T && s.progress > 0 && (T = !1, s.release(n, !0)), C && (C.painted = !0), M(e);
			let o = r.bar, d = a ? null : l.advance(e), f = d ? {
				...d.body,
				x: o.x + d.body.x,
				y: o.y + d.body.y
			} : o, p = o.width ? f.width / o.width : 1, m = o.height ? f.height / o.height : 1, g = v(y.value), b = +!!s.raised;
			s.raised || s.moving ? c.advance(e, f.x + (y.value - o.x) * p, x.target + u * b, g.height + 16 * b) : c.reset();
			let E = _({
				x: f.x + (y.value - o.x + (C?.dragged ? 0 : c.offset)) * p,
				y: f.y + (g.y - o.y) * m,
				width: (x.value + u * s.expansion) * c.sx * p,
				height: (g.height + 16 * s.expansion) * c.sy * m
			}), D = {
				...v(S.x.value),
				x: S.x.value
			}, j = s.progress, N = h(S.alpha.value, 0, 1);
			return {
				bar: f,
				barLight: d?.light ?? 0,
				pill: E,
				lens: E,
				pillAlpha: 1 - j < 1 / 512 ? 0 : 1 - j,
				lensAlpha: j < 1 / 512 ? 0 : Math.min(1, 4 * j),
				lift: j,
				expansion: s.expansion,
				magnify: 1 + (a ? .19 : .16) * s.expansion,
				hoverPill: N > .001 ? _(D) : null,
				hoverAlpha: N,
				selected: t,
				moving: !!d?.moving || y.active || x.active || s.moving || c.moving || w || S.alpha.active || S.x.active
			};
		}
	};
}
function dc(e, t) {
	let n = t.bar === "capsule" ? u("capsule", e.bar) : s(f(u(t.bar, t.restBar), Math.min(e.bar.width, e.bar.height) / Math.max(1, Math.min(t.restBar.width, t.restBar.height))), e.bar), r = [ls("body", e.bar, n, {
		light: t.tabBar ? 0 : e.barLight,
		selectionColor: t.selectionColor
	})];
	return e.hoverPill && e.hoverAlpha > .001 && r.push(ls("pill", e.hoverPill, el(e.bar, e.hoverPill, n, t.segment), { alpha: e.hoverAlpha * ss.ink })), e.pillAlpha > .001 && r.push(ls("pill", e.pill, el(e.bar, e.pill, n, t.segment), { alpha: e.pillAlpha })), e.lensAlpha > .001 && r.push(ls("lens", e.lens, u("capsule", e.lens), {
		alpha: e.lensAlpha,
		lift: e.lift,
		expansion: e.expansion,
		magnify: e.magnify,
		selectionLens: t.tabBar ? "tab" : "segment"
	})), r;
}
function el(e, t, n, r) {
	if (r !== null) return u(r, t);
	let i = Math.max(0, Math.min(t.y - e.y, e.y + e.height - t.y - t.height)), a = Math.min(t.width, t.height) / 2;
	return [
		Math.min(a, Math.max(0, n[0] - i)),
		Math.min(a, Math.max(0, n[1] - i)),
		Math.min(a, Math.max(0, n[2] - i)),
		Math.min(a, Math.max(0, n[3] - i))
	];
}
function tl(e, t) {
	let n = Math.max(0, ...e.segments.map((e) => e.height)), r = e.bar, i = t === "tabBar", a = n + 16, o = Math.max(0, ...e.segments.map((e) => e.width)) + (i ? 16 : 24), s = Math.max((a * 1.4 - r.height) / 2, o * .26 + 12);
	return {
		lensHeight: Math.ceil(a),
		overhang: Math.ceil(s + (i ? 66 : 12))
	};
}
// src/motion/highlight.ts
function nl(e = {}) {
	let t = g(), n = g(), r = g(), i = g(), a = g(0), s = [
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
		s.forEach((e, r) => {
			let i = n[r] ?? 0;
			t ? o(e, i, cs.slide) : k(e, i);
		});
	};
	return {
		target(s, d) {
			if (!s) {
				l && o(a, 0, cs.fade), l = !1, c = void 0;
				return;
			}
			let f = e.reducedMotion?.() ?? !1;
			if (a.value < .01 && !l) u(s, !1);
			else if (d !== void 0 && d === c) {
				let e = s.x - t.target, a = s.y - n.target;
				(e !== 0 || a !== 0 || s.width !== r.target || s.height !== i.target) && (t.value += e, n.value += a, t.target = s.x, n.target = s.y, t.active || k(t, s.x), n.active || k(n, s.y), o(r, s.width, cs.slide), o(i, s.height, cs.slide), f && u(s, !1));
			} else u(s, !f);
			c = d, l || o(a, 1, cs.fade), l = !0;
		},
		advance(e) {
			let o = !1;
			for (let t of s) o = O(t, e) || o;
			o = O(a, e) || o;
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
				moving: o
			};
		}
	};
}
var rl = (e, t, n = null, r = null) => {
	if (e.alpha <= .001) return [];
	let i = u(t, e.rect), a = r ? ne(e.rect, r.size, r.radii, i) : i;
	return [ls("pill", e.rect, a, {
		alpha: e.alpha,
		tint: n
	})];
}, il = {
	width: 37,
	height: 24
};
function al(e = {}) {
	let t = lc(!0), n = nc(), r = !1;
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
		advance(i, a, o, s = il) {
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
function ol(e, t, n = !1, r = "switch") {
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
function sl(e, t, n = !1, r = "switch") {
	if (t.progress <= .001) return [];
	let i = ol(e, t, n, r);
	return [ls(r === "slider" ? "slider" : "thumb", i, u("capsule", i), {
		alpha: Math.min(1, t.clarity ?? t.progress),
		lift: t.clarity ?? t.progress,
		expansion: r === "switch" ? t.expansion : void 0
	})];
}
// src/motion/switch.ts
function cl(e, t = {}) {
	let n = {
		width: 0,
		travel: 0,
		rtl: !1
	}, r = e, i = g(+!!e), a = al(t), s = g(Number(e)), l = null, u = () => t.reducedMotion?.() ?? !1, d = 0;
	function f(e, t = !1) {
		if (i.target !== e && (d += 1), u()) k(i, e);
		else if (i.target !== e) {
			let n = t ? e ? X.pointerOn : X.pointerOff : X.travel;
			o(i, e, n);
		}
	}
	function p(e, t = !1) {
		s.target !== Number(e) && o(s, Number(e), t ? X.pointerWell : e ? X.wellOn : X.wellOff, 0);
	}
	return {
		get pressed() {
			return a.pressed;
		},
		get revision() {
			return d;
		},
		save() {
			let e = [c([i, s]), a.save()];
			return () => {
				for (let t of e) t();
			};
		},
		layout(e) {
			d += 1, n = e;
		},
		setChecked(e, t = !0) {
			r = e, l || (t ? (f(Number(e)), p(e)) : (d += 1, k(i, Number(e)), k(s, Number(e))));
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
			let t = n.rtl ? -1 : 1, r = (e - l.x) * t, i = n.width / 2, a = l.start ? -t : t, o = (l.x - i) * a >= 0, s = n.thumbSize ? n.width - n.thumbSize.width : n.travel, c = o && !l.moved && (e - l.x) * a < s ? l.start : (e - i) * t >= 0;
			if (c !== l.landing && (l.moved = !0, l.landing = c, p(c, !l.touch)), !l.touch) {
				f(Number(c), !0);
				return;
			}
			let d = Number(l.start) * n.travel + r, m = h(d, 0, n.travel);
			f((m + (u() ? 0 : b(d - m, X.pullLimit))) / n.travel);
		},
		release(e, t, n = !0) {
			if (!l) return null;
			let i = !l.moved && (l.touch || n), o = e ? i ? !r : l.landing : r;
			d += 1;
			let s = !l.touch;
			return l = null, a.release(t), f(Number(o), s), p(o, s), e ? o : null;
		},
		advance(e, t) {
			u() && (k(i, i.target), k(s, s.target)), O(i, e), O(s, e), Math.abs(s.value - s.target) < .001 && Math.abs(s.velocity) < .01 && k(s, s.target);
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
function ll(e = {}) {
	let t = al({
		...e,
		kind: "slider"
	}), n = g(), r = 1, i = !1, a = Y.follow, s = !1, l = 1e400, u = !1, d = !1, f = null, p = 0, m = !1, _ = !1;
	return {
		get pressed() {
			return t.pressed || m;
		},
		get revision() {
			return p;
		},
		save() {
			let e = [c([n]), t.save()], r = {
				initialized: s,
				upperLimit: l,
				returning: u,
				seeking: d,
				seekTarget: f,
				glide: _
			};
			return () => {
				for (let t of e) t();
				({initialized: s, upperLimit: l, returning: u, seeking: d, seekTarget: f, glide: _} = r);
			};
		},
		press(e, n = !1, o = !1, s, c = !1, l = !1) {
			if (t.pressed || m) return;
			p += 1;
			let g = s !== void 0 && Number.isFinite(s) ? h(s, 0, 2) : +!o;
			i = g === 0, a = {
				...Y.follow,
				response: Math.max(.001, Y.follow.response * g)
			}, r = n ? -1 : 1, u = !1, d = c, f = null, (m = _ = l && c) || t.press(e, l);
		},
		project(t, a, o) {
			let c = Y.projection * t * r;
			return !s || i || e.reducedMotion?.() || a <= 0 || o <= 0 || Math.abs(c) < Y.minimumProjection ? null : h(n.value / a + c / o, 0, 1);
		},
		release(e) {
			p += 1, u = !0, m = !1, t.release(e);
		},
		advance(c, p, g, v = 0, y, x = 1e400) {
			let S = e.reducedMotion?.() ?? !1, C = !i && Number.isFinite(x) && x > 0 && y ? (x + y.width) / x : 1, w = g + ((t.pressed || m) && !S ? v / C : 0), T = t.pressed || m;
			if (_ && !T && !n.active && w === n.target && (_ = !1), d && (f ??= w, w !== f && (d = !1)), !s || S || i && !_ || !T && !n.active && !u && !d) k(n, w);
			else if (w !== n.target) {
				let e = _ ? Y.mouseSeek : d ? Y.seek : a;
				o(n, w, e);
			}
			s = !0, T || (u = !1, d = !1), O(n, c), Number.isFinite(x) ? l = x : v > 0 ? l = g : g > l && (l = 1e400);
			let E = h(n.value, 0, l), D = b((n.value - E) * C, Y.pullLimit), A = t.advance(c, p, (E + D * (Y.drift + Y.stretch / 2)) * r, y);
			return {
				...A,
				position: E,
				pull: D,
				lensOffset: A.lensOffset ?? 0,
				moving: n.active || A.moving
			};
		}
	};
}
export { tr as S, Y as _, sl as a, ts as b, uc as c, tc as d, ec as f, os as g, ls as h, ol as i, tl as l, us as m, cl as n, nl as o, Z as p, al as r, rl as s, ll as t, dc as u, X as v, ri as x, ns as y };
