"use client";
import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p } from "react";
import { D as m, F as h, M as g, N as _, O as v, R as y, T as b, a as x, g as S, h as C, i as w, j as T, k as E, l as D, n as O, r as k, t as A, u as j, w as M } from "./range-DB6AEthg.js";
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
var B = n(null), ee = n(null), V = n(null), te = n(null), H = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new WeakMap(), W = typeof window < "u" ? u : s;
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
var re = 500;
function G() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < re;
			return e.current = -1e400, t;
		}
	}), []);
}
var K, ie = () => typeof matchMedia == "function" && (K === void 0 && (K = matchMedia("(prefers-reduced-motion: reduce)") ?? null), K?.matches ?? !1), q = () => o(B) !== null, ae = () => o(B)?.scene ?? null, oe = () => o(B)?.engine ?? null, J = () => o(V);
function se() {
	let e = ae(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function ce(e) {
	let t = o(B), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(te), [s, c] = p(null), [l, u] = p(null);
	e.labelsInGlass && s?.closest("[data-lg-ignore]") && (e = {
		...e,
		labelsInGlass: !1
	});
	let d = f(e);
	W(() => {
		d.current = e;
	});
	let m = f(null);
	W(() => {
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
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: w, solid: T, shadowLift: E, appearance: D, adaptive: O, specular: k, steady: A } = e;
	return W(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), s.setAttribute("data-lg-appearance", D ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		D,
		x
	]), W(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && ue(e.options, d.current) || l.update(d.current);
	}, [
		l,
		Y(h),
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
		A
	]), {
		ref: a((e) => c(e), []),
		element: s,
		surface: l
	};
}
var Y = (e) => Array.isArray(e) ? e.join(",") : e, le = [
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
	"shadowLift",
	"appearance",
	"adaptive",
	"specular",
	"steady"
];
function ue(e, t) {
	if (Y(e.radius) !== Y(t.radius)) return !1;
	for (let n of le) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function X(e) {
	let t = o(V), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function de(...e) {
	return a(et(...e), e);
}
function et(...e) {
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
function tt(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return W(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function nt(e, t, n, r, i) {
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
function rt(e, t, n, r, i) {
	let s = o(B), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	W(() => {
		p.current = n;
	});
	let m = f(null);
	return W(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? H.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || ot(e, n);
		} : r === "still" ? () => !1 : null, o = nt(e, t, () => p.current, l.sameShapes, a);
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
var Z = null, it = NaN, at = !1;
function ot(e, t) {
	return (e !== it || t !== Z) && (it = e, Z = t, at = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), at;
}
var st = /* @__PURE__ */ new Map(), ct = () => {
	for (let [e, t] of st) e.style.inset !== t && (e.style.inset = t);
	st.clear();
};
function lt(e, t, n, r = 0) {
	if (!e) return;
	let i = n[0]?.rect, a = i ? `${i.y + r}px ${t.width - i.x - i.width + r}px ${t.height - i.y - i.height + r}px ${i.x + r}px` : "0px";
	st.size === 0 && queueMicrotask(ct), st.set(e, a);
}
function ut(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function dt(e, t) {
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
function en(e, t, n, r = !0) {
	let i = f(n);
	W(() => {
		i.current = n;
	});
	let [a, o] = p(!1);
	return W(() => {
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
var tn = () => globalThis.matchMedia?.("(hover:hover) and (pointer:fine)")?.matches ?? !1;
function nn(e, t, n = !1) {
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
var rn = null, an = null, on = () => rn ??= Promise.all([
	import("./engine-BkY2rxGj.js"),
	import("./client-2pnmQ9Kk.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-Ds_5CAKw.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), an = e), (e) => {
	throw rn = null, e;
}), sn = () => {
	typeof window < "u" && (an ? import("./client-2pnmQ9Kk.js").then((e) => e.warmRenderWorker()) : on()).catch(() => {});
};
function cn(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.specular, t.specular);
}
function ln({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", specular: m = !1, children: h, ref: g, ..._ }) {
	let [v, y] = p(null), [b, x] = p(null), S = de(y, g), w = {
		material: n,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		toneFlips: u,
		specular: m
	}, T = f(w);
	W(() => {
		T.current = w;
	});
	let E = f(null);
	l(() => C(), []), W(() => {
		if (!v) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? v.closest(t) : null, a = T.current;
			n = r.createGlassScene({
				root: e ?? i ?? v,
				...a
			}), E.current = {
				scene: n,
				options: a
			}, x({
				scene: n,
				engine: r
			});
		};
		return an ? i(an) : on().then((e) => {
			r && i(e);
		}, (e) => {
			r && console.error("liquid-glass: the engine failed to load", e);
		}), () => {
			r = !1, n?.destroy(), x(null);
		};
	}, [
		v,
		e,
		t
	]);
	let D = b?.scene ?? null;
	W(() => {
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
			specular: m
		};
		e?.scene === D && cn(e.options, t) || D.configure(t);
	}, [
		D,
		n,
		i,
		a,
		o,
		s,
		c,
		u,
		m
	]);
	let O = D ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, k = d(() => ({
		scene: D,
		engine: b?.engine ?? null,
		fallback: O,
		root: v
	}), [
		D,
		b,
		O,
		v
	]);
	return /* @__PURE__ */ P("div", {
		..._,
		ref: S,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ P(B, {
			value: k,
			children: /* @__PURE__ */ P(L, {
				value: r,
				children: h
			})
		})
	});
}
// src/scene/ios/forecast.ts
var un = 1.2, dn = h.tickMs / 1e3;
function er(e, t) {
	let n = e.save(), r = [];
	try {
		for (let e = 1; e * dn <= un; e += 1) {
			let n = t(dn, e * dn);
			if (r.push(n), !n.moving) break;
		}
	} finally {
		n();
	}
	return r;
}
var tr = (e, t) => er({ save: () => E(e) }, (n) => {
	let r = !1;
	for (let t of e) r = _(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function nr(e, t) {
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
function rr(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function ir({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
function ar({ specular: e, material: t, variant: n = "plain", tint: r = n === "prominent" ? "var(--lg-prominent-tint)" : void 0, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: m, type: h = "button", children: g, onPointerDown: _, onPointerMove: v, onPointerUp: y, onPointerCancel: b, onLostPointerCapture: x, onKeyDown: S, onKeyUp: C, onBlur: w, ...T }) {
	let E = oe(), D = ae(), O = o(te), { ref: k, surface: A, element: j } = ce({
		specular: e,
		radius: i,
		material: t,
		tint: r,
		labelsInGlass: s,
		bleed: c,
		appearance: l,
		adaptive: u,
		overhang: E ? 11 + E.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), M = de(k, m), N = d(() => E?.createPressMachine({
		scale: p,
		reducedMotion: ie
	}), [E, p]), I = f(null), L = f(!1), R = f(null), z = f(null), B = "data-lg-select-trigger" in T, ee = rt(A, "press", (e, t, n) => {
		if (!N || !E) return {
			shapes: [],
			moving: !1
		};
		N.size(n.size.width, n.size.height);
		let r = N.advance(t), i = !r.moving && !N.pressed && r.light === 0 && !r.glow?.strength && r.scale === 1, a = i ? [] : E.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = rr(r.body, o, c), u = D?.controllers && r.moving ? nr(N.revision, () => er(N, (e) => N.advance(e))) : void 0;
		l ? H.set(n.element, r.body) : H.delete(n.element), u ? U.set(n.element, u) : U.delete(n.element);
		let d = u?.plan((e) => ({ transform: rr(e.body, o, c) })), f = s && !O;
		return R.current && $(D, R.current, { transform: f ? "" : l }, f ? void 0 : d), z.current && (B || z.current.style.borderRadius || z.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (z.current.style.borderRadius = l && a[0] ? ir(r.body, a[0].radii) : "", $(D, z.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	W(() => () => {
		I.current = null, j?.removeAttribute("data-lg-press"), j && (H.delete(j), U.delete(j));
	}, [j, N]);
	let re = (e, t = !1) => {
		!T.disabled && N && (j?.setAttribute("data-lg-press", "held"), N.press(e, t), ee());
	}, G = a(() => {
		I.current = null, N?.pressed && (j?.setAttribute("data-lg-press", "return"), N.release(), ee());
	}, [
		j,
		N,
		ee
	]);
	return W(() => {
		T.disabled && G();
	}, [T.disabled, G]), W(() => {
		if (!D?.controllers || !j || !N) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && I.current !== null && (N.move(dt(t, j)), ee());
		};
		return j.addEventListener("touchmove", e, { passive: !0 }), () => j.removeEventListener("touchmove", e);
	}, [
		D,
		j,
		N,
		ee
	]), /* @__PURE__ */ P("button", {
		...T,
		type: h,
		ref: M,
		"data-lg-button": "",
		"data-lg-prominent": n === "prominent" || void 0,
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || I.current !== null || (I.current = e.pointerId, L.current = !1, ne(e.currentTarget, e.pointerId), re(dt(e, e.currentTarget), e.pointerType === "mouse"));
		}, _),
		onPointerMove: Q((e) => {
			e.pointerId === I.current && j && N && (N.move(dt(e, j)), ee());
		}, v),
		onPointerUp: Q((e) => {
			if (e.pointerId !== I.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			L.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), G();
		}, y),
		onClickCapture: (e) => {
			L.current && e.detail > 0 ? (L.current = !1, e.preventDefault(), e.stopPropagation()) : T.onClickCapture?.(e);
		},
		onPointerCancel: Q((e) => {
			e.pointerId === I.current && G();
		}, b),
		onLostPointerCapture: Q((e) => {
			e.pointerId === I.current && G();
		}, x),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || re(void 0, sr());
		}, S),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && G();
		}, C),
		onBlur: Q(() => {
			N?.pressed && G();
		}, w),
		children: /* @__PURE__ */ F(V, {
			value: A,
			children: [/* @__PURE__ */ P("span", {
				ref: R,
				"data-lg-button-face": "",
				children: g
			}), /* @__PURE__ */ P("span", {
				ref: z,
				"data-lg-button-ring": "",
				"data-lg-select-ring": B ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function or({ onPointerDown: e, disabled: t, ...n }) {
	let r = cr(t);
	return /* @__PURE__ */ P("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
var sr = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? !1;
function cr(e = !1, t = "action", n = null) {
	let r = ae(), i = oe(), a = f(null), o = f(null), s = f(null);
	return W(() => () => {
		s.current?.(), o.current?.(), a.current = null;
	}, [
		r,
		i,
		t,
		n
	]), W(() => {
		e && s.current?.();
	}, [e]), (c) => {
		if (c.defaultPrevented || c.button !== 0 || e || s.current || !r || !i || ie()) return;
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
			reducedMotion: ie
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
		s.current = x, p.addEventListener("pointermove", v, !0), r.controllers && c.pointerType === "touch" && u.addEventListener("touchmove", y, { passive: !0 }), p.addEventListener("pointerup", b, !0), p.addEventListener("pointercancel", b, !0), p.addEventListener("blur", x), f.size(h, g), f.press(dt(c, u), l, !1);
		let S = r.controllers && !u.style.transform && !u.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), C = r.animate((e, t) => {
			let i = f.advance(t), a = rr(i.body, h, g);
			return S ? r.glide(u, { transform: a }, i.moving ? nr(f.revision, () => er(f, (e) => f.advance(e))).plan((e) => ({ transform: rr(e.body, h, g) })) : void 0) : a && u.style.getPropertyValue("--_lg-action-transform") !== a ? u.style.setProperty("--_lg-action-transform", a) : a || u.style.removeProperty("--_lg-action-transform"), n && i.glow && n.setShapes(i.glow.strength ? [D("body", {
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
function lr(e, t) {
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
function ur(e) {
	let n = o(te), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = ce({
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick || "data-lg-stepper" in x, D = cr(!E || !!w?.props.disabled || !!x.disabled, "surface", C);
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = de(S, b, w?.props.ref), k = /* @__PURE__ */ P(V, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...lr(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var dr = 24 / 7.33, ei = /* @__PURE__ */ new WeakMap(), ti = /* @__PURE__ */ new WeakMap();
function ni(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && ti.get(n);
	if (!n || !r || n.parentElement !== t) return ut(e, t);
	let { x: i, y: a, scale: o } = r, s = e.offsetParent === n ? {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	} : ut(e, n);
	return {
		x: n.offsetLeft + i + n.offsetWidth * (1 - o) / 2 + s.x * o,
		y: n.offsetTop + a + n.offsetHeight * (1 - o) / 2 + s.y * o,
		width: s.width * o,
		height: s.height * o
	};
}
function ri(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var ii = 0;
function ai({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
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
	}, { ref: x, surface: S, element: C } = ce({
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
		let t = ri(e);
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
		let t = Math.max(0, i) * dr * (ei.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r && !j();
		for (let o of g.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? ni(o.element, e) : ut(o.element, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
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
			let n = ut(t.element, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = Math.ceil((o + 4) / 32) * 32;
		return l > v.current && (v.current = l, _.current.surface?.update(y())), n;
	}, [T, i]), D = rt(S, "members", () => ({
		shapes: E(),
		moving: !1
	}), "layout"), O = a(() => {
		_.current.surface?.setShapes(E(), "members"), D();
	}, [E, D]), k = d(() => ({ join(e, t) {
		let n = {
			id: ii += 1,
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
				return ri(n);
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
		children: /* @__PURE__ */ P(V, {
			value: S,
			children: /* @__PURE__ */ P(te, {
				value: k,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function oi(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = ae(), p = f(m(Number(t))), h = f(n), v = f(i);
	return W(() => {
		h.current = n, v.current = i;
	}), W(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			T(t, n);
			return;
		}
		if (ie() || !t.active && t.value === n) {
			T(t, n), h.current(n), v.current?.();
			return;
		}
		g(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, m = () => d?.controllers ? nr(i, () => tr([t], () => t.value).map((e) => e.value)) : void 0;
		return h.current(t.value, m()), nn(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = _(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), h.current(t.value, i ? m() : void 0), i || v.current?.(), i;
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
function si(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function ci({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = de(l, s), d = ae(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			ei.set(n, si(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : si(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? ti.set(r, o(e)) : ti.delete(r), $(d, r, s(e), t?.plan(s));
			}
		}
	}, h = oi(t, t, m, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return W(() => {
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
	]), /* @__PURE__ */ P(ai, {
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
var li = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function ui({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = R(), [v, y] = tt(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = ae(), [x, S] = p(null), C = de(h, S), w = f(null), T = Math.max(0, li(e)), E = Math.min(T, Math.max(3, li(i))), D = (e) => Math.max(0, Math.min(T - 1, li(e))), O = D(v), k = Math.min(T - E, Math.max(0, O - Math.floor(E / 2))), A = (e, t, n = !1) => {
		let r = w.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(E - 1, Math.max(0, a)) : a;
		y(D(r.first + s));
	}, j = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || w.current || !E) return !1;
		let r = t === null ? ut(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / E || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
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
	}, N = en(b, x, {
		down: ({ x: e }) => j(e, null),
		move: ({ x: e }) => A(e, null),
		up: (e, t) => {
			e && t && A(t.x, null), M();
		}
	}, !o);
	if (W(() => () => {
		x?.removeAttribute("data-lg-scrubbing"), w.current = null;
	}, [x, o]), !T || T === 1 && a) return null;
	let F = (e, t = !1) => {
		w.current?.id === e.pointerId && (t && A(e.clientX, e.pointerId), M());
	};
	return /* @__PURE__ */ P(ur, {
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
			l?.(e), F(e, !0);
		},
		onPointerCancel: (e) => {
			u?.(e), F(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), F(e);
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
		children: /* @__PURE__ */ P("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: E }, (e, t) => {
				let n = k + t, r = t === 0 && k > 0 || t === E - 1 && k + E < T;
				return /* @__PURE__ */ P("span", {
					"data-lg-dot": "",
					"data-edge": r || void 0,
					"data-selected": O === n || void 0
				}, n);
			})
		})
	});
}
// src/motion/menu.ts
var di = {
	dampingRatio: .75,
	response: .35
}, ea = {
	dampingRatio: .8,
	response: .49
}, ta = {
	dampingRatio: 1,
	response: .14
}, na = {
	dampingRatio: 1,
	response: .21
}, ra = {
	dampingRatio: .8,
	response: .315
};
function ia() {
	return {
		open: m(),
		kick: m(),
		groupKick: m(),
		scale: m(1),
		round: m(1),
		label: m(),
		trigger: m(1),
		union: m(),
		elapsed: 0
	};
}
function aa(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? di : ea;
	if (g(e.open, r, i), g(e.trigger, 1 - r, i), g(e.kick, +!n, ta), g(e.groupKick, n || t ? 0 : 1, ea), g(e.round, t && n ? 0 : 1, i), g(e.scale, n ? 1 : 2, na), g(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), g(e.label, r, t ? na : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of oa(e)) T(t, t.target);
}
var oa = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function sa(e, t) {
	let n = e.open.target === 1, r = n ? di : ea, i = e.elapsed;
	e.elapsed += t;
	let a = !1;
	function o(n, r, o, s) {
		i < r && e.elapsed >= r ? (_(n, r - i), g(n, o, s), a = _(n, e.elapsed - r) || a) : a = _(n, t) || a;
	}
	for (let n of [
		e.open,
		e.label,
		e.trigger
	]) a = _(n, t) || a;
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, ea), o(e.scale, n ? .084 : .07, 1, ra), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var ca = (e, t, n) => e + (t - e) * n, la = (e) => Math.min(1, Math.max(0, e)), ua = (e) => {
	let t = la(e);
	return t * t * (3 - 2 * t);
};
function da(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = ca(f, 1, d), m = n.width * p, h = t.popover ? ca(n.width * f, n.height, d) : ca(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, la((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : ua((d - .06) / .2), w = ca(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = la(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * la(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = ca(A, M, C), N = ca(j, N, C);
	let P = a ? 0 : 1 - ua((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, ca(t.radius, n.width, la(e.round.value)) * p),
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
		iconAlpha: i ? 1 - la(d) : la(w),
		contentAlpha: la(e.label.value) * (a ? ua((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * ca(.65, .2, la((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * la(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function eo(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
// src/react/panel-morph.ts
var to = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function no(e, t, n, r = 1, i = null) {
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
function ro(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function io(e, t, n) {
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
var ao = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, oo = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, so = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function co() {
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
var lo = /* @__PURE__ */ new WeakMap();
function uo(e, t) {
	if (!e?.controllers) return () => {};
	lo.set(t, (lo.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = lo.get(t) - 1;
		lo.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var es = /* @__PURE__ */ new WeakMap();
function ts({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || ie() || !!s?.error;
	aa(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), g = n.current;
	if (!g) return;
	if (c && h) {
		let e = g.button, n = g.panel, i = H.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (es.get(c) ?? 0)) && (es.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && io(o.current, g.button, r);
	let _ = s?.controllers, v = i.hasAttribute("data-lg-popover-clip"), y = v && c && !m ? uo(s, c.element) : () => {}, b = !1, x = performance.now(), S = v || !!_, C = co(), w = !1, T = (t, n) => da(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: v,
		still: S,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return S ? { opacity: t } : {
			transform: oo(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : so(e)
	} : {
		opacity: "0",
		transform: so(e)
	}, k = (n) => {
		let i = h ? U.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return nr(`${x}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? H.get(r) : void 0, s = 0;
			return er({ save: () => function(e) {
				let t = E(oa(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: sa(e, r) && !(t && ao(e)),
				view: T(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = T(f, h ? H.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? to : null, y = [no(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && y.push(no(p.button, 1e400, p.merge, 1, g)), c?.setShapes(y, "morph");
		let x = _ && s && c && !m && !l, E = p;
		if (x) {
			if (t) E = C.push(s, c, p);
			else if (!w) return;
			if (t && !C.visible) {
				if (e.open.value !== 0) return;
				E = p;
			}
		}
		let A = x && !v && h && (!t || C.visible) ? k(f) : void 0;
		if (E) {
			let e = E.panel, { width: n, height: r } = f.panel;
			i.style.clipPath = E.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${E.corner}px)`;
		}
		if (S ? E && $(s, v ? i : a, D(E)) : (a.style.transformOrigin = oo(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? eo(p.blur, p.contentAlpha) : ""), $(s, a, D(p))), !u) return;
		let j = h && p.buttonScale > .01 ? so(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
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
		y(), t ? c?.setShapes([], "morph") : (ro(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = nn(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), w = !0;
		let i = sa(e, r), a = _ && t && ao(e);
		return a && aa(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !v && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), y();
	};
}
// src/react/callout.tsx
var ns = 10;
function rs(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - ns / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: ns,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: ns,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: ns
	} : {
		x: -11,
		y: l,
		width: 12,
		height: ns
	};
}
function is(e, t, n) {
	let r = {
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
	return n ? [r, {
		...r,
		rect: n,
		radii: [
			5,
			5,
			5,
			5
		]
	}] : [r];
}
function as({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = os({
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
		children: /* @__PURE__ */ P(V, {
			value: u,
			children: s
		})
	});
}
function os({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s }) {
	let { ref: c, element: l, surface: u } = ce({
		radius: t,
		floating: "popover",
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), d = de(c, o), f = ae();
	return W(() => f?.requestFrame(), [f, e]), rt(e ? u : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !l) return {
			shapes: is(i.size, i.radii, null),
			moving: !1
		};
		let a = ut(e, l), o = H.get(e), c = rs(i.size, t, o ? {
			...o,
			x: a.x + o.x,
			y: a.y + o.y
		} : a);
		return {
			shapes: is(i.size, i.radii, c),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: d,
		surface: u
	};
}
// src/react/dialog.tsx
var ss = .404, cs = {
	dampingRatio: 1,
	response: 2 * Math.PI * ss / 9.233413476
}, ls = {
	dampingRatio: 1,
	response: .34
}, us = {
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
function ds(e = 0, t = !1) {
	return {
		mac: t,
		scale: m(e ? 1 : t ? us.from : 1.2),
		shift: m(e),
		alpha: m(0),
		scrim: m(0)
	};
}
var ec = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function tc(e, t, n, r = 0) {
	let i = r !== 0;
	e.mac ? g(e.scale, t ? 1 : us.to, t ? us.open : us.close) : g(e.scale, 1, cs), g(e.shift, t ? 0 : r, ls), i ? T(e.alpha, 1) : g(e.alpha, Number(t), cs), g(e.scrim, Number(t), i ? ls : cs), n && nc(e);
}
function nc({ scale: e, shift: t, alpha: n, scrim: r }) {
	for (let i of [
		e,
		t,
		n,
		r
	]) T(i, i.target);
}
function rc(e, t, n) {
	let r = e.target - e.value, i = t / n;
	return Math.abs(r) <= i ? (T(e, e.target), !1) : (e.value += Math.sign(r) * i, !0);
}
function ic(e, t) {
	let n = _(e.scale, t);
	if (e.mac) {
		let { fadeIn: r, fadeOut: i, scrim: a } = us, o = rc(e.alpha, t, e.alpha.target ? r : i), s = rc(e.scrim, t, a);
		return o || s || n && e.alpha.target === 1;
	}
	return n = _(e.shift, t) || n, n = _(e.alpha, t) || n, n = _(e.scrim, t) || n;
}
function ac(e, t) {
	let n = {
		mac: e.mac,
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: oc(n.alpha.value),
		backdrop: oc(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (ic(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 : ec(n)) || e === 59) {
			nc(n), i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var oc = (e) => Math.min(1, Math.max(0, e)), sc = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function cc(e) {
	return [...e.querySelectorAll(sc)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var lc = (e) => e.props, uc = (e) => e && i(e) ? lc(e).ref : void 0, dc = (e) => e, el = n(null), tl = (e) => {
	let t = o(el);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function nl({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = tt(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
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
	return /* @__PURE__ */ P(el, {
		value: C,
		children: o
	});
}
function rl({ render: e, ref: n, onClick: r, ...a }) {
	let o = tl("GlassDialogTrigger"), s = de(o.trigger, n, uc(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(dc(e), {
			...lr(lc(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? lc(e).children);
	}
	return /* @__PURE__ */ F(ar, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && I(a.children, o.faceHost)]
	});
}
function il({ container: e, ...t }) {
	let n = o(B), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? I(/* @__PURE__ */ P(te, {
		value: null,
		children: /* @__PURE__ */ P(al, { ...t })
	}), r) : null;
}
function al({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, placement: o = "center", width: c, backdrop: l = !0, contained: u = !1, autoFocus: d = !0, style: m, children: h, onKeyDown: g, ref: _, ...v }) {
	let y = tl("GlassDialogPopup"), b = ae(), [x, S] = p(y.open), C = f(null), w = f(null), T = f(null), E = f(null), D = f(null), O = f(!1);
	y.open && !x && S(!0);
	let { ref: k, surface: A } = ce({
		body: !0,
		floating: !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		solid: n,
		appearance: r,
		adaptive: i,
		radius: a,
		overhang: 28,
		labelsInGlass: !1
	}), j = de(C, k, _);
	if (W(() => {
		if (!x) return;
		let e = C.current, t = w.current;
		if (!e || !t) return;
		let n = y.open;
		if (n && b?.controllers && !b.error && !A) return;
		let r = o === "bottom", i = r ? e.offsetHeight + 40 : void 0, s = E.current ??= ds(i, !r && !b?.controllers && typeof matchMedia == "function" && !!matchMedia("(hover:hover) and (pointer:fine)")?.matches), c = ie(), l = !!(A && b && !b.error);
		tc(s, n, c, i);
		let u = l && !r && !c && !!b?.controllers, d = u ? uo(b, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = oc(s.alpha.value), d = oc(s.scrim.value);
			T.current && $(b, T.current, { opacity: String(d) });
			let f = n && Math.abs(i - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (f) A?.setShapes([], "dialog");
				else {
					let t = A?.size.width || e.offsetWidth, n = A?.size.height || e.offsetHeight, r = t * i, s = n * i, l = (t - r) / 2, u = (n - s) / 2 + o;
					A?.setShapes([function(e, t, n) {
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
						height: s
					}, a * i, c)], "dialog");
				}
				$(b, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(b, t, {
					transform: f || u ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				});
			} else $(b, e, {
				transform: f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(b, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = "");
		}, p = () => {
			d(), n ? (l && A?.setShapes([], "dialog"), $(b, e, null), T.current && $(b, T.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(b, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), T.current && (T.current.style.opacity = "1")) : (E.current = null, S(!1));
		};
		if (r && !c && b?.controllers && !b.error && T.current) {
			let t = ac(s, n), r = M(b, [{
				element: e,
				frame: ({ transform: e, opacity: t }) => ({
					transform: e,
					opacity: t
				})
			}, {
				element: T.current,
				frame: (e) => ({ opacity: e.backdrop })
			}], t, {
				releaseOnFinish: n,
				interrupt: (e) => ic(s, e),
				done: () => {
					nc(s), p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), c) {
			p();
			return;
		}
		let m = performance.now(), h = m, g = nn(b, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = ic(s, t);
			return !r && (e - m) / 1e3 >= ss ? (nc(s), f(), p(), !1) : (f(), !i || r && !n && ec(s) ? (p(), !1) : !0);
		}, r);
		return () => {
			g(), d();
		};
	}, [
		y.open,
		x,
		b,
		A,
		a,
		o
	]), s(() => {
		if (y.open && !O.current) {
			O.current = !0;
			let e = document.activeElement;
			if (D.current = e instanceof HTMLElement ? e : null, d && C.current) {
				let e = C.current;
				(e.querySelector("[autofocus]") ?? cc(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!y.open && O.current) {
			O.current = !1;
			let e = C.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((y.trigger.current?.isConnected ? y.trigger.current : null) ?? (D.current?.isConnected ? D.current : null))?.focus({ preventScroll: !0 }), D.current = null;
		}
	}, [
		y.open,
		y.trigger,
		d
	]), s(() => {
		if (!y.open || !y.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), y.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [y]), !x) return null;
	let N = (e) => {
		let t = C.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = cc(t);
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
		"data-placement": o,
		"data-contained": u ? "" : void 0,
		style: { pointerEvents: y.open ? void 0 : "none" },
		children: [/* @__PURE__ */ P("div", {
			ref: T,
			"data-lg-dialog-backdrop": "",
			"data-dim": l ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				y.open && y.dismissible && e.target === e.currentTarget && y.setOpen(!1);
			}
		}), /* @__PURE__ */ P("div", {
			...v,
			ref: j,
			id: y.popupId,
			role: y.role,
			"aria-modal": "true",
			"aria-labelledby": v["aria-label"] ? void 0 : v["aria-labelledby"] ?? (y.hasTitle ? y.titleId : void 0),
			"aria-describedby": v["aria-describedby"] ?? (y.hasDescription ? y.descriptionId : void 0),
			inert: !y.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: c,
				borderRadius: a,
				"--lg-dialog-radius": `${a}px`,
				...m
			},
			onKeyDown: Q(N, g),
			children: /* @__PURE__ */ P(V, {
				value: A,
				children: /* @__PURE__ */ P("div", {
					ref: w,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: h
				})
			})
		})]
	});
}
function ol({ id: e, children: t, ...n }) {
	let r = tl("GlassDialogTitle"), i = r.registerTitle;
	return W(() => i(), [i]), /* @__PURE__ */ P("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function sl({ id: e, ...t }) {
	let n = tl("GlassDialogDescription"), r = n.registerDescription;
	return W(() => r(), [r]), /* @__PURE__ */ P("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function cl({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ P("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function ll({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = tl("GlassDialogAction");
	return /* @__PURE__ */ P(or, {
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
function ul({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ P(ll, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var dl = (e) => !!e && e !== "none";
function eu(e) {
	return dl(e.transform) || dl(e.translate) || dl(e.rotate) || dl(e.scale) || dl(e.perspective) || dl(e.filter) || dl(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function tu(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (eu(getComputedStyle(t))) return t;
	return null;
}
function nu(e) {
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
function ru(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/submenu-motion.ts
var iu = .4, au = .03125, ou = (e) => Math.min(1, Math.max(0, e)), su = (e) => {
	let t = ou(e);
	return t * t * (3 - 2 * t);
};
function cu(e, { panel: t, side: n }, r, i) {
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
			alpha: ou(e * 2.5),
			rows: ou(e * 4)
		};
	}
	let s = iu + .6 * e, c = {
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
		alpha: ou(e * 2.2),
		rows: su((e - .55) / .4)
	};
}
function lu(e, t, n) {
	e && (e.style.scale = String(1 - au * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function uu({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, h = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, g = co(), y = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([no(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = g.push(a, o, e), g.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(ou(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, b = (e) => i.current && cu(e, i.current, r, d), x = () => {
		h(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, S = performance.now(), C;
	if (n) {
		let t = S, n = ou(e.value), r = b(n);
		C = (a) => {
			let o = ou((a - t) / 84), s = v([
				.22,
				.62,
				.34,
				1
			], o), u = 1 - .16 * s;
			if (r && i.current) {
				let { width: e, height: t } = i.current.panel, { box: n } = r;
				y({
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
			return c && (c.style.scale = String(1 - n * au * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (T(e, 0), x(), !1);
		}, C(t);
	} else {
		let t = () => {
			lu(c, l, e.value);
			let t = b(e.value);
			t && y(t);
		};
		C = (n) => {
			let r = _(e, Math.max(0, (n - S) / 1e3));
			return S = Math.max(S, n), t(), r || x(), r;
		}, t();
	}
	let w = nn(a, C);
	return () => {
		w(), h();
	};
}
// src/react/menu.tsx
var du = {
	dampingRatio: .75,
	response: .35
}, ed = {
	dampingRatio: .8,
	response: .49
}, td = 3, nd = -5, rd = 190, id = n(null), ad = n(null), od = (e) => {
	let t = o(id);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function sd({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = tt(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = c(), v = a((e, t, n) => {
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
	return /* @__PURE__ */ P(id, {
		value: y,
		children: r
	});
}
var cd = sd;
function ld({ ref: e, onClick: n, onKeyDown: r, render: a, ...o }) {
	let s = od("GlassMenuTrigger"), c = de(s.trigger, e, rf(a)), l = {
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
		return t(af(a), {
			...lr(nf(a), {
				...n,
				...l
			}),
			ref: c
		}, e ?? nf(a).children);
	}
	let u = /* @__PURE__ */ P("span", {
		"data-lg-menu-face": "",
		children: o.children
	});
	return /* @__PURE__ */ F(ar, {
		...o,
		...l,
		ref: c,
		specular: !1,
		"data-lg-face-proxied": s.faceHost ? "" : void 0,
		children: [u, s.faceHost && I(u, s.faceHost)]
	});
}
var ud = 725, dd = 400, ef = 150;
function tf({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = od("GlassContextMenuTrigger"), _ = de(g.trigger, a, rf(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = R(), x = (e, t, n) => g.setOpen(!0, n, {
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
				}, ud)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= ef ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= dd && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(af(e), {
		...lr(nf(e), {
			...h,
			...C
		}),
		ref: _
	}, o ?? nf(e).children) : /* @__PURE__ */ P("div", {
		...h,
		...C,
		ref: _,
		children: o
	});
}
var nf = (e) => e.props, rf = (e) => e && i(e) ? nf(e).ref : void 0, af = (e) => e, of = "[data-lg-menu-item]:not([aria-disabled=true])", sf = 150, cf = 600, lf = 8, uf = 6;
function df(e, t, n) {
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
function ep(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var tp = 6;
function np(e, t, n, r, i, a, o, s = nu(null), c = lf) {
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
function rp(e) {
	return /* @__PURE__ */ P(ap, { ...e });
}
var ip = n(null);
function ap(e) {
	let t = od("GlassMenuPopup"), n = o(B), r = o(ip), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? I(/* @__PURE__ */ P(te, {
		value: null,
		children: /* @__PURE__ */ P(ip, {
			value: s,
			children: /* @__PURE__ */ P(op, { ...a })
		})
	}), s) : null;
}
function op({ side: e = "bottom", align: t = "start", offset: n, alignOffset: r, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: h = 532, width: y, style: b, children: x, onKeyDown: C, onPointerMove: w, onPointerLeave: E, ref: D, role: O = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let M = od("GlassMenuPopup"), I = ae(), L = !I?.controllers && tn(), R = L && !M.sub && !M.point && !k && !A, z = A || L && !M.sub && !M.point, B = L ? uf : lf, te = n ?? (R ? td : 0), H = r ?? (R ? nd : L && k && !M.sub ? -6 : 0), U = f(null), [ne, re] = p(M.open), [G, K] = p(null), q = f(M.open);
	W(() => {
		q.current = M.open;
	}, [M.open]);
	let oe = f(null), J = f(null), se = f(void 0), Y = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(se.current), []);
	let [le, ue] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), X = le.open, et = a((e, t = !1) => ue((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), tt = d(() => ({
		openSub: M.open ? X : null,
		swapped: le.swapped,
		closing: !M.open,
		setOpenSub: et
	}), [
		X,
		le.swapped,
		et,
		M.open
	]), nt = (e) => [...e.querySelectorAll(of)].filter((t) => t.closest("[data-lg-menu-popup]") === e), rt = f(m());
	M.open && !ne && re(!0);
	let Z = f(null), it = f(null), at = f(null), [ot, st] = p({
		up: !1,
		down: !1
	}), ct = a(() => {
		let e = Z.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		st((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), lt = M.setFaceHost, ut = a((e) => {
		at.current = e, lt(e);
	}, [lt]), dt = f(null), en = f(null), $ = f(null), rn = f(!1), { ref: an, surface: on } = ce({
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
	}), sn = de(U, an, D), cn = f(void 0), ln = a(() => {
		let r = U.current, i = Z.current;
		if (!r || !i) return;
		let a = M.trigger.current, o = M.sub ? null : M.point;
		cn.current === void 0 && (cn.current = tu(r));
		let s = nu(cn.current), c = null;
		if (o ? c = ru(s, {
			left: o.x,
			top: o.y,
			width: 0,
			height: 0
		}) : a && (c = ru(s, a.getBoundingClientRect())), !c) return;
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
				let t = ru(s, e.getBoundingClientRect()), n = ep(a, e);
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
			height: Math.min(h, i.scrollHeight)
		}, d = getComputedStyle(r).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, f = np(c, u, l ? "bottom" : e, o || l ? "start" : d, o || l ? 0 : te, l ? 0 : M.sub ? H - tp : H, M.sub && !l || z && !k ? "beside" : "over", s, B);
		M.sub && (r.style.transformOrigin = l ? "50% 0%" : f.side === "left" ? "100% 0%" : "0% 0%");
		let p = Math.round(f.left), m = f.top;
		if (l) m = Math.min(Math.max(B, c.y), s.height - B - f.maxHeight);
		else if (k && !M.sub && !o) {
			let e = i.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? i.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!rn.current && i.scrollHeight > f.maxHeight && (rn.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - f.maxHeight, e.offsetTop + e.offsetHeight / 2 - f.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t, r = s.height - B - f.maxHeight;
				m = Math.min(Math.max(B, n), r), L && n > r && c.y - f.maxHeight >= B ? m = c.y - f.maxHeight : L && n < B && c.y <= r && (m = Math.max(B, c.y));
			}
		} else R && n === void 0 && f.side === "top" && (m += td);
		let g = Math.round(m);
		r.style.left = `${p}px`, r.style.top = `${g}px`, r.style.maxHeight = `${Math.floor(f.maxHeight)}px`, r.dataset.side = f.side;
		let _ = {
			x: 0,
			y: 0,
			width: u.width,
			height: Math.floor(f.maxHeight)
		}, v = {
			...c,
			x: c.x - p,
			y: c.y - g
		};
		if (z) {
			let e = Math.min(_.width, Math.max(0, v.x + v.width / 2)), t = Math.min(_.height, Math.max(0, v.y + v.height / 2));
			v = f.side === "bottom" ? {
				x: e,
				y: 0,
				width: 0,
				height: 0
			} : f.side === "top" ? {
				x: e,
				y: _.height,
				width: 0,
				height: 0
			} : f.side === "right" ? {
				x: 0,
				y: t,
				width: 0,
				height: 0
			} : {
				x: _.width,
				y: t,
				width: 0,
				height: 0
			};
		}
		dt.current = {
			panel: _,
			button: v,
			side: f.side
		}, !M.sub && !o && !z && a && io(at.current, dt.current.button, a), ct();
	}, [
		M.sub,
		M.stacked,
		M.trigger,
		M.point,
		e,
		t,
		te,
		H,
		h,
		k,
		z,
		L,
		B,
		R,
		n,
		ct
	]), un = o(ee);
	W(() => {
		let e = U.current;
		if (ne && un && e && !M.point) return un.add(e), () => {
			un.delete(e);
		};
	}, [
		ne,
		un,
		M.point
	]), W(() => {
		if (!ne) return;
		cn.current = void 0, ln();
		let e = 0, t = (t) => {
			e || t?.target === Z.current || t && S(t) || (e = requestAnimationFrame(() => {
				e = 0, ln();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (Z.current && n.observe(Z.current), M.trigger.current && n.observe(M.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		ne,
		ln,
		M.trigger
	]);
	let dn = f(c);
	W(() => {
		dn.current = c;
	}, [c]), W(() => {
		if (M.sub || !ne) return;
		let e = U.current, t = it.current, n = Z.current, r = M.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = M.open, a = M.point;
		if (i && a !== $.current && (en.current = null, K(null), et(null)), $.current = a, L && i && (e.style.opacity = ""), L && !i && !ie() && !I?.error) {
			let t = null;
			return nn(I, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / rd);
				return e.style.opacity = String(r * r), r > 0 || (en.current = null, re(!1), !1);
			});
		}
		let o = en.current ??= ia();
		return ts({
			immediate: L,
			state: o,
			opening: i,
			geometry: dt,
			trigger: r,
			mask: t,
			inner: n,
			proxy: at,
			scene: I,
			surface: on,
			radius: u,
			replace: !a && !z,
			popupTint: dn,
			onClosed() {
				en.current = null, re(!1);
			}
		});
	}, [
		M.open,
		M.sub,
		M.trigger,
		M.point,
		ne,
		I,
		u,
		on,
		ln,
		O,
		et,
		z,
		L
	]), W(() => {
		if (M.sub) return;
		let e = M.trigger.current;
		return () => {
			e && ro(e);
		};
	}, [
		M.sub,
		M.trigger,
		ne
	]), W(() => {
		let e = M.trigger.current;
		if (ne && M.stacked && e && I?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		M.stacked,
		M.trigger,
		ne,
		I
	]), W(() => {
		if (!M.sub || !ne || M.open && I?.controllers && !I.error && !on) return;
		let e = U.current;
		if (!e) return;
		let t = +!!M.open, n = M.stacked ? {
			dampingRatio: .86,
			response: M.open ? .4 : .25
		} : M.open ? du : ed, r = rt.current, i = M.stacked && M.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (I?.controllers && !I.error && on && it.current) {
			let e = !!M.dismissing && !M.open;
			if (!ie() && (e || !M.instant)) return e || g(r, t, n), uu({
				state: r,
				opening: M.open,
				dismissing: e,
				stacked: !!M.stacked,
				geometry: dt,
				scene: I,
				surface: on,
				mask: it.current,
				parent: i,
				labels: a,
				row: M.stacked ? M.trigger.current : null,
				radius: u,
				onClosed: () => re(!1)
			});
		}
		let s = performance.now();
		if (M.dismissing && i && a && !ie() && !I?.error) {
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
			let u = nn(I, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (T(r, 0), re(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = dt.current;
			if (M.stacked && n && it.current) {
				lu(i, a, t);
				let { box: r, alpha: o } = cu(t, n, !0, u);
				on?.setShapes([no(r, u, 0, o)], "stack"), it.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = iu + (1 - iu) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), it.current && (it.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (ie() || M.instant || I?.error || L && !M.stacked) {
			T(r, t), c(), o(), M.open && (on?.setShapes([], "stack"), it.current && (it.current.style.clipPath = "")), M.open || re(!1);
			return;
		}
		g(r, t, n);
		let l = (e) => {
			let t = _(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), M.open && M.stacked && on?.setShapes([], "stack"), M.open || re(!1), !1);
		};
		c();
		let d = nn(I, l, !0);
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
		I,
		on,
		u
	]);
	let er = M.open && le.stacked, tr = a((e) => {
		if (!e) return;
		U.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = Z.current;
		if (t) {
			let n = e.offsetTop - tp, r = e.offsetTop + e.offsetHeight + tp;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		K(e);
	}, []);
	if (s(() => {
		if (!M.open) return;
		let e = U.current;
		if (!e) return;
		let t = () => nt(e), n = M.focusOnOpen.current;
		if (M.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? tr(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		M.open,
		M.focusOnOpen,
		tr
	]), s(() => {
		if (!M.open || M.sub && !M.stacked) return;
		let e = U.current;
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
		M.open || (rn.current = !1, clearTimeout(se.current), se.current = void 0, oe.current = null, J.current = null, Y.current = {
			text: "",
			at: 0
		}, K(null), et(null));
	}, [M.open, et]), !ne) return null;
	let nr = (e) => {
		let t = U.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = nt(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			tr(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
		} else {
			switch (e.key) {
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
					let t = performance.now(), i = Y.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > cf || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), tr(c));
					return;
				}
			}
			e.preventDefault(), tr(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ P("div", {
		...j,
		ref: sn,
		id: M.popupId,
		role: O,
		"aria-labelledby": j["aria-label"] ? void 0 : j["aria-labelledby"] ?? M.triggerId,
		inert: !M.open,
		"data-lg-menu-tree": M.rootId,
		"data-lg-menu-subpanel": M.sub ? "" : void 0,
		"data-lg-menu-covered": er ? "" : void 0,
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
			transformOrigin: M.sub ? void 0 : t === "end" ? "100% 0%" : t === "center" ? "50% 0%" : "0% 0%",
			width: y,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			...b
		},
		onKeyDown: Q(nr, C),
		onPointerMove: Q((e) => {
			if (!M.open || er || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = J.current;
			J.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== U.current) {
				clearTimeout(se.current), se.current = void 0, oe.current = null;
				return;
			}
			let i = r?.closest(of) ?? null;
			if (!i && !X && K(null), !i || i === G) {
				i === G && (clearTimeout(se.current), se.current = void 0, oe.current = null);
				return;
			}
			if (oe.current === i) return;
			let a = () => {
				if (se.current = void 0, oe.current = null, !q.current) return;
				U.current?.setAttribute("data-lg-pointer", ""), K(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== X && et(e);
			};
			clearTimeout(se.current), se.current = void 0, oe.current = null;
			let o = U.current?.getRootNode(), s = X !== null && i.dataset.lgSubmenu !== X && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${X}-popup`) : null;
			s && n && df(n, t, s.getBoundingClientRect()) ? (oe.current = i, se.current = window.setTimeout(a, sf)) : a();
		}, w),
		onPointerLeave: Q(() => {
			clearTimeout(se.current), se.current = void 0, oe.current = null, X === null && M.open && U.current?.matches(":focus-within") !== !1 && (K(null), U.current?.focus({ preventScroll: !0 }));
		}, E),
		children: /* @__PURE__ */ P(V, {
			value: on,
			children: /* @__PURE__ */ F(ad, {
				value: tt,
				children: [!M.sub && !M.point && !z && !(!I || I.error) && /* @__PURE__ */ P("div", {
					ref: ut,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ F("div", {
					ref: it,
					inert: er,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						ot.up && /* @__PURE__ */ P("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => Z.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ P("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ P("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ F("div", {
							ref: Z,
							"data-lg-menu-content": "",
							"data-scroll-top": ot.up ? "" : void 0,
							"data-scroll-bottom": ot.down ? "" : void 0,
							onScroll: ct,
							children: [
								/* @__PURE__ */ P(sp, { target: er || !M.open ? null : G }),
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
								}), /* @__PURE__ */ P(dp, {})] }),
								x
							]
						}),
						ot.down && /* @__PURE__ */ P("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => Z.current?.scrollBy({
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
function sp({ target: e }) {
	return W(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function cp({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = od("GlassMenuItem"), S = cr(r, "row"), C = f(null), w = de(C, y, rf(h)), T = () => {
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
		let e = lr(nf(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(af(h), {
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
function lp(e) {
	return /* @__PURE__ */ P("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function up(e) {
	return /* @__PURE__ */ P("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function dp(e) {
	return /* @__PURE__ */ P("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function em({ onOpenChange: t, presentation: n, children: r, ...l }) {
	let u = od("GlassMenuSubmenu"), p = ae(), m = n ?? (!p?.controllers && tn() ? "side" : "stack"), h = o(ad), g = c(), _ = f(t);
	W(() => {
		_.current = t;
	}, [t]);
	let v = f(null), y = f(null), b = h?.openSub === g, x = m === "stack", S = e.toArray(r).find((e) => i(e) && e.type === tm)?.props, C = f(!1);
	W(() => {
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
	return /* @__PURE__ */ P("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ P(id, {
			value: E,
			children: r
		})
	});
}
function tm({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = od("GlassMenuSubmenuTrigger"), m = cr(i, "row"), h = de(p.trigger, l), g = p.popupId.slice(0, -6);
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
function nm({ side: e = "right", offset: t = -5, ...n }) {
	return /* @__PURE__ */ P(rp, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var rm = .16, im = (e) => Math.min(1, Math.max(0, e)), am = (e, t) => Math.max(.01, t + (1 - t) * e), om = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function sm(e, { panel: t, button: n }, r, i) {
	let a = am(e, rm), o = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, s = Math.min(r, t.width / 2, t.height / 2), c = i ? rs(t, r, n) : null;
	return is(t, [
		s,
		s,
		s,
		s
	], c).map((t) => ({
		...t,
		rect: om(t.rect, o, a),
		radii: t.radii.map((e) => e * a),
		merge: t.merge * a,
		alpha: im(e * 2)
	}));
}
var cm = (e) => {
	let t = im((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function lm({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = ae(), g = e && !p && !!h?.controllers && !h.error, _ = !p && !h?.controllers && typeof matchMedia == "function" && matchMedia("(pointer: fine)")?.matches, v = f(null), y = f(null);
	W(() => {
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
	let b = a(() => {
		y.current = null;
		let e = s.current, t = l.current;
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? sm(1, e, u, !0) : [], "callout"), v.current?.(), v.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
	}, [
		c,
		s,
		l,
		r,
		u,
		d
	]), x = f(b);
	W(() => {
		x.current = b;
	}), W(() => {
		if (g) return () => x.current();
	}, [g]);
	let S = (e) => {
		let n = s.current, i = r.current;
		if (!n || !i) return;
		if (t && e === 1) {
			b();
			return;
		}
		let a = e;
		if (h && c) {
			if (v.current ??= uo(h, c.element), l.current = sm(e, n, u, d), c.setShapes(l.current, "callout"), t) {
				let t = y.current ??= co();
				a = t.push(h, c, e), t.visible || (a = e);
			} else y.current = null;
		}
		if (a === void 0) return;
		let o = am(a, rm), f = sm(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(cm(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	oi(t, !1, (e) => {
		let t = n.current;
		if (!t) return;
		if (g) {
			S(e);
			return;
		}
		let r = s.current;
		if (_) {
			$(h, t, {
				transform: e < .5 / 255 || e === 1 ? "" : `scale(${e})`,
				opacity: String(im(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${am(e, rm)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = am(e, t.width / (n.width || 1)), o = am(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = im(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(im((e - .3) * 2)) }), $(h, t, {
			transform: e === 1 ? "" : a,
			opacity: String(c)
		});
		let l = o.current;
		p && l && (l.toggleAttribute("data-lg-hidden", c === 1), l.style.setProperty("--_lg-source-opacity", String(1 - c)));
	}, {
		enabled: e,
		movesLayout: !g,
		openResponse: _ ? .31 : p ? .36 : .38,
		openDamping: _ ? .79 : p ? .74 : .82,
		closeResponse: _ ? .345 : void 0,
		closeDamping: _ ? .89 : void 0,
		waitForGlass: _ ? n : void 0,
		onRest: () => {
			t || m();
		}
	});
}
// src/react/popover.tsx
var um = nl, dm = rl, eh = ul, th = ol;
function nh({ container: e, ...t }) {
	let n = o(B), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? I(/* @__PURE__ */ P(te, {
		value: null,
		children: /* @__PURE__ */ P(rh, { ...t })
	}), r) : null;
}
function rh({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a = 24, material: c, tint: l, appearance: u, adaptive: d, width: h = 300, maxHeight: v = 1e400, autoFocus: y = !0, keepMounted: b = !1, ref: x, style: C, children: w, onPointerDownCapture: E, onFocusCapture: D, onKeyDown: O, ...k }) {
	let A = tl("GlassPopoverPopup"), j = o(B)?.scene ?? null, { open: M, trigger: N, dismissible: I, setOpen: L } = A, [R, z] = p(M), [te, H] = p(null), U = f(null), ne = f(null), re = f(null), G = i && !!j && !j.error, K = f(null), q = f(null), ae = f(null), oe = f(null), J = de(oe, A.setFaceHost), { merged: se, surface: ce } = os({
		pointAt: r && !i ? te : null,
		radius: a,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: de(U, x),
		held: ae
	}), [Y] = p(() => /* @__PURE__ */ new Set()), [le] = p(() => ({
		x: m(),
		y: m()
	})), ue = f(/* @__PURE__ */ new WeakSet()), X = f(!1);
	return M && !R && z(!0), W(() => {
		if (!R) return;
		let a = N.current, o = U.current, s = re.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		H(a), G && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = le, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", h = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), j?.controllers && (r || i || p.has(e)) && (j.glide(e, { translate: m(r, i) }, r || i ? nr(`${l.target}:${u.target}`, () => tr([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, y = () => {
			let e = l.value - d, t = u.value - f, n = j?.controllers && l.active ? l.value - l.target : 0, r = j?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, h(o, l.value, u.value, n, r);
				for (let i of Y) {
					let a = p.get(i);
					h(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, b = tu(o), x = !0, C, w = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && C && f.left === C.left && f.top === C.top && f.width === C.width && f.height === C.height) return;
			if (C = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = nu(b), m = ru(p, f), h = p.height - m.y - m.height, _ = e === "auto" ? m.y > h ? "top" : "bottom" : e, S = getComputedStyle(o).direction === "rtl" && (_ === "top" || _ === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, w = n ?? (i ? 0 : r ? !j?.controllers && tn() ? 14 : 12 : 6), E = Math.min(v, c.offsetHeight), D = {
				width: o.offsetWidth,
				height: E
			}, O = i ? "over" : "beside", k = np(m, D, _, S, w, 0, O, p);
			if (!i && (k.side === "left" || k.side === "right") && (k.side === "left" ? m.x : p.width - m.x - m.width) - w - 8 < D.width && (k = np(m, D, "bottom", S, w, 0, O, p)), !i && (k.side === "top" || k.side === "bottom")) {
				let e = (k.side === "top" ? m.y : h) - w - 8;
				e < E && (k = np(m, {
					...D,
					height: Math.max(0, e)
				}, k.side, S, w, 0, O, p));
			}
			let A = Math.round(k.left), M = Math.round(k.top), N = m.x + m.width / 2 - A, P = m.y + m.height / 2 - M;
			K.current = {
				panel: {
					x: 0,
					y: 0,
					width: D.width,
					height: k.maxHeight
				},
				button: {
					x: m.x - A,
					y: m.y - M,
					width: m.width,
					height: m.height
				},
				side: k.side
			}, o.style.transformOrigin = i && !G ? "0px 0px" : `${N}px ${P}px`;
			let F = x && o.style.left !== "" && !ie();
			for (let [e, t] of [[l, A], [u, M]]) F ? e.target !== t && g(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !x && e.active ? (e.value += t - e.target, e.target = t) : T(e, t);
			x = !1, y(), o.dataset.side !== k.side && (o.dataset.side = k.side), s.style.maxHeight = k.maxHeight + "px";
		};
		w();
		let E = performance.now(), D = l.active || u.active ? uo(j, o) : void 0, O = l.active || u.active ? nn(j, (e) => {
			let t = Math.max(0, e - E) / 1e3;
			return E = Math.max(E, e), _(l, t), _(u, t), y(), l.active || u.active ? !0 : (D?.(), !1);
		}, !0) : void 0, k = j?.animate(() => (j.layoutChanged && w(!0), !1), { movesLayout: !1 }), A = () => w(), M = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		M?.observe(a), M?.observe(o), M?.observe(c);
		let P = (e) => {
			S(e) || e.target instanceof Node && o.contains(e.target) || w();
		};
		return window.addEventListener("scroll", P, !0), window.addEventListener("resize", A), () => {
			O?.(), D?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", j?.glide(e, { translate: "" });
			M?.disconnect(), window.removeEventListener("scroll", P, !0), window.removeEventListener("resize", A), G && (ro(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		j,
		R,
		N,
		t,
		e,
		n,
		r,
		i,
		G,
		v,
		h,
		le,
		Y
	]), W(() => {
		let e = U.current, t = ne.current, n = re.current, r = N.current;
		if (!R || !e || !t || !n || !r) return;
		if (!G) {
			q.current && (ce?.setShapes([], "morph"), q.current = null, $(j, t, null), $(j, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = M && X.current && !q.current;
		return $(j, e, null), $(j, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", ts({
			state: q.current ??= ia(),
			opening: M,
			geometry: K,
			trigger: r,
			mask: t,
			inner: n,
			proxy: oe,
			scene: j,
			surface: ce,
			radius: a,
			replace: !0,
			immediate: i,
			onClosed() {
				q.current = null, z(!1);
			}
		});
	}, [
		M,
		R,
		N,
		G,
		j,
		ce,
		a
	]), lm({
		enabled: R && !G,
		open: M,
		panel: U,
		mask: ne,
		inner: re,
		trigger: N,
		geometry: K,
		surface: ce,
		held: ae,
		radius: a,
		arrow: r,
		replace: i,
		onClosed: () => z(!1)
	}), W(() => {
		let e = U.current;
		M && !X.current && y && e && (cc(e)[0] ?? e).focus({ preventScroll: !0 }), !M && X.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && N.current?.focus({ preventScroll: !0 }), X.current = M;
	}, [
		M,
		y,
		N
	]), s(() => {
		if (!M || !I) return;
		let e = (e) => {
			!(e.target instanceof Node) || ue.current.has(e) || N.current?.contains(e.target) || U.current?.contains(e.target) || L(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), L(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		M,
		I,
		L,
		N
	]), !R && !b ? null : /* @__PURE__ */ P("div", {
		...k,
		ref: se,
		role: A.role,
		id: A.popupId,
		"aria-labelledby": k["aria-labelledby"] ?? (!k["aria-label"] && A.hasTitle ? A.titleId : void 0),
		tabIndex: -1,
		inert: !M,
		hidden: !R || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: h,
			borderRadius: a,
			...C
		},
		onKeyDown: (e) => {
			O?.(e), M && I && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), L(!1));
		},
		onPointerDownCapture: (e) => {
			ue.current.add(e.nativeEvent), E?.(e);
		},
		onFocusCapture: (e) => {
			ue.current.add(e.nativeEvent), D?.(e);
		},
		children: /* @__PURE__ */ F(V, {
			value: ce,
			children: [G && /* @__PURE__ */ P("div", {
				ref: J,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ P(ee, {
				value: Y,
				children: /* @__PURE__ */ P("div", {
					"data-lg-popover-clip": "",
					ref: ne,
					children: /* @__PURE__ */ P("div", {
						"data-lg-popover-scroll": "",
						ref: re,
						children: /* @__PURE__ */ P("div", {
							"data-lg-popover-content": "",
							children: w
						})
					})
				})
			})]
		})
	});
}
// src/react/action-sheet.tsx
var ih = nl, ah = rl, oh = ol, sh = sl;
function ch({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ P(il, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function lh({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ P(ll, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/search-ring.ts
function uh(e, t) {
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
function dh(e, t, n) {
	let r = uh(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function eg({ path: e }) {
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
var tg = "M6 6l12 12M6 18 18 6";
function ng({ open: e, ring: t, end: n }) {
	let r = ae(), i = J(), a = f(null), o = f(m(Number(e))), s = f([]);
	W(() => {
		s.current = [];
	}, [i, t]);
	let c = rt(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? T(u, l) : u.target !== l && g(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = _(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let m = p / 2, h = p + (f - p) * Math.max(0, u.value), v = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - h, y = !1;
		if (a.current && r) {
			let e = s.current, { next: n, shown: i } = r.frameOf(c.element), o = e.at(-1);
			(r.reducedMotion || o?.height !== p) && (e.length = 0), e.length && o?.width === h && o.x === v || e.push({
				frame: n,
				at: t,
				width: h,
				height: p,
				x: v
			});
			let l = function(e, t, n) {
				for (; e[1] && (e[1].frame <= t || n - e[1].at > 250);) e.shift();
				return e[0];
			}(e, i, t);
			y = e.length > 1, dh(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
		}
		return e && !d ? {
			shapes: [],
			moving: y
		} : {
			moving: d || y,
			shapes: [{
				role: "body",
				rect: {
					x: v,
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
	return W(() => {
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
function rg({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = tt(n, r, i), b = f(null), x = de(b, o), S = f(null), [C, w] = tt(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ P(eg, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ F(ur, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ P(ng, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ P(or, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ P(eg, { path: tg }) : D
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
			s ? /* @__PURE__ */ P(or, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ P(eg, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ P(or, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ P(eg, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : tg })
			})
		]
	});
}
function ig(e) {
	return /* @__PURE__ */ P(rg, {
		label: "Search",
		...e
	});
}
function ag(e) {
	return /* @__PURE__ */ P(rg, {
		label: "Message",
		...e
	});
}
function og({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ F(ur, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ P("output", { children: e }),
			t && /* @__PURE__ */ P(or, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ P(or, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ P(eg, { path: tg })
			})
		]
	});
}
// src/react/highlight.tsx
function sg({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = oe(), a = J(), o = d(() => i?.createHighlightMachine({ reducedMotion: ie }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
	]), p = rt(a, `highlight${c()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? ut(e, a.element) : null, e);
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
// src/react/segmented.tsx
var cg = n(null), lg = "[data-lg-segment]", ug = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function dg({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: T, onPointerCancel: E, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let j = ae(), M = "data-lg-tabbar" in A, I = oe(), L = R(), [z, B] = tt(e, t, (e) => {
		e !== null && (n?.(e), L?.("selection"));
	}), [ee, te] = p(0), [H, U] = p(0), re = g && (s ?? j?.material) === "regular", { ref: K, surface: q, element: J } = ce({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: ee,
		overhang: H,
		body: !0,
		floating: g && !re,
		appearance: _,
		steady: !!k
	}), se = de(K, y), Y = f(void 0), le = f(g), ue = f(null), X = f(null), et = f([]), nt = f(null), Z = f(null), it = f(null), at = G(), ot = f(z);
	W(() => {
		ot.current = z;
	}, [z]);
	let st = rt(q, "lens", (e, t) => {
		let n = ue.current, r = X.current?.layout;
		if (!n || !r || !I) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = I.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: M,
			selectionColor: Y.current
		}), o = k?.current?.(a, r.bar, et.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), ct = a(() => {
		if (!J) return null;
		let e = [...J.querySelectorAll(lg)].filter((e) => e.closest("[data-lg-segmented]") === J), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: J.offsetWidth,
					height: J.offsetHeight
				},
				segments: e.map((e) => ut(e, J)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return X.current = t, t;
	}, [J]), lt = a(() => {
		let e = ct();
		if (!e || !I || !J) return null;
		let t = Math.max(0, e.values.indexOf(ot.current ?? ""));
		Y.current = I.resolveColor("var(--_lg-selection, #0091ff)", J) ?? void 0;
		let n = M ? Math.max(4, (Number.parseFloat(getComputedStyle(J).paddingInlineStart) || 8) - 4) : 0, r = M ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = M && et.current.length === 1 != (r.segments.length === 1);
		et.current = r.segments, !ue.current || le.current !== g ? (le.current = g, ue.current = I.createLensMachine(r, t, {
			reducedMotion: ie,
			profile: g ? "tabBar" : "segmented"
		})) : (ue.current.layout(r), i ? ue.current.select(t, !1) : ot.current !== null && t !== ue.current.selected && ue.current.select(t, !k?.current));
		let a = I.lensRoom(r, g ? "tabBar" : "segmented");
		return te(a.lensHeight), U(a.overhang), st(), ue.current;
	}, [
		J,
		ct,
		st,
		I,
		g,
		k,
		M
	]);
	W(() => {
		if (!J) return;
		lt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => lt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(J);
				for (let t of J.querySelectorAll(lg)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), lt();
		});
		n.observe(J, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			if (!I) return;
			let e = I.resolveColor("var(--_lg-selection, #0091ff)", J) ?? void 0;
			String(e) !== String(Y.current) && (Y.current = e, st());
		});
		r.observe(J, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		});
		for (let e = J.parentElement; e; e = e.parentElement) r.observe(e, {
			attributes: !0,
			attributeFilter: ["style", "class"]
		});
		return () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		J,
		lt,
		I,
		st
	]), W(() => {
		let e = ue.current, t = X.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(z ?? "");
		n >= 0 && n !== e.selected && (e.select(n), st());
	}, [z, st]);
	let $ = (e) => {
		let t = X.current?.values[e];
		t !== void 0 && B(t);
	}, tn = (e) => {
		let t = X.current?.layout;
		return t ? t.segments.findIndex((n) => ug({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, nn = (e) => {
		let t = X.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = tn(e);
		if (n < 0) {
			let r = 1e400;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, rn = (e) => {
		if (i) return !1;
		let t = lt(), n = t && M ? w(et.current, e.x) : nn(e);
		return n === null || n < 0 || X.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), st(), !0) : (nt.current = n, !0);
	}, an = (e) => {
		it.current !== e && (it.current = e, ue.current?.hover(e), st());
	}, on = (e) => {
		nt.current === null ? (ue.current?.move(e), st()) : nt.current = nn(e) ?? -1;
	}, sn = (e) => {
		let t = ue.current, n = nt.current ?? t?.release(e);
		nt.current = null, n !== void 0 && (e && ($(n), at.mark()), st());
	};
	W(() => {
		let e = ue.current;
		i && (nt.current = null, Z.current = null, e?.touching && (e.release(!1), st()));
	}, [i, st]);
	let cn = en(j, J, {
		down: rn,
		move: on,
		up(e, t) {
			e && t && on(t), sn(e);
		}
	}, !i), ln = a((e) => B(e), [B]), un = d(() => ({
		value: z,
		kind: r,
		disabled: i,
		select: ln,
		consumeClick: at.consume
	}), [
		z,
		r,
		i,
		ln,
		at
	]);
	W(() => {
		if (!J) return;
		let e = [...J.querySelectorAll(lg)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let dn = (e) => {
		if (e.defaultPrevented || !J) return;
		let t = [...J.querySelectorAll(lg)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === J), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = getComputedStyle(J).direction === "rtl", i;
		switch (e.key) {
			case "ArrowRight":
				i = n + (r ? -1 : 1);
				break;
			case "ArrowLeft":
				i = n + (r ? 1 : -1);
				break;
			case "ArrowDown":
				i = n + 1;
				break;
			case "ArrowUp":
				i = n - 1;
				break;
			case "Home":
				i = 0;
				break;
			case "End":
				i = t.length - 1;
				break;
			default: return;
		}
		e.preventDefault();
		let a = t[(i + t.length) % t.length];
		if (!a) return;
		a.focus();
		let o = a.dataset.value;
		o !== void 0 && B(o);
	};
	return /* @__PURE__ */ F(N, { children: [/* @__PURE__ */ P("div", {
		...A,
		ref: se,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q(dn, O),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && Z.current === null && J && (cn && e.pointerType === "touch" || (an(null), rn(dt(e, J)) && (Z.current = e.pointerId, ne(J, e.pointerId))));
		}, x),
		onPointerMove: Q((e) => {
			if (J) {
				if (e.pointerId === Z.current) on(dt(e, J));
				else if (!g && e.pointerType === "mouse" && Z.current === null && !i) {
					let t = tn(dt(e, J));
					an(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => an(null), C),
		onPointerUp: Q((e) => {
			e.pointerId === Z.current && (J && on(dt(e, J)), Z.current = null, sn(!0));
		}, T),
		onPointerCancel: Q((e) => {
			e.pointerId === Z.current && (Z.current = null, e.isTrusted || at.mark(), sn(!1));
		}, E),
		onLostPointerCapture: Q((e) => {
			e.pointerId === Z.current && (Z.current = null, sn(!1));
		}, D),
		children: /* @__PURE__ */ P(V, {
			value: q,
			children: /* @__PURE__ */ P(cg, {
				value: un,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ P("input", {
		type: "hidden",
		name: v,
		value: z ?? ""
	})] });
}
function e_({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(cg);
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
function t_(e, t) {
	let n = !!e?.controllers, [r, i] = p(null), [a, o] = p(t);
	return W(() => {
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
function n_(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function r_(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: n_(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function i_({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = ae(), T = oe(), E = R(), [D, O] = tt(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = de(A, u), { fixed: M, knob: I, setKnob: L, size: z, setSize: B } = t_(w, {
		width: 37,
		height: 24
	}), ee = f(!1), { ref: V, surface: te, element: H } = ce({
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
	}), U = M ? I : H, re = f(null), K = f(null), q = d(() => T?.createSwitchMachine(D, { reducedMotion: ie }) ?? null, [T]), J = f(null), se = G(), Y = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), le = rt(te, "thumb", (e, t, n) => {
		if (!q || !T || M && !U) return {
			shapes: [],
			moving: !1
		};
		let r = q.advance(t, e);
		!M && U && r.offset !== Y.current.offset && (Y.current.offset = r.offset, U.style.translate = `${r.offset}px 0`), re.current && Y.current.well !== r.well && (Y.current.well = r.well, re.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = M && r.moving ? nr(q.revision, () => er(q, (t, n) => q.advance(t, e + n * 1e3))) : void 0;
		if (K.current && (a || i !== Y.current.face) && (Y.current.face = i, w ? w.glide(K.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : K.current.style.opacity = String(i)), K.current && !M && r.clarity !== Y.current.clarity && (Y.current.clarity = r.clarity, r.clarity === void 0 ? K.current.style.removeProperty("--_lg-band") : K.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== Y.current.on && (Y.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), M && w && U) {
			let e = ee.current ? n.size.width - z.width : 0, t = T.thumbShapes(z, r);
			return {
				shapes: r_(w, U, z, t, e, r.offset, a?.plan((e) => ({ transform: n_(z, T.thumbShapes(z, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== z.width || n.size.height !== z.height) && B(n.size);
		let o = T.thumbShapes(n.size, r);
		return lt(K.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !M }), ue = () => {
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
	}, X = () => {
		let e = ue();
		e && U && (ee.current = e.rtl, q?.layout(e), M && e.thumbSize.width > 0 && B((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	W(() => {
		if (!k || !U || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), le();
		});
		return e.observe(k), e.observe(U), () => e.disconnect();
	}, [
		k,
		U,
		le,
		q
	]), W(() => {
		if (!U) return;
		if (q) {
			M && (U.style.translate = "");
			return;
		}
		let e = ue(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		U.style.translate = t ? `${t}px 0` : "";
	}, [
		q,
		U,
		k,
		D,
		M
	]), W(() => {
		q && (q.setChecked(D), le());
	}, [
		D,
		q,
		le
	]);
	let et = (e, t) => l || !q || q.pressed ? !1 : (X(), q.press(e, performance.now(), t), le(), !0), nt = (e) => {
		q?.drag(e), le();
	}, Z = (t, n = !0) => {
		if (!q?.pressed) return;
		let r = q.release(t, performance.now(), n);
		r !== null && (se.mark(), O(r), e !== void 0 && q.setChecked(e)), le();
	};
	W(() => {
		l && q?.pressed && (J.current = null, q.release(!1, performance.now()), le());
	}, [
		l,
		q,
		le
	]);
	let it = en(w, k, {
		down: (e) => et(e.x, !0),
		move: (e) => nt(e.x),
		up: (e) => Z(e)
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
			se.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && J.current === null && k && (it && e.pointerType === "touch" || et(dt(e, k).x, e.pointerType === "touch") && (J.current = e.pointerId, ne(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === J.current && k && nt(dt(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === J.current) {
				if (J.current = null, k) {
					let { x: t, y: n } = dt(e, k);
					nt(t), Z(!0, t >= 0 && t <= k.offsetWidth && n >= 0 && n <= k.offsetHeight);
				} else Z(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === J.current && (J.current = null, e.isTrusted || se.mark(), Z(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === J.current && (J.current = null, Z(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !q || (X(), q.press(0, performance.now()), le());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && q?.pressed && J.current === null && (q.release(!1, performance.now()), le());
		}, x),
		onBlur: Q(() => {
			q?.pressed && J.current === null && (q.release(!1, performance.now()), le());
		}, S),
		children: [
			/* @__PURE__ */ P("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ P("span", {
				ref: re,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			M && /* @__PURE__ */ P("span", {
				ref: V,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ P("span", {
				ref: M ? L : V,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": M ? "" : void 0,
				children: /* @__PURE__ */ P("span", {
					ref: K,
					"data-lg-thumb-face": "",
					"data-lg-ignore": ""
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
function a_({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: E, onPointerCancel: D, onLostPointerCapture: j, ...M }) {
	let N = ae(), I = oe(), L = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), z = R(), [B, ee] = tt(e, A(t ?? i, L), (e) => {
		n?.(e), e === i || e === a ? z?.("boundary") : o > 0 && z?.("detent");
	}), V = A(B, L), te = k(V, L), [H, U] = p(null), re = de(U, y), G = f(null), K = f(null), { fixed: q, knob: J, setKnob: se, size: Y, setSize: le } = t_(N, {
		width: 37,
		height: 24
	}), ue = f(1), X = f(null), et = f(null), { ref: nt, surface: Z, element: it } = ce({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(Y.height * 1.7),
		overhang: Math.ceil(Y.width * .62 + (q ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), at = q ? J : it, ot = d(() => I?.createSliderMachine({ reducedMotion: ie }), [I]), st = f(null), ct = f(null), Q = f(0), $ = f(V);
	W(() => {
		$.current = V;
	}, [$, V]);
	let tn = f({
		face: NaN,
		position: null,
		pull: 0
	}), nn = f(0), rn = rt(Z, "thumb", (e, t, n) => {
		if (!ot || !I || q && !at) return {
			shapes: [],
			moving: !1
		};
		let r = nn.current || (q ? Math.max(0, n.size.width - Y.width) : 0), i = k($.current, L) * r, a = ot.advance(t, e, i, Q.current, Y, r), o = r > 0 && (ot.pressed || a.moving) ? Math.max(0, Math.min(1, a.position / r)) : null;
		if (q && N && at) {
			let t = o ?? te, n = ue.current, s = Y.width / 2, c = r + Y.width, l = Math.abs(a.pull) * I.slider.stretch, u = (e) => {
				let t = Math.abs(e), r = 1 - t / I.slider.pullLimit * I.slider.trackSqueeze;
				return e ? `translate3d(${n * e * I.slider.drift}px,0,0) scale(${1 + t * I.slider.stretch / c},${r})` : "";
			}, d = (e, t) => n * (e * r + t * (I.slider.drift + I.slider.stretch / 2)), f = a.moving && !ot.pressed && r > 0 ? nr(`${ot.revision}:${i}:${Q.current}:${r}`, () => er(ot, (t, n) => ot.advance(t, e + n * 1e3, i, Q.current, Y, r))) : void 0;
			if (X.current && (f || a.pull !== tn.current.pull) && N.glide(X.current, { transform: u(a.pull) }, f?.plan((e) => ({ transform: u(e.pull) }))), et.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + l, s, t);
				et.current.style.transform = `scaleX(${e / (c + l)})`;
			}
			let p = 1 - a.progress;
			K.current && (f || p !== tn.current.face) && N.glide(K.current, { opacity: String(p) }, f?.plan((e) => ({ opacity: String(1 - e.progress) }))), tn.current = {
				position: o,
				face: p,
				pull: a.pull
			};
			let m = n === 1 ? 0 : r, h = d(t, a.pull), g = I.thumbShapes(Y, a, !1, "slider");
			return {
				shapes: r_(N, at, Y, g, m, h, f?.plan((e) => ({ transform: n_(Y, I.thumbShapes(Y, e, !1, "slider"), d(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: a.moving
			};
		}
		if (H && tn.current.position !== o && (tn.current.position = o, o === null ? H.style.removeProperty("--_lg-position") : H.style.setProperty("--_lg-position", String(o))), H && tn.current.pull !== a.pull) {
			tn.current.pull = a.pull, H.style.setProperty("--_lg-pull", `${a.pull}px`);
			let e = Math.abs(a.pull) / I.slider.pullLimit;
			H.style.setProperty("--_lg-thickness", String(1 - e * I.slider.trackSqueeze));
		}
		let s = 1 - a.progress;
		K.current && s !== tn.current.face && (tn.current.face = s, K.current.style.opacity = String(s)), (n.size.height !== Y.height || n.size.width !== Y.width) && le(n.size);
		let c = I.thumbShapes(n.size, a, !1, "slider");
		return lt(K.current, n.size, c, a.clarity), {
			shapes: c,
			moving: a.moving
		};
	}, "still", { movesLayout: !q });
	W(() => {
		let e = G.current;
		if (!e || (q && (ue.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), nn.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== nn.current && (nn.current = e.offsetWidth, rn());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		rn,
		q,
		M.dir
	]);
	let an = (e) => {
		$.current = e, ee(e);
	}, on = (e, t = !1) => {
		if (l || !H || !G.current || !at || ct.current) return !1;
		let n = ut(G.current, H);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(H).direction === "rtl";
		ue.current = r ? -1 : 1;
		let i = ut(K.current ?? at, H), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + Y.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + Y.width / 2) / c)), d = a ? tn.current.position ?? te : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
		return ct.current = {
			x: e,
			fraction: d,
			width: r ? -f : f,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, at.focus({
			preventScroll: !0,
			focusVisible: !1
		}), ot?.press(performance.now(), r, !1, s, !a, t), a || an(O(u, 1, L)), rn(), !0;
	}, sn = (e) => {
		let t = ct.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		Q.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), an(O(i, 1, L)), rn();
	}, cn = (e) => {
		if (!ct.current) return;
		let t = ct.current, n = performance.now();
		if (e && ot && t.speed !== null && n - t.time < 50) {
			let e = ot.project(t.velocity, nn.current, Math.abs(t.width));
			e !== null && an(O(e, 1, L));
		}
		st.current = null, ct.current = null, Q.current = 0, ot?.release(n), e && r?.($.current), rn();
	};
	W(() => {
		l && cn(!1);
	}, [l]);
	let ln = en(N, H, {
		down: (e) => on(e.x),
		move: (e) => sn(e.x),
		up: cn
	}, !l), un = (e) => {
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
		let u = A(c, L);
		an(u), r?.(u);
	};
	return /* @__PURE__ */ F("div", {
		...M,
		ref: re,
		style: {
			...b,
			"--lg-slider-fraction": q ? void 0 : te,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && st.current === null && H && (ln && e.pointerType === "touch" || on(dt(e, H).x, e.pointerType !== "touch") && (st.current = e.pointerId, ne(H, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === st.current && H && sn(dt(e, H).x);
		},
		onPointerUp: (e) => {
			E?.(e), e.pointerId === st.current && (H && s <= 0 && sn(dt(e, H).x), cn(!0));
		},
		onPointerCancel: (e) => {
			D?.(e), e.pointerId === st.current && cn(!1);
		},
		onLostPointerCapture: (e) => {
			j?.(e), e.pointerId === st.current && cn(!1);
		},
		children: [
			/* @__PURE__ */ P("div", {
				ref: X,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ P("div", {
					ref: et,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ P("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ P("span", {}, t))
			}),
			/* @__PURE__ */ F("div", {
				ref: G,
				"data-lg-slider-rail": "",
				children: [q && /* @__PURE__ */ P("div", {
					ref: nt,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ P("div", {
					ref: q ? se : nt,
					"data-lg-ignore": q ? "" : void 0,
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
					onKeyDown: un,
					children: /* @__PURE__ */ P("span", {
						ref: K,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ P("input", {
				type: "hidden",
				name: u,
				value: V,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var o_ = "[data-lg-toolbar-item]", s_ = [
	"pointerup",
	"pointercancel",
	"blur"
], c_ = (e, t) => t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height, l_ = {
	shapes: [],
	moving: !1
}, u_ = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function d_(e, t, n) {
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
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(ut(n, e));
	return c(), o;
}
function e1(e, t) {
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
function t1({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerDown: u, onPointerOver: d, onPointerLeave: m, onFocus: h, onBlur: g, ..._ }) {
	let { ref: v, surface: y, element: b } = ce({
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
	}), x = de(v, s), S = oe(), C = f(null), w = o === "vertical", T = f(null), E = rt(y, "clusters", (e, t, n) => {
		let i = T.current, a = C.current;
		if (!i && !a) return l_;
		let { width: o, height: s } = n.size, c = i ? d_(n.element, i, w) : [{
			x: 0,
			y: 0,
			width: o,
			height: s
		}], l = c.map((e) => ({
			role: "body",
			rect: e,
			radii: i ? e1(r, e) : n.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		})), u = a ? c.findIndex((e) => c_(e, a.at)) : -1, d = c[u], f = l[u];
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
	W(() => {
		if (!b) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => E()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(u_)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(o_);
		return t && b.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0 || e.defaultPrevented || !S || !b || !j(e.target)) return;
		let t = dt(e, b), n = T.current, { offsetWidth: r, offsetHeight: i } = b, a = n ? d_(b, n, w).find((e) => c_(e, t)) : {
			x: 0,
			y: 0,
			width: r,
			height: i
		};
		if (!a) return;
		let o = (e) => ({
			x: e.x - a.x,
			y: e.y - a.y
		}), s = S.createPressMachine({ reducedMotion: ie });
		s.size(a.width, a.height), s.press(o(t), !0, !1), C.current = {
			machine: s,
			at: t
		};
		let c = b.ownerDocument.defaultView, l = (t) => {
			t.pointerId === e.pointerId && (s.move(o(dt(t, b))), E());
		}, u = (t) => {
			if (t.type === "blur" || t.pointerId === e.pointerId) {
				c?.removeEventListener("pointermove", l, !0);
				for (let e of s_) c?.removeEventListener(e, u, !0);
				s.release(), E();
			}
		};
		c?.addEventListener("pointermove", l, !0);
		for (let e of s_) c?.addEventListener(e, u, !0);
		E();
	}, N = (e) => {
		if (e.defaultPrevented || !b) return;
		let t = [...b.querySelectorAll(o_)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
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
		children: /* @__PURE__ */ F(V, {
			value: y,
			children: [/* @__PURE__ */ P(sg, { target: D ?? k }), c]
		})
	});
}
function n1({ type: e = "button", ...t }) {
	return /* @__PURE__ */ P(or, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function r1(e) {
	return /* @__PURE__ */ P("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function i1({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ P("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var a1 = {
	progress: .002,
	speed: .03
}, o1 = 250, s1 = 2, c1 = 1e3 / 60, l1 = (e, t, n) => e + (t - e) * n;
function u1(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = l1(0, i.x, a), l = l1(0, t.width - i.width, a), u = i.x + i.width / 2, d = l1(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: l1(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function d1(e, t, n) {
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
function e0(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function t0(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => l1(a, o, e);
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
function n0(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? l1(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var r0 = (e) => !!e && !e.error && !ie();
function i0(e, t, n, r) {
	let i = ae(), a = oe(), [o, s] = p(t), c = f(null), l = f(m(Number(t))), u = f([]), d = f([]), v = o !== t && !!a && r0(i);
	return W(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!v || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], T(f, p), s(t);
			return;
		}
		s(null);
		let { compact: m, left: y, scale: x, canvas: S } = d1(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], E = Math.max(0, w.findIndex((e) => e.dataset.value === n)), D = u.current = w.map((e, t) => {
			let n = ut(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = y - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = e0(i + n.x + n.width / 2, i + m.x + m.width / 2, S, x, C);
			return {
				icon: r,
				label: e.querySelector("[data-lg-tab-label]"),
				start: o,
				travel: s,
				drop: (12 + (parseFloat(getComputedStyle(e).rowGap) || 0)) / 2,
				active: t === E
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
		let k = t0(D), A = (e) => {
			for (let { element: t, frame: n } of k) i.glide(t, n(e));
		};
		g(f, p, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let j = O.at(-1), N = Array.from({ length: s1 }, (e, t) => n0(O, j.at - (s1 - t) * c1)), P = i.controllers ? M(i, k, [...N, ...b(f)]) : null;
		P || A(O[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				j.frame === 0 && (j.at = e), P.startAt(e - s1 * c1 + h.latencyMs);
			}
			if (_(f, c), Math.abs(f.value - p) < a1.progress && Math.abs(f.velocity) < a1.speed && T(f, p), (P || O.at(-1).progress !== f.value) && O.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; O[1] && o - O[1].at > s1 * c1;) O.shift();
			let l = f.active || !P && O.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: u1(e, n, r, E, m, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; O[1] && (O[1].frame <= n || t - O[1].at > o1);) O.shift(), r = !0;
			r && A(O[0].progress), L = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(L);
	}, [
		v,
		t,
		i,
		e,
		r
	]), {
		folding: v,
		fold: c
	};
}
// src/react/tabbar.tsx
var a0 = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function o0({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ P(s0, {
		...t,
		search: e
	}) : /* @__PURE__ */ P(c0, { ...t });
}
function s0({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = tt(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = tt(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = tt(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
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
			/* @__PURE__ */ P(c0, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ P(ur, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ P(ig, {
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
function c0({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = de(_, g.ref), [y, b] = tt(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = tt(n, r, a);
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = i0(_, E, T?.props.value, a0), k = E && !D, [A, j] = p(E);
	return W(() => {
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
	}, [E, A]), /* @__PURE__ */ P(dg, {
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
			...k ? { width: a0 } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function l0({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ F(e_, {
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
var u0 = n(null), d0 = (e) => {
	let t = o(u0);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function ev({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = tt(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : tv(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ P(sd, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ F(u0, {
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
function tv(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === iv && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : tv(t.children, n);
	}), r;
}
function nv({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = od("GlassSelectTrigger"), f = d0("GlassSelectTrigger"), p = de(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ F("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ P("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ F(N, { children: [y !== void 0 && /* @__PURE__ */ P("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ P("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ P("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ P("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ F(ar, {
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
		children: [x, d.faceHost && I(x, d.faceHost)]
	});
}
function rv({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ P(ap, {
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
function iv({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = od("GlassSelectOption"), d = cr(t, "row"), p = d0("GlassSelectOption"), m = f(null), h = de(m, c), g = p.value === e;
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
var av = n(void 0);
function ov(e) {
	let t = c();
	return /* @__PURE__ */ P(av, {
		value: t,
		children: /* @__PURE__ */ P("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function sv(e) {
	let t = o(av);
	return /* @__PURE__ */ P("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var cv = dp, lv = (e) => e * e * (3 - 2 * e), uv = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), dv = (e) => Math.max(0, Math.min(1, e)), ey = (e) => (e % 360 + 360) % 360;
function ty(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * lv(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var ny = /^#?([\da-f]{6})$/i;
function ry(e) {
	let t = ny.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + uv(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function iy({ h: e, s: t, v: n }) {
	return `#${ty(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function ay() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function oy(e, t = ay) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = dv(r - c + .5);
			if (!l) continue;
			let [u, d, f] = ty(ey(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function sy(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await oy(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var cy = 16, ly = /* @__PURE__ */ new Map();
function uy(e) {
	let t = ly.get(e);
	if (t) return t;
	if (ly.size >= cy) {
		let e = ly.entries().next().value;
		e && (ly.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = sy(e)).catch(() => ly.delete(e)), ly.set(e, t), t;
}
var dy = 14, e2 = 60, t2 = 12, n2 = 1.1, r2 = {
	dampingRatio: .62,
	response: .3
}, i2 = {
	dampingRatio: 1,
	response: .22
};
function a2({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: h, ref: v, ...y }) {
	let b = oe(), S = ae(), [C, w] = p(() => ry(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), E = iy(C), [D, O] = p(e);
	if (e !== D) {
		O(e);
		let t = e === void 0 ? void 0 : ry(e);
		t && iy(t) !== E && w({
			h: t.s && t.v ? t.h : C.h,
			s: t.v ? t.s : C.s,
			v: t.v
		});
	}
	let k = f(C);
	W(() => {
		k.current = C;
	}, [C]);
	let [A, j] = p(null), [M, N] = p(), { ref: I, surface: L, element: R } = ce({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: e2 * n2,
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
		return uy(Math.round(i * t)).then((t) => e && N(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(m()), B = f(m()), ee = f(null), V = A === null ? 0 : A === "touch" ? n2 : 1, te = f(null), H = f(null), U = rt(L, "lens", (e, t) => {
		let n = z.current, r = B.current;
		ie() ? (T(n, V), T(r, 0)) : (n.target !== V && g(n, V, V ? r2 : i2), !V && r.target !== 0 && g(r, 0, r2));
		let a = _(n, t), o = _(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = S?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = S?.controllers && a ? nr(`${V}:${f}`, () => tr([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), h = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (te.current && $(S, te.current, m(c), p?.plan((e) => m(e.value))), H.current && $(S, H.current, h(c), p?.plan((e) => h(e.value))), s < .004 || !b) return {
			shapes: [],
			moving: o
		};
		let v = dy + 46 * s, y = B.current.value * c, x = Math.cos(l) * y, C = Math.sin(l) * y, w = v + Math.abs(x), E = v + Math.abs(C), D = {
			x: u + (x - w) / 2,
			y: d + (C - E) / 2,
			width: w,
			height: E
		}, O = Math.min(w, E) / 2;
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
	W(() => {
		o && (ee.current = null, j(null));
	}, [o]), W(() => {
		U();
	}, [
		U,
		V,
		C.h,
		C.s
	]);
	let re = (e) => {
		let t = iy(k.current);
		k.current = e, w(e);
		let r = iy(e);
		r !== t && n?.(r);
	}, G = () => r?.(iy(k.current)), K = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		g(B.current, x(a, t2), r2), U(), re({
			h: ey(Math.atan2(r, n) * 180 / Math.PI),
			s: dv(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, q = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && K({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, J = en(S, R, {
		down(e) {
			return o || ee.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), K(e), !0);
		},
		move: K,
		up(e) {
			j(null), e && G();
		}
	}, !o), se = (e) => {
		ee.current === e.pointerId && (ee.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && G());
	}, Y = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: ey(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: ey(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: dv(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: dv(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), re(i));
	}, le = C.h * Math.PI / 180, ue = S?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(le) * C.s * 50}%`,
		top: `${50 + Math.sin(le) * C.s * 50}%`
	}, X = d(() => M ? {
		backgroundImage: `url("${M}")`,
		backgroundSize: "100% 100%"
	} : {}, [M]);
	return /* @__PURE__ */ F("div", {
		...y,
		ref: v,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			...h,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": E
		},
		children: [
			/* @__PURE__ */ P("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: X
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
				"aria-valuenow": Math.round(C.h),
				"aria-valuetext": `${E}, hue ${Math.round(C.h)} degrees, saturation ${Math.round(C.s * 100)} percent`,
				"aria-disabled": o || void 0,
				onPointerDown: (e) => {
					o || e.isPrimary === !1 || e.button !== 0 || ee.current !== null || J && e.pointerType === "touch" || (ee.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ne(e.currentTarget, e.pointerId), j(e.pointerType === "touch" ? "touch" : "pointer"), q(e));
				},
				onPointerMove: (e) => {
					!o && ee.current === e.pointerId && q(e);
				},
				onPointerUp: se,
				onPointerCancel: se,
				onLostPointerCapture: se,
				onKeyDown: o ? void 0 : Y,
				onKeyUp: () => {
					A === "key" && (j(null), G());
				},
				onBlur: () => {
					A === "key" && j(null);
				},
				children: [/* @__PURE__ */ P("span", {
					ref: te,
					"data-lg-color-knob": "",
					style: ue,
					"aria-hidden": "true"
				}), /* @__PURE__ */ P("span", {
					ref: H,
					"data-lg-color-point": "",
					style: {
						...ue,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ P("input", {
				type: "hidden",
				name: a,
				value: E,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var o2 = [.5, 1];
function s2(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function c2({ detents: e = o2, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o = 30, children: s, style: c, ...l }) {
	let u = tl("GlassSheetPopup"), d = ae(), h = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : o2;
	}(e), v = R(), [y, b] = tt(t, n ?? h[0], (e) => {
		r?.(e), v?.("detent");
	}), x = s2(h, y), [S, C] = p(x), [w, E] = p(!1), D = f(m(x)), O = f(null);
	W(() => {
		let e = D.current;
		if (u.open && w) return;
		if (!u.open || ie()) {
			O.current = null, E(!1), T(e, x), C(x);
			return;
		}
		if (e.value === x) return;
		g(e, x, ls);
		let t = performance.now();
		return nn(d, (n) => {
			let r = _(e, Math.max(0, n - t) / 1e3);
			return t = n, C(Math.min(h[h.length - 1], Math.max(h[0], e.value))), r;
		}, !0);
	}, [
		x,
		w,
		u.open,
		d,
		h[0],
		h[h.length - 1]
	]);
	let k = (e) => {
		let t = O.current;
		return Math.max(h[0], Math.min(h[h.length - 1], t.start + (t.y - e) / t.available));
	}, A = (e) => {
		O.current?.id === e.pointerId && (O.current = null, E(!1));
	}, j = h[h.length - 1] === 1 && h.length > 1 ? Math.max(0, Math.min(1, (S - h[0]) / (1 - h[0]))) : 0;
	return /* @__PURE__ */ F(il, {
		...l,
		placement: "bottom",
		width: a,
		radius: o,
		"data-lg-sheet": "",
		style: {
			...c,
			"--lg-sheet-inset": 8 * (1 - j) + "px",
			"--lg-sheet-under": o * j + "px",
			height: `calc(${S * 100}% + var(--lg-sheet-under))`
		},
		solid: Math.max(0, 2 * S - 1),
		children: [h.length > 1 && /* @__PURE__ */ P("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": h[0] * 100,
			"aria-valuemax": h[h.length - 1] * 100,
			"aria-valuenow": S * 100,
			"aria-valuetext": Math.round(S * 100) + "%",
			"data-lg-grabber": "",
			onKeyDown: (e) => {
				let t = h.indexOf(x), n = {
					ArrowUp: t + 1,
					ArrowDown: t - 1,
					Home: 0,
					End: h.length - 1
				};
				Object.hasOwn(n, e.key) && (e.preventDefault(), b(h[n[e.key]] ?? x));
			},
			onPointerDown: (e) => {
				if (e.button !== 0 || !e.isPrimary || O.current) return;
				let t = e.currentTarget.closest("[data-lg-sheet]");
				t?.offsetHeight && (ne(e.currentTarget, e.pointerId), O.current = {
					id: e.pointerId,
					y: e.clientY,
					start: S,
					available: t.parentElement.clientHeight
				}, T(D.current, S), E(!0));
			},
			onPointerMove: (e) => {
				if (O.current?.id !== e.pointerId) return;
				let t = k(e.clientY);
				T(D.current, t), C(t);
			},
			onPointerUp: (e) => {
				O.current?.id === e.pointerId && (b(s2(h, k(e.clientY))), A(e));
			},
			onPointerCancel: A,
			onLostPointerCapture: A
		}), /* @__PURE__ */ P("div", {
			"data-lg-sheet-body": "",
			children: s
		})]
	});
}
// src/react/sidebar.tsx
function l2({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = tt(i, a ?? "", o), u = f(null);
	W(() => {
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
	return /* @__PURE__ */ F(ur, {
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
function u2({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = R(), [f, p] = tt(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = u(f), h = Number.isFinite(a) && a > 0 ? a : 1, g = (e, t) => {
		o || p(u(Number((m + h * e * (t ? 10 : 1)).toPrecision(15))));
	};
	return /* @__PURE__ */ P(ur, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: [-1, 1].map((e) => /* @__PURE__ */ P("button", {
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
function d2(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function e4({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = de(c, o);
	return W(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? d2(e), n = () => {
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
var t4 = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, n4 = 16, r4 = 4;
function i4({ title: e, icon: t, action: n, onDismiss: r, dismissLabel: i = "Dismiss", children: a, ref: o, ...s }) {
	let c = ae(), l = f(null), u = de(l, o), [d, m] = p(!1), h = !c?.controllers && typeof matchMedia == "function" && !!matchMedia("(hover:hover) and (pointer:fine)")?.matches;
	return W(() => {
		l.current?.toggleAttribute("data-lg-slides", h);
	}, [h]), oi(!d, !h, (e) => {
		let t = l.current;
		if (!t || !h) return;
		let n = 1 - e, r = Math.min(1, Math.max(0, e));
		$(c, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + n4)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(r)
		});
		let i = Math.round(n * r4 * 2) / 2;
		i > 0 ? t.style.setProperty("--_lg-soft", `blur(${i}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...t4,
		waitForGlass: l,
		onRest: () => {
			d && r?.();
		}
	}), /* @__PURE__ */ F(ur, {
		floating: "banner",
		enter: !0,
		adaptive: !1,
		radius: 20,
		...s,
		ref: u,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ P("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ F("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ P("strong", { children: e }), a]
			}),
			n && /* @__PURE__ */ P(or, {
				type: "button",
				onClick: n.onClick,
				children: n.label
			}),
			r && /* @__PURE__ */ P(or, {
				type: "button",
				"aria-label": i,
				onClick: () => h ? m(!0) : r(),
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
function a4(e, t, n) {
	let r = ae(), i = f(/* @__PURE__ */ new Map()), a = f(/* @__PURE__ */ new Map()), o = f(null);
	s(() => () => {
		o.current?.(), o.current = null;
	}, []), W(() => {
		let t = e.current, n = t?.nextElementSibling, s = [...t?.children ?? [], ...n ? [n] : []], c = i.current;
		i.current = new Map(s.map((e) => [e, e.offsetTop]));
		for (let e of a.current.keys()) i.current.has(e) || a.current.delete(e);
		if (ie()) return;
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
		let l = 0, u = 2 * Math.PI / t4.closeResponse;
		o.current = nn(r, (e) => {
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
function o4({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = tt(t, n, r), u = c(), d = f(null);
	return a4(d, e, s), e.length ? /* @__PURE__ */ F("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ P("div", {
			id: u,
			ref: d,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ P(i4, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ P(ar, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/toggle-button.tsx
function s4({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = R(), [o, s] = tt(e, t, n);
	return /* @__PURE__ */ P(ar, {
		...i,
		variant: o ? "prominent" : "plain",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
// src/react/inspector.tsx
function c4({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
	let o = c();
	return /* @__PURE__ */ F(ur, {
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
function l4({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	let o = !ae()?.controllers && tn();
	return /* @__PURE__ */ F(t1, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ P(n1, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ P(r1, {}),
			/* @__PURE__ */ F(sd, { children: [/* @__PURE__ */ P(ld, {
				render: /* @__PURE__ */ P(n1, {}),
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
			}), /* @__PURE__ */ P(rp, {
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
export { ih as GlassActionSheet, lh as GlassActionSheetAction, sh as GlassActionSheetDescription, ch as GlassActionSheetPopup, oh as GlassActionSheetTitle, ah as GlassActionSheetTrigger, ar as GlassButton, as as GlassCallout, a2 as GlassColorPicker, ag as GlassComposer, cd as GlassContextMenu, tf as GlassContextMenuTrigger, nl as GlassDialog, nl as GlassSheet, ll as GlassDialogAction, cl as GlassDialogActions, ul as GlassDialogClose, ul as GlassSheetClose, sl as GlassDialogDescription, il as GlassDialogPopup, ol as GlassDialogTitle, ol as GlassSheetTitle, rl as GlassDialogTrigger, rl as GlassSheetTrigger, ai as GlassGroup, sg as GlassHighlight, c4 as GlassInspector, sd as GlassMenu, lp as GlassMenuActions, up as GlassMenuHeading, cp as GlassMenuItem, rp as GlassMenuPopup, dp as GlassMenuSeparator, em as GlassMenuSubmenu, nm as GlassMenuSubmenuPopup, tm as GlassMenuSubmenuTrigger, ld as GlassMenuTrigger, ci as GlassMorph, e4 as GlassNavigationBar, og as GlassNotice, i4 as GlassNotification, o4 as GlassNotificationStack, ui as GlassPageControl, um as GlassPopover, eh as GlassPopoverClose, nh as GlassPopoverPopup, th as GlassPopoverTitle, dm as GlassPopoverTrigger, ln as GlassScene, ig as GlassSearchField, dg as GlassSegmented, e_ as GlassSegmentedItem, ev as GlassSelect, ov as GlassSelectGroup, sv as GlassSelectLabel, iv as GlassSelectOption, rv as GlassSelectPopup, cv as GlassSelectSeparator, nv as GlassSelectTrigger, c2 as GlassSheetPopup, l2 as GlassSidebar, a_ as GlassSlider, l4 as GlassSplitButton, u2 as GlassStepper, ur as GlassSurface, i_ as GlassSwitch, l0 as GlassTab, o0 as GlassTabBar, s4 as GlassToggleButton, t1 as GlassToolbar, n1 as GlassToolbarButton, r1 as GlassToolbarSeparator, i1 as GlassToolbarSpacer, sn as preloadGlassEngine, R as useGlassHaptic, ae as useGlassScene, ce as useGlassSurface, J as useGlassSurfaceContext, se as useGlassTelemetry, X as useGlassTone, q as useHasGlassScene, z as vibrationFeedback };
