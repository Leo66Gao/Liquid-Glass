import "./range-CQx4vfsp.js";
// src/core/color.ts
var e = [
	0,
	0,
	0,
	0
], t = /* @__PURE__ */ new Map(), n = 4096, r = /^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i, i = /^#([\da-f]{3,8})$/i, a = /^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i, o = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e, s = (e) => e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e) / 255, c = (e) => e === void 0 ? 1 : e.endsWith("%") ? Number.parseFloat(e) / 100 : Number.parseFloat(e);
function l(e) {
	if (e.length !== 3 && e.length !== 4 && e.length !== 6 && e.length !== 8) return null;
	let t = e.length <= 4 ? [...e].map((e) => e + e).join("") : e, n = (e) => Number.parseInt(t.slice(e * 2, e * 2 + 2), 16) / 255;
	return [
		n(0),
		n(1),
		n(2),
		t.length === 8 ? n(3) : 1
	];
}
function u(e) {
	return e.every(Number.isFinite) ? [
		o(e[0]),
		o(e[1]),
		o(e[2]),
		o(e[3])
	] : null;
}
function d(t) {
	if (t === "transparent" || t === "rgba(0, 0, 0, 0)") return e;
	let n = r.exec(t);
	if (n) return u([
		s(n[1] ?? ""),
		s(n[2] ?? ""),
		s(n[3] ?? ""),
		c(n[4])
	]);
	let o = i.exec(t);
	if (o) return l(o[1] ?? "");
	let d = a.exec(t);
	if (d) return u([
		c(d[1]),
		c(d[2]),
		c(d[3]),
		c(d[4])
	]);
}
var f;
function p() {
	if (f !== void 0) return f;
	if (typeof OffscreenCanvas < "u") f = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: !0 });
	else if (typeof document < "u") {
		let e = document.createElement("canvas");
		e.width = 1, e.height = 1, f = e.getContext("2d", { willReadFrequently: !0 });
	} else f = null;
	return f;
}
function m(t) {
	let n = p();
	if (!n) return null;
	n.fillStyle = "#000", n.fillStyle = t;
	let r = n.fillStyle;
	if (n.fillStyle = "#fff", n.fillStyle = t, n.fillStyle !== r) return null;
	let i = typeof r == "string" ? d(r) : void 0;
	if (i !== void 0) return i;
	n.clearRect(0, 0, 1, 1), n.fillRect(0, 0, 1, 1);
	let [a = 0, o = 0, s = 0, c = 0] = n.getImageData(0, 0, 1, 1).data;
	return c === 0 ? e : [
		a / 255,
		o / 255,
		s / 255,
		c / 255
	];
}
function h(e) {
	let r = e.trim(), i = t.get(r);
	if (i !== void 0) return i;
	let a = d(r), o = a === void 0 ? m(r) : a;
	return t.size >= n && t.clear(), t.set(r, o), o;
}
function g(e) {
	let t = (e) => Math.round(o(e) * 255);
	return `rgba(${t(e[0])}, ${t(e[1])}, ${t(e[2])}, ${o(e[3])})`;
}
function _(e, t, n) {
	if (!e.includes("var(")) return e;
	let r = n ?? getComputedStyle(t), i = "", a = 0;
	for (; a < e.length;) {
		let n = e.indexOf("var(", a);
		if (n < 0) {
			i += e.slice(a);
			break;
		}
		i += e.slice(a, n);
		let o = 0, s = n + 3;
		for (; s < e.length; s += 1) if (e[s] === "(") o += 1;
		else if (e[s] === ")" && --o === 0) break;
		let c = e.slice(n + 4, s), l = c.indexOf(","), u = (l < 0 ? c : c.slice(0, l)).trim(), d = r.getPropertyValue(u).trim();
		i += d || (l < 0 ? "" : _(c.slice(l + 1).trim(), t, r)), a = s + 1;
	}
	return i;
}
function v(e, t, n) {
	return h(_(e, t, n));
}
var y = (e) => !("animationName" in e || "transitionProperty" in e) && e.id !== "lg-glide" && e.id !== "lg-panel";
function b(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = [], a = /* @__PURE__ */ new WeakMap(), o = new AbortController(), s = {
		capture: !0,
		passive: !0,
		signal: o.signal
	}, c = -1e400, l = -1e400, u = !1, d = 0, f = (e) => !e.closest("[data-lg-ignore]") && (e.hasAttribute("data-lg-surface") || e.querySelector("[data-lg-surface]") !== null), p = (e, r) => {
		if (!(e instanceof Element) || !f(e)) return;
		let i = n.get(e);
		i || (i = /* @__PURE__ */ new Set(), n.set(e, i)), i.add(r), t();
	}, m = (e, r) => {
		if (!(e instanceof Element)) return;
		let i = n.get(e);
		i && (i.delete(r), i.size === 0 && n.delete(e), t());
	}, h = (e) => {
		r.delete(e) && t();
	}, g = () => {
		if (n.size > 0) for (let e of n.keys()) e.isConnected || n.delete(e);
		if (r.size > 0) for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			e.playState === "running" && t?.isConnected || r.delete(e);
		}
		return n.size > 0 || r.size > 0;
	}, _ = () => {
		if (c = performance.now(), u = !1, i = [], typeof e.getAnimations != "function") return r.clear(), !1;
		let t = !1;
		for (let n of e.getAnimations()) {
			if (n.playState !== "running" || n.id === "lg-panel" || (y(n) && i.push(n), r.has(n))) continue;
			let e = a.get(n);
			if (e === void 0) {
				let t = n.effect instanceof KeyframeEffect ? n.effect.target : null;
				if (e = t !== null && f(t), a.set(n, e), e) {
					let e = () => h(n);
					n.addEventListener("finish", e, { signal: o.signal }), n.addEventListener("cancel", e, { signal: o.signal }), n.addEventListener("remove", e, { signal: o.signal });
				}
			}
			e && (r.add(n), t = !0);
		}
		for (let e of r) {
			let t = e.effect instanceof KeyframeEffect ? e.effect.target : null;
			e.playState === "running" && t?.isConnected || r.delete(e);
		}
		return t;
	}, v = (e) => {
		let t = e && !u ? 250 : 16;
		return (u || performance.now() - c >= t) && _(), g();
	};
	e.addEventListener("transitionrun", (e) => p(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitionend", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("transitioncancel", (e) => m(e.target, `t:${e.propertyName}`), s), e.addEventListener("animationstart", (e) => p(e.target, `a:${e.animationName}`), s), e.addEventListener("animationend", (e) => m(e.target, `a:${e.animationName}`), s), e.addEventListener("animationcancel", (e) => m(e.target, `a:${e.animationName}`), s);
	let b = () => {
		u = !0, l = performance.now(), d ||= requestAnimationFrame(() => {
			d = 0, (u || c <= l) && _() && t();
		});
	};
	for (let t of [
		"pointerdown",
		"pointerup",
		"click",
		"keydown"
	]) e.addEventListener(t, b, s);
	return {
		get active() {
			return v(!1);
		},
		peek() {
			return g();
		},
		check: v,
		hint() {
			u = !0;
		},
		scriptedAnimations() {
			if (u || performance.now() - c >= 16) _();
			else if (i.length > 0) {
				let e = 0;
				for (let t = 0; t < i.length; t += 1) {
					let n = i[t];
					n.playState === "running" && (e !== t && (i[e] = n), e += 1);
				}
				i.length = e;
			}
			return i;
		},
		destroy() {
			o.abort(), cancelAnimationFrame(d), d = 0, n.clear(), r.clear(), i = [];
		}
	};
}
// src/scene/stacking.ts
var x = /* @__PURE__ */ new WeakMap();
function S(e, t) {
	let n = t(e), r = e.parentElement ? t(e.parentElement) : null, i = n.zIndex !== "auto" && w(n, r) && parseInt(n.zIndex, 10) || 0;
	return {
		context: T(e, n, r),
		z: i
	};
}
function C(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of t) if (e.contains(r)) for (let t = r; t && !n.has(t); t = t.parentElement) {
		n.add(t);
		let r = x.get(t), i = S(t, getComputedStyle);
		if (!r || r.context !== i.context || r.z !== i.z) return !0;
		if (t === e) break;
	}
	return !1;
}
var w = (e, t) => e.position !== "static" || t !== null && /^(inline-)?(flex|grid)$/.test(t.display);
function T(e, t, n) {
	return !!(e === e.ownerDocument.documentElement || t.position === "fixed" || t.position === "sticky" || t.zIndex !== "auto" && w(t, n) || parseFloat(t.opacity) < 1 || t.transform !== "none" || t.translate !== "none" || t.rotate !== "none" || t.scale !== "none" || t.filter !== "none" || (t.backdropFilter ?? "none") !== "none" || t.clipPath !== "none" || (t.maskImage ?? "none") !== "none" || t.mixBlendMode !== "normal" || t.isolation === "isolate" || /\b(transform|opacity|filter|translate|rotate|scale)\b/.test(t.willChange) || /\b(layout|paint|strict|content)\b/.test(t.contain) || t.containerType === "size" || t.containerType === "inline-size");
}
function E(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e);
		return t || (t = getComputedStyle(e), n.set(e, t)), t;
	}, i = (e) => {
		let n = t.get(e);
		return n || (n = S(e, r), t.set(e, n), x.set(e, n)), n;
	}, a = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = [t];
		i(t);
		for (let n = t.parentElement; n; n = n.parentElement) i(n).context && e.push(n);
		a.set(t, e);
	}
	let o = (e, t) => {
		if (e === t) return 0;
		if (e.contains(t)) return -1;
		if (t.contains(e)) return 1;
		let n = a.get(e) ?? [e], r = a.get(t) ?? [t], o = n.length - 1, s = r.length - 1;
		for (; o > 0 && s > 0 && n[o] === r[s];) --o, --s;
		let c = n[o] ?? e, l = r[s] ?? t, u = i(c).z, d = i(l).z;
		return u === d ? c.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1 : u - d;
	}, s = [...e].sort(o);
	return new Map(s.map((e, t) => [e, t + 1]));
}
var D = [
	"transform",
	"translate",
	"rotate",
	"scale"
], O = (e) => D.includes(e);
function k(e, t) {
	let n = 0, r = 0;
	for (let i = t; i < e.length; i += 1) {
		let t = e.charCodeAt(i);
		if (t === 92) i += 1;
		else if (r) t === r && (r = 0);
		else if (t === 34 || t === 39) r = t;
		else if (t === 40) n += 1;
		else if (t === 41) n = Math.max(0, n - 1);
		else if (t === 59 && n === 0) return i;
	}
	return e.length;
}
function A(e) {
	let t = {
		rest: [],
		transforms: {}
	};
	for (let n = 0;;) {
		let r = k(e, n), i = e.slice(n, r), a = i.indexOf(":"), o = (a < 0 ? "" : i.slice(0, a)).trim().toLowerCase();
		if (O(o) ? t.transforms[o] = i.slice(a + 1).trim() : i.trim() && t.rest.push(i.trim()), r >= e.length) return t;
		n = r + 1;
	}
}
var j = (e) => e >= 9 && e <= 13 || e === 32 || e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
function M(e, t, n, r) {
	if (n - t !== r.length) return !1;
	for (let n = 0; n < r.length; n += 1) {
		let i = e.charCodeAt(t + n);
		if ((i >= 65 && i <= 90 ? i + 32 : i) !== r.charCodeAt(n)) return !1;
	}
	return !0;
}
function N(e, t, n) {
	let r = e.indexOf("/*", t);
	if (r >= 0 && r + 2 <= n) return !0;
	for (let r = e.indexOf("(", t + 3); r >= 0 && r < n;) {
		if (M(e, r - 3, r, "var")) return !0;
		r = e.indexOf("(", r + 1);
	}
	return !1;
}
var P = [
	"none",
	"initial",
	"inherit",
	"unset",
	"revert",
	"revert-layer"
];
function F(e, t, n) {
	for (; t < n && j(e.charCodeAt(t));) t += 1;
	for (; n > t && j(e.charCodeAt(n - 1));) --n;
	if (n - t >= 9 && M(e, n - 9, n, "important")) {
		let r = n - 9;
		for (; r > t && j(e.charCodeAt(r - 1));) --r;
		if (r > t && e.charCodeAt(r - 1) === 33) for (n = r - 1; n > t && j(e.charCodeAt(n - 1));) --n;
	}
	if (t === n) return !1;
	for (let r of P) if (M(e, t, n, r)) return !1;
	return !N(e, t, n);
}
function I(e, t, n) {
	let r = e.indexOf(":", t);
	if (r < 0 || r >= n) return -1;
	for (; t < r && j(e.charCodeAt(t));) t += 1;
	for (; r > t && j(e.charCodeAt(r - 1));) --r;
	for (let n = 0; n < D.length; n += 1) if (M(e, t, r, D[n])) return n;
	return -1;
}
function L(e, t, n, r, i, a) {
	for (; t < n && j(e.charCodeAt(t));) t += 1;
	for (; n > t && j(e.charCodeAt(n - 1));) --n;
	for (; i < a && j(r.charCodeAt(i));) i += 1;
	for (; a > i && j(r.charCodeAt(a - 1));) --a;
	if (n - t !== a - i) return !1;
	for (let a = 0; t + a < n; a += 1) if (e.charCodeAt(t + a) !== r.charCodeAt(i + a)) return !1;
	return !0;
}
function R(e, t) {
	let n = Math.min(e.length, t.length), r = 0;
	for (; r < n && e.charCodeAt(r) === t.charCodeAt(r);) r += 1;
	let i = 0;
	for (; i < n - r && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i);) i += 1;
	let a = -1, o = -1, s = 0, c = 0, l = -1;
	for (let t = 0;;) {
		let n = k(e, t), i = I(e, t, n);
		if (i >= 0 && (s & 1 << i && (c |= 1 << i), s |= 1 << i), a < 0 && n >= r && (a = t, o = n, l = i), n >= e.length) break;
		t = n + 1;
	}
	let u = e.length - i;
	if (o < u) return;
	let d = k(t, a);
	if (d - (t.length - i) !== o - u) return;
	let f = I(t, a, d);
	if (l < 0 && f < 0) return L(e, a, o, t, a, d);
	if (l !== f || c & 1 << l) return;
	let p = e.indexOf(":", a) + 1, m = t.indexOf(":", a) + 1;
	return L(e, p, o, t, m, d) || F(e, p, o) && F(t, m, d);
}
function z(e, t) {
	if (e === t) return !0;
	if (e !== null && t !== null) {
		let n = R(e, t);
		if (n !== void 0) return n;
	}
	let n = A(e ?? ""), r = A(t ?? "");
	if (n.rest.length !== r.rest.length) return !1;
	for (let e = 0; e < n.rest.length; e += 1) if (n.rest[e] !== r.rest[e]) return !1;
	for (let e of D) {
		let t = n.transforms[e], i = r.transforms[e];
		if (t !== i && !(t !== void 0 && i !== void 0 && F(t, 0, t.length) && F(i, 0, i.length))) return !1;
	}
	return !0;
}
function B(e, t = !0) {
	let n = e.rect, r = Math.max(e.magnify, .05), i = r < 1 ? (1 / r - 1) * Math.max(n.width, n.height) * .5 : 0, a = Math.min(n.width, n.height), o = e.expansion ?? e.lift, s = 0;
	return e.role === "body" && (s = Math.max(t ? 40 : 0, .25 * a)), e.role === "thumb" && (s = Math.abs(50 - 41 * o) * e.lift), e.role === "lens" && (s = e.selectionLens ? (9 * Math.abs(o) + a / 19) * e.lift : .101 * a * e.lift), 4 + i + s;
}
export { b as a, g as c, z as i, h as l, E as n, y as o, C as r, e as s, B as t, v as u };
