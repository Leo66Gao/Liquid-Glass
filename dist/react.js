"use client";
import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p, useSyncExternalStore as m } from "react";
import { A as h, C as g, D as _, E as v, L as y, M as b, O as x, P as S, a as C, f as w, h as T, i as E, j as D, l as O, m as k, n as A, r as j, t as M, w as N } from "./range-B1jItydB.js";
import { Fragment as P, jsx as F, jsxs as I } from "react/jsx-runtime";
import { createPortal as L } from "react-dom";
// src/react/haptics.ts
var R = n(void 0), z = () => o(R);
function B(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var V = n(null), H = n(null), ee = n(null), U = n(null), W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), K = typeof window < "u" ? u : s;
function te(e, t) {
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
function ne() {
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
var J, re = () => typeof matchMedia == "function" && (J === void 0 && (J = matchMedia("(prefers-reduced-motion: reduce)") ?? null), J?.matches ?? !1), Y = () => o(V) !== null, X = () => o(V)?.scene ?? null, ie = () => o(V)?.engine ?? null, ae = () => o(ee);
function Z() {
	let e = X(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function oe(e) {
	let t = o(V), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(U), [s, c] = p(null), [l, u] = p(null);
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
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: T, solid: E, dim: D, shadowLift: O, appearance: k, adaptive: A, specular: j, steady: M } = e;
	return K(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), w(s, d.current), s.setAttribute("data-lg-appearance", k ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		k,
		x
	]), K(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && le(e.options, d.current) || l.update(d.current);
	}, [
		l,
		se(h),
		g,
		_,
		v,
		y,
		b,
		x,
		S,
		C,
		T,
		E,
		D,
		O,
		k,
		A,
		j,
		M
	]), {
		ref: a((e) => c(e), []),
		element: s,
		surface: l
	};
}
var se = (e) => Array.isArray(e) ? e.join(",") : e, ce = [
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
	if (se(e.radius) !== se(t.radius)) return !1;
	for (let n of ce) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function ue(e) {
	let t = o(ee), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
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
	return K(() => {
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
	let s = o(V), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	K(() => {
		p.current = n;
	});
	let m = f(null);
	return K(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? W.get(d) : void 0, r = i !== t;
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
	import("./engine-CYlIAHFe.js"),
	import("./client-CEDekyJ9.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-CTo_P2uZ.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), mt = e), (e) => {
	throw pt = null, e;
}), gt = () => {
	typeof window < "u" && (mt ? import("./client-CEDekyJ9.js").then((e) => e.warmRenderWorker()) : ht()).catch(() => {});
};
function _t(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.platform, t.platform) && Object.is(e.specular, t.specular);
}
function en({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", platform: m = "auto", specular: h = !1, children: g, ref: _, ...v }) {
	let [y, b] = p(null), [x, S] = p(null), C = de(b, _), w = {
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
	l(() => k(), []), K(() => {
		y && !mt && y.setAttribute("data-lg-platform", m === "auto" ? ut() ? "mac" : "ios" : m);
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
	let D = x?.scene ?? null, [O, A] = p(null);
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
		e?.scene === D && _t(e.options, t) || (D.configure(t), A(D.platform));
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
	return /* @__PURE__ */ F("div", {
		...v,
		ref: C,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ F(V, {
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
	let t = o(V)?.scene ?? null;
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
var on = (e) => (nn.add(e), () => void nn.delete(e)), sn = 1.2, cn = S.tickMs / 1e3;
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
var un = (e, t) => ln({ save: () => x(e) }, (n) => {
	let r = !1;
	for (let t of e) r = b(t, n) || r;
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
function hn({ specular: e, material: t, variant: n = "plain", tint: r, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: h, type: g = "button", children: _, onPointerDown: v, onPointerMove: y, onPointerUp: b, onPointerCancel: x, onLostPointerCapture: S, onKeyDown: C, onKeyUp: w, onBlur: T, ...E }) {
	let D = ie(), O = X(), k = o(U), A = function() {
		let e = o(V)?.scene ?? null, t = o(rn);
		return m(on, () => !!e && (tn.get(e) ?? 0) > 0, () => !1) && !t;
	}(), j = n === "prominent" && t === "clear" && !dt(O), M = n === "prominent" && !j, N = r === void 0 && n === "prominent" ? j ? "var(--_lg-clear-main)" : "var(--lg-prominent-tint)" : r, { ref: P, surface: L, element: R } = oe({
		specular: e,
		radius: i,
		material: t,
		tint: A && N ? mn : N,
		labelsInGlass: s,
		bleed: c,
		appearance: l,
		adaptive: u,
		overhang: D ? 11 + D.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), z = de(P, h), B = d(() => D?.createPressMachine({
		scale: p,
		reducedMotion: re
	}), [D, p]), H = f(null), q = f(!1), ne = f(null), J = f(null), Y = "data-lg-select-trigger" in E, ae = he(L, "press", (e, t, n) => {
		if (!B || !D) return {
			shapes: [],
			moving: !1
		};
		B.size(n.size.width, n.size.height);
		let r = B.advance(t), i = !r.moving && !B.pressed && r.light === 0 && !r.glow?.strength && r.scale === 1, a = i ? [] : D.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = fn(r.body, o, c), u = O?.controllers && r.moving ? dn(B.revision, () => ln(B, (e) => B.advance(e))) : void 0;
		l ? W.set(n.element, r.body) : W.delete(n.element), u ? G.set(n.element, u) : G.delete(n.element);
		let d = u?.plan((e) => ({ transform: fn(e.body, o, c) })), f = s && !k;
		return ne.current && $(O, ne.current, { transform: f ? "" : l }, f ? void 0 : d), J.current && (Y || J.current.style.borderRadius || J.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (J.current.style.borderRadius = l && a[0] ? pn(r.body, a[0].radii) : "", $(O, J.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	K(() => () => {
		H.current = null, R?.removeAttribute("data-lg-press"), R && (W.delete(R), G.delete(R));
	}, [R, B]);
	let Z = (e, t = !1) => {
		!E.disabled && B && (R?.setAttribute("data-lg-press", "held"), B.press(e, t), ae());
	}, se = a(() => {
		H.current = null, B?.pressed && (R?.setAttribute("data-lg-press", "return"), B.release(), ae());
	}, [
		R,
		B,
		ae
	]);
	return K(() => {
		E.disabled && se();
	}, [E.disabled, se]), K(() => {
		if (!O?.controllers || !R || !B) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && H.current !== null && (B.move(ct(t, R)), ae());
		};
		return R.addEventListener("touchmove", e, { passive: !0 }), () => R.removeEventListener("touchmove", e);
	}, [
		O,
		R,
		B,
		ae
	]), /* @__PURE__ */ F("button", {
		...E,
		type: g,
		ref: z,
		"data-lg-button": "",
		"data-lg-veiled": j || void 0,
		"data-lg-prominent": M && !A || void 0,
		"data-lg-colorless": A ? N ? "tint" : "" : void 0,
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || H.current !== null || (H.current = e.pointerId, q.current = !1, te(e.currentTarget, e.pointerId), Z(ct(e, e.currentTarget), e.pointerType === "mouse"));
		}, v),
		onPointerMove: Q((e) => {
			e.pointerId === H.current && R && B && (B.move(ct(e, R)), ae());
		}, y),
		onPointerUp: Q((e) => {
			if (e.pointerId !== H.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			q.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), se();
		}, b),
		onClickCapture: (e) => {
			q.current && e.detail > 0 ? (q.current = !1, e.preventDefault(), e.stopPropagation()) : E.onClickCapture?.(e);
		},
		onPointerCancel: Q((e) => {
			e.pointerId === H.current && se();
		}, x),
		onLostPointerCapture: Q((e) => {
			e.pointerId === H.current && se();
		}, S),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || Z(void 0, _n());
		}, C),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && se();
		}, w),
		onBlur: Q(() => {
			B?.pressed && se();
		}, T),
		children: /* @__PURE__ */ I(ee, {
			value: L,
			children: [/* @__PURE__ */ F("span", {
				ref: ne,
				"data-lg-button-face": "",
				children: _
			}), /* @__PURE__ */ F("span", {
				ref: J,
				"data-lg-button-ring": "",
				"data-lg-select-ring": Y ? "" : void 0,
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
	let r = X(), i = ie(), a = f(null), o = f(null), s = f(null);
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick || "data-lg-stepper" in x, D = er(!E || !!w?.props.disabled || !!x.disabled, "surface", C);
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = de(S, b, w?.props.ref), k = /* @__PURE__ */ F(ee, {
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
	let h = o(V)?.engine ?? null, g = f(/* @__PURE__ */ new Map()), _ = f({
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
		let t = Math.max(0, i) * rr * (ir.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r;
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
		let l = n.length > 1 ? t / 4 : 0, u = Math.ceil((o + l + 4) / 32) * 32;
		return u > v.current && (v.current = u, _.current.surface?.update(y())), n;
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
		children: /* @__PURE__ */ F(ee, {
			value: S,
			children: /* @__PURE__ */ F(U, {
				value: k,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function ur(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = X(), p = f(v(Number(t))), m = f(n), g = f(i);
	return K(() => {
		m.current = n, g.current = i;
	}), K(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			h(t, n);
			return;
		}
		if (re() || !t.active && t.value === n) {
			h(t, n), m.current(n), g.current?.();
			return;
		}
		D(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, _ = () => d?.controllers ? dn(i, () => un([t], () => t.value).map((e) => e.value)) : void 0;
		return m.current(t.value, _()), ft(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = b(t, Math.max(0, n - f) / 1e3);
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
function dr(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function fr({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = de(l, s), d = X(), p = f([]), m = (e, t) => {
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
	}), b = X(), [x, S] = p(null), C = de(h, S), w = !dt(b) && g.material === void 0 && g.tint === void 0, T = f(null), E = Math.max(0, pr(e)), D = Math.min(E, Math.max(3, pr(i))), O = (e) => Math.max(0, Math.min(E - 1, pr(e))), k = O(v), A = Math.min(E - D, Math.max(0, k - Math.floor(D / 2))), j = (e, t, n = !1) => {
		let r = T.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(D - 1, Math.max(0, a)) : a;
		y(O(r.first + s));
	}, M = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || T.current || !D) return !1;
		let r = t === null ? st(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / D || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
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
	}, P = lt(b, x, {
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
	}, L = /* @__PURE__ */ F("span", {
		"data-lg-dots": "",
		"aria-hidden": "true",
		children: Array.from({ length: D }, (e, t) => {
			let n = A + t, r = t === 0 && A > 0 || t === D - 1 && A + D < E;
			return /* @__PURE__ */ F("span", {
				"data-lg-dot": "",
				"data-edge": r || void 0,
				"data-selected": k === n || void 0
			}, n);
		})
	}), R = {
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
			s?.(e), o || e.defaultPrevented || e.button !== 0 || T.current || P && e.pointerType === "touch" || M(e.clientX, e.pointerId) && te(e.currentTarget, e.pointerId);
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
		let { material: e, tint: t, appearance: n, adaptive: r, ...i } = R;
		return /* @__PURE__ */ F("div", {
			...i,
			ref: C,
			"data-lg-pages": "flat",
			children: L
		});
	}
	return /* @__PURE__ */ F(nr, {
		...R,
		ref: C,
		radius: "capsule",
		floating: !0,
		"data-lg-pages": "",
		children: L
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
		open: v(),
		kick: v(),
		groupKick: v(),
		scale: v(1),
		round: v(1),
		label: v(),
		trigger: v(1),
		union: v(),
		elapsed: 0
	};
}
function ri(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? hr : gr;
	if (D(e.open, r, i), D(e.trigger, 1 - r, i), D(e.kick, +!n, _r), D(e.groupKick, n || t ? 0 : 1, gr), D(e.round, t && n ? 0 : 1, i), D(e.scale, n ? 1 : 2, ei), D(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), D(e.label, r, t ? ei : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ii(e)) h(t, t.target);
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
		i < r && e.elapsed >= r ? (b(n, r - i), D(n, o, s), a = b(n, e.elapsed - r) || a) : a = b(n, t) || a;
	}
	for (let n of [
		e.open,
		e.label,
		e.trigger
	]) a = b(n, t) || a;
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
		let e = g.button, n = g.panel, i = W.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (ra.get(c) ?? 0)) && (ra.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && mi(o.current, g.button, r);
	let _ = s?.controllers, v = i.hasAttribute("data-lg-popover-clip"), y = v && c && !m ? na(s, c.element) : () => {}, b = !1, S = performance.now(), C = v || !!_, w = ea(), T = !1, E = (t, n) => li(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: v,
		still: C,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return C ? { opacity: t } : {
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
		let i = h ? G.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return dn(`${S}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? W.get(r) : void 0, s = 0;
			return ln({ save: () => function(e) {
				let t = x(ii(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: ai(e, r) && !(t && hi(e)),
				view: E(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = E(f, h ? W.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? di : null, y = [fi(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && y.push(fi(p.button, 1e400, p.merge, 1, g)), c?.setShapes(y, "morph");
		let x = _ && s && c && !m && !l, S = p;
		if (x) {
			if (t) S = w.push(s, c, p);
			else if (!T) return;
			if (t && !w.visible) {
				if (e.open.value !== 0) return;
				S = p;
			}
		}
		let A = x && !v && h && (!t || w.visible) ? k(f) : void 0;
		if (S) {
			let e = S.panel, { width: n, height: r } = f.panel;
			i.style.clipPath = S.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${S.corner}px)`;
		}
		if (C ? S && $(s, v ? i : a, D(S)) : (a.style.transformOrigin = gi(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? ui(p.blur, p.contentAlpha) : ""), $(s, a, D(p))), !u) return;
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
		M = Math.max(n, M), T = !0;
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
		children: /* @__PURE__ */ F(ee, {
			value: u,
			children: s
		})
	});
}
function da({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s, floating: c = "popover" }) {
	let { ref: l, element: u, surface: d } = oe({
		radius: t,
		floating: c,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), f = de(l, o), p = X(), m = !dt(p);
	return K(() => p?.requestFrame(), [p, e]), he(e ? d : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !u) return {
			shapes: la(i.size, i.radii, null),
			moving: !1
		};
		let a = st(e, u), o = W.get(e), c = o && e.offsetWidth ? a.width / e.offsetWidth : 1, l = oa(i.size, t, o ? {
			x: a.x + o.x * c,
			y: a.y + o.y * c,
			width: o.width * c,
			height: o.height * c
		} : a);
		return {
			shapes: la(i.size, i.radii, l, m),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: f,
		surface: d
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
		scale: v(e ? 1 : t ? ha.from : 1.2),
		shift: v(e),
		alpha: v(0),
		scrim: v(0)
	};
}
var _a = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function eo(e, t, n, r = 0) {
	let i = r !== 0;
	e.mac ? D(e.scale, t ? 1 : ha.to, t ? ha.open : ha.close) : D(e.scale, 1, pa), D(e.shift, t ? 0 : r, ma), i ? h(e.alpha, 1) : D(e.alpha, Number(t), pa), D(e.scrim, Number(t), i ? ma : pa), n && to(e);
}
function to({ scale: e, shift: t, alpha: n, scrim: r }) {
	for (let i of [
		e,
		t,
		n,
		r
	]) h(i, i.target);
}
function no(e, t, n) {
	let r = e.target - e.value, i = t / n;
	return Math.abs(r) <= i ? (h(e, e.target), !1) : (e.value += Math.sign(r) * i, !0);
}
function ro(e, t) {
	let n = b(e.scale, t);
	if (e.mac) {
		let { fadeIn: r, fadeOut: i, scrim: a } = ha, o = no(e.alpha, t, e.alpha.target ? r : i), s = no(e.scrim, t, a);
		return o || s || n && e.alpha.target === 1;
	}
	return n = b(e.shift, t) || n, n = b(e.alpha, t) || n, n = b(e.scrim, t) || n;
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
	let n = o(V), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? L(/* @__PURE__ */ F(U, {
		value: null,
		children: /* @__PURE__ */ F(es, { ...t })
	}), r) : null;
}
function es({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, lowerRadius: o = a, placement: c = "center", width: l, backdrop: u = !0, contained: m = !1, autoFocus: h = !0, style: _, children: v, onKeyDown: y, ref: b, ...x }) {
	let S = mo("GlassDialogPopup"), C = X(), w = !dt(C);
	an(S.open);
	let [T, E] = p(S.open), D = f(null), O = f(null), k = f(null), A = f(null), j = f(null), M = f(!1);
	S.open && !T && E(!0);
	let N = d(() => o === a ? a : [
		a,
		a,
		o,
		o
	], [a, o]), { ref: P, surface: L } = oe({
		body: !0,
		floating: w && u && c === "center" ? "alert" : !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		solid: n,
		dim: w && u ? ao[r ?? C?.appearance ?? "light"] : 0,
		appearance: r,
		adaptive: i,
		radius: N,
		overhang: 28,
		labelsInGlass: !1
	}), R = de(D, P, b);
	if (K(() => {
		if (!T) return;
		let e = D.current, t = O.current;
		if (!e || !t) return;
		let n = S.open;
		if (n && C?.controllers && !C.error && !L) return;
		let r = c === "bottom", i = r ? e.offsetHeight + 40 : void 0, o = A.current ??= ga(i, !r && dt(C)), s = re(), l = !!(L && C && !C.error);
		eo(o, n, s, i);
		let u = l && !r && !s && !!C?.controllers, d = u ? na(C, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, o.scale.value), s = o.shift.value, c = oo(o.alpha.value), d = oo(o.scrim.value);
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
			let t = io(o, n), r = g(C, [{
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
		let m = performance.now(), h = m, _ = ft(C, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = ro(o, t);
			return !r && (e - m) / 1e3 >= fa ? (to(o), f(), p(), !1) : (f(), !i || r && !n && _a(o) ? (p(), !1) : !0);
		}, r);
		return () => {
			_(), d();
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
				(e.querySelector("[autofocus]") ?? co(e)[0] ?? e).focus({ preventScroll: !0 });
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
		style: { pointerEvents: S.open ? void 0 : "none" },
		children: [/* @__PURE__ */ F("div", {
			ref: k,
			"data-lg-dialog-backdrop": "",
			"data-dim": u ? "" : void 0,
			style: { colorScheme: r ?? C?.appearance },
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				S.open && S.dismissible && e.target === e.currentTarget && S.setOpen(!1);
			}
		}), /* @__PURE__ */ F("div", {
			...x,
			ref: R,
			id: S.popupId,
			role: S.role,
			"aria-modal": "true",
			"aria-labelledby": x["aria-label"] ? void 0 : x["aria-labelledby"] ?? (S.hasTitle ? S.titleId : void 0),
			"aria-describedby": x["aria-describedby"] ?? (S.hasDescription ? S.descriptionId : void 0),
			inert: !S.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: l,
				borderRadius: `${a}px ${a}px ${o}px ${o}px`,
				"--lg-dialog-radius": `${a}px`,
				..._
			},
			onKeyDown: Q(z, y),
			children: /* @__PURE__ */ F(ee, {
				value: L,
				children: /* @__PURE__ */ F("div", {
					ref: O,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ F(rn, {
						value: !0,
						children: v
					})
				})
			})
		})]
	});
}
function ts({ id: e, children: t, ...n }) {
	let r = mo("GlassDialogTitle"), i = r.registerTitle;
	return K(() => i(), [i]), /* @__PURE__ */ F("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function ns({ id: e, ...t }) {
	let n = mo("GlassDialogDescription"), r = n.registerDescription;
	return K(() => r(), [r]), /* @__PURE__ */ F("p", {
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
// src/react/context-lift.ts
var ds = 1.15, fs = 16, ps = 16.3, ms = .2, hs = "cubic-bezier(.2,.9,.25,1)", gs = 380;
function _s(e, t, n, r = !1) {
	if (!(e.width > 0 && e.height > 0)) return null;
	let i = Math.min(ds, (n.width - 32) / e.width), a = e.width * i, o = e.height * i, s = o + ps + t.height;
	if (i < .8 || s > n.height - 32) return null;
	let c = Math.min(Math.max(e.x + (e.width - a) / 2, fs), n.width - fs - a), l = Math.min(Math.max(e.y + (e.height - o) / 2, fs), n.height - fs - s), u = n.width - fs - t.width, d = r || c > u ? c + a - t.width : c;
	return {
		item: {
			x: c,
			y: l,
			width: a,
			height: o
		},
		menu: {
			left: Math.min(Math.max(d, fs), Math.max(fs, u)),
			top: l + o + ps
		}
	};
}
var ec = [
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
function tc(e, t, n, r) {
	let i = e.ownerDocument, a = re(), o = getComputedStyle(t).zIndex, s = i.createElement("div");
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
	for (let e of ec) c.style.setProperty(e, l.getPropertyValue(e));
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
		duration: a ? 0 : gs,
		easing: hs,
		fill: "forwards"
	}), f = d(s, [{ opacity: 0 }, { opacity: ms }]), p = d(c, [{ transform: "none" }, { transform: u }]);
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
var nc = .4, rc = .03125, ic = (e) => Math.min(1, Math.max(0, e)), ac = (e) => {
	let t = ic(e);
	return t * t * (3 - 2 * t);
};
function oc(e, { panel: t, side: n }, r, i) {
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
			alpha: ic(e * 2.5),
			rows: ic(e * 4)
		};
	}
	let s = nc + .6 * e, c = {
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
		alpha: ic(e * 2.2),
		rows: ac((e - .55) / .4)
	};
}
function sc(e, t, n) {
	e && (e.style.scale = String(1 - rc * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function cc({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, g = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, v = ea(), y = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([fi(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = v.push(a, o, e), v.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(ic(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, x = (e) => i.current && oc(e, i.current, r, d), S = () => {
		g(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, C = performance.now(), w;
	if (n) {
		let t = C, n = ic(e.value), r = x(n);
		w = (a) => {
			let o = ic((a - t) / 84), s = _([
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
			return c && (c.style.scale = String(1 - n * rc * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (h(e, 0), S(), !1);
		}, w(t);
	} else {
		let t = () => {
			sc(c, l, e.value);
			let t = x(e.value);
			t && y(t);
		};
		w = (n) => {
			let r = b(e, Math.max(0, (n - C) / 1e3));
			return C = Math.max(C, n), t(), r || S(), r;
		}, t();
	}
	let T = ft(a, w);
	return () => {
		T(), g();
	};
}
// src/react/menu-slide.ts
var lc = 150, uc = 8;
function dc(e, t, n, r) {
	let i = !1, a = (e) => ({
		x: e.clientX,
		y: e.clientY
	}), o = (e) => {
		e.pointerId === t && (i ||= Math.hypot(e.clientX - n.x, e.clientY - n.y) > uc) && r.current?.(a(e));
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
function fc(e, t, n) {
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
			f(), r.current(), dc(l, o, {
				x: s,
				y: c
			}, t);
		}, lc), f = () => {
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
var pc = {
	dampingRatio: .75,
	response: .35
}, mc = {
	dampingRatio: .8,
	response: .49
}, hc = 3, gc = -5, _c = 190, el = n(null), tl = n(null), nl = (e) => {
	let t = o(el);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function rl({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = pe(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = f(null), v = f(!1), y = c(), b = a((e, t, n) => {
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
	return /* @__PURE__ */ F(el, {
		value: x,
		children: r
	});
}
var il = rl;
function al({ ref: e, onClick: n, onKeyDown: r, onPointerDown: a, render: o, ...s }) {
	let c = nl("GlassMenuTrigger"), l = fc(!dt(X()) && !c.open && !s.disabled, c.rows, () => {
		c.pressed.current = !0, c.setOpen(!0, "panel");
	}), u = de(c.trigger, e, dl(o)), d = {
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
		return t(fl(o), {
			...tr(ul(o), {
				...n,
				...d
			}),
			ref: u
		}, e ?? ul(o).children);
	}
	let f = /* @__PURE__ */ F("span", {
		"data-lg-menu-face": "",
		children: s.children
	});
	return /* @__PURE__ */ I(hn, {
		...s,
		...d,
		ref: u,
		specular: !1,
		"data-lg-face-proxied": c.faceHost ? "" : void 0,
		children: [f, c.faceHost && L(f, c.faceHost)]
	});
}
var ol = 725, sl = 400, cl = 150;
function ll({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = nl("GlassContextMenuTrigger"), _ = de(g.trigger, a, dl(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = z(), x = (e, t, n) => g.setOpen(!0, n, {
		x: e,
		y: t
	}), S = (e, t, n) => {
		x(t, n, "panel");
		let r = g.trigger.current;
		r && dc(r.ownerDocument, e, {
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
				}, ol)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= cl ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= sl && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(fl(e), {
		...tr(ul(e), {
			...h,
			...w
		}),
		ref: _
	}, o ?? ul(e).children) : /* @__PURE__ */ F("div", {
		...h,
		...w,
		ref: _,
		children: o
	});
}
var ul = (e) => e.props, dl = (e) => e && i(e) ? ul(e).ref : void 0, fl = (e) => e, pl = "[data-lg-menu-item]:not([aria-disabled=true])", ml = 150, hl = 600, gl = 27, _l = 20, eu = 2.3, tu = 15, nu = 10, ru = 6;
function iu(e, t, n) {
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
function au(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var ou = 6;
function su(e, t, n, r, i, a, o, s = ls(null), c = 8) {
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
function cu(e) {
	return /* @__PURE__ */ F(uu, { ...e });
}
var lu = n(null);
function uu(e) {
	let t = nl("GlassMenuPopup"), n = o(V), r = o(lu), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? L(/* @__PURE__ */ F(U, {
		value: null,
		children: /* @__PURE__ */ F(lu, {
			value: s,
			children: /* @__PURE__ */ F(du, { ...a })
		})
	}), s) : null;
}
function du({ side: e = "bottom", align: t, offset: n, alignOffset: r, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: m = 532, width: g, style: y, children: x, onKeyDown: S, onPointerMove: C, onPointerLeave: w, ref: E, role: O = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let M = nl("GlassMenuPopup"), N = X(), L = dt(N), R = L && !M.sub && !M.point && !k && !A, z = A || L && !M.sub && !M.point, B = !L && !M.sub && !M.point && !k, V = t ?? (B ? "center" : "start"), U = n ?? (R ? hc : 0), W = r ?? (R ? gc : L && k && !M.sub ? -6 : 0), G = f(null), [te, q] = p(M.open), [ne, J] = p(null), Y = f(M.open);
	K(() => {
		Y.current = M.open;
	}, [M.open]);
	let ie = f(null), ae = f(null), Z = f(void 0), se = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(Z.current), []);
	let [ce, le] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), ue = ce.open, fe = a((e, t = !1) => le((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), pe = d(() => ({
		openSub: M.open ? ue : null,
		swapped: ce.swapped,
		closing: !M.open,
		setOpenSub: fe
	}), [
		ue,
		ce.swapped,
		fe,
		M.open
	]), me = (e) => [...e.querySelectorAll(pl)].filter((t) => t.closest("[data-lg-menu-popup]") === e), he = f(v());
	M.open && !te && q(!0);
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
	}, [it]), ot = f(null), st = f(null), ct = f(null), lt = f(!1), { ref: $, surface: ut } = oe({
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
	}), pt = de(G, $, E), mt = f(void 0), ht = a(() => {
		let e = M.trigger.current;
		return B && e?.closest("[data-lg-split]") || e;
	}, [B, M.trigger]), gt = !L && !M.sub && !!M.point, _t = f(null), en = a(() => {
		let r = G.current, i = ge.current;
		if (!r || !i) return;
		let a = ht(), o = M.sub ? null : M.point;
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
				y: t - (L ? nu : tu)
			}, r.style.width = `${c.width}px`;
		} else if (M.sub && a) {
			let e = a.closest("[data-lg-menu-popup]");
			if (e) {
				let t = us(s, e.getBoundingClientRect()), n = au(a, e);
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
		}, d = L ? ru : B ? Math.max(8, Math.min(gl, (s.width - u.width) / 2)) : 8, f = getComputedStyle(r).direction === "rtl", p = c.x + c.width / 2 - s.width / 2, h = su(c, u, l ? "bottom" : e, o || l ? "start" : B && !t ? Math.abs(p) <= _l ? "center" : p < 0 ? "start" : "end" : f && (e === "bottom" || e === "top") && V !== "center" ? V === "start" ? "end" : "start" : V, o || l ? 0 : U, l ? 0 : M.sub ? W - ou : W, M.sub && !l || z && !k ? "beside" : "over", s, d);
		if (M.sub && (r.style.transformOrigin = l ? "50% 0%" : h.side === "left" ? "100% 0%" : "0% 0%"), gt && !_t.current && a) {
			let e = us(s, a.getBoundingClientRect()), t = _s(e, u, s, f);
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
				!lt.current && i.scrollHeight > h.maxHeight && (lt.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - h.maxHeight, e.offsetTop + e.offsetHeight / 2 - h.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t, r = s.height - d - h.maxHeight;
				v = Math.min(Math.max(d, n), r), L && n > r && c.y - h.maxHeight >= d ? v = c.y - h.maxHeight : L && n < d && c.y <= r && (v = Math.max(d, c.y));
			}
		} else R && n === void 0 && h.side === "top" ? v += hc : B && n === void 0 && M.pressed.current && (v = Math.min(Math.max(d, v + (h.side === "top" ? eu : -2.3)), s.height - d - h.maxHeight));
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
		}, !M.sub && !o && !z && a && mi(et.current, ot.current.button, a), rt();
	}, [
		M.sub,
		M.stacked,
		ht,
		M.point,
		gt,
		e,
		V,
		U,
		W,
		m,
		k,
		z,
		L,
		B,
		t,
		R,
		n,
		rt
	]), tn = o(H);
	K(() => {
		let e = G.current;
		if (te && tn && e && !M.point) return tn.add(e), () => {
			tn.delete(e);
		};
	}, [
		te,
		tn,
		M.point
	]), K(() => {
		if (!te) return;
		mt.current = void 0, en();
		let e = 0, t = (t) => {
			e || t?.target === ge.current || t && T(t) || (e = requestAnimationFrame(() => {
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
		te,
		en,
		M.trigger
	]);
	let nn = f(null);
	K(() => {
		let e = _t.current, t = M.trigger.current;
		if (te && gt && e && t && G.current) return nn.current = tc(t, G.current, e.from, e.item), () => {
			nn.current?.remove(), nn.current = null, _t.current = null;
		};
	}, [
		te,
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
		if (M.sub || !te) return;
		let e = G.current, t = _e.current, n = ge.current, r = ht();
		if (!e || !r || !t || !n) return;
		let i = M.open, a = M.point;
		if (i && a !== ct.current && (st.current = null, J(null), fe(null)), ct.current = a, L && i && (e.style.opacity = ""), L && !i && !re() && !N?.error) {
			let t = null;
			return ft(N, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / _c);
				return e.style.opacity = String(r * r), r > 0 || (st.current = null, q(!1), !1);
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
			popupTint: rn,
			onClosed() {
				st.current = null, q(!1);
			}
		});
	}, [
		M.open,
		M.sub,
		ht,
		M.point,
		te,
		N,
		u,
		ut,
		en,
		O,
		fe,
		z,
		L
	]), K(() => {
		if (M.sub) return;
		let e = ht();
		return () => {
			e && pi(e);
		};
	}, [
		M.sub,
		ht,
		te
	]), K(() => {
		let e = M.trigger.current;
		if (te && M.stacked && e && N?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		M.stacked,
		M.trigger,
		te,
		N
	]), K(() => {
		if (!M.sub || !te || M.open && N?.controllers && !N.error && !ut) return;
		let e = G.current;
		if (!e) return;
		let t = +!!M.open, n = M.stacked ? {
			dampingRatio: .86,
			response: M.open ? .4 : .25
		} : M.open ? pc : mc, r = he.current, i = M.stacked && M.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (N?.controllers && !N.error && ut && _e.current) {
			let e = !!M.dismissing && !M.open;
			if (!re() && (e || !M.instant)) return e || D(r, t, n), cc({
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
				onClosed: () => q(!1)
			});
		}
		let s = performance.now();
		if (M.dismissing && i && a && !re() && !N?.error) {
			let t = s, n = Math.max(0, Math.min(1, r.value)), c = e.style.transformOrigin;
			e.style.transformOrigin = "50% 30%";
			let l = (t) => {
				let r = _([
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
				return l(n), n < 1 || (h(r, 0), q(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = ot.current;
			if (M.stacked && n && _e.current) {
				sc(i, a, t);
				let { box: r, alpha: o } = oc(t, n, !0, u);
				ut?.setShapes([fi(r, u, 0, o)], "stack"), _e.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = nc + (1 - nc) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), _e.current && (_e.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (re() || M.instant || N?.error || L && !M.stacked) {
			h(r, t), c(), o(), M.open && (ut?.setShapes([], "stack"), _e.current && (_e.current.style.clipPath = "")), M.open || q(!1);
			return;
		}
		D(r, t, n);
		let l = (e) => {
			let t = b(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), M.open && M.stacked && ut?.setShapes([], "stack"), M.open || q(!1), !1);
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
		te,
		N,
		ut,
		u
	]);
	let an = M.open && ce.stacked, on = a((e) => {
		if (!e) return;
		G.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = ge.current;
		if (t) {
			let n = e.offsetTop - ou, r = e.offsetTop + e.offsetHeight + ou;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		J(e);
	}, []), { rows: sn, sub: cn } = M;
	if (K(() => {
		if (cn || !M.open) return;
		let e = (e) => {
			let t = G.current, n = t?.getRootNode(), r = e && (n instanceof Document || n instanceof ShadowRoot) ? n.elementFromPoint(e.x, e.y)?.closest(pl) : null, i = r && r.closest("[data-lg-menu-popup]") === t ? r : null;
			return i && t?.setAttribute("data-lg-pointer", ""), J(i), i;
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
		let e = G.current;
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
		let e = G.current;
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
		M.open || (lt.current = !1, clearTimeout(Z.current), Z.current = void 0, ie.current = null, ae.current = null, se.current = {
			text: "",
			at: 0
		}, J(null), fe(null));
	}, [M.open, fe]), !te) return null;
	let ln = (e) => {
		let t = G.current;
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
					if (i.text = t - i.at > hl || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), on(c));
					return;
				}
			}
			e.preventDefault(), on(n[(i + n.length) % n.length]);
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
			transformOrigin: M.sub ? void 0 : V === "end" ? "100% 0%" : V === "center" ? "50% 0%" : "0% 0%",
			width: g,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			...y
		},
		onKeyDown: Q(ln, S),
		onPointerMove: Q((e) => {
			if (!M.open || an || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = ae.current;
			ae.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== G.current) {
				clearTimeout(Z.current), Z.current = void 0, ie.current = null;
				return;
			}
			let i = r?.closest(pl) ?? null;
			if (!i && !ue && J(null), !i || i === ne) {
				i === ne && (clearTimeout(Z.current), Z.current = void 0, ie.current = null);
				return;
			}
			if (ie.current === i) return;
			let a = () => {
				if (Z.current = void 0, ie.current = null, !Y.current) return;
				G.current?.setAttribute("data-lg-pointer", ""), J(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== ue && fe(e);
			};
			clearTimeout(Z.current), Z.current = void 0, ie.current = null;
			let o = G.current?.getRootNode(), s = ue !== null && i.dataset.lgSubmenu !== ue && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${ue}-popup`) : null;
			s && n && iu(n, t, s.getBoundingClientRect()) ? (ie.current = i, Z.current = window.setTimeout(a, ml)) : a();
		}, C),
		onPointerLeave: Q(() => {
			clearTimeout(Z.current), Z.current = void 0, ie.current = null, ue === null && M.open && G.current?.matches(":focus-within") !== !1 && (J(null), G.current?.focus({ preventScroll: !0 }));
		}, w),
		children: /* @__PURE__ */ F(ee, {
			value: ut,
			children: /* @__PURE__ */ I(tl, {
				value: pe,
				children: [!M.sub && !M.point && !z && !(!N || N.error) && /* @__PURE__ */ F("div", {
					ref: at,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ I("div", {
					ref: _e,
					inert: an,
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
								/* @__PURE__ */ F(fu, { target: an || !M.open ? null : ne }),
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
								}), /* @__PURE__ */ F(gu, {})] }),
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
function fu({ target: e }) {
	return K(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function pu({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = nl("GlassMenuItem"), S = er(r, "row"), C = f(null), w = de(C, y, dl(h)), T = () => {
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
		let e = tr(ul(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(fl(h), {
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
function mu(e) {
	return /* @__PURE__ */ F("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function hu(e) {
	return /* @__PURE__ */ F("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function gu(e) {
	return /* @__PURE__ */ F("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function _u({ onOpenChange: t, presentation: n, children: r, ...l }) {
	let u = nl("GlassMenuSubmenu"), p = X(), m = n ?? (dt(p) ? "side" : "stack"), h = o(tl), g = c(), _ = f(t);
	K(() => {
		_.current = t;
	}, [t]);
	let v = f(null), y = f(null), b = h?.openSub === g, x = m === "stack", S = e.toArray(r).find((e) => i(e) && e.type === ed)?.props, C = f(!1);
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
	return /* @__PURE__ */ F("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ F(el, {
			value: E,
			children: r
		})
	});
}
function ed({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = nl("GlassMenuSubmenuTrigger"), m = er(i, "row"), h = de(p.trigger, l), g = p.popupId.slice(0, -6);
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
function td({ side: e = "right", offset: t = -5, ...n }) {
	return /* @__PURE__ */ F(cu, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var nd = .16, rd = (e) => Math.min(1, Math.max(0, e)), id = (e, t) => Math.max(.01, t + (1 - t) * e), ad = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function od(e, { panel: t, button: n }, r, i, a = !1) {
	let o = id(e, nd), s = {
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
		rect: ad(t.rect, s, o),
		radii: t.radii.map((e) => e * o),
		merge: t.merge * o,
		alpha: rd(e * 2)
	}));
}
var sd = (e) => {
	let t = rd((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function cd({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = X(), g = !dt(h), _ = e && !p && !!h?.controllers && !h.error, v = !p && dt(h), y = f(null), b = f(null);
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? od(1, e, u, !0, g) : [], "callout"), y.current?.(), y.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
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
			if (y.current ??= na(h, c.element), l.current = od(e, n, u, d, g), c.setShapes(l.current, "callout"), t) {
				let t = b.current ??= ea();
				a = t.push(h, c, e), t.visible || (a = e);
			} else b.current = null;
		}
		if (a === void 0) return;
		let o = id(a, nd), f = od(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(sd(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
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
				opacity: String(rd(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${id(e, nd)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = id(e, t.width / (n.width || 1)), o = id(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = rd(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(rd((e - .3) * 2)) }), $(h, t, {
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
var ld = ho, ud = go, dd = as, fd = ts;
function pd(e) {
	return /* @__PURE__ */ F(md, { ...e });
}
function md({ container: e, ...t }) {
	let n = o(V), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? L(/* @__PURE__ */ F(U, {
		value: null,
		children: /* @__PURE__ */ F(hd, { ...t })
	}), r) : null;
}
function hd({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a, material: c, tint: l, appearance: u, adaptive: d, width: m = 300, maxHeight: g = 1e400, autoFocus: _ = !0, keepMounted: y = !1, ref: x, style: S, children: C, onPointerDownCapture: w, onFocusCapture: E, onKeyDown: O, inset: k, ...A }) {
	let j = k?.along ?? 0, M = k?.margin ?? 8, N = mo("GlassPopoverPopup"), P = o(V)?.scene ?? null, L = a ?? (dt(P) ? 24 : 34), { open: R, trigger: z, dismissible: B, setOpen: U } = N, [W, G] = p(R), [te, q] = p(null), ne = f(null), J = f(null), Y = f(null), X = i && !!P && !P.error, ie = f(null), ae = f(null), Z = f(null), oe = f(null), se = de(oe, N.setFaceHost), { merged: ce, surface: le } = da({
		pointAt: r && !i ? te : null,
		radius: L,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: de(ne, x),
		held: Z,
		floating: k ? !0 : "popover"
	}), [ue] = p(() => /* @__PURE__ */ new Set()), [fe] = p(() => ({
		x: v(),
		y: v()
	})), pe = f(/* @__PURE__ */ new WeakSet()), me = f(!1);
	return R && !W && G(!0), an(R && !k), K(() => {
		if (!W) return;
		let a = z.current, o = ne.current, s = Y.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		q(a), X && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = fe, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", _ = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), P?.controllers && (r || i || p.has(e)) && (P.glide(e, { translate: m(r, i) }, r || i ? dn(`${l.target}:${u.target}`, () => un([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, v = () => {
			let e = l.value - d, t = u.value - f, n = P?.controllers && l.active ? l.value - l.target : 0, r = P?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, _(o, l.value, u.value, n, r);
				for (let i of ue) {
					let a = p.get(i);
					_(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, y = cs(o), x = !0, S, C = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && S && f.left === S.left && f.top === S.top && f.width === S.width && f.height === S.height) return;
			if (S = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = ls(y), m = us(p, f), _ = p.height - m.y - m.height, b = m.y - 13 - 8 >= Math.min(g, c.offsetHeight), C = e === "auto" ? dt(P) ? m.y > _ ? "top" : "bottom" : b ? "top" : "bottom" : e, w = getComputedStyle(o).direction === "rtl" && (C === "top" || C === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, T = n ?? (i ? 0 : r ? dt(P) ? 14 : 13 : 6), E = Math.min(g, c.offsetHeight), O = {
				width: o.offsetWidth,
				height: E
			}, k = i ? "over" : "beside", A = su(m, O, C, w, T, j, k, p, M);
			if (!i && (A.side === "left" || A.side === "right") && (A.side === "left" ? m.x : p.width - m.x - m.width) - T - 8 < O.width && (A = su(m, O, "bottom", w, T, 0, k, p)), !i && (A.side === "top" || A.side === "bottom")) {
				let e = (A.side === "top" ? m.y : _) - T - 8;
				e < E && (A = su(m, {
					...O,
					height: Math.max(0, e)
				}, A.side, w, T, 0, k, p));
			}
			let N = Math.round(A.left), F = Math.round(A.top), I = m.x + m.width / 2 - N, L = m.y + m.height / 2 - F;
			ie.current = {
				panel: {
					x: 0,
					y: 0,
					width: O.width,
					height: A.maxHeight
				},
				button: {
					x: m.x - N,
					y: m.y - F,
					width: m.width,
					height: m.height
				},
				side: A.side
			}, o.style.transformOrigin = i && !X ? "0px 0px" : `${I}px ${L}px`;
			let R = x && o.style.left !== "" && !re();
			for (let [e, t] of [[l, N], [u, F]]) R ? e.target !== t && D(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !x && e.active ? (e.value += t - e.target, e.target = t) : h(e, t);
			x = !1, v(), o.dataset.side !== A.side && (o.dataset.side = A.side), s.style.maxHeight = A.maxHeight + "px";
		};
		C();
		let w = performance.now(), E = l.active || u.active ? na(P, o) : void 0, O = l.active || u.active ? ft(P, (e) => {
			let t = Math.max(0, e - w) / 1e3;
			return w = Math.max(w, e), b(l, t), b(u, t), v(), l.active || u.active ? !0 : (E?.(), !1);
		}, !0) : void 0, k = P?.animate(() => (P.layoutChanged && C(!0), !1), { movesLayout: !1 }), A = () => C(), N = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		N?.observe(a), N?.observe(o), N?.observe(c);
		let F = (e) => {
			T(e) || e.target instanceof Node && o.contains(e.target) || C();
		};
		return window.addEventListener("scroll", F, !0), window.addEventListener("resize", A), () => {
			O?.(), E?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", P?.glide(e, { translate: "" });
			N?.disconnect(), window.removeEventListener("scroll", F, !0), window.removeEventListener("resize", A), X && (pi(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		P,
		W,
		z,
		t,
		e,
		n,
		r,
		i,
		X,
		g,
		m,
		j,
		M,
		fe,
		ue
	]), K(() => {
		let e = ne.current, t = J.current, n = Y.current, r = z.current;
		if (!W || !e || !t || !n || !r) return;
		if (!X) {
			ae.current && (le?.setShapes([], "morph"), ae.current = null, $(P, t, null), $(P, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = R && me.current && !ae.current;
		return $(P, e, null), $(P, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", ia({
			state: ae.current ??= ni(),
			opening: R,
			geometry: ie,
			trigger: r,
			mask: t,
			inner: n,
			proxy: oe,
			scene: P,
			surface: le,
			radius: L,
			replace: !0,
			immediate: i,
			onClosed() {
				ae.current = null, G(!1);
			}
		});
	}, [
		R,
		W,
		z,
		X,
		P,
		le,
		L
	]), cd({
		enabled: W && !X,
		open: R,
		panel: ne,
		mask: J,
		inner: Y,
		trigger: z,
		geometry: ie,
		surface: le,
		held: Z,
		radius: L,
		arrow: r,
		replace: i,
		onClosed: () => G(!1)
	}), K(() => {
		let e = ne.current;
		R && !me.current && _ && e && (co(e)[0] ?? e).focus({ preventScroll: !0 }), !R && me.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && z.current?.focus({ preventScroll: !0 }), me.current = R;
	}, [
		R,
		_,
		z
	]), s(() => {
		if (!R || !B) return;
		let e = (e) => {
			!(e.target instanceof Node) || pe.current.has(e) || z.current?.contains(e.target) || ne.current?.contains(e.target) || U(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), U(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		R,
		B,
		U,
		z
	]), !W && !y ? null : /* @__PURE__ */ F("div", {
		...A,
		ref: ce,
		role: N.role,
		id: N.popupId,
		"aria-labelledby": A["aria-labelledby"] ?? (!A["aria-label"] && N.hasTitle ? N.titleId : void 0),
		tabIndex: -1,
		inert: !R,
		hidden: !W || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: L,
			...S
		},
		onKeyDown: (e) => {
			O?.(e), R && B && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), U(!1));
		},
		onPointerDownCapture: (e) => {
			pe.current.add(e.nativeEvent), w?.(e);
		},
		onFocusCapture: (e) => {
			pe.current.add(e.nativeEvent), E?.(e);
		},
		children: /* @__PURE__ */ I(ee, {
			value: le,
			children: [X && /* @__PURE__ */ F("div", {
				ref: se,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ F(H, {
				value: ue,
				children: /* @__PURE__ */ F("div", {
					"data-lg-popover-clip": "",
					ref: J,
					children: /* @__PURE__ */ F("div", {
						"data-lg-popover-scroll": "",
						ref: Y,
						children: /* @__PURE__ */ F("div", {
							"data-lg-popover-content": "",
							children: /* @__PURE__ */ F(rn, {
								value: !0,
								children: C
							})
						})
					})
				})
			})]
		})
	});
}
// src/react/action-sheet.tsx
var gd = ho, _d = go, ef = ts, tf = ns;
function nf({ radius: e, width: t, children: n, ...r }) {
	let i = mo("GlassActionSheetPopup"), a = dt(X()), [o, s] = p(!0);
	if (K(() => {
		i.open && s(!!i.trigger.current);
	}, [i.open, i.trigger]), !a && o) {
		let { solid: i, lowerRadius: a, backdrop: o, contained: s, ...c } = r;
		return /* @__PURE__ */ F(pd, {
			...c,
			"data-lg-action-sheet": "",
			radius: e,
			width: t ?? 240,
			children: n
		});
	}
	return /* @__PURE__ */ F(_o, {
		...r,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e ?? 30,
		width: t ?? 380,
		children: n
	});
}
function rf({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ F(is, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/edit-menu.tsx
var af = 15, of = 16, sf = n(null);
function cf({ open: e, ...t }) {
	let n = o(V)?.root ?? (typeof document > "u" ? null : document.body);
	return !e || !n ? null : L(/* @__PURE__ */ F(U, {
		value: null,
		children: /* @__PURE__ */ F(lf, { ...t })
	}), n);
}
function lf({ onOpenChange: e, at: t, ref: n, style: r, children: i, ...a }) {
	let [o, c] = p(null), l = de(c, n), u = f(e);
	K(() => {
		u.current = e;
	});
	let { x: d, y: m, width: h = 0, height: g = 0 } = t;
	return K(() => {
		if (!o) return;
		let e = ls(cs(o)), t = us(e, {
			left: d,
			top: m,
			width: h,
			height: g
		}), n = t.x + t.width / 2 - o.offsetWidth / 2, r = t.y - af - o.offsetHeight;
		o.style.left = `${Math.max(of, Math.min(n, e.width - of - o.offsetWidth))}px`, o.style.top = `${r >= of ? r : t.y + t.height + af}px`;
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
	}, [o]), /* @__PURE__ */ F(nr, {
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
		children: /* @__PURE__ */ F(sf, {
			value: () => e?.(!1),
			children: i
		})
	});
}
function uf({ onSelect: e, onClick: t, onPointerDown: n, ...r }) {
	let i = o(sf);
	return /* @__PURE__ */ F(gn, {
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
var df = 32, ff = 6, pf = 60, mf = 120, hf = (e, t) => (e % t + t) % t;
function gf({ label: e, count: t, value: n, onValueChange: r, text: i, round: a, radius: o, style: s }) {
	let c = a ? pf : 1, l = (a ? Math.floor(c / 2) * t : 0) + n, [u, d] = p(l), m = f(null), h = f(void 0), g = f(!1), _ = o * 2, v = () => {
		let e = m.current;
		if (e) for (let t of e.querySelectorAll("[data-lg-wheel-row]")) {
			let n = Number(t.dataset.index) * df - e.scrollTop, r = n / o, i = Math.abs(r) < 1.5;
			if (t.style.visibility = i ? "" : "hidden", !i) continue;
			let a = Math.max(0, 1 - Math.abs(n) / df), s = .92 + .08 * a;
			t.style.transform = `translateY(${o * Math.sin(r) - n}px) scale(${s},${s * Math.cos(r)})`, t.style.opacity = String(a > .5 ? 1 : .42 * Math.cos(r));
		}
	};
	K(() => {
		let e = m.current;
		e && ((hf(Math.round(e.scrollTop / df), t) !== n || e.scrollTop === 0) && (e.scrollTop = l * df), d(Math.round(e.scrollTop / df)));
	}, [
		n,
		t,
		l
	]), K(v), K(() => () => window.clearTimeout(h.current), []);
	let y = t * c - 1, b = (e) => m.current?.scrollTo({
		top: e * df,
		behavior: re() ? "auto" : "smooth"
	}), x = () => {
		window.clearTimeout(h.current), h.current = window.setTimeout(() => {
			let e = m.current;
			if (!e || g.current) return;
			let i = Math.min(y, Math.max(0, Math.round(e.scrollTop / df)));
			if (Math.abs(e.scrollTop - i * df) > .75) return b(i);
			let o = hf(i, t);
			a && (e.scrollTop = (Math.floor(c / 2) * t + o) * df), o !== n && r(o);
		}, mf);
	}, S = () => {
		let e = m.current;
		e && (d(Math.round(e.scrollTop / df)), v(), x());
	}, C = (e) => {
		g.current = e, e || x();
	}, w = (e) => {
		let i = a ? hf(n + e, t) : Math.min(t - 1, Math.max(0, n + e));
		i !== n && r(i);
	}, T = Math.max(0, u - ff), E = Array.from({ length: Math.max(0, Math.min(y, u + ff) - T + 1) }, (e, t) => T + t);
	return /* @__PURE__ */ F("div", {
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
		children: /* @__PURE__ */ F("div", {
			"aria-hidden": "true",
			style: {
				position: "relative",
				height: (y + 1) * df + _ - df
			},
			children: E.map((e) => /* @__PURE__ */ F("div", {
				"data-lg-wheel-row": "",
				"data-index": e,
				style: {
					top: e * df + (_ - df) / 2,
					height: df,
					lineHeight: `${df}px`
				},
				onClick: () => b(e),
				children: i(hf(e, t))
			}, e))
		})
	});
}
// src/react/date-picker.tsx
var _f = (e, t) => new Date(e, t + 1, 0).getDate(), ep = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), tp = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function np(e) {
	try {
		let t = new Intl.Locale(e ?? new Intl.DateTimeFormat().resolvedOptions().locale);
		return ((t.getWeekInfo?.() ?? t.weekInfo)?.firstDay ?? 7) % 7;
	} catch {
		return 0;
	}
}
function rp(e, t, n) {
	let r = (new Date(e, t, 1).getDay() - n + 7) % 7, i = [...Array.from({ length: r }, () => null), ...Array.from({ length: _f(e, t) }, (e, t) => t + 1)];
	for (; i.length % 7;) i.push(null);
	return Array.from({ length: i.length / 7 }, (e, t) => i.slice(t * 7, t * 7 + 7));
}
function ip(e) {
	let [t, n] = p(!1);
	return /* @__PURE__ */ F(ho, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ F(ap, { ...e })
	});
}
function ap({ value: e, defaultValue: t, onValueChange: n, mode: r = "date", min: i, max: a, locale: o, disabled: s, name: c, material: l, appearance: u, ref: f, ...m }) {
	let h = mo("GlassDatePicker"), g = z(), [_] = p(() => t ?? /* @__PURE__ */ new Date()), [v, y] = pe(e, _, (e) => {
		n?.(e), g?.("selection");
	}), [b, x] = p(r === "time" ? "time" : "date"), S = de(h.trigger, f), C = d(() => ({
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
	return /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
		role: "group",
		...m,
		ref: S,
		"data-lg-date-picker": "",
		children: [T.map((e) => /* @__PURE__ */ F("button", {
			type: "button",
			disabled: s,
			"aria-haspopup": "dialog",
			"aria-expanded": h.open && b === e,
			onClick: () => {
				h.setOpen(!(h.open && b === e)), x(e);
			},
			children: /* @__PURE__ */ F("span", {
				suppressHydrationWarning: !0,
				children: C[e].format(v)
			})
		}, e)), c && /* @__PURE__ */ F("input", {
			type: "hidden",
			name: c,
			value: v.toISOString(),
			suppressHydrationWarning: !0
		})]
	}), /* @__PURE__ */ F(md, {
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
		children: b === "date" ? /* @__PURE__ */ F(sp, {
			date: v,
			pick: w,
			min: i,
			max: a,
			locale: o
		}) : /* @__PURE__ */ F(cp, {
			date: v,
			pick: w,
			locale: o,
			format: C.time
		})
	})] });
}
var op = ({ d: e, size: t }) => /* @__PURE__ */ F("svg", {
	viewBox: "0 0 24 24",
	width: t,
	height: t,
	fill: "none",
	stroke: "currentColor",
	"aria-hidden": "true",
	children: /* @__PURE__ */ F("path", {
		d: e,
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
});
function sp({ date: e, pick: t, min: n, max: r, locale: i }) {
	let [a, o] = p({
		year: e.getFullYear(),
		month: e.getMonth()
	}), [s, c] = p(!1), l = f(null), u = f(!1), { year: m, month: h } = a, g = d(() => {
		let e = (e) => new Intl.DateTimeFormat(i, e), t = np(i), n = e({ weekday: "short" }), r = e({ weekday: "long" }), a = e({ month: "long" });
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
	}, [i]), _ = (t, n = h, r = m) => new Date(r, n, t, e.getHours(), e.getMinutes(), e.getSeconds()), v = (e) => (!n || tp(e) >= tp(n)) && (!r || tp(e) <= tp(r)), y = (e) => {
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
	}, x = /* @__PURE__ */ new Date(), S = rp(m, h, g.first), C = e.getFullYear() === m && e.getMonth() === h;
	return /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
		"data-lg-calendar-head": "",
		children: [/* @__PURE__ */ I("button", {
			type: "button",
			"data-lg-calendar-title": "",
			"aria-expanded": s,
			onClick: () => c(!s),
			children: [/* @__PURE__ */ F("span", {
				"aria-live": "polite",
				children: g.title.format(new Date(m, h, 1))
			}), /* @__PURE__ */ F(op, {
				size: 16,
				d: s ? "m4 8.5 8 8 8-8" : "m8.5 4 8 8-8 8"
			})]
		}), !s && /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ F("button", {
			type: "button",
			"aria-label": "Previous month",
			onClick: () => y(-1),
			children: /* @__PURE__ */ F(op, {
				size: 24,
				d: "M15.8 4 8 12l7.8 8"
			})
		}), /* @__PURE__ */ F("button", {
			type: "button",
			"aria-label": "Next month",
			onClick: () => y(1),
			children: /* @__PURE__ */ F(op, {
				size: 24,
				d: "M8.2 4 16 12l-7.8 8"
			})
		})] })]
	}), s ? /* @__PURE__ */ I("div", {
		"data-lg-wheels": "",
		children: [/* @__PURE__ */ F(gf, {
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
				}), t(_(Math.min(e.getDate(), _f(m, n)), n));
			}
		}), /* @__PURE__ */ F(gf, {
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
				}), t(_(Math.min(e.getDate(), _f(n + 1, h)), h, n + 1));
			}
		})]
	}) : /* @__PURE__ */ I("div", {
		ref: l,
		"data-lg-calendar": "",
		"data-weeks": S.length,
		onKeyDown: b,
		children: [g.weekdays.map(({ short: e, long: t }) => /* @__PURE__ */ F("abbr", {
			title: t,
			children: e
		}, t)), S.flat().map((n, r) => {
			if (n === null) return /* @__PURE__ */ F("span", {}, `empty${r}`);
			let i = _(n), a = ep(i, e);
			return /* @__PURE__ */ F("button", {
				type: "button",
				"data-day": n,
				"aria-label": g.full.format(i),
				"aria-pressed": a,
				"aria-current": ep(i, x) ? "date" : void 0,
				disabled: !v(i),
				tabIndex: a || !C && n === 1 ? 0 : -1,
				onClick: () => t(i),
				children: n
			}, n);
		})]
	})] });
}
function cp({ date: e, pick: t, locale: n, format: r }) {
	let i = r.resolvedOptions().hour12 === !0, a = e.getHours(), o = e.getMinutes(), s = (t, n) => new Date(e.getFullYear(), e.getMonth(), e.getDate(), t, n, e.getSeconds()), c = d(() => [9, 15].map((e) => new Intl.DateTimeFormat(n, {
		hour: "numeric",
		hour12: !0
	}).formatToParts(new Date(2024, 0, 1, e)).find((e) => e.type === "dayPeriod")?.value ?? (e < 12 ? "AM" : "PM")), [n]), l = i ? 60 : 73;
	return /* @__PURE__ */ I("div", {
		"data-lg-wheels": "",
		children: [
			/* @__PURE__ */ F(gf, {
				label: "Hours",
				round: !0,
				radius: 72,
				style: { width: l },
				count: i ? 12 : 24,
				value: i ? a % 12 : a,
				text: (e) => String(i ? e || 12 : e).padStart(i ? 1 : 2, "0"),
				onValueChange: (e) => t(s(i ? e + (a >= 12 ? 12 : 0) : e, o))
			}),
			/* @__PURE__ */ F(gf, {
				label: "Minutes",
				round: !0,
				radius: 72,
				style: { width: l },
				count: 60,
				value: o,
				text: (e) => String(e).padStart(2, "0"),
				onValueChange: (e) => t(s(a, e))
			}),
			i && /* @__PURE__ */ F(gf, {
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
function lp(e, t) {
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
function up(e, t, n) {
	let r = lp(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function dp({ path: e }) {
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
var fp = "M6 6l12 12M6 18 18 6";
function pp({ open: e, ring: t, end: n }) {
	let r = X(), i = ae(), a = f(null), o = f(v(Number(e))), s = f([]);
	K(() => {
		s.current = [];
	}, [i, t]);
	let c = he(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? h(u, l) : u.target !== l && D(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = b(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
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
			v = e.length > 1, up(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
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
function mp({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = pe(n, r, i), b = f(null), x = de(b, o), S = f(null), [C, w] = pe(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ F(dp, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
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
			!s && (l || g) && /* @__PURE__ */ F(pp, {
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
				children: p && T ? /* @__PURE__ */ F(dp, { path: fp }) : D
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
				children: /* @__PURE__ */ F(dp, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ F(gn, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ F(dp, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : fp })
			})
		]
	});
}
function hp(e) {
	return /* @__PURE__ */ F(mp, {
		label: "Search",
		...e
	});
}
function gp(e) {
	return /* @__PURE__ */ F(mp, {
		label: "Message",
		...e
	});
}
function _p({ children: e, action: t, onDismiss: n, ...r }) {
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
				children: /* @__PURE__ */ F(dp, { path: fp })
			})
		]
	});
}
// src/react/highlight.tsx
function em({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ie(), a = ae(), o = d(() => i?.createHighlightMachine({ reducedMotion: re }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
var tm = n(null), nm = "[data-lg-segment]";
function rm(e, t, n) {
	if (e.defaultPrevented || !t) return;
	let r = [...t.querySelectorAll(nm)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === t), i = r.findIndex((e) => e === document.activeElement);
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
var im = .065, am = .085;
function om({ value: e, onValueChange: t, kind: n = "tabs", disabled: r = !1, appearance: i, name: o, ref: s, children: c, onPointerDown: l, onPointerMove: u, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, ...v }) {
	let y = X(), b = ie(), x = z(), [S, C] = p(null), w = de(C, s), T = f(null), [E, D] = p({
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
	}), A = f(null), j = f(null), M = f(null), N = ne(), L = f(null), R = f(1), B = f(null), V = f(e);
	K(() => {
		V.current = e;
	}, [e]);
	let H = a((e) => {
		e !== V.current && (t?.(e), x?.("selection"));
	}, [t, x]), ee = he(k, "lens", (e, t) => {
		let n = A.current;
		if (!n || !b) return {
			shapes: [],
			moving: !1
		};
		let r = n.advance(t, e), i = r.moving && L.current ? L.current : r.lens;
		L.current = r.lens;
		let a = +!r.raised;
		re() ? R.current = a : R.current += (a - R.current) * (1 - Math.exp(-t / (a ? am : im))), Math.abs(a - R.current) < .004 && (R.current = a);
		let o = n.touching ? S?.querySelectorAll("[data-lg-segment]")[r.highlighted] ?? null : null;
		B.current !== o && (B.current?.removeAttribute("data-lg-held"), o?.setAttribute("data-lg-held", ""), B.current = o);
		let s = T.current;
		return s && (s.style.width = `${i.width}px`, s.style.height = `${i.height}px`, s.style.setProperty("--_lg-r", `${i.height / 2}px`), s.style.translate = `${i.x}px ${i.y}px`, s.style.opacity = V.current === null ? "0" : String(R.current)), ot(y, S, [], !r.moving && R.current === 1 && i.width > 0), {
			shapes: b.liftedShapes(r),
			moving: r.moving || R.current !== a
		};
	}, "still"), U = a(() => {
		if (!S || !b) return null;
		let e = [...S.querySelectorAll(nm)].filter((e) => e.closest("[data-lg-segmented]") === S), t = {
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
		let r = Math.max(0, n.indexOf(V.current ?? ""));
		A.current ? A.current.layout(t) : A.current = b.createLensMachine(t, r, {
			reducedMotion: re,
			profile: "segmented"
		});
		let i = b.lensRoom(t, "segmented");
		return D((e) => e.lensHeight === i.lensHeight && e.overhang === i.overhang ? e : i), ee(), A.current;
	}, [
		S,
		b,
		ee
	]);
	K(() => {
		if (!S || (U(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => U()), t = () => {
			e.disconnect(), e.observe(S);
			for (let t of S.querySelectorAll(nm)) e.observe(t);
		};
		t();
		let n = new MutationObserver(() => {
			t(), U();
		});
		return n.observe(S, {
			childList: !0,
			subtree: !0,
			attributeFilter: ["disabled", "data-value"]
		}), () => {
			e.disconnect(), n.disconnect();
		};
	}, [S, U]), K(() => {
		let t = A.current, n = j.current?.values.indexOf(e ?? "") ?? -1;
		t && n >= 0 && n !== t.selected && t.select(n), ee();
	}, [e, ee]);
	let W = (e) => {
		let t = r ? null : U(), n = j.current?.layout;
		if (!t || !n) return !1;
		let i = sm(n, e.x);
		return i < 0 || n.disabled?.[i] ? !1 : (t.press(i, e), ee(), !0);
	}, G = (e) => {
		A.current?.move(e), ee();
	}, q = (e) => {
		let t = A.current;
		if (!t?.touching) return;
		let n = j.current?.values[t.release(e)];
		e && (n !== void 0 && H(n), N.mark()), ee();
	};
	K(() => {
		r && A.current?.touching && (M.current = null, A.current.release(!1), ee());
	}, [r, ee]);
	let J = lt(y, S, {
		down: W,
		move: G,
		up(e, t) {
			e && t && G(t), q(e);
		}
	}, !r), Y = d(() => ({
		value: e,
		kind: n,
		disabled: r,
		select: H,
		consumeClick: N.consume
	}), [
		e,
		n,
		r,
		H,
		N
	]);
	K(() => {
		let e = [...S?.querySelectorAll("[data-lg-segment]") ?? []];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let ae = (e) => (t) => {
		t.pointerId === M.current && (e && S && G(ct(t, S)), M.current = null, q(e || t.isTrusted && !!A.current?.dragging));
	};
	return /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ I("div", {
		...v,
		ref: w,
		role: n === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": r || void 0,
		"data-lg-segmented": "",
		"data-lg-solid": "",
		onKeyDown: Q((e) => rm(e, S, H), _),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !S || M.current !== null && M.current !== e.pointerId || J && e.pointerType === "touch" || W(ct(e, S)) && (M.current = e.pointerId, te(S, e.pointerId));
		}, l),
		onPointerMove: Q((e) => {
			S && e.pointerId === M.current && G(ct(e, S));
		}, u),
		onPointerUp: Q(ae(!0), m),
		onPointerCancel: Q(ae(!1), h),
		onLostPointerCapture: Q(ae(!1), g),
		children: [
			/* @__PURE__ */ F("span", {
				ref: T,
				"aria-hidden": "true",
				"data-lg-segment-face": ""
			}),
			/* @__PURE__ */ F(tm, {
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
function sm(e, t) {
	let n = -1, r = 1e400;
	return e.segments.forEach((e, i) => {
		let a = Math.abs(e.x + e.width / 2 - t);
		a < r && ([n, r] = [i, a]);
	}), n;
}
// src/react/segmented.tsx
var cm = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function lm({ value: e, defaultValue: t = null, onValueChange: n, ...r }) {
	let i = X(), [a, o] = pe(e, t, (e) => {
		e !== null && n?.(e);
	}), s = i !== null && !dt(i) && !r.floating && [
		r.material,
		r.tint,
		r.radius,
		r.segmentRadius
	].every((e) => e == null) ? om : um;
	return /* @__PURE__ */ F(s, {
		...r,
		value: a,
		onValueChange: o
	});
}
function um({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: w, onPointerCancel: T, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let j = X(), M = "data-lg-tabbar" in A, N = ie(), L = z(), [R, B] = pe(e, t, (e) => {
		e !== null && (n?.(e), L?.("selection"));
	}), [V, H] = p(0), [U, W] = p(0), G = g && (s ?? j?.material) === "regular", { ref: q, surface: J, element: Y } = oe({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: V,
		overhang: U,
		body: !0,
		floating: g && !G,
		appearance: _,
		steady: !!k
	}), ae = de(q, y), Z = f(void 0), se = f(g), ce = f(null), le = f(null), ue = f([]), fe = f(null), me = f(null), ge = f(null), _e = ne(), et = f(R);
	K(() => {
		et.current = R;
	}, [R]);
	let tt = he(J, "lens", (e, t) => {
		let n = ce.current, r = le.current?.layout;
		if (!n || !r || !N) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = N.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: M,
			selectionColor: Z.current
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
		let e = [...Y.querySelectorAll(nm)].filter((e) => e.closest("[data-lg-segmented]") === Y), t = {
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
		Z.current = N.resolveColor("var(--_lg-selection, #0091ff)", Y) ?? void 0;
		let n = M ? Math.max(4, (Number.parseFloat(getComputedStyle(Y).paddingInlineStart) || 8) - 4) : 0, r = M ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = M && ue.current.length === 1 != (r.segments.length === 1);
		ue.current = r.segments, !ce.current || se.current !== g ? (se.current = g, ce.current = N.createLensMachine(r, t, {
			reducedMotion: re,
			profile: g ? "tabBar" : "segmented"
		})) : (ce.current.layout(r), i ? ce.current.select(t, !1) : et.current !== null && t !== ce.current.selected && ce.current.select(t, !k?.current));
		let a = N.lensRoom(r, g ? "tabBar" : "segmented");
		return H(a.lensHeight), W(a.overhang), tt(), ce.current;
	}, [
		Y,
		nt,
		tt,
		N,
		g,
		k,
		M
	]);
	K(() => {
		if (!Y) return;
		rt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => rt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(Y);
				for (let t of Y.querySelectorAll(nm)) e.observe(t);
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
			String(e) !== String(Z.current) && (Z.current = e, tt());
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
	]), K(() => {
		let e = ce.current, t = le.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(R ?? "");
		n >= 0 && n !== e.selected && (e.select(n), tt());
	}, [R, tt]);
	let it = (e) => {
		let t = le.current?.values[e];
		t !== void 0 && B(t);
	}, at = (e) => {
		let t = le.current?.layout;
		return t ? t.segments.findIndex((n) => cm({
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
		let t = rt(), n = t && M ? E(ue.current, e.x) : ot(e);
		return n === null || n < 0 || le.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), tt(), !0) : (fe.current = n, !0);
	}, ut = (e) => {
		ge.current !== e && (ge.current = e, ce.current?.hover(e), tt());
	}, dt = (e) => {
		fe.current === null ? (ce.current?.move(e), tt()) : fe.current = ot(e) ?? -1;
	}, ft = (e) => {
		let t = ce.current, n = fe.current ?? t?.release(e);
		fe.current = null, n !== void 0 && (e && (it(n), _e.mark()), tt());
	};
	K(() => {
		let e = ce.current;
		i && (fe.current = null, me.current = null, e?.touching && (e.release(!1), tt()));
	}, [i, tt]);
	let pt = lt(j, Y, {
		down: $,
		move: dt,
		up(e, t) {
			e && t && dt(t), ft(e);
		}
	}, !i), mt = a((e) => B(e), [B]), ht = d(() => ({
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
	return K(() => {
		if (!Y) return;
		let e = [...Y.querySelectorAll(nm)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	}), /* @__PURE__ */ I(P, { children: [/* @__PURE__ */ F("div", {
		...A,
		ref: ae,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q((e) => rm(e, Y, B), O),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !Y || me.current !== null && me.current !== e.pointerId || pt && e.pointerType === "touch" || (ut(null), $(ct(e, Y)) && (me.current = e.pointerId, te(Y, e.pointerId)));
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
			e.pointerId === me.current && (me.current = null, e.isTrusted || _e.mark(), ft(e.isTrusted && !!ce.current?.dragging));
		}, T),
		onLostPointerCapture: Q((e) => {
			e.pointerId === me.current && (me.current = null, ft(e.isTrusted && !!ce.current?.dragging));
		}, D),
		children: /* @__PURE__ */ F(ee, {
			value: J,
			children: /* @__PURE__ */ F(tm, {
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
function dm({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(tm);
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
function fm(e, t) {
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
function pm(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function mm(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: pm(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function hm({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = X(), T = ie(), E = z(), [D, O] = pe(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = de(A, u), { fixed: M, knob: N, setKnob: L, size: R, setSize: B } = fm(w, {
		width: 37,
		height: 24
	}), V = f(!1), { ref: H, surface: ee, element: U } = oe({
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
	}), W = M ? N : U, G = f(null), q = f(null), J = d(() => T?.createSwitchMachine(D, { reducedMotion: re }) ?? null, [T]), Y = f(null), ae = ne(), Z = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), se = he(ee, "thumb", (e, t, n) => {
		if (!J || !T || M && !W) return {
			shapes: [],
			moving: !1
		};
		let r = J.advance(t, e);
		!M && W && r.offset !== Z.current.offset && (Z.current.offset = r.offset, W.style.translate = `${r.offset}px 0`), G.current && Z.current.well !== r.well && (Z.current.well = r.well, G.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = M && r.moving ? dn(J.revision, () => ln(J, (t, n) => J.advance(t, e + n * 1e3))) : void 0;
		if (q.current && (a || i !== Z.current.face) && (Z.current.face = i, w ? w.glide(q.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : q.current.style.opacity = String(i)), q.current && !M && r.clarity !== Z.current.clarity && (Z.current.clarity = r.clarity, r.clarity === void 0 ? q.current.style.removeProperty("--_lg-band") : q.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== Z.current.on && (Z.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), ot(w, k, M ? [W, q.current] : [q.current], !r.moving && i === 1), M && w && W) {
			let e = V.current ? n.size.width - R.width : 0, t = T.thumbShapes(R, r);
			return {
				shapes: mm(w, W, R, t, e, r.offset, a?.plan((e) => ({ transform: pm(R, T.thumbShapes(R, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== R.width || n.size.height !== R.height) && B(n.size);
		let o = T.thumbShapes(n.size, r);
		return it(q.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !M }), ce = () => {
		if (!k || !W) return null;
		let e = getComputedStyle(k), t = getComputedStyle(W), n = Number.parseFloat(e.width) || k.clientWidth, r = Number.parseFloat(t.insetInlineStart) || 0, i = Number.parseFloat(t.width) || W.offsetWidth;
		return {
			width: n,
			thumbSize: {
				width: i,
				height: Number.parseFloat(t.height) || W.offsetHeight || 24
			},
			travel: Math.max(0, n - i - r * 2),
			rtl: e.direction === "rtl"
		};
	}, le = () => {
		let e = ce();
		e && W && (V.current = e.rtl, J?.layout(e), M && e.thumbSize.width > 0 && B((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	K(() => {
		if (!k || !W || (le(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			le(), se();
		});
		return e.observe(k), e.observe(W), () => e.disconnect();
	}, [
		k,
		W,
		se,
		J
	]), K(() => {
		if (!W) return;
		if (J) {
			M && (W.style.translate = "");
			return;
		}
		let e = ce(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		W.style.translate = t ? `${t}px 0` : "";
	}, [
		J,
		W,
		k,
		D,
		M
	]), K(() => {
		J && (J.setChecked(D), se());
	}, [
		D,
		J,
		se
	]);
	let ue = (e, t) => l || !J || J.pressed ? !1 : (le(), J.press(e, performance.now(), t), se(), !0), fe = (e) => {
		J?.drag(e), se();
	}, me = (t, n = !0) => {
		if (!J?.pressed) return;
		let r = J.release(t, performance.now(), n);
		r !== null && (ae.mark(), O(r), e !== void 0 && J.setChecked(e)), se();
	};
	K(() => {
		l && J?.pressed && (Y.current = null, J.release(!1, performance.now()), se());
	}, [
		l,
		J,
		se
	]);
	let ge = lt(w, k, {
		down: (e) => ue(e.x, !0),
		move: (e) => fe(e.x),
		up(e, t) {
			e && t && fe(t.x), me(e);
		}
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
			ae.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && Y.current === null && k && (ge && e.pointerType === "touch" || ue(ct(e, k).x, e.pointerType === "touch") && (Y.current = e.pointerId, te(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === Y.current && k && fe(ct(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === Y.current) {
				if (Y.current = null, k) {
					let { x: t, y: n } = ct(e, k);
					fe(t), me(!0, t >= 0 && t <= k.offsetWidth && n >= -8 && n <= k.offsetHeight + 8);
				} else me(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === Y.current && (Y.current = null, e.isTrusted || ae.mark(), me(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === Y.current && (Y.current = null, me(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !J || (le(), J.press(0, performance.now()), se());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && J?.pressed && Y.current === null && (J.release(!1, performance.now()), se());
		}, x),
		onBlur: Q(() => {
			J?.pressed && Y.current === null && (J.release(!1, performance.now()), se());
		}, S),
		children: [
			/* @__PURE__ */ F("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ F("span", {
				ref: G,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			M && /* @__PURE__ */ F("span", {
				ref: H,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ F("span", {
				ref: M ? L : H,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": M ? "" : void 0,
				children: /* @__PURE__ */ F("span", {
					ref: q,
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
function gm({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: E, onPointerCancel: D, onLostPointerCapture: O, ...k }) {
	let N = X(), P = ie(), L = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), R = z(), [B, V] = pe(e, M(t ?? i, L), (e) => {
		n?.(e), e === i || e === a ? R?.("boundary") : o > 0 && R?.("detent");
	}), H = M(B, L), ee = j(H, L), [U, W] = p(null), G = de(W, y), q = f(null), ne = f(null), { fixed: J, knob: Y, setKnob: ae, size: Z, setSize: se } = fm(N, {
		width: 37,
		height: 24
	}), ce = f(1), le = f(null), ue = f(null), { ref: fe, surface: me, element: ge } = oe({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(Z.height * 1.7),
		overhang: Math.ceil(Z.width * .62 + (J ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), _e = J ? Y : ge, et = d(() => P?.createSliderMachine({ reducedMotion: re }), [P]), tt = f(null), nt = f(null), rt = f(0), at = f(null), Q = !c && o > 0 && o <= (a - i) / 50, $ = f(H);
	K(() => {
		$.current = H;
	}, [$, H]);
	let ut = f({
		face: NaN,
		position: null,
		pull: 0
	}), ft = f(0), pt = he(me, "thumb", (e, t, n) => {
		if (!et || !P || J && !_e) return {
			shapes: [],
			moving: !1
		};
		let r = ft.current || (J ? Math.max(0, n.size.width - Z.width) : 0), i = (at.current ?? j($.current, L)) * r, a = dt(N) ? 0 : rt.current, o = et.advance(t, e, i, a, Z, r), s = r > 0 && (et.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / r)) : null;
		if (J && N && _e) {
			let t = s ?? ee, n = ce.current, c = Z.width / 2, l = r + Z.width, u = Math.abs(o.pull) * P.slider.stretch, d = (e) => {
				let t = Math.abs(e), r = 1 - t / P.slider.pullLimit * P.slider.trackSqueeze;
				return e ? `translate3d(${n * e * P.slider.drift}px,0,0) scale(${1 + t * P.slider.stretch / l},${r})` : "";
			}, f = (e, t) => n * (e * r + t * (P.slider.drift + P.slider.stretch / 2)), p = o.moving && !et.pressed && r > 0 ? dn(`${et.revision}:${i}:${rt.current}:${r}`, () => ln(et, (t, n) => et.advance(t, e + n * 1e3, i, a, Z, r))) : void 0;
			if (le.current && (p || o.pull !== ut.current.pull) && N.glide(le.current, { transform: d(o.pull) }, p?.plan((e) => ({ transform: d(e.pull) }))), ue.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + u, c, t);
				ue.current.style.transform = `scaleX(${e / (l + u)})`;
			}
			let m = 1 - o.progress;
			ne.current && (p || m !== ut.current.face) && N.glide(ne.current, { opacity: String(m) }, p?.plan((e) => ({ opacity: String(1 - e.progress) }))), ut.current = {
				position: s,
				face: m,
				pull: o.pull
			}, ot(N, U, [_e, ne.current], !o.moving && m === 1);
			let h = n === 1 ? 0 : r, g = f(t, o.pull), _ = P.thumbShapes(Z, o, !1, "slider");
			return {
				shapes: mm(N, _e, Z, _, h, g, p?.plan((e) => ({ transform: pm(Z, P.thumbShapes(Z, e, !1, "slider"), f(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: o.moving
			};
		}
		if (U && ut.current.position !== s && (ut.current.position = s, s === null ? U.style.removeProperty("--_lg-position") : U.style.setProperty("--_lg-position", String(s))), U && ut.current.pull !== o.pull) {
			ut.current.pull = o.pull, U.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / P.slider.pullLimit;
			U.style.setProperty("--_lg-thickness", String(1 - e * P.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		ne.current && c !== ut.current.face && (ut.current.face = c, ne.current.style.opacity = String(c)), (n.size.height !== Z.height || n.size.width !== Z.width) && se(n.size);
		let l = P.thumbShapes(n.size, o, !1, "slider");
		return it(ne.current, n.size, l, o.clarity), ot(N, U, [ne.current], !o.moving && c === 1), {
			shapes: l,
			moving: o.moving
		};
	}, "still", { movesLayout: !J });
	K(() => {
		let e = q.current;
		if (!e || (J && (ce.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), ft.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== ft.current && (ft.current = e.offsetWidth, pt());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		pt,
		J,
		k.dir
	]);
	let mt = (e) => {
		$.current = e, V(e);
	}, ht = (e, t = !1) => {
		if (l || !U || !q.current || !_e || nt.current) return !1;
		let n = st(q.current, U);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(U).direction === "rtl";
		ce.current = r ? -1 : 1;
		let i = st(ne.current ?? _e, U), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + Z.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + Z.width / 2) / c)), d = a ? ut.current.position ?? ee : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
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
		}), et?.press(performance.now(), r, !1, s, !a, t), at.current = Q ? d : null, a || mt(A(u, 1, L)), pt(), !0;
	}, gt = (e) => {
		let t = nt.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		rt.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), Q && (at.current = Math.max(0, Math.min(1, i)));
		let a = A(i, 1, L);
		a !== $.current && mt(a), pt();
	}, _t = (e) => {
		if (!nt.current) return;
		let t = nt.current, n = performance.now();
		if (e && et && t.speed !== null && n - t.time < 50) {
			let e = et.project(t.velocity, ft.current, Math.abs(t.width));
			e !== null && mt(A(e, 1, L));
		}
		tt.current = null, nt.current = null;
		let i = at.current !== null && rt.current === 0;
		rt.current = 0, at.current = null, et?.release(n, i), e && r?.($.current), pt();
	};
	K(() => {
		l && _t(!1);
	}, [l]);
	let en = lt(N, U, {
		down: (e) => ht(e.x),
		move: (e) => gt(e.x),
		up(e, t) {
			e && t && s <= 0 && gt(t.x), _t(e);
		}
	}, !l), tn = (e) => {
		if (l || e.defaultPrevented) return;
		let t = U ? getComputedStyle(U).direction === "rtl" : !1, n = o > 0 ? o : (a - i) / 100, s = Math.max(n, (a - i) / 10), c;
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
	return /* @__PURE__ */ I("div", {
		...k,
		ref: G,
		style: {
			...b,
			"--lg-slider-fraction": J ? void 0 : ee,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && tt.current === null && U && (en && e.pointerType === "touch" || ht(ct(e, U).x, e.pointerType !== "touch") && (tt.current = e.pointerId, te(U, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === tt.current && U && gt(ct(e, U).x);
		},
		onPointerUp: (e) => {
			E?.(e), e.pointerId === tt.current && (U && s <= 0 && gt(ct(e, U).x), _t(!0));
		},
		onPointerCancel: (e) => {
			D?.(e), e.pointerId === tt.current && _t(!1);
		},
		onLostPointerCapture: (e) => {
			O?.(e), e.pointerId === tt.current && _t(!1);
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
				ref: q,
				"data-lg-slider-rail": "",
				children: [J && /* @__PURE__ */ F("div", {
					ref: fe,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ F("div", {
					ref: J ? ae : fe,
					"data-lg-ignore": J ? "" : void 0,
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
					children: /* @__PURE__ */ F("span", {
						ref: ne,
						"data-lg-thumb-face": "",
						"data-lg-ignore": "",
						children: /* @__PURE__ */ F("span", {})
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ F("input", {
				type: "hidden",
				name: u,
				value: H,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var _m = "[data-lg-toolbar-item]", eh = [
	"pointerup",
	"pointercancel",
	"blur"
], th = (e, t) => t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height, nh = {
	shapes: [],
	moving: !1
}, rh = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function ih(e, t, n) {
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
function ah(e, t) {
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
function oh({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerDown: u, onPointerOver: d, onPointerLeave: m, onFocus: h, onBlur: g, ..._ }) {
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
	}), x = de(v, s), S = ie(), C = f(null), w = o === "vertical", T = f(null), E = he(y, "clusters", (e, t, n) => {
		let i = T.current, a = C.current;
		if (!i && !a) return nh;
		let { width: o, height: s } = n.size, c = i ? ih(n.element, i, w) : [{
			x: 0,
			y: 0,
			width: o,
			height: s
		}], l = c.map((e) => ({
			role: "body",
			rect: e,
			radii: i ? ah(r, e) : n.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		})), u = a ? c.findIndex((e) => th(e, a.at)) : -1, d = c[u], f = l[u];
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
				return [...e.querySelectorAll(rh)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(_m);
		return t && b.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0 || e.defaultPrevented || !S || !b || !j(e.target)) return;
		let t = ct(e, b), n = T.current, { offsetWidth: r, offsetHeight: i } = b, a = n ? ih(b, n, w).find((e) => th(e, t)) : {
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
				for (let e of eh) c?.removeEventListener(e, u, !0);
				s.release(), E();
			}
		};
		c?.addEventListener("pointermove", l, !0);
		for (let e of eh) c?.addEventListener(e, u, !0);
		E();
	}, N = (e) => {
		if (e.defaultPrevented || !b) return;
		let t = [...b.querySelectorAll(_m)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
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
		children: /* @__PURE__ */ I(ee, {
			value: y,
			children: [/* @__PURE__ */ F(em, { target: D ?? k }), c]
		})
	});
}
function sh({ type: e = "button", ...t }) {
	return /* @__PURE__ */ F(gn, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function ch(e) {
	return /* @__PURE__ */ F("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function lh({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ F("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var uh = {
	progress: .002,
	speed: .03
}, dh = 250, fh = 2, ph = 1e3 / 60, mh = (e, t, n) => e + (t - e) * n;
function hh(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = mh(0, i.x, a), l = mh(0, t.width - i.width, a), u = i.x + i.width / 2, d = mh(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: mh(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function gh(e, t, n) {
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
function _h(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function eg(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => mh(a, o, e);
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
function tg(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? mh(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var ng = (e) => !!e && !e.error && !re();
function rg(e, t, n, r) {
	let i = X(), a = ie(), [o, s] = p(t), c = f(null), l = f(v(Number(t))), u = f([]), d = f([]), m = o !== t && !!a && ng(i);
	return K(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!m || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], h(f, p), s(t);
			return;
		}
		s(null);
		let { compact: _, left: v, scale: y, canvas: x } = gh(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], T = Math.max(0, w.findIndex((e) => e.dataset.value === n)), E = u.current = w.map((e, t) => {
			let n = st(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = v - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = _h(i + n.x + n.width / 2, i + _.x + _.width / 2, x, y, C);
			return {
				icon: r,
				label: e.querySelector("[data-lg-tab-label]"),
				start: o,
				travel: s,
				drop: (12 + (parseFloat(getComputedStyle(e).rowGap) || 0)) / 2,
				active: t === T
			};
		});
		for (let { icon: e, label: t, start: n } of E) {
			e?.style.setProperty("--_lg-tab-start", `${n}px`);
			for (let n of [e, t]) n && (n.style.willChange = "transform,opacity");
		}
		let O = d.current;
		O.length || O.push({
			frame: 0,
			at: 0,
			progress: f.value
		});
		let k = eg(E), A = (e) => {
			for (let { element: t, frame: n } of k) i.glide(t, n(e));
		};
		D(f, p, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let j = O.at(-1), M = Array.from({ length: fh }, (e, t) => tg(O, j.at - (fh - t) * ph)), P = i.controllers ? g(i, k, [...M, ...N(f)]) : null;
		P || A(O[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				j.frame === 0 && (j.at = e), P.startAt(e - fh * ph + S.latencyMs);
			}
			if (b(f, c), Math.abs(f.value - p) < uh.progress && Math.abs(f.velocity) < uh.speed && h(f, p), (P || O.at(-1).progress !== f.value) && O.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; O[1] && o - O[1].at > fh * ph;) O.shift();
			let l = f.active || !P && O.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: hh(e, n, r, T, _, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; O[1] && (O[1].frame <= n || t - O[1].at > dh);) O.shift(), r = !0;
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
var ig = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function ag({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ F(og, {
		...t,
		search: e
	}) : /* @__PURE__ */ F(sg, { ...t });
}
function og({ search: t, accessory: n, ...r }) {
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
			/* @__PURE__ */ F(sg, {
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
			t && /* @__PURE__ */ F(hp, {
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
function sg({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = rg(_, E, T?.props.value, ig), k = E && !D, [A, j] = p(E);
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
	}, [E, A]), /* @__PURE__ */ F(um, {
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
			...k ? { width: ig } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function cg({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ I(dm, {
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
var lg = n(null), ug = (e) => {
	let t = o(lg);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function dg({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = pe(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : fg(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ F(rl, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ I(lg, {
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
function fg(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === hg && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : fg(t.children, n);
	}), r;
}
function pg({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, onPointerDown: c, disabled: l, children: u, ...d }) {
	let f = nl("GlassSelectTrigger"), p = ug("GlassSelectTrigger"), m = de(f.trigger, a), h = p.value === null, g = l ?? p.disabled, _ = fc(!dt(X()) && !f.open && !g, f.rows, () => f.setOpen(!0, "selected")), v = d["aria-invalid"], y = v !== void 0 && v !== !1 && v !== "false", b = n ?? (p.invalid || y), x = h ? r : p.selected?.icon ?? r, S = h ? e ?? p.placeholder : p.selected?.label, C = /* @__PURE__ */ I("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ F("span", {
			"data-lg-select-value": "",
			children: u ?? /* @__PURE__ */ I(P, { children: [x !== void 0 && /* @__PURE__ */ F("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: x
			}), /* @__PURE__ */ F("span", {
				"data-lg-select-text": "",
				children: S
			})] })
		}), /* @__PURE__ */ F("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ F("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ I(hn, {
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
		children: [C, f.faceHost && L(C, f.faceHost)]
	});
}
function mg({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ F(uu, {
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
function hg({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = nl("GlassSelectOption"), d = er(t, "row"), p = ug("GlassSelectOption"), m = f(null), h = de(m, c), g = p.value === e;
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
var gg = n(void 0);
function _g(e) {
	let t = c();
	return /* @__PURE__ */ F(gg, {
		value: t,
		children: /* @__PURE__ */ F("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function e_(e) {
	let t = o(gg);
	return /* @__PURE__ */ F("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var t_ = gu, n_ = (e) => e * e * (3 - 2 * e), r_ = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), i_ = (e) => Math.max(0, Math.min(1, e)), a_ = (e) => (e % 360 + 360) % 360;
function o_(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * n_(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var s_ = /^#?([\da-f]{6})$/i;
function c_(e) {
	let t = s_.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + r_(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function l_({ h: e, s: t, v: n }) {
	return `#${o_(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function u_() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function d_(e, t = u_) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = i_(r - c + .5);
			if (!l) continue;
			let [u, d, f] = o_(a_(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function f_(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await d_(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var p_ = 16, m_ = /* @__PURE__ */ new Map();
function h_(e) {
	let t = m_.get(e);
	if (t) return t;
	if (m_.size >= p_) {
		let e = m_.entries().next().value;
		e && (m_.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = f_(e)).catch(() => m_.delete(e)), m_.set(e, t), t;
}
var g_ = 14, __ = 60, e1 = 12, t1 = 1.1, n1 = {
	dampingRatio: .62,
	response: .3
}, r1 = {
	dampingRatio: 1,
	response: .22
};
function i1({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: m, ref: g, ..._ }) {
	let y = ie(), x = X(), [S, w] = p(() => c_(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), T = l_(S), [E, O] = p(e);
	if (e !== E) {
		O(e);
		let t = e === void 0 ? void 0 : c_(e);
		t && l_(t) !== T && w({
			h: t.s && t.v ? t.h : S.h,
			s: t.v ? t.s : S.s,
			v: t.v
		});
	}
	let k = f(S);
	K(() => {
		k.current = S;
	}, [S]);
	let [A, j] = p(null), [M, N] = p(), { ref: P, surface: L, element: R } = oe({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: __ * t1,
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
		return h_(Math.round(i * t)).then((t) => e && N(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(v()), B = f(v()), V = f(null), H = A === null ? 0 : A === "touch" ? t1 : 1, ee = f(null), U = f(null), W = he(L, "lens", (e, t) => {
		let n = z.current, r = B.current;
		re() ? (h(n, H), h(r, 0)) : (n.target !== H && D(n, H, H ? n1 : r1), !H && r.target !== 0 && D(r, 0, n1));
		let a = b(n, t), o = b(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = x?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = x?.controllers && a ? dn(`${H}:${f}`, () => un([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), g = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (ee.current && $(x, ee.current, m(c), p?.plan((e) => m(e.value))), U.current && $(x, U.current, g(c), p?.plan((e) => g(e.value))), s < .004 || !y) return {
			shapes: [],
			moving: o
		};
		let _ = g_ + 46 * s, v = B.current.value * c, S = Math.cos(l) * v, C = Math.sin(l) * v, w = _ + Math.abs(S), T = _ + Math.abs(C), E = {
			x: u + (S - w) / 2,
			y: d + (C - T) / 2,
			width: w,
			height: T
		}, O = Math.min(w, T) / 2;
		return {
			shapes: [{
				role: "thumb",
				rect: E,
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
		W();
	}, [
		W,
		H,
		S.h,
		S.s
	]);
	let G = (e) => {
		let t = l_(k.current);
		k.current = e, w(e);
		let r = l_(e);
		r !== t && n?.(r);
	}, q = () => r?.(l_(k.current)), ne = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		D(B.current, C(a, e1), n1), W(), G({
			h: a_(Math.atan2(r, n) * 180 / Math.PI),
			s: i_(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, J = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && ne({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, Y = lt(x, R, {
		down(e) {
			return o || V.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), ne(e), !0);
		},
		move: ne,
		up(e) {
			j(null), e && q();
		}
	}, !o), ae = (e) => {
		V.current === e.pointerId && (V.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && q());
	}, Z = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: a_(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: a_(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: i_(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: i_(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), G(i));
	}, se = S.h * Math.PI / 180, ce = x?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(se) * S.s * 50}%`,
		top: `${50 + Math.sin(se) * S.s * 50}%`
	}, le = d(() => M ? {
		backgroundImage: `url("${M}")`,
		backgroundSize: "100% 100%"
	} : {}, [M]);
	return /* @__PURE__ */ I("div", {
		..._,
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
				"aria-valuenow": Math.round(S.h),
				"aria-valuetext": `${T}, hue ${Math.round(S.h)} degrees, saturation ${Math.round(S.s * 100)} percent`,
				"aria-disabled": o || void 0,
				onPointerDown: (e) => {
					o || e.isPrimary === !1 || e.button !== 0 || V.current !== null || Y && e.pointerType === "touch" || (V.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), te(e.currentTarget, e.pointerId), j(e.pointerType === "touch" ? "touch" : "pointer"), J(e));
				},
				onPointerMove: (e) => {
					!o && V.current === e.pointerId && J(e);
				},
				onPointerUp: ae,
				onPointerCancel: ae,
				onLostPointerCapture: ae,
				onKeyDown: o ? void 0 : Z,
				onKeyUp: () => {
					A === "key" && (j(null), q());
				},
				onBlur: () => {
					A === "key" && j(null);
				},
				children: [/* @__PURE__ */ F("span", {
					ref: ee,
					"data-lg-color-knob": "",
					style: ce,
					"aria-hidden": "true"
				}), /* @__PURE__ */ F("span", {
					ref: U,
					"data-lg-color-point": "",
					style: {
						...ce,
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
var a1 = [.5, 1];
function o1(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function s1({ detents: e = a1, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o, lowerRadius: s, children: c, style: l, ...u }) {
	let d = mo("GlassSheetPopup"), m = X(), g = !dt(m), _ = o ?? (g ? 37 : 30), y = s ?? (g && o === void 0 ? 53 : _), x = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : a1;
	}(e), S = z(), [C, w] = pe(t, n ?? x[0], (e) => {
		r?.(e), S?.("detent");
	}), T = o1(x, C), [E, O] = p(T), [k, A] = p(!1), j = f(v(T)), M = f(null);
	K(() => {
		let e = j.current;
		if (d.open && k) return;
		if (!d.open || re()) {
			M.current = null, A(!1), h(e, T), O(T);
			return;
		}
		if (e.value === T) return;
		D(e, T, ma);
		let t = performance.now();
		return ft(m, (n) => {
			let r = b(e, Math.max(0, n - t) / 1e3);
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
	}, L = x[x.length - 1] === 1 && x.length > 1 ? Math.max(0, Math.min(1, (E - x[0]) / (1 - x[0]))) : 0;
	return /* @__PURE__ */ I(_o, {
		...u,
		placement: "bottom",
		width: a,
		radius: _,
		lowerRadius: y,
		"data-lg-sheet": "",
		style: {
			...l,
			"--lg-sheet-inset": 8 * (1 - L) + "px",
			"--lg-sheet-under": y * L + "px",
			height: `calc(${E * 100}% + var(--lg-sheet-under) + ${1 - L} * var(--_lg-sheet-extra,0px))`
		},
		solid: Math.max(0, 2 * E - 1),
		children: [x.length > 1 && /* @__PURE__ */ F("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": x[0] * 100,
			"aria-valuemax": x[x.length - 1] * 100,
			"aria-valuenow": E * 100,
			"aria-valuetext": Math.round(E * 100) + "%",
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
				t?.offsetHeight && (te(e.currentTarget, e.pointerId), M.current = {
					id: e.pointerId,
					y: e.clientY,
					start: E,
					available: t.parentElement.clientHeight
				}, h(j.current, E), A(!0));
			},
			onPointerMove: (e) => {
				if (M.current?.id !== e.pointerId) return;
				let t = N(e.clientY);
				h(j.current, t), O(t);
			},
			onPointerUp: (e) => {
				M.current?.id === e.pointerId && (w(o1(x, N(e.clientY))), P(e));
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
function c1({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = pe(i, a ?? "", o), u = f(null);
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
					d.current === null && e.button === 0 && e.isPrimary !== !1 && e.target.closest("button:enabled") && (e.pointerType === "touch" && t.scrollHeight > t.clientHeight || (d.current = e.pointerId, te(t, e.pointerId), h(g(e))));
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
function l1({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = z(), [f, p] = pe(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = !dt(X()) && l.material === void 0 && l.tint === void 0, h = u(f), g = Number.isFinite(a) && a > 0 ? a : 1, _ = (e, t) => {
		o || p(u(Number((h + g * e * (t ? 10 : 1)).toPrecision(15))));
	}, v = [-1, 1].map((e) => /* @__PURE__ */ F("button", {
		type: "button",
		"aria-label": e < 0 ? s : c,
		disabled: o || (e < 0 ? h <= r : h >= i),
		onClick: (t) => _(e, t.shiftKey),
		onKeyDown: (e) => {
			(e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), _(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
		},
		children: /* @__PURE__ */ F("svg", {
			viewBox: "0 0 14 14",
			width: "14",
			height: "14",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinecap: "round",
			"aria-hidden": "true",
			children: /* @__PURE__ */ F("path", { d: e < 0 ? "M1.4 7h11.2" : "M.95 7h12.1M7 .95v12.1" })
		})
	}, e));
	if (m) {
		let { material: e, tint: t, radius: n, smoothing: r, labelsInGlass: i, bleed: a, floating: o, appearance: s, adaptive: c, specular: u, enter: d, render: f, ...p } = l;
		return /* @__PURE__ */ F("div", {
			role: "group",
			...p,
			"data-lg-stepper": "flat",
			children: v
		});
	}
	return /* @__PURE__ */ F(nr, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: v
	});
}
// src/react/navigation-bar.tsx
function u1(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function d1({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = de(c, o);
	return K(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? u1(e), n = () => {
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
var f1 = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, p1 = 16, m1 = 4, h1 = {
	openResponse: .562,
	openDamping: .63,
	closeResponse: .372,
	closeDamping: .8
}, g1 = {
	openResponse: .865,
	openDamping: .74,
	closeResponse: .372,
	closeDamping: .8
}, _1 = .17, e0 = 17, t0 = 160;
function n0({ title: e, icon: t, time: n, action: r, onDismiss: i, dismissLabel: a = "Dismiss", children: o, ref: s, ...c }) {
	let l = X(), u = f(null), d = de(u, s), [m, h] = p(!1), g = dt(l), _ = f({
		shown: 0,
		way: 0
	}), v = () => g || !u.current?.previousElementSibling;
	return K(() => {
		u.current?.toggleAttribute("data-lg-slides", v());
	}, [g]), ur(!m, !1, (e) => {
		let t = u.current;
		!g && t && ((e === 0 || e === 1) && (_.current.way = Math.min(t0, t.getBoundingClientRect().bottom + e0)), _.current.shown = e);
	}, {
		...g ? f1 : h1,
		waitForGlass: u,
		movesLayout: !1
	}), ur(!m, !1, (e) => {
		let t = u.current;
		if (!t || !v()) return;
		let n = 1 - e, r;
		if (g) $(l, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + p1)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e)))
		}), r = n * m1;
		else {
			let { shown: n, way: i } = _.current, a = _1 + .83 * Math.max(0, e), o = e === 1 && n === 1;
			$(l, t, {
				transform: o ? "" : `translate3d(0,${(Math.max(-1, n - 1) * i).toFixed(2)}px,0) scale(${a.toFixed(4)},1)`,
				opacity: o ? "" : String(Math.min(1, Math.max(0, e * 12)))
			}), r = m1 * Math.max(0, 1 - e / .6);
		}
		(r = Math.round(r * 2) / 2) > 0 ? t.style.setProperty("--_lg-soft", `blur(${r}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...g ? f1 : g1,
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
function r0(e, t, n) {
	let r = X(), i = f(/* @__PURE__ */ new Map()), a = f(/* @__PURE__ */ new Map()), o = f(null);
	s(() => () => {
		o.current?.(), o.current = null;
	}, []), K(() => {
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
		let l = 0, u = 2 * Math.PI / f1.closeResponse;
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
function i0({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = pe(t, n, r), u = c(), d = f(null);
	return r0(d, e, s), e.length ? /* @__PURE__ */ I("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ F("div", {
			id: u,
			ref: d,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ F(n0, { ...e }, e.id))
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
function a0({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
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
function o0({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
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
function s0({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	let o = dt(X());
	return /* @__PURE__ */ I(oh, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ F(sh, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ F(ch, {}),
			/* @__PURE__ */ I(rl, { children: [/* @__PURE__ */ F(al, {
				render: /* @__PURE__ */ F(sh, {}),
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
			}), /* @__PURE__ */ F(cu, {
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
export { gd as GlassActionSheet, rf as GlassActionSheetAction, tf as GlassActionSheetDescription, nf as GlassActionSheetPopup, ef as GlassActionSheetTitle, _d as GlassActionSheetTrigger, hn as GlassButton, ua as GlassCallout, i1 as GlassColorPicker, gp as GlassComposer, il as GlassContextMenu, ll as GlassContextMenuTrigger, ip as GlassDatePicker, ho as GlassDialog, ho as GlassSheet, is as GlassDialogAction, rs as GlassDialogActions, as as GlassDialogClose, as as GlassSheetClose, ns as GlassDialogDescription, _o as GlassDialogPopup, ts as GlassDialogTitle, ts as GlassSheetTitle, go as GlassDialogTrigger, go as GlassSheetTrigger, cf as GlassEditMenu, uf as GlassEditMenuItem, lr as GlassGroup, em as GlassHighlight, o0 as GlassInspector, rl as GlassMenu, mu as GlassMenuActions, hu as GlassMenuHeading, pu as GlassMenuItem, cu as GlassMenuPopup, gu as GlassMenuSeparator, _u as GlassMenuSubmenu, td as GlassMenuSubmenuPopup, ed as GlassMenuSubmenuTrigger, al as GlassMenuTrigger, fr as GlassMorph, d1 as GlassNavigationBar, _p as GlassNotice, n0 as GlassNotification, i0 as GlassNotificationStack, mr as GlassPageControl, ld as GlassPopover, dd as GlassPopoverClose, pd as GlassPopoverPopup, fd as GlassPopoverTitle, ud as GlassPopoverTrigger, en as GlassScene, hp as GlassSearchField, lm as GlassSegmented, dm as GlassSegmentedItem, dg as GlassSelect, _g as GlassSelectGroup, e_ as GlassSelectLabel, hg as GlassSelectOption, mg as GlassSelectPopup, t_ as GlassSelectSeparator, pg as GlassSelectTrigger, s1 as GlassSheetPopup, c1 as GlassSidebar, gm as GlassSlider, s0 as GlassSplitButton, l1 as GlassStepper, nr as GlassSurface, hm as GlassSwitch, cg as GlassTab, ag as GlassTabBar, a0 as GlassToggleButton, oh as GlassToolbar, sh as GlassToolbarButton, ch as GlassToolbarSeparator, lh as GlassToolbarSpacer, md as PopoverPanel, gt as preloadGlassEngine, z as useGlassHaptic, X as useGlassScene, oe as useGlassSurface, ae as useGlassSurfaceContext, Z as useGlassTelemetry, ue as useGlassTone, Y as useHasGlassScene, B as vibrationFeedback };
