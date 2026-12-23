"use client";
import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p, useSyncExternalStore as m } from "react";
import { D as h, F as g, M as _, N as v, O as y, R as b, T as x, a as S, g as C, h as w, i as T, j as E, k as D, l as O, n as k, r as A, t as j, u as M, w as N } from "./range-BqYh7BUP.js";
import { Fragment as P, jsx as F, jsxs as I } from "react/jsx-runtime";
import { createPortal as L } from "react-dom";
// src/react/haptics.ts
var R = n(void 0), z = () => o(R);
function ee(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var B = n(null), V = n(null), te = n(null), H = n(null), U = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakMap(), G = typeof window < "u" ? u : s;
function ne(e, t) {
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
	n.addEventListener("pointerup", a, i), n.addEventListener("pointercancel", a, i), n.addEventListener("lostpointercapture", a, i), n.addEventListener("blur", o, { signal: r.signal }), n.addEventListener("keydown", (e) => {
		e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), o());
	}, i);
}
var K = 500;
function q() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < K;
			return e.current = -1e400, t;
		}
	}), []);
}
var J, re = () => typeof matchMedia == "function" && (J === void 0 && (J = matchMedia("(prefers-reduced-motion: reduce)") ?? null), J?.matches ?? !1), Y = () => o(B) !== null, ie = () => o(B)?.scene ?? null, ae = () => o(B)?.engine ?? null, oe = () => o(te);
function X() {
	let e = ie(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function se(e) {
	let t = o(B), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(H), [s, c] = p(null), [l, u] = p(null);
	e.labelsInGlass && s?.closest("[data-lg-ignore]") && (e = {
		...e,
		labelsInGlass: !1
	});
	let d = f(e);
	G(() => {
		d.current = e;
	});
	let m = f(null);
	G(() => {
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
	return G(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), s.setAttribute("data-lg-appearance", O ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		O,
		x
	]), G(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && le(e.options, d.current) || l.update(d.current);
	}, [
		l,
		ce(h),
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
var ce = (e) => Array.isArray(e) ? e.join(",") : e, Z = [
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
function le(e, t) {
	if (ce(e.radius) !== ce(t.radius)) return !1;
	for (let n of Z) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function ue(e) {
	let t = o(te), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function de(...e) {
	return a(fe(...e), e);
}
function fe(...e) {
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
function pe(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return G(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function me(e, t, n, r, i) {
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
function he(e, t, n, r, i) {
	let s = o(B), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	G(() => {
		p.current = n;
	});
	let m = f(null);
	return G(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? U.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || tt(e, n);
		} : r === "still" ? () => !1 : null, o = me(e, t, () => p.current, l.sameShapes, a);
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
var ge = null, _e = NaN, et = !1;
function tt(e, t) {
	return (e !== _e || t !== ge) && (_e = e, ge = t, et = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), et;
}
var nt = /* @__PURE__ */ new Map(), rt = () => {
	for (let [e, t] of nt) e.style.inset !== t && (e.style.inset = t);
	nt.clear();
};
function it(e, t, n, r = 0) {
	if (!e) return;
	let i = n[0]?.rect, a = i ? `${i.y + r}px ${t.width - i.x - i.width + r}px ${t.height - i.y - i.height + r}px ${i.x + r}px` : "0px";
	nt.size === 0 && queueMicrotask(rt), nt.set(e, a);
}
var at = /* @__PURE__ */ new WeakMap();
function ot(e, t, n, r) {
	if (e && t && (at.get(t) ?? !1) !== r) {
		at.set(t, r);
		for (let e of n) e?.toggleAttribute("data-lg-ignore", !r);
		r && e.invalidate(t);
	}
}
function st(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function ct(e, t) {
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
function lt(e, t, n, r = !0) {
	let i = f(n);
	G(() => {
		i.current = n;
	});
	let [a, o] = p(!1);
	return G(() => {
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
	e ? e.glide(t, n, r) : n && b(t, n);
}
var ut = () => globalThis.matchMedia?.("(hover:hover) and (pointer:fine)")?.matches ?? !1, dt = (e) => e ? e.platform === "mac" : ut();
function ft(e, t, n = !1) {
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
var pt = null, mt = null, ht = () => pt ??= Promise.all([
	import("./engine-B9V27W75.js"),
	import("./client-DgSiOOxC.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-DCvTK_oc.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), mt = e), (e) => {
	throw pt = null, e;
}), gt = () => {
	typeof window < "u" && (mt ? import("./client-DgSiOOxC.js").then((e) => e.warmRenderWorker()) : ht()).catch(() => {});
};
function _t(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.platform, t.platform) && Object.is(e.specular, t.specular);
}
function en({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", platform: m = "auto", specular: h = !1, children: g, ref: _, ...v }) {
	let [y, b] = p(null), [x, S] = p(null), C = de(b, _), T = {
		material: n,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		toneFlips: u,
		platform: m,
		specular: h
	}, E = f(T);
	G(() => {
		E.current = T;
	});
	let D = f(null);
	l(() => w(), []), G(() => {
		y && !mt && y.setAttribute("data-lg-platform", m === "auto" ? ut() ? "mac" : "ios" : m);
	}, [y, m]), G(() => {
		if (!y) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? y.closest(t) : null, a = E.current;
			n = r.createGlassScene({
				root: e ?? i ?? y,
				...a
			}), D.current = {
				scene: n,
				options: a
			}, S({
				scene: n,
				engine: r
			});
		};
		return mt ? i(mt) : ht().then((e) => {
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
	let O = x?.scene ?? null, [k, A] = p(null);
	G(() => {
		if (!O) return;
		let e = D.current;
		D.current = null;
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
		e?.scene === O && _t(e.options, t) || (O.configure(t), A(O.platform));
	}, [
		O,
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
	let j = O ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, M = d(() => ({
		scene: O,
		engine: x?.engine ?? null,
		fallback: j,
		root: y
	}), [
		O,
		x,
		j,
		y,
		k
	]);
	return /* @__PURE__ */ F("div", {
		...v,
		ref: C,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ F(B, {
			value: M,
			children: /* @__PURE__ */ F(R, {
				value: r,
				children: g
			})
		})
	});
}
// src/react/modal.ts
var tn = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new Set(), rn = n(!1);
function an(e) {
	let t = o(B)?.scene ?? null;
	s(() => {
		if (!e || !t || t.platform !== "ios") return;
		let n = (e) => {
			let n = (tn.get(t) ?? 0) + e;
			tn.set(t, n), t.root.toggleAttribute("data-lg-behind", n > 0);
			for (let e of nn) e();
		};
		return n(1), () => n(-1);
	}, [e, t]);
}
var on = (e) => (nn.add(e), () => void nn.delete(e)), sn = 1.2, cn = g.tickMs / 1e3;
function ln(e, t) {
	let n = e.save(), r = [];
	try {
		for (let e = 1; e * cn <= sn; e += 1) {
			let n = t(cn, e * cn);
			if (r.push(n), !n.moving) break;
		}
	} finally {
		n();
	}
	return r;
}
var un = (e, t) => ln({ save: () => D(e) }, (n) => {
	let r = !1;
	for (let t of e) r = v(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function dn(e, t) {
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
function fn(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function pn({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
var mn = "rgb(128 128 132 / .26)";
function hn({ specular: e, material: t, variant: n = "plain", tint: r = n === "prominent" ? "var(--lg-prominent-tint)" : void 0, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: h, type: g = "button", children: _, onPointerDown: v, onPointerMove: y, onPointerUp: b, onPointerCancel: x, onLostPointerCapture: S, onKeyDown: C, onKeyUp: w, onBlur: T, ...E }) {
	let D = ae(), O = ie(), k = o(H), A = function() {
		let e = o(B)?.scene ?? null, t = o(rn);
		return m(on, () => !!e && (tn.get(e) ?? 0) > 0, () => !1) && !t;
	}(), { ref: j, surface: M, element: N } = se({
		specular: e,
		radius: i,
		material: t,
		tint: A && r ? mn : r,
		labelsInGlass: s,
		bleed: c,
		appearance: l,
		adaptive: u,
		overhang: D ? 11 + D.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), P = de(j, h), L = d(() => D?.createPressMachine({
		scale: p,
		reducedMotion: re
	}), [D, p]), R = f(null), z = f(!1), ee = f(null), V = f(null), K = "data-lg-select-trigger" in E, q = he(M, "press", (e, t, n) => {
		if (!L || !D) return {
			shapes: [],
			moving: !1
		};
		L.size(n.size.width, n.size.height);
		let r = L.advance(t), i = !r.moving && !L.pressed && r.light === 0 && !r.glow?.strength && r.scale === 1, a = i ? [] : D.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = fn(r.body, o, c), u = O?.controllers && r.moving ? dn(L.revision, () => ln(L, (e) => L.advance(e))) : void 0;
		l ? U.set(n.element, r.body) : U.delete(n.element), u ? W.set(n.element, u) : W.delete(n.element);
		let d = u?.plan((e) => ({ transform: fn(e.body, o, c) })), f = s && !k;
		return ee.current && $(O, ee.current, { transform: f ? "" : l }, f ? void 0 : d), V.current && (K || V.current.style.borderRadius || V.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (V.current.style.borderRadius = l && a[0] ? pn(r.body, a[0].radii) : "", $(O, V.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	G(() => () => {
		R.current = null, N?.removeAttribute("data-lg-press"), N && (U.delete(N), W.delete(N));
	}, [N, L]);
	let J = (e, t = !1) => {
		!E.disabled && L && (N?.setAttribute("data-lg-press", "held"), L.press(e, t), q());
	}, Y = a(() => {
		R.current = null, L?.pressed && (N?.setAttribute("data-lg-press", "return"), L.release(), q());
	}, [
		N,
		L,
		q
	]);
	return G(() => {
		E.disabled && Y();
	}, [E.disabled, Y]), G(() => {
		if (!O?.controllers || !N || !L) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && R.current !== null && (L.move(ct(t, N)), q());
		};
		return N.addEventListener("touchmove", e, { passive: !0 }), () => N.removeEventListener("touchmove", e);
	}, [
		O,
		N,
		L,
		q
	]), /* @__PURE__ */ F("button", {
		...E,
		type: g,
		ref: P,
		"data-lg-button": "",
		"data-lg-prominent": n === "prominent" && !A || void 0,
		"data-lg-colorless": A ? r ? "tint" : "" : void 0,
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || R.current !== null || (R.current = e.pointerId, z.current = !1, ne(e.currentTarget, e.pointerId), J(ct(e, e.currentTarget), e.pointerType === "mouse"));
		}, v),
		onPointerMove: Q((e) => {
			e.pointerId === R.current && N && L && (L.move(ct(e, N)), q());
		}, y),
		onPointerUp: Q((e) => {
			if (e.pointerId !== R.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			z.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), Y();
		}, b),
		onClickCapture: (e) => {
			z.current && e.detail > 0 ? (z.current = !1, e.preventDefault(), e.stopPropagation()) : E.onClickCapture?.(e);
		},
		onPointerCancel: Q((e) => {
			e.pointerId === R.current && Y();
		}, x),
		onLostPointerCapture: Q((e) => {
			e.pointerId === R.current && Y();
		}, S),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || J(void 0, _n());
		}, C),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && Y();
		}, w),
		onBlur: Q(() => {
			L?.pressed && Y();
		}, T),
		children: /* @__PURE__ */ I(te, {
			value: M,
			children: [/* @__PURE__ */ F("span", {
				ref: ee,
				"data-lg-button-face": "",
				children: _
			}), /* @__PURE__ */ F("span", {
				ref: V,
				"data-lg-button-ring": "",
				"data-lg-select-ring": K ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function gn({ onPointerDown: e, disabled: t, ...n }) {
	let r = er(t);
	return /* @__PURE__ */ F("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
var _n = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? !1;
function er(e = !1, t = "action", n = null) {
	let r = ie(), i = ae(), a = f(null), o = f(null), s = f(null);
	return G(() => () => {
		s.current?.(), o.current?.(), a.current = null;
	}, [
		r,
		i,
		t,
		n
	]), G(() => {
		e && s.current?.();
	}, [e]), (c) => {
		if (c.defaultPrevented || c.button !== 0 || e || s.current || !r || !i || re()) return;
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
			reducedMotion: re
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
		s.current = x, p.addEventListener("pointermove", v, !0), r.controllers && c.pointerType === "touch" && u.addEventListener("touchmove", y, { passive: !0 }), p.addEventListener("pointerup", b, !0), p.addEventListener("pointercancel", b, !0), p.addEventListener("blur", x), f.size(h, g), f.press(ct(c, u), l, !1);
		let S = r.controllers && !u.style.transform && !u.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), C = r.animate((e, t) => {
			let i = f.advance(t), a = fn(i.body, h, g);
			return S ? r.glide(u, { transform: a }, i.moving ? dn(f.revision, () => ln(f, (e) => f.advance(e))).plan((e) => ({ transform: fn(e.body, h, g) })) : void 0) : a && u.style.getPropertyValue("--_lg-action-transform") !== a ? u.style.setProperty("--_lg-action-transform", a) : a || u.style.removeProperty("--_lg-action-transform"), n && i.glow && n.setShapes(i.glow.strength ? [O("body", {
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
function tr(e, t) {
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
function nr(e) {
	let n = o(H), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = se({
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick || "data-lg-stepper" in x, D = er(!E || !!w?.props.disabled || !!x.disabled, "surface", C);
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = de(S, b, w?.props.ref), k = /* @__PURE__ */ F(te, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...tr(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var rr = 24 / 7.33, ir = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap();
function or(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && ar.get(n);
	if (!n || !r || n.parentElement !== t) return st(e, t);
	let { x: i, y: a, scale: o } = r, s = e.offsetParent === n ? {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	} : st(e, n);
	return {
		x: n.offsetLeft + i + n.offsetWidth * (1 - o) / 2 + s.x * o,
		y: n.offsetTop + a + n.offsetHeight * (1 - o) / 2 + s.y * o,
		width: s.width * o,
		height: s.height * o
	};
}
function sr(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var cr = 0;
function lr({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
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
	}, { ref: x, surface: S, element: C } = se({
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
	let w = de(x, u), T = a((e) => {
		let t = sr(e);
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
		let t = Math.max(0, i) * rr * (ir.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r && !M();
		for (let o of g.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? or(o.element, e) : st(o.element, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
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
			let n = st(t.element, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = Math.ceil((o + 4) / 32) * 32;
		return l > v.current && (v.current = l, _.current.surface?.update(y())), n;
	}, [T, i]), D = he(S, "members", () => ({
		shapes: E(),
		moving: !1
	}), "layout"), O = a(() => {
		_.current.surface?.setShapes(E(), "members"), D();
	}, [E, D]), k = d(() => ({ join(e, t) {
		let n = {
			id: cr += 1,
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
				return sr(n);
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
	return /* @__PURE__ */ F("div", {
		"data-lg-group": "",
		...m,
		ref: w,
		children: /* @__PURE__ */ F(te, {
			value: S,
			children: /* @__PURE__ */ F(H, {
				value: k,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function ur(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = ie(), p = f(h(Number(t))), m = f(n), g = f(i);
	return G(() => {
		m.current = n, g.current = i;
	}), G(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			E(t, n);
			return;
		}
		if (re() || !t.active && t.value === n) {
			E(t, n), m.current(n), g.current?.();
			return;
		}
		_(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, h = () => d?.controllers ? dn(i, () => un([t], () => t.value).map((e) => e.value)) : void 0;
		return m.current(t.value, h()), ft(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = v(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), m.current(t.value, i ? h() : void 0), i || g.current?.(), i;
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
function dr(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function fr({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = de(l, s), d = ie(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			ir.set(n, dr(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : dr(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? ar.set(r, o(e)) : ar.delete(r), $(d, r, s(e), t?.plan(s));
			}
		}
	}, h = ur(t, t, m, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return G(() => {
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
	]), /* @__PURE__ */ F(lr, {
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
		children: e.toArray(o).map((e, n) => /* @__PURE__ */ F("div", {
			"data-lg-piece": "",
			inert: !t && n > 0,
			children: e
		}, typeof e == "object" && "key" in e ? e.key : n))
	});
}
// src/react/page-control.tsx
var pr = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function mr({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = z(), [v, y] = pe(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = ie(), [x, S] = p(null), C = de(h, S), w = f(null), T = Math.max(0, pr(e)), E = Math.min(T, Math.max(3, pr(i))), D = (e) => Math.max(0, Math.min(T - 1, pr(e))), O = D(v), k = Math.min(T - E, Math.max(0, O - Math.floor(E / 2))), A = (e, t, n = !1) => {
		let r = w.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(E - 1, Math.max(0, a)) : a;
		y(D(r.first + s));
	}, j = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || w.current || !E) return !1;
		let r = t === null ? st(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / E || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
		return w.current = {
			id: t,
			origin: e,
			start: s,
			first: k,
			pitch: a,
			rtl: i
		}, x.setAttribute("data-lg-scrubbing", ""), A(e, t, !0), !0;
	}, M = () => {
		x?.removeAttribute("data-lg-scrubbing"), w.current = null;
	}, N = lt(b, x, {
		down: ({ x: e }) => j(e, null),
		move: ({ x: e }) => A(e, null),
		up: (e, t) => {
			e && t && A(t.x, null), M();
		}
	}, !o);
	if (G(() => () => {
		x?.removeAttribute("data-lg-scrubbing"), w.current = null;
	}, [x, o]), !T || T === 1 && a) return null;
	let P = (e, t = !1) => {
		w.current?.id === e.pointerId && (t && A(e.clientX, e.pointerId), M());
	};
	return /* @__PURE__ */ F(nr, {
		...g,
		ref: C,
		radius: "capsule",
		floating: !0,
		role: "slider",
		"aria-label": g["aria-label"] ?? "Page",
		"aria-valuemin": 1,
		"aria-valuemax": T,
		"aria-valuenow": O + 1,
		"aria-valuetext": g["aria-valuetext"] ?? `${O + 1} of ${T}`,
		"aria-disabled": o || void 0,
		tabIndex: o ? -1 : g.tabIndex ?? 0,
		"data-lg-pages": "",
		onPointerDown: (e) => {
			s?.(e), o || e.defaultPrevented || e.button !== 0 || w.current || N && e.pointerType === "touch" || j(e.clientX, e.pointerId) && ne(e.currentTarget, e.pointerId);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || A(e.clientX, e.pointerId);
		},
		onPointerUp: (e) => {
			l?.(e), P(e, !0);
		},
		onPointerCancel: (e) => {
			u?.(e), P(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), P(e);
		},
		onKeyDown: Q((e) => {
			if (o || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, n = {
				ArrowLeft: O - t,
				ArrowRight: O + t,
				ArrowUp: O + 1,
				ArrowDown: O - 1,
				Home: 0,
				End: T - 1,
				PageUp: O + E,
				PageDown: O - E
			};
			Object.hasOwn(n, e.key) && (e.preventDefault(), y(D(n[e.key])));
		}, m),
		children: /* @__PURE__ */ F("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: E }, (e, t) => {
				let n = k + t, r = t === 0 && k > 0 || t === E - 1 && k + E < T;
				return /* @__PURE__ */ F("span", {
					"data-lg-dot": "",
					"data-edge": r || void 0,
					"data-selected": O === n || void 0
				}, n);
			})
		})
	});
}
// src/motion/menu.ts
var hr = {
	dampingRatio: .75,
	response: .35
}, gr = {
	dampingRatio: .8,
	response: .49
}, _r = {
	dampingRatio: 1,
	response: .14
}, ei = {
	dampingRatio: 1,
	response: .21
}, ti = {
	dampingRatio: .8,
	response: .315
};
function ni() {
	return {
		open: h(),
		kick: h(),
		groupKick: h(),
		scale: h(1),
		round: h(1),
		label: h(),
		trigger: h(1),
		union: h(),
		elapsed: 0
	};
}
function ri(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? hr : gr;
	if (_(e.open, r, i), _(e.trigger, 1 - r, i), _(e.kick, +!n, _r), _(e.groupKick, n || t ? 0 : 1, gr), _(e.round, t && n ? 0 : 1, i), _(e.scale, n ? 1 : 2, ei), _(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), _(e.label, r, t ? ei : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ii(e)) E(t, t.target);
}
var ii = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function ai(e, t) {
	let n = e.open.target === 1, r = n ? hr : gr, i = e.elapsed;
	e.elapsed += t;
	let a = !1;
	function o(n, r, o, s) {
		i < r && e.elapsed >= r ? (v(n, r - i), _(n, o, s), a = v(n, e.elapsed - r) || a) : a = v(n, t) || a;
	}
	for (let n of [
		e.open,
		e.label,
		e.trigger
	]) a = v(n, t) || a;
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, gr), o(e.scale, n ? .084 : .07, 1, ti), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var oi = (e, t, n) => e + (t - e) * n, si = (e) => Math.min(1, Math.max(0, e)), ci = (e) => {
	let t = si(e);
	return t * t * (3 - 2 * t);
};
function li(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = oi(f, 1, d), m = n.width * p, h = t.popover ? oi(n.width * f, n.height, d) : oi(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, si((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : ci((d - .06) / .2), w = oi(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = si(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * si(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = oi(A, M, C), N = oi(j, N, C);
	let P = a ? 0 : 1 - ci((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, oi(t.radius, n.width, si(e.round.value)) * p),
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
		iconAlpha: i ? 1 - si(d) : si(w),
		contentAlpha: si(e.label.value) * (a ? ci((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * oi(.65, .2, si((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * si(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function ui(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
// src/react/panel-morph.ts
var di = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function fi(e, t, n, r = 1, i = null) {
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
function pi(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function mi(e, t, n) {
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
var hi = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, gi = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, _i = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function ea() {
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
var ta = /* @__PURE__ */ new WeakMap();
function na(e, t) {
	if (!e?.controllers) return () => {};
	ta.set(t, (ta.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = ta.get(t) - 1;
		ta.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var ra = /* @__PURE__ */ new WeakMap();
function ia({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || re() || !!s?.error;
	ri(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), g = n.current;
	if (!g) return;
	if (c && h) {
		let e = g.button, n = g.panel, i = U.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (ra.get(c) ?? 0)) && (ra.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && mi(o.current, g.button, r);
	let _ = s?.controllers, v = i.hasAttribute("data-lg-popover-clip"), y = v && c && !m ? na(s, c.element) : () => {}, b = !1, x = performance.now(), S = v || !!_, C = ea(), w = !1, T = (t, n) => li(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: v,
		still: S,
		radius: l
	}), E = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return S ? { opacity: t } : {
			transform: gi(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : _i(e)
	} : {
		opacity: "0",
		transform: _i(e)
	}, k = (n) => {
		let i = h ? W.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return dn(`${x}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? U.get(r) : void 0, s = 0;
			return ln({ save: () => function(e) {
				let t = D(ii(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: ai(e, r) && !(t && hi(e)),
				view: T(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = T(f, h ? U.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? di : null, y = [fi(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && y.push(fi(p.button, 1e400, p.merge, 1, g)), c?.setShapes(y, "morph");
		let x = _ && s && c && !m && !l, D = p;
		if (x) {
			if (t) D = C.push(s, c, p);
			else if (!w) return;
			if (t && !C.visible) {
				if (e.open.value !== 0) return;
				D = p;
			}
		}
		let A = x && !v && h && (!t || C.visible) ? k(f) : void 0;
		if (D) {
			let e = D.panel, { width: n, height: r } = f.panel;
			i.style.clipPath = D.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${D.corner}px)`;
		}
		if (S ? D && $(s, v ? i : a, E(D)) : (a.style.transformOrigin = gi(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? ui(p.blur, p.contentAlpha) : ""), $(s, a, E(p))), !u) return;
		let j = h && p.buttonScale > .01 ? _i(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
		if (N && h) {
			if (_ && b && p.buttonScale <= .01 && r.hasAttribute("data-lg-face-proxied")) return;
			if (b = p.buttonScale <= .01, $(s, N, O(p), A?.plan(O)), N.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - p.grown / .14));
				N.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		j && r.style.setProperty("--lg-menu-icon-transform", j), r.style.setProperty("--lg-menu-icon", M);
	}, j = () => {
		y(), t ? c?.setShapes([], "morph") : (pi(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = ft(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), w = !0;
		let i = ai(e, r), a = _ && t && hi(e);
		return a && ri(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !v && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), y();
	};
}
// src/react/callout.tsx
var aa = 10;
function oa(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - aa / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: aa,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: aa,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: aa
	} : {
		x: -11,
		y: l,
		width: 12,
		height: aa
	};
}
var sa = {
	half: 13.7,
	round: 2.7,
	merge: 4
};
function ca(e, t) {
	let { half: n } = sa, r = t.width > t.height, i = r ? t.x < 0 ? 0 : e.width : t.x + t.width / 2, a = r ? t.y + t.height / 2 : t.y < 0 ? 0 : e.height;
	return {
		x: i - n,
		y: a - n,
		width: 2 * n,
		height: 2 * n
	};
}
function la(e, t, n, r = !1) {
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
			merge: sa.merge
		}, r = -sa.round;
		return [t, {
			...t,
			rect: ca(e, n),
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
function ua({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = da({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ F("div", {
		...c,
		"data-lg-callout": "",
		ref: l,
		style: {
			borderRadius: t,
			...c.style
		},
		children: /* @__PURE__ */ F(te, {
			value: u,
			children: s
		})
	});
}
function da({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s }) {
	let { ref: c, element: l, surface: u } = se({
		radius: t,
		floating: "popover",
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), d = de(c, o), f = ie(), p = !dt(f);
	return G(() => f?.requestFrame(), [f, e]), he(e ? u : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !l) return {
			shapes: la(i.size, i.radii, null),
			moving: !1
		};
		let a = st(e, l), o = U.get(e), c = oa(i.size, t, o ? {
			...o,
			x: a.x + o.x,
			y: a.y + o.y
		} : a);
		return {
			shapes: la(i.size, i.radii, c, p),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: d,
		surface: u
	};
}
// src/react/dialog.tsx
var fa = .404, pa = {
	dampingRatio: 1,
	response: 2 * Math.PI * fa / 9.233413476
}, ma = {
	dampingRatio: 1,
	response: .34
}, ha = {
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
function ga(e = 0, t = !1) {
	return {
		mac: t,
		scale: h(e ? 1 : t ? ha.from : 1.2),
		shift: h(e),
		alpha: h(0),
		scrim: h(0)
	};
}
var _a = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function eo(e, t, n, r = 0) {
	let i = r !== 0;
	e.mac ? _(e.scale, t ? 1 : ha.to, t ? ha.open : ha.close) : _(e.scale, 1, pa), _(e.shift, t ? 0 : r, ma), i ? E(e.alpha, 1) : _(e.alpha, Number(t), pa), _(e.scrim, Number(t), i ? ma : pa), n && to(e);
}
function to({ scale: e, shift: t, alpha: n, scrim: r }) {
	for (let i of [
		e,
		t,
		n,
		r
	]) E(i, i.target);
}
function no(e, t, n) {
	let r = e.target - e.value, i = t / n;
	return Math.abs(r) <= i ? (E(e, e.target), !1) : (e.value += Math.sign(r) * i, !0);
}
function ro(e, t) {
	let n = v(e.scale, t);
	if (e.mac) {
		let { fadeIn: r, fadeOut: i, scrim: a } = ha, o = no(e.alpha, t, e.alpha.target ? r : i), s = no(e.scrim, t, a);
		return o || s || n && e.alpha.target === 1;
	}
	return n = v(e.shift, t) || n, n = v(e.alpha, t) || n, n = v(e.scrim, t) || n;
}
function io(e, t) {
	let n = {
		mac: e.mac,
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: oo(n.alpha.value),
		backdrop: oo(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (ro(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 : _a(n)) || e === 59) {
			to(n), i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var ao = {
	light: .23,
	dark: .48
}, oo = (e) => Math.min(1, Math.max(0, e)), so = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function co(e) {
	return [...e.querySelectorAll(so)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var lo = (e) => e.props, uo = (e) => e && i(e) ? lo(e).ref : void 0, fo = (e) => e, po = n(null), mo = (e) => {
	let t = o(po);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function ho({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = pe(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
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
	return /* @__PURE__ */ F(po, {
		value: C,
		children: o
	});
}
function go({ render: e, ref: n, onClick: r, ...a }) {
	let o = mo("GlassDialogTrigger"), s = de(o.trigger, n, uo(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(fo(e), {
			...tr(lo(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? lo(e).children);
	}
	return /* @__PURE__ */ I(hn, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && L(a.children, o.faceHost)]
	});
}
function _o({ container: e, ...t }) {
	let n = o(B), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? L(/* @__PURE__ */ F(H, {
		value: null,
		children: /* @__PURE__ */ F(es, { ...t })
	}), r) : null;
}
function es({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, lowerRadius: o = a, placement: c = "center", width: l, backdrop: u = !0, contained: m = !1, autoFocus: h = !0, style: g, children: _, onKeyDown: v, ref: y, ...b }) {
	let x = mo("GlassDialogPopup"), S = ie(), C = !dt(S);
	an(x.open);
	let [w, T] = p(x.open), E = f(null), D = f(null), O = f(null), k = f(null), A = f(null), j = f(!1);
	x.open && !w && T(!0);
	let M = d(() => o === a ? a : [
		a,
		a,
		o,
		o
	], [a, o]), { ref: P, surface: L } = se({
		body: !0,
		floating: !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		solid: n,
		dim: C && u ? ao[r ?? S?.appearance ?? "light"] : 0,
		appearance: r,
		adaptive: i,
		radius: M,
		overhang: 28,
		labelsInGlass: !1
	}), R = de(E, P, y);
	if (G(() => {
		if (!w) return;
		let e = E.current, t = D.current;
		if (!e || !t) return;
		let n = x.open;
		if (n && S?.controllers && !S.error && !L) return;
		let r = c === "bottom", i = r ? e.offsetHeight + 40 : void 0, o = k.current ??= ga(i, !r && dt(S)), s = re(), l = !!(L && S && !S.error);
		eo(o, n, s, i);
		let u = l && !r && !s && !!S?.controllers, d = u ? na(S, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, o.scale.value), s = o.shift.value, c = oo(o.alpha.value), d = oo(o.scrim.value);
			O.current && $(S, O.current, { opacity: String(d) });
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
				$(S, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(S, t, {
					transform: f || u ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				});
			} else $(S, e, {
				transform: f ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(S, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = "");
		}, p = () => {
			d(), n ? (l && L?.setShapes([], "dialog"), $(S, e, null), O.current && $(S, O.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(S, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), O.current && (O.current.style.opacity = "1")) : (k.current = null, T(!1));
		};
		if (r && !s && S?.controllers && !S.error && O.current) {
			let t = io(o, n), r = N(S, [{
				element: e,
				frame: ({ transform: e, opacity: t }) => ({
					transform: e,
					opacity: t
				})
			}, {
				element: O.current,
				frame: (e) => ({ opacity: e.backdrop })
			}], t, {
				releaseOnFinish: n,
				interrupt: (e) => ro(o, e),
				done: () => {
					to(o), p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), s) {
			p();
			return;
		}
		let m = performance.now(), h = m, g = ft(S, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = ro(o, t);
			return !r && (e - m) / 1e3 >= fa ? (to(o), f(), p(), !1) : (f(), !i || r && !n && _a(o) ? (p(), !1) : !0);
		}, r);
		return () => {
			g(), d();
		};
	}, [
		x.open,
		w,
		S,
		L,
		a,
		c
	]), s(() => {
		if (x.open && !j.current) {
			j.current = !0;
			let e = document.activeElement;
			if (A.current = e instanceof HTMLElement ? e : null, h && E.current) {
				let e = E.current;
				(e.querySelector("[autofocus]") ?? co(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!x.open && j.current) {
			j.current = !1;
			let e = E.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((x.trigger.current?.isConnected ? x.trigger.current : null) ?? (A.current?.isConnected ? A.current : null))?.focus({ preventScroll: !0 }), A.current = null;
		}
	}, [
		x.open,
		x.trigger,
		h
	]), s(() => {
		if (!x.open || !x.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), x.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [x]), !w) return null;
	let z = (e) => {
		let t = E.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = co(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ I("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": c,
		"data-contained": m ? "" : void 0,
		style: { pointerEvents: x.open ? void 0 : "none" },
		children: [/* @__PURE__ */ F("div", {
			ref: O,
			"data-lg-dialog-backdrop": "",
			"data-dim": u ? "" : void 0,
			style: { colorScheme: r ?? S?.appearance },
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				x.open && x.dismissible && e.target === e.currentTarget && x.setOpen(!1);
			}
		}), /* @__PURE__ */ F("div", {
			...b,
			ref: R,
			id: x.popupId,
			role: x.role,
			"aria-modal": "true",
			"aria-labelledby": b["aria-label"] ? void 0 : b["aria-labelledby"] ?? (x.hasTitle ? x.titleId : void 0),
			"aria-describedby": b["aria-describedby"] ?? (x.hasDescription ? x.descriptionId : void 0),
			inert: !x.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: l,
				borderRadius: `${a}px ${a}px ${o}px ${o}px`,
				"--lg-dialog-radius": `${a}px`,
				...g
			},
			onKeyDown: Q(z, v),
			children: /* @__PURE__ */ F(te, {
				value: L,
				children: /* @__PURE__ */ F("div", {
					ref: D,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ F(rn, {
						value: !0,
						children: _
					})
				})
			})
		})]
	});
}
function ts({ id: e, children: t, ...n }) {
	let r = mo("GlassDialogTitle"), i = r.registerTitle;
	return G(() => i(), [i]), /* @__PURE__ */ F("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function ns({ id: e, ...t }) {
	let n = mo("GlassDialogDescription"), r = n.registerDescription;
	return G(() => r(), [r]), /* @__PURE__ */ F("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function rs({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ F("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function is({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = mo("GlassDialogAction");
	return /* @__PURE__ */ F(gn, {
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
function as({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ F(is, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var os = (e) => !!e && e !== "none";
function ss(e) {
	return os(e.transform) || os(e.translate) || os(e.rotate) || os(e.scale) || os(e.perspective) || os(e.filter) || os(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function cs(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (ss(getComputedStyle(t))) return t;
	return null;
}
function ls(e) {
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
function us(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/submenu-motion.ts
var ds = .4, fs = .03125, ps = (e) => Math.min(1, Math.max(0, e)), ms = (e) => {
	let t = ps(e);
	return t * t * (3 - 2 * t);
};
function hs(e, { panel: t, side: n }, r, i) {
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
			alpha: ps(e * 2.5),
			rows: ps(e * 4)
		};
	}
	let s = ds + .6 * e, c = {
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
		alpha: ps(e * 2.2),
		rows: ms((e - .55) / .4)
	};
}
function gs(e, t, n) {
	e && (e.style.scale = String(1 - fs * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function _s({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, h = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, g = ea(), _ = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([fi(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = g.push(a, o, e), g.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(ps(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, b = (e) => i.current && hs(e, i.current, r, d), x = () => {
		h(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, S = performance.now(), C;
	if (n) {
		let t = S, n = ps(e.value), r = b(n);
		C = (a) => {
			let o = ps((a - t) / 84), s = y([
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
			return c && (c.style.scale = String(1 - n * fs * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (E(e, 0), x(), !1);
		}, C(t);
	} else {
		let t = () => {
			gs(c, l, e.value);
			let t = b(e.value);
			t && _(t);
		};
		C = (n) => {
			let r = v(e, Math.max(0, (n - S) / 1e3));
			return S = Math.max(S, n), t(), r || x(), r;
		}, t();
	}
	let w = ft(a, C);
	return () => {
		w(), h();
	};
}
// src/react/menu.tsx
var ec = {
	dampingRatio: .75,
	response: .35
}, tc = {
	dampingRatio: .8,
	response: .49
}, nc = 3, rc = -5, ic = 190, ac = n(null), oc = n(null), sc = (e) => {
	let t = o(ac);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function cc({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = pe(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = c(), v = a((e, t, n) => {
		e ? (g.current = t === "trigger" ? null : t ?? "panel", u(n ? {
			x: n.x,
			y: n.y
		} : null)) : t === "trigger" && s.current?.focus({ preventScroll: !0 }), o(e);
	}, [o]), y = d(() => ({
		open: i,
		setOpen: v,
		closeAll: () => v(!1, "trigger"),
		sub: !1,
		rootId: _,
		instant: !1,
		triggerId: `${_}-trigger`,
		popupId: `${_}-popup`,
		trigger: s,
		point: l,
		focusOnOpen: g,
		faceHost: m,
		setFaceHost: h
	}), [
		i,
		v,
		_,
		l,
		m
	]);
	return /* @__PURE__ */ F(ac, {
		value: y,
		children: r
	});
}
var lc = cc;
function uc({ ref: e, onClick: n, onKeyDown: r, render: a, ...o }) {
	let s = sc("GlassMenuTrigger"), c = de(s.trigger, e, gc(a)), l = {
		id: s.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": s.open,
		"aria-controls": s.open ? s.popupId : void 0,
		"data-lg-menu-open": s.open ? "" : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || s.setOpen(!s.open, e.detail === 0 ? "first" : "panel");
		}, n),
		onKeyDown: Q((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), s.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, r)
	};
	if (a && i(a)) {
		let { children: e, ...n } = o;
		return t(_c(a), {
			...tr(hc(a), {
				...n,
				...l
			}),
			ref: c
		}, e ?? hc(a).children);
	}
	let u = /* @__PURE__ */ F("span", {
		"data-lg-menu-face": "",
		children: o.children
	});
	return /* @__PURE__ */ I(hn, {
		...o,
		...l,
		ref: c,
		specular: !1,
		"data-lg-face-proxied": s.faceHost ? "" : void 0,
		children: [u, s.faceHost && L(u, s.faceHost)]
	});
}
var dc = 725, fc = 400, pc = 150;
function mc({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = sc("GlassContextMenuTrigger"), _ = de(g.trigger, a, gc(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = z(), x = (e, t, n) => g.setOpen(!0, n, {
		x: e,
		y: t
	}), S = (e) => {
		let t = e.target instanceof Element ? e.target : null;
		return !n && !e.defaultPrevented && !!t && e.currentTarget.contains(t) && !(r && t.closest(r)?.closest("[data-lg-context-trigger]") === e.currentTarget);
	}, C = {
		id: g.triggerId,
		tabIndex: h.tabIndex ?? (n ? void 0 : 0),
		"aria-haspopup": n ? void 0 : "menu",
		"aria-controls": g.open ? g.popupId : void 0,
		"data-lg-context-trigger": "",
		"data-lg-menu-open": g.open ? "" : void 0,
		onContextMenu: Q((e) => {
			S(e) && (e.preventDefault(), y(), x(e.clientX, e.clientY, "panel"));
		}, c),
		onKeyDown: Q((e) => {
			if (!n && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				x(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, l),
		onPointerDown: Q((e) => {
			if (e.pointerType !== "touch" || !S(e)) return;
			y();
			let { clientX: t, clientY: n } = e;
			v.current = {
				x: t,
				y: n,
				id: e.pointerId,
				start: performance.now(),
				timer: window.setTimeout(() => {
					v.current = null, x(t, n, "panel"), b?.("longPress");
				}, dc)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= pc ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= fc && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(_c(e), {
		...tr(hc(e), {
			...h,
			...C
		}),
		ref: _
	}, o ?? hc(e).children) : /* @__PURE__ */ F("div", {
		...h,
		...C,
		ref: _,
		children: o
	});
}
var hc = (e) => e.props, gc = (e) => e && i(e) ? hc(e).ref : void 0, _c = (e) => e, el = "[data-lg-menu-item]:not([aria-disabled=true])", tl = 150, nl = 600, rl = 27, il = 20, al = 6;
function ol(e, t, n) {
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
function sl(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var cl = 6;
function ll(e, t, n, r, i, a, o, s = ls(null), c = 8) {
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
function ul(e) {
	return /* @__PURE__ */ F(fl, { ...e });
}
var dl = n(null);
function fl(e) {
	let t = sc("GlassMenuPopup"), n = o(B), r = o(dl), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? L(/* @__PURE__ */ F(H, {
		value: null,
		children: /* @__PURE__ */ F(dl, {
			value: s,
			children: /* @__PURE__ */ F(pl, { ...a })
		})
	}), s) : null;
}
function pl({ side: e = "bottom", align: t, offset: n, alignOffset: r, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: m = 532, width: g, style: b, children: x, onKeyDown: S, onPointerMove: w, onPointerLeave: T, ref: D, role: O = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let M = sc("GlassMenuPopup"), N = ie(), L = dt(N), R = L && !M.sub && !M.point && !k && !A, z = A || L && !M.sub && !M.point, ee = !L && !M.sub && !M.point && !k, B = t ?? (ee ? "center" : "start"), H = n ?? (R ? nc : 0), U = r ?? (R ? rc : L && k && !M.sub ? -6 : 0), W = f(null), [ne, K] = p(M.open), [q, J] = p(null), Y = f(M.open);
	G(() => {
		Y.current = M.open;
	}, [M.open]);
	let ae = f(null), oe = f(null), X = f(void 0), ce = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(X.current), []);
	let [Z, le] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), ue = Z.open, fe = a((e, t = !1) => le((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), pe = d(() => ({
		openSub: M.open ? ue : null,
		swapped: Z.swapped,
		closing: !M.open,
		setOpenSub: fe
	}), [
		ue,
		Z.swapped,
		fe,
		M.open
	]), me = (e) => [...e.querySelectorAll(el)].filter((t) => t.closest("[data-lg-menu-popup]") === e), he = f(h());
	M.open && !ne && K(!0);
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
	}, [it]), ot = f(null), st = f(null), ct = f(null), lt = f(!1), { ref: $, surface: ut } = se({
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
	}), pt = de(W, $, D), mt = f(void 0), ht = a(() => {
		let r = W.current, i = ge.current;
		if (!r || !i) return;
		let a = M.trigger.current, o = M.sub ? null : M.point;
		mt.current === void 0 && (mt.current = cs(r));
		let s = ls(mt.current), c = null;
		if (o ? c = us(s, {
			left: o.x,
			top: o.y,
			width: 0,
			height: 0
		}) : a && (c = us(s, a.getBoundingClientRect())), !c) return;
		let l = M.stacked ? a?.closest("[data-lg-menu-popup]") : null;
		if (l && a) {
			let e = a.closest("[data-lg-menu-content]"), t = e && a.offsetParent === e ? l.offsetTop + a.offsetTop - e.scrollTop : c.y;
			c = {
				...c,
				x: l.offsetLeft,
				width: l.offsetWidth,
				y: t - 10
			}, r.style.width = `${c.width}px`;
		} else if (M.sub && a) {
			let e = a.closest("[data-lg-menu-popup]");
			if (e) {
				let t = us(s, e.getBoundingClientRect()), n = sl(a, e);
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
		}, d = L ? al : ee ? Math.max(8, Math.min(rl, (s.width - u.width) / 2)) : 8, f = getComputedStyle(r).direction === "rtl", p = c.x + c.width / 2 - s.width / 2, h = ll(c, u, l ? "bottom" : e, o || l ? "start" : ee && !t ? Math.abs(p) <= il ? "center" : p < 0 ? "start" : "end" : f && (e === "bottom" || e === "top") && B !== "center" ? B === "start" ? "end" : "start" : B, o || l ? 0 : H, l ? 0 : M.sub ? U - cl : U, M.sub && !l || z && !k ? "beside" : "over", s, d);
		M.sub && (r.style.transformOrigin = l ? "50% 0%" : h.side === "left" ? "100% 0%" : "0% 0%");
		let g = Math.round(h.left), _ = h.top;
		if (l) _ = Math.min(Math.max(d, c.y), s.height - d - h.maxHeight);
		else if (k && !M.sub && !o) {
			let e = i.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? i.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!lt.current && i.scrollHeight > h.maxHeight && (lt.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - h.maxHeight, e.offsetTop + e.offsetHeight / 2 - h.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t, r = s.height - d - h.maxHeight;
				_ = Math.min(Math.max(d, n), r), L && n > r && c.y - h.maxHeight >= d ? _ = c.y - h.maxHeight : L && n < d && c.y <= r && (_ = Math.max(d, c.y));
			}
		} else R && n === void 0 && h.side === "top" && (_ += nc);
		let v = Math.round(_);
		r.style.left = `${g}px`, r.style.top = `${v}px`, r.style.maxHeight = `${Math.floor(h.maxHeight)}px`, r.dataset.side = h.side, i.toggleAttribute("data-lg-upward", ee && h.side === "top" && u.height <= h.maxHeight);
		let y = {
			x: 0,
			y: 0,
			width: u.width,
			height: Math.floor(h.maxHeight)
		}, b = {
			...c,
			x: c.x - g,
			y: c.y - v
		};
		if (z) {
			let e = Math.min(y.width, Math.max(0, b.x + b.width / 2)), t = Math.min(y.height, Math.max(0, b.y + b.height / 2));
			b = h.side === "bottom" ? {
				x: e,
				y: 0,
				width: 0,
				height: 0
			} : h.side === "top" ? {
				x: e,
				y: y.height,
				width: 0,
				height: 0
			} : h.side === "right" ? {
				x: 0,
				y: t,
				width: 0,
				height: 0
			} : {
				x: y.width,
				y: t,
				width: 0,
				height: 0
			};
		}
		ot.current = {
			panel: y,
			button: b,
			side: h.side
		}, !M.sub && !o && !z && a && mi(et.current, ot.current.button, a), rt();
	}, [
		M.sub,
		M.stacked,
		M.trigger,
		M.point,
		e,
		B,
		H,
		U,
		m,
		k,
		z,
		L,
		ee,
		t,
		R,
		n,
		rt
	]), gt = o(V);
	G(() => {
		let e = W.current;
		if (ne && gt && e && !M.point) return gt.add(e), () => {
			gt.delete(e);
		};
	}, [
		ne,
		gt,
		M.point
	]), G(() => {
		if (!ne) return;
		mt.current = void 0, ht();
		let e = 0, t = (t) => {
			e || t?.target === ge.current || t && C(t) || (e = requestAnimationFrame(() => {
				e = 0, ht();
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
		ne,
		ht,
		M.trigger
	]);
	let _t = f(c);
	G(() => {
		_t.current = c;
	}, [c]), G(() => {
		if (M.sub || !ne) return;
		let e = W.current, t = _e.current, n = ge.current, r = M.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = M.open, a = M.point;
		if (i && a !== ct.current && (st.current = null, J(null), fe(null)), ct.current = a, L && i && (e.style.opacity = ""), L && !i && !re() && !N?.error) {
			let t = null;
			return ft(N, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / ic);
				return e.style.opacity = String(r * r), r > 0 || (st.current = null, K(!1), !1);
			});
		}
		let o = st.current ??= ni();
		return ia({
			immediate: L,
			state: o,
			opening: i,
			geometry: ot,
			trigger: r,
			mask: t,
			inner: n,
			proxy: et,
			scene: N,
			surface: ut,
			radius: u,
			replace: !a && !z,
			popupTint: _t,
			onClosed() {
				st.current = null, K(!1);
			}
		});
	}, [
		M.open,
		M.sub,
		M.trigger,
		M.point,
		ne,
		N,
		u,
		ut,
		ht,
		O,
		fe,
		z,
		L
	]), G(() => {
		if (M.sub) return;
		let e = M.trigger.current;
		return () => {
			e && pi(e);
		};
	}, [
		M.sub,
		M.trigger,
		ne
	]), G(() => {
		let e = M.trigger.current;
		if (ne && M.stacked && e && N?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		M.stacked,
		M.trigger,
		ne,
		N
	]), G(() => {
		if (!M.sub || !ne || M.open && N?.controllers && !N.error && !ut) return;
		let e = W.current;
		if (!e) return;
		let t = +!!M.open, n = M.stacked ? {
			dampingRatio: .86,
			response: M.open ? .4 : .25
		} : M.open ? ec : tc, r = he.current, i = M.stacked && M.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (N?.controllers && !N.error && ut && _e.current) {
			let e = !!M.dismissing && !M.open;
			if (!re() && (e || !M.instant)) return e || _(r, t, n), _s({
				state: r,
				opening: M.open,
				dismissing: e,
				stacked: !!M.stacked,
				geometry: ot,
				scene: N,
				surface: ut,
				mask: _e.current,
				parent: i,
				labels: a,
				row: M.stacked ? M.trigger.current : null,
				radius: u,
				onClosed: () => K(!1)
			});
		}
		let s = performance.now();
		if (M.dismissing && i && a && !re() && !N?.error) {
			let t = s, n = Math.max(0, Math.min(1, r.value)), c = e.style.transformOrigin;
			e.style.transformOrigin = "50% 30%";
			let l = (t) => {
				let r = y([
					.22,
					.62,
					.34,
					1
				], t);
				e.style.opacity = String(Math.min(1, n * 4) * (1 - r)), e.style.transform = `translateY(${-10 * r}px) scale(${1 - .16 * r})`, a.style.opacity = String((1 - n * .5) * (1 - t)), i.style.scale = String(1 - n * .03125 * (1 - t));
			};
			l(0);
			let u = ft(N, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (E(r, 0), K(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = ot.current;
			if (M.stacked && n && _e.current) {
				gs(i, a, t);
				let { box: r, alpha: o } = hs(t, n, !0, u);
				ut?.setShapes([fi(r, u, 0, o)], "stack"), _e.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = ds + (1 - ds) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), _e.current && (_e.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (re() || M.instant || N?.error || L && !M.stacked) {
			E(r, t), c(), o(), M.open && (ut?.setShapes([], "stack"), _e.current && (_e.current.style.clipPath = "")), M.open || K(!1);
			return;
		}
		_(r, t, n);
		let l = (e) => {
			let t = v(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), M.open && M.stacked && ut?.setShapes([], "stack"), M.open || K(!1), !1);
		};
		c();
		let d = ft(N, l, !0);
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
		ne,
		N,
		ut,
		u
	]);
	let en = M.open && Z.stacked, tn = a((e) => {
		if (!e) return;
		W.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = ge.current;
		if (t) {
			let n = e.offsetTop - cl, r = e.offsetTop + e.offsetHeight + cl;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		J(e);
	}, []);
	if (s(() => {
		if (!M.open) return;
		let e = W.current;
		if (!e) return;
		let t = () => me(e), n = M.focusOnOpen.current;
		if (M.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? tn(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		M.open,
		M.focusOnOpen,
		tn
	]), s(() => {
		if (!M.open || M.sub && !M.stacked) return;
		let e = W.current;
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
		M.open || (lt.current = !1, clearTimeout(X.current), X.current = void 0, ae.current = null, oe.current = null, ce.current = {
			text: "",
			at: 0
		}, J(null), fe(null));
	}, [M.open, fe]), !ne) return null;
	let nn = (e) => {
		let t = W.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = me(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			tn(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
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
					let t = performance.now(), i = ce.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > nl || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), tn(c));
					return;
				}
			}
			e.preventDefault(), tn(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ F("div", {
		...j,
		ref: pt,
		id: M.popupId,
		role: O,
		"aria-labelledby": j["aria-label"] ? void 0 : j["aria-labelledby"] ?? M.triggerId,
		inert: !M.open,
		"data-lg-menu-tree": M.rootId,
		"data-lg-menu-subpanel": M.sub ? "" : void 0,
		"data-lg-menu-covered": en ? "" : void 0,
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
			transformOrigin: M.sub ? void 0 : B === "end" ? "100% 0%" : B === "center" ? "50% 0%" : "0% 0%",
			width: g,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			...b
		},
		onKeyDown: Q(nn, S),
		onPointerMove: Q((e) => {
			if (!M.open || en || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = oe.current;
			oe.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== W.current) {
				clearTimeout(X.current), X.current = void 0, ae.current = null;
				return;
			}
			let i = r?.closest(el) ?? null;
			if (!i && !ue && J(null), !i || i === q) {
				i === q && (clearTimeout(X.current), X.current = void 0, ae.current = null);
				return;
			}
			if (ae.current === i) return;
			let a = () => {
				if (X.current = void 0, ae.current = null, !Y.current) return;
				W.current?.setAttribute("data-lg-pointer", ""), J(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== ue && fe(e);
			};
			clearTimeout(X.current), X.current = void 0, ae.current = null;
			let o = W.current?.getRootNode(), s = ue !== null && i.dataset.lgSubmenu !== ue && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${ue}-popup`) : null;
			s && n && ol(n, t, s.getBoundingClientRect()) ? (ae.current = i, X.current = window.setTimeout(a, tl)) : a();
		}, w),
		onPointerLeave: Q(() => {
			clearTimeout(X.current), X.current = void 0, ae.current = null, ue === null && M.open && W.current?.matches(":focus-within") !== !1 && (J(null), W.current?.focus({ preventScroll: !0 }));
		}, T),
		children: /* @__PURE__ */ F(te, {
			value: ut,
			children: /* @__PURE__ */ I(oc, {
				value: pe,
				children: [!M.sub && !M.point && !z && !(!N || N.error) && /* @__PURE__ */ F("div", {
					ref: at,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ I("div", {
					ref: _e,
					inert: en,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						tt.up && /* @__PURE__ */ F("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => ge.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ F("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ F("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ I("div", {
							ref: ge,
							"data-lg-menu-content": "",
							"data-scroll-top": tt.up ? "" : void 0,
							"data-scroll-bottom": tt.down ? "" : void 0,
							onScroll: rt,
							children: [
								/* @__PURE__ */ F(ml, { target: en || !M.open ? null : q }),
								M.stacked && /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => M.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), M.setOpen(!1, "trigger"));
									},
									children: [M.back, /* @__PURE__ */ F("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ F("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ F(eu, {})] }),
								x
							]
						}),
						tt.down && /* @__PURE__ */ F("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => ge.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ F("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ F("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function ml({ target: e }) {
	return G(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function hl({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = sc("GlassMenuItem"), S = er(r, "row"), C = f(null), w = de(C, y, gc(h)), T = () => {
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
	}, D = /* @__PURE__ */ I(P, { children: [
		a !== void 0 && /* @__PURE__ */ F("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: a
		}),
		/* @__PURE__ */ I("span", {
			"data-lg-menu-label": "",
			children: [g, o != null && /* @__PURE__ */ F("span", {
				"data-lg-menu-subtitle": "",
				children: o
			})]
		}),
		c !== void 0 && /* @__PURE__ */ F("span", {
			"data-lg-menu-detail": "",
			children: c
		}),
		l !== "menuitem" && /* @__PURE__ */ F("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: u && /* @__PURE__ */ F("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (h && i(h)) {
		let e = tr(hc(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(_c(h), {
			...e,
			ref: w
		}, D);
	}
	return /* @__PURE__ */ F("div", {
		...b,
		...E,
		ref: w,
		children: D
	});
}
function gl(e) {
	return /* @__PURE__ */ F("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function _l(e) {
	return /* @__PURE__ */ F("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function eu(e) {
	return /* @__PURE__ */ F("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function tu({ onOpenChange: t, presentation: n, children: r, ...l }) {
	let u = sc("GlassMenuSubmenu"), p = ie(), m = n ?? (dt(p) ? "side" : "stack"), h = o(oc), g = c(), _ = f(t);
	G(() => {
		_.current = t;
	}, [t]);
	let v = f(null), y = f(null), b = h?.openSub === g, x = m === "stack", S = e.toArray(r).find((e) => i(e) && e.type === nu)?.props, C = f(!1);
	G(() => {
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
		back: /* @__PURE__ */ I(P, { children: [S?.icon && /* @__PURE__ */ F("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: S.icon
		}), /* @__PURE__ */ F("span", {
			"data-lg-menu-label": "",
			children: S?.children ?? "Back"
		})] }),
		instant: (h?.swapped ?? !1) || (h?.closing ?? !1),
		triggerId: `${g}-trigger`,
		popupId: `${g}-popup`,
		trigger: v,
		point: null,
		focusOnOpen: y,
		faceHost: null,
		setFaceHost: () => {}
	}), [
		b,
		T,
		u.rootId,
		u.closeAll,
		h?.swapped,
		h?.closing,
		g,
		S,
		x
	]);
	return /* @__PURE__ */ F("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ F(ac, {
			value: E,
			children: r
		})
	});
}
function nu({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = sc("GlassMenuSubmenuTrigger"), m = er(i, "row"), h = de(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ I("div", {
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
			e !== void 0 && /* @__PURE__ */ F("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ I("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ F("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ F("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ F("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ F("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function ru({ side: e = "right", offset: t = -5, ...n }) {
	return /* @__PURE__ */ F(ul, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var iu = .16, au = (e) => Math.min(1, Math.max(0, e)), ou = (e, t) => Math.max(.01, t + (1 - t) * e), su = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function cu(e, { panel: t, button: n }, r, i, a = !1) {
	let o = ou(e, iu), s = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, c = Math.min(r, t.width / 2, t.height / 2), l = i ? oa(t, r, n) : null;
	return la(t, [
		c,
		c,
		c,
		c
	], l, a).map((t) => ({
		...t,
		rect: su(t.rect, s, o),
		radii: t.radii.map((e) => e * o),
		merge: t.merge * o,
		alpha: au(e * 2)
	}));
}
var lu = (e) => {
	let t = au((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function uu({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = ie(), g = !dt(h), _ = e && !p && !!h?.controllers && !h.error, v = !p && dt(h), y = f(null), b = f(null);
	G(() => {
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? cu(1, e, u, !0, g) : [], "callout"), y.current?.(), y.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
	}, [
		c,
		s,
		l,
		r,
		u,
		d,
		g
	]), S = f(x);
	G(() => {
		S.current = x;
	}), G(() => {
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
			if (y.current ??= na(h, c.element), l.current = cu(e, n, u, d, g), c.setShapes(l.current, "callout"), t) {
				let t = b.current ??= ea();
				a = t.push(h, c, e), t.visible || (a = e);
			} else b.current = null;
		}
		if (a === void 0) return;
		let o = ou(a, iu), f = cu(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(lu(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	ur(t, !1, (e) => {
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
				opacity: String(au(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${ou(e, iu)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = ou(e, t.width / (n.width || 1)), o = ou(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = au(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(au((e - .3) * 2)) }), $(h, t, {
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
var du = ho, fu = go, pu = as, mu = ts;
function hu({ container: e, ...t }) {
	let n = o(B), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? L(/* @__PURE__ */ F(H, {
		value: null,
		children: /* @__PURE__ */ F(gu, { ...t })
	}), r) : null;
}
function gu({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a, material: c, tint: l, appearance: u, adaptive: d, width: m = 300, maxHeight: g = 1e400, autoFocus: y = !0, keepMounted: b = !1, ref: x, style: S, children: w, onPointerDownCapture: T, onFocusCapture: D, onKeyDown: O, ...k }) {
	let A = mo("GlassPopoverPopup"), j = o(B)?.scene ?? null, M = a ?? (dt(j) ? 24 : 34), { open: N, trigger: P, dismissible: L, setOpen: R } = A, [z, ee] = p(N), [H, U] = p(null), W = f(null), ne = f(null), K = f(null), q = i && !!j && !j.error, J = f(null), Y = f(null), ie = f(null), ae = f(null), oe = de(ae, A.setFaceHost), { merged: X, surface: se } = da({
		pointAt: r && !i ? H : null,
		radius: M,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: de(W, x),
		held: ie
	}), [ce] = p(() => /* @__PURE__ */ new Set()), [Z] = p(() => ({
		x: h(),
		y: h()
	})), le = f(/* @__PURE__ */ new WeakSet()), ue = f(!1);
	return N && !z && ee(!0), an(N), G(() => {
		if (!z) return;
		let a = P.current, o = W.current, s = K.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		U(a), q && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = Z, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", h = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), j?.controllers && (r || i || p.has(e)) && (j.glide(e, { translate: m(r, i) }, r || i ? dn(`${l.target}:${u.target}`, () => un([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, y = () => {
			let e = l.value - d, t = u.value - f, n = j?.controllers && l.active ? l.value - l.target : 0, r = j?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, h(o, l.value, u.value, n, r);
				for (let i of ce) {
					let a = p.get(i);
					h(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, b = cs(o), x = !0, S, w = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && S && f.left === S.left && f.top === S.top && f.width === S.width && f.height === S.height) return;
			if (S = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = ls(b), m = us(p, f), h = p.height - m.y - m.height, v = m.y - 13 - 8 >= Math.min(g, c.offsetHeight), C = e === "auto" ? dt(j) ? m.y > h ? "top" : "bottom" : v ? "top" : "bottom" : e, w = getComputedStyle(o).direction === "rtl" && (C === "top" || C === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, T = n ?? (i ? 0 : r ? dt(j) ? 14 : 13 : 6), D = Math.min(g, c.offsetHeight), O = {
				width: o.offsetWidth,
				height: D
			}, k = i ? "over" : "beside", A = ll(m, O, C, w, T, 0, k, p);
			if (!i && (A.side === "left" || A.side === "right") && (A.side === "left" ? m.x : p.width - m.x - m.width) - T - 8 < O.width && (A = ll(m, O, "bottom", w, T, 0, k, p)), !i && (A.side === "top" || A.side === "bottom")) {
				let e = (A.side === "top" ? m.y : h) - T - 8;
				e < D && (A = ll(m, {
					...O,
					height: Math.max(0, e)
				}, A.side, w, T, 0, k, p));
			}
			let M = Math.round(A.left), N = Math.round(A.top), P = m.x + m.width / 2 - M, F = m.y + m.height / 2 - N;
			J.current = {
				panel: {
					x: 0,
					y: 0,
					width: O.width,
					height: A.maxHeight
				},
				button: {
					x: m.x - M,
					y: m.y - N,
					width: m.width,
					height: m.height
				},
				side: A.side
			}, o.style.transformOrigin = i && !q ? "0px 0px" : `${P}px ${F}px`;
			let I = x && o.style.left !== "" && !re();
			for (let [e, t] of [[l, M], [u, N]]) I ? e.target !== t && _(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !x && e.active ? (e.value += t - e.target, e.target = t) : E(e, t);
			x = !1, y(), o.dataset.side !== A.side && (o.dataset.side = A.side), s.style.maxHeight = A.maxHeight + "px";
		};
		w();
		let T = performance.now(), D = l.active || u.active ? na(j, o) : void 0, O = l.active || u.active ? ft(j, (e) => {
			let t = Math.max(0, e - T) / 1e3;
			return T = Math.max(T, e), v(l, t), v(u, t), y(), l.active || u.active ? !0 : (D?.(), !1);
		}, !0) : void 0, k = j?.animate(() => (j.layoutChanged && w(!0), !1), { movesLayout: !1 }), A = () => w(), M = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		M?.observe(a), M?.observe(o), M?.observe(c);
		let N = (e) => {
			C(e) || e.target instanceof Node && o.contains(e.target) || w();
		};
		return window.addEventListener("scroll", N, !0), window.addEventListener("resize", A), () => {
			O?.(), D?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", j?.glide(e, { translate: "" });
			M?.disconnect(), window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", A), q && (pi(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		j,
		z,
		P,
		t,
		e,
		n,
		r,
		i,
		q,
		g,
		m,
		Z,
		ce
	]), G(() => {
		let e = W.current, t = ne.current, n = K.current, r = P.current;
		if (!z || !e || !t || !n || !r) return;
		if (!q) {
			Y.current && (se?.setShapes([], "morph"), Y.current = null, $(j, t, null), $(j, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = N && ue.current && !Y.current;
		return $(j, e, null), $(j, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", ia({
			state: Y.current ??= ni(),
			opening: N,
			geometry: J,
			trigger: r,
			mask: t,
			inner: n,
			proxy: ae,
			scene: j,
			surface: se,
			radius: M,
			replace: !0,
			immediate: i,
			onClosed() {
				Y.current = null, ee(!1);
			}
		});
	}, [
		N,
		z,
		P,
		q,
		j,
		se,
		M
	]), uu({
		enabled: z && !q,
		open: N,
		panel: W,
		mask: ne,
		inner: K,
		trigger: P,
		geometry: J,
		surface: se,
		held: ie,
		radius: M,
		arrow: r,
		replace: i,
		onClosed: () => ee(!1)
	}), G(() => {
		let e = W.current;
		N && !ue.current && y && e && (co(e)[0] ?? e).focus({ preventScroll: !0 }), !N && ue.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && P.current?.focus({ preventScroll: !0 }), ue.current = N;
	}, [
		N,
		y,
		P
	]), s(() => {
		if (!N || !L) return;
		let e = (e) => {
			!(e.target instanceof Node) || le.current.has(e) || P.current?.contains(e.target) || W.current?.contains(e.target) || R(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), R(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		N,
		L,
		R,
		P
	]), !z && !b ? null : /* @__PURE__ */ F("div", {
		...k,
		ref: X,
		role: A.role,
		id: A.popupId,
		"aria-labelledby": k["aria-labelledby"] ?? (!k["aria-label"] && A.hasTitle ? A.titleId : void 0),
		tabIndex: -1,
		inert: !N,
		hidden: !z || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: M,
			...S
		},
		onKeyDown: (e) => {
			O?.(e), N && L && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), R(!1));
		},
		onPointerDownCapture: (e) => {
			le.current.add(e.nativeEvent), T?.(e);
		},
		onFocusCapture: (e) => {
			le.current.add(e.nativeEvent), D?.(e);
		},
		children: /* @__PURE__ */ I(te, {
			value: se,
			children: [q && /* @__PURE__ */ F("div", {
				ref: oe,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ F(V, {
				value: ce,
				children: /* @__PURE__ */ F("div", {
					"data-lg-popover-clip": "",
					ref: ne,
					children: /* @__PURE__ */ F("div", {
						"data-lg-popover-scroll": "",
						ref: K,
						children: /* @__PURE__ */ F("div", {
							"data-lg-popover-content": "",
							children: /* @__PURE__ */ F(rn, {
								value: !0,
								children: w
							})
						})
					})
				})
			})]
		})
	});
}
// src/react/action-sheet.tsx
var _u = ho, ed = go, td = ts, nd = ns;
function rd({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ F(_o, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function id({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ F(is, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/search-ring.ts
function ad(e, t) {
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
function od(e, t, n) {
	let r = ad(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function sd({ path: e }) {
	return /* @__PURE__ */ F("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ F("path", { d: e })
	});
}
var cd = "M6 6l12 12M6 18 18 6";
function ld({ open: e, ring: t, end: n }) {
	let r = ie(), i = oe(), a = f(null), o = f(h(Number(e))), s = f([]);
	G(() => {
		s.current = [];
	}, [i, t]);
	let c = he(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? E(u, l) : u.target !== l && _(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = v(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let m = p / 2, h = p + (f - p) * Math.max(0, u.value), g = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - h, y = !1;
		if (a.current && r) {
			let e = s.current, { next: n, shown: i } = r.frameOf(c.element), o = e.at(-1);
			(r.reducedMotion || o?.height !== p) && (e.length = 0), e.length && o?.width === h && o.x === g || e.push({
				frame: n,
				at: t,
				width: h,
				height: p,
				x: g
			});
			let l = function(e, t, n) {
				for (; e[1] && (e[1].frame <= t || n - e[1].at > 250);) e.shift();
				return e[0];
			}(e, i, t);
			y = e.length > 1, od(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
		}
		return e && !d ? {
			shapes: [],
			moving: y
		} : {
			moving: d || y,
			shapes: [{
				role: "body",
				rect: {
					x: g,
					y: 0,
					width: h,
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
	return G(() => {
		(o.current.target !== Number(e) || t && !a.current?.style.clipPath) && c();
	}, [
		c,
		e,
		t
	]), t ? /* @__PURE__ */ I("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ F("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ F("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ F("path", { strokeWidth: "3" })
		]
	}) : null;
}
function ud({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = pe(n, r, i), b = f(null), x = de(b, o), S = f(null), [C, w] = pe(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ F(sd, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ I(nr, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ F(ld, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ F(gn, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ F(sd, { path: cd }) : D
			}) : !s && D,
			/* @__PURE__ */ F("input", {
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
			s ? /* @__PURE__ */ F(gn, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ F(sd, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ F(gn, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ F(sd, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : cd })
			})
		]
	});
}
function dd(e) {
	return /* @__PURE__ */ F(ud, {
		label: "Search",
		...e
	});
}
function fd(e) {
	return /* @__PURE__ */ F(ud, {
		label: "Message",
		...e
	});
}
function pd({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ I(nr, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ F("output", { children: e }),
			t && /* @__PURE__ */ F(gn, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ F(gn, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ F(sd, { path: cd })
			})
		]
	});
}
// src/react/highlight.tsx
function md({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ae(), a = oe(), o = d(() => i?.createHighlightMachine({ reducedMotion: re }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
	]), p = he(a, `highlight${c()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? st(e, a.element) : null, e);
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
var hd = n(null), gd = "[data-lg-segment]";
function _d(e, t, n) {
	if (e.defaultPrevented || !t) return;
	let r = [...t.querySelectorAll(gd)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === t), i = r.findIndex((e) => e === document.activeElement);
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
var ef = .065, tf = .085;
function nf({ value: e, onValueChange: t, kind: n = "tabs", disabled: r = !1, appearance: i, name: o, ref: s, children: c, onPointerDown: l, onPointerMove: u, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, ...v }) {
	let y = ie(), b = ae(), x = z(), [S, C] = p(null), w = de(C, s), T = f(null), [E, D] = p({
		lensHeight: 48,
		overhang: 46
	}), { ref: O, surface: k } = se({
		radius: "capsule",
		material: "clear",
		tint: null,
		appearance: i,
		body: !1,
		lensHeight: E.lensHeight,
		overhang: E.overhang
	}), A = f(null), j = f(null), M = f(null), N = q(), L = f(null), R = f(1), ee = f(null), B = f(e);
	G(() => {
		B.current = e;
	}, [e]);
	let V = a((e) => {
		e !== B.current && (t?.(e), x?.("selection"));
	}, [t, x]), te = he(k, "lens", (e, t) => {
		let n = A.current;
		if (!n || !b) return {
			shapes: [],
			moving: !1
		};
		let r = n.advance(t, e), i = r.moving && L.current ? L.current : r.lens;
		L.current = r.lens;
		let a = +!r.raised;
		re() ? R.current = a : R.current += (a - R.current) * (1 - Math.exp(-t / (a ? tf : ef))), Math.abs(a - R.current) < .004 && (R.current = a);
		let o = n.touching ? S?.querySelectorAll("[data-lg-segment]")[r.highlighted] ?? null : null;
		ee.current !== o && (ee.current?.removeAttribute("data-lg-held"), o?.setAttribute("data-lg-held", ""), ee.current = o);
		let s = T.current;
		return s && (s.style.width = `${i.width}px`, s.style.height = `${i.height}px`, s.style.setProperty("--_lg-r", `${i.height / 2}px`), s.style.translate = `${i.x}px ${i.y}px`, s.style.opacity = B.current === null ? "0" : String(R.current)), ot(y, S, [], !r.moving && R.current === 1 && i.width > 0), {
			shapes: b.liftedShapes(r),
			moving: r.moving || R.current !== a
		};
	}, "still"), H = a(() => {
		if (!S || !b) return null;
		let e = [...S.querySelectorAll(gd)].filter((e) => e.closest("[data-lg-segmented]") === S), t = {
			bar: {
				x: 0,
				y: 0,
				width: S.offsetWidth,
				height: S.offsetHeight
			},
			segments: e.map((e) => st(e, S)),
			disabled: e.map((e) => e.disabled),
			dpr: window.devicePixelRatio || 1
		}, n = e.map((e) => e.dataset.value ?? "");
		j.current = {
			layout: t,
			values: n
		};
		let r = Math.max(0, n.indexOf(B.current ?? ""));
		A.current ? A.current.layout(t) : A.current = b.createLensMachine(t, r, {
			reducedMotion: re,
			profile: "segmented"
		});
		let i = b.lensRoom(t, "segmented");
		return D((e) => e.lensHeight === i.lensHeight && e.overhang === i.overhang ? e : i), te(), A.current;
	}, [
		S,
		b,
		te
	]);
	G(() => {
		if (!S || (H(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => H()), t = () => {
			e.disconnect(), e.observe(S);
			for (let t of S.querySelectorAll(gd)) e.observe(t);
		};
		t();
		let n = new MutationObserver(() => {
			t(), H();
		});
		return n.observe(S, {
			childList: !0,
			subtree: !0,
			attributeFilter: ["disabled", "data-value"]
		}), () => {
			e.disconnect(), n.disconnect();
		};
	}, [S, H]), G(() => {
		let t = A.current, n = j.current?.values.indexOf(e ?? "") ?? -1;
		t && n >= 0 && n !== t.selected && t.select(n), te();
	}, [e, te]);
	let U = (e) => {
		let t = r ? null : H(), n = j.current?.layout;
		if (!t || !n) return !1;
		let i = rf(n, e.x);
		return i < 0 || n.disabled?.[i] ? !1 : (t.press(i, e), te(), !0);
	}, W = (e) => {
		A.current?.move(e), te();
	}, K = (e) => {
		let t = A.current;
		if (!t?.touching) return;
		let n = j.current?.values[t.release(e)];
		e && (n !== void 0 && V(n), N.mark()), te();
	};
	G(() => {
		r && A.current?.touching && (M.current = null, A.current.release(!1), te());
	}, [r, te]);
	let J = lt(y, S, {
		down: U,
		move: W,
		up(e, t) {
			e && t && W(t), K(e);
		}
	}, !r), Y = d(() => ({
		value: e,
		kind: n,
		disabled: r,
		select: V,
		consumeClick: N.consume
	}), [
		e,
		n,
		r,
		V,
		N
	]);
	G(() => {
		let e = [...S?.querySelectorAll("[data-lg-segment]") ?? []];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let oe = (e) => (t) => {
		t.pointerId === M.current && (e && S && W(ct(t, S)), M.current = null, K(e));
	};
	return /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
		...v,
		ref: w,
		role: n === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": r || void 0,
		"data-lg-segmented": "",
		"data-lg-solid": "",
		onKeyDown: Q((e) => _d(e, S, V), _),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !S || M.current !== null || J && e.pointerType === "touch" || U(ct(e, S)) && (M.current = e.pointerId, ne(S, e.pointerId));
		}, l),
		onPointerMove: Q((e) => {
			S && e.pointerId === M.current && W(ct(e, S));
		}, u),
		onPointerUp: Q(oe(!0), m),
		onPointerCancel: Q(oe(!1), h),
		onLostPointerCapture: Q(oe(!1), g),
		children: [
			/* @__PURE__ */ F("span", {
				ref: T,
				"aria-hidden": "true",
				"data-lg-segment-face": ""
			}),
			/* @__PURE__ */ F(hd, {
				value: Y,
				children: c
			}),
			/* @__PURE__ */ F("span", {
				ref: O,
				"aria-hidden": "true",
				"data-lg-thumb-stage": ""
			})
		]
	}), n === "radio" && o !== void 0 && /* @__PURE__ */ F("input", {
		type: "hidden",
		name: o,
		value: e ?? ""
	})] });
}
function rf(e, t) {
	let n = -1, r = 1e400;
	return e.segments.forEach((e, i) => {
		let a = Math.abs(e.x + e.width / 2 - t);
		a < r && ([n, r] = [i, a]);
	}), n;
}
// src/react/segmented.tsx
var af = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function of({ value: e, defaultValue: t = null, onValueChange: n, ...r }) {
	let i = ie(), [a, o] = pe(e, t, (e) => {
		e !== null && n?.(e);
	}), s = i !== null && !dt(i) && !r.floating && [
		r.material,
		r.tint,
		r.radius,
		r.segmentRadius
	].every((e) => e == null) ? nf : sf;
	return /* @__PURE__ */ F(s, {
		...r,
		value: a,
		onValueChange: o
	});
}
function sf({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: w, onPointerCancel: E, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let j = ie(), M = "data-lg-tabbar" in A, N = ae(), L = z(), [R, ee] = pe(e, t, (e) => {
		e !== null && (n?.(e), L?.("selection"));
	}), [B, V] = p(0), [H, U] = p(0), W = g && (s ?? j?.material) === "regular", { ref: K, surface: J, element: Y } = se({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: B,
		overhang: H,
		body: !0,
		floating: g && !W,
		appearance: _,
		steady: !!k
	}), oe = de(K, y), X = f(void 0), ce = f(g), Z = f(null), le = f(null), ue = f([]), fe = f(null), me = f(null), ge = f(null), _e = q(), et = f(R);
	G(() => {
		et.current = R;
	}, [R]);
	let tt = he(J, "lens", (e, t) => {
		let n = Z.current, r = le.current?.layout;
		if (!n || !r || !N) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = N.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: M,
			selectionColor: X.current
		}), o = k?.current?.(a, r.bar, ue.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), nt = a(() => {
		if (!Y) return null;
		let e = [...Y.querySelectorAll(gd)].filter((e) => e.closest("[data-lg-segmented]") === Y), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: Y.offsetWidth,
					height: Y.offsetHeight
				},
				segments: e.map((e) => st(e, Y)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return le.current = t, t;
	}, [Y]), rt = a(() => {
		let e = nt();
		if (!e || !N || !Y) return null;
		let t = Math.max(0, e.values.indexOf(et.current ?? ""));
		X.current = N.resolveColor("var(--_lg-selection, #0091ff)", Y) ?? void 0;
		let n = M ? Math.max(4, (Number.parseFloat(getComputedStyle(Y).paddingInlineStart) || 8) - 4) : 0, r = M ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = M && ue.current.length === 1 != (r.segments.length === 1);
		ue.current = r.segments, !Z.current || ce.current !== g ? (ce.current = g, Z.current = N.createLensMachine(r, t, {
			reducedMotion: re,
			profile: g ? "tabBar" : "segmented"
		})) : (Z.current.layout(r), i ? Z.current.select(t, !1) : et.current !== null && t !== Z.current.selected && Z.current.select(t, !k?.current));
		let a = N.lensRoom(r, g ? "tabBar" : "segmented");
		return V(a.lensHeight), U(a.overhang), tt(), Z.current;
	}, [
		Y,
		nt,
		tt,
		N,
		g,
		k,
		M
	]);
	G(() => {
		if (!Y) return;
		rt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => rt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(Y);
				for (let t of Y.querySelectorAll(gd)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), rt();
		});
		n.observe(Y, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			if (!N) return;
			let e = N.resolveColor("var(--_lg-selection, #0091ff)", Y) ?? void 0;
			String(e) !== String(X.current) && (X.current = e, tt());
		});
		r.observe(Y, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		});
		for (let e = Y.parentElement; e; e = e.parentElement) r.observe(e, {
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
		Y,
		rt,
		N,
		tt
	]), G(() => {
		let e = Z.current, t = le.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(R ?? "");
		n >= 0 && n !== e.selected && (e.select(n), tt());
	}, [R, tt]);
	let it = (e) => {
		let t = le.current?.values[e];
		t !== void 0 && ee(t);
	}, at = (e) => {
		let t = le.current?.layout;
		return t ? t.segments.findIndex((n) => af({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, ot = (e) => {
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
	}, $ = (e) => {
		if (i) return !1;
		let t = rt(), n = t && M ? T(ue.current, e.x) : ot(e);
		return n === null || n < 0 || le.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), tt(), !0) : (fe.current = n, !0);
	}, ut = (e) => {
		ge.current !== e && (ge.current = e, Z.current?.hover(e), tt());
	}, dt = (e) => {
		fe.current === null ? (Z.current?.move(e), tt()) : fe.current = ot(e) ?? -1;
	}, ft = (e) => {
		let t = Z.current, n = fe.current ?? t?.release(e);
		fe.current = null, n !== void 0 && (e && (it(n), _e.mark()), tt());
	};
	G(() => {
		let e = Z.current;
		i && (fe.current = null, me.current = null, e?.touching && (e.release(!1), tt()));
	}, [i, tt]);
	let pt = lt(j, Y, {
		down: $,
		move: dt,
		up(e, t) {
			e && t && dt(t), ft(e);
		}
	}, !i), mt = a((e) => ee(e), [ee]), ht = d(() => ({
		value: R,
		kind: r,
		disabled: i,
		select: mt,
		consumeClick: _e.consume
	}), [
		R,
		r,
		i,
		mt,
		_e
	]);
	return G(() => {
		if (!Y) return;
		let e = [...Y.querySelectorAll(gd)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	}), /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ F("div", {
		...A,
		ref: oe,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q((e) => _d(e, Y, ee), O),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && me.current === null && Y && (pt && e.pointerType === "touch" || (ut(null), $(ct(e, Y)) && (me.current = e.pointerId, ne(Y, e.pointerId))));
		}, x),
		onPointerMove: Q((e) => {
			if (Y) {
				if (e.pointerId === me.current) dt(ct(e, Y));
				else if (!g && e.pointerType === "mouse" && me.current === null && !i) {
					let t = at(ct(e, Y));
					ut(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => ut(null), C),
		onPointerUp: Q((e) => {
			e.pointerId === me.current && (Y && dt(ct(e, Y)), me.current = null, ft(!0));
		}, w),
		onPointerCancel: Q((e) => {
			e.pointerId === me.current && (me.current = null, e.isTrusted || _e.mark(), ft(!1));
		}, E),
		onLostPointerCapture: Q((e) => {
			e.pointerId === me.current && (me.current = null, ft(!1));
		}, D),
		children: /* @__PURE__ */ F(te, {
			value: J,
			children: /* @__PURE__ */ F(hd, {
				value: ht,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ F("input", {
		type: "hidden",
		name: v,
		value: R ?? ""
	})] });
}
function cf({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(hd);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let s = a.value === e, c = t || a.disabled;
	return /* @__PURE__ */ F("button", {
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
function lf(e, t) {
	let n = !!e?.controllers, [r, i] = p(null), [a, o] = p(t);
	return G(() => {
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
function uf(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function df(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: uf(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function ff({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = ie(), T = ae(), E = z(), [D, O] = pe(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = de(A, u), { fixed: M, knob: N, setKnob: L, size: R, setSize: ee } = lf(w, {
		width: 37,
		height: 24
	}), B = f(!1), { ref: V, surface: te, element: H } = se({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: Math.ceil(R.height * 1.7),
		overhang: Math.ceil(R.width * .62 + (M ? 12 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), U = M ? N : H, W = f(null), K = f(null), J = d(() => T?.createSwitchMachine(D, { reducedMotion: re }) ?? null, [T]), Y = f(null), oe = q(), X = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), ce = he(te, "thumb", (e, t, n) => {
		if (!J || !T || M && !U) return {
			shapes: [],
			moving: !1
		};
		let r = J.advance(t, e);
		!M && U && r.offset !== X.current.offset && (X.current.offset = r.offset, U.style.translate = `${r.offset}px 0`), W.current && X.current.well !== r.well && (X.current.well = r.well, W.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = M && r.moving ? dn(J.revision, () => ln(J, (t, n) => J.advance(t, e + n * 1e3))) : void 0;
		if (K.current && (a || i !== X.current.face) && (X.current.face = i, w ? w.glide(K.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : K.current.style.opacity = String(i)), K.current && !M && r.clarity !== X.current.clarity && (X.current.clarity = r.clarity, r.clarity === void 0 ? K.current.style.removeProperty("--_lg-band") : K.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== X.current.on && (X.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), ot(w, k, M ? [U, K.current] : [K.current], !r.moving && i === 1), M && w && U) {
			let e = B.current ? n.size.width - R.width : 0, t = T.thumbShapes(R, r);
			return {
				shapes: df(w, U, R, t, e, r.offset, a?.plan((e) => ({ transform: uf(R, T.thumbShapes(R, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== R.width || n.size.height !== R.height) && ee(n.size);
		let o = T.thumbShapes(n.size, r);
		return it(K.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !M }), Z = () => {
		if (!k || !U) return null;
		let e = getComputedStyle(k), t = getComputedStyle(U), n = Number.parseFloat(e.width) || k.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || U.offsetWidth;
		return {
			width: n,
			thumbSize: {
				width: i,
				height: Number.parseFloat(t.height) || U.offsetHeight || 24
			},
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, le = () => {
		let e = Z();
		e && U && (B.current = e.rtl, J?.layout(e), M && e.thumbSize.width > 0 && ee((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	G(() => {
		if (!k || !U || (le(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			le(), ce();
		});
		return e.observe(k), e.observe(U), () => e.disconnect();
	}, [
		k,
		U,
		ce,
		J
	]), G(() => {
		if (!U) return;
		if (J) {
			M && (U.style.translate = "");
			return;
		}
		let e = Z(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		U.style.translate = t ? `${t}px 0` : "";
	}, [
		J,
		U,
		k,
		D,
		M
	]), G(() => {
		J && (J.setChecked(D), ce());
	}, [
		D,
		J,
		ce
	]);
	let ue = (e, t) => l || !J || J.pressed ? !1 : (le(), J.press(e, performance.now(), t), ce(), !0), fe = (e) => {
		J?.drag(e), ce();
	}, me = (t, n = !0) => {
		if (!J?.pressed) return;
		let r = J.release(t, performance.now(), n);
		r !== null && (oe.mark(), O(r), e !== void 0 && J.setChecked(e)), ce();
	};
	G(() => {
		l && J?.pressed && (Y.current = null, J.release(!1, performance.now()), ce());
	}, [
		l,
		J,
		ce
	]);
	let ge = lt(w, k, {
		down: (e) => ue(e.x, !0),
		move: (e) => fe(e.x),
		up: (e) => me(e)
	}, !l);
	return /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("button", {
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
			oe.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && Y.current === null && k && (ge && e.pointerType === "touch" || ue(ct(e, k).x, e.pointerType === "touch") && (Y.current = e.pointerId, ne(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === Y.current && k && fe(ct(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === Y.current) {
				if (Y.current = null, k) {
					let { x: t, y: n } = ct(e, k);
					fe(t), me(!0, t >= 0 && t <= k.offsetWidth && n >= 0 && n <= k.offsetHeight);
				} else me(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === Y.current && (Y.current = null, e.isTrusted || oe.mark(), me(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === Y.current && (Y.current = null, me(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !J || (le(), J.press(0, performance.now()), ce());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && J?.pressed && Y.current === null && (J.release(!1, performance.now()), ce());
		}, x),
		onBlur: Q(() => {
			J?.pressed && Y.current === null && (J.release(!1, performance.now()), ce());
		}, S),
		children: [
			/* @__PURE__ */ F("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ F("span", {
				ref: W,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			M && /* @__PURE__ */ F("span", {
				ref: V,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ F("span", {
				ref: M ? L : V,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": M ? "" : void 0,
				children: /* @__PURE__ */ F("span", {
					ref: K,
					"data-lg-thumb-face": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ F("span", {})
				})
			})
		]
	}), s !== void 0 && D && /* @__PURE__ */ F("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function pf({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: E, onPointerCancel: D, onLostPointerCapture: O, ...M }) {
	let N = ie(), P = ae(), L = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), R = z(), [ee, B] = pe(e, j(t ?? i, L), (e) => {
		n?.(e), e === i || e === a ? R?.("boundary") : o > 0 && R?.("detent");
	}), V = j(ee, L), te = A(V, L), [H, U] = p(null), W = de(U, y), K = f(null), q = f(null), { fixed: J, knob: Y, setKnob: oe, size: X, setSize: ce } = lf(N, {
		width: 37,
		height: 24
	}), Z = f(1), le = f(null), ue = f(null), { ref: fe, surface: me, element: ge } = se({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(X.height * 1.7),
		overhang: Math.ceil(X.width * .62 + (J ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), _e = J ? Y : ge, et = d(() => P?.createSliderMachine({ reducedMotion: re }), [P]), tt = f(null), nt = f(null), rt = f(0), at = f(V);
	G(() => {
		at.current = V;
	}, [at, V]);
	let Q = f({
		face: NaN,
		position: null,
		pull: 0
	}), $ = f(0), ut = he(me, "thumb", (e, t, n) => {
		if (!et || !P || J && !_e) return {
			shapes: [],
			moving: !1
		};
		let r = $.current || (J ? Math.max(0, n.size.width - X.width) : 0), i = A(at.current, L) * r, a = et.advance(t, e, i, rt.current, X, r), o = r > 0 && (et.pressed || a.moving) ? Math.max(0, Math.min(1, a.position / r)) : null;
		if (J && N && _e) {
			let t = o ?? te, n = Z.current, s = X.width / 2, c = r + X.width, l = Math.abs(a.pull) * P.slider.stretch, u = (e) => {
				let t = Math.abs(e), r = 1 - t / P.slider.pullLimit * P.slider.trackSqueeze;
				return e ? `translate3d(${n * e * P.slider.drift}px,0,0) scale(${1 + t * P.slider.stretch / c},${r})` : "";
			}, d = (e, t) => n * (e * r + t * (P.slider.drift + P.slider.stretch / 2)), f = a.moving && !et.pressed && r > 0 ? dn(`${et.revision}:${i}:${rt.current}:${r}`, () => ln(et, (t, n) => et.advance(t, e + n * 1e3, i, rt.current, X, r))) : void 0;
			if (le.current && (f || a.pull !== Q.current.pull) && N.glide(le.current, { transform: u(a.pull) }, f?.plan((e) => ({ transform: u(e.pull) }))), ue.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + l, s, t);
				ue.current.style.transform = `scaleX(${e / (c + l)})`;
			}
			let p = 1 - a.progress;
			q.current && (f || p !== Q.current.face) && N.glide(q.current, { opacity: String(p) }, f?.plan((e) => ({ opacity: String(1 - e.progress) }))), Q.current = {
				position: o,
				face: p,
				pull: a.pull
			}, ot(N, H, [_e, q.current], !a.moving && p === 1);
			let m = n === 1 ? 0 : r, h = d(t, a.pull), g = P.thumbShapes(X, a, !1, "slider");
			return {
				shapes: df(N, _e, X, g, m, h, f?.plan((e) => ({ transform: uf(X, P.thumbShapes(X, e, !1, "slider"), d(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: a.moving
			};
		}
		if (H && Q.current.position !== o && (Q.current.position = o, o === null ? H.style.removeProperty("--_lg-position") : H.style.setProperty("--_lg-position", String(o))), H && Q.current.pull !== a.pull) {
			Q.current.pull = a.pull, H.style.setProperty("--_lg-pull", `${a.pull}px`);
			let e = Math.abs(a.pull) / P.slider.pullLimit;
			H.style.setProperty("--_lg-thickness", String(1 - e * P.slider.trackSqueeze));
		}
		let s = 1 - a.progress;
		q.current && s !== Q.current.face && (Q.current.face = s, q.current.style.opacity = String(s)), (n.size.height !== X.height || n.size.width !== X.width) && ce(n.size);
		let c = P.thumbShapes(n.size, a, !1, "slider");
		return it(q.current, n.size, c, a.clarity), ot(N, H, [q.current], !a.moving && s === 1), {
			shapes: c,
			moving: a.moving
		};
	}, "still", { movesLayout: !J });
	G(() => {
		let e = K.current;
		if (!e || (J && (Z.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), $.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== $.current && ($.current = e.offsetWidth, ut());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		ut,
		J,
		M.dir
	]);
	let dt = (e) => {
		at.current = e, B(e);
	}, ft = (e, t = !1) => {
		if (l || !H || !K.current || !_e || nt.current) return !1;
		let n = st(K.current, H);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(H).direction === "rtl";
		Z.current = r ? -1 : 1;
		let i = st(q.current ?? _e, H), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + X.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + X.width / 2) / c)), d = a ? Q.current.position ?? te : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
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
		}), et?.press(performance.now(), r, !1, s, !a, t), a || dt(k(u, 1, L)), ut(), !0;
	}, pt = (e) => {
		let t = nt.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		rt.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), dt(k(i, 1, L)), ut();
	}, mt = (e) => {
		if (!nt.current) return;
		let t = nt.current, n = performance.now();
		if (e && et && t.speed !== null && n - t.time < 50) {
			let e = et.project(t.velocity, $.current, Math.abs(t.width));
			e !== null && dt(k(e, 1, L));
		}
		tt.current = null, nt.current = null, rt.current = 0, et?.release(n), e && r?.(at.current), ut();
	};
	G(() => {
		l && mt(!1);
	}, [l]);
	let ht = lt(N, H, {
		down: (e) => ft(e.x),
		move: (e) => pt(e.x),
		up: mt
	}, !l), gt = (e) => {
		if (l || e.defaultPrevented) return;
		let t = H ? getComputedStyle(H).direction === "rtl" : !1, n = o > 0 ? o : (a - i) / 100, s = Math.max(n, (a - i) / 10), c;
		switch (e.key) {
			case "ArrowRight":
				c = V + (t ? -n : n);
				break;
			case "ArrowLeft":
				c = V + (t ? n : -n);
				break;
			case "ArrowUp":
				c = V + n;
				break;
			case "ArrowDown":
				c = V - n;
				break;
			case "PageUp":
				c = V + s;
				break;
			case "PageDown":
				c = V - s;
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
		let u = j(c, L);
		dt(u), r?.(u);
	};
	return /* @__PURE__ */ I("div", {
		...M,
		ref: W,
		style: {
			...b,
			"--lg-slider-fraction": J ? void 0 : te,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && tt.current === null && H && (ht && e.pointerType === "touch" || ft(ct(e, H).x, e.pointerType !== "touch") && (tt.current = e.pointerId, ne(H, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === tt.current && H && pt(ct(e, H).x);
		},
		onPointerUp: (e) => {
			E?.(e), e.pointerId === tt.current && (H && s <= 0 && pt(ct(e, H).x), mt(!0));
		},
		onPointerCancel: (e) => {
			D?.(e), e.pointerId === tt.current && mt(!1);
		},
		onLostPointerCapture: (e) => {
			O?.(e), e.pointerId === tt.current && mt(!1);
		},
		children: [
			/* @__PURE__ */ F("div", {
				ref: le,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ F("div", {
					ref: ue,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ F("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ F("span", {}, t))
			}),
			/* @__PURE__ */ I("div", {
				ref: K,
				"data-lg-slider-rail": "",
				children: [J && /* @__PURE__ */ F("div", {
					ref: fe,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ F("div", {
					ref: J ? oe : fe,
					"data-lg-ignore": J ? "" : void 0,
					role: "slider",
					tabIndex: l ? -1 : 0,
					"aria-valuemin": i,
					"aria-valuemax": a,
					"aria-valuenow": V,
					"aria-valuetext": m?.(V),
					"aria-orientation": "horizontal",
					"aria-disabled": l || void 0,
					"aria-label": x,
					"aria-labelledby": S,
					"aria-describedby": C,
					"data-lg-slider-thumb": "",
					onKeyDown: gt,
					children: /* @__PURE__ */ F("span", {
						ref: q,
						"data-lg-thumb-face": "",
						"data-lg-ignore": "",
						children: /* @__PURE__ */ F("span", {})
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ F("input", {
				type: "hidden",
				name: u,
				value: V,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var mf = "[data-lg-toolbar-item]", hf = [
	"pointerup",
	"pointercancel",
	"blur"
], gf = (e, t) => t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height, _f = {
	shapes: [],
	moving: !1
}, ep = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function tp(e, t, n) {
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
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(st(n, e));
	return c(), o;
}
function np(e, t) {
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
function rp({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerDown: u, onPointerOver: d, onPointerLeave: m, onFocus: h, onBlur: g, ..._ }) {
	let { ref: v, surface: y, element: b } = se({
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
	}), x = de(v, s), S = ae(), C = f(null), w = o === "vertical", T = f(null), E = he(y, "clusters", (e, t, n) => {
		let i = T.current, a = C.current;
		if (!i && !a) return _f;
		let { width: o, height: s } = n.size, c = i ? tp(n.element, i, w) : [{
			x: 0,
			y: 0,
			width: o,
			height: s
		}], l = c.map((e) => ({
			role: "body",
			rect: e,
			radii: i ? np(r, e) : n.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		})), u = a ? c.findIndex((e) => gf(e, a.at)) : -1, d = c[u], f = l[u];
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
	G(() => {
		if (!b) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => E()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(ep)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(mf);
		return t && b.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0 || e.defaultPrevented || !S || !b || !j(e.target)) return;
		let t = ct(e, b), n = T.current, { offsetWidth: r, offsetHeight: i } = b, a = n ? tp(b, n, w).find((e) => gf(e, t)) : {
			x: 0,
			y: 0,
			width: r,
			height: i
		};
		if (!a) return;
		let o = (e) => ({
			x: e.x - a.x,
			y: e.y - a.y
		}), s = S.createPressMachine({ reducedMotion: re });
		s.size(a.width, a.height), s.press(o(t), !0, !1), C.current = {
			machine: s,
			at: t
		};
		let c = b.ownerDocument.defaultView, l = (t) => {
			t.pointerId === e.pointerId && (s.move(o(ct(t, b))), E());
		}, u = (t) => {
			if (t.type === "blur" || t.pointerId === e.pointerId) {
				c?.removeEventListener("pointermove", l, !0);
				for (let e of hf) c?.removeEventListener(e, u, !0);
				s.release(), E();
			}
		};
		c?.addEventListener("pointermove", l, !0);
		for (let e of hf) c?.addEventListener(e, u, !0);
		E();
	}, N = (e) => {
		if (e.defaultPrevented || !b) return;
		let t = [...b.querySelectorAll(mf)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(b).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ F("div", {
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
		children: /* @__PURE__ */ I(te, {
			value: y,
			children: [/* @__PURE__ */ F(md, { target: D ?? k }), c]
		})
	});
}
function ip({ type: e = "button", ...t }) {
	return /* @__PURE__ */ F(gn, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function ap(e) {
	return /* @__PURE__ */ F("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function op({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ F("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var sp = {
	progress: .002,
	speed: .03
}, cp = 250, lp = 2, up = 1e3 / 60, dp = (e, t, n) => e + (t - e) * n;
function fp(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = dp(0, i.x, a), l = dp(0, t.width - i.width, a), u = i.x + i.width / 2, d = dp(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: dp(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function pp(e, t, n) {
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
function mp(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function hp(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => dp(a, o, e);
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
function gp(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? dp(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var _p = (e) => !!e && !e.error && !re();
function em(e, t, n, r) {
	let i = ie(), a = ae(), [o, s] = p(t), c = f(null), l = f(h(Number(t))), u = f([]), d = f([]), m = o !== t && !!a && _p(i);
	return G(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!m || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], E(f, p), s(t);
			return;
		}
		s(null);
		let { compact: h, left: y, scale: b, canvas: S } = pp(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], T = Math.max(0, w.findIndex((e) => e.dataset.value === n)), D = u.current = w.map((e, t) => {
			let n = st(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = y - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = mp(i + n.x + n.width / 2, i + h.x + h.width / 2, S, b, C);
			return {
				icon: r,
				label: e.querySelector("[data-lg-tab-label]"),
				start: o,
				travel: s,
				drop: (12 + (parseFloat(getComputedStyle(e).rowGap) || 0)) / 2,
				active: t === T
			};
		});
		for (let { icon: e, label: t, start: n } of D) {
			e?.style.setProperty("--_lg-tab-start", `${n}px`);
			for (let n of [e, t]) n && (n.style.willChange = "transform,opacity");
		}
		let O = d.current;
		O.length || O.push({
			frame: 0,
			at: 0,
			progress: f.value
		});
		let k = hp(D), A = (e) => {
			for (let { element: t, frame: n } of k) i.glide(t, n(e));
		};
		_(f, p, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let j = O.at(-1), M = Array.from({ length: lp }, (e, t) => gp(O, j.at - (lp - t) * up)), P = i.controllers ? N(i, k, [...M, ...x(f)]) : null;
		P || A(O[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				j.frame === 0 && (j.at = e), P.startAt(e - lp * up + g.latencyMs);
			}
			if (v(f, c), Math.abs(f.value - p) < sp.progress && Math.abs(f.velocity) < sp.speed && E(f, p), (P || O.at(-1).progress !== f.value) && O.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; O[1] && o - O[1].at > lp * up;) O.shift();
			let l = f.active || !P && O.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: fp(e, n, r, T, h, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; O[1] && (O[1].frame <= n || t - O[1].at > cp);) O.shift(), r = !0;
			r && A(O[0].progress), L = requestAnimationFrame(e);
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
var tm = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function nm({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ F(rm, {
		...t,
		search: e
	}) : /* @__PURE__ */ F(im, { ...t });
}
function rm({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = pe(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = pe(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = pe(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ I("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-lg-many": e.count(r.children) > 3 || void 0,
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ F(im, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ F(nr, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ F(dd, {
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
function im({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = de(_, g.ref), [y, b] = pe(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = pe(n, r, a);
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = em(_, E, T?.props.value, tm), k = E && !D, [A, j] = p(E);
	return G(() => {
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
	}, [E, A]), /* @__PURE__ */ F(sf, {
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
			...k ? { width: tm } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function am({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ I(cf, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ F("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ F("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var om = n(null), sm = (e) => {
	let t = o(om);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function cm({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = pe(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : lm(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ F(cc, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ I(om, {
			value: v,
			children: [m, u !== void 0 && /* @__PURE__ */ F("input", {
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
function lm(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === fm && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : lm(t.children, n);
	}), r;
}
function um({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = sc("GlassSelectTrigger"), f = sm("GlassSelectTrigger"), p = de(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ I("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ F("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ I(P, { children: [y !== void 0 && /* @__PURE__ */ F("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ F("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ F("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ F("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ I(hn, {
		...u,
		ref: p,
		specular: !1,
		tint: i ?? (v ? "rgb(255 59 48 / 0.1)" : void 0),
		id: d.triggerId,
		role: "combobox",
		"aria-haspopup": "listbox",
		"aria-expanded": d.open,
		"aria-controls": d.open ? d.popupId : void 0,
		"aria-invalid": v || void 0,
		"aria-required": u["aria-required"] ?? (f.required || void 0),
		disabled: h,
		"data-lg-select-trigger": "",
		"data-size": t,
		"data-invalid": v ? "" : void 0,
		"data-disabled": h ? "" : void 0,
		"data-lg-menu-open": d.open ? "" : void 0,
		"data-lg-face-proxied": d.faceHost ? "" : void 0,
		"data-placeholder": m ? "" : void 0,
		onClick: Q((e) => {
			h || e.defaultPrevented || d.setOpen(!d.open, "selected");
		}, o),
		onKeyDown: Q((e) => {
			h || e.defaultPrevented || d.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), d.setOpen(!0, "selected"));
		}, s),
		children: [x, d.faceHost && L(x, d.faceHost)]
	});
}
function dm({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ F(fl, {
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
function fm({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = sc("GlassSelectOption"), d = er(t, "row"), p = sm("GlassSelectOption"), m = f(null), h = de(m, c), g = p.value === e;
	return /* @__PURE__ */ I("div", {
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
			r !== void 0 && /* @__PURE__ */ F("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ I("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ F("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ F("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ F("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: g && /* @__PURE__ */ F("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var pm = n(void 0);
function mm(e) {
	let t = c();
	return /* @__PURE__ */ F(pm, {
		value: t,
		children: /* @__PURE__ */ F("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function hm(e) {
	let t = o(pm);
	return /* @__PURE__ */ F("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var gm = eu, _m = (e) => e * e * (3 - 2 * e), eh = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), th = (e) => Math.max(0, Math.min(1, e)), nh = (e) => (e % 360 + 360) % 360;
function rh(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * _m(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var ih = /^#?([\da-f]{6})$/i;
function ah(e) {
	let t = ih.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + eh(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function oh({ h: e, s: t, v: n }) {
	return `#${rh(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function sh() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function ch(e, t = sh) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = th(r - c + .5);
			if (!l) continue;
			let [u, d, f] = rh(nh(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function lh(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await ch(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var uh = 16, dh = /* @__PURE__ */ new Map();
function fh(e) {
	let t = dh.get(e);
	if (t) return t;
	if (dh.size >= uh) {
		let e = dh.entries().next().value;
		e && (dh.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = lh(e)).catch(() => dh.delete(e)), dh.set(e, t), t;
}
var ph = 14, mh = 60, hh = 12, gh = 1.1, _h = {
	dampingRatio: .62,
	response: .3
}, eg = {
	dampingRatio: 1,
	response: .22
};
function tg({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: m, ref: g, ...y }) {
	let b = ae(), x = ie(), [C, w] = p(() => ah(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), T = oh(C), [D, O] = p(e);
	if (e !== D) {
		O(e);
		let t = e === void 0 ? void 0 : ah(e);
		t && oh(t) !== T && w({
			h: t.s && t.v ? t.h : C.h,
			s: t.v ? t.s : C.s,
			v: t.v
		});
	}
	let k = f(C);
	G(() => {
		k.current = C;
	}, [C]);
	let [A, j] = p(null), [M, N] = p(), { ref: P, surface: L, element: R } = se({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: mh * gh,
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
		return fh(Math.round(i * t)).then((t) => e && N(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(h()), ee = f(h()), B = f(null), V = A === null ? 0 : A === "touch" ? gh : 1, te = f(null), H = f(null), U = he(L, "lens", (e, t) => {
		let n = z.current, r = ee.current;
		re() ? (E(n, V), E(r, 0)) : (n.target !== V && _(n, V, V ? _h : eg), !V && r.target !== 0 && _(r, 0, _h));
		let a = v(n, t), o = v(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = x?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = x?.controllers && a ? dn(`${V}:${f}`, () => un([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), h = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (te.current && $(x, te.current, m(c), p?.plan((e) => m(e.value))), H.current && $(x, H.current, h(c), p?.plan((e) => h(e.value))), s < .004 || !b) return {
			shapes: [],
			moving: o
		};
		let g = ph + 46 * s, y = ee.current.value * c, S = Math.cos(l) * y, C = Math.sin(l) * y, w = g + Math.abs(S), T = g + Math.abs(C), D = {
			x: u + (S - w) / 2,
			y: d + (C - T) / 2,
			width: w,
			height: T
		}, O = Math.min(w, T) / 2;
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
	G(() => {
		o && (B.current = null, j(null));
	}, [o]), G(() => {
		U();
	}, [
		U,
		V,
		C.h,
		C.s
	]);
	let W = (e) => {
		let t = oh(k.current);
		k.current = e, w(e);
		let r = oh(e);
		r !== t && n?.(r);
	}, K = () => r?.(oh(k.current)), q = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		_(ee.current, S(a, hh), _h), U(), W({
			h: nh(Math.atan2(r, n) * 180 / Math.PI),
			s: th(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, J = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && q({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, Y = lt(x, R, {
		down(e) {
			return o || B.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), q(e), !0);
		},
		move: q,
		up(e) {
			j(null), e && K();
		}
	}, !o), oe = (e) => {
		B.current === e.pointerId && (B.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && K());
	}, X = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: nh(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: nh(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: th(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: th(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), W(i));
	}, ce = C.h * Math.PI / 180, Z = x?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(ce) * C.s * 50}%`,
		top: `${50 + Math.sin(ce) * C.s * 50}%`
	}, le = d(() => M ? {
		backgroundImage: `url("${M}")`,
		backgroundSize: "100% 100%"
	} : {}, [M]);
	return /* @__PURE__ */ I("div", {
		...y,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			...m,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": T
		},
		children: [
			/* @__PURE__ */ F("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: le
			}),
			/* @__PURE__ */ I("div", {
				ref: P,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: o ? -1 : 0,
				"aria-label": u,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(C.h),
				"aria-valuetext": `${T}, hue ${Math.round(C.h)} degrees, saturation ${Math.round(C.s * 100)} percent`,
				"aria-disabled": o || void 0,
				onPointerDown: (e) => {
					o || e.isPrimary === !1 || e.button !== 0 || B.current !== null || Y && e.pointerType === "touch" || (B.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ne(e.currentTarget, e.pointerId), j(e.pointerType === "touch" ? "touch" : "pointer"), J(e));
				},
				onPointerMove: (e) => {
					!o && B.current === e.pointerId && J(e);
				},
				onPointerUp: oe,
				onPointerCancel: oe,
				onLostPointerCapture: oe,
				onKeyDown: o ? void 0 : X,
				onKeyUp: () => {
					A === "key" && (j(null), K());
				},
				onBlur: () => {
					A === "key" && j(null);
				},
				children: [/* @__PURE__ */ F("span", {
					ref: te,
					"data-lg-color-knob": "",
					style: Z,
					"aria-hidden": "true"
				}), /* @__PURE__ */ F("span", {
					ref: H,
					"data-lg-color-point": "",
					style: {
						...Z,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ F("input", {
				type: "hidden",
				name: a,
				value: T,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var ng = [.5, 1];
function rg(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function ig({ detents: e = ng, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o, lowerRadius: s, children: c, style: l, ...u }) {
	let d = mo("GlassSheetPopup"), m = ie(), g = !dt(m), y = o ?? (g ? 37 : 30), b = s ?? (g && o === void 0 ? 53 : y), x = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : ng;
	}(e), S = z(), [C, w] = pe(t, n ?? x[0], (e) => {
		r?.(e), S?.("detent");
	}), T = rg(x, C), [D, O] = p(T), [k, A] = p(!1), j = f(h(T)), M = f(null);
	G(() => {
		let e = j.current;
		if (d.open && k) return;
		if (!d.open || re()) {
			M.current = null, A(!1), E(e, T), O(T);
			return;
		}
		if (e.value === T) return;
		_(e, T, ma);
		let t = performance.now();
		return ft(m, (n) => {
			let r = v(e, Math.max(0, n - t) / 1e3);
			return t = n, O(Math.min(x[x.length - 1], Math.max(x[0], e.value))), r;
		}, !0);
	}, [
		T,
		k,
		d.open,
		m,
		x[0],
		x[x.length - 1]
	]);
	let N = (e) => {
		let t = M.current;
		return Math.max(x[0], Math.min(x[x.length - 1], t.start + (t.y - e) / t.available));
	}, P = (e) => {
		M.current?.id === e.pointerId && (M.current = null, A(!1));
	}, L = x[x.length - 1] === 1 && x.length > 1 ? Math.max(0, Math.min(1, (D - x[0]) / (1 - x[0]))) : 0;
	return /* @__PURE__ */ I(_o, {
		...u,
		placement: "bottom",
		width: a,
		radius: y,
		lowerRadius: b,
		"data-lg-sheet": "",
		style: {
			...l,
			"--lg-sheet-inset": 8 * (1 - L) + "px",
			"--lg-sheet-under": b * L + "px",
			height: `calc(${D * 100}% + var(--lg-sheet-under) + ${1 - L} * var(--_lg-sheet-extra,0px))`
		},
		solid: Math.max(0, 2 * D - 1),
		children: [x.length > 1 && /* @__PURE__ */ F("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": x[0] * 100,
			"aria-valuemax": x[x.length - 1] * 100,
			"aria-valuenow": D * 100,
			"aria-valuetext": Math.round(D * 100) + "%",
			"data-lg-grabber": "",
			onKeyDown: (e) => {
				let t = x.indexOf(T), n = {
					ArrowUp: t + 1,
					ArrowDown: t - 1,
					Home: 0,
					End: x.length - 1
				};
				Object.hasOwn(n, e.key) && (e.preventDefault(), w(x[n[e.key]] ?? T));
			},
			onPointerDown: (e) => {
				if (e.button !== 0 || !e.isPrimary || M.current) return;
				let t = e.currentTarget.closest("[data-lg-sheet]");
				t?.offsetHeight && (ne(e.currentTarget, e.pointerId), M.current = {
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
				M.current?.id === e.pointerId && (w(rg(x, N(e.clientY))), P(e));
			},
			onPointerCancel: P,
			onLostPointerCapture: P
		}), /* @__PURE__ */ F("div", {
			"data-lg-sheet-body": "",
			children: c
		})]
	});
}
// src/react/sidebar.tsx
function ag({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = pe(i, a ?? "", o), u = f(null);
	G(() => {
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
	return /* @__PURE__ */ I(nr, {
		as: "nav",
		radius: 24,
		floating: "sidebar",
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ F("div", {
				ref: u,
				"data-lg-sidebar-list": "",
				onPointerDown: (e) => {
					let t = e.currentTarget;
					d.current === null && e.button === 0 && e.isPrimary !== !1 && e.target.closest("button:enabled") && (e.pointerType === "touch" && t.scrollHeight > t.clientHeight || (d.current = e.pointerId, ne(t, e.pointerId), h(g(e))));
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
					let t = /* @__PURE__ */ I(P, { children: [e.icon && /* @__PURE__ */ F("span", {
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
function og({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = z(), [f, p] = pe(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = u(f), h = Number.isFinite(a) && a > 0 ? a : 1, g = (e, t) => {
		o || p(u(Number((m + h * e * (t ? 10 : 1)).toPrecision(15))));
	};
	return /* @__PURE__ */ F(nr, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: [-1, 1].map((e) => /* @__PURE__ */ F("button", {
			type: "button",
			"aria-label": e < 0 ? s : c,
			disabled: o || (e < 0 ? m <= r : m >= i),
			onClick: (t) => g(e, t.shiftKey),
			onKeyDown: (e) => {
				(e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), g(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
			},
			children: e < 0 ? "−" : "+"
		}, e))
	});
}
// src/react/navigation-bar.tsx
function sg(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function cg({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = de(c, o);
	return G(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? sg(e), n = () => {
			let n = Math.max(0, t instanceof HTMLElement ? t.scrollTop : window.scrollY), r = l.current?.offsetHeight || e.offsetHeight || 1, i = Math.min(1, n / r), a = String(i);
			e.style.getPropertyValue("--lg-collapse") !== a && e.style.setProperty("--lg-collapse", a);
		};
		n();
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(n) : null;
		return r?.observe(e), l.current && r?.observe(l.current), t.addEventListener("scroll", n, { passive: !0 }), window.addEventListener("resize", n), () => {
			r?.disconnect(), t.removeEventListener("scroll", n), window.removeEventListener("resize", n);
		};
	}, [r, a]), /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
		...s,
		ref: u,
		"data-lg-navigation": "",
		"data-lg-edge": i,
		children: [
			/* @__PURE__ */ F("div", {
				"data-lg-nav-leading": "",
				children: t
			}),
			r ? /* @__PURE__ */ F("span", {
				"data-lg-inline-title": "",
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ F("h1", { children: e }),
			/* @__PURE__ */ F("div", {
				"data-lg-nav-trailing": "",
				children: n
			})
		]
	}), r && /* @__PURE__ */ F("h1", {
		ref: l,
		"data-lg-large-title": "",
		children: e
	})] });
}
// src/react/notification.tsx
var lg = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, ug = 16, dg = 4, fg = {
	openResponse: .562,
	openDamping: .63,
	closeResponse: .372,
	closeDamping: .8
}, pg = {
	openResponse: .865,
	openDamping: .74,
	closeResponse: .372,
	closeDamping: .8
}, mg = .17, hg = 17, gg = 160;
function _g({ title: e, icon: t, time: n, action: r, onDismiss: i, dismissLabel: a = "Dismiss", children: o, ref: s, ...c }) {
	let l = ie(), u = f(null), d = de(u, s), [m, h] = p(!1), g = dt(l), _ = f({
		shown: 0,
		way: 0
	}), v = () => g || !u.current?.previousElementSibling;
	return G(() => {
		u.current?.toggleAttribute("data-lg-slides", v());
	}, [g]), ur(!m, !1, (e) => {
		let t = u.current;
		!g && t && ((e === 0 || e === 1) && (_.current.way = Math.min(gg, t.getBoundingClientRect().bottom + hg)), _.current.shown = e);
	}, {
		...g ? lg : fg,
		waitForGlass: u,
		movesLayout: !1
	}), ur(!m, !1, (e) => {
		let t = u.current;
		if (!t || !v()) return;
		let n = 1 - e, r;
		if (g) $(l, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + ug)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e)))
		}), r = n * dg;
		else {
			let { shown: n, way: i } = _.current, a = mg + .83 * Math.max(0, e), o = e === 1 && n === 1;
			$(l, t, {
				transform: o ? "" : `translate3d(0,${(Math.max(-1, n - 1) * i).toFixed(2)}px,0) scale(${a.toFixed(4)},1)`,
				opacity: o ? "" : String(Math.min(1, Math.max(0, e * 12)))
			}), r = dg * Math.max(0, 1 - e / .6);
		}
		(r = Math.round(r * 2) / 2) > 0 ? t.style.setProperty("--_lg-soft", `blur(${r}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...g ? lg : pg,
		waitForGlass: u,
		onRest: () => {
			m && i?.();
		}
	}), /* @__PURE__ */ I(nr, {
		floating: "banner",
		enter: !0,
		adaptive: !1,
		radius: g ? 20 : 23,
		...c,
		ref: d,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ F("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ I("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ F("strong", { children: e }), o]
			}),
			n && /* @__PURE__ */ F("time", { children: n }),
			r && /* @__PURE__ */ F(gn, {
				type: "button",
				onClick: r.onClick,
				children: r.label
			}),
			i && /* @__PURE__ */ F(gn, {
				type: "button",
				"aria-label": a,
				onClick: () => h(!0),
				children: /* @__PURE__ */ F("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					children: /* @__PURE__ */ F("path", {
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
function e_(e, t, n) {
	let r = ie(), i = f(/* @__PURE__ */ new Map()), a = f(/* @__PURE__ */ new Map()), o = f(null);
	s(() => () => {
		o.current?.(), o.current = null;
	}, []), G(() => {
		let t = e.current, n = t?.nextElementSibling, s = [...t?.children ?? [], ...n ? [n] : []], c = i.current;
		i.current = new Map(s.map((e) => [e, e.offsetTop]));
		for (let e of a.current.keys()) i.current.has(e) || a.current.delete(e);
		if (re()) return;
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
		let l = 0, u = 2 * Math.PI / lg.closeResponse;
		o.current = ft(r, (e) => {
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
function t_({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = pe(t, n, r), u = c(), d = f(null);
	return e_(d, e, s), e.length ? /* @__PURE__ */ I("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ F("div", {
			id: u,
			ref: d,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ F(_g, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ F(hn, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/toggle-button.tsx
function n_({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = z(), [o, s] = pe(e, t, n);
	return /* @__PURE__ */ F(hn, {
		...i,
		variant: o ? "prominent" : "plain",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
// src/react/inspector.tsx
function r_({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
	let o = c();
	return /* @__PURE__ */ I(nr, {
		as: "aside",
		radius: 24,
		floating: !0,
		adaptive: !1,
		"aria-labelledby": a["aria-label"] ? void 0 : o,
		...a,
		"data-lg-inspector": "",
		children: [
			/* @__PURE__ */ I("div", {
				"data-lg-inspector-heading": "",
				children: [/* @__PURE__ */ F("h2", {
					id: o,
					children: e
				}), t && /* @__PURE__ */ F("button", {
					type: "button",
					"aria-label": n,
					onClick: t,
					children: "×"
				})]
			}),
			/* @__PURE__ */ F("div", {
				"data-lg-inspector-body": "",
				children: r
			}),
			i
		]
	});
}
// src/react/split-button.tsx
function i_({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	let o = dt(ie());
	return /* @__PURE__ */ I(rp, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ F(ip, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ F(ap, {}),
			/* @__PURE__ */ I(cc, { children: [/* @__PURE__ */ F(uc, {
				render: /* @__PURE__ */ F(ip, {}),
				"aria-label": n,
				disabled: i,
				children: /* @__PURE__ */ F("svg", {
					viewBox: "0 0 16 16",
					"aria-hidden": "true",
					children: /* @__PURE__ */ F("path", {
						d: "m3 6 5 5 5-5",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}), /* @__PURE__ */ F(ul, {
				...o ? {
					offset: 0,
					alignOffset: -2
				} : { align: "end" },
				"aria-label": n,
				children: r
			})] })
		]
	});
}
export { _u as GlassActionSheet, id as GlassActionSheetAction, nd as GlassActionSheetDescription, rd as GlassActionSheetPopup, td as GlassActionSheetTitle, ed as GlassActionSheetTrigger, hn as GlassButton, ua as GlassCallout, tg as GlassColorPicker, fd as GlassComposer, lc as GlassContextMenu, mc as GlassContextMenuTrigger, ho as GlassDialog, ho as GlassSheet, is as GlassDialogAction, rs as GlassDialogActions, as as GlassDialogClose, as as GlassSheetClose, ns as GlassDialogDescription, _o as GlassDialogPopup, ts as GlassDialogTitle, ts as GlassSheetTitle, go as GlassDialogTrigger, go as GlassSheetTrigger, lr as GlassGroup, md as GlassHighlight, r_ as GlassInspector, cc as GlassMenu, gl as GlassMenuActions, _l as GlassMenuHeading, hl as GlassMenuItem, ul as GlassMenuPopup, eu as GlassMenuSeparator, tu as GlassMenuSubmenu, ru as GlassMenuSubmenuPopup, nu as GlassMenuSubmenuTrigger, uc as GlassMenuTrigger, fr as GlassMorph, cg as GlassNavigationBar, pd as GlassNotice, _g as GlassNotification, t_ as GlassNotificationStack, mr as GlassPageControl, du as GlassPopover, pu as GlassPopoverClose, hu as GlassPopoverPopup, mu as GlassPopoverTitle, fu as GlassPopoverTrigger, en as GlassScene, dd as GlassSearchField, of as GlassSegmented, cf as GlassSegmentedItem, cm as GlassSelect, mm as GlassSelectGroup, hm as GlassSelectLabel, fm as GlassSelectOption, dm as GlassSelectPopup, gm as GlassSelectSeparator, um as GlassSelectTrigger, ig as GlassSheetPopup, ag as GlassSidebar, pf as GlassSlider, i_ as GlassSplitButton, og as GlassStepper, nr as GlassSurface, ff as GlassSwitch, am as GlassTab, nm as GlassTabBar, n_ as GlassToggleButton, rp as GlassToolbar, ip as GlassToolbarButton, ap as GlassToolbarSeparator, op as GlassToolbarSpacer, gt as preloadGlassEngine, z as useGlassHaptic, ie as useGlassScene, se as useGlassSurface, oe as useGlassSurfaceContext, X as useGlassTelemetry, ue as useGlassTone, Y as useHasGlassScene, ee as vibrationFeedback };
