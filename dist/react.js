"use client";
import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p, useSyncExternalStore as m } from "react";
import { A as h, E as g, I as _, M as v, N as y, O as b, P as x, T as S, _ as C, a as w, d as T, g as E, i as D, k as O, m as k, n as A, o as j, r as M, s as N, t as P, z as F } from "./range-Bq3Sqbbm.js";
import { Fragment as I, jsx as L, jsxs as R } from "react/jsx-runtime";
import { createPortal as z } from "react-dom";
// src/react/haptics.ts
var B = n(void 0), V = () => o(B);
function ee(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var H = n(null), te = n(null), U = n(null), W = n(null), G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = typeof window < "u" ? u : s;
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
	n.addEventListener("pointerup", a, i), n.addEventListener("pointercancel", a, i), n.addEventListener("lostpointercapture", a, i), n.addEventListener("dragstart", (e) => e.preventDefault(), i), n.addEventListener("blur", o, { signal: r.signal }), n.addEventListener("keydown", (e) => {
		e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), o());
	}, i);
}
var J = 500;
function re() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < J;
			return e.current = -1e400, t;
		}
	}), []);
}
var Y, ie = () => typeof matchMedia == "function" && (Y === void 0 && (Y = matchMedia("(prefers-reduced-motion: reduce)") ?? null), Y?.matches ?? !1), X = () => o(H) !== null, Z = () => o(H)?.scene ?? null, ae = () => o(H)?.engine ?? null, oe = () => o(U);
function se() {
	let e = Z(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function ce(e) {
	let t = o(H), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(W), [s, c] = p(null), [l, u] = p(null);
	e.labelsInGlass && s?.closest("[data-lg-ignore]") && (e = {
		...e,
		labelsInGlass: !1
	});
	let d = f(e);
	q(() => {
		d.current = e;
	});
	let m = f(null);
	q(() => {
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
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: w, solid: T, dim: E, shadowLift: D, appearance: O, adaptive: A, specular: j, steady: M } = e;
	return q(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), k(s, d.current), s.setAttribute("data-lg-appearance", O ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		O,
		x
	]), q(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && ue(e.options, d.current) || l.update(d.current);
	}, [
		l,
		Q(h),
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
		A,
		j,
		M
	]), {
		ref: a((e) => c(e), []),
		element: s,
		surface: l
	};
}
var Q = (e) => Array.isArray(e) ? e.join(",") : e, le = [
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
function ue(e, t) {
	if (Q(e.radius) !== Q(t.radius)) return !1;
	for (let n of le) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function de(e) {
	let t = o(U), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function fe(...e) {
	return a(pe(...e), e);
}
function pe(...e) {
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
function me(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return q(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function he(e, t, n, r, i) {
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
function ge(e, t, n, r, i) {
	let s = o(H), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	q(() => {
		p.current = n;
	});
	let m = f(null);
	return q(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? G.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || nt(e, n);
		} : r === "still" ? () => !1 : null, o = he(e, t, () => p.current, l.sameShapes, a);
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
var _e = null, et = NaN, tt = !1;
function nt(e, t) {
	return (e !== et || t !== _e) && (et = e, _e = t, tt = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), tt;
}
var rt = /* @__PURE__ */ new Map(), it = () => {
	for (let [e, t] of rt) e.style.inset !== t && (e.style.inset = t);
	rt.clear();
};
function at(e, t, n, r = 0) {
	if (!e) return;
	let i = n[0]?.rect, a = i ? `${i.y + r}px ${t.width - i.x - i.width + r}px ${t.height - i.y - i.height + r}px ${i.x + r}px` : "0px";
	rt.size === 0 && queueMicrotask(it), rt.set(e, a);
}
var ot = /* @__PURE__ */ new WeakMap();
function st(e, t, n, r) {
	if (e && t && (ot.get(t) ?? !1) !== r) {
		ot.set(t, r);
		for (let e of n) e?.toggleAttribute("data-lg-ignore", !r);
		r && e.invalidate(t);
	}
}
function ct(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function lt(e, t) {
	let n = t.getBoundingClientRect(), r = t.offsetWidth / (n.width || 1), i = t.offsetHeight / (n.height || 1);
	return {
		x: (e.clientX - n.left) * r,
		y: (e.clientY - n.top) * i
	};
}
function $(e, t) {
	return (n) => {
		t?.(n), e(n);
	};
}
function ut(e, t, n, r = !0) {
	let i = f(n);
	q(() => {
		i.current = n;
	});
	let [a, o] = p(!1);
	return q(() => {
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
function dt(e, t, n, r) {
	e ? e.glide(t, n, r) : n && F(t, n);
}
var ft = () => globalThis.matchMedia?.("(hover:hover) and (pointer:fine)")?.matches ?? !1, pt = (e) => e ? e.platform === "mac" : ft();
function mt(e, t, n = !1) {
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
function ht(e) {
	let t = f(e), n = f(void 0);
	return q(() => {
		t.current = e;
	}), s(() => () => clearTimeout(n.current), []), a(() => {
		clearTimeout(n.current), n.current = setTimeout(() => t.current(), 400);
	}, []);
}
// src/react/scene.tsx
var gt = null, _t = null, en = () => gt ??= Promise.all([
	import("./engine-NFFsT4NB.js"),
	import("./client-KDtCcpX8.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-BFkxen0o.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), _t = e), (e) => {
	throw gt = null, e;
}), tn = () => {
	typeof window < "u" && (_t ? import("./client-KDtCcpX8.js").then((e) => e.warmRenderWorker()) : en()).catch(() => {});
};
function nn(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.platform, t.platform) && Object.is(e.specular, t.specular);
}
function rn({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", platform: m = "auto", specular: h = !1, children: g, ref: _, ...v }) {
	let [y, b] = p(null), [x, S] = p(null), C = fe(b, _), w = {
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
	q(() => {
		T.current = w;
	});
	let D = f(null);
	l(() => E(), []), q(() => {
		y && !_t && y.setAttribute("data-lg-platform", m === "auto" ? ft() ? "mac" : "ios" : m);
	}, [y, m]), q(() => {
		if (!y) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? y.closest(t) : null, a = T.current;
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
		return _t ? i(_t) : en().then((e) => {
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
	q(() => {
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
		e?.scene === O && nn(e.options, t) || (O.configure(t), A(O.platform));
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
	return /* @__PURE__ */ L("div", {
		...v,
		ref: C,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ L(H, {
			value: M,
			children: /* @__PURE__ */ L(B, {
				value: r,
				children: g
			})
		})
	});
}
// src/react/modal.ts
var an = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new Set(), sn = n(!1);
function cn(e) {
	let t = o(H)?.scene ?? null;
	s(() => {
		if (!e || !t || t.platform !== "ios") return;
		let n = (e) => {
			let n = (an.get(t) ?? 0) + e;
			an.set(t, n), t.root.toggleAttribute("data-lg-behind", n > 0);
			for (let e of on) e();
		};
		return n(1), () => n(-1);
	}, [e, t]);
}
var ln = (e) => (on.add(e), () => void on.delete(e)), un = 1.2, dn = _.tickMs / 1e3;
function fn(e, t) {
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
var pn = (e, t) => fn({ save: () => h(e) }, (n) => {
	let r = !1;
	for (let t of e) r = x(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function mn(e, t) {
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
function hn(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function gn({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
var _n = "rgb(128 128 132 / .26)";
function er({ specular: e, material: t, variant: n = "plain", tint: r, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: h, type: g = "button", children: _, onPointerDown: v, onPointerMove: y, onPointerUp: b, onPointerCancel: x, onLostPointerCapture: S, onKeyDown: C, onKeyUp: w, onBlur: T, ...E }) {
	let D = ae(), O = Z(), k = o(W), A = function() {
		let e = o(H)?.scene ?? null, t = o(sn);
		return m(ln, () => !!e && (an.get(e) ?? 0) > 0, () => !1) && !t;
	}(), j = n === "prominent" && t === "clear" && !pt(O), M = n === "prominent" && !j, N = r === void 0 && n === "prominent" ? j ? "var(--_lg-clear-main)" : "var(--lg-prominent-tint)" : r, { ref: P, surface: F, element: I } = ce({
		specular: e,
		radius: i,
		material: t,
		tint: A && N ? _n : N,
		labelsInGlass: s,
		bleed: c,
		appearance: l,
		adaptive: u,
		overhang: D ? 11 + D.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), z = fe(P, h), B = d(() => D?.createPressMachine({
		scale: p,
		reducedMotion: ie
	}), [D, p]), V = f(null), ee = f(!1), te = f(null), J = f(null), re = "data-lg-select-trigger" in E, Y = ge(F, "press", (e, t, n) => {
		if (!B || !D) return {
			shapes: [],
			moving: !1
		};
		B.size(n.size.width, n.size.height);
		let r = B.advance(t), i = !r.moving && !B.pressed && r.light === 0 && !r.glow?.strength && r.scale === 1, a = i ? [] : D.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = hn(r.body, o, c), u = O?.controllers && r.moving ? mn(B.revision, () => fn(B, (e) => B.advance(e))) : void 0;
		l ? G.set(n.element, r.body) : G.delete(n.element), u ? K.set(n.element, u) : K.delete(n.element);
		let d = u?.plan((e) => ({ transform: hn(e.body, o, c) })), f = s && !k;
		return te.current && dt(O, te.current, { transform: f ? "" : l }, f ? void 0 : d), J.current && (re || J.current.style.borderRadius || J.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (J.current.style.borderRadius = l && a[0] ? gn(r.body, a[0].radii) : "", dt(O, J.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	q(() => () => {
		V.current = null, I?.removeAttribute("data-lg-press"), I && (G.delete(I), K.delete(I));
	}, [I, B]);
	let X = (e, t = !1) => {
		!E.disabled && B && (I?.setAttribute("data-lg-press", "held"), B.press(e, t), Y());
	}, oe = a(() => {
		V.current = null, B?.pressed && (I?.setAttribute("data-lg-press", "return"), B.release(), Y());
	}, [
		I,
		B,
		Y
	]);
	return q(() => {
		E.disabled && oe();
	}, [E.disabled, oe]), q(() => {
		if (!O?.controllers || !I || !B) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && V.current !== null && (B.move(lt(t, I)), Y());
		};
		return I.addEventListener("touchmove", e, { passive: !0 }), () => I.removeEventListener("touchmove", e);
	}, [
		O,
		I,
		B,
		Y
	]), /* @__PURE__ */ L("button", {
		...E,
		type: g,
		ref: z,
		"data-lg-button": "",
		"data-lg-veiled": j || void 0,
		"data-lg-prominent": M && !A || void 0,
		"data-lg-colorless": A ? N ? "tint" : "" : void 0,
		onPointerDown: $((e) => {
			e.defaultPrevented || e.button !== 0 || V.current !== null || (V.current = e.pointerId, ee.current = !1, ne(e.currentTarget, e.pointerId), X(lt(e, e.currentTarget), e.pointerType === "mouse"));
		}, v),
		onPointerMove: $((e) => {
			e.pointerId === V.current && I && B && (B.move(lt(e, I)), Y());
		}, y),
		onPointerUp: $((e) => {
			if (e.pointerId !== V.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			ee.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), oe();
		}, b),
		onClickCapture: (e) => {
			ee.current && e.detail > 0 ? (ee.current = !1, e.preventDefault(), e.stopPropagation()) : E.onClickCapture?.(e);
		},
		onPointerCancel: $((e) => {
			e.pointerId === V.current && oe();
		}, x),
		onLostPointerCapture: $((e) => {
			e.pointerId === V.current && oe();
		}, S),
		onKeyDown: $((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || X(void 0, nr());
		}, C),
		onKeyUp: $((e) => {
			(e.key === " " || e.key === "Enter") && oe();
		}, w),
		onBlur: $(() => {
			B?.pressed && oe();
		}, T),
		children: /* @__PURE__ */ R(U, {
			value: F,
			children: [/* @__PURE__ */ L("span", {
				ref: te,
				"data-lg-button-face": "",
				children: _
			}), /* @__PURE__ */ L("span", {
				ref: J,
				"data-lg-button-ring": "",
				"data-lg-select-ring": re ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function tr({ onPointerDown: e, disabled: t, ...n }) {
	let r = rr(t);
	return /* @__PURE__ */ L("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
var nr = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? !1;
function rr(e = !1, t = "action", n = null) {
	let r = Z(), i = ae(), a = f(null), o = f(null), s = f(null);
	return q(() => () => {
		s.current?.(), o.current?.(), a.current = null;
	}, [
		r,
		i,
		t,
		n
	]), q(() => {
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
		s.current = x, p.addEventListener("pointermove", v, !0), r.controllers && c.pointerType === "touch" && u.addEventListener("touchmove", y, { passive: !0 }), p.addEventListener("pointerup", b, !0), p.addEventListener("pointercancel", b, !0), p.addEventListener("blur", x), f.size(h, g), f.press(lt(c, u), l, !1);
		let S = r.controllers && !u.style.transform && !u.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), C = r.animate((e, t) => {
			let i = f.advance(t), a = hn(i.body, h, g);
			return S ? r.glide(u, { transform: a }, i.moving ? mn(f.revision, () => fn(f, (e) => f.advance(e))).plan((e) => ({ transform: hn(e.body, h, g) })) : void 0) : a && u.style.getPropertyValue("--_lg-action-transform") !== a ? u.style.setProperty("--_lg-action-transform", a) : a || u.style.removeProperty("--_lg-action-transform"), n && i.glow && n.setShapes(i.glow.strength ? [T("body", {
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
function ir(e, t) {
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
function ar(e) {
	let n = o(W), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = ce({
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick || "data-lg-stepper" in x, D = rr(!E || !!w?.props.disabled || !!x.disabled, "surface", C);
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = fe(S, b, w?.props.ref), k = /* @__PURE__ */ L(U, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...ir(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var or = 24 / 7.33, sr = /* @__PURE__ */ new WeakMap(), cr = /* @__PURE__ */ new WeakMap();
function lr(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && cr.get(n);
	if (!n || !r || n.parentElement !== t) return ct(e, t);
	let { x: i, y: a, scale: o } = r, s = e.offsetParent === n ? {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	} : ct(e, n);
	return {
		x: n.offsetLeft + i + n.offsetWidth * (1 - o) / 2 + s.x * o,
		y: n.offsetTop + a + n.offsetHeight * (1 - o) / 2 + s.y * o,
		width: s.width * o,
		height: s.height * o
	};
}
function ur(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var dr = 0;
function fr({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
	let h = o(H)?.engine ?? null, g = f(/* @__PURE__ */ new Map()), _ = f({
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
	let w = fe(x, u), T = a((e) => {
		let t = ur(e);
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
		let t = Math.max(0, i) * or * (sr.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r;
		for (let o of g.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? lr(o.element, e) : ct(o.element, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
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
			let n = ct(t.element, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = n.length > 1 ? t / 4 : 0, u = Math.ceil((o + l + 4) / 32) * 32;
		return u > v.current && (v.current = u, _.current.surface?.update(y())), n;
	}, [T, i]), D = ge(S, "members", () => ({
		shapes: E(),
		moving: !1
	}), "layout"), O = a(() => {
		_.current.surface?.setShapes(E(), "members"), D();
	}, [E, D]), k = d(() => ({ join(e, t) {
		let n = {
			id: dr += 1,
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
				return ur(n);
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
	return /* @__PURE__ */ L("div", {
		"data-lg-group": "",
		...m,
		ref: w,
		children: /* @__PURE__ */ L(U, {
			value: S,
			children: /* @__PURE__ */ L(W, {
				value: k,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function pr(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = Z(), p = f(b(Number(t))), m = f(n), h = f(i);
	return q(() => {
		m.current = n, h.current = i;
	}), q(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			v(t, n);
			return;
		}
		if (ie() || !t.active && t.value === n) {
			v(t, n), m.current(n), h.current?.();
			return;
		}
		y(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, g = () => d?.controllers ? mn(i, () => pn([t], () => t.value).map((e) => e.value)) : void 0;
		return m.current(t.value, g()), mt(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = x(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), m.current(t.value, i ? g() : void 0), i || h.current?.(), i;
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
function mr(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function hr({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = fe(l, s), d = Z(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			sr.set(n, mr(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : mr(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? cr.set(r, o(e)) : cr.delete(r), dt(d, r, s(e), t?.plan(s));
			}
		}
	}, h = pr(t, t, m, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return q(() => {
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
	]), /* @__PURE__ */ L(fr, {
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
		children: e.toArray(o).map((e, n) => /* @__PURE__ */ L("div", {
			"data-lg-piece": "",
			inert: !t && n > 0,
			children: e
		}, typeof e == "object" && "key" in e ? e.key : n))
	});
}
// src/react/page-control.tsx
var gr = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function _r({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = V(), [v, y] = me(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = Z(), [x, S] = p(null), C = fe(h, S), w = !pt(b) && g.material === void 0 && g.tint === void 0, T = f(null), E = Math.max(0, gr(e)), D = Math.min(E, Math.max(3, gr(i))), O = (e) => Math.max(0, Math.min(E - 1, gr(e))), k = O(v), A = Math.min(E - D, Math.max(0, k - Math.floor(D / 2))), j = (e, t, n = !1) => {
		let r = T.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(D - 1, Math.max(0, a)) : a;
		y(O(r.first + s));
	}, M = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || T.current || !D) return !1;
		let r = t === null ? ct(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / D || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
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
	}, P = ut(b, x, {
		down: ({ x: e }) => M(e, null),
		move: ({ x: e }) => j(e, null),
		up: (e, t) => {
			e && t && j(t.x, null), N();
		}
	}, !o);
	if (q(() => () => {
		x?.removeAttribute("data-lg-scrubbing"), T.current = null;
	}, [x, o]), !E || E === 1 && a) return null;
	let F = (e, t = !1) => {
		T.current?.id === e.pointerId && (t && j(e.clientX, e.pointerId), N());
	}, I = /* @__PURE__ */ L("span", {
		"data-lg-dots": "",
		"aria-hidden": "true",
		children: Array.from({ length: D }, (e, t) => {
			let n = A + t, r = t === 0 && A > 0 || t === D - 1 && A + D < E;
			return /* @__PURE__ */ L("span", {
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
			s?.(e), o || e.defaultPrevented || e.button !== 0 || T.current || P && e.pointerType === "touch" || M(e.clientX, e.pointerId) && ne(e.currentTarget, e.pointerId);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || j(e.clientX, e.pointerId);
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
		onKeyDown: $((e) => {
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
		return /* @__PURE__ */ L("div", {
			...i,
			ref: C,
			"data-lg-pages": "flat",
			children: I
		});
	}
	return /* @__PURE__ */ L(ar, {
		...R,
		ref: C,
		radius: "capsule",
		floating: !0,
		"data-lg-pages": "",
		children: I
	});
}
// src/motion/menu.ts
var ei = {
	dampingRatio: .75,
	response: .35
}, ti = {
	dampingRatio: .8,
	response: .49
}, ni = {
	dampingRatio: 1,
	response: .14
}, ri = {
	dampingRatio: 1,
	response: .21
}, ii = {
	dampingRatio: .8,
	response: .315
};
function ai() {
	return {
		open: b(),
		kick: b(),
		groupKick: b(),
		scale: b(1),
		round: b(1),
		label: b(),
		trigger: b(1),
		union: b(),
		elapsed: 0
	};
}
function oi(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? ei : ti;
	if (y(e.open, r, i), y(e.trigger, 1 - r, i), y(e.kick, +!n, ni), y(e.groupKick, n || t ? 0 : 1, ti), y(e.round, t && n ? 0 : 1, i), y(e.scale, n ? 1 : 2, ri), y(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), y(e.label, r, t ? ri : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of si(e)) v(t, t.target);
}
var si = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function ci(e, t) {
	let n = e.open.target === 1, r = n ? ei : ti, i = e.elapsed;
	e.elapsed += t;
	let a = !1;
	function o(n, r, o, s) {
		i < r && e.elapsed >= r ? (x(n, r - i), y(n, o, s), a = x(n, e.elapsed - r) || a) : a = x(n, t) || a;
	}
	for (let n of [
		e.open,
		e.label,
		e.trigger
	]) a = x(n, t) || a;
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, ti), o(e.scale, n ? .084 : .07, 1, ii), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var li = (e, t, n) => e + (t - e) * n, ui = (e) => Math.min(1, Math.max(0, e)), di = (e) => {
	let t = ui(e);
	return t * t * (3 - 2 * t);
};
function fi(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = li(f, 1, d), m = n.width * p, h = t.popover ? li(n.width * f, n.height, d) : li(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, ui((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : di((d - .06) / .2), w = li(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = ui(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * ui(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = li(A, M, C), N = li(j, N, C);
	let P = a ? 0 : 1 - di((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, li(t.radius, n.width, ui(e.round.value)) * p),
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
		iconAlpha: i ? 1 - ui(d) : ui(w),
		contentAlpha: ui(e.label.value) * (a ? di((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * li(.65, .2, ui((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * ui(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function pi(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
// src/react/panel-morph.ts
var mi = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function hi(e, t, n, r = 1, i = null) {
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
function gi(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function _i(e, t, n) {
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
var ea = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, ta = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, na = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function ra() {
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
var ia = /* @__PURE__ */ new WeakMap();
function aa(e, t) {
	if (!e?.controllers) return () => {};
	ia.set(t, (ia.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = ia.get(t) - 1;
		ia.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var oa = /* @__PURE__ */ new WeakMap();
function sa({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || ie() || !!s?.error;
	oi(e, t, m);
	let g = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && g) {
		let e = _.button, n = _.panel, i = G.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (oa.get(c) ?? 0)) && (oa.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	g && _i(o.current, _.button, r);
	let v = s?.controllers, y = i.hasAttribute("data-lg-popover-clip"), b = y && c && !m ? aa(s, c.element) : () => {}, x = !1, S = performance.now(), C = y || !!v, w = ra(), T = !1, E = (t, n) => fi(e, {
		...t,
		pressed: n,
		seedless: !g,
		popover: y,
		still: C,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return C ? { opacity: t } : {
			transform: ta(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : na(e)
	} : {
		opacity: "0",
		transform: na(e)
	}, k = (n) => {
		let i = g ? K.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return mn(`${S}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = g ? G.get(r) : void 0, s = 0;
			return fn({ save: () => function(e) {
				let t = h(si(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: ci(e, r) && !(t && ea(e)),
				view: E(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = E(f, g ? G.get(r) : void 0), h = !d?.current && r.hasAttribute("data-invalid") ? mi : null, _ = [hi(p.panel, p.corner, p.merge, g ? 1 : Math.min(1, p.grown / .35))];
		g && p.buttonScale > .01 && _.push(hi(p.button, 1e400, p.merge, 1, h)), c?.setShapes(_, "morph");
		let b = v && s && c && !m && !l, S = p;
		if (b) {
			if (t) S = w.push(s, c, p);
			else if (!T) return;
			if (t && !w.visible) {
				if (e.open.value !== 0) return;
				S = p;
			}
		}
		let A = b && !y && g && (!t || w.visible) ? k(f) : void 0;
		if (S) {
			let e = S.panel, { width: n, height: r } = f.panel;
			i.style.clipPath = S.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${S.corner}px)`;
		}
		if (C ? S && dt(s, y ? i : a, D(S)) : (a.style.transformOrigin = ta(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? pi(p.blur, p.contentAlpha) : ""), dt(s, a, D(p))), !u) return;
		let j = g && p.buttonScale > .01 ? na(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
		if (N && g) {
			if (v && x && p.buttonScale <= .01 && r.hasAttribute("data-lg-face-proxied")) return;
			if (x = p.buttonScale <= .01, dt(s, N, O(p), A?.plan(O)), N.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - p.grown / .14));
				N.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		j && r.style.setProperty("--lg-menu-icon-transform", j), r.style.setProperty("--lg-menu-icon", M);
	}, j = () => {
		b(), t ? c?.setShapes([], "morph") : (gi(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = mt(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), T = !0;
		let i = ci(e, r), a = v && t && ea(e);
		return a && oi(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!g || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !y && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), b();
	};
}
// src/react/callout.tsx
var ca = 10;
function la(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - ca / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: ca,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: ca,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: ca
	} : {
		x: -11,
		y: l,
		width: 12,
		height: ca
	};
}
var ua = {
	half: 13.7,
	round: 2.7,
	merge: 4
};
function da(e, t) {
	let { half: n } = ua, r = t.width > t.height, i = r ? t.x < 0 ? 0 : e.width : t.x + t.width / 2, a = r ? t.y + t.height / 2 : t.y < 0 ? 0 : e.height;
	return {
		x: i - n,
		y: a - n,
		width: 2 * n,
		height: 2 * n
	};
}
function fa(e, t, n, r = !1) {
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
			merge: ua.merge
		}, r = -ua.round;
		return [t, {
			...t,
			rect: da(e, n),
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
function pa({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = ma({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ L("div", {
		...c,
		"data-lg-callout": "",
		ref: l,
		style: {
			borderRadius: t,
			...c.style
		},
		children: /* @__PURE__ */ L(U, {
			value: u,
			children: s
		})
	});
}
function ma({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s, floating: c = "popover" }) {
	let { ref: l, element: u, surface: d } = ce({
		radius: t,
		floating: c,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), f = fe(l, o), p = Z(), m = !pt(p);
	return q(() => p?.requestFrame(), [p, e]), ge(e ? d : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !u) return {
			shapes: fa(i.size, i.radii, null),
			moving: !1
		};
		let a = ct(e, u), o = G.get(e), c = o && e.offsetWidth ? a.width / e.offsetWidth : 1, l = la(i.size, t, o ? {
			x: a.x + o.x * c,
			y: a.y + o.y * c,
			width: o.width * c,
			height: o.height * c
		} : a);
		return {
			shapes: fa(i.size, i.radii, l, m),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: f,
		surface: d
	};
}
// src/react/dialog.tsx
var ha = .404, ga = {
	dampingRatio: 1,
	response: 2 * Math.PI * ha / 9.233413476
}, _a = {
	dampingRatio: 1,
	response: .34
}, eo = {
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
function to(e = 0, t = !1) {
	return {
		mac: t,
		scale: b(e ? 1 : t ? eo.from : 1.2),
		shift: b(e),
		alpha: b(0),
		scrim: b(0)
	};
}
var no = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function ro(e, t, n, r = 0) {
	let i = r !== 0;
	e.mac ? y(e.scale, t ? 1 : eo.to, t ? eo.open : eo.close) : y(e.scale, 1, ga), y(e.shift, t ? 0 : r, _a), i ? v(e.alpha, 1) : y(e.alpha, Number(t), ga), y(e.scrim, Number(t), i ? _a : ga), n && io(e);
}
function io({ scale: e, shift: t, alpha: n, scrim: r }) {
	for (let i of [
		e,
		t,
		n,
		r
	]) v(i, i.target);
}
function ao(e, t, n) {
	let r = e.target - e.value, i = t / n;
	return Math.abs(r) <= i ? (v(e, e.target), !1) : (e.value += Math.sign(r) * i, !0);
}
function oo(e, t) {
	let n = x(e.scale, t);
	if (e.mac) {
		let { fadeIn: r, fadeOut: i, scrim: a } = eo, o = ao(e.alpha, t, e.alpha.target ? r : i), s = ao(e.scrim, t, a);
		return o || s || n && e.alpha.target === 1;
	}
	return n = x(e.shift, t) || n, n = x(e.alpha, t) || n, n = x(e.scrim, t) || n;
}
function so(e, t) {
	let n = {
		mac: e.mac,
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: lo(n.alpha.value),
		backdrop: lo(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (oo(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 : no(n)) || e === 59) {
			io(n), i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var co = {
	light: .23,
	dark: .48
}, lo = (e) => Math.min(1, Math.max(0, e)), uo = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function fo(e) {
	return [...e.querySelectorAll(uo)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var po = (e) => e.props, mo = (e) => e && i(e) ? po(e).ref : void 0, ho = (e) => e, go = n(null), _o = (e) => {
	let t = o(go);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function es({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = me(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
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
	return /* @__PURE__ */ L(go, {
		value: C,
		children: o
	});
}
function ts({ render: e, ref: n, onClick: r, ...a }) {
	let o = _o("GlassDialogTrigger"), s = fe(o.trigger, n, mo(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: $((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(ho(e), {
			...ir(po(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? po(e).children);
	}
	return /* @__PURE__ */ R(er, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && z(a.children, o.faceHost)]
	});
}
function ns({ container: e, ...t }) {
	let n = o(H), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? z(/* @__PURE__ */ L(W, {
		value: null,
		children: /* @__PURE__ */ L(rs, { ...t })
	}), r) : null;
}
function rs({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, lowerRadius: o = a, placement: c = "center", width: l, backdrop: u = !0, contained: m = !1, autoFocus: h = !0, style: g, children: _, onKeyDown: v, ref: y, ...b }) {
	let x = _o("GlassDialogPopup"), C = Z(), w = !pt(C);
	cn(x.open);
	let [T, E] = p(x.open), D = f(null), O = f(null), k = f(null), A = f(null), j = f(null), M = f(!1);
	x.open && !T && E(!0);
	let N = d(() => o === a ? a : [
		a,
		a,
		o,
		o
	], [a, o]), { ref: P, surface: F } = ce({
		body: !0,
		floating: w && u && c === "center" ? "alert" : !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		solid: n,
		dim: w && u ? co[r ?? C?.appearance ?? "light"] : 0,
		appearance: r,
		adaptive: i,
		radius: N,
		overhang: 28,
		labelsInGlass: !1
	}), I = fe(D, P, y);
	if (q(() => {
		if (!T) return;
		let e = D.current, t = O.current;
		if (!e || !t) return;
		let n = x.open;
		if (n && C?.controllers && !C.error && !F) return;
		let r = c === "bottom", i = r ? e.offsetHeight + 40 : void 0, o = A.current ??= to(i, !r && pt(C)), s = ie(), l = !!(F && C && !C.error);
		ro(o, n, s, i);
		let u = l && !r && !s && !!C?.controllers, d = u ? aa(C, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, o.scale.value), s = o.shift.value, c = lo(o.alpha.value), d = lo(o.scrim.value);
			k.current && dt(C, k.current, { opacity: String(d) });
			let f = n && Math.abs(i - 1) < 5e-4 && Math.abs(s) < .05 && c >= .998;
			if (l && !r) {
				if (f) F?.setShapes([], "dialog");
				else {
					let t = F?.size.width || e.offsetWidth, n = F?.size.height || e.offsetHeight, r = t * i, o = n * i, l = (t - r) / 2, u = (n - o) / 2 + s;
					F?.setShapes([function(e, t, n) {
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
				dt(C, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), dt(C, t, {
					transform: f || u ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				});
			} else dt(C, e, {
				transform: f ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), dt(C, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = "");
		}, p = () => {
			d(), n ? (l && F?.setShapes([], "dialog"), dt(C, e, null), k.current && dt(C, k.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), dt(C, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), k.current && (k.current.style.opacity = "1")) : (A.current = null, E(!1));
		};
		if (r && !s && C?.controllers && !C.error && k.current) {
			let t = so(o, n), r = S(C, [{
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
				interrupt: (e) => oo(o, e),
				done: () => {
					io(o), p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), s) {
			p();
			return;
		}
		let m = performance.now(), h = m, g = mt(C, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = oo(o, t);
			return !r && (e - m) / 1e3 >= ha ? (io(o), f(), p(), !1) : (f(), !i || r && !n && no(o) ? (p(), !1) : !0);
		}, r);
		return () => {
			g(), d();
		};
	}, [
		x.open,
		T,
		C,
		F,
		a,
		c
	]), s(() => {
		if (x.open && !M.current) {
			M.current = !0;
			let e = document.activeElement;
			if (j.current = e instanceof HTMLElement ? e : null, h && D.current) {
				let e = D.current;
				(e.querySelector("[autofocus]") ?? fo(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!x.open && M.current) {
			M.current = !1;
			let e = D.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((x.trigger.current?.isConnected ? x.trigger.current : null) ?? (j.current?.isConnected ? j.current : null))?.focus({ preventScroll: !0 }), j.current = null;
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
	}, [x]), !T) return null;
	let z = (e) => {
		let t = D.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = fo(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ R("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": c,
		"data-contained": m ? "" : void 0,
		style: { pointerEvents: x.open ? void 0 : "none" },
		children: [/* @__PURE__ */ L("div", {
			ref: k,
			"data-lg-dialog-backdrop": "",
			"data-dim": u ? "" : void 0,
			style: { colorScheme: r ?? C?.appearance },
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				x.open && x.dismissible && e.target === e.currentTarget && x.setOpen(!1);
			}
		}), /* @__PURE__ */ L("div", {
			...b,
			ref: I,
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
			onKeyDown: $(z, v),
			children: /* @__PURE__ */ L(U, {
				value: F,
				children: /* @__PURE__ */ L("div", {
					ref: O,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ L(sn, {
						value: !0,
						children: _
					})
				})
			})
		})]
	});
}
function is({ id: e, children: t, ...n }) {
	let r = _o("GlassDialogTitle"), i = r.registerTitle;
	return q(() => i(), [i]), /* @__PURE__ */ L("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function as({ id: e, ...t }) {
	let n = _o("GlassDialogDescription"), r = n.registerDescription;
	return q(() => r(), [r]), /* @__PURE__ */ L("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function os({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ L("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function ss({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = _o("GlassDialogAction");
	return /* @__PURE__ */ L(tr, {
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
function cs({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ L(ss, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var ls = (e) => !!e && e !== "none";
function us(e) {
	return ls(e.transform) || ls(e.translate) || ls(e.rotate) || ls(e.scale) || ls(e.perspective) || ls(e.filter) || ls(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function ds(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (us(getComputedStyle(t))) return t;
	return null;
}
function fs(e) {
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
function ps(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/context-lift.ts
var ms = 1.15, hs = 16, gs = 16.3, _s = .2, ec = "cubic-bezier(.2,.9,.25,1)", tc = 380;
function nc(e, t, n, r = !1) {
	if (!(e.width > 0 && e.height > 0)) return null;
	let i = Math.min(ms, (n.width - 32) / e.width), a = e.width * i, o = e.height * i, s = o + gs + t.height;
	if (i < .8 || s > n.height - 32) return null;
	let c = Math.min(Math.max(e.x + (e.width - a) / 2, hs), n.width - hs - a), l = Math.min(Math.max(e.y + (e.height - o) / 2, hs), n.height - hs - s), u = n.width - hs - t.width, d = r || c > u ? c + a - t.width : c;
	return {
		item: {
			x: c,
			y: l,
			width: a,
			height: o
		},
		menu: {
			left: Math.min(Math.max(d, hs), Math.max(hs, u)),
			top: l + o + gs
		}
	};
}
var rc = [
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
function ic(e, t, n, r) {
	let i = e.ownerDocument, a = ie(), o = getComputedStyle(t).zIndex, s = i.createElement("div");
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
	for (let e of rc) c.style.setProperty(e, l.getPropertyValue(e));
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
		duration: a ? 0 : tc,
		easing: ec,
		fill: "forwards"
	}), f = d(s, [{ opacity: 0 }, { opacity: _s }]), p = d(c, [{ transform: "none" }, { transform: u }]);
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
var ac = .4, oc = .03125, sc = (e) => Math.min(1, Math.max(0, e)), cc = (e) => {
	let t = sc(e);
	return t * t * (3 - 2 * t);
};
function lc(e, { panel: t, side: n }, r, i) {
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
			alpha: sc(e * 2.5),
			rows: sc(e * 4)
		};
	}
	let s = ac + .6 * e, c = {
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
		alpha: sc(e * 2.2),
		rows: cc((e - .55) / .4)
	};
}
function uc(e, t, n) {
	e && (e.style.scale = String(1 - oc * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function dc({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, h = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, g = ra(), _ = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([hi(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = g.push(a, o, e), g.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(sc(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, y = (e) => i.current && lc(e, i.current, r, d), b = () => {
		h(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, S = performance.now(), C;
	if (n) {
		let t = S, n = sc(e.value), r = y(n);
		C = (a) => {
			let o = sc((a - t) / 84), s = O([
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
			return c && (c.style.scale = String(1 - n * oc * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (v(e, 0), b(), !1);
		}, C(t);
	} else {
		let t = () => {
			uc(c, l, e.value);
			let t = y(e.value);
			t && _(t);
		};
		C = (n) => {
			let r = x(e, Math.max(0, (n - S) / 1e3));
			return S = Math.max(S, n), t(), r || b(), r;
		}, t();
	}
	let w = mt(a, C);
	return () => {
		w(), h();
	};
}
// src/react/menu-slide.ts
var fc = 150, pc = 8;
function mc(e, t, n, r) {
	let i = !1, a = (e) => ({
		x: e.clientX,
		y: e.clientY
	}), o = (e) => {
		e.pointerId === t && (i ||= Math.hypot(e.clientX - n.x, e.clientY - n.y) > pc) && r.current?.(a(e));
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
function hc(e, t, n) {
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
			f(), r.current(), mc(l, o, {
				x: s,
				y: c
			}, t);
		}, fc), f = () => {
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
var gc = {
	dampingRatio: .75,
	response: .35
}, _c = {
	dampingRatio: .8,
	response: .49
}, el = 3, tl = -5, nl = 190, rl = n(null), il = n(null), al = (e) => {
	let t = o(rl);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function ol({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = me(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = f(null), v = f(!1), y = c(), b = a((e, t, n) => {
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
	return /* @__PURE__ */ L(rl, {
		value: x,
		children: r
	});
}
var sl = ol;
function cl({ ref: e, onClick: n, onKeyDown: r, onPointerDown: a, render: o, ...s }) {
	let c = al("GlassMenuTrigger"), l = hc(!pt(Z()) && !c.open && !s.disabled, c.rows, () => {
		c.pressed.current = !0, c.setOpen(!0, "panel");
	}), u = fe(c.trigger, e, ml(o)), d = {
		id: c.triggerId,
		"aria-haspopup": "menu",
		"aria-expanded": c.open,
		"aria-controls": c.open ? c.popupId : void 0,
		"data-lg-menu-open": c.open ? "" : void 0,
		onClick: $((e) => {
			e.defaultPrevented || (c.pressed.current = e.detail > 0, c.setOpen(!c.open, e.detail === 0 ? "first" : "panel"));
		}, n),
		onPointerDown: $(l, a),
		onKeyDown: $((e) => {
			(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), c.pressed.current = !1, c.setOpen(!0, e.key === "ArrowDown" ? "first" : "last"));
		}, r)
	};
	if (o && i(o)) {
		let { children: e, ...n } = s;
		return t(hl(o), {
			...ir(pl(o), {
				...n,
				...d
			}),
			ref: u
		}, e ?? pl(o).children);
	}
	let f = /* @__PURE__ */ L("span", {
		"data-lg-menu-face": "",
		children: s.children
	});
	return /* @__PURE__ */ R(er, {
		...s,
		...d,
		ref: u,
		specular: !1,
		"data-lg-face-proxied": c.faceHost ? "" : void 0,
		children: [f, c.faceHost && z(f, c.faceHost)]
	});
}
var ll = 725, ul = 400, dl = 150;
function fl({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = al("GlassContextMenuTrigger"), _ = fe(g.trigger, a, ml(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = V(), x = (e, t, n) => g.setOpen(!0, n, {
		x: e,
		y: t
	}), S = (e, t, n) => {
		x(t, n, "panel");
		let r = g.trigger.current;
		r && mc(r.ownerDocument, e, {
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
		onContextMenu: $((e) => {
			if (!C(e)) return;
			e.preventDefault();
			let t = v.current;
			y(), t ? S(t.id, t.x, t.y) : x(e.clientX, e.clientY, "panel");
		}, c),
		onKeyDown: $((e) => {
			if (!n && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey)) {
				e.preventDefault();
				let t = e.target.getBoundingClientRect();
				x(t.left + Math.min(16, t.width / 2), t.top + Math.min(16, t.height / 2), "first");
			}
		}, l),
		onPointerDown: $((e) => {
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
				}, ll)
			};
		}, u),
		onPointerMove: $((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= dl ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: $((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= ul && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: $(y, m)
	};
	return e && i(e) ? t(hl(e), {
		...ir(pl(e), {
			...h,
			...w
		}),
		ref: _
	}, o ?? pl(e).children) : /* @__PURE__ */ L("div", {
		...h,
		...w,
		ref: _,
		children: o
	});
}
var pl = (e) => e.props, ml = (e) => e && i(e) ? pl(e).ref : void 0, hl = (e) => e, gl = "[data-lg-menu-item]:not([aria-disabled=true])", _l = 150, eu = 600, tu = 27, nu = 20, ru = 2.3, iu = 15, au = 10, ou = 6;
function su(e, t, n) {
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
function cu(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var lu = 6;
function uu(e, t, n, r, i, a, o, s = fs(null), c = 8) {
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
function du(e) {
	return /* @__PURE__ */ L(pu, { ...e });
}
var fu = n(null);
function pu(e) {
	let t = al("GlassMenuPopup"), n = o(H), r = o(fu), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? z(/* @__PURE__ */ L(W, {
		value: null,
		children: /* @__PURE__ */ L(fu, {
			value: s,
			children: /* @__PURE__ */ L(mu, { ...a })
		})
	}), s) : null;
}
function mu({ side: e = "bottom", align: t, offset: n, alignOffset: r, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: m = 532, width: h, style: g, children: _, onKeyDown: S, onPointerMove: w, onPointerLeave: T, ref: E, role: D = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let M = al("GlassMenuPopup"), N = Z(), P = pt(N), F = P && !M.sub && !M.point && !k && !A, z = A || P && !M.sub && !M.point, B = !P && !M.sub && !M.point && !k, V = t ?? (B ? "center" : "start"), ee = n ?? (F ? el : 0), H = r ?? (F ? tl : P && k && !M.sub ? -6 : 0), W = f(null), [G, K] = p(M.open), [ne, J] = p(null), re = f(M.open);
	q(() => {
		re.current = M.open;
	}, [M.open]);
	let Y = f(null), X = f(null), ae = f(void 0), oe = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(ae.current), []);
	let [se, Q] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), le = se.open, ue = a((e, t = !1) => Q((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), de = d(() => ({
		openSub: M.open ? le : null,
		swapped: se.swapped,
		closing: !M.open,
		setOpenSub: ue
	}), [
		le,
		se.swapped,
		ue,
		M.open
	]), pe = (e) => [...e.querySelectorAll(gl)].filter((t) => t.closest("[data-lg-menu-popup]") === e), me = f(b());
	M.open && !G && K(!0);
	let he = f(null), ge = f(null), _e = f(null), [et, tt] = p({
		up: !1,
		down: !1
	}), nt = a(() => {
		let e = he.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		tt((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), rt = M.setFaceHost, it = a((e) => {
		_e.current = e, rt(e);
	}, [rt]), at = f(null), ot = f(null), st = f(null), ct = f(!1), { ref: lt, surface: ut } = ce({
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
	}), dt = fe(W, lt, E), ft = f(void 0), ht = a(() => {
		let e = M.trigger.current;
		return B && e?.closest("[data-lg-split]") || e;
	}, [B, M.trigger]), gt = !P && !M.sub && !!M.point, _t = f(null), en = a(() => {
		let r = W.current, i = he.current;
		if (!r || !i) return;
		let a = ht(), o = M.sub ? null : M.point;
		ft.current === void 0 && (ft.current = ds(r));
		let s = fs(ft.current), c = null;
		if (o ? c = ps(s, {
			left: o.x,
			top: o.y,
			width: 0,
			height: 0
		}) : a && (c = ps(s, a.getBoundingClientRect())), !c) return;
		let l = M.stacked ? a?.closest("[data-lg-menu-popup]") : null;
		if (l && a) {
			let e = a.closest("[data-lg-menu-content]"), t = e && a.offsetParent === e ? l.offsetTop + a.offsetTop - e.scrollTop : c.y;
			c = {
				...c,
				x: l.offsetLeft,
				width: l.offsetWidth,
				y: t - (P ? au : iu)
			}, r.style.width = `${c.width}px`;
		} else if (M.sub && a) {
			let e = a.closest("[data-lg-menu-popup]");
			if (e) {
				let t = ps(s, e.getBoundingClientRect()), n = cu(a, e);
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
		}, d = P ? ou : B ? Math.max(8, Math.min(tu, (s.width - u.width) / 2)) : 8, f = getComputedStyle(r).direction === "rtl", p = c.x + c.width / 2 - s.width / 2, h = uu(c, u, l ? "bottom" : e, o || l ? "start" : B && !t ? Math.abs(p) <= nu ? "center" : p < 0 ? "start" : "end" : f && (e === "bottom" || e === "top") && V !== "center" ? V === "start" ? "end" : "start" : V, o || l ? 0 : ee, l ? 0 : M.sub ? H - lu : H, M.sub && !l || z && !k ? "beside" : "over", s, d);
		if (M.sub && (r.style.transformOrigin = l ? "50% 0%" : h.side === "left" ? "100% 0%" : "0% 0%"), gt && !_t.current && a) {
			let e = ps(s, a.getBoundingClientRect()), t = nc(e, u, s, f);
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
				!ct.current && i.scrollHeight > h.maxHeight && (ct.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - h.maxHeight, e.offsetTop + e.offsetHeight / 2 - h.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t, r = s.height - d - h.maxHeight;
				v = Math.min(Math.max(d, n), r), P && n > r && c.y - h.maxHeight >= d ? v = c.y - h.maxHeight : P && n < d && c.y <= r && (v = Math.max(d, c.y));
			}
		} else F && n === void 0 && h.side === "top" ? v += el : B && n === void 0 && M.pressed.current && (v = Math.min(Math.max(d, v + (h.side === "top" ? ru : -2.3)), s.height - d - h.maxHeight));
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
		at.current = {
			panel: b,
			button: x,
			side: h.side
		}, !M.sub && !o && !z && a && _i(_e.current, at.current.button, a), nt();
	}, [
		M.sub,
		M.stacked,
		ht,
		M.point,
		gt,
		e,
		V,
		ee,
		H,
		m,
		k,
		z,
		P,
		B,
		t,
		F,
		n,
		nt
	]), tn = o(te);
	q(() => {
		let e = W.current;
		if (G && tn && e && !M.point) return tn.add(e), () => {
			tn.delete(e);
		};
	}, [
		G,
		tn,
		M.point
	]), q(() => {
		if (!G) return;
		ft.current = void 0, en();
		let e = 0, t = (t) => {
			e || t?.target === he.current || t && C(t) || (e = requestAnimationFrame(() => {
				e = 0, en();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (he.current && n.observe(he.current), M.trigger.current && n.observe(M.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		G,
		en,
		M.trigger
	]);
	let nn = f(null);
	q(() => {
		let e = _t.current, t = M.trigger.current;
		if (G && gt && e && t && W.current) return nn.current = ic(t, W.current, e.from, e.item), () => {
			nn.current?.remove(), nn.current = null, _t.current = null;
		};
	}, [
		G,
		gt,
		M.point,
		M.trigger
	]), q(() => {
		M.open || nn.current?.drop();
	}, [M.open]);
	let rn = f(c);
	q(() => {
		rn.current = c;
	}, [c]), q(() => {
		if (M.sub || !G) return;
		let e = W.current, t = ge.current, n = he.current, r = ht();
		if (!e || !r || !t || !n) return;
		let i = M.open, a = M.point;
		if (i && a !== st.current && (ot.current = null, J(null), ue(null)), st.current = a, P && i && (e.style.opacity = ""), P && !i && !ie() && !N?.error) {
			let t = null;
			return mt(N, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / nl);
				return e.style.opacity = String(r * r), r > 0 || (ot.current = null, K(!1), !1);
			});
		}
		let o = ot.current ??= ai();
		return sa({
			immediate: P,
			state: o,
			opening: i,
			geometry: at,
			trigger: r,
			mask: t,
			inner: n,
			proxy: _e,
			scene: N,
			surface: ut,
			radius: u,
			replace: !a && !z,
			popupTint: rn,
			onClosed() {
				ot.current = null, K(!1);
			}
		});
	}, [
		M.open,
		M.sub,
		ht,
		M.point,
		G,
		N,
		u,
		ut,
		en,
		D,
		ue,
		z,
		P
	]), q(() => {
		if (M.sub) return;
		let e = ht();
		return () => {
			e && gi(e);
		};
	}, [
		M.sub,
		ht,
		G
	]), q(() => {
		let e = M.trigger.current;
		if (G && M.stacked && e && N?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		M.stacked,
		M.trigger,
		G,
		N
	]), q(() => {
		if (!M.sub || !G || M.open && N?.controllers && !N.error && !ut) return;
		let e = W.current;
		if (!e) return;
		let t = +!!M.open, n = M.stacked ? {
			dampingRatio: .86,
			response: M.open ? .4 : .25
		} : M.open ? gc : _c, r = me.current, i = M.stacked && M.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (N?.controllers && !N.error && ut && ge.current) {
			let e = !!M.dismissing && !M.open;
			if (!ie() && (e || !M.instant)) return e || y(r, t, n), dc({
				state: r,
				opening: M.open,
				dismissing: e,
				stacked: !!M.stacked,
				geometry: at,
				scene: N,
				surface: ut,
				mask: ge.current,
				parent: i,
				labels: a,
				row: M.stacked ? M.trigger.current : null,
				radius: u,
				onClosed: () => K(!1)
			});
		}
		let s = performance.now();
		if (M.dismissing && i && a && !ie() && !N?.error) {
			let t = s, n = Math.max(0, Math.min(1, r.value)), c = e.style.transformOrigin;
			e.style.transformOrigin = "50% 30%";
			let l = (t) => {
				let r = O([
					.22,
					.62,
					.34,
					1
				], t);
				e.style.opacity = String(Math.min(1, n * 4) * (1 - r)), e.style.transform = `translateY(${-10 * r}px) scale(${1 - .16 * r})`, a.style.opacity = String((1 - n * .5) * (1 - t)), i.style.scale = String(1 - n * .03125 * (1 - t));
			};
			l(0);
			let u = mt(N, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (v(r, 0), K(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = at.current;
			if (M.stacked && n && ge.current) {
				uc(i, a, t);
				let { box: r, alpha: o } = lc(t, n, !0, u);
				ut?.setShapes([hi(r, u, 0, o)], "stack"), ge.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = ac + (1 - ac) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), ge.current && (ge.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (ie() || M.instant || N?.error || P && !M.stacked) {
			v(r, t), c(), o(), M.open && (ut?.setShapes([], "stack"), ge.current && (ge.current.style.clipPath = "")), M.open || K(!1);
			return;
		}
		y(r, t, n);
		let l = (e) => {
			let t = x(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), M.open && M.stacked && ut?.setShapes([], "stack"), M.open || K(!1), !1);
		};
		c();
		let d = mt(N, l, !0);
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
		G,
		N,
		ut,
		u
	]);
	let an = M.open && se.stacked, on = a((e) => {
		if (!e) return;
		W.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = he.current;
		if (t) {
			let n = e.offsetTop - lu, r = e.offsetTop + e.offsetHeight + lu;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		J(e);
	}, []), { rows: sn, sub: cn } = M;
	if (q(() => {
		if (cn || !M.open) return;
		let e = (e) => {
			let t = W.current, n = t?.getRootNode(), r = e && (n instanceof Document || n instanceof ShadowRoot) ? n.elementFromPoint(e.x, e.y)?.closest(gl) : null, i = r && r.closest("[data-lg-menu-popup]") === t ? r : null;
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
		let e = W.current;
		if (!e) return;
		let t = () => pe(e), n = M.focusOnOpen.current;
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
		M.open || (ct.current = !1, clearTimeout(ae.current), ae.current = void 0, Y.current = null, X.current = null, oe.current = {
			text: "",
			at: 0
		}, J(null), ue(null));
	}, [M.open, ue]), !G) return null;
	let ln = (e) => {
		let t = W.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = pe(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			on(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
		} else {
			switch (he.current?.hasAttribute("data-lg-upward") ? e.key === "ArrowDown" ? "ArrowUp" : e.key === "ArrowUp" ? "ArrowDown" : e.key : e.key) {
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
					let t = performance.now(), i = oe.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > eu || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), on(c));
					return;
				}
			}
			e.preventDefault(), on(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ L("div", {
		...j,
		ref: dt,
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
			transformOrigin: M.sub ? void 0 : V === "end" ? "100% 0%" : V === "center" ? "50% 0%" : "0% 0%",
			width: h,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			...g
		},
		onKeyDown: $(ln, S),
		onPointerMove: $((e) => {
			if (!M.open || an || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = X.current;
			X.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== W.current) {
				clearTimeout(ae.current), ae.current = void 0, Y.current = null;
				return;
			}
			let i = r?.closest(gl) ?? null;
			if (!i && !le && J(null), !i || i === ne) {
				i === ne && (clearTimeout(ae.current), ae.current = void 0, Y.current = null);
				return;
			}
			if (Y.current === i) return;
			let a = () => {
				if (ae.current = void 0, Y.current = null, !re.current) return;
				W.current?.setAttribute("data-lg-pointer", ""), J(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== le && ue(e);
			};
			clearTimeout(ae.current), ae.current = void 0, Y.current = null;
			let o = W.current?.getRootNode(), s = le !== null && i.dataset.lgSubmenu !== le && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${le}-popup`) : null;
			s && n && su(n, t, s.getBoundingClientRect()) ? (Y.current = i, ae.current = window.setTimeout(a, _l)) : a();
		}, w),
		onPointerLeave: $(() => {
			clearTimeout(ae.current), ae.current = void 0, Y.current = null, le === null && M.open && W.current?.matches(":focus-within") !== !1 && (J(null), W.current?.focus({ preventScroll: !0 }));
		}, T),
		children: /* @__PURE__ */ L(U, {
			value: ut,
			children: /* @__PURE__ */ R(il, {
				value: de,
				children: [!M.sub && !M.point && !z && !(!N || N.error) && /* @__PURE__ */ L("div", {
					ref: it,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ R("div", {
					ref: ge,
					inert: an,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						et.up && /* @__PURE__ */ L("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => he.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ L("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ L("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ R("div", {
							ref: he,
							"data-lg-menu-content": "",
							"data-scroll-top": et.up ? "" : void 0,
							"data-scroll-bottom": et.down ? "" : void 0,
							onScroll: nt,
							children: [
								/* @__PURE__ */ L(hu, { target: an || !M.open ? null : ne }),
								M.stacked && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => M.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), M.setOpen(!1, "trigger"));
									},
									children: [M.back, /* @__PURE__ */ L("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ L("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ L(td, {})] }),
								_
							]
						}),
						et.down && /* @__PURE__ */ L("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => he.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ L("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ L("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function hu({ target: e }) {
	return q(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function gu({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = al("GlassMenuItem"), S = rr(r, "row"), C = f(null), w = fe(C, y, ml(h)), T = () => {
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
		onClick: $((e) => {
			r ? e.preventDefault() : e.defaultPrevented || T();
		}, r ? void 0 : _),
		onKeyDown: $((e) => {
			e.defaultPrevented || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), C.current?.click());
		}, r ? void 0 : v)
	}, D = /* @__PURE__ */ R(I, { children: [
		a !== void 0 && /* @__PURE__ */ L("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: a
		}),
		/* @__PURE__ */ R("span", {
			"data-lg-menu-label": "",
			children: [g, o != null && /* @__PURE__ */ L("span", {
				"data-lg-menu-subtitle": "",
				children: o
			})]
		}),
		c !== void 0 && /* @__PURE__ */ L("span", {
			"data-lg-menu-detail": "",
			children: c
		}),
		l !== "menuitem" && /* @__PURE__ */ L("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: u && /* @__PURE__ */ L("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (h && i(h)) {
		let e = ir(pl(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(hl(h), {
			...e,
			ref: w
		}, D);
	}
	return /* @__PURE__ */ L("div", {
		...b,
		...E,
		ref: w,
		children: D
	});
}
function _u(e) {
	return /* @__PURE__ */ L("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function ed(e) {
	return /* @__PURE__ */ L("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function td(e) {
	return /* @__PURE__ */ L("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function nd({ onOpenChange: t, presentation: n, children: r, ...l }) {
	let u = al("GlassMenuSubmenu"), p = Z(), m = n ?? (pt(p) ? "side" : "stack"), h = o(il), g = c(), _ = f(t);
	q(() => {
		_.current = t;
	}, [t]);
	let v = f(null), y = f(null), b = h?.openSub === g, x = m === "stack", S = e.toArray(r).find((e) => i(e) && e.type === rd)?.props, C = f(!1);
	q(() => {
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
		back: /* @__PURE__ */ R(I, { children: [S?.icon && /* @__PURE__ */ L("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: S.icon
		}), /* @__PURE__ */ L("span", {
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
	return /* @__PURE__ */ L("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ L(rl, {
			value: E,
			children: r
		})
	});
}
function rd({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = al("GlassMenuSubmenuTrigger"), m = rr(i, "row"), h = fe(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ R("div", {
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
		onClick: $((e) => {
			!i && !e.defaultPrevented && p.setOpen(!p.open, p.stacked ? "panel" : "none");
		}, i ? void 0 : u),
		onKeyDown: $((e) => {
			if (i || e.defaultPrevented) return;
			let t = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			(e.key === t || e.key === "Enter" || e.key === " ") && (e.preventDefault(), p.setOpen(!0, "first"));
		}, i ? void 0 : d),
		children: [
			e !== void 0 && /* @__PURE__ */ L("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ R("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ L("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ L("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ L("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ L("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function id({ side: e = "right", offset: t = -5, ...n }) {
	return /* @__PURE__ */ L(du, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var ad = .16, od = (e) => Math.min(1, Math.max(0, e)), sd = (e, t) => Math.max(.01, t + (1 - t) * e), cd = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function ld(e, { panel: t, button: n }, r, i, a = !1) {
	let o = sd(e, ad), s = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, c = Math.min(r, t.width / 2, t.height / 2), l = i ? la(t, r, n) : null;
	return fa(t, [
		c,
		c,
		c,
		c
	], l, a).map((t) => ({
		...t,
		rect: cd(t.rect, s, o),
		radii: t.radii.map((e) => e * o),
		merge: t.merge * o,
		alpha: od(e * 2)
	}));
}
var ud = (e) => {
	let t = od((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function dd({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = Z(), g = !pt(h), _ = e && !p && !!h?.controllers && !h.error, v = !p && pt(h), y = f(null), b = f(null);
	q(() => {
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? ld(1, e, u, !0, g) : [], "callout"), y.current?.(), y.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
	}, [
		c,
		s,
		l,
		r,
		u,
		d,
		g
	]), S = f(x);
	q(() => {
		S.current = x;
	}), q(() => {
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
			if (y.current ??= aa(h, c.element), l.current = ld(e, n, u, d, g), c.setShapes(l.current, "callout"), t) {
				let t = b.current ??= ra();
				a = t.push(h, c, e), t.visible || (a = e);
			} else b.current = null;
		}
		if (a === void 0) return;
		let o = sd(a, ad), f = ld(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(ud(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	pr(t, !1, (e) => {
		let t = n.current;
		if (!t) return;
		if (_) {
			C(e);
			return;
		}
		let r = s.current;
		if (v) {
			dt(h, t, {
				transform: e < .5 / 255 || e === 1 ? "" : `scale(${e})`,
				opacity: String(od(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${sd(e, ad)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = sd(e, t.width / (n.width || 1)), o = sd(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = od(e * (p ? 5 : 2));
		i.current && dt(h, i.current, { opacity: String(od((e - .3) * 2)) }), dt(h, t, {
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
var fd = es, pd = ts, md = cs, hd = is;
function gd(e) {
	return /* @__PURE__ */ L(_d, { ...e });
}
function _d({ container: e, ...t }) {
	let n = o(H), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? z(/* @__PURE__ */ L(W, {
		value: null,
		children: /* @__PURE__ */ L(ef, { ...t })
	}), r) : null;
}
function ef({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a, material: c, tint: l, appearance: u, adaptive: d, width: m = 300, maxHeight: h = 1e400, autoFocus: g = !0, keepMounted: _ = !1, ref: S, style: w, children: T, onPointerDownCapture: E, onFocusCapture: D, onKeyDown: O, inset: k, ...A }) {
	let j = k?.along ?? 0, M = k?.margin ?? 8, N = _o("GlassPopoverPopup"), P = o(H)?.scene ?? null, F = a ?? (pt(P) ? 24 : 34), { open: I, trigger: z, dismissible: B, setOpen: V } = N, [ee, W] = p(I), [G, K] = p(null), ne = f(null), J = f(null), re = f(null), Y = i && !!P && !P.error, X = f(null), Z = f(null), ae = f(null), oe = f(null), se = fe(oe, N.setFaceHost), { merged: ce, surface: Q } = ma({
		pointAt: r && !i ? G : null,
		radius: F,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: fe(ne, S),
		held: ae,
		floating: k ? !0 : "popover"
	}), [le] = p(() => /* @__PURE__ */ new Set()), [ue] = p(() => ({
		x: b(),
		y: b()
	})), de = f(/* @__PURE__ */ new WeakSet()), pe = f(!1);
	return I && !ee && W(!0), cn(I && !k), q(() => {
		if (!ee) return;
		let a = z.current, o = ne.current, s = re.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		K(a), Y && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = ue, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", g = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), P?.controllers && (r || i || p.has(e)) && (P.glide(e, { translate: m(r, i) }, r || i ? mn(`${l.target}:${u.target}`, () => pn([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, _ = () => {
			let e = l.value - d, t = u.value - f, n = P?.controllers && l.active ? l.value - l.target : 0, r = P?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, g(o, l.value, u.value, n, r);
				for (let i of le) {
					let a = p.get(i);
					g(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, b = ds(o), S = !0, w, T = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && w && f.left === w.left && f.top === w.top && f.width === w.width && f.height === w.height) return;
			if (w = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = fs(b), m = ps(p, f), g = p.height - m.y - m.height, x = m.y - 13 - 8 >= Math.min(h, c.offsetHeight), C = e === "auto" ? pt(P) ? m.y > g ? "top" : "bottom" : x ? "top" : "bottom" : e, T = getComputedStyle(o).direction === "rtl" && (C === "top" || C === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, E = n ?? (i ? 0 : r ? pt(P) ? 14 : 13 : 6), D = Math.min(h, c.offsetHeight), O = {
				width: o.offsetWidth,
				height: D
			}, k = i ? "over" : "beside", A = uu(m, O, C, T, E, j, k, p, M);
			if (!i && (A.side === "left" || A.side === "right") && (A.side === "left" ? m.x : p.width - m.x - m.width) - E - 8 < O.width && (A = uu(m, O, "bottom", T, E, 0, k, p)), !i && (A.side === "top" || A.side === "bottom")) {
				let e = (A.side === "top" ? m.y : g) - E - 8;
				e < D && (A = uu(m, {
					...O,
					height: Math.max(0, e)
				}, A.side, T, E, 0, k, p));
			}
			let N = Math.round(A.left), F = Math.round(A.top), I = m.x + m.width / 2 - N, L = m.y + m.height / 2 - F;
			X.current = {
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
			}, o.style.transformOrigin = i && !Y ? "0px 0px" : `${I}px ${L}px`;
			let R = S && o.style.left !== "" && !ie();
			for (let [e, t] of [[l, N], [u, F]]) R ? e.target !== t && y(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !S && e.active ? (e.value += t - e.target, e.target = t) : v(e, t);
			S = !1, _(), o.dataset.side !== A.side && (o.dataset.side = A.side), s.style.maxHeight = A.maxHeight + "px";
		};
		T();
		let E = performance.now(), D = l.active || u.active ? aa(P, o) : void 0, O = l.active || u.active ? mt(P, (e) => {
			let t = Math.max(0, e - E) / 1e3;
			return E = Math.max(E, e), x(l, t), x(u, t), _(), l.active || u.active ? !0 : (D?.(), !1);
		}, !0) : void 0, k = P?.animate(() => (P.layoutChanged && T(!0), !1), { movesLayout: !1 }), A = () => T(), N = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		N?.observe(a), N?.observe(o), N?.observe(c);
		let F = (e) => {
			C(e) || e.target instanceof Node && o.contains(e.target) || T();
		};
		return window.addEventListener("scroll", F, !0), window.addEventListener("resize", A), () => {
			O?.(), D?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", P?.glide(e, { translate: "" });
			N?.disconnect(), window.removeEventListener("scroll", F, !0), window.removeEventListener("resize", A), Y && (gi(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		P,
		ee,
		z,
		t,
		e,
		n,
		r,
		i,
		Y,
		h,
		m,
		j,
		M,
		ue,
		le
	]), q(() => {
		let e = ne.current, t = J.current, n = re.current, r = z.current;
		if (!ee || !e || !t || !n || !r) return;
		if (!Y) {
			Z.current && (Q?.setShapes([], "morph"), Z.current = null, dt(P, t, null), dt(P, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = I && pe.current && !Z.current;
		return dt(P, e, null), dt(P, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", sa({
			state: Z.current ??= ai(),
			opening: I,
			geometry: X,
			trigger: r,
			mask: t,
			inner: n,
			proxy: oe,
			scene: P,
			surface: Q,
			radius: F,
			replace: !0,
			immediate: i,
			onClosed() {
				Z.current = null, W(!1);
			}
		});
	}, [
		I,
		ee,
		z,
		Y,
		P,
		Q,
		F
	]), dd({
		enabled: ee && !Y,
		open: I,
		panel: ne,
		mask: J,
		inner: re,
		trigger: z,
		geometry: X,
		surface: Q,
		held: ae,
		radius: F,
		arrow: r,
		replace: i,
		onClosed: () => W(!1)
	}), q(() => {
		let e = ne.current;
		I && !pe.current && g && e && (fo(e)[0] ?? e).focus({ preventScroll: !0 }), !I && pe.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && z.current?.focus({ preventScroll: !0 }), pe.current = I;
	}, [
		I,
		g,
		z
	]), s(() => {
		if (!I || !B) return;
		let e = (e) => {
			!(e.target instanceof Node) || de.current.has(e) || z.current?.contains(e.target) || ne.current?.contains(e.target) || V(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), V(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		I,
		B,
		V,
		z
	]), !ee && !_ ? null : /* @__PURE__ */ L("div", {
		...A,
		ref: ce,
		role: N.role,
		id: N.popupId,
		"aria-labelledby": A["aria-labelledby"] ?? (!A["aria-label"] && N.hasTitle ? N.titleId : void 0),
		tabIndex: -1,
		inert: !I,
		hidden: !ee || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: F,
			...w
		},
		onKeyDown: (e) => {
			O?.(e), I && B && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), V(!1));
		},
		onPointerDownCapture: (e) => {
			de.current.add(e.nativeEvent), E?.(e);
		},
		onFocusCapture: (e) => {
			de.current.add(e.nativeEvent), D?.(e);
		},
		children: /* @__PURE__ */ R(U, {
			value: Q,
			children: [Y && /* @__PURE__ */ L("div", {
				ref: se,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ L(te, {
				value: le,
				children: /* @__PURE__ */ L("div", {
					"data-lg-popover-clip": "",
					ref: J,
					children: /* @__PURE__ */ L("div", {
						"data-lg-popover-scroll": "",
						ref: re,
						children: /* @__PURE__ */ L("div", {
							"data-lg-popover-content": "",
							children: /* @__PURE__ */ L(sn, {
								value: !0,
								children: T
							})
						})
					})
				})
			})]
		})
	});
}
// src/react/action-sheet.tsx
var tf = es, nf = ts, rf = is, af = as;
function of({ radius: e, width: t, children: n, ...r }) {
	let i = _o("GlassActionSheetPopup"), a = pt(Z()), [o, s] = p(!0);
	if (q(() => {
		i.open && s(!!i.trigger.current);
	}, [i.open, i.trigger]), !a && o) {
		let { solid: i, lowerRadius: a, backdrop: o, contained: s, ...c } = r;
		return /* @__PURE__ */ L(gd, {
			...c,
			"data-lg-action-sheet": "",
			radius: e,
			width: t ?? 240,
			children: n
		});
	}
	return /* @__PURE__ */ L(ns, {
		...r,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e ?? 30,
		width: t ?? 380,
		children: n
	});
}
function sf({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ L(ss, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/edit-menu.tsx
var cf = 15, lf = 16, uf = n(null);
function df({ open: e, ...t }) {
	let n = o(H)?.root ?? (typeof document > "u" ? null : document.body);
	return !e || !n ? null : z(/* @__PURE__ */ L(W, {
		value: null,
		children: /* @__PURE__ */ L(ff, { ...t })
	}), n);
}
function ff({ onOpenChange: e, at: t, ref: n, style: r, children: i, ...a }) {
	let [o, c] = p(null), l = fe(c, n), u = f(e);
	q(() => {
		u.current = e;
	});
	let { x: d, y: m, width: h = 0, height: g = 0 } = t;
	return q(() => {
		if (!o) return;
		let e = fs(ds(o)), t = ps(e, {
			left: d,
			top: m,
			width: h,
			height: g
		}), n = t.x + t.width / 2 - o.offsetWidth / 2, r = t.y - cf - o.offsetHeight;
		o.style.left = `${Math.max(lf, Math.min(n, e.width - lf - o.offsetWidth))}px`, o.style.top = `${r >= lf ? r : t.y + t.height + cf}px`;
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
	}, [o]), /* @__PURE__ */ L(ar, {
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
		children: /* @__PURE__ */ L(uf, {
			value: () => e?.(!1),
			children: i
		})
	});
}
function pf({ onSelect: e, onClick: t, onPointerDown: n, ...r }) {
	let i = o(uf);
	return /* @__PURE__ */ L(tr, {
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
var mf = 32, hf = 6, gf = 60, _f = 120, ep = (e, t) => (e % t + t) % t;
function tp({ label: e, count: t, value: n, onValueChange: r, text: i, round: a, radius: o, style: s }) {
	let c = a ? gf : 1, l = (a ? Math.floor(c / 2) * t : 0) + n, [u, d] = p(l), m = f(null), h = f(void 0), g = f(!1), _ = o * 2, v = () => {
		let e = m.current;
		if (e) for (let t of e.querySelectorAll("[data-lg-wheel-row]")) {
			let n = Number(t.dataset.index) * mf - e.scrollTop, r = n / o, i = Math.abs(r) < 1.5;
			if (t.style.visibility = i ? "" : "hidden", !i) continue;
			let a = Math.max(0, 1 - Math.abs(n) / mf), s = .92 + .08 * a;
			t.style.transform = `translateY(${o * Math.sin(r) - n}px) scale(${s},${s * Math.cos(r)})`, t.style.opacity = String(a > .5 ? 1 : .42 * Math.cos(r));
		}
	};
	q(() => {
		let e = m.current;
		e && ((ep(Math.round(e.scrollTop / mf), t) !== n || e.scrollTop === 0) && (e.scrollTop = l * mf), d(Math.round(e.scrollTop / mf)));
	}, [
		n,
		t,
		l
	]), q(v), q(() => () => window.clearTimeout(h.current), []);
	let y = t * c - 1, b = (e) => m.current?.scrollTo({
		top: e * mf,
		behavior: ie() ? "auto" : "smooth"
	}), x = () => {
		window.clearTimeout(h.current), h.current = window.setTimeout(() => {
			let e = m.current;
			if (!e || g.current) return;
			let i = Math.min(y, Math.max(0, Math.round(e.scrollTop / mf)));
			if (Math.abs(e.scrollTop - i * mf) > .75) return b(i);
			let o = ep(i, t);
			a && (e.scrollTop = (Math.floor(c / 2) * t + o) * mf), o !== n && r(o);
		}, _f);
	}, S = () => {
		let e = m.current;
		e && (d(Math.round(e.scrollTop / mf)), v(), x());
	}, C = (e) => {
		g.current = e, e || x();
	}, w = (e) => {
		let i = a ? ep(n + e, t) : Math.min(t - 1, Math.max(0, n + e));
		i !== n && r(i);
	}, T = Math.max(0, u - hf), E = Array.from({ length: Math.max(0, Math.min(y, u + hf) - T + 1) }, (e, t) => T + t);
	return /* @__PURE__ */ L("div", {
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
		children: /* @__PURE__ */ L("div", {
			"aria-hidden": "true",
			style: {
				position: "relative",
				height: (y + 1) * mf + _ - mf
			},
			children: E.map((e) => /* @__PURE__ */ L("div", {
				"data-lg-wheel-row": "",
				"data-index": e,
				style: {
					top: e * mf + (_ - mf) / 2,
					height: mf,
					lineHeight: `${mf}px`
				},
				onClick: () => b(e),
				children: i(ep(e, t))
			}, e))
		})
	});
}
// src/react/date-picker.tsx
var np = (e, t) => new Date(e, t + 1, 0).getDate(), rp = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), ip = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function ap(e) {
	try {
		let t = new Intl.Locale(e ?? new Intl.DateTimeFormat().resolvedOptions().locale);
		return ((t.getWeekInfo?.() ?? t.weekInfo)?.firstDay ?? 7) % 7;
	} catch {
		return 0;
	}
}
function op(e, t, n) {
	let r = (new Date(e, t, 1).getDay() - n + 7) % 7, i = [...Array.from({ length: r }, () => null), ...Array.from({ length: np(e, t) }, (e, t) => t + 1)];
	for (; i.length % 7;) i.push(null);
	return Array.from({ length: i.length / 7 }, (e, t) => i.slice(t * 7, t * 7 + 7));
}
function sp(e) {
	let [t, n] = p(!1);
	return /* @__PURE__ */ L(es, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ L(cp, { ...e })
	});
}
function cp({ value: e, defaultValue: t, onValueChange: n, mode: r = "date", min: i, max: a, locale: o, disabled: s, name: c, material: l, appearance: u, ref: f, ...m }) {
	let h = _o("GlassDatePicker"), g = V(), [_] = p(() => t ?? /* @__PURE__ */ new Date()), [v, y] = me(e, _, (e) => {
		n?.(e), g?.("selection");
	}), [b, x] = p(r === "time" ? "time" : "date"), S = fe(h.trigger, f), C = d(() => ({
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
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		role: "group",
		...m,
		ref: S,
		"data-lg-date-picker": "",
		children: [T.map((e) => /* @__PURE__ */ L("button", {
			type: "button",
			disabled: s,
			"aria-haspopup": "dialog",
			"aria-expanded": h.open && b === e,
			onClick: () => {
				h.setOpen(!(h.open && b === e)), x(e);
			},
			children: /* @__PURE__ */ L("span", {
				suppressHydrationWarning: !0,
				children: C[e].format(v)
			})
		}, e)), c && /* @__PURE__ */ L("input", {
			type: "hidden",
			name: c,
			value: v.toISOString(),
			suppressHydrationWarning: !0
		})]
	}), /* @__PURE__ */ L(_d, {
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
		children: b === "date" ? /* @__PURE__ */ L(up, {
			date: v,
			pick: w,
			min: i,
			max: a,
			locale: o
		}) : /* @__PURE__ */ L(dp, {
			date: v,
			pick: w,
			locale: o,
			format: C.time
		})
	})] });
}
var lp = ({ d: e, size: t }) => /* @__PURE__ */ L("svg", {
	viewBox: "0 0 24 24",
	width: t,
	height: t,
	fill: "none",
	stroke: "currentColor",
	"aria-hidden": "true",
	children: /* @__PURE__ */ L("path", {
		d: e,
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
});
function up({ date: e, pick: t, min: n, max: r, locale: i }) {
	let [a, o] = p({
		year: e.getFullYear(),
		month: e.getMonth()
	}), [s, c] = p(!1), l = f(null), u = f(!1), { year: m, month: h } = a, g = d(() => {
		let e = (e) => new Intl.DateTimeFormat(i, e), t = ap(i), n = e({ weekday: "short" }), r = e({ weekday: "long" }), a = e({ month: "long" });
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
	}, [i]), _ = (t, n = h, r = m) => new Date(r, n, t, e.getHours(), e.getMinutes(), e.getSeconds()), v = (e) => (!n || ip(e) >= ip(n)) && (!r || ip(e) <= ip(r)), y = (e) => {
		let t = new Date(m, h + e, 1);
		o({
			year: t.getFullYear(),
			month: t.getMonth()
		});
	};
	q(() => {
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
	}, x = /* @__PURE__ */ new Date(), S = op(m, h, g.first), C = e.getFullYear() === m && e.getMonth() === h;
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		"data-lg-calendar-head": "",
		children: [/* @__PURE__ */ R("button", {
			type: "button",
			"data-lg-calendar-title": "",
			"aria-expanded": s,
			onClick: () => c(!s),
			children: [/* @__PURE__ */ L("span", {
				"aria-live": "polite",
				children: g.title.format(new Date(m, h, 1))
			}), /* @__PURE__ */ L(lp, {
				size: 16,
				d: s ? "m4 8.5 8 8 8-8" : "m8.5 4 8 8-8 8"
			})]
		}), !s && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("button", {
			type: "button",
			"aria-label": "Previous month",
			onClick: () => y(-1),
			children: /* @__PURE__ */ L(lp, {
				size: 24,
				d: "M15.8 4 8 12l7.8 8"
			})
		}), /* @__PURE__ */ L("button", {
			type: "button",
			"aria-label": "Next month",
			onClick: () => y(1),
			children: /* @__PURE__ */ L(lp, {
				size: 24,
				d: "M8.2 4 16 12l-7.8 8"
			})
		})] })]
	}), s ? /* @__PURE__ */ R("div", {
		"data-lg-wheels": "",
		children: [/* @__PURE__ */ L(tp, {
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
				}), t(_(Math.min(e.getDate(), np(m, n)), n));
			}
		}), /* @__PURE__ */ L(tp, {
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
				}), t(_(Math.min(e.getDate(), np(n + 1, h)), h, n + 1));
			}
		})]
	}) : /* @__PURE__ */ R("div", {
		ref: l,
		"data-lg-calendar": "",
		"data-weeks": S.length,
		onKeyDown: b,
		children: [g.weekdays.map(({ short: e, long: t }) => /* @__PURE__ */ L("abbr", {
			title: t,
			children: e
		}, t)), S.flat().map((n, r) => {
			if (n === null) return /* @__PURE__ */ L("span", {}, `empty${r}`);
			let i = _(n), a = rp(i, e);
			return /* @__PURE__ */ L("button", {
				type: "button",
				"data-day": n,
				"aria-label": g.full.format(i),
				"aria-pressed": a,
				"aria-current": rp(i, x) ? "date" : void 0,
				disabled: !v(i),
				tabIndex: a || !C && n === 1 ? 0 : -1,
				onClick: () => t(i),
				children: n
			}, n);
		})]
	})] });
}
function dp({ date: e, pick: t, locale: n, format: r }) {
	let i = r.resolvedOptions().hour12 === !0, a = e.getHours(), o = e.getMinutes(), s = (t, n) => new Date(e.getFullYear(), e.getMonth(), e.getDate(), t, n, e.getSeconds()), c = d(() => [9, 15].map((e) => new Intl.DateTimeFormat(n, {
		hour: "numeric",
		hour12: !0
	}).formatToParts(new Date(2024, 0, 1, e)).find((e) => e.type === "dayPeriod")?.value ?? (e < 12 ? "AM" : "PM")), [n]), l = i ? 60 : 73;
	return /* @__PURE__ */ R("div", {
		"data-lg-wheels": "",
		children: [
			/* @__PURE__ */ L(tp, {
				label: "Hours",
				round: !0,
				radius: 72,
				style: { width: l },
				count: i ? 12 : 24,
				value: i ? a % 12 : a,
				text: (e) => String(i ? e || 12 : e).padStart(i ? 1 : 2, "0"),
				onValueChange: (e) => t(s(i ? e + (a >= 12 ? 12 : 0) : e, o))
			}),
			/* @__PURE__ */ L(tp, {
				label: "Minutes",
				round: !0,
				radius: 72,
				style: { width: l },
				count: 60,
				value: o,
				text: (e) => String(e).padStart(2, "0"),
				onValueChange: (e) => t(s(a, e))
			}),
			i && /* @__PURE__ */ L(tp, {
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
function fp(e, t) {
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
function pp(e, t, n) {
	let r = fp(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function mp({ path: e }) {
	return /* @__PURE__ */ L("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ L("path", { d: e })
	});
}
var hp = "M6 6l12 12M6 18 18 6";
function gp({ open: e, ring: t, end: n }) {
	let r = Z(), i = oe(), a = f(null), o = f(b(Number(e))), s = f([]);
	q(() => {
		s.current = [];
	}, [i, t]);
	let c = ge(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? v(u, l) : u.target !== l && y(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = x(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let m = p / 2, h = p + (f - p) * Math.max(0, u.value), g = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - h, _ = !1;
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
			_ = e.length > 1, pp(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
		}
		return e && !d ? {
			shapes: [],
			moving: _
		} : {
			moving: d || _,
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
	return q(() => {
		(o.current.target !== Number(e) || t && !a.current?.style.clipPath) && c();
	}, [
		c,
		e,
		t
	]), t ? /* @__PURE__ */ R("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ L("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ L("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ L("path", { strokeWidth: "3" })
		]
	}) : null;
}
function _p({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = me(n, r, i), b = f(null), x = fe(b, o), S = f(null), [C, w] = me(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ L(mp, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ R(ar, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ L(gp, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ L(tr, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ L(mp, { path: hp }) : D
			}) : !s && D,
			/* @__PURE__ */ L("input", {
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
			s ? /* @__PURE__ */ L(tr, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ L(mp, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ L(tr, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ L(mp, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : hp })
			})
		]
	});
}
function em(e) {
	return /* @__PURE__ */ L(_p, {
		label: "Search",
		...e
	});
}
function tm(e) {
	return /* @__PURE__ */ L(_p, {
		label: "Message",
		...e
	});
}
function nm({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ R(ar, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ L("output", { children: e }),
			t && /* @__PURE__ */ L(tr, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ L(tr, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ L(mp, { path: hp })
			})
		]
	});
}
// src/react/highlight.tsx
function rm({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ae(), a = oe(), o = d(() => i?.createHighlightMachine({ reducedMotion: ie }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
	]), p = ge(a, `highlight${c()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? ct(e, a.element) : null, e);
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
var im = n(null), am = "[data-lg-segment]";
function om(e, t, n) {
	if (e.defaultPrevented || !t) return;
	let r = [...t.querySelectorAll(am)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === t), i = r.findIndex((e) => e === document.activeElement);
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
var sm = .065, cm = .085;
function lm({ value: e, onValueChange: t, kind: n = "tabs", disabled: r = !1, appearance: i, name: o, ref: s, children: c, onPointerDown: l, onPointerMove: u, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, ...v }) {
	let y = Z(), b = ae(), x = V(), [S, C] = p(null), w = fe(C, s), T = f(null), [E, D] = p({
		lensHeight: 48,
		overhang: 46
	}), { ref: O, surface: k } = ce({
		radius: "capsule",
		material: "clear",
		tint: null,
		appearance: i,
		body: !1,
		lensHeight: E.lensHeight,
		overhang: E.overhang
	}), A = f(null), j = f(null), M = f(null), N = re(), P = f(null), F = f(1), z = f(null), B = f(e);
	q(() => {
		B.current = e;
	}, [e]);
	let ee = a((e) => {
		e !== B.current && (t?.(e), x?.("selection"));
	}, [t, x]), H = ge(k, "lens", (e, t) => {
		let n = A.current;
		if (!n || !b) return {
			shapes: [],
			moving: !1
		};
		let r = n.advance(t, e), i = r.moving && P.current ? P.current : r.lens;
		P.current = r.lens;
		let a = +!r.raised;
		ie() ? F.current = a : F.current += (a - F.current) * (1 - Math.exp(-t / (a ? cm : sm))), Math.abs(a - F.current) < .004 && (F.current = a);
		let o = n.touching ? S?.querySelectorAll("[data-lg-segment]")[r.highlighted] ?? null : null;
		z.current !== o && (z.current?.removeAttribute("data-lg-held"), o?.setAttribute("data-lg-held", ""), z.current = o);
		let s = T.current;
		return s && (s.style.width = `${i.width}px`, s.style.height = `${i.height}px`, s.style.setProperty("--_lg-r", `${i.height / 2}px`), s.style.translate = `${i.x}px ${i.y}px`, s.style.opacity = B.current === null ? "0" : String(F.current)), st(y, S, [], !r.moving && F.current === 1 && i.width > 0), {
			shapes: b.liftedShapes(r),
			moving: r.moving || F.current !== a
		};
	}, "still"), te = a(() => {
		if (!S || !b) return null;
		let e = [...S.querySelectorAll(am)].filter((e) => e.closest("[data-lg-segmented]") === S), t = {
			bar: {
				x: 0,
				y: 0,
				width: S.offsetWidth,
				height: S.offsetHeight
			},
			segments: e.map((e) => ct(e, S)),
			disabled: e.map((e) => e.disabled),
			dpr: window.devicePixelRatio || 1
		}, n = e.map((e) => e.dataset.value ?? "");
		j.current = {
			layout: t,
			values: n
		};
		let r = Math.max(0, n.indexOf(B.current ?? ""));
		A.current ? A.current.layout(t) : A.current = b.createLensMachine(t, r, {
			reducedMotion: ie,
			profile: "segmented"
		});
		let i = b.lensRoom(t, "segmented");
		return D((e) => e.lensHeight === i.lensHeight && e.overhang === i.overhang ? e : i), H(), A.current;
	}, [
		S,
		b,
		H
	]);
	q(() => {
		if (!S || (te(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => te()), t = () => {
			e.disconnect(), e.observe(S);
			for (let t of S.querySelectorAll(am)) e.observe(t);
		};
		t();
		let n = new MutationObserver(() => {
			t(), te();
		});
		return n.observe(S, {
			childList: !0,
			subtree: !0,
			attributeFilter: ["disabled", "data-value"]
		}), () => {
			e.disconnect(), n.disconnect();
		};
	}, [S, te]), q(() => {
		let t = A.current, n = j.current?.values.indexOf(e ?? "") ?? -1;
		t && n >= 0 && n !== t.selected && t.select(n), H();
	}, [e, H]);
	let U = ht(() => {
		let t = A.current, n = j.current?.values.indexOf(e ?? "") ?? -1;
		!t || t.touching || n < 0 || n === t.selected || (t.select(n), H());
	}), W = (e) => {
		let t = r ? null : te(), n = j.current?.layout;
		if (!t || !n) return !1;
		let i = um(n, e.x);
		return i < 0 || n.disabled?.[i] ? !1 : (t.press(i, e), H(), !0);
	}, G = (e) => {
		A.current?.move(e), H();
	}, K = (e) => {
		let t = A.current;
		if (!t?.touching) return;
		let n = j.current?.values[t.release(e)];
		e && (n !== void 0 && (ee(n), U()), N.mark()), H();
	};
	q(() => {
		r && A.current?.touching && (M.current = null, A.current.release(!1), H());
	}, [r, H]);
	let J = ut(y, S, {
		down: W,
		move: G,
		up(e, t) {
			e && t && G(t), K(e);
		}
	}, !r), Y = d(() => ({
		value: e,
		kind: n,
		disabled: r,
		select: ee,
		consumeClick: N.consume
	}), [
		e,
		n,
		r,
		ee,
		N
	]);
	q(() => {
		let e = [...S?.querySelectorAll("[data-lg-segment]") ?? []];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let X = (e) => (t) => {
		t.pointerId === M.current && (e && S && G(lt(t, S)), M.current = null, K(e || t.isTrusted && !!A.current?.dragging));
	};
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		...v,
		ref: w,
		role: n === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": r || void 0,
		"data-lg-segmented": "",
		"data-lg-solid": "",
		onKeyDown: $((e) => om(e, S, ee), _),
		onPointerDown: $((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !S || M.current !== null && M.current !== e.pointerId || J && e.pointerType === "touch" || W(lt(e, S)) && (M.current = e.pointerId, ne(S, e.pointerId));
		}, l),
		onPointerMove: $((e) => {
			S && e.pointerId === M.current && G(lt(e, S));
		}, u),
		onPointerUp: $(X(!0), m),
		onPointerCancel: $(X(!1), h),
		onLostPointerCapture: $(X(!1), g),
		children: [
			/* @__PURE__ */ L("span", {
				ref: T,
				"aria-hidden": "true",
				"data-lg-segment-face": ""
			}),
			/* @__PURE__ */ L(im, {
				value: Y,
				children: c
			}),
			/* @__PURE__ */ L("span", {
				ref: O,
				"aria-hidden": "true",
				"data-lg-thumb-stage": ""
			})
		]
	}), n === "radio" && o !== void 0 && /* @__PURE__ */ L("input", {
		type: "hidden",
		name: o,
		value: e ?? ""
	})] });
}
function um(e, t) {
	let n = -1, r = 1e400;
	return e.segments.forEach((e, i) => {
		let a = Math.abs(e.x + e.width / 2 - t);
		a < r && ([n, r] = [i, a]);
	}), n;
}
// src/react/segmented.tsx
var dm = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function fm({ value: e, defaultValue: t = null, onValueChange: n, ...r }) {
	let i = Z(), [a, o] = me(e, t, (e) => {
		e !== null && n?.(e);
	}), s = i !== null && !pt(i) && !r.floating && [
		r.material,
		r.tint,
		r.radius,
		r.segmentRadius
	].every((e) => e == null) ? lm : pm;
	return /* @__PURE__ */ L(s, {
		...r,
		value: a,
		onValueChange: o
	});
}
function pm({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: w, onPointerCancel: T, onLostPointerCapture: E, onKeyDown: D, fold: O, ...k }) {
	let A = Z(), M = "data-lg-tabbar" in k, N = ae(), P = V(), [F, z] = me(e, t, (e) => {
		e !== null && (n?.(e), P?.("selection"));
	}), [B, ee] = p(0), [H, te] = p(0), W = g && (s ?? A?.material) === "regular", { ref: G, surface: K, element: J } = ce({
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
		steady: !!O
	}), Y = fe(G, y), X = f(void 0), oe = f(g), se = f(null), Q = f(null), le = f([]), ue = f(null), de = f(null), pe = f(null), he = re(), _e = f(F);
	q(() => {
		_e.current = F;
	}, [F]);
	let et = ge(K, "lens", (e, t) => {
		let n = se.current, r = Q.current?.layout;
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
		}), o = O?.current?.(a, r.bar, le.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), tt = a(() => {
		if (!J) return null;
		let e = [...J.querySelectorAll(am)].filter((e) => e.closest("[data-lg-segmented]") === J), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: J.offsetWidth,
					height: J.offsetHeight
				},
				segments: e.map((e) => ct(e, J)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return Q.current = t, t;
	}, [J]), nt = a(() => {
		let e = tt();
		if (!e || !N || !J) return null;
		let t = Math.max(0, e.values.indexOf(_e.current ?? ""));
		X.current = N.resolveColor("var(--_lg-selection, #0091ff)", J) ?? void 0;
		let n = M ? Math.max(4, (Number.parseFloat(getComputedStyle(J).paddingInlineStart) || 8) - 4) : 0, r = M ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = M && le.current.length === 1 != (r.segments.length === 1);
		le.current = r.segments, !se.current || oe.current !== g ? (oe.current = g, se.current = N.createLensMachine(r, t, {
			reducedMotion: ie,
			profile: g ? "tabBar" : "segmented"
		})) : (se.current.layout(r), i ? se.current.select(t, !1) : _e.current !== null && t !== se.current.selected && se.current.select(t, !O?.current));
		let a = N.lensRoom(r, g ? "tabBar" : "segmented");
		return ee(a.lensHeight), te(a.overhang), et(), se.current;
	}, [
		J,
		tt,
		et,
		N,
		g,
		O,
		M
	]);
	q(() => {
		if (!J) return;
		nt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => nt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(J);
				for (let t of J.querySelectorAll(am)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), nt();
		});
		n.observe(J, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			if (!N) return;
			let e = N.resolveColor("var(--_lg-selection, #0091ff)", J) ?? void 0;
			String(e) !== String(X.current) && (X.current = e, et());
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
		J,
		nt,
		N,
		et
	]), q(() => {
		let e = se.current, t = Q.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(F ?? "");
		n >= 0 && n !== e.selected && (e.select(n), et());
	}, [F, et]);
	let rt = ht(() => {
		let e = se.current, t = Q.current?.values.indexOf(F ?? "") ?? -1;
		!e || e.touching || t < 0 || t === e.selected || (e.select(t), et());
	}), it = (e) => {
		let t = Q.current?.values[e];
		t !== void 0 && (z(t), rt());
	}, at = (e) => {
		let t = Q.current?.layout;
		return t ? t.segments.findIndex((n) => dm({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, ot = (e) => {
		let t = Q.current?.layout;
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
	}, st = (e) => {
		if (i) return !1;
		let t = nt(), n = t && M ? j(le.current, e.x) : ot(e);
		return n === null || n < 0 || Q.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), et(), !0) : (ue.current = n, !0);
	}, dt = (e) => {
		pe.current !== e && (pe.current = e, se.current?.hover(e), et());
	}, ft = (e) => {
		ue.current === null ? (se.current?.move(e), et()) : ue.current = ot(e) ?? -1;
	}, pt = (e) => {
		let t = se.current, n = ue.current ?? t?.release(e);
		ue.current = null, n !== void 0 && (e && (it(n), he.mark()), et());
	};
	q(() => {
		let e = se.current;
		i && (ue.current = null, de.current = null, e?.touching && (e.release(!1), et()));
	}, [i, et]);
	let mt = ut(A, J, {
		down: st,
		move: ft,
		up(e, t) {
			e && t && ft(t), pt(e);
		}
	}, !i), gt = a((e) => z(e), [z]), _t = d(() => ({
		value: F,
		kind: r,
		disabled: i,
		select: gt,
		consumeClick: he.consume
	}), [
		F,
		r,
		i,
		gt,
		he
	]);
	return q(() => {
		if (!J) return;
		let e = [...J.querySelectorAll(am)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	}), /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L("div", {
		...k,
		ref: Y,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: $((e) => om(e, J, z), D),
		onPointerDown: $((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !J || de.current !== null && de.current !== e.pointerId || mt && e.pointerType === "touch" || (dt(null), st(lt(e, J)) && (de.current = e.pointerId, ne(J, e.pointerId)));
		}, x),
		onPointerMove: $((e) => {
			if (J) {
				if (e.pointerId === de.current) ft(lt(e, J));
				else if (!g && e.pointerType === "mouse" && de.current === null && !i) {
					let t = at(lt(e, J));
					dt(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: $(() => dt(null), C),
		onPointerUp: $((e) => {
			e.pointerId === de.current && (J && ft(lt(e, J)), de.current = null, pt(!0));
		}, w),
		onPointerCancel: $((e) => {
			e.pointerId === de.current && (de.current = null, e.isTrusted || he.mark(), pt(e.isTrusted && !!se.current?.dragging));
		}, T),
		onLostPointerCapture: $((e) => {
			e.pointerId === de.current && (de.current = null, pt(e.isTrusted && !!se.current?.dragging));
		}, E),
		children: /* @__PURE__ */ L(U, {
			value: K,
			children: /* @__PURE__ */ L(im, {
				value: _t,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ L("input", {
		type: "hidden",
		name: v,
		value: F ?? ""
	})] });
}
function mm({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(im);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let s = a.value === e, c = t || a.disabled;
	return /* @__PURE__ */ L("button", {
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
		onClick: $((t) => {
			a.consumeClick() || t.defaultPrevented || a.select(e);
		}, n),
		children: r
	});
}
// src/react/thumb-stage.ts
function hm(e, t) {
	let n = !!e?.controllers, [r, i] = p(null), [a, o] = p(t);
	return q(() => {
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
function gm(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function _m(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: gm(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function eh({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = Z(), T = ae(), E = V(), [D, O] = me(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = fe(A, u), { fixed: M, knob: N, setKnob: P, size: F, setSize: z } = hm(w, {
		width: 37,
		height: 24
	}), B = f(!1), { ref: ee, surface: H, element: te } = ce({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: Math.ceil(F.height * 1.7),
		overhang: Math.ceil(F.width * .62 + (M ? 12 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), U = M ? N : te, W = f(null), G = f(null), K = d(() => T?.createSwitchMachine(D, { reducedMotion: ie }) ?? null, [T]), J = f(null), Y = re(), X = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), oe = ge(H, "thumb", (e, t, n) => {
		if (!K || !T || M && !U) return {
			shapes: [],
			moving: !1
		};
		let r = K.advance(t, e);
		!M && U && r.offset !== X.current.offset && (X.current.offset = r.offset, U.style.translate = `${r.offset}px 0`), W.current && X.current.well !== r.well && (X.current.well = r.well, W.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = M && r.moving ? mn(K.revision, () => fn(K, (t, n) => K.advance(t, e + n * 1e3))) : void 0;
		if (G.current && (a || i !== X.current.face) && (X.current.face = i, w ? w.glide(G.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : G.current.style.opacity = String(i)), G.current && !M && r.clarity !== X.current.clarity && (X.current.clarity = r.clarity, r.clarity === void 0 ? G.current.style.removeProperty("--_lg-band") : G.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== X.current.on && (X.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), st(w, k, M ? [U, G.current] : [G.current], !r.moving && i === 1), M && w && U) {
			let e = B.current ? n.size.width - F.width : 0, t = T.thumbShapes(F, r);
			return {
				shapes: _m(w, U, F, t, e, r.offset, a?.plan((e) => ({ transform: gm(F, T.thumbShapes(F, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== F.width || n.size.height !== F.height) && z(n.size);
		let o = T.thumbShapes(n.size, r);
		return at(G.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !M }), se = () => {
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
	}, Q = () => {
		let e = se();
		e && U && (B.current = e.rtl, K?.layout(e), M && e.thumbSize.width > 0 && z((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	q(() => {
		if (!k || !U || (Q(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			Q(), oe();
		});
		return e.observe(k), e.observe(U), () => e.disconnect();
	}, [
		k,
		U,
		oe,
		K
	]), q(() => {
		if (!U) return;
		if (K) {
			M && (U.style.translate = "");
			return;
		}
		let e = se(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		U.style.translate = t ? `${t}px 0` : "";
	}, [
		K,
		U,
		k,
		D,
		M
	]), q(() => {
		K && (K.setChecked(D), oe());
	}, [
		D,
		K,
		oe
	]);
	let le = (e, t) => l || !K || K.pressed ? !1 : (Q(), K.press(e, performance.now(), t), oe(), !0), ue = (e) => {
		K?.drag(e), oe();
	}, de = (t, n = !0) => {
		if (!K?.pressed) return;
		let r = K.release(t, performance.now(), n);
		r !== null && (Y.mark(), O(r), e !== void 0 && K.setChecked(e)), oe();
	};
	q(() => {
		l && K?.pressed && (J.current = null, K.release(!1, performance.now()), oe());
	}, [
		l,
		K,
		oe
	]);
	let pe = ut(w, k, {
		down: (e) => le(e.x, !0),
		move: (e) => ue(e.x),
		up(e, t) {
			e && t && ue(t.x), de(e);
		}
	}, !l);
	return /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("button", {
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
		onClick: $((e) => {
			Y.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: $((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && J.current === null && k && (pe && e.pointerType === "touch" || le(lt(e, k).x, e.pointerType === "touch") && (J.current = e.pointerId, ne(k, e.pointerId)));
		}, h),
		onPointerMove: $((e) => {
			e.pointerId === J.current && k && ue(lt(e, k).x);
		}, g),
		onPointerUp: $((e) => {
			if (e.pointerId === J.current) {
				if (J.current = null, k) {
					let { x: t, y: n } = lt(e, k);
					ue(t), de(!0, t >= 0 && t <= k.offsetWidth && n >= -8 && n <= k.offsetHeight + 8);
				} else de(!0);
			}
		}, _),
		onPointerCancel: $((e) => {
			e.pointerId === J.current && (J.current = null, e.isTrusted || Y.mark(), de(!1));
		}, v),
		onLostPointerCapture: $((e) => {
			e.pointerId === J.current && (J.current = null, de(!1));
		}, y),
		onKeyDown: $((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !K || (Q(), K.press(0, performance.now()), oe());
		}, b),
		onKeyUp: $((e) => {
			(e.key === " " || e.key === "Enter") && K?.pressed && J.current === null && (K.release(!1, performance.now()), oe());
		}, x),
		onBlur: $(() => {
			K?.pressed && J.current === null && (K.release(!1, performance.now()), oe());
		}, S),
		children: [
			/* @__PURE__ */ L("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ L("span", {
				ref: W,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			M && /* @__PURE__ */ L("span", {
				ref: ee,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ L("span", {
				ref: M ? P : ee,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": M ? "" : void 0,
				children: /* @__PURE__ */ L("span", {
					ref: G,
					"data-lg-thumb-face": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ L("span", {})
				})
			})
		]
	}), s !== void 0 && D && /* @__PURE__ */ L("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function th({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = P(i, a), weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: T, onPointerMove: E, onPointerUp: O, onPointerCancel: k, onLostPointerCapture: j, ...N }) {
	let F = Z(), I = ae(), z = A({
		min: i,
		max: a,
		step: o
	}), B = d(() => ({
		min: i,
		max: z,
		step: o
	}), [
		i,
		z,
		o
	]), ee = V(), [H, te] = me(e, M(t ?? i, B), (e) => {
		n?.(e), e === i || e === z ? ee?.("boundary") : o > 0 && ee?.("detent");
	}), U = M(H, B), W = w(U, B), [G, K] = p(null), J = fe(K, y), re = f(null), Y = f(null), { fixed: X, knob: oe, setKnob: se, size: Q, setSize: le } = hm(F, {
		width: 37,
		height: 24
	}), ue = f(1), de = f(null), pe = f(null), { ref: he, surface: _e, element: et } = ce({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(Q.height * 1.7),
		overhang: Math.ceil(Q.width * .62 + (X ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), tt = X ? oe : et, nt = d(() => I?.createSliderMachine({ reducedMotion: ie }), [I]), rt = f(null), it = f(null), ot = f(0), $ = f(null), dt = !c && o > 0 && o <= (z - i) / 50, ft = f(U);
	q(() => {
		ft.current = U;
	}, [ft, U]);
	let mt = f({
		face: NaN,
		position: null,
		pull: 0
	}), ht = f(0), gt = ge(_e, "thumb", (e, t, n) => {
		if (!nt || !I || X && !tt) return {
			shapes: [],
			moving: !1
		};
		let r = ht.current || (X ? Math.max(0, n.size.width - Q.width) : 0), i = ($.current ?? w(ft.current, B)) * r, a = pt(F) ? 0 : ot.current, o = nt.advance(t, e, i, a, Q, r), s = r > 0 && (nt.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / r)) : null;
		if (X && F && tt) {
			let t = s ?? W, n = ue.current, c = Q.width / 2, l = r + Q.width, u = Math.abs(o.pull) * I.slider.stretch, d = (e) => {
				let t = Math.abs(e), r = 1 - t / I.slider.pullLimit * I.slider.trackSqueeze;
				return e ? `translate3d(${n * e * I.slider.drift}px,0,0) scale(${1 + t * I.slider.stretch / l},${r})` : "";
			}, f = (e, t) => n * (e * r + t * (I.slider.drift + I.slider.stretch / 2)), p = o.moving && !nt.pressed && r > 0 ? mn(`${nt.revision}:${i}:${ot.current}:${r}`, () => fn(nt, (t, n) => nt.advance(t, e + n * 1e3, i, a, Q, r))) : void 0;
			if (de.current && (p || o.pull !== mt.current.pull) && F.glide(de.current, { transform: d(o.pull) }, p?.plan((e) => ({ transform: d(e.pull) }))), pe.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + u, c, t);
				pe.current.style.transform = `scaleX(${e / (l + u)})`;
			}
			let m = 1 - o.progress;
			Y.current && (p || m !== mt.current.face) && F.glide(Y.current, { opacity: String(m) }, p?.plan((e) => ({ opacity: String(1 - e.progress) }))), mt.current = {
				position: s,
				face: m,
				pull: o.pull
			}, st(F, G, [tt, Y.current], !o.moving && m === 1);
			let h = n === 1 ? 0 : r, g = f(t, o.pull), _ = I.thumbShapes(Q, o, !1, "slider");
			return {
				shapes: _m(F, tt, Q, _, h, g, p?.plan((e) => ({ transform: gm(Q, I.thumbShapes(Q, e, !1, "slider"), f(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: o.moving
			};
		}
		if (G && mt.current.position !== s && (mt.current.position = s, s === null ? G.style.removeProperty("--_lg-position") : G.style.setProperty("--_lg-position", String(s))), G && mt.current.pull !== o.pull) {
			mt.current.pull = o.pull, G.style.setProperty("--_lg-pull", `${o.pull}px`);
			let e = Math.abs(o.pull) / I.slider.pullLimit;
			G.style.setProperty("--_lg-thickness", String(1 - e * I.slider.trackSqueeze));
		}
		let c = 1 - o.progress;
		Y.current && c !== mt.current.face && (mt.current.face = c, Y.current.style.opacity = String(c)), (n.size.height !== Q.height || n.size.width !== Q.width) && le(n.size);
		let l = I.thumbShapes(n.size, o, !1, "slider");
		return at(Y.current, n.size, l, o.clarity), st(F, G, [Y.current], !o.moving && c === 1), {
			shapes: l,
			moving: o.moving
		};
	}, "still", { movesLayout: !X });
	q(() => {
		let e = re.current;
		if (!e || (X && (ue.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), ht.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== ht.current && (ht.current = e.offsetWidth, gt());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		gt,
		X,
		N.dir
	]);
	let _t = (e) => {
		ft.current = e, te(e);
	}, en = (e, t = !1) => {
		if (l || !G || !re.current || !tt || it.current) return !1;
		let n = ct(re.current, G);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(G).direction === "rtl";
		ue.current = r ? -1 : 1;
		let i = ct(Y.current ?? tt, G), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + Q.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + Q.width / 2) / c)), d = a ? mt.current.position ?? W : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
		return it.current = {
			x: e,
			fraction: d,
			width: r ? -f : f,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, tt.focus({
			preventScroll: !0,
			focusVisible: !1
		}), nt?.press(performance.now(), r, !1, s, !a, t), $.current = dt ? d : null, a || _t(D(u, 1, B)), gt(), !0;
	}, tn = (e) => {
		let t = it.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		ot.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), dt && ($.current = Math.max(0, Math.min(1, i)));
		let a = D(i, 1, B);
		a !== ft.current && _t(a), gt();
	}, nn = (e) => {
		if (!it.current) return;
		let t = it.current, n = performance.now();
		if (e && nt && t.speed !== null && n - t.time < 50) {
			let e = nt.project(t.velocity, ht.current, Math.abs(t.width));
			e !== null && _t(D(e, 1, B));
		}
		rt.current = null, it.current = null;
		let i = $.current !== null && ot.current === 0;
		ot.current = 0, $.current = null, nt?.release(n, i), e && r?.(ft.current), gt();
	};
	q(() => {
		l && nn(!1);
	}, [l]);
	let rn = ut(F, G, {
		down: (e) => en(e.x),
		move: (e) => tn(e.x),
		up(e, t) {
			e && t && s <= 0 && tn(t.x), nn(e);
		}
	}, !l), an = (e) => {
		if (l || e.defaultPrevented) return;
		let t = G ? getComputedStyle(G).direction === "rtl" : !1, n = o > 0 ? o : (z - i) / 100, a = Math.max(n, (z - i) / 10), s;
		switch (e.key) {
			case "ArrowRight":
				s = U + (t ? -n : n);
				break;
			case "ArrowLeft":
				s = U + (t ? n : -n);
				break;
			case "ArrowUp":
				s = U + n;
				break;
			case "ArrowDown":
				s = U - n;
				break;
			case "PageUp":
				s = U + a;
				break;
			case "PageDown":
				s = U - a;
				break;
			case "Home":
				s = i;
				break;
			case "End":
				s = z;
				break;
			default: return;
		}
		e.preventDefault();
		let c = M(s, B);
		_t(c), r?.(c);
	};
	return /* @__PURE__ */ R("div", {
		...N,
		ref: J,
		style: {
			...b,
			"--lg-slider-fraction": X ? void 0 : W,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			T?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && rt.current === null && G && (rn && e.pointerType === "touch" || en(lt(e, G).x, e.pointerType !== "touch") && (rt.current = e.pointerId, ne(G, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			E?.(e), e.pointerId === rt.current && G && tn(lt(e, G).x);
		},
		onPointerUp: (e) => {
			O?.(e), e.pointerId === rt.current && (G && s <= 0 && tn(lt(e, G).x), nn(!0));
		},
		onPointerCancel: (e) => {
			k?.(e), e.pointerId === rt.current && nn(!1);
		},
		onLostPointerCapture: (e) => {
			j?.(e), e.pointerId === rt.current && nn(!1);
		},
		children: [
			/* @__PURE__ */ L("div", {
				ref: de,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ L("div", {
					ref: pe,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (z - i) / o <= 40 && /* @__PURE__ */ L("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((z - i) / o) + 1 }, (e, t) => /* @__PURE__ */ L("span", {}, t))
			}),
			/* @__PURE__ */ R("div", {
				ref: re,
				"data-lg-slider-rail": "",
				children: [X && /* @__PURE__ */ L("div", {
					ref: he,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ L("div", {
					ref: X ? se : he,
					"data-lg-ignore": X ? "" : void 0,
					role: "slider",
					tabIndex: l ? -1 : 0,
					"aria-valuemin": i,
					"aria-valuemax": z,
					"aria-valuenow": U,
					"aria-valuetext": m?.(U),
					"aria-orientation": "horizontal",
					"aria-disabled": l || void 0,
					"aria-label": x,
					"aria-labelledby": S,
					"aria-describedby": C,
					"data-lg-slider-thumb": "",
					onKeyDown: an,
					children: /* @__PURE__ */ L("span", {
						ref: Y,
						"data-lg-thumb-face": "",
						"data-lg-ignore": "",
						children: /* @__PURE__ */ L("span", {})
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ L("input", {
				type: "hidden",
				name: u,
				value: U,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var nh = "[data-lg-toolbar-item]", rh = [
	"pointerup",
	"pointercancel",
	"blur"
], ih = (e, t) => t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height, ah = {
	shapes: [],
	moving: !1
}, oh = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function sh(e, t, n) {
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
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(ct(n, e));
	return c(), o;
}
function ch(e, t) {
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
function lh({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerDown: u, onPointerOver: d, onPointerLeave: m, onFocus: h, onBlur: g, ..._ }) {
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
	}), x = fe(v, s), S = ae(), C = f(null), w = o === "vertical", T = f(null), E = ge(y, "clusters", (e, t, n) => {
		let i = T.current, a = C.current;
		if (!i && !a) return ah;
		let { width: o, height: s } = n.size, c = i ? sh(n.element, i, w) : [{
			x: 0,
			y: 0,
			width: o,
			height: s
		}], l = c.map((e) => ({
			role: "body",
			rect: e,
			radii: i ? ch(r, e) : n.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		})), u = a ? c.findIndex((e) => ih(e, a.at)) : -1, d = c[u], f = l[u];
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
	q(() => {
		if (!b) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => E()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(oh)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(nh);
		return t && b.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0 || e.defaultPrevented || !S || !b || !j(e.target)) return;
		let t = lt(e, b), n = T.current, { offsetWidth: r, offsetHeight: i } = b, a = n ? sh(b, n, w).find((e) => ih(e, t)) : {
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
			t.pointerId === e.pointerId && (s.move(o(lt(t, b))), E());
		}, u = (t) => {
			if (t.type === "blur" || t.pointerId === e.pointerId) {
				c?.removeEventListener("pointermove", l, !0);
				for (let e of rh) c?.removeEventListener(e, u, !0);
				s.release(), E();
			}
		};
		c?.addEventListener("pointermove", l, !0);
		for (let e of rh) c?.addEventListener(e, u, !0);
		E();
	}, N = (e) => {
		if (e.defaultPrevented || !b) return;
		let t = [...b.querySelectorAll(nh)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(b).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ L("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		..._,
		ref: x,
		onKeyDown: $(N, l),
		onPointerDown: $(M, u),
		onPointerOver: $((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && O(j(e.target));
		}, d),
		onPointerLeave: $(() => O(null), m),
		onFocus: $((e) => {
			let t = j(e.target);
			A(t && t.matches(":focus-visible") ? t : null);
		}, h),
		onBlur: $(() => A(null), g),
		children: /* @__PURE__ */ R(U, {
			value: y,
			children: [/* @__PURE__ */ L(rm, { target: D ?? k }), c]
		})
	});
}
function uh({ type: e = "button", ...t }) {
	return /* @__PURE__ */ L(tr, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function dh(e) {
	return /* @__PURE__ */ L("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function fh({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ L("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var ph = {
	progress: .002,
	speed: .03
}, mh = 250, hh = 2, gh = 1e3 / 60, _h = (e, t, n) => e + (t - e) * n;
function eg(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = _h(0, i.x, a), l = _h(0, t.width - i.width, a), u = i.x + i.width / 2, d = _h(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: _h(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function tg(e, t, n) {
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
function ng(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function rg(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => _h(a, o, e);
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
function ig(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? _h(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var ag = (e) => !!e && !e.error && !ie();
function og(e, t, n, r) {
	let i = Z(), a = ae(), [o, s] = p(t), c = f(null), l = f(b(Number(t))), u = f([]), d = f([]), m = o !== t && !!a && ag(i);
	return q(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!m || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], v(f, p), s(t);
			return;
		}
		s(null);
		let { compact: h, left: b, scale: C, canvas: w } = tg(a, r, o === !0), T = window.devicePixelRatio || 1, E = [...a.querySelectorAll("[data-lg-tab]")], D = Math.max(0, E.findIndex((e) => e.dataset.value === n)), O = u.current = E.map((e, t) => {
			let n = ct(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = b - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = ng(i + n.x + n.width / 2, i + h.x + h.width / 2, w, C, T);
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
		let A = rg(O), j = (e) => {
			for (let { element: t, frame: n } of A) i.glide(t, n(e));
		};
		y(f, p, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let M = k.at(-1), N = Array.from({ length: hh }, (e, t) => ig(k, M.at - (hh - t) * gh)), P = i.controllers ? S(i, A, [...N, ...g(f)]) : null;
		P || j(k[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				M.frame === 0 && (M.at = e), P.startAt(e - hh * gh + _.latencyMs);
			}
			if (x(f, c), Math.abs(f.value - p) < ph.progress && Math.abs(f.velocity) < ph.speed && v(f, p), (P || k.at(-1).progress !== f.value) && k.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; k[1] && o - k[1].at > hh * gh;) k.shift();
			let l = f.active || !P && k.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: eg(e, n, r, D, h, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; k[1] && (k[1].frame <= n || t - k[1].at > mh);) k.shift(), r = !0;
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
var sg = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function cg({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ L(lg, {
		...t,
		search: e
	}) : /* @__PURE__ */ L(ug, { ...t });
}
function lg({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = me(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = me(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = me(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ R("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-lg-many": e.count(r.children) > 3 || void 0,
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ L(ug, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ L(ar, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ L(em, {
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
function ug({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = fe(_, g.ref), [y, b] = me(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = me(n, r, a);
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = og(_, E, T?.props.value, sg), k = E && !D, [A, j] = p(E);
	return q(() => {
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
	}, [E, A]), /* @__PURE__ */ L(pm, {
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
			...k ? { width: sg } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function dg({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ R(mm, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ L("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ L("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var fg = n(null), pg = (e) => {
	let t = o(fg);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function mg({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = me(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : hg(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ L(ol, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ R(fg, {
			value: v,
			children: [m, u !== void 0 && /* @__PURE__ */ L("input", {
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
function hg(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === e_ && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : hg(t.children, n);
	}), r;
}
function gg({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, onPointerDown: c, disabled: l, children: u, ...d }) {
	let f = al("GlassSelectTrigger"), p = pg("GlassSelectTrigger"), m = fe(f.trigger, a), h = p.value === null, g = l ?? p.disabled, _ = hc(!pt(Z()) && !f.open && !g, f.rows, () => f.setOpen(!0, "selected")), v = d["aria-invalid"], y = v !== void 0 && v !== !1 && v !== "false", b = n ?? (p.invalid || y), x = h ? r : p.selected?.icon ?? r, S = h ? e ?? p.placeholder : p.selected?.label, C = /* @__PURE__ */ R("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ L("span", {
			"data-lg-select-value": "",
			children: u ?? /* @__PURE__ */ R(I, { children: [x !== void 0 && /* @__PURE__ */ L("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: x
			}), /* @__PURE__ */ L("span", {
				"data-lg-select-text": "",
				children: S
			})] })
		}), /* @__PURE__ */ L("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ L("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ R(er, {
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
		onClick: $((e) => {
			g || e.defaultPrevented || f.setOpen(!f.open, "selected");
		}, o),
		onPointerDown: $(_, c),
		onKeyDown: $((e) => {
			g || e.defaultPrevented || f.open || (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), f.setOpen(!0, "selected"));
		}, s),
		children: [C, f.faceHost && z(C, f.faceHost)]
	});
}
function _g({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ L(pu, {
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
function e_({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = al("GlassSelectOption"), d = rr(t, "row"), p = pg("GlassSelectOption"), m = f(null), h = fe(m, c), g = p.value === e;
	return /* @__PURE__ */ R("div", {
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
		onClick: $((n) => {
			t || n.defaultPrevented || (p.choose(e), u.closeAll());
		}, t ? void 0 : o),
		onKeyDown: $((e) => {
			e.defaultPrevented || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), m.current?.click());
		}, t ? void 0 : s),
		children: [
			r !== void 0 && /* @__PURE__ */ L("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ R("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ L("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ L("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ L("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: g && /* @__PURE__ */ L("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var t_ = n(void 0);
function n_(e) {
	let t = c();
	return /* @__PURE__ */ L(t_, {
		value: t,
		children: /* @__PURE__ */ L("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function r_(e) {
	let t = o(t_);
	return /* @__PURE__ */ L("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var i_ = td, a_ = (e) => e * e * (3 - 2 * e), o_ = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), s_ = (e) => Math.max(0, Math.min(1, e)), c_ = (e) => (e % 360 + 360) % 360;
function l_(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * a_(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var u_ = /^#?([\da-f]{6})$/i;
function d_(e) {
	let t = u_.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + o_(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function f_({ h: e, s: t, v: n }) {
	return `#${l_(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function p_() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function m_(e, t = p_) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = s_(r - c + .5);
			if (!l) continue;
			let [u, d, f] = l_(c_(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function h_(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await m_(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var g_ = 16, __ = /* @__PURE__ */ new Map();
function e1(e) {
	let t = __.get(e);
	if (t) return t;
	if (__.size >= g_) {
		let e = __.entries().next().value;
		e && (__.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = h_(e)).catch(() => __.delete(e)), __.set(e, t), t;
}
var t1 = 14, n1 = 60, r1 = 12, i1 = 1.1, a1 = {
	dampingRatio: .62,
	response: .3
}, o1 = {
	dampingRatio: 1,
	response: .22
};
function s1({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: m, ref: h, ...g }) {
	let _ = ae(), S = Z(), [C, w] = p(() => d_(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), T = f_(C), [E, D] = p(e);
	if (e !== E) {
		D(e);
		let t = e === void 0 ? void 0 : d_(e);
		t && f_(t) !== T && w({
			h: t.s && t.v ? t.h : C.h,
			s: t.v ? t.s : C.s,
			v: t.v
		});
	}
	let O = f(C);
	q(() => {
		O.current = C;
	}, [C]);
	let [k, A] = p(null), [j, M] = p(), { ref: P, surface: F, element: I } = ce({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: n1 * i1,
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
		return e1(Math.round(i * t)).then((t) => e && M(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(b()), B = f(b()), V = f(null), ee = k === null ? 0 : k === "touch" ? i1 : 1, H = f(null), te = f(null), U = ge(F, "lens", (e, t) => {
		let n = z.current, r = B.current;
		ie() ? (v(n, ee), v(r, 0)) : (n.target !== ee && y(n, ee, ee ? a1 : o1), !ee && r.target !== 0 && y(r, 0, a1));
		let a = x(n, t), o = x(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = O.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * O.current.s * (i / 2), d = i / 2 + Math.sin(l) * O.current.s * (i / 2), f = S?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = S?.controllers && a ? mn(`${ee}:${f}`, () => pn([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), h = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (H.current && dt(S, H.current, m(c), p?.plan((e) => m(e.value))), te.current && dt(S, te.current, h(c), p?.plan((e) => h(e.value))), s < .004 || !_) return {
			shapes: [],
			moving: o
		};
		let g = t1 + 46 * s, b = B.current.value * c, C = Math.cos(l) * b, w = Math.sin(l) * b, T = g + Math.abs(C), E = g + Math.abs(w), D = {
			x: u + (C - T) / 2,
			y: d + (w - E) / 2,
			width: T,
			height: E
		}, k = Math.min(T, E) / 2;
		return {
			shapes: [{
				role: "thumb",
				rect: D,
				radii: [
					k,
					k,
					k,
					k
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
	q(() => {
		o && (V.current = null, A(null));
	}, [o]), q(() => {
		U();
	}, [
		U,
		ee,
		C.h,
		C.s
	]);
	let W = (e) => {
		let t = f_(O.current);
		O.current = e, w(e);
		let r = f_(e);
		r !== t && n?.(r);
	}, G = () => r?.(f_(O.current)), K = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		y(B.current, N(a, r1), a1), U(), W({
			h: c_(Math.atan2(r, n) * 180 / Math.PI),
			s: s_(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, J = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && K({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, re = ut(S, I, {
		down(e) {
			return o || V.current !== null || !I ? !1 : (I.focus({
				preventScroll: !0,
				focusVisible: !1
			}), A("touch"), K(e), !0);
		},
		move: K,
		up(e) {
			A(null), e && G();
		}
	}, !o), Y = (e) => {
		V.current === e.pointerId && (V.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), A(null), e.type === "pointerup" && G());
	}, X = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = O.current, i = e.key === "ArrowRight" ? {
			h: c_(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: c_(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: s_(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: s_(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), k === null && A("key"), W(i));
	}, oe = C.h * Math.PI / 180, se = S?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(oe) * C.s * 50}%`,
		top: `${50 + Math.sin(oe) * C.s * 50}%`
	}, Q = d(() => j ? {
		backgroundImage: `url("${j}")`,
		backgroundSize: "100% 100%"
	} : {}, [j]);
	return /* @__PURE__ */ R("div", {
		...g,
		ref: h,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			...m,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": T
		},
		children: [
			/* @__PURE__ */ L("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: Q
			}),
			/* @__PURE__ */ R("div", {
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
					o || e.isPrimary === !1 || e.button !== 0 || V.current !== null || re && e.pointerType === "touch" || (V.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ne(e.currentTarget, e.pointerId), A(e.pointerType === "touch" ? "touch" : "pointer"), J(e));
				},
				onPointerMove: (e) => {
					!o && V.current === e.pointerId && J(e);
				},
				onPointerUp: Y,
				onPointerCancel: Y,
				onLostPointerCapture: Y,
				onKeyDown: o ? void 0 : X,
				onKeyUp: () => {
					k === "key" && (A(null), G());
				},
				onBlur: () => {
					k === "key" && A(null);
				},
				children: [/* @__PURE__ */ L("span", {
					ref: H,
					"data-lg-color-knob": "",
					style: se,
					"aria-hidden": "true"
				}), /* @__PURE__ */ L("span", {
					ref: te,
					"data-lg-color-point": "",
					style: {
						...se,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ L("input", {
				type: "hidden",
				name: a,
				value: T,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var c1 = [.5, 1];
function l1(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function u1({ detents: e = c1, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o, lowerRadius: s, children: c, style: l, ...u }) {
	let d = _o("GlassSheetPopup"), m = Z(), h = !pt(m), g = o ?? (h ? 37 : 30), _ = s ?? (h && o === void 0 ? 53 : g), S = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : c1;
	}(e), C = V(), [w, T] = me(t, n ?? S[0], (e) => {
		r?.(e), C?.("detent");
	}), E = l1(S, w), [D, O] = p(E), [k, A] = p(!1), j = f(b(E)), M = f(null);
	q(() => {
		let e = j.current;
		if (d.open && k) return;
		if (!d.open || ie()) {
			M.current = null, A(!1), v(e, E), O(E);
			return;
		}
		if (e.value === E) return;
		y(e, E, _a);
		let t = performance.now();
		return mt(m, (n) => {
			let r = x(e, Math.max(0, n - t) / 1e3);
			return t = n, O(Math.min(S[S.length - 1], Math.max(S[0], e.value))), r;
		}, !0);
	}, [
		E,
		k,
		d.open,
		m,
		S[0],
		S[S.length - 1]
	]);
	let N = (e) => {
		let t = M.current;
		return Math.max(S[0], Math.min(S[S.length - 1], t.start + (t.y - e) / t.available));
	}, P = (e) => {
		M.current?.id === e.pointerId && (M.current = null, A(!1));
	}, F = S[S.length - 1] === 1 && S.length > 1 ? Math.max(0, Math.min(1, (D - S[0]) / (1 - S[0]))) : 0;
	return /* @__PURE__ */ R(ns, {
		...u,
		placement: "bottom",
		width: a,
		radius: g,
		lowerRadius: _,
		"data-lg-sheet": "",
		style: {
			...l,
			"--lg-sheet-inset": 8 * (1 - F) + "px",
			"--lg-sheet-under": _ * F + "px",
			height: `calc(${D * 100}% + var(--lg-sheet-under) + ${1 - F} * var(--_lg-sheet-extra,0px))`
		},
		solid: Math.max(0, 2 * D - 1),
		children: [S.length > 1 && /* @__PURE__ */ L("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": S[0] * 100,
			"aria-valuemax": S[S.length - 1] * 100,
			"aria-valuenow": D * 100,
			"aria-valuetext": Math.round(D * 100) + "%",
			"data-lg-grabber": "",
			onKeyDown: (e) => {
				let t = S.indexOf(E), n = {
					ArrowUp: t + 1,
					ArrowDown: t - 1,
					Home: 0,
					End: S.length - 1
				};
				Object.hasOwn(n, e.key) && (e.preventDefault(), T(S[n[e.key]] ?? E));
			},
			onPointerDown: (e) => {
				if (e.button !== 0 || !e.isPrimary || M.current) return;
				let t = e.currentTarget.closest("[data-lg-sheet]");
				t?.offsetHeight && (ne(e.currentTarget, e.pointerId), M.current = {
					id: e.pointerId,
					y: e.clientY,
					start: D,
					available: t.parentElement.clientHeight
				}, v(j.current, D), A(!0));
			},
			onPointerMove: (e) => {
				if (M.current?.id !== e.pointerId) return;
				let t = N(e.clientY);
				v(j.current, t), O(t);
			},
			onPointerUp: (e) => {
				M.current?.id === e.pointerId && (T(l1(S, N(e.clientY))), P(e));
			},
			onPointerCancel: P,
			onLostPointerCapture: P
		}), /* @__PURE__ */ L("div", {
			"data-lg-sheet-body": "",
			children: c
		})]
	});
}
// src/react/sidebar.tsx
function d1({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = me(i, a ?? "", o), u = f(null);
	q(() => {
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
	return /* @__PURE__ */ R(ar, {
		as: "nav",
		radius: 24,
		floating: "sidebar",
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ L("div", {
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
					let t = /* @__PURE__ */ R(I, { children: [e.icon && /* @__PURE__ */ L("span", {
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
function f1({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = V(), [f, p] = me(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = !pt(Z()) && l.material === void 0 && l.tint === void 0, h = u(f), g = Number.isFinite(a) && a > 0 ? a : 1, _ = (e, t) => {
		o || p(u(Number((h + g * e * (t ? 10 : 1)).toPrecision(15))));
	}, v = [-1, 1].map((e) => /* @__PURE__ */ L("button", {
		type: "button",
		"aria-label": e < 0 ? s : c,
		disabled: o || (e < 0 ? h <= r : h >= i),
		onClick: (t) => _(e, t.shiftKey),
		onKeyDown: (e) => {
			(e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), _(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
		},
		children: /* @__PURE__ */ L("svg", {
			viewBox: "0 0 14 14",
			width: "14",
			height: "14",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinecap: "round",
			"aria-hidden": "true",
			children: /* @__PURE__ */ L("path", { d: e < 0 ? "M1.4 7h11.2" : "M.95 7h12.1M7 .95v12.1" })
		})
	}, e));
	if (m) {
		let { material: e, tint: t, radius: n, smoothing: r, labelsInGlass: i, bleed: a, floating: o, appearance: s, adaptive: c, specular: u, enter: d, render: f, ...p } = l;
		return /* @__PURE__ */ L("div", {
			role: "group",
			...p,
			"data-lg-stepper": "flat",
			children: v
		});
	}
	return /* @__PURE__ */ L(ar, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: v
	});
}
// src/react/navigation-bar.tsx
function p1(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function m1({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = fe(c, o);
	return q(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? p1(e), n = () => {
			let n = Math.max(0, t instanceof HTMLElement ? t.scrollTop : window.scrollY), r = l.current?.offsetHeight || e.offsetHeight || 1, i = Math.min(1, n / r), a = String(i);
			e.style.getPropertyValue("--lg-collapse") !== a && e.style.setProperty("--lg-collapse", a);
		};
		n();
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(n) : null;
		return r?.observe(e), l.current && r?.observe(l.current), t.addEventListener("scroll", n, { passive: !0 }), window.addEventListener("resize", n), () => {
			r?.disconnect(), t.removeEventListener("scroll", n), window.removeEventListener("resize", n);
		};
	}, [r, a]), /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ R("div", {
		...s,
		ref: u,
		"data-lg-navigation": "",
		"data-lg-edge": i,
		children: [
			/* @__PURE__ */ L("div", {
				"data-lg-nav-leading": "",
				children: t
			}),
			r ? /* @__PURE__ */ L("span", {
				"data-lg-inline-title": "",
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ L("h1", { children: e }),
			/* @__PURE__ */ L("div", {
				"data-lg-nav-trailing": "",
				children: n
			})
		]
	}), r && /* @__PURE__ */ L("h1", {
		ref: l,
		"data-lg-large-title": "",
		children: e
	})] });
}
// src/react/notification.tsx
var h1 = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, g1 = 16, _1 = 4, e0 = {
	openResponse: .562,
	openDamping: .63,
	closeResponse: .372,
	closeDamping: .8
}, t0 = {
	openResponse: .865,
	openDamping: .74,
	closeResponse: .372,
	closeDamping: .8
}, n0 = .17, r0 = 17, i0 = 160;
function a0({ title: e, icon: t, time: n, action: r, onDismiss: i, dismissLabel: a = "Dismiss", children: o, ref: s, ...c }) {
	let l = Z(), u = f(null), d = fe(u, s), [m, h] = p(!1), g = pt(l), _ = f({
		shown: 0,
		way: 0
	}), v = () => g || !u.current?.previousElementSibling;
	return q(() => {
		u.current?.toggleAttribute("data-lg-slides", v());
	}, [g]), pr(!m, !1, (e) => {
		let t = u.current;
		!g && t && ((e === 0 || e === 1) && (_.current.way = Math.min(i0, t.getBoundingClientRect().bottom + r0)), _.current.shown = e);
	}, {
		...g ? h1 : e0,
		waitForGlass: u,
		movesLayout: !1
	}), pr(!m, !1, (e) => {
		let t = u.current;
		if (!t || !v()) return;
		let n = 1 - e, r;
		if (g) dt(l, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + g1)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e)))
		}), r = n * _1;
		else {
			let { shown: n, way: i } = _.current, a = n0 + .83 * Math.max(0, e), o = e === 1 && n === 1;
			dt(l, t, {
				transform: o ? "" : `translate3d(0,${(Math.max(-1, n - 1) * i).toFixed(2)}px,0) scale(${a.toFixed(4)},1)`,
				opacity: o ? "" : String(Math.min(1, Math.max(0, e * 12)))
			}), r = _1 * Math.max(0, 1 - e / .6);
		}
		(r = Math.round(r * 2) / 2) > 0 ? t.style.setProperty("--_lg-soft", `blur(${r}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...g ? h1 : t0,
		waitForGlass: u,
		onRest: () => {
			m && i?.();
		}
	}), /* @__PURE__ */ R(ar, {
		floating: "banner",
		enter: !0,
		adaptive: !1,
		radius: g ? 20 : 23,
		...c,
		ref: d,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ L("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ R("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ L("strong", { children: e }), o]
			}),
			n && /* @__PURE__ */ L("time", { children: n }),
			r && /* @__PURE__ */ L(tr, {
				type: "button",
				onClick: r.onClick,
				children: r.label
			}),
			i && /* @__PURE__ */ L(tr, {
				type: "button",
				"aria-label": a,
				onClick: () => h(!0),
				children: /* @__PURE__ */ L("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					children: /* @__PURE__ */ L("path", {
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
function o0(e, t, n) {
	let r = Z(), i = f(/* @__PURE__ */ new Map()), a = f(/* @__PURE__ */ new Map()), o = f(null);
	s(() => () => {
		o.current?.(), o.current = null;
	}, []), q(() => {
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
		let l = 0, u = 2 * Math.PI / h1.closeResponse;
		o.current = mt(r, (e) => {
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
function s0({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = me(t, n, r), u = c(), d = f(null);
	return o0(d, e, s), e.length ? /* @__PURE__ */ R("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ L("div", {
			id: u,
			ref: d,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ L(a0, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ L(er, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/toggle-button.tsx
function c0({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = V(), [o, s] = me(e, t, n);
	return /* @__PURE__ */ L(er, {
		...i,
		variant: o ? "prominent" : "plain",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
// src/react/inspector.tsx
function l0({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
	let o = c();
	return /* @__PURE__ */ R(ar, {
		as: "aside",
		radius: 24,
		floating: !0,
		adaptive: !1,
		"aria-labelledby": a["aria-label"] ? void 0 : o,
		...a,
		"data-lg-inspector": "",
		children: [
			/* @__PURE__ */ R("div", {
				"data-lg-inspector-heading": "",
				children: [/* @__PURE__ */ L("h2", {
					id: o,
					children: e
				}), t && /* @__PURE__ */ L("button", {
					type: "button",
					"aria-label": n,
					onClick: t,
					children: "×"
				})]
			}),
			/* @__PURE__ */ L("div", {
				"data-lg-inspector-body": "",
				children: r
			}),
			i
		]
	});
}
// src/react/split-button.tsx
function u0({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	let o = pt(Z());
	return /* @__PURE__ */ R(lh, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ L(uh, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ L(dh, {}),
			/* @__PURE__ */ R(ol, { children: [/* @__PURE__ */ L(cl, {
				render: /* @__PURE__ */ L(uh, {}),
				"aria-label": n,
				disabled: i,
				children: /* @__PURE__ */ L("svg", {
					viewBox: "0 0 16 16",
					"aria-hidden": "true",
					children: /* @__PURE__ */ L("path", {
						d: "m3 6 5 5 5-5",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}), /* @__PURE__ */ L(du, {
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
export { tf as GlassActionSheet, sf as GlassActionSheetAction, af as GlassActionSheetDescription, of as GlassActionSheetPopup, rf as GlassActionSheetTitle, nf as GlassActionSheetTrigger, er as GlassButton, pa as GlassCallout, s1 as GlassColorPicker, tm as GlassComposer, sl as GlassContextMenu, fl as GlassContextMenuTrigger, sp as GlassDatePicker, es as GlassDialog, es as GlassSheet, ss as GlassDialogAction, os as GlassDialogActions, cs as GlassDialogClose, cs as GlassSheetClose, as as GlassDialogDescription, ns as GlassDialogPopup, is as GlassDialogTitle, is as GlassSheetTitle, ts as GlassDialogTrigger, ts as GlassSheetTrigger, df as GlassEditMenu, pf as GlassEditMenuItem, fr as GlassGroup, rm as GlassHighlight, l0 as GlassInspector, ol as GlassMenu, _u as GlassMenuActions, ed as GlassMenuHeading, gu as GlassMenuItem, du as GlassMenuPopup, td as GlassMenuSeparator, nd as GlassMenuSubmenu, id as GlassMenuSubmenuPopup, rd as GlassMenuSubmenuTrigger, cl as GlassMenuTrigger, hr as GlassMorph, m1 as GlassNavigationBar, nm as GlassNotice, a0 as GlassNotification, s0 as GlassNotificationStack, _r as GlassPageControl, fd as GlassPopover, md as GlassPopoverClose, gd as GlassPopoverPopup, hd as GlassPopoverTitle, pd as GlassPopoverTrigger, rn as GlassScene, em as GlassSearchField, fm as GlassSegmented, mm as GlassSegmentedItem, mg as GlassSelect, n_ as GlassSelectGroup, r_ as GlassSelectLabel, e_ as GlassSelectOption, _g as GlassSelectPopup, i_ as GlassSelectSeparator, gg as GlassSelectTrigger, u1 as GlassSheetPopup, d1 as GlassSidebar, th as GlassSlider, u0 as GlassSplitButton, f1 as GlassStepper, ar as GlassSurface, eh as GlassSwitch, dg as GlassTab, cg as GlassTabBar, c0 as GlassToggleButton, lh as GlassToolbar, uh as GlassToolbarButton, dh as GlassToolbarSeparator, fh as GlassToolbarSpacer, _d as PopoverPanel, tn as preloadGlassEngine, V as useGlassHaptic, Z as useGlassScene, ce as useGlassSurface, oe as useGlassSurfaceContext, se as useGlassTelemetry, de as useGlassTone, X as useHasGlassScene, ee as vibrationFeedback };
