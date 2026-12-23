"use client";
import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p, useSyncExternalStore as m } from "react";
import { A as h, C as g, D as _, E as v, I as y, N as b, S as x, T as S, a as C, i as w, j as T, k as E, l as D, m as O, n as k, p as A, r as j, t as M } from "./range-DhYpA9M4.js";
import { Fragment as N, jsx as P, jsxs as F } from "react/jsx-runtime";
import { createPortal as I } from "react-dom";
// src/react/haptics.ts
var L = n(void 0), R = () => o(L);
function z(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var B = n(null), V = n(null), H = n(null), U = n(null), W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), K = typeof window < "u" ? u : s;
function ee(e, t) {
	(function(e, t) {
		try {
			e.setPointerCapture?.(t);
		} catch {}
	})(e, t);
	let n = e.ownerDocument.defaultView;
	if (!n) return;
	let r = new AbortController(), i = {
		capture: !0,
		signal: r.signal
	}, a = (e) => {
		e.pointerId === t && r.abort();
	}, o = () => {
		r.abort(), e.dispatchEvent(new PointerEvent("pointercancel", {
			pointerId: t,
			bubbles: !0
		})), e.hasPointerCapture?.(t) && e.releasePointerCapture(t);
	};
	n.addEventListener("pointerup", a, i), n.addEventListener("pointercancel", a, i), n.addEventListener("lostpointercapture", a, i), n.addEventListener("dragstart", (e) => e.preventDefault(), i), n.addEventListener("blur", o, { signal: r.signal }), n.addEventListener("keydown", (e) => {
		e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), o());
	}, i);
}
var q = 500;
function te() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < q;
			return e.current = -1e400, t;
		}
	}), []);
}
var J, ne = () => typeof matchMedia == "function" && (J === void 0 && (J = matchMedia("(prefers-reduced-motion: reduce)") ?? null), J?.matches ?? !1), Y = () => o(B) !== null, re = () => o(B)?.scene ?? null, ie = () => o(B)?.engine ?? null, X = () => o(H);
function ae() {
	let e = re(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function oe(e) {
	let t = o(B), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(U), [s, c] = p(null), [l, u] = p(null);
	e.labelsInGlass && s?.closest("[data-lg-ignore]") && (e = {
		...e,
		labelsInGlass: !1
	});
	let d = f(e);
	K(() => {
		d.current = e;
	});
	let m = f(null);
	K(() => {
		if (!s || !i && !n) return;
		let e = i ? i.join(s, d.current) : n.addSurface(s, d.current);
		return m.current = i ? null : {
			handle: e,
			options: d.current
		}, u(e), () => {
			e.remove(), u(null);
		};
	}, [
		n,
		s,
		i
	]);
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: w, solid: T, dim: E, shadowLift: D, appearance: O, adaptive: k, specular: A, steady: j } = e;
	return K(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), s.setAttribute("data-lg-appearance", O ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		O,
		x
	]), K(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && ce(e.options, d.current) || l.update(d.current);
	}, [
		l,
		Z(h),
		g,
		_,
		v,
		y,
		b,
		x,
		S,
		C,
		w,
		T,
		E,
		D,
		O,
		k,
		A,
		j
	]), {
		ref: a((e) => c(e), []),
		element: s,
		surface: l
	};
}
var Z = (e) => Array.isArray(e) ? e.join(",") : e, se = [
	"smoothing",
	"material",
	"tint",
	"labelsInGlass",
	"bleed",
	"body",
	"overhang",
	"lensHeight",
	"floating",
	"solid",
	"dim",
	"shadowLift",
	"appearance",
	"adaptive",
	"specular",
	"steady"
];
function ce(e, t) {
	if (Z(e.radius) !== Z(t.radius)) return !1;
	for (let n of se) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function le(e) {
	let t = o(H), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function ue(...e) {
	return a(de(...e), e);
}
function de(...e) {
	return (t) => {
		let n = [];
		for (let r of e) if (typeof r == "function") {
			let e = r(t);
			n.push(typeof e == "function" ? e : () => r(null));
		} else r && (r.current = t, n.push(() => {
			r.current = null;
		}));
		return () => {
			for (let e of n) e();
		};
	};
}
function fe(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return K(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function pe(e, t, n, r, i) {
	let a = [], o = !1, s = null, c = null, l = null;
	return {
		frame(u, d) {
			let f = n();
			if (o) {
				if (f === s && e.size === c && e.radii === l && !i?.(u)) return !1;
				o = !1;
			}
			let p = f(u, d, e);
			return r(p.shapes, a) || (a = p.shapes, e.setShapes(p.shapes, t)), i && !p.moving && (o = !0, s = f, c = e.size, l = e.radii), p.moving;
		},
		wake() {
			o = !1;
		}
	};
}
function me(e, t, n, r, i) {
	let s = o(B), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	K(() => {
		p.current = n;
	});
	let m = f(null);
	return K(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? W.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || et(e, n);
		} : r === "still" ? () => !1 : null, o = pe(e, t, () => p.current, l.sameShapes, a);
		m.current = o;
		let s = c.animate(o.frame, { movesLayout: u });
		return () => {
			s(), m.current = null, e.setShapes([], t);
		};
	}, [
		c,
		l,
		e,
		t,
		r,
		u,
		d
	]), a(() => {
		m.current?.wake(), c?.requestFrame();
	}, [c]);
}
var he = null, ge = NaN, _e = !1;
function et(e, t) {
	return (e !== ge || t !== he) && (ge = e, he = t, _e = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), _e;
}
var tt = /* @__PURE__ */ new Map(), nt = () => {
	for (let [e, t] of tt) e.style.inset !== t && (e.style.inset = t);
	tt.clear();
};
function rt(e, t, n, r = 0) {
	if (!e) return;
	let i = n[0]?.rect, a = i ? `${i.y + r}px ${t.width - i.x - i.width + r}px ${t.height - i.y - i.height + r}px ${i.x + r}px` : "0px";
	tt.size === 0 && queueMicrotask(nt), tt.set(e, a);
}
var it = /* @__PURE__ */ new WeakMap();
function at(e, t, n, r) {
	if (e && t && (it.get(t) ?? !1) !== r) {
		it.set(t, r);
		for (let e of n) e?.toggleAttribute("data-lg-ignore", !r);
		r && e.invalidate(t);
	}
}
function ot(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function st(e, t) {
	let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
	return {
		x: (e.clientX - n.left) * r,
		y: (e.clientY - n.top) * i
	};
}
function Q(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function ct(e, t, n, r = !0) {
	let i = f(n);
	K(() => {
		i.current = n;
	});
	let [a, o] = p(!1);
	return K(() => {
		if (!e || !t || !r) return;
		let n = e.createDragPad(t, {
			down: (e) => i.current.down(e),
			move: (e) => i.current.move(e),
			up: (e, t) => i.current.up(e, t)
		});
		if (n) return t.setAttribute("data-lg-padded", ""), o(!0), () => {
			n.destroy(), t.removeAttribute("data-lg-padded"), o(!1);
		};
	}, [
		e,
		t,
		r
	]), a;
}
function $(e, t, n, r) {
	e ? e.glide(t, n, r) : n && y(t, n);
}
var lt = () => globalThis.matchMedia?.("(hover:hover) and (pointer:fine)")?.matches ?? !1, ut = (e) => e ? e.platform === "mac" : lt();
function dt(e, t, n = !1) {
	if (e && !e.error) {
		let r = e.animate((e) => {
			let n = t(e);
			return n || r(), n;
		}, { movesLayout: n });
		return r;
	}
	let r = requestAnimationFrame(i);
	function i(e) {
		t(e) && (r = requestAnimationFrame(i));
	}
	return () => cancelAnimationFrame(r);
}
// src/react/scene.tsx
var ft = null, pt = null, mt = () => ft ??= Promise.all([
	import("./engine-BVWP-vly.js"),
	import("./client-Bj2jBkUh.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-_QRrT2iK.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), pt = e), (e) => {
	throw ft = null, e;
}), ht = () => {
	typeof window < "u" && (pt ? import("./client-Bj2jBkUh.js").then((e) => e.warmRenderWorker()) : mt()).catch(() => {});
};
function gt(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.platform, t.platform) && Object.is(e.specular, t.specular);
}
function _t({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", platform: m = "auto", specular: h = !1, children: g, ref: _, ...v }) {
	let [y, b] = p(null), [x, S] = p(null), C = ue(b, _), w = {
		material: n,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		toneFlips: u,
		platform: m,
		specular: h
	}, T = f(w);
	K(() => {
		T.current = w;
	});
	let E = f(null);
	l(() => A(), []), K(() => {
		y && !pt && y.setAttribute("data-lg-platform", m === "auto" ? lt() ? "mac" : "ios" : m);
	}, [y, m]), K(() => {
		if (!y) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? y.closest(t) : null, a = T.current;
			n = r.createGlassScene({
				root: e ?? i ?? y,
				...a
			}), E.current = {
				scene: n,
				options: a
			}, S({
				scene: n,
				engine: r
			});
		};
		return pt ? i(pt) : mt().then((e) => {
			r && i(e);
		}, (e) => {
			r && console.error("liquid-glass: the engine failed to load", e);
		}), () => {
			r = !1, n?.destroy(), S(null);
		};
	}, [
		y,
		e,
		t
	]);
	let D = x?.scene ?? null, [O, k] = p(null);
	K(() => {
		if (!D) return;
		let e = E.current;
		E.current = null;
		let t = {
			material: n,
			appearance: i,
			tintAmount: a,
			backdrop: o,
			telemetry: s,
			adaptive: c,
			toneFlips: u,
			platform: m,
			specular: h
		};
		e?.scene === D && gt(e.options, t) || (D.configure(t), k(D.platform));
	}, [
		D,
		n,
		i,
		a,
		o,
		s,
		c,
		u,
		m,
		h
	]);
	let j = D ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, M = d(() => ({
		scene: D,
		engine: x?.engine ?? null,
		fallback: j,
		root: y
	}), [
		D,
		x,
		j,
		y,
		O
	]);
	return /* @__PURE__ */ P("div", {
		...v,
		ref: C,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ P(B, {
			value: M,
			children: /* @__PURE__ */ P(L, {
				value: r,
				children: g
			})
		})
	});
}
// src/react/modal.ts
var en = /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new Set(), nn = n(!1);
function rn(e) {
	let t = o(B)?.scene ?? null;
	s(() => {
		if (!e || !t || t.platform !== "ios") return;
		let n = (e) => {
			let n = (en.get(t) ?? 0) + e;
			en.set(t, n), t.root.toggleAttribute("data-lg-behind", n > 0);
			for (let e of tn) e();
		};
		return n(1), () => n(-1);
	}, [e, t]);
}
var an = (e) => (tn.add(e), () => void tn.delete(e)), on = 1.2, sn = b.tickMs / 1e3;
function cn(e, t) {
	let n = e.save(), r = [];
	try {
		for (let e = 1; e * sn <= on; e += 1) {
			let n = t(sn, e * sn);
			if (r.push(n), !n.moving) break;
		}
	} finally {
		n();
	}
	return r;
}
var ln = (e, t) => cn({ save: () => _(e) }, (n) => {
	let r = !1;
	for (let t of e) r = T(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function un(e, t) {
	let n = null, r = () => n ??= t();
	return {
		key: e,
		frames: r,
		plan: (t) => ({
			key: e,
			frames: () => r().map(t)
		})
	};
}
// src/react/button.tsx
function dn(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function fn({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
var pn = "rgb(128 128 132 / .26)";
function mn({ specular: e, material: t, variant: n = "plain", tint: r, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: h, type: g = "button", children: _, onPointerDown: v, onPointerMove: y, onPointerUp: b, onPointerCancel: x, onLostPointerCapture: S, onKeyDown: C, onKeyUp: w, onBlur: T, ...E }) {
	let D = ie(), O = re(), k = o(U), A = function() {
		let e = o(B)?.scene ?? null, t = o(nn);
		return m(an, () => !!e && (en.get(e) ?? 0) > 0, () => !1) && !t;
	}(), j = n === "prominent" && t === "clear" && !ut(O), M = n === "prominent" && !j, N = r === void 0 && n === "prominent" ? j ? "var(--_lg-clear-main)" : "var(--lg-prominent-tint)" : r, { ref: I, surface: L, element: R } = oe({
		specular: e,
		radius: i,
		material: t,
		tint: A && N ? pn : N,
		labelsInGlass: s,
		bleed: c,
		appearance: l,
		adaptive: u,
		overhang: D ? 11 + D.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), z = ue(I, h), V = d(() => D?.createPressMachine({
		scale: p,
		reducedMotion: ne
	}), [D, p]), q = f(null), te = f(!1), J = f(null), Y = f(null), X = "data-lg-select-trigger" in E, ae = me(L, "press", (e, t, n) => {
		if (!V || !D) return {
			shapes: [],
			moving: !1
		};
		V.size(n.size.width, n.size.height);
		let r = V.advance(t), i = !r.moving && !V.pressed && r.light === 0 && !r.glow?.strength && r.scale === 1, a = i ? [] : D.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = dn(r.body, o, c), u = O?.controllers && r.moving ? un(V.revision, () => cn(V, (e) => V.advance(e))) : void 0;
		l ? W.set(n.element, r.body) : W.delete(n.element), u ? G.set(n.element, u) : G.delete(n.element);
		let d = u?.plan((e) => ({ transform: dn(e.body, o, c) })), f = s && !k;
		return J.current && $(O, J.current, { transform: f ? "" : l }, f ? void 0 : d), Y.current && (X || Y.current.style.borderRadius || Y.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (Y.current.style.borderRadius = l && a[0] ? fn(r.body, a[0].radii) : "", $(O, Y.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	K(() => () => {
		q.current = null, R?.removeAttribute("data-lg-press"), R && (W.delete(R), G.delete(R));
	}, [R, V]);
	let Z = (e, t = !1) => {
		!E.disabled && V && (R?.setAttribute("data-lg-press", "held"), V.press(e, t), ae());
	}, se = a(() => {
		q.current = null, V?.pressed && (R?.setAttribute("data-lg-press", "return"), V.release(), ae());
	}, [
		R,
		V,
		ae
	]);
	return K(() => {
		E.disabled && se();
	}, [E.disabled, se]), K(() => {
		if (!O?.controllers || !R || !V) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && q.current !== null && (V.move(st(t, R)), ae());
		};
		return R.addEventListener("touchmove", e, { passive: !0 }), () => R.removeEventListener("touchmove", e);
	}, [
		O,
		R,
		V,
		ae
	]), /* @__PURE__ */ P("button", {
		...E,
		type: g,
		ref: z,
		"data-lg-button": "",
		"data-lg-veiled": j || void 0,
		"data-lg-prominent": M && !A || void 0,
		"data-lg-colorless": A ? N ? "tint" : "" : void 0,
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || q.current !== null || (q.current = e.pointerId, te.current = !1, ee(e.currentTarget, e.pointerId), Z(st(e, e.currentTarget), e.pointerType === "mouse"));
		}, v),
		onPointerMove: Q((e) => {
			e.pointerId === q.current && R && V && (V.move(st(e, R)), ae());
		}, y),
		onPointerUp: Q((e) => {
			if (e.pointerId !== q.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			te.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), se();
		}, b),
		onClickCapture: (e) => {
			te.current && e.detail > 0 ? (te.current = !1, e.preventDefault(), e.stopPropagation()) : E.onClickCapture?.(e);
		},
		onPointerCancel: Q((e) => {
			e.pointerId === q.current && se();
		}, x),
		onLostPointerCapture: Q((e) => {
			e.pointerId === q.current && se();
		}, S),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || Z(void 0, gn());
		}, C),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && se();
		}, w),
		onBlur: Q(() => {
			V?.pressed && se();
		}, T),
		children: /* @__PURE__ */ F(H, {
			value: L,
			children: [/* @__PURE__ */ P("span", {
				ref: J,
				"data-lg-button-face": "",
				children: _
			}), /* @__PURE__ */ P("span", {
				ref: Y,
				"data-lg-button-ring": "",
				"data-lg-select-ring": X ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function hn({ onPointerDown: e, disabled: t, ...n }) {
	let r = _n(t);
	return /* @__PURE__ */ P("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
var gn = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? !1;
function _n(e = !1, t = "action", n = null) {
	let r = re(), i = ie(), a = f(null), o = f(null), s = f(null);
	return K(() => () => {
		s.current?.(), o.current?.(), a.current = null;
	}, [
		r,
		i,
		t,
		n
	]), K(() => {
		e && s.current?.();
	}, [e]), (c) => {
		if (c.defaultPrevented || c.button !== 0 || e || s.current || !r || !i || ne()) return;
		let l = c.pointerType === "mouse";
		if (l && t !== "surface") return;
		let { currentTarget: u, pointerId: d } = c;
		if (u.matches(":disabled,[aria-disabled=true]")) return;
		if (t === "surface" && !u.hasAttribute("data-lg-stepper") && c.target instanceof Element) {
			let e = c.target.closest("button,a,input,select,textarea,[role=button],[data-lg-segmented],[data-lg-slider]");
			if (e && e !== u && u.contains(e)) return;
		}
		let f = a.current ??= i.createPressMachine({
			scale: t === "surface" ? void 0 : t === "row" ? .98 : .945,
			pullLimit: t === "surface" ? i.press.pullLimit : i.press.actionLimit,
			reducedMotion: ne
		}), p = u.ownerDocument.defaultView;
		if (!p) return;
		o.current?.();
		let m = u.getBoundingClientRect(), h = u.offsetWidth, g = u.offsetHeight;
		if (!m.width || !m.height) return;
		let _ = (e) => {
			f.move({
				x: (e.clientX - m.left) * h / m.width,
				y: (e.clientY - m.top) * g / m.height
			}), r.requestFrame();
		}, v = (e) => {
			e.pointerId === d && _(e);
		}, y = (e) => {
			e.targetTouches.length === 1 && e.targetTouches[0] && _(e.targetTouches[0]);
		}, b = (e) => {
			e.pointerId === d && x();
		}, x = () => {
			p.removeEventListener("pointermove", v, !0), u.removeEventListener("touchmove", y), p.removeEventListener("pointerup", b, !0), p.removeEventListener("pointercancel", b, !0), p.removeEventListener("blur", x), s.current = null, f.release(), r.requestFrame();
		};
		s.current = x, p.addEventListener("pointermove", v, !0), r.controllers && c.pointerType === "touch" && u.addEventListener("touchmove", y, { passive: !0 }), p.addEventListener("pointerup", b, !0), p.addEventListener("pointercancel", b, !0), p.addEventListener("blur", x), f.size(h, g), f.press(st(c, u), l, !1);
		let S = r.controllers && !u.style.transform && !u.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), C = r.animate((e, t) => {
			let i = f.advance(t), a = dn(i.body, h, g);
			return S ? r.glide(u, { transform: a }, i.moving ? un(f.revision, () => cn(f, (e) => f.advance(e))).plan((e) => ({ transform: dn(e.body, h, g) })) : void 0) : a && u.style.getPropertyValue("--_lg-action-transform") !== a ? u.style.setProperty("--_lg-action-transform", a) : a || u.style.removeProperty("--_lg-action-transform"), n && i.glow && n.setShapes(i.glow.strength ? [D("body", {
				x: 0,
				y: 0,
				width: h,
				height: g
			}, n.radii, { glow: i.glow })] : [], "press"), !f.pressed && !i.moving && o.current?.(), i.moving;
		}, { movesLayout: t === "surface" || u.hasAttribute("data-lg-toolbar-item") });
		o.current = () => {
			C(), n?.setShapes([], "press"), S && (r.glide(u, null), u.style.transform = ""), u.style.removeProperty("--_lg-action-transform"), o.current = null;
		};
	};
}
// src/react/surface.tsx
function er(e, t) {
	let n = { ...e };
	for (let r of Object.keys(t)) {
		let i = e[r], a = t[r];
		a !== void 0 && (n[r] = a, r === "className" && typeof i == "string" && typeof a == "string" ? n[r] = `${i} ${a}` : r === "style" && i && a ? n[r] = {
			...i,
			...a
		} : /^on[A-Z]/.test(r) && typeof i == "function" && typeof a == "function" && (n[r] = (...e) => {
			Reflect.apply(i, void 0, e), Reflect.apply(a, void 0, e);
		}));
	}
	return n;
}
function tr(e) {
	let n = o(U), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = oe({
		radius: l,
		smoothing: u,
		material: s,
		tint: c,
		labelsInGlass: d,
		bleed: f,
		floating: p,
		appearance: m,
		adaptive: h,
		specular: g,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick || "data-lg-stepper" in x, D = _n(!E || !!w?.props.disabled || !!x.disabled, "surface", C);
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = ue(S, b, w?.props.ref), k = /* @__PURE__ */ P(H, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...er(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var nr = 24 / 7.33, rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap();
function ar(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && ir.get(n);
	if (!n || !r || n.parentElement !== t) return ot(e, t);
	let { x: i, y: a, scale: o } = r, s = e.offsetParent === n ? {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	} : ot(e, n);
	return {
		x: n.offsetLeft + i + n.offsetWidth * (1 - o) / 2 + s.x * o,
		y: n.offsetTop + a + n.offsetHeight * (1 - o) / 2 + s.y * o,
		width: s.width * o,
		height: s.height * o
	};
}
function or(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var sr = 0;
function cr({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
	let h = o(B)?.engine ?? null, g = f(/* @__PURE__ */ new Map()), _ = f({
		surface: null,
		element: null
	}), v = f(0), y = () => {
		let e = 0, t = 0;
		for (let n of g.current.values()) e = Math.max(e, n.options.overhang ?? 0), t = Math.max(t, n.options.lensHeight ?? 0);
		return {
			overhang: Math.max(e + 2, v.current),
			lensHeight: t
		};
	}, b = () => {
		let r = (e) => {
			for (let t of g.current.values()) if (t.options[e] !== void 0 && t.options[e] !== null) return t.options[e];
		};
		return {
			material: e ?? r("material"),
			tint: t ?? r("tint") ?? null,
			appearance: n ?? r("appearance"),
			specular: r("specular")
		};
	}, { ref: x, surface: S, element: C } = oe({
		body: !1,
		...b(),
		floating: r,
		liftable: c,
		adaptive: l,
		labelsInGlass: s,
		...y(),
		radius: void 0,
		smoothing: void 0,
		bleed: void 0
	});
	_.current = {
		surface: S,
		element: C
	};
	let w = ue(x, u), T = a((e) => {
		let t = or(e);
		if (!h) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= h.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return e.radii && e.radiiKey === r || (e.radiiKey = r, e.radii = h.computedRadii(n, t.width, t.height)), e.radii;
	}, [h]), E = a(() => {
		let e = _.current.element;
		if (!e) return [];
		let t = Math.max(0, i) * nr * (rr.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r;
		for (let o of g.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? ar(o.element, e) : ot(o.element, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
			if (c <= .001) continue;
			let l = [...o.layers.values()].flat(), u = !o.element.hasAttribute("data-lg-group-shaped");
			(o.options.body ?? !0) && u && !l.some((e) => e.role === "body") && l.unshift({
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: s.width / c,
					height: s.height / c
				},
				radii: T(o),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			});
			for (let e of l) n.push({
				...e,
				stretchLabels: !1,
				containerSpacing: a && u && e.role === "body" ? Math.max(0, i) : void 0,
				taperMerge: r && u && e.role === "body",
				...e.glow && { glow: {
					...e.glow,
					x: e.glow.x * c + s.x,
					y: e.glow.y * c + s.y
				} },
				rect: {
					x: e.rect.x * c + s.x,
					y: e.rect.y * c + s.y,
					width: e.rect.width * c,
					height: e.rect.height * c
				},
				radii: c === 1 ? e.radii : [
					e.radii[0] * c,
					e.radii[1] * c,
					e.radii[2] * c,
					e.radii[3] * c
				],
				merge: e.role === "body" && u ? t : e.merge
			});
		}
		let o = 0, s = e.offsetWidth, c = e.offsetHeight;
		for (let t of g.current.values()) {
			if (!t.element.hasAttribute("data-lg-group-shaped")) continue;
			let n = ot(t.element, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = n.length > 1 ? t / 4 : 0, u = Math.ceil((o + l + 4) / 32) * 32;
		return u > v.current && (v.current = u, _.current.surface?.update(y())), n;
	}, [T, i]), D = me(S, "members", () => ({
		shapes: E(),
		moving: !1
	}), "layout"), O = a(() => {
		_.current.surface?.setShapes(E(), "members"), D();
	}, [E, D]), k = d(() => ({ join(e, t) {
		let n = {
			id: sr += 1,
			element: e,
			options: t,
			layers: /* @__PURE__ */ new Map(),
			size: {
				width: 0,
				height: 0
			},
			style: null,
			radiiKey: "",
			radii: null
		};
		return g.current.set(n.id, n), {
			id: -n.id,
			element: e,
			get size() {
				return or(n);
			},
			get radii() {
				return T(n);
			},
			get smoothing() {
				return _.current.surface?.smoothing ?? 1;
			},
			get tone() {
				return _.current.surface?.tone ?? t.appearance ?? "light";
			},
			onTone(e) {
				return _.current.surface?.onTone(e) ?? (() => {});
			},
			setShapes(e, t = "default") {
				n.layers.set(t, e), O();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, _.current.surface?.update({
					...y(),
					...b()
				}), O();
			},
			remove() {
				g.current.delete(n.id), O();
			}
		};
	} }), [O, T]);
	return /* @__PURE__ */ P("div", {
		"data-lg-group": "",
		...m,
		ref: w,
		children: /* @__PURE__ */ P(H, {
			value: S,
			children: /* @__PURE__ */ P(U, {
				value: k,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function lr(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = re(), p = f(S(Number(t))), m = f(n), g = f(i);
	return K(() => {
		m.current = n, g.current = i;
	}), K(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			E(t, n);
			return;
		}
		if (ne() || !t.active && t.value === n) {
			E(t, n), m.current(n), g.current?.();
			return;
		}
		h(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, _ = () => d?.controllers ? un(i, () => ln([t], () => t.value).map((e) => e.value)) : void 0;
		return m.current(t.value, _()), dt(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = T(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), m.current(t.value, i ? _() : void 0), i || g.current?.(), i;
		}, u);
	}, [
		r,
		e,
		d,
		a,
		o,
		s,
		c,
		l,
		u
	]), p;
}
// src/react/morph.tsx
function ur(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function dr({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = ue(l, s), d = re(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			rr.set(n, ur(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : ur(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? ir.set(r, o(e)) : ir.delete(r), $(d, r, s(e), t?.plan(s));
			}
		}
	}, h = lr(t, t, m, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return K(() => {
		let e = l.current;
		if (!e) return;
		let t = e.querySelectorAll(":scope > [data-lg-piece]"), n = () => {
			let n = e.clientWidth / 2, r = e.clientHeight / 2;
			p.current = Array.from(t, (e) => ({
				piece: e,
				x: n - e.offsetLeft - e.offsetWidth / 2,
				y: r - e.offsetTop - e.offsetHeight / 2
			})), m(h.current.value), d?.requestFrame();
		};
		if (n(), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(n);
		r.observe(e);
		for (let e of t) r.observe(e);
		return () => r.disconnect();
	}, [
		o,
		n,
		r,
		d,
		h
	]), /* @__PURE__ */ P(cr, {
		...c,
		ref: u,
		spacing: i,
		"data-lg-morph": "",
		"data-expanded": t,
		style: {
			gap: n,
			flexDirection: r === "horizontal" ? "row" : "column",
			...a
		},
		children: e.toArray(o).map((e, n) => /* @__PURE__ */ P("div", {
			"data-lg-piece": "",
			inert: !t && n > 0,
			children: e
		}, typeof e == "object" && "key" in e ? e.key : n))
	});
}
// src/react/page-control.tsx
var fr = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function pr({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = R(), [v, y] = fe(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = re(), [x, S] = p(null), C = ue(h, S), w = !ut(b) && g.material === void 0 && g.tint === void 0, T = f(null), E = Math.max(0, fr(e)), D = Math.min(E, Math.max(3, fr(i))), O = (e) => Math.max(0, Math.min(E - 1, fr(e))), k = O(v), A = Math.min(E - D, Math.max(0, k - Math.floor(D / 2))), j = (e, t, n = !1) => {
		let r = T.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(D - 1, Math.max(0, a)) : a;
		y(O(r.first + s));
	}, M = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || T.current || !D) return !1;
		let r = t === null ? ot(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / D || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
		return T.current = {
			id: t,
			origin: e,
			start: s,
			first: A,
			pitch: a,
			rtl: i
		}, x.setAttribute("data-lg-scrubbing", ""), j(e, t, !0), !0;
	}, N = () => {
		x?.removeAttribute("data-lg-scrubbing"), T.current = null;
	}, F = ct(b, x, {
		down: ({ x: e }) => M(e, null),
		move: ({ x: e }) => j(e, null),
		up: (e, t) => {
			e && t && j(t.x, null), N();
		}
	}, !o);
	if (K(() => () => {
		x?.removeAttribute("data-lg-scrubbing"), T.current = null;
	}, [x, o]), !E || E === 1 && a) return null;
	let I = (e, t = !1) => {
		T.current?.id === e.pointerId && (t && j(e.clientX, e.pointerId), N());
	}, L = /* @__PURE__ */ P("span", {
		"data-lg-dots": "",
		"aria-hidden": "true",
		children: Array.from({ length: D }, (e, t) => {
			let n = A + t, r = t === 0 && A > 0 || t === D - 1 && A + D < E;
			return /* @__PURE__ */ P("span", {
				"data-lg-dot": "",
				"data-edge": r || void 0,
				"data-selected": k === n || void 0
			}, n);
		})
	}), z = {
		...g,
		role: "slider",
		"aria-label": g["aria-label"] ?? "Page",
		"aria-valuemin": 1,
		"aria-valuemax": E,
		"aria-valuenow": k + 1,
		"aria-valuetext": g["aria-valuetext"] ?? `${k + 1} of ${E}`,
		"aria-disabled": o || void 0,
		tabIndex: o ? -1 : g.tabIndex ?? 0,
		onPointerDown: (e) => {
			s?.(e), o || e.defaultPrevented || e.button !== 0 || T.current || F && e.pointerType === "touch" || M(e.clientX, e.pointerId) && ee(e.currentTarget, e.pointerId);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || j(e.clientX, e.pointerId);
		},
		onPointerUp: (e) => {
			l?.(e), I(e, !0);
		},
		onPointerCancel: (e) => {
			u?.(e), I(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), I(e);
		},
		onKeyDown: Q((e) => {
			if (o || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, n = {
				ArrowLeft: k - t,
				ArrowRight: k + t,
				ArrowUp: k + 1,
				ArrowDown: k - 1,
				Home: 0,
				End: E - 1,
				PageUp: k + D,
				PageDown: k - D
			};
			Object.hasOwn(n, e.key) && (e.preventDefault(), y(O(n[e.key])));
		}, m)
	};
	if (w) {
		let { material: e, tint: t, appearance: n, adaptive: r, ...i } = z;
		return /* @__PURE__ */ P("div", {
			...i,
			ref: C,
			"data-lg-pages": "flat",
			children: L
		});
	}
	return /* @__PURE__ */ P(tr, {
		...z,
		ref: C,
		radius: "capsule",
		floating: !0,
		"data-lg-pages": "",
		children: L
	});
}
// src/motion/menu.ts
var mr = {
	dampingRatio: .75,
	response: .35
}, hr = {
	dampingRatio: .8,
	response: .49
}, gr = {
	dampingRatio: 1,
	response: .14
}, _r = {
	dampingRatio: 1,
	response: .21
}, ei = {
	dampingRatio: .8,
	response: .315
};
function ti() {
	return {
		open: S(),
		kick: S(),
		groupKick: S(),
		scale: S(1),
		round: S(1),
		label: S(),
		trigger: S(1),
		union: S(),
		elapsed: 0
	};
}
function ni(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? mr : hr;
	if (h(e.open, r, i), h(e.trigger, 1 - r, i), h(e.kick, +!n, gr), h(e.groupKick, n || t ? 0 : 1, hr), h(e.round, t && n ? 0 : 1, i), h(e.scale, n ? 1 : 2, _r), h(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), h(e.label, r, t ? _r : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ri(e)) E(t, t.target);
}
var ri = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function ii(e, t) {
	let n = e.open.target === 1, r = n ? mr : hr, i = e.elapsed;
	e.elapsed += t;
	let a = !1;
	function o(n, r, o, s) {
		i < r && e.elapsed >= r ? (T(n, r - i), h(n, o, s), a = T(n, e.elapsed - r) || a) : a = T(n, t) || a;
	}
	for (let n of [
		e.open,
		e.label,
		e.trigger
	]) a = T(n, t) || a;
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, hr), o(e.scale, n ? .084 : .07, 1, ei), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var ai = (e, t, n) => e + (t - e) * n, oi = (e) => Math.min(1, Math.max(0, e)), si = (e) => {
	let t = oi(e);
	return t * t * (3 - 2 * t);
};
function ci(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = ai(f, 1, d), m = n.width * p, h = t.popover ? ai(n.width * f, n.height, d) : ai(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, oi((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : si((d - .06) / .2), w = ai(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = oi(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * oi(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = ai(A, M, C), N = ai(j, N, C);
	let P = a ? 0 : 1 - si((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, ai(t.radius, n.width, oi(e.round.value)) * p),
		button: {
			x: s + M - D / 2,
			y: c + N - O / 2,
			width: D,
			height: O
		},
		buttonScale: T,
		buttonScaleY: E,
		tx: M,
		ty: N,
		merge: i ? 0 : Math.max(0, e.union.value) * C,
		grown: d,
		iconAlpha: i ? 1 - oi(d) : oi(w),
		contentAlpha: oi(e.label.value) * (a ? si((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * ai(.65, .2, oi((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * oi(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function li(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
// src/react/panel-morph.ts
var ui = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function di(e, t, n, r = 1, i = null) {
	let a = Math.min(t, e.width / 2, e.height / 2);
	return {
		role: "body",
		rect: e,
		radii: [
			a,
			a,
			a,
			a
		],
		lift: 0,
		magnify: 1,
		alpha: r,
		merge: n,
		tint: i,
		light: 0
	};
}
function fi(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function pi(e, t, n) {
	if (!e) return;
	let r = getComputedStyle(n);
	e.style.left = `${t.x}px`, e.style.top = `${t.y}px`, e.style.minWidth = e.style.minHeight = "0", e.style.width = `${t.width}px`, e.style.height = `${t.height}px`, e.style.padding = r.padding, e.style.borderRadius = r.borderRadius, e.style.color = r.color, e.style.font = r.font, e.style.letterSpacing = r.letterSpacing, e.style.justifyContent = r.justifyContent, e.style.gap = r.gap, e.style.textAlign = r.textAlign;
	for (let t of [
		"data-lg-select-trigger",
		"data-placeholder",
		"data-invalid"
	]) n.hasAttribute(t) ? e.setAttribute(t, "") : e.removeAttribute(t);
	let i = n.getAttribute("data-size");
	i === null ? e.removeAttribute("data-size") : e.setAttribute("data-size", i);
}
var mi = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, hi = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, gi = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function _i() {
	let e = [], t = !1;
	return {
		get visible() {
			return t;
		},
		push(n, r, i) {
			let { next: a, shown: o } = n.frameOf(r.element), s;
			for (e.at(-1)?.frame === a && e.pop(), e.push({
				frame: a,
				value: i
			}); e[0] && e[0].frame <= o;) s = e.shift().value;
			return t ||= s !== void 0, s;
		}
	};
}
var ea = /* @__PURE__ */ new WeakMap();
function ta(e, t) {
	if (!e?.controllers) return () => {};
	ea.set(t, (ea.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = ea.get(t) - 1;
		ea.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var na = /* @__PURE__ */ new WeakMap();
function ra({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || ne() || !!s?.error;
	ni(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), g = n.current;
	if (!g) return;
	if (c && h) {
		let e = g.button, n = g.panel, i = W.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (na.get(c) ?? 0)) && (na.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && pi(o.current, g.button, r);
	let v = s?.controllers, y = i.hasAttribute("data-lg-popover-clip"), b = y && c && !m ? ta(s, c.element) : () => {}, x = !1, S = performance.now(), C = y || !!v, w = _i(), T = !1, E = (t, n) => ci(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: y,
		still: C,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return C ? { opacity: t } : {
			transform: hi(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : gi(e)
	} : {
		opacity: "0",
		transform: gi(e)
	}, k = (n) => {
		let i = h ? G.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return un(`${S}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? W.get(r) : void 0, s = 0;
			return cn({ save: () => function(e) {
				let t = _(ri(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: ii(e, r) && !(t && mi(e)),
				view: E(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = E(f, h ? W.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? ui : null, _ = [di(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && _.push(di(p.button, 1e400, p.merge, 1, g)), c?.setShapes(_, "morph");
		let b = v && s && c && !m && !l, S = p;
		if (b) {
			if (t) S = w.push(s, c, p);
			else if (!T) return;
			if (t && !w.visible) {
				if (e.open.value !== 0) return;
				S = p;
			}
		}
		let A = b && !y && h && (!t || w.visible) ? k(f) : void 0;
		if (S) {
			let e = S.panel, { width: n, height: r } = f.panel;
			i.style.clipPath = S.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${S.corner}px)`;
		}
		if (C ? S && $(s, y ? i : a, D(S)) : (a.style.transformOrigin = hi(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? li(p.blur, p.contentAlpha) : ""), $(s, a, D(p))), !u) return;
		let j = h && p.buttonScale > .01 ? gi(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
		if (N && h) {
			if (v && x && p.buttonScale <= .01 && r.hasAttribute("data-lg-face-proxied")) return;
			if (x = p.buttonScale <= .01, $(s, N, O(p), A?.plan(O)), N.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - p.grown / .14));
				N.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		j && r.style.setProperty("--lg-menu-icon-transform", j), r.style.setProperty("--lg-menu-icon", M);
	}, j = () => {
		b(), t ? c?.setShapes([], "morph") : (fi(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = dt(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), T = !0;
		let i = ii(e, r), a = v && t && mi(e);
		return a && ni(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !y && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), b();
	};
}
// src/react/callout.tsx
var ia = 10;
function aa(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - ia / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: ia,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: ia,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: ia
	} : {
		x: -11,
		y: l,
		width: 12,
		height: ia
	};
}
var oa = {
	half: 13.7,
	round: 2.7,
	merge: 4
};
function sa(e, t) {
	let { half: n } = oa, r = t.width > t.height, i = r ? t.x < 0 ? 0 : e.width : t.x + t.width / 2, a = r ? t.y + t.height / 2 : t.y < 0 ? 0 : e.height;
	return {
		x: i - n,
		y: a - n,
		width: 2 * n,
		height: 2 * n
	};
}
function ca(e, t, n, r = !1) {
	let i = {
		role: "body",
		rect: {
			x: 0,
			y: 0,
			width: e.width,
			height: e.height
		},
		radii: t,
		lift: 0,
		magnify: 1,
		alpha: 1,
		merge: 18,
		tint: null,
		light: 0
	};
	if (n && r) {
		let t = {
			...i,
			merge: oa.merge
		}, r = -oa.round;
		return [t, {
			...t,
			rect: sa(e, n),
			radii: [
				r,
				r,
				r,
				r
			]
		}];
	}
	return n ? [i, {
		...i,
		rect: n,
		radii: [
			5,
			5,
			5,
			5
		]
	}] : [i];
}
function la({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = ua({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ P("div", {
		...c,
		"data-lg-callout": "",
		ref: l,
		style: {
			borderRadius: t,
			...c.style
		},
		children: /* @__PURE__ */ P(H, {
			value: u,
			children: s
		})
	});
}
function ua({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s, floating: c = "popover" }) {
	let { ref: l, element: u, surface: d } = oe({
		radius: t,
		floating: c,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), f = ue(l, o), p = re(), m = !ut(p);
	return K(() => p?.requestFrame(), [p, e]), me(e ? d : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !u) return {
			shapes: ca(i.size, i.radii, null),
			moving: !1
		};
		let a = ot(e, u), o = W.get(e), c = o && e.offsetWidth ? a.width / e.offsetWidth : 1, l = aa(i.size, t, o ? {
			x: a.x + o.x * c,
			y: a.y + o.y * c,
			width: o.width * c,
			height: o.height * c
		} : a);
		return {
			shapes: ca(i.size, i.radii, l, m),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: f,
		surface: d
	};
}
// src/react/dialog.tsx
var da = .404, fa = {
	dampingRatio: 1,
	response: 2 * Math.PI * da / 9.233413476
}, pa = {
	dampingRatio: 1,
	response: .34
}, ma = {
	from: .9,
	to: .913,
	open: {
		dampingRatio: .63,
		response: .285
	},
	close: {
		dampingRatio: 1,
		response: .475
	},
	fadeIn: .11,
	fadeOut: .22,
	scrim: .28
};
function ha(e = 0, t = !1) {
	return {
		mac: t,
		scale: S(e ? 1 : t ? ma.from : 1.2),
		shift: S(e),
		alpha: S(0),
		scrim: S(0)
	};
}
var ga = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function _a(e, t, n, r = 0) {
	let i = r !== 0;
	e.mac ? h(e.scale, t ? 1 : ma.to, t ? ma.open : ma.close) : h(e.scale, 1, fa), h(e.shift, t ? 0 : r, pa), i ? E(e.alpha, 1) : h(e.alpha, Number(t), fa), h(e.scrim, Number(t), i ? pa : fa), n && eo(e);
}
function eo({ scale: e, shift: t, alpha: n, scrim: r }) {
	for (let i of [
		e,
		t,
		n,
		r
	]) E(i, i.target);
}
function to(e, t, n) {
	let r = e.target - e.value, i = t / n;
	return Math.abs(r) <= i ? (E(e, e.target), !1) : (e.value += Math.sign(r) * i, !0);
}
function no(e, t) {
	let n = T(e.scale, t);
	if (e.mac) {
		let { fadeIn: r, fadeOut: i, scrim: a } = ma, o = to(e.alpha, t, e.alpha.target ? r : i), s = to(e.scrim, t, a);
		return o || s || n && e.alpha.target === 1;
	}
	return n = T(e.shift, t) || n, n = T(e.alpha, t) || n, n = T(e.scrim, t) || n;
}
function ro(e, t) {
	let n = {
		mac: e.mac,
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: ao(n.alpha.value),
		backdrop: ao(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (no(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 : ga(n)) || e === 59) {
			eo(n), i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var io = {
	light: .23,
	dark: .48
}, ao = (e) => Math.min(1, Math.max(0, e)), oo = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function so(e) {
	return [...e.querySelectorAll(oo)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var co = (e) => e.props, lo = (e) => e && i(e) ? co(e).ref : void 0, uo = (e) => e, fo = n(null), po = (e) => {
	let t = o(fo);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function mo({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = fe(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
		open: s,
		setOpen: l,
		role: r,
		dismissible: i,
		popupId: `${u}-dialog`,
		titleId: `${u}-title`,
		descriptionId: `${u}-desc`,
		hasTitle: _ > 0,
		hasDescription: y > 0,
		registerTitle: x,
		registerDescription: S,
		trigger: m,
		faceHost: h,
		setFaceHost: g
	}), [
		s,
		l,
		r,
		i,
		u,
		_,
		y,
		x,
		S,
		h
	]);
	return /* @__PURE__ */ P(fo, {
		value: C,
		children: o
	});
}
function ho({ render: e, ref: n, onClick: r, ...a }) {
	let o = po("GlassDialogTrigger"), s = ue(o.trigger, n, lo(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(uo(e), {
			...er(co(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? co(e).children);
	}
	return /* @__PURE__ */ F(mn, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && I(a.children, o.faceHost)]
	});
}
function go({ container: e, ...t }) {
	let n = o(B), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? I(/* @__PURE__ */ P(U, {
		value: null,
		children: /* @__PURE__ */ P(_o, { ...t })
	}), r) : null;
}
function _o({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, lowerRadius: o = a, placement: c = "center", width: l, backdrop: u = !0, contained: m = !1, autoFocus: h = !0, style: g, children: _, onKeyDown: v, ref: y, ...b }) {
	let S = po("GlassDialogPopup"), C = re(), w = !ut(C);
	rn(S.open);
	let [T, E] = p(S.open), D = f(null), O = f(null), k = f(null), A = f(null), j = f(null), M = f(!1);
	S.open && !T && E(!0);
	let N = d(() => o === a ? a : [
		a,
		a,
		o,
		o
	], [a, o]), { ref: I, surface: L } = oe({
		body: !0,
		floating: !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		solid: n,
		dim: w && u ? io[r ?? C?.appearance ?? "light"] : 0,
		appearance: r,
		adaptive: i,
		radius: N,
		overhang: 28,
		labelsInGlass: !1
	}), R = ue(D, I, y);
	if (K(() => {
		if (!T) return;
		let e = D.current, t = O.current;
		if (!e || !t) return;
		let n = S.open;
		if (n && C?.controllers && !C.error && !L) return;
		let r = c === "bottom", i = r ? e.offsetHeight + 40 : void 0, o = A.current ??= ha(i, !r && ut(C)), s = ne(), l = !!(L && C && !C.error);
		_a(o, n, s, i);
		let u = l && !r && !s && !!C?.controllers, d = u ? ta(C, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, o.scale.value), s = o.shift.value, c = ao(o.alpha.value), d = ao(o.scrim.value);
			k.current && $(C, k.current, { opacity: String(d) });
			let f = n && Math.abs(i - 1) < 5e-4 && Math.abs(s) < .05 && c >= .998;
			if (l && !r) {
				if (f) L?.setShapes([], "dialog");
				else {
					let t = L?.size.width || e.offsetWidth, n = L?.size.height || e.offsetHeight, r = t * i, o = n * i, l = (t - r) / 2, u = (n - o) / 2 + s;
					L?.setShapes([function(e, t, n) {
						let r = Math.min(t, e.width / 2, e.height / 2);
						return {
							role: "body",
							rect: e,
							radii: [
								r,
								r,
								r,
								r
							],
							lift: 0,
							magnify: 1,
							alpha: n,
							merge: 0,
							tint: null,
							light: 0
						};
					}({
						x: l,
						y: u,
						width: r,
						height: o
					}, a * i, c)], "dialog");
				}
				$(C, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(C, t, {
					transform: f || u ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				});
			} else $(C, e, {
				transform: f ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(C, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = "");
		}, p = () => {
			d(), n ? (l && L?.setShapes([], "dialog"), $(C, e, null), k.current && $(C, k.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(C, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), k.current && (k.current.style.opacity = "1")) : (A.current = null, E(!1));
		};
		if (r && !s && C?.controllers && !C.error && k.current) {
			let t = ro(o, n), r = x(C, [{
				element: e,
				frame: ({ transform: e, opacity: t }) => ({
					transform: e,
					opacity: t
				})
			}, {
				element: k.current,
				frame: (e) => ({ opacity: e.backdrop })
			}], t, {
				releaseOnFinish: n,
				interrupt: (e) => no(o, e),
				done: () => {
					eo(o), p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), s) {
			p();
			return;
		}
		let m = performance.now(), h = m, g = dt(C, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = no(o, t);
			return !r && (e - m) / 1e3 >= da ? (eo(o), f(), p(), !1) : (f(), !i || r && !n && ga(o) ? (p(), !1) : !0);
		}, r);
		return () => {
			g(), d();
		};
	}, [
		S.open,
		T,
		C,
		L,
		a,
		c
	]), s(() => {
		if (S.open && !M.current) {
			M.current = !0;
			let e = document.activeElement;
			if (j.current = e instanceof HTMLElement ? e : null, h && D.current) {
				let e = D.current;
				(e.querySelector("[autofocus]") ?? so(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!S.open && M.current) {
			M.current = !1;
			let e = D.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((S.trigger.current?.isConnected ? S.trigger.current : null) ?? (j.current?.isConnected ? j.current : null))?.focus({ preventScroll: !0 }), j.current = null;
		}
	}, [
		S.open,
		S.trigger,
		h
	]), s(() => {
		if (!S.open || !S.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), S.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [S]), !T) return null;
	let z = (e) => {
		let t = D.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = so(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ F("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": c,
		"data-contained": m ? "" : void 0,
		style: { pointerEvents: S.open ? void 0 : "none" },
		children: [/* @__PURE__ */ P("div", {
			ref: k,
			"data-lg-dialog-backdrop": "",
			"data-dim": u ? "" : void 0,
			style: { colorScheme: r ?? C?.appearance },
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				S.open && S.dismissible && e.target === e.currentTarget && S.setOpen(!1);
			}
		}), /* @__PURE__ */ P("div", {
			...b,
			ref: R,
			id: S.popupId,
			role: S.role,
			"aria-modal": "true",
			"aria-labelledby": b["aria-label"] ? void 0 : b["aria-labelledby"] ?? (S.hasTitle ? S.titleId : void 0),
			"aria-describedby": b["aria-describedby"] ?? (S.hasDescription ? S.descriptionId : void 0),
			inert: !S.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: l,
				borderRadius: `${a}px ${a}px ${o}px ${o}px`,
				"--lg-dialog-radius": `${a}px`,
				...g
			},
			onKeyDown: Q(z, v),
			children: /* @__PURE__ */ P(H, {
				value: L,
				children: /* @__PURE__ */ P("div", {
					ref: O,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ P(nn, {
						value: !0,
						children: _
					})
				})
			})
		})]
	});
}
function es({ id: e, children: t, ...n }) {
	let r = po("GlassDialogTitle"), i = r.registerTitle;
	return K(() => i(), [i]), /* @__PURE__ */ P("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function ts({ id: e, ...t }) {
	let n = po("GlassDialogDescription"), r = n.registerDescription;
	return K(() => r(), [r]), /* @__PURE__ */ P("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function ns({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ P("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function rs({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = po("GlassDialogAction");
	return /* @__PURE__ */ P(hn, {
		...o,
		type: r,
		"data-lg-dialog-action": e,
		style: n ? {
			"--lg-dialog-action-bg": n,
			...a
		} : a,
		onClick: (e) => {
			i?.(e), t && !e.defaultPrevented && s.setOpen(!1);
		}
	});
}
function is({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ P(rs, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var as = (e) => !!e && e !== "none";
function os(e) {
	return as(e.transform) || as(e.translate) || as(e.rotate) || as(e.scale) || as(e.perspective) || as(e.filter) || as(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function ss(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (os(getComputedStyle(t))) return t;
	return null;
}
function cs(e) {
	if (!e) {
		let { clientWidth: e, clientHeight: t } = document.documentElement;
		return {
			x: 0,
			y: 0,
			scale: 1,
			width: e || window.innerWidth,
			height: t || window.innerHeight
		};
	}
	let t = e.getBoundingClientRect(), n = t.width / (e.offsetWidth || 1) || 1;
	return {
		x: t.left + e.clientLeft * n,
		y: t.top + e.clientTop * n,
		scale: n,
		width: e.clientWidth,
		height: e.clientHeight
	};
}
function ls(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/context-lift.ts
var us = 1.15, ds = 16, fs = 16.3, ps = .2, ms = "cubic-bezier(.2,.9,.25,1)", hs = 380;
function gs(e, t, n, r = !1) {
	if (!(e.width > 0 && e.height > 0)) return null;
	let i = Math.min(us, (n.width - 32) / e.width), a = e.width * i, o = e.height * i, s = o + fs + t.height;
	if (i < .8 || s > n.height - 32) return null;
	let c = Math.min(Math.max(e.x + (e.width - a) / 2, ds), n.width - ds - a), l = Math.min(Math.max(e.y + (e.height - o) / 2, ds), n.height - ds - s), u = n.width - ds - t.width, d = r || c > u ? c + a - t.width : c;
	return {
		item: {
			x: c,
			y: l,
			width: a,
			height: o
		},
		menu: {
			left: Math.min(Math.max(d, ds), Math.max(ds, u)),
			top: l + o + fs
		}
	};
}
var _s = [
	"color",
	"font",
	"letter-spacing",
	"line-height",
	"text-align",
	"direction",
	"white-space",
	"word-spacing",
	"text-transform",
	"list-style",
	"color-scheme"
];
function ec(e, t, n, r) {
	let i = e.ownerDocument, a = ne(), o = getComputedStyle(t).zIndex, s = i.createElement("div");
	s.setAttribute("data-lg-lift-dim", ""), Object.assign(s.style, {
		position: "fixed",
		inset: "0",
		zIndex: o,
		background: "#000",
		opacity: "0",
		pointerEvents: "none"
	});
	let c = e.cloneNode(!0), l = getComputedStyle(e);
	for (let e of [c, ...c.querySelectorAll("[id]")]) e.removeAttribute("id");
	for (let e of [
		"data-lg-context-trigger",
		"data-lg-menu-open",
		"aria-controls",
		"tabindex"
	]) c.removeAttribute(e);
	c.setAttribute("aria-hidden", "true"), c.setAttribute("data-lg-lift", ""), c.inert = !0;
	for (let e of _s) c.style.setProperty(e, l.getPropertyValue(e));
	Object.assign(c.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		boxSizing: "border-box",
		zIndex: o,
		left: `${n.x}px`,
		top: `${n.y}px`,
		width: `${n.width}px`,
		height: `${n.height}px`,
		transformOrigin: "0 0",
		pointerEvents: "none",
		transition: "none"
	}), t.before(s, c), e.setAttribute("data-lg-raised", "");
	let u = `translate(${r.x - n.x}px,${r.y - n.y}px) scale(${r.width / n.width},${r.height / n.height})`, d = (e, t) => e.animate?.(t, {
		duration: a ? 0 : hs,
		easing: ms,
		fill: "forwards"
	}), f = d(s, [{ opacity: 0 }, { opacity: ps }]), p = d(c, [{ transform: "none" }, { transform: u }]);
	return {
		drop() {
			let e = [getComputedStyle(s).opacity, getComputedStyle(c).transform];
			f?.cancel(), p?.cancel(), f = d(s, [{ opacity: e[0] }, { opacity: 0 }]), p = d(c, [{ transform: e[1] }, { transform: "none" }]);
		},
		remove() {
			s.remove(), c.remove(), e.removeAttribute("data-lg-raised");
		}
	};
}
// src/react/submenu-motion.ts
var tc = .4, nc = .03125, rc = (e) => Math.min(1, Math.max(0, e)), ic = (e) => {
	let t = rc(e);
	return t * t * (3 - 2 * t);
};
function ac(e, { panel: t, side: n }, r, i) {
	let { width: a, height: o } = t;
	if (r) {
		let t = Math.min(64, o), n = (1 - e) * 6;
		return {
			box: {
				x: n,
				y: 0,
				width: a - 2 * n,
				height: t + (o - t) * e
			},
			corner: i,
			alpha: rc(e * 2.5),
			rows: rc(e * 4)
		};
	}
	let s = tc + .6 * e, c = {
		y: 0,
		width: a * s,
		height: o * s
	};
	return {
		box: {
			x: n === "left" ? a - c.width : 0,
			...c
		},
		corner: i * s,
		alpha: rc(e * 2.2),
		rows: ic((e - .55) / .4)
	};
}
function oc(e, t, n) {
	e && (e.style.scale = String(1 - nc * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function sc({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, h = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, g = _i(), _ = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([di(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = g.push(a, o, e), g.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(rc(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, y = (e) => i.current && ac(e, i.current, r, d), b = () => {
		h(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, x = performance.now(), S;
	if (n) {
		let t = x, n = rc(e.value), r = y(n);
		S = (a) => {
			let o = rc((a - t) / 84), s = v([
				.22,
				.62,
				.34,
				1
			], o), u = 1 - .16 * s;
			if (r && i.current) {
				let { width: e, height: t } = i.current.panel, { box: n } = r;
				_({
					box: {
						x: e * .5 + (n.x - e * .5) * u,
						y: t * .3 + (n.y - t * .3) * u - 10 * s,
						width: n.width * u,
						height: n.height * u
					},
					corner: r.corner * u,
					alpha: r.alpha * (1 - s),
					rows: r.rows * (1 - s)
				});
			}
			return c && (c.style.scale = String(1 - n * nc * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (E(e, 0), b(), !1);
		}, S(t);
	} else {
		let t = () => {
			oc(c, l, e.value);
			let t = y(e.value);
			t && _(t);
		};
		S = (n) => {
			let r = T(e, Math.max(0, (n - x) / 1e3));
			return x = Math.max(x, n), t(), r || b(), r;
		}, t();
	}
	let C = dt(a, S);
	return () => {
		C(), h();
	};
}
// src/react/menu-slide.ts
var cc = 150, lc = 8;
function uc(e, t, n, r) {
	let i = !1, a = (e) => ({
		x: e.clientX,
		y: e.clientY
	}), o = (e) => {
		e.pointerId === t && (i ||= Math.hypot(e.clientX - n.x, e.clientY - n.y) > lc) && r.current?.(a(e));
	}, s = (n) => {
		if (n.pointerId !== t) return;
		e.removeEventListener("pointermove", o, !0), e.removeEventListener("pointerup", s, !0), e.removeEventListener("pointercancel", s, !0);
		let c = n.type === "pointerup" && i ? r.current?.(a(n)) : null;
		r.current?.(null), c?.dispatchEvent(new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			composed: !0,
			detail: 1
		}));
	}, c = (t) => {
		t.cancelable && t.preventDefault(), t.type !== "touchmove" && (e.removeEventListener("touchmove", c, !0), e.removeEventListener("touchend", c, !0), e.removeEventListener("touchcancel", c, !0));
	};
	e.addEventListener("pointermove", o, !0), e.addEventListener("pointerup", s, !0), e.addEventListener("pointercancel", s, !0);
	for (let t of [
		"touchmove",
		"touchend",
		"touchcancel"
	]) e.addEventListener(t, c, {
		capture: !0,
		passive: !1
	});
}
function dc(e, t, n) {
	let r = f(n);
	s(() => {
		r.current = n;
	});
	let i = f(null);
	return s(() => () => i.current?.(), []), (n) => {
		if (!e || n.pointerType !== "touch" || n.defaultPrevented) return;
		let a = n.currentTarget;
		if (a.matches(":disabled,[aria-disabled=true]")) return;
		i.current?.();
		let { pointerId: o, clientX: s, clientY: c } = n, l = a.ownerDocument, u = (e) => {
			if (e.pointerId === o) {
				if (e.type === "pointermove") {
					let t = a.getBoundingClientRect();
					if (e.clientX >= t.left && e.clientX <= t.right && e.clientY >= t.top && e.clientY <= t.bottom) return;
				}
				f();
			}
		}, d = setTimeout(() => {
			f(), r.current(), uc(l, o, {
				x: s,
				y: c
			}, t);
		}, cc), f = () => {
			clearTimeout(d), i.current = null;
			for (let e of [
				"pointermove",
				"pointerup",
				"pointercancel"
			]) l.removeEventListener(e, u, !0);
		};
		i.current = f;
		for (let e of [
			"pointermove",
			"pointerup",
			"pointercancel"
		]) l.addEventListener(e, u, !0);
	};
}
// src/react/menu.tsx
var fc = {
	dampingRatio: .75,
	response: .35
}, pc = {
	dampingRatio: .8,
	response: .49
}, mc = 3, hc = -5, gc = 190, _c = n(null), el = n(null), tl = (e) => {
	let t = o(_c);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function nl({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = fe(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = f(null), v = f(!1), y = c(), b = a((e, t, n) => {
		e ? (g.current = t === "trigger" ? null : t ?? "panel", u(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && s.current?.focus({ preventScroll: !0 }), o(e);
	}, [o]), x = d(() => ({
		open: i,
		setOpen: b,
		closeAll: () => b(!1, "trigger"),
		sub: !1,
		rootId: y,
		instant: !1,
		triggerId: `${y}-trigger`,
		popupId: `${y}-popup`,
		trigger: s,
		point: l,
		focusOnOpen: g,
		rows: _,
		pressed: v,
		faceHost: m,
		setFaceHost: h
	}), [
		i,
		b,
		y,
		l,
		m
	]);
	return /* @__PURE__ */ P(_c, {
		value: x,
		children: r
	});
}
var rl = nl;
function il({ ref: e, onClick: n, onKeyDown: r, onPointerDown: a, render: o, ...s }) {
	let c = tl("GlassMenuTrigger"), l = dc(!ut(re()) && !c.open && !s.disabled, c.rows, () => {
		c.pressed.current = !0, c.setOpen(!0, "panel");
	}), u = ue(c.trigger, e, ul(o)), d = {
		id: c.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": c.open,
		"aria-controls": c.open ? c.popupId : void 0,
		"data-lg-menu-open": c.open ? "" : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || (c.pressed.current = e.detail > 0, c.setOpen(!c.open, e.detail === 0 ? "first" : "panel"));
		}, n),
		onPointerDown: Q(l, a),
		onKeyDown: Q((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), c.pressed.current = !1, c.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, r)
	};
	if (o && i(o)) {
		let { children: e, ...n } = s;
		return t(dl(o), {
			...er(ll(o), {
				...n,
				...d
			}),
			ref: u
		}, e ?? ll(o).children);
	}
	let f = /* @__PURE__ */ P("span", {
		"data-lg-menu-face": "",
		children: s.children
	});
	return /* @__PURE__ */ F(mn, {
		...s,
		...d,
		ref: u,
		specular: !1,
		"data-lg-face-proxied": c.faceHost ? "" : void 0,
		children: [f, c.faceHost && I(f, c.faceHost)]
	});
}
var al = 725, ol = 400, sl = 150;
function cl({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = tl("GlassContextMenuTrigger"), _ = ue(g.trigger, a, ul(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = R(), x = (e, t, n) => g.setOpen(!0, n, {
		x: e,
		y: t
	}), S = (e, t, n) => {
		x(t, n, "panel");
		let r = g.trigger.current;
		r && uc(r.ownerDocument, e, {
			x: t,
			y: n
		}, g.rows);
	}, C = (e) => {
		let t = e.target instanceof Element ? e.target : null;
		return !n && !e.defaultPrevented && !!t && e.currentTarget.contains(t) && !(r && t.closest(r)?.closest("[data-lg-context-trigger]") === e.currentTarget);
	}, w = {
		id: g.triggerId,
		tabIndex: h.tabIndex ?? (n ? void 0 : 0),
		"aria-haspopup": n ? void 0 : "menu",
		"aria-controls": g.open ? g.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": g.open ? "" : void 0,
		onContextMenu: Q((e) => {
			if (!C(e)) return;
			e.preventDefault();
			let t = v.current;
			y(), t ? S(t.id, t.x, t.y) : x(e.clientX, e.clientY, "panel");
		}, c),
		onKeyDown: Q((e) => {
			if (!n && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				x(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, l),
		onPointerDown: Q((e) => {
			if (e.pointerType !== "touch" || !C(e)) return;
			y();
			let { clientX: t, clientY: n, pointerId: r } = e;
			v.current = {
				x: t,
				y: n,
				id: e.pointerId,
				start: performance.now(),
				timer: window.setTimeout(() => {
					v.current = null, S(r, t, n), b?.("longPress");
				}, al)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= sl ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= ol && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(dl(e), {
		...er(ll(e), {
			...h,
			...w
		}),
		ref: _
	}, o ?? ll(e).children) : /* @__PURE__ */ P("div", {
		...h,
		...w,
		ref: _,
		children: o
	});
}
var ll = (e) => e.props, ul = (e) => e && i(e) ? ll(e).ref : void 0, dl = (e) => e, fl = "[data-lg-menu-item]:not([aria-disabled=true])", pl = 150, ml = 600, hl = 27, gl = 20, _l = 2.3, eu = 15, tu = 10, nu = 6;
function ru(e, t, n) {
	let r = n.left >= e.x - 4 ? n.left : n.right <= e.x + 4 ? n.right : null;
	if (r === null || (r > e.x ? t.x - e.x : e.x - t.x) <= 0) return !1;
	let i = {
		x: r,
		y: n.top - 8
	}, a = {
		x: r,
		y: n.bottom + 8
	}, o = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), s = o(e, i, t), c = o(i, a, t), l = o(a, e, t);
	return !((s < 0 || c < 0 || l < 0) && (s > 0 || c > 0 || l > 0));
}
function iu(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var au = 6;
function ou(e, t, n, r, i, a, o, s = cs(null), c = 8) {
	let { width: l, height: u } = s, d = n === "top" || n === "bottom", f = d ? e.y : e.x, p = d ? e.height : e.width, m = d ? u : l, h = d ? t.height : t.width, g = o === "over" ? f + i : f + p + i, _ = o === "over" ? f + p - i : f - i, v = m - c - g, y = _ - c, b = n === "bottom" || n === "right", x = b;
	b && h > v && y > v && (x = !1), !b && h > y && v > y && (x = !0);
	let S = Math.max(0, Math.min(h, m - 2 * c)), C = x ? g : _ - S;
	C = Math.min(Math.max(C, c), m - c - S);
	let w = d ? e.x : e.y, T = d ? e.width : e.height, E = d ? l : u, D = d ? t.width : Math.min(t.height, E - 2 * c), O = r === "start" ? w + a : r === "end" ? w + T - D - a : w + (T - D) / 2;
	O = Math.min(Math.max(O, c), E - c - D);
	let k = d ? x ? "bottom" : "top" : x ? "right" : "left";
	return d ? {
		left: O,
		top: C,
		side: k,
		maxHeight: S
	} : {
		left: C,
		top: O,
		side: k,
		maxHeight: D
	};
}
function su(e) {
	return /* @__PURE__ */ P(lu, { ...e });
}
var cu = n(null);
function lu(e) {
	let t = tl("GlassMenuPopup"), n = o(B), r = o(cu), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? I(/* @__PURE__ */ P(U, {
		value: null,
		children: /* @__PURE__ */ P(cu, {
			value: s,
			children: /* @__PURE__ */ P(uu, { ...a })
		})
	}), s) : null;
}
function uu({ side: e = "bottom", align: t, offset: n, alignOffset: r, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: m = 532, width: g, style: _, children: y, onKeyDown: b, onPointerMove: x, onPointerLeave: C, ref: w, role: D = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let M = tl("GlassMenuPopup"), I = re(), L = ut(I), R = L && !M.sub && !M.point && !k && !A, z = A || L && !M.sub && !M.point, B = !L && !M.sub && !M.point && !k, U = t ?? (B ? "center" : "start"), W = n ?? (R ? mc : 0), G = r ?? (R ? hc : L && k && !M.sub ? -6 : 0), ee = f(null), [q, te] = p(M.open), [J, Y] = p(null), ie = f(M.open);
	K(() => {
		ie.current = M.open;
	}, [M.open]);
	let X = f(null), ae = f(null), Z = f(void 0), se = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(Z.current), []);
	let [ce, le] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), de = ce.open, fe = a((e, t = !1) => le((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), pe = d(() => ({
		openSub: M.open ? de : null,
		swapped: ce.swapped,
		closing: !M.open,
		setOpenSub: fe
	}), [
		de,
		ce.swapped,
		fe,
		M.open
	]), me = (e) => [...e.querySelectorAll(fl)].filter((t) => t.closest("[data-lg-menu-popup]") === e), he = f(S());
	M.open && !q && te(!0);
	let ge = f(null), _e = f(null), et = f(null), [tt, nt] = p({
		up: !1,
		down: !1
	}), rt = a(() => {
		let e = ge.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		nt((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), it = M.setFaceHost, at = a((e) => {
		et.current = e, it(e);
	}, [it]), ot = f(null), st = f(null), ct = f(null), $ = f(!1), { ref: lt, surface: ft } = oe({
		body: !0,
		floating: !0,
		liftable: !M.sub,
		shadowLift: 1,
		material: i,
		tint: c,
		appearance: l,
		specular: !1,
		radius: u,
		smoothing: void 0,
		labelsInGlass: !1,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), pt = ue(ee, lt, w), mt = f(void 0), ht = a(() => {
		let e = M.trigger.current;
		return B && e?.closest("[data-lg-split]") || e;
	}, [B, M.trigger]), gt = !L && !M.sub && !!M.point, _t = f(null), en = a(() => {
		let r = ee.current, i = ge.current;
		if (!r || !i) return;
		let a = ht(), o = M.sub ? null : M.point;
		mt.current === void 0 && (mt.current = ss(r));
		let s = cs(mt.current), c = null;
		if (o ? c = ls(s, {
			left: o.x,
			top: o.y,
			width: 0,
			height: 0
		}) : a && (c = ls(s, a.getBoundingClientRect())), !c) return;
		let l = M.stacked ? a?.closest("[data-lg-menu-popup]") : null;
		if (l && a) {
			let e = a.closest("[data-lg-menu-content]"), t = e && a.offsetParent === e ? l.offsetTop + a.offsetTop - e.scrollTop : c.y;
			c = {
				...c,
				x: l.offsetLeft,
				width: l.offsetWidth,
				y: t - (L ? tu : eu)
			}, r.style.width = `${c.width}px`;
		} else if (M.sub && a) {
			let e = a.closest("[data-lg-menu-popup]");
			if (e) {
				let t = ls(s, e.getBoundingClientRect()), n = iu(a, e);
				c = {
					x: t.x,
					width: t.width,
					y: n === null ? c.y : t.y + n,
					height: a.offsetHeight
				};
			}
		}
		r.style.setProperty("--lg-anchor-width", `${c.width}px`);
		let u = {
			width: r.offsetWidth,
			height: Math.min(m, i.scrollHeight)
		}, d = L ? nu : B ? Math.max(8, Math.min(hl, (s.width - u.width) / 2)) : 8, f = getComputedStyle(r).direction === "rtl", p = c.x + c.width / 2 - s.width / 2, h = ou(c, u, l ? "bottom" : e, o || l ? "start" : B && !t ? Math.abs(p) <= gl ? "center" : p < 0 ? "start" : "end" : f && (e === "bottom" || e === "top") && U !== "center" ? U === "start" ? "end" : "start" : U, o || l ? 0 : W, l ? 0 : M.sub ? G - au : G, M.sub && !l || z && !k ? "beside" : "over", s, d);
		if (M.sub && (r.style.transformOrigin = l ? "50% 0%" : h.side === "left" ? "100% 0%" : "0% 0%"), gt && !_t.current && a) {
			let e = ls(s, a.getBoundingClientRect()), t = gs(e, u, s, f);
			t && (_t.current = {
				...t,
				from: e
			});
		}
		let g = gt ? _t.current : null, _ = Math.round(g?.menu.left ?? h.left), v = h.top;
		if (g) {
			v = g.menu.top;
			let { item: e } = g;
			c = {
				x: Math.min(e.x + e.width, Math.max(e.x, c.x)),
				y: v,
				width: 0,
				height: 0
			};
		} else if (l) v = Math.min(Math.max(d, c.y), s.height - d - h.maxHeight);
		else if (k && !M.sub && !o) {
			let e = i.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? i.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!$.current && i.scrollHeight > h.maxHeight && ($.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - h.maxHeight, e.offsetTop + e.offsetHeight / 2 - h.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t, r = s.height - d - h.maxHeight;
				v = Math.min(Math.max(d, n), r), L && n > r && c.y - h.maxHeight >= d ? v = c.y - h.maxHeight : L && n < d && c.y <= r && (v = Math.max(d, c.y));
			}
		} else R && n === void 0 && h.side === "top" ? v += mc : B && n === void 0 && M.pressed.current && (v = Math.min(Math.max(d, v + (h.side === "top" ? _l : -2.3)), s.height - d - h.maxHeight));
		let y = Math.round(v);
		r.style.left = `${_}px`, r.style.top = `${y}px`, r.style.maxHeight = `${Math.floor(h.maxHeight)}px`, r.dataset.side = h.side, i.toggleAttribute("data-lg-upward", B && h.side === "top" && u.height <= h.maxHeight);
		let b = {
			x: 0,
			y: 0,
			width: u.width,
			height: Math.floor(h.maxHeight)
		}, x = {
			...c,
			x: c.x - _,
			y: c.y - y
		};
		if (z) {
			let e = Math.min(b.width, Math.max(0, x.x + x.width / 2)), t = Math.min(b.height, Math.max(0, x.y + x.height / 2));
			x = h.side === "bottom" ? {
				x: e,
				y: 0,
				width: 0,
				height: 0
			} : h.side === "top" ? {
				x: e,
				y: b.height,
				width: 0,
				height: 0
			} : h.side === "right" ? {
				x: 0,
				y: t,
				width: 0,
				height: 0
			} : {
				x: b.width,
				y: t,
				width: 0,
				height: 0
			};
		}
		ot.current = {
			panel: b,
			button: x,
			side: h.side
		}, !M.sub && !o && !z && a && pi(et.current, ot.current.button, a), rt();
	}, [
		M.sub,
		M.stacked,
		ht,
		M.point,
		gt,
		e,
		U,
		W,
		G,
		m,
		k,
		z,
		L,
		B,
		t,
		R,
		n,
		rt
	]), tn = o(V);
	K(() => {
		let e = ee.current;
		if (q && tn && e && !M.point) return tn.add(e), () => {
			tn.delete(e);
		};
	}, [
		q,
		tn,
		M.point
	]), K(() => {
		if (!q) return;
		mt.current = void 0, en();
		let e = 0, t = (t) => {
			e || t?.target === ge.current || t && O(t) || (e = requestAnimationFrame(() => {
				e = 0, en();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (ge.current && n.observe(ge.current), M.trigger.current && n.observe(M.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		q,
		en,
		M.trigger
	]);
	let nn = f(null);
	K(() => {
		let e = _t.current, t = M.trigger.current;
		if (q && gt && e && t && ee.current) return nn.current = ec(t, ee.current, e.from, e.item), () => {
			nn.current?.remove(), nn.current = null, _t.current = null;
		};
	}, [
		q,
		gt,
		M.point,
		M.trigger
	]), K(() => {
		M.open || nn.current?.drop();
	}, [M.open]);
	let rn = f(c);
	K(() => {
		rn.current = c;
	}, [c]), K(() => {
		if (M.sub || !q) return;
		let e = ee.current, t = _e.current, n = ge.current, r = ht();
		if (!e || !r || !t || !n) return;
		let i = M.open, a = M.point;
		if (i && a !== ct.current && (st.current = null, Y(null), fe(null)), ct.current = a, L && i && (e.style.opacity = ""), L && !i && !ne() && !I?.error) {
			let t = null;
			return dt(I, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / gc);
				return e.style.opacity = String(r * r), r > 0 || (st.current = null, te(!1), !1);
			});
		}
		let o = st.current ??= ti();
		return ra({
			immediate: L,
			state: o,
			opening: i,
			geometry: ot,
			trigger: r,
			mask: t,
			inner: n,
			proxy: et,
			scene: I,
			surface: ft,
			radius: u,
			replace: !a && !z,
			popupTint: rn,
			onClosed() {
				st.current = null, te(!1);
			}
		});
	}, [
		M.open,
		M.sub,
		ht,
		M.point,
		q,
		I,
		u,
		ft,
		en,
		D,
		fe,
		z,
		L
	]), K(() => {
		if (M.sub) return;
		let e = ht();
		return () => {
			e && fi(e);
		};
	}, [
		M.sub,
		ht,
		q
	]), K(() => {
		let e = M.trigger.current;
		if (q && M.stacked && e && I?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		M.stacked,
		M.trigger,
		q,
		I
	]), K(() => {
		if (!M.sub || !q || M.open && I?.controllers && !I.error && !ft) return;
		let e = ee.current;
		if (!e) return;
		let t = +!!M.open, n = M.stacked ? {
			dampingRatio: .86,
			response: M.open ? .4 : .25
		} : M.open ? fc : pc, r = he.current, i = M.stacked && M.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (I?.controllers && !I.error && ft && _e.current) {
			let e = !!M.dismissing && !M.open;
			if (!ne() && (e || !M.instant)) return e || h(r, t, n), sc({
				state: r,
				opening: M.open,
				dismissing: e,
				stacked: !!M.stacked,
				geometry: ot,
				scene: I,
				surface: ft,
				mask: _e.current,
				parent: i,
				labels: a,
				row: M.stacked ? M.trigger.current : null,
				radius: u,
				onClosed: () => te(!1)
			});
		}
		let s = performance.now();
		if (M.dismissing && i && a && !ne() && !I?.error) {
			let t = s, n = Math.max(0, Math.min(1, r.value)), c = e.style.transformOrigin;
			e.style.transformOrigin = "50% 30%";
			let l = (t) => {
				let r = v([
					.22,
					.62,
					.34,
					1
				], t);
				e.style.opacity = String(Math.min(1, n * 4) * (1 - r)), e.style.transform = `translateY(${-10 * r}px) scale(${1 - .16 * r})`, a.style.opacity = String((1 - n * .5) * (1 - t)), i.style.scale = String(1 - n * .03125 * (1 - t));
			};
			l(0);
			let u = dt(I, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (E(r, 0), te(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = ot.current;
			if (M.stacked && n && _e.current) {
				oc(i, a, t);
				let { box: r, alpha: o } = ac(t, n, !0, u);
				ft?.setShapes([di(r, u, 0, o)], "stack"), _e.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = tc + (1 - tc) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), _e.current && (_e.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (ne() || M.instant || I?.error || L && !M.stacked) {
			E(r, t), c(), o(), M.open && (ft?.setShapes([], "stack"), _e.current && (_e.current.style.clipPath = "")), M.open || te(!1);
			return;
		}
		h(r, t, n);
		let l = (e) => {
			let t = T(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), M.open && M.stacked && ft?.setShapes([], "stack"), M.open || te(!1), !1);
		};
		c();
		let d = dt(I, l, !0);
		return () => {
			d(), o();
		};
	}, [
		M.open,
		M.instant,
		M.dismissing,
		M.sub,
		M.stacked,
		M.trigger,
		q,
		I,
		ft,
		u
	]);
	let an = M.open && ce.stacked, on = a((e) => {
		if (!e) return;
		ee.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = ge.current;
		if (t) {
			let n = e.offsetTop - au, r = e.offsetTop + e.offsetHeight + au;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		Y(e);
	}, []), { rows: sn, sub: cn } = M;
	if (K(() => {
		if (cn || !M.open) return;
		let e = (e) => {
			let t = ee.current, n = t?.getRootNode(), r = e && (n instanceof Document || n instanceof ShadowRoot) ? n.elementFromPoint(e.x, e.y)?.closest(fl) : null, i = r && r.closest("[data-lg-menu-popup]") === t ? r : null;
			return i && t?.setAttribute("data-lg-pointer", ""), Y(i), i;
		};
		return sn.current = e, () => {
			sn.current === e && (sn.current = null);
		};
	}, [
		M.open,
		cn,
		sn
	]), s(() => {
		if (!M.open) return;
		let e = ee.current;
		if (!e) return;
		let t = () => me(e), n = M.focusOnOpen.current;
		if (M.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? on(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		M.open,
		M.focusOnOpen,
		on
	]), s(() => {
		if (!M.open || M.sub && !M.stacked) return;
		let e = ee.current;
		if (!e) return;
		let t = (t) => {
			let n = t.target;
			if (!(n instanceof Element) || e.contains(n)) return;
			let r = n.closest("[data-lg-menu-popup]");
			r?.dataset.lgMenuTree === M.rootId ? M.stacked && r.contains(M.trigger.current) && M.setOpen(!1, "trigger") : M.sub || M.point === null && M.trigger.current?.contains(n) || M.setOpen(!1);
		}, n = () => {
			!M.sub && !document.hasFocus() && M.setOpen(!1);
		};
		return document.addEventListener("pointerdown", t, !0), window.addEventListener("blur", n), () => {
			document.removeEventListener("pointerdown", t, !0), window.removeEventListener("blur", n);
		};
	}, [M]), s(() => {
		M.open || ($.current = !1, clearTimeout(Z.current), Z.current = void 0, X.current = null, ae.current = null, se.current = {
			text: "",
			at: 0
		}, Y(null), fe(null));
	}, [M.open, fe]), !q) return null;
	let ln = (e) => {
		let t = ee.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = me(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			on(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
		} else {
			switch (ge.current?.hasAttribute("data-lg-upward") ? e.key === "ArrowDown" ? "ArrowUp" : e.key === "ArrowUp" ? "ArrowDown" : e.key : e.key) {
				case "ArrowDown":
					i = r < 0 ? 0 : r + 1;
					break;
				case "ArrowUp":
					i = r < 0 ? n.length - 1 : r - 1;
					break;
				case "Home":
					i = 0;
					break;
				case "End":
					i = n.length - 1;
					break;
				case "Escape":
					e.preventDefault(), e.stopPropagation(), M.setOpen(!1, "trigger");
					return;
				case "ArrowLeft":
				case "ArrowRight":
					if (!M.sub || e.key === "ArrowRight" !== a) return;
					e.preventDefault(), M.setOpen(!1, "trigger");
					return;
				case "Tab":
					M.closeAll();
					return;
				default: {
					if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
					let t = performance.now(), i = se.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > ml || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), on(c));
					return;
				}
			}
			e.preventDefault(), on(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ P("div", {
		...j,
		ref: pt,
		id: M.popupId,
		role: D,
		"aria-labelledby": j["aria-label"] ? void 0 : j["aria-labelledby"] ?? M.triggerId,
		inert: !M.open,
		"data-lg-menu-tree": M.rootId,
		"data-lg-menu-subpanel": M.sub ? "" : void 0,
		"data-lg-menu-covered": an ? "" : void 0,
		"data-lg-menu-stacked": M.stacked ? "" : void 0,
		tabIndex: -1,
		"data-lg-menu-popup": "",
		"data-side": e,
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 50,
			pointerEvents: M.open ? void 0 : "none",
			transformOrigin: M.sub ? void 0 : U === "end" ? "100% 0%" : U === "center" ? "50% 0%" : "0% 0%",
			width: g,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			..._
		},
		onKeyDown: Q(ln, b),
		onPointerMove: Q((e) => {
			if (!M.open || an || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = ae.current;
			ae.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== ee.current) {
				clearTimeout(Z.current), Z.current = void 0, X.current = null;
				return;
			}
			let i = r?.closest(fl) ?? null;
			if (!i && !de && Y(null), !i || i === J) {
				i === J && (clearTimeout(Z.current), Z.current = void 0, X.current = null);
				return;
			}
			if (X.current === i) return;
			let a = () => {
				if (Z.current = void 0, X.current = null, !ie.current) return;
				ee.current?.setAttribute("data-lg-pointer", ""), Y(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== de && fe(e);
			};
			clearTimeout(Z.current), Z.current = void 0, X.current = null;
			let o = ee.current?.getRootNode(), s = de !== null && i.dataset.lgSubmenu !== de && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${de}-popup`) : null;
			s && n && ru(n, t, s.getBoundingClientRect()) ? (X.current = i, Z.current = window.setTimeout(a, pl)) : a();
		}, x),
		onPointerLeave: Q(() => {
			clearTimeout(Z.current), Z.current = void 0, X.current = null, de === null && M.open && ee.current?.matches(":focus-within") !== !1 && (Y(null), ee.current?.focus({ preventScroll: !0 }));
		}, C),
		children: /* @__PURE__ */ P(H, {
			value: ft,
			children: /* @__PURE__ */ F(el, {
				value: pe,
				children: [!M.sub && !M.point && !z && !(!I || I.error) && /* @__PURE__ */ P("div", {
					ref: at,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ F("div", {
					ref: _e,
					inert: an,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						tt.up && /* @__PURE__ */ P("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => ge.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ P("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ P("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ F("div", {
							ref: ge,
							"data-lg-menu-content": "",
							"data-scroll-top": tt.up ? "" : void 0,
							"data-scroll-bottom": tt.down ? "" : void 0,
							onScroll: rt,
							children: [
								/* @__PURE__ */ P(du, { target: an || !M.open ? null : J }),
								M.stacked && /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ F("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => M.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), M.setOpen(!1, "trigger"));
									},
									children: [M.back, /* @__PURE__ */ P("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ P("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ P(hu, {})] }),
								y
							]
						}),
						tt.down && /* @__PURE__ */ P("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => ge.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ P("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ P("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function du({ target: e }) {
	return K(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function fu({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = tl("GlassMenuItem"), S = _n(r, "row"), C = f(null), w = ue(C, y, ul(h)), T = () => {
		if (r) return;
		let t = new Event("select", { cancelable: !0 });
		e?.(t), n && !t.defaultPrevented && x.closeAll();
	}, E = {
		role: l,
		tabIndex: -1,
		"aria-checked": l === "menuitem" ? void 0 : u ?? !1,
		"aria-disabled": r || void 0,
		"aria-current": d ? "page" : void 0,
		"data-lg-menu-item": "",
		onPointerDown: (e) => {
			b.onPointerDown?.(e), S(e);
		},
		"data-lg-menu-destructive": s ? "" : void 0,
		"data-lg-menu-current": d ? "" : void 0,
		"data-lg-tint": p ?? void 0,
		"data-lg-label": m ?? (typeof g == "string" ? g : void 0),
		onClick: Q((e) => {
			r ? e.preventDefault() : e.defaultPrevented || T();
		}, r ? void 0 : _),
		onKeyDown: Q((e) => {
			e.defaultPrevented || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), C.current?.click());
		}, r ? void 0 : v)
	}, D = /* @__PURE__ */ F(N, { children: [
		a !== void 0 && /* @__PURE__ */ P("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: a
		}),
		/* @__PURE__ */ F("span", {
			"data-lg-menu-label": "",
			children: [g, o != null && /* @__PURE__ */ P("span", {
				"data-lg-menu-subtitle": "",
				children: o
			})]
		}),
		c !== void 0 && /* @__PURE__ */ P("span", {
			"data-lg-menu-detail": "",
			children: c
		}),
		l !== "menuitem" && /* @__PURE__ */ P("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: u && /* @__PURE__ */ P("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (h && i(h)) {
		let e = er(ll(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(dl(h), {
			...e,
			ref: w
		}, D);
	}
	return /* @__PURE__ */ P("div", {
		...b,
		...E,
		ref: w,
		children: D
	});
}
function pu(e) {
	return /* @__PURE__ */ P("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function mu(e) {
	return /* @__PURE__ */ P("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function hu(e) {
	return /* @__PURE__ */ P("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function gu({ onOpenChange: t, presentation: n, children: r, ...l }) {
	let u = tl("GlassMenuSubmenu"), p = re(), m = n ?? (ut(p) ? "side" : "stack"), h = o(el), g = c(), _ = f(t);
	K(() => {
		_.current = t;
	}, [t]);
	let v = f(null), y = f(null), b = h?.openSub === g, x = m === "stack", S = e.toArray(r).find((e) => i(e) && e.type === _u)?.props, C = f(!1);
	K(() => {
		!b && C.current && (C.current = !1, v.current?.focus({ preventScroll: !0 }));
	}, [b]);
	let w = f(b);
	s(() => {
		w.current !== b && (w.current = b, _.current?.(b));
	}, [b]);
	let T = a((e, t) => {
		e && (y.current = t === "trigger" ? null : t ?? "none"), C.current = !e && t === "trigger", h?.setOpenSub(e ? g : null, e && x);
	}, [
		h,
		g,
		x
	]), E = d(() => ({
		open: b,
		setOpen: T,
		closeAll: u.closeAll,
		sub: !0,
		rootId: u.rootId,
		stacked: x,
		dismissing: h?.closing,
		back: /* @__PURE__ */ F(N, { children: [S?.icon && /* @__PURE__ */ P("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: S.icon
		}), /* @__PURE__ */ P("span", {
			"data-lg-menu-label": "",
			children: S?.children ?? "Back"
		})] }),
		instant: (h?.swapped ?? !1) || (h?.closing ?? !1),
		triggerId: `${g}-trigger`,
		popupId: `${g}-popup`,
		trigger: v,
		point: null,
		focusOnOpen: y,
		rows: u.rows,
		pressed: u.pressed,
		faceHost: null,
		setFaceHost: () => {}
	}), [
		b,
		T,
		u.rootId,
		u.closeAll,
		u.rows,
		u.pressed,
		h?.swapped,
		h?.closing,
		g,
		S,
		x
	]);
	return /* @__PURE__ */ P("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ P(_c, {
			value: E,
			children: r
		})
	});
}
function _u({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = tl("GlassMenuSubmenuTrigger"), m = _n(i, "row"), h = ue(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ F("div", {
		role: "menuitem",
		tabIndex: -1,
		"aria-haspopup": "menu",
		"aria-expanded": p.open,
		"aria-controls": p.open ? p.popupId : void 0,
		"aria-disabled": i || void 0,
		id: p.triggerId,
		"data-lg-menu-item": "",
		"data-lg-menu-subtrigger": "",
		"data-lg-menu-destructive": n ? "" : void 0,
		"data-lg-menu-stack": p.stacked ? "" : void 0,
		"data-lg-submenu": g,
		"data-lg-menu-open": p.open ? "" : void 0,
		"data-lg-menu-current": s ? "" : void 0,
		"data-lg-tint": a ?? void 0,
		"data-lg-label": o,
		...f,
		ref: h,
		onPointerDown: (e) => {
			f.onPointerDown?.(e), m(e);
		},
		onClick: Q((e) => {
			!i && !e.defaultPrevented && p.setOpen(!p.open, p.stacked ? "panel" : "none");
		}, i ? void 0 : u),
		onKeyDown: Q((e) => {
			if (i || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.setOpen(!0, "first"));
		}, i ? void 0 : d),
		children: [
			e !== void 0 && /* @__PURE__ */ P("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ F("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ P("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ P("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ P("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ P("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function ed({ side: e = "right", offset: t = -5, ...n }) {
	return /* @__PURE__ */ P(su, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var td = .16, nd = (e) => Math.min(1, Math.max(0, e)), rd = (e, t) => Math.max(.01, t + (1 - t) * e), id = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function ad(e, { panel: t, button: n }, r, i, a = !1) {
	let o = rd(e, td), s = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, c = Math.min(r, t.width / 2, t.height / 2), l = i ? aa(t, r, n) : null;
	return ca(t, [
		c,
		c,
		c,
		c
	], l, a).map((t) => ({
		...t,
		rect: id(t.rect, s, o),
		radii: t.radii.map((e) => e * o),
		merge: t.merge * o,
		alpha: nd(e * 2)
	}));
}
var od = (e) => {
	let t = nd((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function sd({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = re(), g = !ut(h), _ = e && !p && !!h?.controllers && !h.error, v = !p && ut(h), y = f(null), b = f(null);
	K(() => {
		let t = o.current;
		if (t && e && p) return t.setAttribute("data-lg-popover-source", ""), () => {
			t.removeAttribute("data-lg-hidden"), t.removeAttribute("data-lg-popover-source"), t.style.removeProperty("--_lg-source-opacity"), h?.requestFrame();
		};
	}, [
		e,
		p,
		o,
		h
	]);
	let x = a(() => {
		b.current = null;
		let e = s.current, t = l.current;
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? ad(1, e, u, !0, g) : [], "callout"), y.current?.(), y.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
	}, [
		c,
		s,
		l,
		r,
		u,
		d,
		g
	]), S = f(x);
	K(() => {
		S.current = x;
	}), K(() => {
		if (_) return () => S.current();
	}, [_]);
	let C = (e) => {
		let n = s.current, i = r.current;
		if (!n || !i) return;
		if (t && e === 1) {
			x();
			return;
		}
		let a = e;
		if (h && c) {
			if (y.current ??= ta(h, c.element), l.current = ad(e, n, u, d, g), c.setShapes(l.current, "callout"), t) {
				let t = b.current ??= _i();
				a = t.push(h, c, e), t.visible || (a = e);
			} else b.current = null;
		}
		if (a === void 0) return;
		let o = rd(a, td), f = ad(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(od(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	lr(t, !1, (e) => {
		let t = n.current;
		if (!t) return;
		if (_) {
			C(e);
			return;
		}
		let r = s.current;
		if (v) {
			$(h, t, {
				transform: e < .5 / 255 || e === 1 ? "" : `scale(${e})`,
				opacity: String(nd(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${rd(e, td)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = rd(e, t.width / (n.width || 1)), o = rd(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = nd(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(nd((e - .3) * 2)) }), $(h, t, {
			transform: e === 1 ? "" : a,
			opacity: String(c)
		});
		let l = o.current;
		p && l && (l.toggleAttribute("data-lg-hidden", c === 1), l.style.setProperty("--_lg-source-opacity", String(1 - c)));
	}, {
		enabled: e,
		movesLayout: !_,
		openResponse: v ? .31 : p ? .43 : .38,
		openDamping: v ? .79 : p ? .74 : .82,
		closeResponse: v ? .345 : p ? void 0 : .62,
		closeDamping: v ? .89 : p ? void 0 : 1,
		waitForGlass: v ? n : void 0,
		onRest: () => {
			t || m();
		}
	});
}
// src/react/popover.tsx
var cd = mo, ld = ho, ud = is, dd = es;
function fd(e) {
	return /* @__PURE__ */ P(pd, { ...e });
}
function pd({ container: e, ...t }) {
	let n = o(B), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? I(/* @__PURE__ */ P(U, {
		value: null,
		children: /* @__PURE__ */ P(md, { ...t })
	}), r) : null;
}
function md({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a, material: c, tint: l, appearance: u, adaptive: d, width: m = 300, maxHeight: g = 1e400, autoFocus: _ = !0, keepMounted: v = !1, ref: y, style: b, children: x, onPointerDownCapture: C, onFocusCapture: w, onKeyDown: D, inset: k, ...A }) {
	let j = k?.along ?? 0, M = k?.margin ?? 8, N = po("GlassPopoverPopup"), I = o(B)?.scene ?? null, L = a ?? (ut(I) ? 24 : 34), { open: R, trigger: z, dismissible: U, setOpen: W } = N, [G, ee] = p(R), [q, te] = p(null), J = f(null), Y = f(null), re = f(null), ie = i && !!I && !I.error, X = f(null), ae = f(null), oe = f(null), Z = f(null), se = ue(Z, N.setFaceHost), { merged: ce, surface: le } = ua({
		pointAt: r && !i ? q : null,
		radius: L,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: ue(J, y),
		held: oe,
		floating: k ? !0 : "popover"
	}), [de] = p(() => /* @__PURE__ */ new Set()), [fe] = p(() => ({
		x: S(),
		y: S()
	})), pe = f(/* @__PURE__ */ new WeakSet()), me = f(!1);
	return R && !G && ee(!0), rn(R && !k), K(() => {
		if (!G) return;
		let a = z.current, o = J.current, s = re.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		te(a), ie && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = fe, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", _ = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), I?.controllers && (r || i || p.has(e)) && (I.glide(e, { translate: m(r, i) }, r || i ? un(`${l.target}:${u.target}`, () => ln([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, v = () => {
			let e = l.value - d, t = u.value - f, n = I?.controllers && l.active ? l.value - l.target : 0, r = I?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, _(o, l.value, u.value, n, r);
				for (let i of de) {
					let a = p.get(i);
					_(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, y = ss(o), b = !0, x, S = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && x && f.left === x.left && f.top === x.top && f.width === x.width && f.height === x.height) return;
			if (x = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = cs(y), m = ls(p, f), _ = p.height - m.y - m.height, S = m.y - 13 - 8 >= Math.min(g, c.offsetHeight), C = e === "auto" ? ut(I) ? m.y > _ ? "top" : "bottom" : S ? "top" : "bottom" : e, w = getComputedStyle(o).direction === "rtl" && (C === "top" || C === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, T = n ?? (i ? 0 : r ? ut(I) ? 14 : 13 : 6), D = Math.min(g, c.offsetHeight), O = {
				width: o.offsetWidth,
				height: D
			}, k = i ? "over" : "beside", A = ou(m, O, C, w, T, j, k, p, M);
			if (!i && (A.side === "left" || A.side === "right") && (A.side === "left" ? m.x : p.width - m.x - m.width) - T - 8 < O.width && (A = ou(m, O, "bottom", w, T, 0, k, p)), !i && (A.side === "top" || A.side === "bottom")) {
				let e = (A.side === "top" ? m.y : _) - T - 8;
				e < D && (A = ou(m, {
					...O,
					height: Math.max(0, e)
				}, A.side, w, T, 0, k, p));
			}
			let N = Math.round(A.left), P = Math.round(A.top), F = m.x + m.width / 2 - N, L = m.y + m.height / 2 - P;
			X.current = {
				panel: {
					x: 0,
					y: 0,
					width: O.width,
					height: A.maxHeight
				},
				button: {
					x: m.x - N,
					y: m.y - P,
					width: m.width,
					height: m.height
				},
				side: A.side
			}, o.style.transformOrigin = i && !ie ? "0px 0px" : `${F}px ${L}px`;
			let R = b && o.style.left !== "" && !ne();
			for (let [e, t] of [[l, N], [u, P]]) R ? e.target !== t && h(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !b && e.active ? (e.value += t - e.target, e.target = t) : E(e, t);
			b = !1, v(), o.dataset.side !== A.side && (o.dataset.side = A.side), s.style.maxHeight = A.maxHeight + "px";
		};
		S();
		let C = performance.now(), w = l.active || u.active ? ta(I, o) : void 0, D = l.active || u.active ? dt(I, (e) => {
			let t = Math.max(0, e - C) / 1e3;
			return C = Math.max(C, e), T(l, t), T(u, t), v(), l.active || u.active ? !0 : (w?.(), !1);
		}, !0) : void 0, k = I?.animate(() => (I.layoutChanged && S(!0), !1), { movesLayout: !1 }), A = () => S(), N = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		N?.observe(a), N?.observe(o), N?.observe(c);
		let P = (e) => {
			O(e) || e.target instanceof Node && o.contains(e.target) || S();
		};
		return window.addEventListener("scroll", P, !0), window.addEventListener("resize", A), () => {
			D?.(), w?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", I?.glide(e, { translate: "" });
			N?.disconnect(), window.removeEventListener("scroll", P, !0), window.removeEventListener("resize", A), ie && (fi(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		I,
		G,
		z,
		t,
		e,
		n,
		r,
		i,
		ie,
		g,
		m,
		j,
		M,
		fe,
		de
	]), K(() => {
		let e = J.current, t = Y.current, n = re.current, r = z.current;
		if (!G || !e || !t || !n || !r) return;
		if (!ie) {
			ae.current && (le?.setShapes([], "morph"), ae.current = null, $(I, t, null), $(I, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = R && me.current && !ae.current;
		return $(I, e, null), $(I, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", ra({
			state: ae.current ??= ti(),
			opening: R,
			geometry: X,
			trigger: r,
			mask: t,
			inner: n,
			proxy: Z,
			scene: I,
			surface: le,
			radius: L,
			replace: !0,
			immediate: i,
			onClosed() {
				ae.current = null, ee(!1);
			}
		});
	}, [
		R,
		G,
		z,
		ie,
		I,
		le,
		L
	]), sd({
		enabled: G && !ie,
		open: R,
		panel: J,
		mask: Y,
		inner: re,
		trigger: z,
		geometry: X,
		surface: le,
		held: oe,
		radius: L,
		arrow: r,
		replace: i,
		onClosed: () => ee(!1)
	}), K(() => {
		let e = J.current;
		R && !me.current && _ && e && (so(e)[0] ?? e).focus({ preventScroll: !0 }), !R && me.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && z.current?.focus({ preventScroll: !0 }), me.current = R;
	}, [
		R,
		_,
		z
	]), s(() => {
		if (!R || !U) return;
		let e = (e) => {
			!(e.target instanceof Node) || pe.current.has(e) || z.current?.contains(e.target) || J.current?.contains(e.target) || W(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), W(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		R,
		U,
		W,
		z
	]), !G && !v ? null : /* @__PURE__ */ P("div", {
		...A,
		ref: ce,
		role: N.role,
		id: N.popupId,
		"aria-labelledby": A["aria-labelledby"] ?? (!A["aria-label"] && N.hasTitle ? N.titleId : void 0),
		tabIndex: -1,
		inert: !R,
		hidden: !G || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: L,
			...b
		},
		onKeyDown: (e) => {
			D?.(e), R && U && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), W(!1));
		},
		onPointerDownCapture: (e) => {
			pe.current.add(e.nativeEvent), C?.(e);
		},
		onFocusCapture: (e) => {
			pe.current.add(e.nativeEvent), w?.(e);
		},
		children: /* @__PURE__ */ F(H, {
			value: le,
			children: [ie && /* @__PURE__ */ P("div", {
				ref: se,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ P(V, {
				value: de,
				children: /* @__PURE__ */ P("div", {
					"data-lg-popover-clip": "",
					ref: Y,
					children: /* @__PURE__ */ P("div", {
						"data-lg-popover-scroll": "",
						ref: re,
						children: /* @__PURE__ */ P("div", {
							"data-lg-popover-content": "",
							children: /* @__PURE__ */ P(nn, {
								value: !0,
								children: x
							})
						})
					})
				})
			})]
		})
	});
}
// src/react/action-sheet.tsx
var hd = mo, gd = ho, _d = es, ef = ts;
function tf({ radius: e, width: t, children: n, ...r }) {
	let i = po("GlassActionSheetPopup"), a = ut(re()), [o, s] = p(!0);
	if (K(() => {
		i.open && s(!!i.trigger.current);
	}, [i.open, i.trigger]), !a && o) {
		let { solid: i, lowerRadius: a, backdrop: o, contained: s, ...c } = r;
		return /* @__PURE__ */ P(fd, {
			...c,
			"data-lg-action-sheet": "",
			radius: e,
			width: t ?? 240,
			children: n
		});
	}
	return /* @__PURE__ */ P(go, {
		...r,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e ?? 30,
		width: t ?? 380,
		children: n
	});
}
function nf({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ P(rs, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/edit-menu.tsx
var rf = 15, af = 16, of = n(null);
function sf({ open: e, ...t }) {
	let n = o(B)?.root ?? (typeof document > "u" ? null : document.body);
	return !e || !n ? null : I(/* @__PURE__ */ P(U, {
		value: null,
		children: /* @__PURE__ */ P(cf, { ...t })
	}), n);
}
function cf({ onOpenChange: e, at: t, ref: n, style: r, children: i, ...a }) {
	let [o, c] = p(null), l = ue(c, n), u = f(e);
	K(() => {
		u.current = e;
	});
	let { x: d, y: m, width: h = 0, height: g = 0 } = t;
	return K(() => {
		if (!o) return;
		let e = cs(ss(o)), t = ls(e, {
			left: d,
			top: m,
			width: h,
			height: g
		}), n = t.x + t.width / 2 - o.offsetWidth / 2, r = t.y - rf - o.offsetHeight;
		o.style.left = `${Math.max(af, Math.min(n, e.width - af - o.offsetWidth))}px`, o.style.top = `${r >= af ? r : t.y + t.height + rf}px`;
	}, [
		o,
		d,
		m,
		h,
		g,
		i
	]), s(() => {
		if (!o) return;
		let e = (e) => {
			e.target instanceof Node && o.contains(e.target) || u.current?.(!1);
		}, t = (e) => {
			e.key === "Escape" && !e.defaultPrevented && u.current?.(!1);
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("keydown", t);
		};
	}, [o]), /* @__PURE__ */ P(tr, {
		floating: !0,
		role: "toolbar",
		"aria-label": "Edit",
		...a,
		ref: l,
		radius: "capsule",
		"data-lg-edit-menu": "",
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 47,
			...r
		},
		children: /* @__PURE__ */ P(of, {
			value: () => e?.(!1),
			children: i
		})
	});
}
function lf({ onSelect: e, onClick: t, onPointerDown: n, ...r }) {
	let i = o(of);
	return /* @__PURE__ */ P(hn, {
		type: "button",
		...r,
		"data-lg-edit-item": "",
		onMouseDown: (e) => e.preventDefault(),
		onPointerDown: n,
		onClick: (n) => {
			t?.(n), n.defaultPrevented || (e?.(), i?.());
		}
	});
}
// src/react/wheel.tsx
var uf = 32, df = 6, ff = 60, pf = 120, mf = (e, t) => (e % t + t) % t;
function hf({ label: e, count: t, value: n, onValueChange: r, text: i, round: a, radius: o, style: s }) {
	let c = a ? ff : 1, l = (a ? Math.floor(c / 2) * t : 0) + n, [u, d] = p(l), m = f(null), h = f(void 0), g = f(!1), _ = o * 2, v = () => {
		let e = m.current;
		if (e) for (let t of e.querySelectorAll("[data-lg-wheel-row]")) {
			let n = Number(t.dataset.index) * uf - e.scrollTop, r = n / o, i = Math.abs(r) < 1.5;
			if (t.style.visibility = i ? "" : "hidden", !i) continue;
			let a = Math.max(0, 1 - Math.abs(n) / uf), s = .92 + .08 * a;
			t.style.transform = `translateY(${o * Math.sin(r) - n}px) scale(${s},${s * Math.cos(r)})`, t.style.opacity = String(a > .5 ? 1 : .42 * Math.cos(r));
		}
	};
	K(() => {
		let e = m.current;
		e && ((mf(Math.round(e.scrollTop / uf), t) !== n || e.scrollTop === 0) && (e.scrollTop = l * uf), d(Math.round(e.scrollTop / uf)));
	}, [
		n,
		t,
		l
	]), K(v), K(() => () => window.clearTimeout(h.current), []);
	let y = t * c - 1, b = (e) => m.current?.scrollTo({
		top: e * uf,
		behavior: ne() ? "auto" : "smooth"
	}), x = () => {
		window.clearTimeout(h.current), h.current = window.setTimeout(() => {
			let e = m.current;
			if (!e || g.current) return;
			let i = Math.min(y, Math.max(0, Math.round(e.scrollTop / uf)));
			if (Math.abs(e.scrollTop - i * uf) > .75) return b(i);
			let o = mf(i, t);
			a && (e.scrollTop = (Math.floor(c / 2) * t + o) * uf), o !== n && r(o);
		}, pf);
	}, S = () => {
		let e = m.current;
		e && (d(Math.round(e.scrollTop / uf)), v(), x());
	}, C = (e) => {
		g.current = e, e || x();
	}, w = (e) => {
		let i = a ? mf(n + e, t) : Math.min(t - 1, Math.max(0, n + e));
		i !== n && r(i);
	}, T = Math.max(0, u - df), E = Array.from({ length: Math.max(0, Math.min(y, u + df) - T + 1) }, (e, t) => T + t);
	return /* @__PURE__ */ P("div", {
		ref: m,
		"data-lg-wheel": "",
		role: "spinbutton",
		tabIndex: 0,
		"aria-label": e,
		"aria-valuemin": 0,
		"aria-valuemax": t - 1,
		"aria-valuenow": n,
		"aria-valuetext": i(n),
		style: {
			height: _,
			...s
		},
		onScroll: S,
		onTouchStart: () => C(!0),
		onTouchEnd: () => C(!1),
		onTouchCancel: () => C(!1),
		onKeyDown: (e) => {
			let t = {
				ArrowUp: -1,
				ArrowDown: 1,
				PageUp: -5,
				PageDown: 5
			}[e.key];
			t && (e.preventDefault(), w(t));
		},
		children: /* @__PURE__ */ P("div", {
			"aria-hidden": "true",
			style: {
				position: "relative",
				height: (y + 1) * uf + _ - uf
			},
			children: E.map((e) => /* @__PURE__ */ P("div", {
				"data-lg-wheel-row": "",
				"data-index": e,
				style: {
					top: e * uf + (_ - uf) / 2,
					height: uf,
					lineHeight: `${uf}px`
				},
				onClick: () => b(e),
				children: i(mf(e, t))
			}, e))
		})
	});
}
// src/react/date-picker.tsx
var gf = (e, t) => new Date(e, t + 1, 0).getDate(), _f = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), ep = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function tp(e) {
	try {
		let t = new Intl.Locale(e ?? new Intl.DateTimeFormat().resolvedOptions().locale);
		return ((t.getWeekInfo?.() ?? t.weekInfo)?.firstDay ?? 7) % 7;
	} catch {
		return 0;
	}
}
function np(e, t, n) {
	let r = (new Date(e, t, 1).getDay() - n + 7) % 7, i = [...Array.from({ length: r }, () => null), ...Array.from({ length: gf(e, t) }, (e, t) => t + 1)];
	for (; i.length % 7;) i.push(null);
	return Array.from({ length: i.length / 7 }, (e, t) => i.slice(t * 7, t * 7 + 7));
}
function rp(e) {
	let [t, n] = p(!1);
	return /* @__PURE__ */ P(mo, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ P(ip, { ...e })
	});
}
function ip({ value: e, defaultValue: t, onValueChange: n, mode: r = "date", min: i, max: a, locale: o, disabled: s, name: c, material: l, appearance: u, ref: f, ...m }) {
	let h = po("GlassDatePicker"), g = R(), [_] = p(() => t ?? /* @__PURE__ */ new Date()), [v, y] = fe(e, _, (e) => {
		n?.(e), g?.("selection");
	}), [b, x] = p(r === "time" ? "time" : "date"), S = ue(h.trigger, f), C = d(() => ({
		date: new Intl.DateTimeFormat(o, {
			day: "numeric",
			month: "short",
			year: "numeric"
		}),
		time: new Intl.DateTimeFormat(o, {
			hour: "numeric",
			minute: "2-digit"
		})
	}), [o]), w = (e) => {
		let t = Math.min(a?.getTime() ?? 1e400, Math.max(i?.getTime() ?? -1e400, e.getTime()));
		t !== v.getTime() && y(new Date(t));
	}, T = r === "date-time" ? ["date", "time"] : [r];
	return /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ F("div", {
		role: "group",
		...m,
		ref: S,
		"data-lg-date-picker": "",
		children: [T.map((e) => /* @__PURE__ */ P("button", {
			type: "button",
			disabled: s,
			"aria-haspopup": "dialog",
			"aria-expanded": h.open && b === e,
			onClick: () => {
				h.setOpen(!(h.open && b === e)), x(e);
			},
			children: /* @__PURE__ */ P("span", {
				suppressHydrationWarning: !0,
				children: C[e].format(v)
			})
		}, e)), c && /* @__PURE__ */ P("input", {
			type: "hidden",
			name: c,
			value: v.toISOString(),
			suppressHydrationWarning: !0
		})]
	}), /* @__PURE__ */ P(pd, {
		"data-lg-date-panel": b,
		"aria-label": b === "date" ? "Date" : "Time",
		width: b === "date" ? 320 : 232,
		side: "bottom",
		align: "start",
		offset: 9,
		inset: {
			along: -4,
			margin: 16
		},
		arrow: !1,
		material: l,
		appearance: u,
		children: b === "date" ? /* @__PURE__ */ P(op, {
			date: v,
			pick: w,
			min: i,
			max: a,
			locale: o
		}) : /* @__PURE__ */ P(sp, {
			date: v,
			pick: w,
			locale: o,
			format: C.time
		})
	})] });
}
var ap = ({ d: e, size: t }) => /* @__PURE__ */ P("svg", {
	viewBox: "0 0 24 24",
	width: t,
	height: t,
	fill: "none",
	stroke: "currentColor",
	"aria-hidden": "true",
	children: /* @__PURE__ */ P("path", {
		d: e,
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
});
function op({ date: e, pick: t, min: n, max: r, locale: i }) {
	let [a, o] = p({
		year: e.getFullYear(),
		month: e.getMonth()
	}), [s, c] = p(!1), l = f(null), u = f(!1), { year: m, month: h } = a, g = d(() => {
		let e = (e) => new Intl.DateTimeFormat(i, e), t = tp(i), n = e({ weekday: "short" }), r = e({ weekday: "long" }), a = e({ month: "long" });
		return {
			first: t,
			weekdays: Array.from({ length: 7 }, (e, i) => {
				let a = new Date(2024, 0, 7 + t + i);
				return {
					short: n.format(a),
					long: r.format(a)
				};
			}),
			months: Array.from({ length: 12 }, (e, t) => a.format(new Date(2024, t, 1))),
			title: e({
				month: "long",
				year: "numeric"
			}),
			full: e({ dateStyle: "full" })
		};
	}, [i]), _ = (t, n = h, r = m) => new Date(r, n, t, e.getHours(), e.getMinutes(), e.getSeconds()), v = (e) => (!n || ep(e) >= ep(n)) && (!r || ep(e) <= ep(r)), y = (e) => {
		let t = new Date(m, h + e, 1);
		o({
			year: t.getFullYear(),
			month: t.getMonth()
		});
	};
	K(() => {
		u.current && (u.current = !1, l.current?.querySelector("[aria-pressed=true]")?.focus({ preventScroll: !0 }));
	});
	let b = (e) => {
		let n = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, r = {
			ArrowLeft: -n,
			ArrowRight: n,
			ArrowUp: -7,
			ArrowDown: 7
		}[e.key], i = Number(e.target.dataset.day);
		if (!r || !i) return;
		e.preventDefault();
		let a = _(i + r);
		v(a) && (u.current = !0, o({
			year: a.getFullYear(),
			month: a.getMonth()
		}), t(a));
	}, x = /* @__PURE__ */ new Date(), S = np(m, h, g.first), C = e.getFullYear() === m && e.getMonth() === h;
	return /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ F("div", {
		"data-lg-calendar-head": "",
		children: [/* @__PURE__ */ F("button", {
			type: "button",
			"data-lg-calendar-title": "",
			"aria-expanded": s,
			onClick: () => c(!s),
			children: [/* @__PURE__ */ P("span", {
				"aria-live": "polite",
				children: g.title.format(new Date(m, h, 1))
			}), /* @__PURE__ */ P(ap, {
				size: 16,
				d: s ? "m4 8.5 8 8 8-8" : "m8.5 4 8 8-8 8"
			})]
		}), !s && /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ P("button", {
			type: "button",
			"aria-label": "Previous month",
			onClick: () => y(-1),
			children: /* @__PURE__ */ P(ap, {
				size: 24,
				d: "M15.8 4 8 12l7.8 8"
			})
		}), /* @__PURE__ */ P("button", {
			type: "button",
			"aria-label": "Next month",
			onClick: () => y(1),
			children: /* @__PURE__ */ P(ap, {
				size: 24,
				d: "M8.2 4 16 12l-7.8 8"
			})
		})] })]
	}), s ? /* @__PURE__ */ F("div", {
		"data-lg-wheels": "",
		children: [/* @__PURE__ */ P(hf, {
			label: "Month",
			round: !0,
			count: 12,
			value: h,
			radius: 86,
			text: (e) => g.months[e],
			style: {
				width: 138,
				textAlign: "start",
				paddingInlineStart: 22
			},
			onValueChange: (n) => {
				o({
					year: m,
					month: n
				}), t(_(Math.min(e.getDate(), gf(m, n)), n));
			}
		}), /* @__PURE__ */ P(hf, {
			label: "Year",
			count: 9999,
			value: m - 1,
			radius: 86,
			text: (e) => String(e + 1),
			style: { width: 118 },
			onValueChange: (n) => {
				o({
					year: n + 1,
					month: h
				}), t(_(Math.min(e.getDate(), gf(n + 1, h)), h, n + 1));
			}
		})]
	}) : /* @__PURE__ */ F("div", {
		ref: l,
		"data-lg-calendar": "",
		"data-weeks": S.length,
		onKeyDown: b,
		children: [g.weekdays.map(({ short: e, long: t }) => /* @__PURE__ */ P("abbr", {
			title: t,
			children: e
		}, t)), S.flat().map((n, r) => {
			if (n === null) return /* @__PURE__ */ P("span", {}, `empty${r}`);
			let i = _(n), a = _f(i, e);
			return /* @__PURE__ */ P("button", {
				type: "button",
				"data-day": n,
				"aria-label": g.full.format(i),
				"aria-pressed": a,
				"aria-current": _f(i, x) ? "date" : void 0,
				disabled: !v(i),
				tabIndex: a || !C && n === 1 ? 0 : -1,
				onClick: () => t(i),
				children: n
			}, n);
		})]
	})] });
}
function sp({ date: e, pick: t, locale: n, format: r }) {
	let i = r.resolvedOptions().hour12 === !0, a = e.getHours(), o = e.getMinutes(), s = (t, n) => new Date(e.getFullYear(), e.getMonth(), e.getDate(), t, n, e.getSeconds()), c = d(() => [9, 15].map((e) => new Intl.DateTimeFormat(n, {
		hour: "numeric",
		hour12: !0
	}).formatToParts(new Date(2024, 0, 1, e)).find((e) => e.type === "dayPeriod")?.value ?? (e < 12 ? "AM" : "PM")), [n]), l = i ? 60 : 73;
	return /* @__PURE__ */ F("div", {
		"data-lg-wheels": "",
		children: [
			/* @__PURE__ */ P(hf, {
				label: "Hours",
				round: !0,
				radius: 72,
				style: { width: l },
				count: i ? 12 : 24,
				value: i ? a % 12 : a,
				text: (e) => String(i ? e || 12 : e).padStart(i ? 1 : 2, "0"),
				onValueChange: (e) => t(s(i ? e + (a >= 12 ? 12 : 0) : e, o))
			}),
			/* @__PURE__ */ P(hf, {
				label: "Minutes",
				round: !0,
				radius: 72,
				style: { width: l },
				count: 60,
				value: o,
				text: (e) => String(e).padStart(2, "0"),
				onValueChange: (e) => t(s(a, e))
			}),
			i && /* @__PURE__ */ P(hf, {
				label: "AM or PM",
				radius: 72,
				style: { width: l },
				count: 2,
				value: +(a >= 12),
				text: (e) => c[e],
				onValueChange: (e) => t(s(a % 12 + e * 12, o))
			})
		]
	});
}
// src/react/search-ring.ts
function cp(e, t) {
	let n = Math.min(e, t) / 2;
	if (n <= 0) return "";
	let r = Math.min(.8125, e / (2 * n) - 1), i = r * Math.PI / 4, a = n * (1 + r), o = n * (1 - Math.sin(i)), s = n * (1 - Math.cos(i)), c = n * (1 - Math.tan(i / 2)), l = (a + 2 * c) / 3, u = `A${n} ${n} 0 0 1`;
	return [
		`M${a} 0 H${e - a}`,
		`C${e - l} 0 ${e - c} 0 ${e - o} ${s}`,
		`${u} ${e} ${n} V${t - n} ${u} ${e - o} ${t - s}`,
		`C${e - c} ${t} ${e - l} ${t} ${e - a} ${t}`,
		`H${a} C${l} ${t} ${c} ${t} ${o} ${t - s}`,
		`${u} 0 ${t - n} V${n} ${u} ${o} ${s}`,
		`C${c} 0 ${l} 0 ${a} 0 Z`
	].join(" ");
}
function lp(e, t, n) {
	let r = cp(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function up({ path: e }) {
	return /* @__PURE__ */ P("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ P("path", { d: e })
	});
}
var dp = "M6 6l12 12M6 18 18 6";
function fp({ open: e, ring: t, end: n }) {
	let r = re(), i = X(), a = f(null), o = f(S(Number(e))), s = f([]);
	K(() => {
		s.current = [];
	}, [i, t]);
	let c = me(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? E(u, l) : u.target !== l && h(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = T(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let m = p / 2, g = p + (f - p) * Math.max(0, u.value), _ = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - g, v = !1;
		if (a.current && r) {
			let e = s.current, { next: n, shown: i } = r.frameOf(c.element), o = e.at(-1);
			(r.reducedMotion || o?.height !== p) && (e.length = 0), e.length && o?.width === g && o.x === _ || e.push({
				frame: n,
				at: t,
				width: g,
				height: p,
				x: _
			});
			let l = function(e, t, n) {
				for (; e[1] && (e[1].frame <= t || n - e[1].at > 250);) e.shift();
				return e[0];
			}(e, i, t);
			v = e.length > 1, lp(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
		}
		return e && !d ? {
			shapes: [],
			moving: v
		} : {
			moving: d || v,
			shapes: [{
				role: "body",
				rect: {
					x: _,
					y: 0,
					width: g,
					height: p
				},
				radii: [
					m,
					m,
					m,
					m
				],
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			}]
		};
	}, "still");
	return K(() => {
		(o.current.target !== Number(e) || t && !a.current?.style.clipPath) && c();
	}, [
		c,
		e,
		t
	]), t ? /* @__PURE__ */ F("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ P("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ P("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ P("path", { strokeWidth: "3" })
		]
	}) : null;
}
function pp({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = fe(n, r, i), b = f(null), x = ue(b, o), S = f(null), [C, w] = fe(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ P(up, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ F(tr, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ P(fp, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ P(hn, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ P(up, { path: dp }) : D
			}) : !s && D,
			/* @__PURE__ */ P("input", {
				tabIndex: T ? void 0 : -1,
				"aria-hidden": !T || void 0,
				ref: x,
				type: s ? "text" : "search",
				enterKeyHint: s ? "send" : "search",
				"aria-label": e,
				placeholder: t ?? e,
				disabled: a,
				value: v,
				onChange: (e) => y(e.currentTarget.value),
				onKeyDown: (e) => {
					e.nativeEvent.isComposing || (s && e.key === "Enter" && (e.preventDefault(), k()), !s && (v || l) && e.key === "Escape" && (e.preventDefault(), v ? O() : E()));
				}
			}),
			s ? /* @__PURE__ */ P(hn, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ P(up, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ P(hn, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ P(up, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : dp })
			})
		]
	});
}
function mp(e) {
	return /* @__PURE__ */ P(pp, {
		label: "Search",
		...e
	});
}
function hp(e) {
	return /* @__PURE__ */ P(pp, {
		label: "Message",
		...e
	});
}
function gp({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ F(tr, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ P("output", { children: e }),
			t && /* @__PURE__ */ P(hn, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ P(hn, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ P(up, { path: dp })
			})
		]
	});
}
// src/react/highlight.tsx
function _p({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ie(), a = X(), o = d(() => i?.createHighlightMachine({ reducedMotion: ne }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
		r,
		i,
		a
	]), u = Array.isArray(t) ? t.join(",") : t, f = d(() => {
		if (t !== void 0) return t;
		if (!e || !i) return "capsule";
		let n = i.computedRadii(getComputedStyle(e), e.offsetWidth, e.offsetHeight);
		return n.some((e) => e > 0) ? n : "capsule";
	}, [
		u,
		e,
		i
	]), p = me(a, `highlight${c()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? ot(e, a.element) : null, e);
		let s = o.advance(r);
		return {
			shapes: i.highlightShapes(s, f, l, n ? a : null),
			moving: s.moving
		};
	}, "layout");
	return s(() => {
		p();
	}, [
		p,
		e,
		f,
		n,
		l
	]), null;
}
// src/react/segmented-context.ts
var em = n(null), tm = "[data-lg-segment]";
function nm(e, t, n) {
	if (e.defaultPrevented || !t) return;
	let r = [...t.querySelectorAll(tm)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === t), i = r.findIndex((e) => e === document.activeElement);
	if (i < 0) return;
	let a = getComputedStyle(t).direction === "rtl", o;
	switch (e.key) {
		case "ArrowRight":
			o = i + (a ? -1 : 1);
			break;
		case "ArrowLeft":
			o = i + (a ? 1 : -1);
			break;
		case "ArrowDown":
			o = i + 1;
			break;
		case "ArrowUp":
			o = i - 1;
			break;
		case "Home":
			o = 0;
			break;
		case "End":
			o = r.length - 1;
			break;
		default: return;
	}
	e.preventDefault();
	let s = r[(o + r.length) % r.length];
	if (!s) return;
	s.focus();
	let c = s.dataset.value;
	c !== void 0 && n(c);
}
// src/react/segmented-touch.tsx
var rm = .065, im = .085;
function am({ value: e, onValueChange: t, kind: n = "tabs", disabled: r = !1, appearance: i, name: o, ref: s, children: c, onPointerDown: l, onPointerMove: u, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, ...v }) {
	let y = re(), b = ie(), x = R(), [S, C] = p(null), w = ue(C, s), T = f(null), [E, D] = p({
		lensHeight: 48,
		overhang: 46
	}), { ref: O, surface: k } = oe({
		radius: "capsule",
		material: "clear",
		tint: null,
		appearance: i,
		body: !1,
		lensHeight: E.lensHeight,
		overhang: E.overhang
	}), A = f(null), j = f(null), M = f(null), I = te(), L = f(null), z = f(1), B = f(null), V = f(e);
	K(() => {
		V.current = e;
	}, [e]);
	let H = a((e) => {
		e !== V.current && (t?.(e), x?.("selection"));
	}, [t, x]), U = me(k, "lens", (e, t) => {
		let n = A.current;
		if (!n || !b) return {
			shapes: [],
			moving: !1
		};
		let r = n.advance(t, e), i = r.moving && L.current ? L.current : r.lens;
		L.current = r.lens;
		let a = +!r.raised;
		ne() ? z.current = a : z.current += (a - z.current) * (1 - Math.exp(-t / (a ? im : rm))), Math.abs(a - z.current) < .004 && (z.current = a);
		let o = n.touching ? S?.querySelectorAll("[data-lg-segment]")[r.highlighted] ?? null : null;
		B.current !== o && (B.current?.removeAttribute("data-lg-held"), o?.setAttribute("data-lg-held", ""), B.current = o);
		let s = T.current;
		return s && (s.style.width = `${i.width}px`, s.style.height = `${i.height}px`, s.style.setProperty("--_lg-r", `${i.height / 2}px`), s.style.translate = `${i.x}px ${i.y}px`, s.style.opacity = V.current === null ? "0" : String(z.current)), at(y, S, [], !r.moving && z.current === 1 && i.width > 0), {
			shapes: b.liftedShapes(r),
			moving: r.moving || z.current !== a
		};
	}, "still"), W = a(() => {
		if (!S || !b) return null;
		let e = [...S.querySelectorAll(tm)].filter((e) => e.closest("[data-lg-segmented]") === S), t = {
			bar: {
				x: 0,
				y: 0,
				width: S.offsetWidth,
				height: S.offsetHeight
			},
			segments: e.map((e) => ot(e, S)),
			disabled: e.map((e) => e.disabled),
			dpr: window.devicePixelRatio || 1
		}, n = e.map((e) => e.dataset.value ?? "");
		j.current = {
			layout: t,
			values: n
		};
		let r = Math.max(0, n.indexOf(V.current ?? ""));
		A.current ? A.current.layout(t) : A.current = b.createLensMachine(t, r, {
			reducedMotion: ne,
			profile: "segmented"
		});
		let i = b.lensRoom(t, "segmented");
		return D((e) => e.lensHeight === i.lensHeight && e.overhang === i.overhang ? e : i), U(), A.current;
	}, [
		S,
		b,
		U
	]);
	K(() => {
		if (!S || (W(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => W()), t = () => {
			e.disconnect(), e.observe(S);
			for (let t of S.querySelectorAll(tm)) e.observe(t);
		};
		t();
		let n = new MutationObserver(() => {
			t(), W();
		});
		return n.observe(S, {
			childList: !0,
			subtree: !0,
			attributeFilter: ["disabled", "data-value"]
		}), () => {
			e.disconnect(), n.disconnect();
		};
	}, [S, W]), K(() => {
		let t = A.current, n = j.current?.values.indexOf(e ?? "") ?? -1;
		t && n >= 0 && n !== t.selected && t.select(n), U();
	}, [e, U]);
	let G = (e) => {
		let t = r ? null : W(), n = j.current?.layout;
		if (!t || !n) return !1;
		let i = om(n, e.x);
		return i < 0 || n.disabled?.[i] ? !1 : (t.press(i, e), U(), !0);
	}, q = (e) => {
		A.current?.move(e), U();
	}, J = (e) => {
		let t = A.current;
		if (!t?.touching) return;
		let n = j.current?.values[t.release(e)];
		e && (n !== void 0 && H(n), I.mark()), U();
	};
	K(() => {
		r && A.current?.touching && (M.current = null, A.current.release(!1), U());
	}, [r, U]);
	let Y = ct(y, S, {
		down: G,
		move: q,
		up(e, t) {
			e && t && q(t), J(e);
		}
	}, !r), X = d(() => ({
		value: e,
		kind: n,
		disabled: r,
		select: H,
		consumeClick: I.consume
	}), [
		e,
		n,
		r,
		H,
		I
	]);
	K(() => {
		let e = [...S?.querySelectorAll("[data-lg-segment]") ?? []];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let ae = (e) => (t) => {
		t.pointerId === M.current && (e && S && q(st(t, S)), M.current = null, J(e || t.isTrusted && !!A.current?.dragging));
	};
	return /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ F("div", {
		...v,
		ref: w,
		role: n === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": r || void 0,
		"data-lg-segmented": "",
		"data-lg-solid": "",
		onKeyDown: Q((e) => nm(e, S, H), _),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !S || M.current !== null && M.current !== e.pointerId || Y && e.pointerType === "touch" || G(st(e, S)) && (M.current = e.pointerId, ee(S, e.pointerId));
		}, l),
		onPointerMove: Q((e) => {
			S && e.pointerId === M.current && q(st(e, S));
		}, u),
		onPointerUp: Q(ae(!0), m),
		onPointerCancel: Q(ae(!1), h),
		onLostPointerCapture: Q(ae(!1), g),
		children: [
			/* @__PURE__ */ P("span", {
				ref: T,
				"aria-hidden": "true",
				"data-lg-segment-face": ""
			}),
			/* @__PURE__ */ P(em, {
				value: X,
				children: c
			}),
			/* @__PURE__ */ P("span", {
				ref: O,
				"aria-hidden": "true",
				"data-lg-thumb-stage": ""
			})
		]
	}), n === "radio" && o !== void 0 && /* @__PURE__ */ P("input", {
		type: "hidden",
		name: o,
		value: e ?? ""
	})] });
}
function om(e, t) {
	let n = -1, r = 1e400;
	return e.segments.forEach((e, i) => {
		let a = Math.abs(e.x + e.width / 2 - t);
		a < r && ([n, r] = [i, a]);
	}), n;
}
// src/react/segmented.tsx
var sm = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function cm({ value: e, defaultValue: t = null, onValueChange: n, ...r }) {
	let i = re(), [a, o] = fe(e, t, (e) => {
		e !== null && n?.(e);
	}), s = i !== null && !ut(i) && !r.floating && [
		r.material,
		r.tint,
		r.radius,
		r.segmentRadius
	].every((e) => e == null) ? am : lm;
	return /* @__PURE__ */ P(s, {
		...r,
		value: a,
		onValueChange: o
	});
}
function lm({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: T, onPointerCancel: E, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let j = re(), M = "data-lg-tabbar" in A, I = ie(), L = R(), [z, B] = fe(e, t, (e) => {
		e !== null && (n?.(e), L?.("selection"));
	}), [V, U] = p(0), [W, G] = p(0), q = g && (s ?? j?.material) === "regular", { ref: J, surface: Y, element: X } = oe({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: V,
		overhang: W,
		body: !0,
		floating: g && !q,
		appearance: _,
		steady: !!k
	}), ae = ue(J, y), Z = f(void 0), se = f(g), ce = f(null), le = f(null), de = f([]), pe = f(null), he = f(null), ge = f(null), _e = te(), et = f(z);
	K(() => {
		et.current = z;
	}, [z]);
	let tt = me(Y, "lens", (e, t) => {
		let n = ce.current, r = le.current?.layout;
		if (!n || !r || !I) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = I.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: M,
			selectionColor: Z.current
		}), o = k?.current?.(a, r.bar, de.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), nt = a(() => {
		if (!X) return null;
		let e = [...X.querySelectorAll(tm)].filter((e) => e.closest("[data-lg-segmented]") === X), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: X.offsetWidth,
					height: X.offsetHeight
				},
				segments: e.map((e) => ot(e, X)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return le.current = t, t;
	}, [X]), rt = a(() => {
		let e = nt();
		if (!e || !I || !X) return null;
		let t = Math.max(0, e.values.indexOf(et.current ?? ""));
		Z.current = I.resolveColor("var(--_lg-selection, #0091ff)", X) ?? void 0;
		let n = M ? Math.max(4, (Number.parseFloat(getComputedStyle(X).paddingInlineStart) || 8) - 4) : 0, r = M ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = M && de.current.length === 1 != (r.segments.length === 1);
		de.current = r.segments, !ce.current || se.current !== g ? (se.current = g, ce.current = I.createLensMachine(r, t, {
			reducedMotion: ne,
			profile: g ? "tabBar" : "segmented"
		})) : (ce.current.layout(r), i ? ce.current.select(t, !1) : et.current !== null && t !== ce.current.selected && ce.current.select(t, !k?.current));
		let a = I.lensRoom(r, g ? "tabBar" : "segmented");
		return U(a.lensHeight), G(a.overhang), tt(), ce.current;
	}, [
		X,
		nt,
		tt,
		I,
		g,
		k,
		M
	]);
	K(() => {
		if (!X) return;
		rt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => rt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(X);
				for (let t of X.querySelectorAll(tm)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), rt();
		});
		n.observe(X, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			if (!I) return;
			let e = I.resolveColor("var(--_lg-selection, #0091ff)", X) ?? void 0;
			String(e) !== String(Z.current) && (Z.current = e, tt());
		});
		r.observe(X, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		});
		for (let e = X.parentElement; e; e = e.parentElement) r.observe(e, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-behind"
			]
		});
		return () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		X,
		rt,
		I,
		tt
	]), K(() => {
		let e = ce.current, t = le.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(z ?? "");
		n >= 0 && n !== e.selected && (e.select(n), tt());
	}, [z, tt]);
	let it = (e) => {
		let t = le.current?.values[e];
		t !== void 0 && B(t);
	}, at = (e) => {
		let t = le.current?.layout;
		return t ? t.segments.findIndex((n) => sm({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, $ = (e) => {
		let t = le.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = at(e);
		if (n < 0) {
			let r = 1e400;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, lt = (e) => {
		if (i) return !1;
		let t = rt(), n = t && M ? w(de.current, e.x) : $(e);
		return n === null || n < 0 || le.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), tt(), !0) : (pe.current = n, !0);
	}, ut = (e) => {
		ge.current !== e && (ge.current = e, ce.current?.hover(e), tt());
	}, dt = (e) => {
		pe.current === null ? (ce.current?.move(e), tt()) : pe.current = $(e) ?? -1;
	}, ft = (e) => {
		let t = ce.current, n = pe.current ?? t?.release(e);
		pe.current = null, n !== void 0 && (e && (it(n), _e.mark()), tt());
	};
	K(() => {
		let e = ce.current;
		i && (pe.current = null, he.current = null, e?.touching && (e.release(!1), tt()));
	}, [i, tt]);
	let pt = ct(j, X, {
		down: lt,
		move: dt,
		up(e, t) {
			e && t && dt(t), ft(e);
		}
	}, !i), mt = a((e) => B(e), [B]), ht = d(() => ({
		value: z,
		kind: r,
		disabled: i,
		select: mt,
		consumeClick: _e.consume
	}), [
		z,
		r,
		i,
		mt,
		_e
	]);
	return K(() => {
		if (!X) return;
		let e = [...X.querySelectorAll(tm)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	}), /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ P("div", {
		...A,
		ref: ae,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q((e) => nm(e, X, B), O),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !X || he.current !== null && he.current !== e.pointerId || pt && e.pointerType === "touch" || (ut(null), lt(st(e, X)) && (he.current = e.pointerId, ee(X, e.pointerId)));
		}, x),
		onPointerMove: Q((e) => {
			if (X) {
				if (e.pointerId === he.current) dt(st(e, X));
				else if (!g && e.pointerType === "mouse" && he.current === null && !i) {
					let t = at(st(e, X));
					ut(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => ut(null), C),
		onPointerUp: Q((e) => {
			e.pointerId === he.current && (X && dt(st(e, X)), he.current = null, ft(!0));
		}, T),
		onPointerCancel: Q((e) => {
			e.pointerId === he.current && (he.current = null, e.isTrusted || _e.mark(), ft(e.isTrusted && !!ce.current?.dragging));
		}, E),
		onLostPointerCapture: Q((e) => {
			e.pointerId === he.current && (he.current = null, ft(e.isTrusted && !!ce.current?.dragging));
		}, D),
		children: /* @__PURE__ */ P(H, {
			value: Y,
			children: /* @__PURE__ */ P(em, {
				value: ht,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ P("input", {
		type: "hidden",
		name: v,
		value: z ?? ""
	})] });
}
function um({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(em);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let s = a.value === e, c = t || a.disabled;
	return /* @__PURE__ */ P("button", {
		...i,
		type: "button",
		role: a.kind === "radio" ? "radio" : "tab",
		"aria-selected": a.kind === "tabs" ? s : void 0,
		"aria-checked": a.kind === "radio" ? s : void 0,
		tabIndex: s ? 0 : -1,
		disabled: c,
		"data-lg-segment": "",
		"data-value": e,
		"data-selected": s || void 0,
		onClick: Q((t) => {
			a.consumeClick() || t.defaultPrevented || a.select(e);
		}, n),
		children: r
	});
}
// src/react/thumb-stage.ts
function dm(e, t) {
	let n = !!e?.controllers, [r, i] = p(null), [a, o] = p(t);
	return K(() => {
		if (!n || !r) return;
		let e = () => {
			let e = r.offsetWidth, t = r.offsetHeight;
			e && t && o((n) => n.width === e && n.height === t ? n : {
				width: e,
				height: t
			});
		};
		if (e(), typeof ResizeObserver > "u") return;
		let t = new ResizeObserver(e);
		return t.observe(r), () => t.disconnect();
	}, [n, r]), {
		fixed: n,
		knob: r,
		setKnob: i,
		size: a,
		setSize: o
	};
}
function fm(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function pm(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: fm(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function mm({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = re(), T = ie(), E = R(), [D, O] = fe(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = ue(A, u), { fixed: M, knob: I, setKnob: L, size: z, setSize: B } = dm(w, {
		width: 37,
		height: 24
	}), V = f(!1), { ref: H, surface: U, element: W } = oe({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: Math.ceil(z.height * 1.7),
		overhang: Math.ceil(z.width * .62 + (M ? 12 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), G = M ? I : W, q = f(null), J = f(null), Y = d(() => T?.createSwitchMachine(D, { reducedMotion: ne }) ?? null, [T]), X = f(null), ae = te(), Z = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), se = me(U, "thumb", (e, t, n) => {
		if (!Y || !T || M && !G) return {
			shapes: [],
			moving: !1
		};
		let r = Y.advance(t, e);
		!M && G && r.offset !== Z.current.offset && (Z.current.offset = r.offset, G.style.translate = `${r.offset}px 0`), q.current && Z.current.well !== r.well && (Z.current.well = r.well, q.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = M && r.moving ? un(Y.revision, () => cn(Y, (t, n) => Y.advance(t, e + n * 1e3))) : void 0;
		if (J.current && (a || i !== Z.current.face) && (Z.current.face = i, w ? w.glide(J.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : J.current.style.opacity = String(i)), J.current && !M && r.clarity !== Z.current.clarity && (Z.current.clarity = r.clarity, r.clarity === void 0 ? J.current.style.removeProperty("--_lg-band") : J.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== Z.current.on && (Z.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), at(w, k, M ? [G, J.current] : [J.current], !r.moving && i === 1), M && w && G) {
			let e = V.current ? n.size.width - z.width : 0, t = T.thumbShapes(z, r);
			return {
				shapes: pm(w, G, z, t, e, r.offset, a?.plan((e) => ({ transform: fm(z, T.thumbShapes(z, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== z.width || n.size.height !== z.height) && B(n.size);
		let o = T.thumbShapes(n.size, r);
		return rt(J.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !M }), ce = () => {
		if (!k || !G) return null;
		let e = getComputedStyle(k), t = getComputedStyle(G), n = Number.parseFloat(e.width) || k.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || G.offsetWidth;
		return {
			width: n,
			thumbSize: {
				width: i,
				height: Number.parseFloat(t.height) || G.offsetHeight || 24
			},
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, le = () => {
		let e = ce();
		e && G && (V.current = e.rtl, Y?.layout(e), M && e.thumbSize.width > 0 && B((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	K(() => {
		if (!k || !G || (le(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			le(), se();
		});
		return e.observe(k), e.observe(G), () => e.disconnect();
	}, [
		k,
		G,
		se,
		Y
	]), K(() => {
		if (!G) return;
		if (Y) {
			M && (G.style.translate = "");
			return;
		}
		let e = ce(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		G.style.translate = t ? `${t}px 0` : "";
	}, [
		Y,
		G,
		k,
		D,
		M
	]), K(() => {
		Y && (Y.setChecked(D), se());
	}, [
		D,
		Y,
		se
	]);
	let de = (e, t) => l || !Y || Y.pressed ? !1 : (le(), Y.press(e, performance.now(), t), se(), !0), pe = (e) => {
		Y?.drag(e), se();
	}, he = (t, n = !0) => {
		if (!Y?.pressed) return;
		let r = Y.release(t, performance.now(), n);
		r !== null && (ae.mark(), O(r), e !== void 0 && Y.setChecked(e)), se();
	};
	K(() => {
		l && Y?.pressed && (X.current = null, Y.release(!1, performance.now()), se());
	}, [
		l,
		Y,
		se
	]);
	let ge = ct(w, k, {
		down: (e) => de(e.x, !0),
		move: (e) => pe(e.x),
		up(e, t) {
			e && t && pe(t.x), he(e);
		}
	}, !l);
	return /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ F("button", {
		...C,
		ref: j,
		type: "button",
		role: "switch",
		"aria-checked": D,
		disabled: l,
		style: i ? {
			...C.style,
			"--lg-switch-on": i
		} : C.style,
		"data-lg-switch": "",
		"data-lg-on": D || void 0,
		onClick: Q((e) => {
			ae.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && X.current === null && k && (ge && e.pointerType === "touch" || de(st(e, k).x, e.pointerType === "touch") && (X.current = e.pointerId, ee(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === X.current && k && pe(st(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === X.current) {
				if (X.current = null, k) {
					let { x: t, y: n } = st(e, k);
					pe(t), he(!0, t >= 0 && t <= k.offsetWidth && n >= -8 && n <= k.offsetHeight + 8);
				} else he(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === X.current && (X.current = null, e.isTrusted || ae.mark(), he(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === X.current && (X.current = null, he(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !Y || (le(), Y.press(0, performance.now()), se());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && Y?.pressed && X.current === null && (Y.release(!1, performance.now()), se());
		}, x),
		onBlur: Q(() => {
			Y?.pressed && X.current === null && (Y.release(!1, performance.now()), se());
		}, S),
		children: [
			/* @__PURE__ */ P("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ P("span", {
				ref: q,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			M && /* @__PURE__ */ P("span", {
				ref: H,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ P("span", {
				ref: M ? L : H,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": M ? "" : void 0,
				children: /* @__PURE__ */ P("span", {
					ref: J,
					"data-lg-thumb-face": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ P("span", {})
				})
			})
		]
	}), s !== void 0 && D && /* @__PURE__ */ P("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function hm({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: E, onPointerCancel: D, onLostPointerCapture: O, ...A }) {
	let N = re(), I = ie(), L = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), z = R(), [B, V] = fe(e, M(t ?? i, L), (e) => {
		n?.(e), e === i || e === a ? z?.("boundary") : o > 0 && z?.("detent");
	}), H = M(B, L), U = j(H, L), [W, G] = p(null), q = ue(G, y), te = f(null), J = f(null), { fixed: Y, knob: X, setKnob: ae, size: Z, setSize: se } = dm(N, {
		width: 37,
		height: 24
	}), ce = f(1), le = f(null), de = f(null), { ref: pe, surface: he, element: ge } = oe({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(Z.height * 1.7),
		overhang: Math.ceil(Z.width * .62 + (Y ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), _e = Y ? X : ge, et = d(() => I?.createSliderMachine({ reducedMotion: ne }), [I]), tt = f(null), nt = f(null), it = f(0), Q = f(null), $ = !c && o > 0 && o <= (a - i) / 50, lt = f(H);
	K(() => {
		lt.current = H;
	}, [lt, H]);
	let dt = f({
		face: NaN,
		position: null,
		pull: 0
	}), ft = f(0), pt = me(he, "thumb", (e, t, n) => {
		if (!et || !I || Y && !_e) return {
			shapes: [],
			moving: !1
		};
		let r = ft.current || (Y ? Math.max(0, n.size.width - Z.width) : 0), i = (Q.current ?? j(lt.current, L)) * r, a = ut(N) ? 0 : it.current, o = et.advance(t, e, i, a, Z, r), s = r > 0 && (et.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / r)) : null;
		if (Y && N && _e) {
			let t = s ?? U, n = ce.current, c = Z.width / 2, l = r + Z.width, u = Math.abs(o.pull) * I.slider.stretch, d = (e) => {
				let t = Math.abs(e), r = 1 - t / I.slider.pullLimit * I.slider.trackSqueeze;
				return e ? `translate3d(${n * e * I.slider.drift}px,0,0) scale(${1 + t * I.slider.stretch / l},${r})` : "";
			}, f = (e, t) => n * (e * r + t * (I.slider.drift + I.slider.stretch / 2)), p = o.moving && !et.pressed && r > 0 ? un(`${et.revision}:${i}:${it.current}:${r}`, () => cn(et, (t, n) => et.advance(t, e + n * 1e3, i, a, Z, r))) : void 0;
			if (le.current && (p || o.pull !== dt.current.pull) && N.glide(le.current, { transform: d(o.pull) }, p?.plan((e) => ({ transform: d(e.pull) }))), de.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + u, c, t);
				de.current.style.transform = `scaleX(${e / (l + u)})`;
			}
			let m = 1 - o.progress;
			J.current && (p || m !== dt.current.face) && N.glide(J.current, { opacity: String(m) }, p?.plan((e) => ({ opacity: String(1 - e.progress) }))), dt.current = {
				position: s,
				face: m,
				pull: o.pull
			}, at(N, W, [_e, J.current], !o.moving && m === 1);
			let h = n === 1 ? 0 : r, g = f(t, o.pull), _ = I.thumbShapes(Z, o, !1, "slider");
			return {
				shapes: pm(N, _e, Z, _, h, g, p?.plan((e) => ({ transform: fm(Z, I.thumbShapes(Z, e, !1, "slider"), f(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: o.moving
			};
		}
		if (W && dt.current.position !== s && (dt.current.position = s, s === null ? W.style.removeProperty("--_lg-position") : W.style.setProperty("--_lg-position", String(s))), W && dt.current.pull !== o.pull) {
			dt.current.pull = o.pull, W.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / I.slider.pullLimit;
			W.style.setProperty("--_lg-thickness", String(1 - e * I.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		J.current && c !== dt.current.face && (dt.current.face = c, J.current.style.opacity = String(c)), (n.size.height !== Z.height || n.size.width !== Z.width) && se(n.size);
		let l = I.thumbShapes(n.size, o, !1, "slider");
		return rt(J.current, n.size, l, o.clarity), at(N, W, [J.current], !o.moving && c === 1), {
			shapes: l,
			moving: o.moving
		};
	}, "still", { movesLayout: !Y });
	K(() => {
		let e = te.current;
		if (!e || (Y && (ce.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), ft.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== ft.current && (ft.current = e.offsetWidth, pt());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		pt,
		Y,
		A.dir
	]);
	let mt = (e) => {
		lt.current = e, V(e);
	}, ht = (e, t = !1) => {
		if (l || !W || !te.current || !_e || nt.current) return !1;
		let n = ot(te.current, W);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(W).direction === "rtl";
		ce.current = r ? -1 : 1;
		let i = ot(J.current ?? _e, W), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + Z.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + Z.width / 2) / c)), d = a ? dt.current.position ?? U : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
		return nt.current = {
			x: e,
			fraction: d,
			width: r ? -f : f,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, _e.focus({
			preventScroll: !0,
			focusVisible: !1
		}), et?.press(performance.now(), r, !1, s, !a, t), Q.current = $ ? d : null, a || mt(k(u, 1, L)), pt(), !0;
	}, gt = (e) => {
		let t = nt.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		it.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), $ && (Q.current = Math.max(0, Math.min(1, i)));
		let a = k(i, 1, L);
		a !== lt.current && mt(a), pt();
	}, _t = (e) => {
		if (!nt.current) return;
		let t = nt.current, n = performance.now();
		if (e && et && t.speed !== null && n - t.time < 50) {
			let e = et.project(t.velocity, ft.current, Math.abs(t.width));
			e !== null && mt(k(e, 1, L));
		}
		tt.current = null, nt.current = null;
		let i = Q.current !== null && it.current === 0;
		it.current = 0, Q.current = null, et?.release(n, i), e && r?.(lt.current), pt();
	};
	K(() => {
		l && _t(!1);
	}, [l]);
	let en = ct(N, W, {
		down: (e) => ht(e.x),
		move: (e) => gt(e.x),
		up(e, t) {
			e && t && s <= 0 && gt(t.x), _t(e);
		}
	}, !l), tn = (e) => {
		if (l || e.defaultPrevented) return;
		let t = W ? getComputedStyle(W).direction === "rtl" : !1, n = o > 0 ? o : (a - i) / 100, s = Math.max(n, (a - i) / 10), c;
		switch (e.key) {
			case "ArrowRight":
				c = H + (t ? -n : n);
				break;
			case "ArrowLeft":
				c = H + (t ? n : -n);
				break;
			case "ArrowUp":
				c = H + n;
				break;
			case "ArrowDown":
				c = H - n;
				break;
			case "PageUp":
				c = H + s;
				break;
			case "PageDown":
				c = H - s;
				break;
			case "Home":
				c = i;
				break;
			case "End":
				c = a;
				break;
			default: return;
		}
		e.preventDefault();
		let u = M(c, L);
		mt(u), r?.(u);
	};
	return /* @__PURE__ */ F("div", {
		...A,
		ref: q,
		style: {
			...b,
			"--lg-slider-fraction": Y ? void 0 : U,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && tt.current === null && W && (en && e.pointerType === "touch" || ht(st(e, W).x, e.pointerType !== "touch") && (tt.current = e.pointerId, ee(W, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === tt.current && W && gt(st(e, W).x);
		},
		onPointerUp: (e) => {
			E?.(e), e.pointerId === tt.current && (W && s <= 0 && gt(st(e, W).x), _t(!0));
		},
		onPointerCancel: (e) => {
			D?.(e), e.pointerId === tt.current && _t(!1);
		},
		onLostPointerCapture: (e) => {
			O?.(e), e.pointerId === tt.current && _t(!1);
		},
		children: [
			/* @__PURE__ */ P("div", {
				ref: le,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ P("div", {
					ref: de,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ P("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ P("span", {}, t))
			}),
			/* @__PURE__ */ F("div", {
				ref: te,
				"data-lg-slider-rail": "",
				children: [Y && /* @__PURE__ */ P("div", {
					ref: pe,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ P("div", {
					ref: Y ? ae : pe,
					"data-lg-ignore": Y ? "" : void 0,
					role: "slider",
					tabIndex: l ? -1 : 0,
					"aria-valuemin": i,
					"aria-valuemax": a,
					"aria-valuenow": H,
					"aria-valuetext": m?.(H),
					"aria-orientation": "horizontal",
					"aria-disabled": l || void 0,
					"aria-label": x,
					"aria-labelledby": S,
					"aria-describedby": C,
					"data-lg-slider-thumb": "",
					onKeyDown: tn,
					children: /* @__PURE__ */ P("span", {
						ref: J,
						"data-lg-thumb-face": "",
						"data-lg-ignore": "",
						children: /* @__PURE__ */ P("span", {})
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ P("input", {
				type: "hidden",
				name: u,
				value: H,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var gm = "[data-lg-toolbar-item]", _m = [
	"pointerup",
	"pointercancel",
	"blur"
], eh = (e, t) => t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height, th = {
	shapes: [],
	moving: !1
}, nh = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function rh(e, t, n) {
	let r = getComputedStyle(e), i = Number.parseFloat(n ? r.paddingTop : r.paddingLeft) || 0, a = Number.parseFloat(n ? r.paddingBottom : r.paddingRight) || 0, o = [], s = [], c = () => {
		if (s.length === 0) return;
		let t = Math.min(...s.map((e) => n ? e.y : e.x)) - i, r = Math.max(...s.map((e) => n ? e.y + e.height : e.x + e.width)) + a;
		o.push(n ? {
			x: 0,
			y: t,
			width: e.offsetWidth,
			height: r - t
		} : {
			x: t,
			y: 0,
			width: r - t,
			height: e.offsetHeight
		}), s = [];
	};
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(ot(n, e));
	return c(), o;
}
function ih(e, t) {
	let n = Math.min(t.width, t.height) / 2;
	if (e === "capsule") return [
		n,
		n,
		n,
		n
	];
	if (typeof e == "number") {
		let t = Math.min(e, n);
		return [
			t,
			t,
			t,
			t
		];
	}
	return [
		Math.min(e[0], n),
		Math.min(e[1], n),
		Math.min(e[2], n),
		Math.min(e[3], n)
	];
}
function ah({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerDown: u, onPointerOver: d, onPointerLeave: m, onFocus: h, onBlur: g, ..._ }) {
	let { ref: v, surface: y, element: b } = oe({
		specular: e,
		radius: r,
		material: t,
		tint: n,
		floating: i,
		appearance: a,
		body: !0,
		labelsInGlass: void 0,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), x = ue(v, s), S = ie(), C = f(null), w = o === "vertical", T = f(null), E = me(y, "clusters", (e, t, n) => {
		let i = T.current, a = C.current;
		if (!i && !a) return th;
		let { width: o, height: s } = n.size, c = i ? rh(n.element, i, w) : [{
			x: 0,
			y: 0,
			width: o,
			height: s
		}], l = c.map((e) => ({
			role: "body",
			rect: e,
			radii: i ? ih(r, e) : n.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		})), u = a ? c.findIndex((e) => eh(e, a.at)) : -1, d = c[u], f = l[u];
		if (!a || !S || !d || !f) return {
			shapes: l,
			moving: !1
		};
		a.machine.size(d.width, d.height);
		let p = a.machine.advance(t), [m] = S.pressShapes(p, f.radii);
		return m && (l[u] = {
			...m,
			stretchLabels: !1,
			rect: {
				...m.rect,
				x: m.rect.x + d.x,
				y: m.rect.y + d.y
			},
			glow: m.glow && {
				...m.glow,
				x: m.glow.x + d.x,
				y: m.glow.y + d.y
			}
		}), !p.moving && !a.machine.pressed && (C.current = null), {
			shapes: C.current || i ? l : [],
			moving: p.moving
		};
	}, "layout");
	K(() => {
		if (!b) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => E()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(nh)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
			}(b);
			if (T.current = t.some((e) => e.hasAttribute("data-lg-toolbar-spacer")) ? t : null, e) {
				e.disconnect();
				for (let t of T.current ?? []) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), E();
		});
		return n.observe(b, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"data-lg-toolbar",
				"data-lg-toolbar-item",
				"data-lg-toolbar-separator",
				"data-lg-toolbar-spacer",
				"data-lg-menu-popup"
			]
		}), E(), () => {
			n.disconnect(), e?.disconnect(), T.current = null;
		};
	}, [b, E]);
	let [D, O] = p(null), [k, A] = p(null), j = (e) => {
		if (!(e instanceof Element) || !b) return null;
		let t = e.closest(gm);
		return t && b.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0 || e.defaultPrevented || !S || !b || !j(e.target)) return;
		let t = st(e, b), n = T.current, { offsetWidth: r, offsetHeight: i } = b, a = n ? rh(b, n, w).find((e) => eh(e, t)) : {
			x: 0,
			y: 0,
			width: r,
			height: i
		};
		if (!a) return;
		let o = (e) => ({
			x: e.x - a.x,
			y: e.y - a.y
		}), s = S.createPressMachine({ reducedMotion: ne });
		s.size(a.width, a.height), s.press(o(t), !0, !1), C.current = {
			machine: s,
			at: t
		};
		let c = b.ownerDocument.defaultView, l = (t) => {
			t.pointerId === e.pointerId && (s.move(o(st(t, b))), E());
		}, u = (t) => {
			if (t.type === "blur" || t.pointerId === e.pointerId) {
				c?.removeEventListener("pointermove", l, !0);
				for (let e of _m) c?.removeEventListener(e, u, !0);
				s.release(), E();
			}
		};
		c?.addEventListener("pointermove", l, !0);
		for (let e of _m) c?.addEventListener(e, u, !0);
		E();
	}, N = (e) => {
		if (e.defaultPrevented || !b) return;
		let t = [...b.querySelectorAll(gm)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(b).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ P("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		..._,
		ref: x,
		onKeyDown: Q(N, l),
		onPointerDown: Q(M, u),
		onPointerOver: Q((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && O(j(e.target));
		}, d),
		onPointerLeave: Q(() => O(null), m),
		onFocus: Q((e) => {
			let t = j(e.target);
			A(t && t.matches(":focus-visible") ? t : null);
		}, h),
		onBlur: Q(() => A(null), g),
		children: /* @__PURE__ */ F(H, {
			value: y,
			children: [/* @__PURE__ */ P(_p, { target: D ?? k }), c]
		})
	});
}
function oh({ type: e = "button", ...t }) {
	return /* @__PURE__ */ P(hn, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function sh(e) {
	return /* @__PURE__ */ P("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function ch({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ P("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var lh = {
	progress: .002,
	speed: .03
}, uh = 250, dh = 2, fh = 1e3 / 60, ph = (e, t, n) => e + (t - e) * n;
function mh(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = ph(0, i.x, a), l = ph(0, t.width - i.width, a), u = i.x + i.width / 2, d = ph(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: ph(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
			width: e.rect.width * d
		}, n = Math.min(t.width, t.height) / 2, [r, i, o, s] = e.radii, f = [
			Math.min(r, n),
			Math.min(i, n),
			Math.min(o, n),
			Math.min(s, n)
		];
		return {
			...e,
			rect: t,
			radii: f
		};
	});
}
function hh(e, t, n) {
	let r = e.getBoundingClientRect(), i = r.width / (e.offsetWidth || 1) || 1, a = e.querySelector("[data-lg-canvas]"), o = n ? void 0 : a?.getBoundingClientRect(), s = e.style.width;
	e.style.width = t;
	let c = e.getBoundingClientRect(), l = o ?? a?.getBoundingClientRect();
	return e.style.width = s, {
		compact: {
			x: (c.left - r.left) / i,
			width: c.width / i
		},
		left: r.left / i,
		scale: i,
		canvas: {
			x: (l?.left ?? r.left) / i,
			width: (l?.width ?? 0) / i,
			pixels: a?.width ?? 0
		}
	};
}
function gh(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function _h(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => ph(a, o, e);
		r && t.push({
			element: r,
			frame: (t) => {
				let r = Math.max(0, t);
				return c ? { transform: `translate(${e(t)}px,${s * r}px)` } : {
					transform: `translate(${e(t)}px,0px) scale(${1 - .3 * r})`,
					opacity: n(t)
				};
			}
		}), i && t.push({
			element: i,
			frame: (t) => ({
				transform: `translate(${e(t)}px,0px)`,
				opacity: n(t)
			})
		});
	}
	return t;
}
function eg(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? ph(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var tg = (e) => !!e && !e.error && !ne();
function ng(e, t, n, r) {
	let i = re(), a = ie(), [o, s] = p(t), c = f(null), l = f(S(Number(t))), u = f([]), d = f([]), m = o !== t && !!a && tg(i);
	return K(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!m || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], E(f, p), s(t);
			return;
		}
		s(null);
		let { compact: _, left: v, scale: y, canvas: S } = hh(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], D = Math.max(0, w.findIndex((e) => e.dataset.value === n)), O = u.current = w.map((e, t) => {
			let n = ot(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = v - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = gh(i + n.x + n.width / 2, i + _.x + _.width / 2, S, y, C);
			return {
				icon: r,
				label: e.querySelector("[data-lg-tab-label]"),
				start: o,
				travel: s,
				drop: (12 + (parseFloat(getComputedStyle(e).rowGap) || 0)) / 2,
				active: t === D
			};
		});
		for (let { icon: e, label: t, start: n } of O) {
			e?.style.setProperty("--_lg-tab-start", `${n}px`);
			for (let n of [e, t]) n && (n.style.willChange = "transform,opacity");
		}
		let k = d.current;
		k.length || k.push({
			frame: 0,
			at: 0,
			progress: f.value
		});
		let A = _h(O), j = (e) => {
			for (let { element: t, frame: n } of A) i.glide(t, n(e));
		};
		h(f, p, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let M = k.at(-1), N = Array.from({ length: dh }, (e, t) => eg(k, M.at - (dh - t) * fh)), P = i.controllers ? x(i, A, [...N, ...g(f)]) : null;
		P || j(k[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				M.frame === 0 && (M.at = e), P.startAt(e - dh * fh + b.latencyMs);
			}
			if (T(f, c), Math.abs(f.value - p) < lh.progress && Math.abs(f.velocity) < lh.speed && E(f, p), (P || k.at(-1).progress !== f.value) && k.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; k[1] && o - k[1].at > dh * fh;) k.shift();
			let l = f.active || !P && k.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: mh(e, n, r, D, _, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; k[1] && (k[1].frame <= n || t - k[1].at > uh);) k.shift(), r = !0;
			r && j(k[0].progress), L = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(L);
	}, [
		m,
		t,
		i,
		e,
		r
	]), {
		folding: m,
		fold: c
	};
}
// src/react/tabbar.tsx
var rg = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function ig({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ P(ag, {
		...t,
		search: e
	}) : /* @__PURE__ */ P(og, { ...t });
}
function ag({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = fe(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = fe(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = fe(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ F("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-lg-many": e.count(r.children) > 3 || void 0,
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ P(og, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ P(tr, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ P(mp, {
				adaptive: !1,
				appearance: r.appearance,
				material: r.material,
				...i,
				disabled: r.disabled || i.disabled,
				expandable: !0,
				expandFromEnd: !0,
				expanded: a,
				onExpandedChange: p,
				value: s,
				onValueChange: c
			})
		]
	});
}
function og({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = ue(_, g.ref), [y, b] = fe(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = fe(n, r, a);
	s(() => {
		if (!o) return;
		let e = c ?? window, t = () => Math.max(0, c?.scrollTop ?? window.scrollY), n = t(), r = () => {
			let e = t();
			e > 0 && Math.abs(e - n) < 12 || (S(e > n && e > 12), n = e);
		};
		return e.addEventListener("scroll", r, { passive: !0 }), () => e.removeEventListener("scroll", r);
	}, [
		o,
		c,
		S
	]);
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = ng(_, E, T?.props.value, rg), k = E && !D, [A, j] = p(E);
	return K(() => {
		if (E) {
			j(!0);
			return;
		}
		if (!A) return;
		let e = _.current?.getAnimations?.().find((e) => "transitionProperty" in e && e.transitionProperty === "width");
		if (!e) {
			j(E);
			return;
		}
		let t = !0, n = () => {
			t && j(E);
		};
		return e.finished.then(n, n), () => {
			t = !1;
		};
	}, [E, A]), /* @__PURE__ */ P(lm, {
		...g,
		ref: v,
		material: t,
		value: E ? T.props.value : y,
		onValueChange: E ? void 0 : b,
		"data-minimizable": o || n !== void 0 || r || void 0,
		"data-lg-many": C.length > 3 && !k || void 0,
		"data-minimized": k || void 0,
		"data-expanding": !E && A && !D || void 0,
		onClick: (e) => {
			h?.(e), E && !g.disabled && !e.defaultPrevented && S(!1);
		},
		labelsInGlass: !E && !D && !A && (g.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": C.length,
			...g.style,
			...k ? { width: rg } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function sg({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ F(um, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ P("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ P("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var cg = n(null), lg = (e) => {
	let t = o(cg);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function ug({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = fe(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : dg(m, h) ?? { label: h }, [m, h]), v = d(() => ({
		value: h,
		choose: g,
		placeholder: o,
		disabled: s,
		invalid: c,
		required: l,
		selected: _
	}), [
		h,
		g,
		o,
		s,
		c,
		l,
		_
	]);
	return /* @__PURE__ */ P(nl, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ F(cg, {
			value: v,
			children: [m, u !== void 0 && /* @__PURE__ */ P("input", {
				type: "hidden",
				name: u,
				value: h ?? "",
				disabled: s || void 0,
				required: l || void 0,
				autoComplete: f,
				form: p
			})]
		})
	});
}
function dg(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === mg && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : dg(t.children, n);
	}), r;
}
function fg({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, onPointerDown: c, disabled: l, children: u, ...d }) {
	let f = tl("GlassSelectTrigger"), p = lg("GlassSelectTrigger"), m = ue(f.trigger, a), h = p.value === null, g = l ?? p.disabled, _ = dc(!ut(re()) && !f.open && !g, f.rows, () => f.setOpen(!0, "selected")), v = d["aria-invalid"], y = v !== void 0 && v !== !1 && v !== "false", b = n ?? (p.invalid || y), x = h ? r : p.selected?.icon ?? r, S = h ? e ?? p.placeholder : p.selected?.label, C = /* @__PURE__ */ F("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ P("span", {
			"data-lg-select-value": "",
			children: u ?? /* @__PURE__ */ F(N, { children: [x !== void 0 && /* @__PURE__ */ P("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: x
			}), /* @__PURE__ */ P("span", {
				"data-lg-select-text": "",
				children: S
			})] })
		}), /* @__PURE__ */ P("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ P("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ F(mn, {
		...d,
		ref: m,
		specular: !1,
		tint: i ?? (b ? "rgb(255 59 48 / 0.1)" : void 0),
		id: f.triggerId,
		role: "combobox",
		"aria-haspopup": "listbox",
		"aria-expanded": f.open,
		"aria-controls": f.open ? f.popupId : void 0,
		"aria-invalid": b || void 0,
		"aria-required": d["aria-required"] ?? (p.required || void 0),
		disabled: g,
		"data-lg-select-trigger": "",
		"data-size": t,
		"data-invalid": b ? "" : void 0,
		"data-disabled": g ? "" : void 0,
		"data-lg-menu-open": f.open ? "" : void 0,
		"data-lg-face-proxied": f.faceHost ? "" : void 0,
		"data-placeholder": h ? "" : void 0,
		onClick: Q((e) => {
			g || e.defaultPrevented || f.setOpen(!f.open, "selected");
		}, o),
		onPointerDown: Q(_, c),
		onKeyDown: Q((e) => {
			g || e.defaultPrevented || f.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), f.setOpen(!0, "selected"));
		}, s),
		children: [C, f.faceHost && I(C, f.faceHost)]
	});
}
function pg({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ P(lu, {
		"data-lg-select-popup": "",
		"data-align-trigger": t ? "true" : "false",
		...r,
		offset: n ?? (t ? 0 : 6),
		radius: e,
		role: "listbox",
		alignItem: t,
		keepTrigger: !t
	});
}
function mg({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = tl("GlassSelectOption"), d = _n(t, "row"), p = lg("GlassSelectOption"), m = f(null), h = ue(m, c), g = p.value === e;
	return /* @__PURE__ */ F("div", {
		...l,
		ref: h,
		role: "option",
		tabIndex: -1,
		"aria-selected": g,
		"aria-disabled": t || void 0,
		"data-lg-menu-item": "",
		"data-lg-select-option": "",
		onPointerDown: (e) => {
			l.onPointerDown?.(e), d(e);
		},
		"data-lg-label": n ?? (typeof a == "string" ? a : void 0),
		onClick: Q((n) => {
			t || n.defaultPrevented || (p.choose(e), u.closeAll());
		}, t ? void 0 : o),
		onKeyDown: Q((e) => {
			e.defaultPrevented || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), m.current?.click());
		}, t ? void 0 : s),
		children: [
			r !== void 0 && /* @__PURE__ */ P("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ F("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ P("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ P("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ P("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: g && /* @__PURE__ */ P("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var hg = n(void 0);
function gg(e) {
	let t = c();
	return /* @__PURE__ */ P(hg, {
		value: t,
		children: /* @__PURE__ */ P("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function _g(e) {
	let t = o(hg);
	return /* @__PURE__ */ P("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var e_ = hu, t_ = (e) => e * e * (3 - 2 * e), n_ = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), r_ = (e) => Math.max(0, Math.min(1, e)), i_ = (e) => (e % 360 + 360) % 360;
function a_(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * t_(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var o_ = /^#?([\da-f]{6})$/i;
function s_(e) {
	let t = o_.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + n_(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function c_({ h: e, s: t, v: n }) {
	return `#${a_(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function l_() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function u_(e, t = l_) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = r_(r - c + .5);
			if (!l) continue;
			let [u, d, f] = a_(i_(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function d_(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await u_(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var f_ = 16, p_ = /* @__PURE__ */ new Map();
function m_(e) {
	let t = p_.get(e);
	if (t) return t;
	if (p_.size >= f_) {
		let e = p_.entries().next().value;
		e && (p_.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = d_(e)).catch(() => p_.delete(e)), p_.set(e, t), t;
}
var h_ = 14, g_ = 60, __ = 12, e1 = 1.1, t1 = {
	dampingRatio: .62,
	response: .3
}, n1 = {
	dampingRatio: 1,
	response: .22
};
function r1({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: m, ref: g, ..._ }) {
	let v = ie(), y = re(), [b, x] = p(() => s_(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), w = c_(b), [D, O] = p(e);
	if (e !== D) {
		O(e);
		let t = e === void 0 ? void 0 : s_(e);
		t && c_(t) !== w && x({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let k = f(b);
	K(() => {
		k.current = b;
	}, [b]);
	let [A, j] = p(null), [M, N] = p(), { ref: I, surface: L, element: R } = oe({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: g_ * e1,
		overhang: 49,
		radius: void 0,
		smoothing: void 0,
		tint: void 0,
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	});
	s(() => {
		let e = !0, t = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
		return m_(Math.round(i * t)).then((t) => e && N(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(S()), B = f(S()), V = f(null), H = A === null ? 0 : A === "touch" ? e1 : 1, U = f(null), W = f(null), G = me(L, "lens", (e, t) => {
		let n = z.current, r = B.current;
		ne() ? (E(n, H), E(r, 0)) : (n.target !== H && h(n, H, H ? t1 : n1), !H && r.target !== 0 && h(r, 0, t1));
		let a = T(n, t), o = T(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = y?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = y?.controllers && a ? un(`${H}:${f}`, () => ln([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), g = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (U.current && $(y, U.current, m(c), p?.plan((e) => m(e.value))), W.current && $(y, W.current, g(c), p?.plan((e) => g(e.value))), s < .004 || !v) return {
			shapes: [],
			moving: o
		};
		let _ = h_ + 46 * s, b = B.current.value * c, x = Math.cos(l) * b, S = Math.sin(l) * b, C = _ + Math.abs(x), w = _ + Math.abs(S), D = {
			x: u + (x - C) / 2,
			y: d + (S - w) / 2,
			width: C,
			height: w
		}, O = Math.min(C, w) / 2;
		return {
			shapes: [{
				role: "thumb",
				rect: D,
				radii: [
					O,
					O,
					O,
					O
				],
				lift: c,
				magnify: 1,
				alpha: Math.min(1, s * 4),
				merge: 0,
				tint: null,
				light: 0
			}],
			moving: o
		};
	}, "still");
	K(() => {
		o && (V.current = null, j(null));
	}, [o]), K(() => {
		G();
	}, [
		G,
		H,
		b.h,
		b.s
	]);
	let q = (e) => {
		let t = c_(k.current);
		k.current = e, x(e);
		let r = c_(e);
		r !== t && n?.(r);
	}, te = () => r?.(c_(k.current)), J = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		h(B.current, C(a, __), t1), G(), q({
			h: i_(Math.atan2(r, n) * 180 / Math.PI),
			s: r_(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, Y = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && J({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, X = ct(y, R, {
		down(e) {
			return o || V.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), J(e), !0);
		},
		move: J,
		up(e) {
			j(null), e && te();
		}
	}, !o), ae = (e) => {
		V.current === e.pointerId && (V.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && te());
	}, Z = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: i_(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: i_(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: r_(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: r_(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), q(i));
	}, se = b.h * Math.PI / 180, ce = y?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(se) * b.s * 50}%`,
		top: `${50 + Math.sin(se) * b.s * 50}%`
	}, le = d(() => M ? {
		backgroundImage: `url("${M}")`,
		backgroundSize: "100% 100%"
	} : {}, [M]);
	return /* @__PURE__ */ F("div", {
		..._,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			...m,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": w
		},
		children: [
			/* @__PURE__ */ P("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: le
			}),
			/* @__PURE__ */ F("div", {
				ref: I,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: o ? -1 : 0,
				"aria-label": u,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(b.h),
				"aria-valuetext": `${w}, hue ${Math.round(b.h)} degrees, saturation ${Math.round(b.s * 100)} percent`,
				"aria-disabled": o || void 0,
				onPointerDown: (e) => {
					o || e.isPrimary === !1 || e.button !== 0 || V.current !== null || X && e.pointerType === "touch" || (V.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ee(e.currentTarget, e.pointerId), j(e.pointerType === "touch" ? "touch" : "pointer"), Y(e));
				},
				onPointerMove: (e) => {
					!o && V.current === e.pointerId && Y(e);
				},
				onPointerUp: ae,
				onPointerCancel: ae,
				onLostPointerCapture: ae,
				onKeyDown: o ? void 0 : Z,
				onKeyUp: () => {
					A === "key" && (j(null), te());
				},
				onBlur: () => {
					A === "key" && j(null);
				},
				children: [/* @__PURE__ */ P("span", {
					ref: U,
					"data-lg-color-knob": "",
					style: ce,
					"aria-hidden": "true"
				}), /* @__PURE__ */ P("span", {
					ref: W,
					"data-lg-color-point": "",
					style: {
						...ce,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ P("input", {
				type: "hidden",
				name: a,
				value: w,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var i1 = [.5, 1];
function a1(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function o1({ detents: e = i1, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o, lowerRadius: s, children: c, style: l, ...u }) {
	let d = po("GlassSheetPopup"), m = re(), g = !ut(m), _ = o ?? (g ? 37 : 30), v = s ?? (g && o === void 0 ? 53 : _), y = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : i1;
	}(e), b = R(), [x, C] = fe(t, n ?? y[0], (e) => {
		r?.(e), b?.("detent");
	}), w = a1(y, x), [D, O] = p(w), [k, A] = p(!1), j = f(S(w)), M = f(null);
	K(() => {
		let e = j.current;
		if (d.open && k) return;
		if (!d.open || ne()) {
			M.current = null, A(!1), E(e, w), O(w);
			return;
		}
		if (e.value === w) return;
		h(e, w, pa);
		let t = performance.now();
		return dt(m, (n) => {
			let r = T(e, Math.max(0, n - t) / 1e3);
			return t = n, O(Math.min(y[y.length - 1], Math.max(y[0], e.value))), r;
		}, !0);
	}, [
		w,
		k,
		d.open,
		m,
		y[0],
		y[y.length - 1]
	]);
	let N = (e) => {
		let t = M.current;
		return Math.max(y[0], Math.min(y[y.length - 1], t.start + (t.y - e) / t.available));
	}, I = (e) => {
		M.current?.id === e.pointerId && (M.current = null, A(!1));
	}, L = y[y.length - 1] === 1 && y.length > 1 ? Math.max(0, Math.min(1, (D - y[0]) / (1 - y[0]))) : 0;
	return /* @__PURE__ */ F(go, {
		...u,
		placement: "bottom",
		width: a,
		radius: _,
		lowerRadius: v,
		"data-lg-sheet": "",
		style: {
			...l,
			"--lg-sheet-inset": 8 * (1 - L) + "px",
			"--lg-sheet-under": v * L + "px",
			height: `calc(${D * 100}% + var(--lg-sheet-under) + ${1 - L} * var(--_lg-sheet-extra,0px))`
		},
		solid: Math.max(0, 2 * D - 1),
		children: [y.length > 1 && /* @__PURE__ */ P("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": y[0] * 100,
			"aria-valuemax": y[y.length - 1] * 100,
			"aria-valuenow": D * 100,
			"aria-valuetext": Math.round(D * 100) + "%",
			"data-lg-grabber": "",
			onKeyDown: (e) => {
				let t = y.indexOf(w), n = {
					ArrowUp: t + 1,
					ArrowDown: t - 1,
					Home: 0,
					End: y.length - 1
				};
				Object.hasOwn(n, e.key) && (e.preventDefault(), C(y[n[e.key]] ?? w));
			},
			onPointerDown: (e) => {
				if (e.button !== 0 || !e.isPrimary || M.current) return;
				let t = e.currentTarget.closest("[data-lg-sheet]");
				t?.offsetHeight && (ee(e.currentTarget, e.pointerId), M.current = {
					id: e.pointerId,
					y: e.clientY,
					start: D,
					available: t.parentElement.clientHeight
				}, E(j.current, D), A(!0));
			},
			onPointerMove: (e) => {
				if (M.current?.id !== e.pointerId) return;
				let t = N(e.clientY);
				E(j.current, t), O(t);
			},
			onPointerUp: (e) => {
				M.current?.id === e.pointerId && (C(a1(y, N(e.clientY))), I(e));
			},
			onPointerCancel: I,
			onLostPointerCapture: I
		}), /* @__PURE__ */ P("div", {
			"data-lg-sheet-body": "",
			children: c
		})]
	});
}
// src/react/sidebar.tsx
function s1({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = fe(i, a ?? "", o), u = f(null);
	K(() => {
		let e = u.current;
		if (!e) return;
		let t = () => {
			e.style.touchAction = e.scrollHeight > e.clientHeight ? "pan-y" : "none";
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		n.observe(e);
		for (let t of e.children) n.observe(t);
		return () => n.disconnect();
	}, [e]);
	let d = f(null), [m, h] = p(null), g = (t) => {
		let n = t.currentTarget.querySelectorAll(":scope > :is(a,button)"), r = 1e400, i;
		return n.forEach((n, a) => {
			let o = n.getBoundingClientRect(), s = Math.max(o.top - t.clientY, t.clientY - o.bottom);
			s < r && (r = s, i = e[a]);
		}), i && !i.disabled && i.href == null ? i.value : null;
	}, _ = (e, t = !1) => {
		if (d.current !== e.pointerId) return;
		d.current = null, h(null);
		let n = t ? g(e) : null;
		n !== null && l(n);
	};
	return /* @__PURE__ */ F(tr, {
		as: "nav",
		radius: 24,
		floating: "sidebar",
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ P("div", {
				ref: u,
				"data-lg-sidebar-list": "",
				onPointerDown: (e) => {
					let t = e.currentTarget;
					d.current === null && e.button === 0 && e.isPrimary !== !1 && e.target.closest("button:enabled") && (e.pointerType === "touch" && t.scrollHeight > t.clientHeight || (d.current = e.pointerId, ee(t, e.pointerId), h(g(e))));
				},
				onPointerMove: (e) => {
					e.pointerId === d.current && h(g(e));
				},
				onPointerUp: (e) => _(e, !0),
				onPointerCancel: (e) => _(e),
				onLostPointerCapture: (e) => _(e),
				onKeyDown: (e) => {
					if (e.altKey || e.metaKey || e.ctrlKey) return;
					let t = Array.from(e.currentTarget.querySelectorAll(":scope > :is(a,button:enabled)")), n = t.indexOf(e.target);
					if (n < 0) return;
					let r = {
						ArrowDown: n + 1,
						ArrowUp: n - 1,
						Home: 0,
						End: t.length - 1
					};
					Object.hasOwn(r, e.key) && (e.preventDefault(), t[r[e.key]]?.focus());
				},
				children: e.map((e) => {
					let t = /* @__PURE__ */ F(N, { children: [e.icon && /* @__PURE__ */ P("span", {
						"aria-hidden": "true",
						children: e.icon
					}), e.label] }), n = {
						"data-lg-preview": m === e.value || void 0,
						"aria-current": c === e.value ? "page" : void 0,
						onClick: () => l(e.value)
					};
					return e.href != null && !e.disabled ? /* @__PURE__ */ r("a", {
						...n,
						key: e.value,
						href: e.href
					}, t) : /* @__PURE__ */ r("button", {
						...n,
						key: e.value,
						type: "button",
						disabled: e.disabled
					}, t);
				})
			}),
			n
		]
	});
}
// src/react/stepper.tsx
function c1({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = R(), [f, p] = fe(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = !ut(re()) && l.material === void 0 && l.tint === void 0, h = u(f), g = Number.isFinite(a) && a > 0 ? a : 1, _ = (e, t) => {
		o || p(u(Number((h + g * e * (t ? 10 : 1)).toPrecision(15))));
	}, v = [-1, 1].map((e) => /* @__PURE__ */ P("button", {
		type: "button",
		"aria-label": e < 0 ? s : c,
		disabled: o || (e < 0 ? h <= r : h >= i),
		onClick: (t) => _(e, t.shiftKey),
		onKeyDown: (e) => {
			(e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), _(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
		},
		children: /* @__PURE__ */ P("svg", {
			viewBox: "0 0 14 14",
			width: "14",
			height: "14",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinecap: "round",
			"aria-hidden": "true",
			children: /* @__PURE__ */ P("path", { d: e < 0 ? "M1.4 7h11.2" : "M.95 7h12.1M7 .95v12.1" })
		})
	}, e));
	if (m) {
		let { material: e, tint: t, radius: n, smoothing: r, labelsInGlass: i, bleed: a, floating: o, appearance: s, adaptive: c, specular: u, enter: d, render: f, ...p } = l;
		return /* @__PURE__ */ P("div", {
			role: "group",
			...p,
			"data-lg-stepper": "flat",
			children: v
		});
	}
	return /* @__PURE__ */ P(tr, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: v
	});
}
// src/react/navigation-bar.tsx
function l1(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function u1({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = ue(c, o);
	return K(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? l1(e), n = () => {
			let n = Math.max(0, t instanceof HTMLElement ? t.scrollTop : window.scrollY), r = l.current?.offsetHeight || e.offsetHeight || 1, i = Math.min(1, n / r), a = String(i);
			e.style.getPropertyValue("--lg-collapse") !== a && e.style.setProperty("--lg-collapse", a);
		};
		n();
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(n) : null;
		return r?.observe(e), l.current && r?.observe(l.current), t.addEventListener("scroll", n, { passive: !0 }), window.addEventListener("resize", n), () => {
			r?.disconnect(), t.removeEventListener("scroll", n), window.removeEventListener("resize", n);
		};
	}, [r, a]), /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ F("div", {
		...s,
		ref: u,
		"data-lg-navigation": "",
		"data-lg-edge": i,
		children: [
			/* @__PURE__ */ P("div", {
				"data-lg-nav-leading": "",
				children: t
			}),
			r ? /* @__PURE__ */ P("span", {
				"data-lg-inline-title": "",
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ P("h1", { children: e }),
			/* @__PURE__ */ P("div", {
				"data-lg-nav-trailing": "",
				children: n
			})
		]
	}), r && /* @__PURE__ */ P("h1", {
		ref: l,
		"data-lg-large-title": "",
		children: e
	})] });
}
// src/react/notification.tsx
var d1 = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, f1 = 16, p1 = 4, m1 = {
	openResponse: .562,
	openDamping: .63,
	closeResponse: .372,
	closeDamping: .8
}, h1 = {
	openResponse: .865,
	openDamping: .74,
	closeResponse: .372,
	closeDamping: .8
}, g1 = .17, _1 = 17, e0 = 160;
function t0({ title: e, icon: t, time: n, action: r, onDismiss: i, dismissLabel: a = "Dismiss", children: o, ref: s, ...c }) {
	let l = re(), u = f(null), d = ue(u, s), [m, h] = p(!1), g = ut(l), _ = f({
		shown: 0,
		way: 0
	}), v = () => g || !u.current?.previousElementSibling;
	return K(() => {
		u.current?.toggleAttribute("data-lg-slides", v());
	}, [g]), lr(!m, !1, (e) => {
		let t = u.current;
		!g && t && ((e === 0 || e === 1) && (_.current.way = Math.min(e0, t.getBoundingClientRect().bottom + _1)), _.current.shown = e);
	}, {
		...g ? d1 : m1,
		waitForGlass: u,
		movesLayout: !1
	}), lr(!m, !1, (e) => {
		let t = u.current;
		if (!t || !v()) return;
		let n = 1 - e, r;
		if (g) $(l, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + f1)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e)))
		}), r = n * p1;
		else {
			let { shown: n, way: i } = _.current, a = g1 + .83 * Math.max(0, e), o = e === 1 && n === 1;
			$(l, t, {
				transform: o ? "" : `translate3d(0,${(Math.max(-1, n - 1) * i).toFixed(2)}px,0) scale(${a.toFixed(4)},1)`,
				opacity: o ? "" : String(Math.min(1, Math.max(0, e * 12)))
			}), r = p1 * Math.max(0, 1 - e / .6);
		}
		(r = Math.round(r * 2) / 2) > 0 ? t.style.setProperty("--_lg-soft", `blur(${r}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...g ? d1 : h1,
		waitForGlass: u,
		onRest: () => {
			m && i?.();
		}
	}), /* @__PURE__ */ F(tr, {
		floating: "banner",
		enter: !0,
		adaptive: !1,
		radius: g ? 20 : 23,
		...c,
		ref: d,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ P("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ F("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ P("strong", { children: e }), o]
			}),
			n && /* @__PURE__ */ P("time", { children: n }),
			r && /* @__PURE__ */ P(hn, {
				type: "button",
				onClick: r.onClick,
				children: r.label
			}),
			i && /* @__PURE__ */ P(hn, {
				type: "button",
				"aria-label": a,
				onClick: () => h(!0),
				children: /* @__PURE__ */ P("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					children: /* @__PURE__ */ P("path", {
						d: "M3 3L13 13M13 3L3 13",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round"
					})
				})
			})
		]
	});
}
function n0(e, t, n) {
	let r = re(), i = f(/* @__PURE__ */ new Map()), a = f(/* @__PURE__ */ new Map()), o = f(null);
	s(() => () => {
		o.current?.(), o.current = null;
	}, []), K(() => {
		let t = e.current, n = t?.nextElementSibling, s = [...t?.children ?? [], ...n ? [n] : []], c = i.current;
		i.current = new Map(s.map((e) => [e, e.offsetTop]));
		for (let e of a.current.keys()) i.current.has(e) || a.current.delete(e);
		if (ne()) return;
		for (let [e, t] of i.current) {
			let n = c.get(e);
			if (n === void 0 || n === t) continue;
			let r = a.current.get(e) ?? {
				away: 0,
				speed: 0
			};
			r.away += n - t, a.current.set(e, r), e.style.translate = `0 ${r.away}px`;
		}
		if (!a.current.size || o.current) return;
		let l = 0, u = 2 * Math.PI / d1.closeResponse;
		o.current = dt(r, (e) => {
			let t = l ? Math.min(.05, (e - l) / 1e3) : 1 / 120;
			l = e;
			let n = Math.exp(-u * t);
			for (let [e, r] of a.current) {
				let i = r.speed + u * r.away;
				r.away = (r.away + i * t) * n, r.speed = i * n - u * r.away, Math.abs(r.away) < .1 && Math.abs(r.speed) < 5 ? (a.current.delete(e), e.style.translate = "") : e.style.translate = `0 ${r.away.toFixed(2)}px`;
			}
			return a.current.size || (o.current = null), a.current.size > 0;
		}, !0);
	}, [t, n]);
}
function r0({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = fe(t, n, r), u = c(), d = f(null);
	return n0(d, e, s), e.length ? /* @__PURE__ */ F("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ P("div", {
			id: u,
			ref: d,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ P(t0, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ P(mn, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/toggle-button.tsx
function i0({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = R(), [o, s] = fe(e, t, n);
	return /* @__PURE__ */ P(mn, {
		...i,
		variant: o ? "prominent" : "plain",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
// src/react/inspector.tsx
function a0({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
	let o = c();
	return /* @__PURE__ */ F(tr, {
		as: "aside",
		radius: 24,
		floating: !0,
		adaptive: !1,
		"aria-labelledby": a["aria-label"] ? void 0 : o,
		...a,
		"data-lg-inspector": "",
		children: [
			/* @__PURE__ */ F("div", {
				"data-lg-inspector-heading": "",
				children: [/* @__PURE__ */ P("h2", {
					id: o,
					children: e
				}), t && /* @__PURE__ */ P("button", {
					type: "button",
					"aria-label": n,
					onClick: t,
					children: "×"
				})]
			}),
			/* @__PURE__ */ P("div", {
				"data-lg-inspector-body": "",
				children: r
			}),
			i
		]
	});
}
// src/react/split-button.tsx
function o0({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	let o = ut(re());
	return /* @__PURE__ */ F(ah, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ P(oh, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ P(sh, {}),
			/* @__PURE__ */ F(nl, { children: [/* @__PURE__ */ P(il, {
				render: /* @__PURE__ */ P(oh, {}),
				"aria-label": n,
				disabled: i,
				children: /* @__PURE__ */ P("svg", {
					viewBox: "0 0 16 16",
					"aria-hidden": "true",
					children: /* @__PURE__ */ P("path", {
						d: "m3 6 5 5 5-5",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}), /* @__PURE__ */ P(su, {
				...o ? {
					offset: 0,
					alignOffset: -2
				} : {},
				"aria-label": n,
				children: r
			})] })
		]
	});
}
export { hd as GlassActionSheet, nf as GlassActionSheetAction, ef as GlassActionSheetDescription, tf as GlassActionSheetPopup, _d as GlassActionSheetTitle, gd as GlassActionSheetTrigger, mn as GlassButton, la as GlassCallout, r1 as GlassColorPicker, hp as GlassComposer, rl as GlassContextMenu, cl as GlassContextMenuTrigger, rp as GlassDatePicker, mo as GlassDialog, mo as GlassSheet, rs as GlassDialogAction, ns as GlassDialogActions, is as GlassDialogClose, is as GlassSheetClose, ts as GlassDialogDescription, go as GlassDialogPopup, es as GlassDialogTitle, es as GlassSheetTitle, ho as GlassDialogTrigger, ho as GlassSheetTrigger, sf as GlassEditMenu, lf as GlassEditMenuItem, cr as GlassGroup, _p as GlassHighlight, a0 as GlassInspector, nl as GlassMenu, pu as GlassMenuActions, mu as GlassMenuHeading, fu as GlassMenuItem, su as GlassMenuPopup, hu as GlassMenuSeparator, gu as GlassMenuSubmenu, ed as GlassMenuSubmenuPopup, _u as GlassMenuSubmenuTrigger, il as GlassMenuTrigger, dr as GlassMorph, u1 as GlassNavigationBar, gp as GlassNotice, t0 as GlassNotification, r0 as GlassNotificationStack, pr as GlassPageControl, cd as GlassPopover, ud as GlassPopoverClose, fd as GlassPopoverPopup, dd as GlassPopoverTitle, ld as GlassPopoverTrigger, _t as GlassScene, mp as GlassSearchField, cm as GlassSegmented, um as GlassSegmentedItem, ug as GlassSelect, gg as GlassSelectGroup, _g as GlassSelectLabel, mg as GlassSelectOption, pg as GlassSelectPopup, e_ as GlassSelectSeparator, fg as GlassSelectTrigger, o1 as GlassSheetPopup, s1 as GlassSidebar, hm as GlassSlider, o0 as GlassSplitButton, c1 as GlassStepper, tr as GlassSurface, mm as GlassSwitch, sg as GlassTab, ig as GlassTabBar, i0 as GlassToggleButton, ah as GlassToolbar, oh as GlassToolbarButton, sh as GlassToolbarSeparator, ch as GlassToolbarSpacer, pd as PopoverPanel, ht as preloadGlassEngine, R as useGlassHaptic, re as useGlassScene, oe as useGlassSurface, X as useGlassSurfaceContext, ae as useGlassTelemetry, le as useGlassTone, Y as useHasGlassScene, z as vibrationFeedback };
