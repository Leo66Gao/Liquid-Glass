import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p } from "react";
import { C as m, D as h, O as g, P as _, T as v, a as y, b, d as x, f as S, i as C, j as w, k as T, n as E, r as D, t as O, w as k, x as A } from "./range-DpLkWfr0.js";
import { Fragment as j, jsx as M, jsxs as N } from "react/jsx-runtime";
import { createPortal as P } from "react-dom";
// src/react/haptics.ts
var F = n(void 0), I = () => o(F);
function L(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var R = n(null), z = n(null), ee = n(null), B = n(null), V = /* @__PURE__ */ new WeakMap(), te = /* @__PURE__ */ new WeakMap(), H = typeof window < "u" ? u : s;
function U(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
function ne(e, t) {
	U(e, t);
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
var W = 500;
function re() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < W;
			return e.current = -1e400, t;
		}
	}), []);
}
var ie, ae = () => typeof matchMedia == "function" && (ie === void 0 && (ie = matchMedia("(prefers-reduced-motion: reduce)") ?? null), ie?.matches ?? !1), oe = () => o(R) !== null, se = () => o(R)?.scene ?? null, ce = () => o(R)?.engine ?? null, G = () => o(ee);
function K() {
	let e = se(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function le(e) {
	let t = o(R), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(B), [s, c] = p(null), [l, u] = p(null);
	e.labelsInGlass && s?.closest("[data-lg-ignore]") && (e = {
		...e,
		labelsInGlass: !1
	});
	let d = f(e);
	H(() => {
		d.current = e;
	});
	let m = f(null);
	H(() => {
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
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: w, shadowLift: T, appearance: E, adaptive: D, specular: O, steady: k } = e;
	return H(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), s.setAttribute("data-lg-appearance", E ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		E,
		x
	]), H(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && de(e.options, d.current) || l.update(d.current);
	}, [
		l,
		ue(h),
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
		k
	]), {
		ref: a((e) => c(e), []),
		element: s,
		surface: l
	};
}
var ue = (e) => Array.isArray(e) ? e.join(",") : e, q = [
	"smoothing",
	"material",
	"tint",
	"labelsInGlass",
	"bleed",
	"body",
	"overhang",
	"lensHeight",
	"floating",
	"shadowLift",
	"appearance",
	"adaptive",
	"specular",
	"steady"
];
function de(e, t) {
	if (ue(e.radius) !== ue(t.radius)) return !1;
	for (let n of q) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function J(e) {
	let t = o(ee), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function Y(...e) {
	return a(X(...e), e);
}
function X(...e) {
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
function et(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return H(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function tt(e, t, n, r, i) {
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
function nt(e, t, n, r, i) {
	let s = o(R), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	H(() => {
		p.current = n;
	});
	let m = f(null);
	return H(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? V.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || ot(e, n);
		} : r === "still" ? () => !1 : null, o = tt(e, t, () => p.current, l.sameShapes, a);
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
var rt = null, it = NaN, at = !1;
function ot(e, t) {
	return (e !== it || t !== rt) && (it = e, rt = t, at = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), at;
}
var Z = /* @__PURE__ */ new Map(), st = () => {
	for (let [e, t] of Z) e.style.inset !== t && (e.style.inset = t);
	Z.clear();
};
function ct(e, t, n) {
	if (!e) return;
	let r = n[0]?.rect, i = r ? `${r.y}px ${t.width - r.x - r.width}px ${t.height - r.y - r.height}px ${r.x}px` : "0px";
	Z.size === 0 && queueMicrotask(st), Z.set(e, i);
}
function lt(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = t.offsetWidth / (r.width || 1), a = t.offsetHeight / (r.height || 1);
	return {
		x: (n.left - r.left) * i,
		y: (n.top - r.top) * a,
		width: n.width * i,
		height: n.height * a
	};
}
function ut(e, t) {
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
function dt(e, t, n, r = !0) {
	let i = f(n);
	H(() => {
		i.current = n;
	});
	let [a, o] = p(!1);
	return H(() => {
		if (!e || !t || !r) return;
		let n = e.createDragPad(t, {
			down: (e) => i.current.down(e),
			move: (e) => i.current.move(e),
			up: (e) => i.current.up(e)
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
	e ? e.glide(t, n, r) : n && _(t, n);
}
function en(e, t, n = !1) {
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
var tn = null, nn = null, rn = () => tn ??= Promise.all([
	import("./engine-DLitbkCM.js"),
	import("./client-zKAcXzyv.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-C6Cmk2y5.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), nn = e), (e) => {
	throw tn = null, e;
}), an = () => {
	typeof window < "u" && (nn ? import("./client-zKAcXzyv.js").then((e) => e.warmRenderWorker()) : rn()).catch(() => {});
};
function on(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.specular, t.specular);
}
function sn({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", specular: m = !1, children: h, ref: g, ..._ }) {
	let [v, y] = p(null), [b, S] = p(null), C = Y(y, g), w = {
		material: n,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		toneFlips: u,
		specular: m
	}, T = f(w);
	H(() => {
		T.current = w;
	});
	let E = f(null);
	l(() => x(), []), H(() => {
		if (!v) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? v.closest(t) : null, a = T.current;
			n = r.createGlassScene({
				root: e ?? i ?? v,
				...a
			}), E.current = {
				scene: n,
				options: a
			}, S({
				scene: n,
				engine: r
			});
		};
		return nn ? i(nn) : rn().then((e) => {
			r && i(e);
		}, (e) => {
			r && console.error("liquid-glass: the engine failed to load", e);
		}), () => {
			r = !1, n?.destroy(), S(null);
		};
	}, [
		v,
		e,
		t
	]);
	let D = b?.scene ?? null;
	H(() => {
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
		e?.scene === D && on(e.options, t) || D.configure(t);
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
	return /* @__PURE__ */ M("div", {
		..._,
		ref: C,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ M(R, {
			value: k,
			children: /* @__PURE__ */ M(F, {
				value: r,
				children: h
			})
		})
	});
}
// src/scene/ios/forecast.ts
var cn = 1.2, ln = w.tickMs / 1e3;
function un(e, t) {
	let n = e.save(), r = [];
	try {
		for (let e = 1; e * ln <= cn; e += 1) {
			let n = t(ln, e * ln);
			if (r.push(n), !n.moving) break;
		}
	} finally {
		n();
	}
	return r;
}
var dn = (e, t) => un({ save: () => v(e) }, (n) => {
	let r = !1;
	for (let t of e) r = T(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function er(e, t) {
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
function tr(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function nr({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
function rr({ specular: e, material: t, tint: n, radius: r, labelsInGlass: i, bleed: s, appearance: c, adaptive: l, pressScale: u, ref: p, type: m = "button", children: h, onPointerDown: g, onPointerMove: _, onPointerUp: v, onPointerCancel: y, onLostPointerCapture: b, onKeyDown: x, onKeyUp: S, onBlur: C, ...w }) {
	let T = ce(), E = se(), D = o(B), { ref: O, surface: k, element: A } = le({
		specular: e,
		radius: r,
		material: t,
		tint: n,
		labelsInGlass: i,
		bleed: s,
		appearance: c,
		adaptive: l,
		overhang: T ? 11 + T.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), j = Y(O, p), P = d(() => T?.createPressMachine({
		scale: u,
		reducedMotion: ae
	}), [T, u]), F = f(null), I = f(null), L = f(null), R = "data-lg-select-trigger" in w, z = nt(k, "press", (e, t, n) => {
		if (!P || !T) return {
			shapes: [],
			moving: !1
		};
		P.size(n.size.width, n.size.height);
		let r = P.advance(t), a = !r.moving && !P.pressed && r.light === 0 && r.scale === 1, o = a ? [] : T.pressShapes(r, n.radii), { width: s, height: c } = n.size, l = tr(r.body, s, c), u = E?.controllers && r.moving ? er(P.revision, () => un(P, (e) => P.advance(e))) : void 0;
		l ? V.set(n.element, r.body) : V.delete(n.element), u ? te.set(n.element, u) : te.delete(n.element);
		let d = u?.plan((e) => ({ transform: tr(e.body, s, c) })), f = i && !D;
		return I.current && $(E, I.current, { transform: f ? "" : l }, f ? void 0 : d), L.current && (R || L.current.style.borderRadius || L.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (L.current.style.borderRadius = l && o[0] ? nr(r.body, o[0].radii) : "", $(E, L.current, { transform: l }, d)), a && n.element.removeAttribute("data-lg-press"), {
			shapes: o,
			moving: r.moving
		};
	}, "still");
	H(() => () => {
		F.current = null, A?.removeAttribute("data-lg-press"), A && (V.delete(A), te.delete(A));
	}, [A, P]);
	let ne = (e) => {
		!w.disabled && P && (A?.setAttribute("data-lg-press", "held"), P.press(e), z());
	}, W = a(() => {
		F.current = null, P?.pressed && (A?.setAttribute("data-lg-press", "return"), P.release(), z());
	}, [
		A,
		P,
		z
	]);
	return H(() => {
		w.disabled && W();
	}, [w.disabled, W]), H(() => {
		if (!E?.controllers || !A || !P) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && F.current !== null && (P.move(ut(t, A)), z());
		};
		return A.addEventListener("touchmove", e, { passive: !0 }), () => A.removeEventListener("touchmove", e);
	}, [
		E,
		A,
		P,
		z
	]), /* @__PURE__ */ M("button", {
		...w,
		type: m,
		ref: j,
		"data-lg-button": "",
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || F.current !== null || (F.current = e.pointerId, U(e.currentTarget, e.pointerId), ne(ut(e, e.currentTarget)));
		}, g),
		onPointerMove: Q((e) => {
			e.pointerId === F.current && A && P && (P.move(ut(e, A)), z());
		}, _),
		onPointerUp: Q((e) => {
			e.pointerId === F.current && W();
		}, v),
		onPointerCancel: Q((e) => {
			e.pointerId === F.current && W();
		}, y),
		onLostPointerCapture: Q((e) => {
			e.pointerId === F.current && W();
		}, b),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || ne();
		}, x),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && W();
		}, S),
		onBlur: Q(() => {
			P?.pressed && W();
		}, C),
		children: /* @__PURE__ */ N(ee, {
			value: k,
			children: [/* @__PURE__ */ M("span", {
				ref: I,
				"data-lg-button-face": "",
				children: h
			}), /* @__PURE__ */ M("span", {
				ref: L,
				"data-lg-button-ring": "",
				"data-lg-select-ring": R ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function ir({ onPointerDown: e, disabled: t, ...n }) {
	let r = ar(t);
	return /* @__PURE__ */ M("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function ar(e = !1, t = "action") {
	let n = se(), r = ce(), i = f(null), a = f(null), o = f(null);
	return H(() => () => {
		o.current?.(), a.current?.(), i.current = null;
	}, [
		n,
		r,
		t
	]), H(() => {
		e && o.current?.();
	}, [e]), (s) => {
		if (s.defaultPrevented || s.button !== 0 || e || o.current || !n || !r || ae()) return;
		let { currentTarget: c, pointerId: l } = s;
		if (c.matches(":disabled,[aria-disabled=true]")) return;
		if (t === "surface" && s.target instanceof Element) {
			let e = s.target.closest("button,a,input,select,textarea,[role=button],[data-lg-segmented],[data-lg-slider]");
			if (e && e !== c && c.contains(e)) return;
		}
		let u = i.current ??= r.createPressMachine({
			scale: t === "surface" ? void 0 : t === "row" ? .98 : .945,
			pullLimit: t === "surface" ? r.press.pullLimit : r.press.actionLimit,
			reducedMotion: ae
		}), d = c.ownerDocument.defaultView;
		if (!d) return;
		a.current?.();
		let f = c.getBoundingClientRect(), p = c.offsetWidth, m = c.offsetHeight;
		if (!f.width || !f.height) return;
		let h = (e) => {
			u.move({
				x: (e.clientX - f.left) * p / f.width,
				y: (e.clientY - f.top) * m / f.height
			}), n.requestFrame();
		}, g = (e) => {
			e.pointerId === l && h(e);
		}, _ = (e) => {
			e.targetTouches.length === 1 && e.targetTouches[0] && h(e.targetTouches[0]);
		}, v = (e) => {
			e.pointerId === l && y();
		}, y = () => {
			d.removeEventListener("pointermove", g, !0), c.removeEventListener("touchmove", _), d.removeEventListener("pointerup", v, !0), d.removeEventListener("pointercancel", v, !0), d.removeEventListener("blur", y), o.current = null, u.release(), n.requestFrame();
		};
		o.current = y, d.addEventListener("pointermove", g, !0), n.controllers && s.pointerType === "touch" && c.addEventListener("touchmove", _, { passive: !0 }), d.addEventListener("pointerup", v, !0), d.addEventListener("pointercancel", v, !0), d.addEventListener("blur", y), u.size(p, m), u.press(ut(s, c));
		let b = n.controllers && !c.style.transform && !c.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), x = n.animate((e, t) => {
			let r = u.advance(t), i = tr(r.body, p, m);
			return b ? n.glide(c, { transform: i }, r.moving ? er(u.revision, () => un(u, (e) => u.advance(e))).plan((e) => ({ transform: tr(e.body, p, m) })) : void 0) : i && c.style.getPropertyValue("--_lg-action-transform") !== i ? c.style.setProperty("--_lg-action-transform", i) : i || c.style.removeProperty("--_lg-action-transform"), !u.pressed && !r.moving && a.current?.(), r.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			x(), b && (n.glide(c, null), c.style.transform = ""), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
// src/react/surface.tsx
function or(e, t) {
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
function sr(e) {
	let n = o(B), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = le({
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick, D = ar(!E || !!w?.props.disabled || !!x.disabled, "surface");
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = Y(S, b, w?.props.ref), k = /* @__PURE__ */ M(ee, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...or(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var cr = 24 / 7.33, lr = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap();
function dr(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && ur.get(n);
	if (!n || !r || n.parentElement !== t) return lt(e, t);
	let { x: i, y: a, scale: o } = r, s = e.offsetParent === n ? {
		x: e.offsetLeft,
		y: e.offsetTop,
		width: e.offsetWidth,
		height: e.offsetHeight
	} : lt(e, n);
	return {
		x: n.offsetLeft + i + n.offsetWidth * (1 - o) / 2 + s.x * o,
		y: n.offsetTop + a + n.offsetHeight * (1 - o) / 2 + s.y * o,
		width: s.width * o,
		height: s.height * o
	};
}
function ei(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var ti = 0;
function ni({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
	let h = o(R)?.engine ?? null, g = f(/* @__PURE__ */ new Map()), _ = f({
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
	}, { ref: x, surface: S, element: C } = le({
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
	let w = Y(x, u), T = a((e) => {
		let t = ei(e);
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
		let t = Math.max(0, i) * cr * (lr.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph");
		for (let i of g.current.values()) {
			if (!i.element.isConnected || i.element.hasAttribute("data-lg-hidden")) continue;
			let a = r ? dr(i.element, e) : lt(i.element, e), o = r ? a.width / (i.element.offsetWidth || 1) : 1;
			if (o <= .001) continue;
			let s = [...i.layers.values()].flat(), c = !i.element.hasAttribute("data-lg-group-shaped");
			(i.options.body ?? !0) && c && !s.some((e) => e.role === "body") && s.unshift({
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: a.width / o,
					height: a.height / o
				},
				radii: T(i),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			});
			for (let e of s) n.push({
				...e,
				stretchLabels: !1,
				taperMerge: r && c && e.role === "body",
				rect: {
					x: e.rect.x * o + a.x,
					y: e.rect.y * o + a.y,
					width: e.rect.width * o,
					height: e.rect.height * o
				},
				radii: o === 1 ? e.radii : [
					e.radii[0] * o,
					e.radii[1] * o,
					e.radii[2] * o,
					e.radii[3] * o
				],
				merge: e.role === "body" && c ? t : e.merge
			});
		}
		let a = 0, o = e.offsetWidth, s = e.offsetHeight;
		for (let t of g.current.values()) {
			if (!t.element.hasAttribute("data-lg-group-shaped")) continue;
			let n = lt(t.element, e), r = Math.max(n.width, n.height) / 3;
			a = Math.max(a, -n.x + r, -n.y + r, n.x + n.width - o + r, n.y + n.height - s + r);
		}
		for (let e of n) a = Math.max(a, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - o, e.rect.y + e.rect.height - s);
		let c = Math.ceil((a + 4) / 32) * 32;
		return c > v.current && (v.current = c, _.current.surface?.update(y())), n;
	}, [T, i]), D = nt(S, "members", () => ({
		shapes: E(),
		moving: !1
	}), "layout"), O = a(() => {
		_.current.surface?.setShapes(E(), "members"), D();
	}, [E, D]), k = d(() => ({ join(e, t) {
		let n = {
			id: ti += 1,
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
				return ei(n);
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
	return /* @__PURE__ */ M("div", {
		"data-lg-group": "",
		...m,
		ref: w,
		children: /* @__PURE__ */ M(ee, {
			value: S,
			children: /* @__PURE__ */ M(B, {
				value: k,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function ri(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = se(), p = f(m(Number(t))), _ = f(n), v = f(i);
	return H(() => {
		_.current = n, v.current = i;
	}), H(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			h(t, n);
			return;
		}
		if (ae() || !t.active && t.value === n) {
			h(t, n), _.current(n), v.current?.();
			return;
		}
		g(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, m = () => d?.controllers ? er(i, () => dn([t], () => t.value).map((e) => e.value)) : void 0;
		return _.current(t.value, m()), en(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = T(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), _.current(t.value, i ? m() : void 0), i || v.current?.(), i;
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
function ii(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function ai({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = Y(l, s), d = se(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			lr.set(n, ii(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : ii(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? ur.set(r, o(e)) : ur.delete(r), $(d, r, s(e), t?.plan(s));
			}
		}
	}, h = ri(t, t, m, {
		openResponse: .46,
		openDamping: .91,
		closeResponse: .42
	});
	return H(() => {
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
	]), /* @__PURE__ */ M(ni, {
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
		children: e.toArray(o).map((e, n) => /* @__PURE__ */ M("div", {
			"data-lg-piece": "",
			inert: !t && n > 0,
			children: e
		}, typeof e == "object" && "key" in e ? e.key : n))
	});
}
// src/react/page-control.tsx
var oi = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function si({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = I(), [v, y] = et(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = se(), [x, S] = p(null), C = Y(h, S), w = f(null), T = f(null), E = Math.max(0, oi(e)), D = Math.min(E, Math.max(3, oi(i))), O = (e) => Math.max(0, Math.min(E - 1, oi(e))), k = O(v), A = Math.min(E - D, Math.max(0, k - Math.floor(D / 2))), j = (e, t, n = !1) => {
		let r = T.current;
		if (!r || o || t !== r.id) return;
		if (r.touch) {
			if (!r.active) return;
			let t = performance.now();
			for (r.samples.push({
				x: e,
				time: t
			}); r.samples.length > 20 || t - r.samples[0].time > 120;) r.samples.shift();
			if (!r.moved && Math.abs(e - r.origin) <= 16) return;
			r.moved = !0;
		}
		let i = (e - (r.touch ? r.origin : r.start)) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n ? Math.min(D - 1, Math.max(0, a)) : a;
		y(O(r.first + s));
	}, N = (e, t, n = !1) => {
		let r = x?.querySelector("[data-lg-dots]");
		if (!x || !r || o || T.current || !D) return !1;
		let i = t === null ? lt(r, x) : r.getBoundingClientRect(), a = getComputedStyle(x).direction === "rtl", s = i.width / D || 15.5, c = i.x + (a ? i.width - s / 2 : s / 2);
		return T.current = {
			id: t,
			touch: n,
			origin: e,
			page: k,
			active: !n,
			moved: !1,
			samples: [],
			start: n ? c + (a ? -1 : 1) * (k - A) * s : c,
			first: n ? k : A,
			pitch: s,
			rtl: a,
			timer: n ? window.setTimeout(() => {
				let n = T.current;
				n && n.id === t && (n.active = !0, w.current = null, n.samples.push({
					x: e,
					time: performance.now()
				}), x.setAttribute("data-lg-scrubbing", ""));
			}, 150) : null
		}, n || j(e, t, !0), !0;
	}, P = (e) => {
		let t = T.current;
		if (!t || (t.timer !== null && window.clearTimeout(t.timer), x?.removeAttribute("data-lg-scrubbing"), T.current = null, !e || !t.touch || o)) return;
		let n = t.rtl ? -1 : 1, r = performance.now();
		if (t.active) {
			let e = t.samples[0], i = t.samples.at(-1);
			if (e && i && i.time > e.time && r - i.time < 120) {
				let t = n * (i.x - e.x) * 1e3 / (i.time - e.time);
				Math.abs(t) > 800 && y(t > 0 ? E - 1 : 0);
			}
			return;
		}
		if (E === 2) {
			y(1 - t.page);
			return;
		}
		let i = w.current, a = i && r - i.time < 750 && Math.abs(t.origin - i.x) <= 8 ? i.direction : Math.abs(t.origin - t.start) <= 3.75 ? 0 : Math.sign(t.origin - t.start) * n;
		w.current = {
			x: t.origin,
			time: r,
			direction: a
		}, a && y(O(t.page + a));
	}, F = dt(b, x, {
		down: ({ x: e }) => N(e, null, !0),
		move: ({ x: e }) => j(e, null),
		up: P
	}, !o);
	if (H(() => () => {
		let e = T.current;
		e?.timer != null && window.clearTimeout(e.timer), x?.removeAttribute("data-lg-scrubbing"), T.current = null;
	}, [x, o]), !E || E === 1 && a) return null;
	let L = (e, t = !1) => {
		T.current?.id === e.pointerId && P(t);
	};
	return /* @__PURE__ */ M(sr, {
		...g,
		ref: C,
		radius: "capsule",
		floating: !0,
		role: "slider",
		"aria-label": g["aria-label"] ?? "Page",
		"aria-valuemin": 1,
		"aria-valuemax": E,
		"aria-valuenow": k + 1,
		"aria-valuetext": g["aria-valuetext"] ?? `${k + 1} of ${E}`,
		"aria-disabled": o || void 0,
		tabIndex: o ? -1 : g.tabIndex ?? 0,
		"data-lg-pages": "",
		onPointerDown: (e) => {
			s?.(e), o || e.defaultPrevented || e.button !== 0 || T.current || F && e.pointerType === "touch" || N(e.clientX, e.pointerId, e.pointerType === "touch") && U(e.currentTarget, e.pointerId);
		},
		onPointerMove: (e) => {
			c?.(e), e.defaultPrevented || j(e.clientX, e.pointerId);
		},
		onPointerUp: (e) => {
			l?.(e), L(e, !0);
		},
		onPointerCancel: (e) => {
			u?.(e), L(e);
		},
		onLostPointerCapture: (e) => {
			d?.(e), L(e);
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
		}, m),
		children: /* @__PURE__ */ M("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: D }, (e, t) => {
				let n = A + t, r = t === 0 && A > 0 || t === D - 1 && A + D < E;
				return /* @__PURE__ */ M("span", {
					"data-lg-dot": "",
					"data-edge": r || void 0,
					"data-selected": k === n || void 0
				}, n);
			})
		})
	});
}
// src/motion/menu.ts
var ci = {
	dampingRatio: .75,
	response: .35
}, li = {
	dampingRatio: .8,
	response: .49
}, ui = {
	dampingRatio: 1,
	response: .14
}, di = {
	dampingRatio: 1,
	response: .21
}, ea = {
	dampingRatio: .8,
	response: .315
};
function ta() {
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
function na(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? ci : li;
	if (g(e.open, r, i), g(e.trigger, 1 - r, i), g(e.kick, +!n, ui), g(e.groupKick, n || t ? 0 : 1, li), g(e.round, t && n ? 0 : 1, i), g(e.scale, n ? 1 : 2, di), g(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), g(e.label, r, t ? di : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ra(e)) h(t, t.target);
}
var ra = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function ia(e, t) {
	let n = e.open.target === 1, r = n ? ci : li, i = e.elapsed;
	e.elapsed += t;
	let a = !1;
	function o(n, r, o, s) {
		i < r && e.elapsed >= r ? (T(n, r - i), g(n, o, s), a = T(n, e.elapsed - r) || a) : a = T(n, t) || a;
	}
	for (let n of [
		e.open,
		e.label,
		e.trigger
	]) a = T(n, t) || a;
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, li), o(e.scale, n ? .084 : .07, 1, ea), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var aa = (e, t, n) => e + (t - e) * n, oa = (e) => Math.min(1, Math.max(0, e)), sa = (e) => {
	let t = oa(e);
	return t * t * (3 - 2 * t);
};
function ca(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = aa(f, 1, d), m = n.width * p, h = t.popover ? aa(n.width * f, n.height, d) : aa(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, oa((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : sa((d - .06) / .2), w = aa(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = oa(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * oa(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = aa(A, M, C), N = aa(j, N, C);
	let P = a ? 0 : 1 - sa((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, aa(t.radius, n.width, oa(e.round.value)) * p),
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
		iconAlpha: i ? 1 - oa(d) : oa(w),
		contentAlpha: oa(e.label.value) * (a ? sa((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * aa(.65, .2, oa((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * oa(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function la(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
function ua(e, t) {
	e.style.filter !== t && (e.style.filter = t);
}
// src/react/panel-morph.ts
var da = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function eo(e, t, n, r = 1, i = null) {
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
function to(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function no(e, t, n) {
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
var ro = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, io = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, ao = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function oo() {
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
var so = /* @__PURE__ */ new WeakMap();
function co(e, t) {
	if (!e?.controllers) return () => {};
	so.set(t, (so.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = so.get(t) - 1;
		so.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var lo = /* @__PURE__ */ new WeakMap();
function uo({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || ae() || !!s?.error;
	na(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), g = n.current;
	if (!g) return;
	if (c && h) {
		let e = g.button, n = g.panel, i = V.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (lo.get(c) ?? 0)) && (lo.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && no(o.current, g.button, r);
	let _ = s?.controllers, y = i.hasAttribute("data-lg-popover-clip"), b = y && c && !m ? co(s, c.element) : () => {}, x = !1, S = performance.now(), C = y || !!_, w = oo(), T = !1, E = (t, n) => ca(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: y,
		still: C,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return C ? { opacity: t } : {
			transform: io(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : ao(e)
	} : {
		opacity: "0",
		transform: ao(e)
	}, k = (n) => {
		let i = h ? te.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return er(`${S}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? V.get(r) : void 0, s = 0;
			return un({ save: () => function(e) {
				let t = v(ra(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: ia(e, r) && !(t && ro(e)),
				view: E(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = E(f, h ? V.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? da : null, v = [eo(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && v.push(eo(p.button, 1e400, p.merge, 1, g)), c?.setShapes(v, "morph");
		let b = _ && s && c && !m && !l, S = p;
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
		if (C ? S && $(s, y ? i : a, D(S)) : (a.style.transformOrigin = io(p) ? "" : p.anchorRest, ua(a, t ? la(p.blur, p.contentAlpha) : ""), $(s, a, D(p))), !u) return;
		let j = h && p.buttonScale > .01 ? ao(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
		if (N && h) {
			if (_ && x && p.buttonScale <= .01 && r.hasAttribute("data-lg-face-proxied")) return;
			if (x = p.buttonScale <= .01, $(s, N, O(p), A?.plan(O)), N.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - p.grown / .14));
				N.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		j && r.style.setProperty("--lg-menu-icon-transform", j), r.style.setProperty("--lg-menu-icon", M);
	}, j = () => {
		b(), t ? c?.setShapes([], "morph") : (to(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = en(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), T = !0;
		let i = ia(e, r), a = _ && t && ro(e);
		return a && na(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !y && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), b();
	};
}
// src/react/callout.tsx
var es = 10;
function ts(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - es / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: es,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: es,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: es
	} : {
		x: -11,
		y: l,
		width: 12,
		height: es
	};
}
function ns(e, t, n) {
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
function rs({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = is({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ M("div", {
		...c,
		"data-lg-callout": "",
		ref: l,
		style: {
			borderRadius: t,
			...c.style
		},
		children: /* @__PURE__ */ M(ee, {
			value: u,
			children: s
		})
	});
}
function is({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s }) {
	let { ref: c, element: l, surface: u } = le({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), d = Y(c, o), f = se();
	return H(() => f?.requestFrame(), [f, e]), nt(e ? u : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !l) return {
			shapes: ns(i.size, i.radii, null),
			moving: !1
		};
		let a = lt(e, l), o = V.get(e), c = ts(i.size, t, o ? {
			...o,
			x: a.x + o.x,
			y: a.y + o.y
		} : a);
		return {
			shapes: ns(i.size, i.radii, c),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: d,
		surface: u
	};
}
// src/react/dialog.tsx
var as = .404, os = {
	dampingRatio: 1,
	response: 2 * Math.PI * as / 9.233413476
}, ss = {
	dampingRatio: .82,
	response: .32
}, cs = {
	dampingRatio: .96,
	response: .19
}, ls = {
	dampingRatio: 1,
	response: .16
}, us = {
	dampingRatio: 1,
	response: .135
}, ds = {
	dampingRatio: 1,
	response: .22
}, ec = {
	dampingRatio: 1,
	response: .15
};
function tc(e = 0) {
	return {
		scale: m(e ? 1 : 1.2),
		shift: m(e),
		alpha: m(0),
		scrim: m(0)
	};
}
function nc(e, t, n, r = 0) {
	let i = r !== 0;
	g(e.scale, 1, os), g(e.shift, t ? 0 : r, t ? ss : cs), g(e.alpha, Number(t), i ? t ? ls : us : os), g(e.scrim, Number(t), i ? t ? ds : ec : os), n && (h(e.scale, e.scale.target), h(e.shift, e.shift.target), h(e.alpha, e.alpha.target), h(e.scrim, e.scrim.target));
}
function rc(e, t) {
	let n = T(e.scale, t);
	return n = T(e.shift, t) || n, n = T(e.alpha, t) || n, n = T(e.scrim, t) || n;
}
function ic(e, t) {
	let n = {
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: ac(n.alpha.value),
		backdrop: ac(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (rc(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 && n.alpha.value >= .998 : n.alpha.value <= .008 && n.scrim.value <= .008) || e === 59) {
			for (let e of Object.values(n)) h(e, e.target);
			i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var ac = (e) => Math.min(1, Math.max(0, e)), oc = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function sc(e) {
	return [...e.querySelectorAll(oc)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var cc = (e) => e.props, lc = (e) => e && i(e) ? cc(e).ref : void 0, uc = (e) => e, dc = n(null), el = (e) => {
	let t = o(dc);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function tl({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = et(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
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
	return /* @__PURE__ */ M(dc, {
		value: C,
		children: o
	});
}
function nl({ render: e, ref: n, onClick: r, ...a }) {
	let o = el("GlassDialogTrigger"), s = Y(o.trigger, n, lc(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(uc(e), {
			...or(cc(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? cc(e).children);
	}
	return /* @__PURE__ */ N(rr, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && P(a.children, o.faceHost)]
	});
}
function rl({ container: e, ...t }) {
	let n = o(R), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? P(/* @__PURE__ */ M(B, {
		value: null,
		children: /* @__PURE__ */ M(il, { ...t })
	}), r) : null;
}
function il({ material: e, tint: t, appearance: n, adaptive: r, radius: i = 34, placement: a = "center", width: o, backdrop: c = !0, contained: l = !1, autoFocus: u = !0, style: d, children: m, onKeyDown: g, ref: _, ...v }) {
	let y = el("GlassDialogPopup"), x = se(), [S, C] = p(y.open), w = f(null), T = f(null), E = f(null), D = f(null), O = f(null), k = f(!1);
	y.open && !S && C(!0);
	let { ref: A, surface: j } = le({
		body: !0,
		floating: !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		appearance: n,
		adaptive: r,
		radius: i,
		overhang: 28,
		labelsInGlass: !1
	}), P = Y(w, A, _);
	if (H(() => {
		if (!S) return;
		let e = w.current, t = T.current;
		if (!e || !t) return;
		let n = y.open;
		if (n && x?.controllers && !x.error && !j) return;
		let r = a === "bottom", o = r ? e.offsetHeight + 40 : void 0, s = D.current ??= tc(o), c = ae(), l = !!(j && x && !x.error);
		nc(s, n, c, o);
		let u = l && !r && !c && !!x?.controllers, d = u ? co(x, e) : () => {}, f = () => {
			let a = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = ac(s.alpha.value), d = ac(s.scrim.value), f = r && n ? 3.2 * (1 - c) : 0;
			E.current && $(x, E.current, { opacity: String(d) });
			let p = n && Math.abs(a - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (p) j?.setShapes([], "dialog");
				else {
					let t = j?.size.width || e.offsetWidth, n = j?.size.height || e.offsetHeight, r = t * a, s = n * a, l = (t - r) / 2, u = (n - s) / 2 + o;
					j?.setShapes([function(e, t, n) {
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
					}, i * a, c)], "dialog");
				}
				$(x, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(x, t, {
					transform: p || u ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				}), ua(t, la(f, c));
			} else $(x, e, {
				transform: p ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(x, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), ua(t, la(f, c));
		}, p = () => {
			d(), n ? (l && j?.setShapes([], "dialog"), $(x, e, null), E.current && $(x, E.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(x, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), E.current && (E.current.style.opacity = "1")) : (D.current = null, C(!1));
		};
		if (r && !c && x?.controllers && !x.error && E.current) {
			let t = ic(s, n), r = b(x, [{
				element: e,
				frame: ({ transform: e, opacity: t }) => ({
					transform: e,
					opacity: t
				})
			}, {
				element: E.current,
				frame: (e) => ({ opacity: e.backdrop })
			}], t, {
				releaseOnFinish: n,
				interrupt: (e) => rc(s, e),
				done: () => {
					for (let e of Object.values(s)) h(e, e.target);
					p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), c) {
			p();
			return;
		}
		let m = performance.now(), g = m, _ = en(x, (e) => {
			let t = Math.max(0, (e - g) / 1e3);
			g = Math.max(e, g);
			let i = rc(s, t);
			if (!r && (e - m) / 1e3 >= as) {
				for (let e of Object.values(s)) h(e, e.target);
				return f(), p(), !1;
			}
			return f(), !i || r && !n && s.alpha.value <= .008 && s.scrim.value <= .008 ? (p(), !1) : !0;
		}, r);
		return () => {
			_(), d();
		};
	}, [
		y.open,
		S,
		x,
		j,
		i,
		a
	]), s(() => {
		if (y.open && !k.current) {
			k.current = !0;
			let e = document.activeElement;
			if (O.current = e instanceof HTMLElement ? e : null, u && w.current) {
				let e = w.current;
				(e.querySelector("[autofocus]") ?? sc(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!y.open && k.current) {
			k.current = !1;
			let e = w.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((y.trigger.current?.isConnected ? y.trigger.current : null) ?? (O.current?.isConnected ? O.current : null))?.focus({ preventScroll: !0 }), O.current = null;
		}
	}, [
		y.open,
		y.trigger,
		u
	]), s(() => {
		if (!y.open || !y.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), y.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [y]), !S) return null;
	let F = (e) => {
		let t = w.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = sc(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ N("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": a,
		"data-contained": l ? "" : void 0,
		style: { pointerEvents: y.open ? void 0 : "none" },
		children: [/* @__PURE__ */ M("div", {
			ref: E,
			"data-lg-dialog-backdrop": "",
			"data-dim": c ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				y.open && y.dismissible && e.target === e.currentTarget && y.setOpen(!1);
			}
		}), /* @__PURE__ */ M("div", {
			...v,
			ref: P,
			id: y.popupId,
			role: y.role,
			"aria-modal": "true",
			"aria-labelledby": v["aria-label"] ? void 0 : v["aria-labelledby"] ?? (y.hasTitle ? y.titleId : void 0),
			"aria-describedby": v["aria-describedby"] ?? (y.hasDescription ? y.descriptionId : void 0),
			inert: !y.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: o,
				borderRadius: i,
				"--lg-dialog-radius": `${i}px`,
				...d
			},
			onKeyDown: Q(F, g),
			children: /* @__PURE__ */ M(ee, {
				value: j,
				children: /* @__PURE__ */ M("div", {
					ref: T,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: m
				})
			})
		})]
	});
}
function al({ id: e, children: t, ...n }) {
	let r = el("GlassDialogTitle"), i = r.registerTitle;
	return H(() => i(), [i]), /* @__PURE__ */ M("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function ol({ id: e, ...t }) {
	let n = el("GlassDialogDescription"), r = n.registerDescription;
	return H(() => r(), [r]), /* @__PURE__ */ M("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function sl({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ M("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function cl({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = el("GlassDialogAction");
	return /* @__PURE__ */ M(ir, {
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
function ll({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ M(cl, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var ul = (e) => !!e && e !== "none";
function dl(e) {
	return ul(e.transform) || ul(e.translate) || ul(e.rotate) || ul(e.scale) || ul(e.perspective) || ul(e.filter) || ul(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function eu(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (dl(getComputedStyle(t))) return t;
	return null;
}
function tu(e) {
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
function nu(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/submenu-motion.ts
var ru = .4, iu = .03125, au = (e) => Math.min(1, Math.max(0, e)), ou = (e) => {
	let t = au(e);
	return t * t * (3 - 2 * t);
};
function su(e, { panel: t, side: n }, r, i) {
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
			alpha: au(e * 2.5),
			rows: au(e * 4)
		};
	}
	let s = ru + .6 * e, c = {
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
		alpha: au(e * 2.2),
		rows: ou((e - .55) / .4)
	};
}
function cu(e, t, n) {
	e && (e.style.scale = String(1 - iu * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function lu({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, g = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, _ = oo(), v = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([eo(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = _.push(a, o, e), _.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(au(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, y = (e) => i.current && su(e, i.current, r, d), b = () => {
		g(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, x = performance.now(), S;
	if (n) {
		let t = x, n = au(e.value), r = y(n);
		S = (a) => {
			let o = au((a - t) / 84), s = k([
				.22,
				.62,
				.34,
				1
			], o), u = 1 - .16 * s;
			if (r && i.current) {
				let { width: e, height: t } = i.current.panel, { box: n } = r;
				v({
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
			return c && (c.style.scale = String(1 - n * iu * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (h(e, 0), b(), !1);
		}, S(t);
	} else {
		let t = () => {
			cu(c, l, e.value);
			let t = y(e.value);
			t && v(t);
		};
		S = (n) => {
			let r = T(e, Math.max(0, (n - x) / 1e3));
			return x = Math.max(x, n), t(), r || b(), r;
		}, t();
	}
	let C = en(a, S);
	return () => {
		C(), g();
	};
}
// src/react/menu.tsx
var uu = {
	dampingRatio: .75,
	response: .35
}, du = {
	dampingRatio: .8,
	response: .49
}, ed = n(null), td = n(null), nd = (e) => {
	let t = o(ed);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function rd({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = et(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = c(), v = a((e, t, n) => {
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
	return /* @__PURE__ */ M(ed, {
		value: y,
		children: r
	});
}
var id = rd;
function ad({ ref: e, onClick: n, onKeyDown: r, render: a, ...o }) {
	let s = nd("GlassMenuTrigger"), c = Y(s.trigger, e, dd(a)), l = {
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
		return t(ef(a), {
			...or(ud(a), {
				...n,
				...l
			}),
			ref: c
		}, e ?? ud(a).children);
	}
	let u = /* @__PURE__ */ M("span", {
		"data-lg-menu-face": "",
		children: o.children
	});
	return /* @__PURE__ */ N(rr, {
		...o,
		...l,
		ref: c,
		specular: !1,
		"data-lg-face-proxied": s.faceHost ? "" : void 0,
		children: [u, s.faceHost && P(u, s.faceHost)]
	});
}
var od = 725, sd = 400, cd = 150;
function ld({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = nd("GlassContextMenuTrigger"), _ = Y(g.trigger, a, dd(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = I(), x = (e, t, n) => g.setOpen(!0, n, {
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
				}, od)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= cd ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= sd && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(ef(e), {
		...or(ud(e), {
			...h,
			...C
		}),
		ref: _
	}, o ?? ud(e).children) : /* @__PURE__ */ M("div", {
		...h,
		...C,
		ref: _,
		children: o
	});
}
var ud = (e) => e.props, dd = (e) => e && i(e) ? ud(e).ref : void 0, ef = (e) => e, tf = "[data-lg-menu-item]:not([aria-disabled=true])", nf = 150, rf = 600, af = 8;
function of(e, t, n) {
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
function sf(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var cf = 6;
function lf(e, t, n, r, i, a, o, s = tu(null)) {
	let { width: c, height: l } = s, u = af, d = n === "top" || n === "bottom", f = d ? e.y : e.x, p = d ? e.height : e.width, m = d ? l : c, h = d ? t.height : t.width, g = o === "over" ? f + i : f + p + i, _ = o === "over" ? f + p - i : f - i, v = m - u - g, y = _ - u, b = n === "bottom" || n === "right", x = b;
	b && h > v && y > v && (x = !1), !b && h > y && v > y && (x = !0);
	let S = Math.max(0, Math.min(h, m - 16)), C = x ? g : _ - S;
	C = Math.min(Math.max(C, u), m - u - S);
	let w = d ? e.x : e.y, T = d ? e.width : e.height, E = d ? c : l, D = d ? t.width : Math.min(t.height, E - 16), O = r === "start" ? w + a : r === "end" ? w + T - D - a : w + (T - D) / 2;
	O = Math.min(Math.max(O, u), E - u - D);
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
function uf(e) {
	return /* @__PURE__ */ M(ep, { ...e });
}
var df = n(null);
function ep(e) {
	let t = nd("GlassMenuPopup"), n = o(R), r = o(df), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? P(/* @__PURE__ */ M(B, {
		value: null,
		children: /* @__PURE__ */ M(df, {
			value: s,
			children: /* @__PURE__ */ M(tp, { ...a })
		})
	}), s) : null;
}
function tp({ side: e = "bottom", align: t = "start", offset: n = 0, alignOffset: r = 0, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: _ = 532, width: v, style: y, children: b, onKeyDown: x, onPointerMove: C, onPointerLeave: w, ref: E, role: D = "menu", alignItem: O = !1, keepTrigger: A = !1, ...P }) {
	let F = nd("GlassMenuPopup"), I = se(), L = f(null), [R, B] = p(F.open), [V, te] = p(null), U = f(F.open);
	H(() => {
		U.current = F.open;
	}, [F.open]);
	let ne = f(null), W = f(null), re = f(void 0), ie = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(re.current), []);
	let [oe, ce] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), G = oe.open, K = a((e, t = !1) => ce((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), ue = d(() => ({
		openSub: F.open ? G : null,
		swapped: oe.swapped,
		closing: !F.open,
		setOpenSub: K
	}), [
		G,
		oe.swapped,
		K,
		F.open
	]), q = (e) => [...e.querySelectorAll(tf)].filter((t) => t.closest("[data-lg-menu-popup]") === e), de = f(m());
	F.open && !R && B(!0);
	let J = f(null), X = f(null), et = f(null), [tt, nt] = p({
		up: !1,
		down: !1
	}), rt = a(() => {
		let e = J.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		nt((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), it = F.setFaceHost, at = a((e) => {
		et.current = e, it(e);
	}, [it]), ot = f(null), Z = f(null), st = f(null), ct = f(!1), { ref: lt, surface: ut } = le({
		body: !0,
		floating: !0,
		liftable: !F.sub,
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
	}), dt = Y(L, lt, E), $ = f(void 0), tn = a(() => {
		let i = L.current, a = J.current;
		if (!i || !a) return;
		let o = F.trigger.current, s = F.sub ? null : F.point;
		$.current === void 0 && ($.current = eu(i));
		let c = tu($.current), l = null;
		if (s ? l = nu(c, {
			left: s.x,
			top: s.y,
			width: 0,
			height: 0
		}) : o && (l = nu(c, o.getBoundingClientRect())), !l) return;
		let u = F.stacked ? o?.closest("[data-lg-menu-popup]") : null;
		if (u && o) {
			let e = o.closest("[data-lg-menu-content]"), t = e && o.offsetParent === e ? u.offsetTop + o.offsetTop - e.scrollTop : l.y;
			l = {
				...l,
				x: u.offsetLeft,
				width: u.offsetWidth,
				y: t - 10
			}, i.style.width = `${l.width}px`;
		} else if (F.sub && o) {
			let e = o.closest("[data-lg-menu-popup]");
			if (e) {
				let t = nu(c, e.getBoundingClientRect()), n = sf(o, e);
				l = {
					x: t.x,
					width: t.width,
					y: n === null ? l.y : t.y + n,
					height: o.offsetHeight
				};
			}
		}
		i.style.setProperty("--lg-anchor-width", `${l.width}px`);
		let d = {
			width: i.offsetWidth,
			height: Math.min(_, a.scrollHeight)
		}, f = getComputedStyle(i).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, p = lf(l, d, u ? "bottom" : e, s || u ? "start" : f, s || u ? 0 : n, u ? 0 : F.sub ? r - cf : r, F.sub && !u || A ? "beside" : "over", c);
		F.sub && (i.style.transformOrigin = u ? "50% 0%" : p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), h = p.top;
		if (u) h = Math.min(Math.max(af, l.y), c.height - af - p.maxHeight);
		else if (O && !F.sub && !s && !A) {
			let e = a.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? a.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ct.current && a.scrollHeight > p.maxHeight && (ct.current = !0, a.scrollTop = Math.max(0, Math.min(a.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - a.scrollTop, n = l.y + l.height / 2 - t;
				h = Math.min(Math.max(af, n), c.height - af - p.maxHeight);
			}
		}
		let g = Math.round(h);
		i.style.left = `${m}px`, i.style.top = `${g}px`, i.style.maxHeight = `${Math.floor(p.maxHeight)}px`, i.dataset.side = p.side;
		let v = {
			x: 0,
			y: 0,
			width: d.width,
			height: Math.floor(p.maxHeight)
		}, y = {
			...l,
			x: l.x - m,
			y: l.y - g
		};
		if (A) {
			let e = Math.min(v.width, Math.max(0, y.x + y.width / 2)), t = Math.min(v.height, Math.max(0, y.y + y.height / 2));
			y = p.side === "bottom" ? {
				x: e,
				y: 0,
				width: 0,
				height: 0
			} : p.side === "top" ? {
				x: e,
				y: v.height,
				width: 0,
				height: 0
			} : p.side === "right" ? {
				x: 0,
				y: t,
				width: 0,
				height: 0
			} : {
				x: v.width,
				y: t,
				width: 0,
				height: 0
			};
		}
		ot.current = {
			panel: v,
			button: y,
			side: p.side
		}, !F.sub && !s && !A && o && no(et.current, ot.current.button, o), rt();
	}, [
		F.sub,
		F.stacked,
		F.trigger,
		F.point,
		e,
		t,
		n,
		r,
		_,
		O,
		A,
		rt
	]), nn = o(z);
	H(() => {
		let e = L.current;
		if (R && nn && e && !F.point) return nn.add(e), () => {
			nn.delete(e);
		};
	}, [
		R,
		nn,
		F.point
	]), H(() => {
		if (!R) return;
		$.current = void 0, tn();
		let e = 0, t = (t) => {
			e || t?.target === J.current || t && S(t) || (e = requestAnimationFrame(() => {
				e = 0, tn();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (J.current && n.observe(J.current), F.trigger.current && n.observe(F.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		R,
		tn,
		F.trigger
	]);
	let rn = f(c);
	H(() => {
		rn.current = c;
	}, [c]), H(() => {
		if (F.sub || !R) return;
		let e = L.current, t = X.current, n = J.current, r = F.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = F.open, a = F.point;
		return i && a !== st.current && (Z.current = null, te(null), K(null)), st.current = a, uo({
			state: Z.current ??= ta(),
			opening: i,
			geometry: ot,
			trigger: r,
			mask: t,
			inner: n,
			proxy: et,
			scene: I,
			surface: ut,
			radius: u,
			replace: !a && !A,
			popupTint: rn,
			onClosed() {
				Z.current = null, B(!1);
			}
		});
	}, [
		F.open,
		F.sub,
		F.trigger,
		F.point,
		R,
		I,
		u,
		ut,
		tn,
		D,
		K,
		A
	]), H(() => {
		if (F.sub) return;
		let e = F.trigger.current;
		return () => {
			e && to(e);
		};
	}, [
		F.sub,
		F.trigger,
		R
	]), H(() => {
		let e = F.trigger.current;
		if (R && F.stacked && e && I?.controllers) return e.setAttribute("data-lg-stack-source", ""), () => e.removeAttribute("data-lg-stack-source");
	}, [
		F.stacked,
		F.trigger,
		R,
		I
	]), H(() => {
		if (!F.sub || !R || F.open && I?.controllers && !I.error && !ut) return;
		let e = L.current;
		if (!e) return;
		let t = +!!F.open, n = F.stacked ? {
			dampingRatio: .86,
			response: F.open ? .4 : .25
		} : F.open ? uu : du, r = de.current, i = F.stacked && F.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (I?.controllers && !I.error && ut && X.current) {
			let e = !!F.dismissing && !F.open;
			if (!ae() && (e || !F.instant)) return e || g(r, t, n), lu({
				state: r,
				opening: F.open,
				dismissing: e,
				stacked: !!F.stacked,
				geometry: ot,
				scene: I,
				surface: ut,
				mask: X.current,
				parent: i,
				labels: a,
				row: F.stacked ? F.trigger.current : null,
				radius: u,
				onClosed: () => B(!1)
			});
		}
		let s = performance.now();
		if (F.dismissing && i && a && !ae() && !I?.error) {
			let t = s, n = Math.max(0, Math.min(1, r.value)), c = e.style.transformOrigin;
			e.style.transformOrigin = "50% 30%";
			let l = (t) => {
				let r = k([
					.22,
					.62,
					.34,
					1
				], t);
				e.style.opacity = String(Math.min(1, n * 4) * (1 - r)), e.style.transform = `translateY(${-10 * r}px) scale(${1 - .16 * r})`, a.style.opacity = String((1 - n * .5) * (1 - t)), i.style.scale = String(1 - n * .03125 * (1 - t));
			};
			l(0);
			let u = en(I, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (h(r, 0), B(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = ot.current;
			if (F.stacked && n && X.current) {
				cu(i, a, t);
				let { box: r, alpha: o } = su(t, n, !0, u);
				ut?.setShapes([eo(r, u, 0, o)], "stack"), X.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = ru + (1 - ru) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), X.current && (X.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (ae() || F.instant || I?.error) {
			h(r, t), c(), o(), F.open && (ut?.setShapes([], "stack"), X.current && (X.current.style.clipPath = "")), F.open || B(!1);
			return;
		}
		g(r, t, n);
		let l = (e) => {
			let t = T(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), F.open && F.stacked && ut?.setShapes([], "stack"), F.open || B(!1), !1);
		};
		c();
		let d = en(I, l, !0);
		return () => {
			d(), o();
		};
	}, [
		F.open,
		F.instant,
		F.dismissing,
		F.sub,
		F.stacked,
		F.trigger,
		R,
		I,
		ut,
		u
	]);
	let an = F.open && oe.stacked, on = a((e) => {
		if (!e) return;
		L.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = J.current;
		if (t) {
			let n = e.offsetTop - cf, r = e.offsetTop + e.offsetHeight + cf;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		te(e);
	}, []);
	if (s(() => {
		if (!F.open) return;
		let e = L.current;
		if (!e) return;
		let t = () => q(e), n = F.focusOnOpen.current;
		if (F.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? on(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		F.open,
		F.focusOnOpen,
		on
	]), s(() => {
		if (!F.open || F.sub && !F.stacked) return;
		let e = L.current;
		if (!e) return;
		let t = (t) => {
			let n = t.target;
			if (!(n instanceof Element) || e.contains(n)) return;
			let r = n.closest("[data-lg-menu-popup]");
			r?.dataset.lgMenuTree === F.rootId ? F.stacked && r.contains(F.trigger.current) && F.setOpen(!1, "trigger") : F.sub || F.point === null && F.trigger.current?.contains(n) || F.setOpen(!1);
		}, n = () => {
			!F.sub && !document.hasFocus() && F.setOpen(!1);
		};
		return document.addEventListener("pointerdown", t, !0), window.addEventListener("blur", n), () => {
			document.removeEventListener("pointerdown", t, !0), window.removeEventListener("blur", n);
		};
	}, [F]), s(() => {
		F.open || (ct.current = !1, clearTimeout(re.current), re.current = void 0, ne.current = null, W.current = null, ie.current = {
			text: "",
			at: 0
		}, te(null), K(null));
	}, [F.open, K]), !R) return null;
	let sn = (e) => {
		let t = L.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = q(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			on(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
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
					e.preventDefault(), e.stopPropagation(), F.setOpen(!1, "trigger");
					return;
				case "ArrowLeft":
				case "ArrowRight":
					if (!F.sub || e.key === "ArrowRight" !== a) return;
					e.preventDefault(), F.setOpen(!1, "trigger");
					return;
				case "Tab":
					F.closeAll();
					return;
				default: {
					if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
					let t = performance.now(), i = ie.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > rf || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), on(c));
					return;
				}
			}
			e.preventDefault(), on(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ M("div", {
		...P,
		ref: dt,
		id: F.popupId,
		role: D,
		"aria-labelledby": P["aria-label"] ? void 0 : P["aria-labelledby"] ?? F.triggerId,
		inert: !F.open,
		"data-lg-menu-tree": F.rootId,
		"data-lg-menu-subpanel": F.sub ? "" : void 0,
		"data-lg-menu-covered": an ? "" : void 0,
		"data-lg-menu-stacked": F.stacked ? "" : void 0,
		tabIndex: -1,
		"data-lg-menu-popup": "",
		"data-side": e,
		style: {
			position: "fixed",
			left: 0,
			top: 0,
			zIndex: 50,
			pointerEvents: F.open ? void 0 : "none",
			transformOrigin: F.sub ? void 0 : t === "end" ? "100% 0%" : t === "center" ? "50% 0%" : "0% 0%",
			width: v,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			...y
		},
		onKeyDown: Q(sn, x),
		onPointerMove: Q((e) => {
			if (!F.open || an || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = W.current;
			W.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== L.current) {
				clearTimeout(re.current), re.current = void 0, ne.current = null;
				return;
			}
			let i = r?.closest(tf) ?? null;
			if (!i && !G && te(null), !i || i === V) {
				i === V && (clearTimeout(re.current), re.current = void 0, ne.current = null);
				return;
			}
			if (ne.current === i) return;
			let a = () => {
				if (re.current = void 0, ne.current = null, !U.current) return;
				L.current?.setAttribute("data-lg-pointer", ""), te(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== G && K(e);
			};
			clearTimeout(re.current), re.current = void 0, ne.current = null;
			let o = L.current?.getRootNode(), s = G !== null && i.dataset.lgSubmenu !== G && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${G}-popup`) : null;
			s && n && of(n, t, s.getBoundingClientRect()) ? (ne.current = i, re.current = window.setTimeout(a, nf)) : a();
		}, C),
		onPointerLeave: Q(() => {
			clearTimeout(re.current), re.current = void 0, ne.current = null, G === null && F.open && L.current?.matches(":focus-within") !== !1 && (te(null), L.current?.focus({ preventScroll: !0 }));
		}, w),
		children: /* @__PURE__ */ M(ee, {
			value: ut,
			children: /* @__PURE__ */ N(td, {
				value: ue,
				children: [!F.sub && !F.point && !A && !(!I || I.error) && /* @__PURE__ */ M("div", {
					ref: at,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ N("div", {
					ref: X,
					inert: an,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						tt.up && /* @__PURE__ */ M("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => J.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ M("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ M("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ N("div", {
							ref: J,
							"data-lg-menu-content": "",
							"data-scroll-top": tt.up ? "" : void 0,
							"data-scroll-bottom": tt.down ? "" : void 0,
							onScroll: rt,
							children: [
								/* @__PURE__ */ M(np, { target: an || !F.open ? null : V }),
								F.stacked && /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ N("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => F.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), F.setOpen(!1, "trigger"));
									},
									children: [F.back, /* @__PURE__ */ M("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ M("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ M(op, {})] }),
								b
							]
						}),
						tt.down && /* @__PURE__ */ M("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => J.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ M("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ M("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function np({ target: e }) {
	return H(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function rp({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = nd("GlassMenuItem"), S = ar(r, "row"), C = f(null), w = Y(C, y, dd(h)), T = () => {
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
	}, D = /* @__PURE__ */ N(j, { children: [
		a !== void 0 && /* @__PURE__ */ M("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: a
		}),
		/* @__PURE__ */ N("span", {
			"data-lg-menu-label": "",
			children: [g, o != null && /* @__PURE__ */ M("span", {
				"data-lg-menu-subtitle": "",
				children: o
			})]
		}),
		c !== void 0 && /* @__PURE__ */ M("span", {
			"data-lg-menu-detail": "",
			children: c
		}),
		l !== "menuitem" && /* @__PURE__ */ M("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: u && /* @__PURE__ */ M("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (h && i(h)) {
		let e = or(ud(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(ef(h), {
			...e,
			ref: w
		}, D);
	}
	return /* @__PURE__ */ M("div", {
		...b,
		...E,
		ref: w,
		children: D
	});
}
function ip(e) {
	return /* @__PURE__ */ M("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function ap(e) {
	return /* @__PURE__ */ M("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function op(e) {
	return /* @__PURE__ */ M("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function sp({ onOpenChange: t, presentation: n = "stack", children: r, ...l }) {
	let u = nd("GlassMenuSubmenu"), p = o(td), m = c(), h = f(t);
	H(() => {
		h.current = t;
	}, [t]);
	let g = f(null), _ = f(null), v = p?.openSub === m, y = n === "stack", b = e.toArray(r).find((e) => i(e) && e.type === cp)?.props, x = f(!1);
	H(() => {
		!v && x.current && (x.current = !1, g.current?.focus({ preventScroll: !0 }));
	}, [v]);
	let S = f(v);
	s(() => {
		S.current !== v && (S.current = v, h.current?.(v));
	}, [v]);
	let C = a((e, t) => {
		e && (_.current = t === "trigger" ? null : t ?? "none"), x.current = !e && t === "trigger", p?.setOpenSub(e ? m : null, e && y);
	}, [
		p,
		m,
		y
	]), w = d(() => ({
		open: v,
		setOpen: C,
		closeAll: u.closeAll,
		sub: !0,
		rootId: u.rootId,
		stacked: y,
		dismissing: p?.closing,
		back: /* @__PURE__ */ N(j, { children: [b?.icon && /* @__PURE__ */ M("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: b.icon
		}), /* @__PURE__ */ M("span", {
			"data-lg-menu-label": "",
			children: b?.children ?? "Back"
		})] }),
		instant: (p?.swapped ?? !1) || (p?.closing ?? !1),
		triggerId: `${m}-trigger`,
		popupId: `${m}-popup`,
		trigger: g,
		point: null,
		focusOnOpen: _,
		faceHost: null,
		setFaceHost: () => {}
	}), [
		v,
		C,
		u.rootId,
		u.closeAll,
		p?.swapped,
		p?.closing,
		m,
		b,
		y
	]);
	return /* @__PURE__ */ M("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ M(ed, {
			value: w,
			children: r
		})
	});
}
function cp({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = nd("GlassMenuSubmenuTrigger"), m = ar(i, "row"), h = Y(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ N("div", {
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
			e !== void 0 && /* @__PURE__ */ M("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ N("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ M("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ M("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ M("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ M("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function lp({ side: e = "right", offset: t = -8, ...n }) {
	return /* @__PURE__ */ M(uf, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var up = .16, dp = (e) => Math.min(1, Math.max(0, e)), em = (e, t) => Math.max(.01, t + (1 - t) * e), tm = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function nm(e, { panel: t, button: n }, r, i) {
	let a = em(e, up), o = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, s = Math.min(r, t.width / 2, t.height / 2), c = i ? ts(t, r, n) : null;
	return ns(t, [
		s,
		s,
		s,
		s
	], c).map((t) => ({
		...t,
		rect: tm(t.rect, o, a),
		radii: t.radii.map((e) => e * a),
		merge: t.merge * a,
		alpha: dp(e * 2)
	}));
}
var rm = (e) => {
	let t = dp((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function im({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = se(), g = e && !p && !!h?.controllers && !h.error, _ = !p && !h?.controllers && typeof matchMedia == "function" && matchMedia("(pointer: fine)")?.matches, v = f(null), y = f(null);
	H(() => {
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? nm(1, e, u, !0) : [], "callout"), v.current?.(), v.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
	}, [
		c,
		s,
		l,
		r,
		u,
		d
	]), x = f(b);
	H(() => {
		x.current = b;
	}), H(() => {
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
			if (v.current ??= co(h, c.element), l.current = nm(e, n, u, d), c.setShapes(l.current, "callout"), t) {
				let t = y.current ??= oo();
				a = t.push(h, c, e), t.visible || (a = e);
			} else y.current = null;
		}
		if (a === void 0) return;
		let o = em(a, up), f = nm(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(rm(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	ri(t, !1, (e) => {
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
				opacity: String(dp(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${em(e, up)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = em(e, t.width / (n.width || 1)), o = em(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = dp(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(dp((e - .3) * 2)) }), $(h, t, {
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
var am = tl, om = nl, sm = ll, cm = al;
function lm({ container: e, ...t }) {
	let n = o(R), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? P(/* @__PURE__ */ M(B, {
		value: null,
		children: /* @__PURE__ */ M(um, { ...t })
	}), r) : null;
}
function um({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a = 24, material: c, tint: l, appearance: u, adaptive: d, width: _ = 300, maxHeight: v = 1e400, autoFocus: y = !0, keepMounted: b = !1, ref: x, style: C, children: w, onPointerDownCapture: E, onFocusCapture: D, onKeyDown: O, ...k }) {
	let A = el("GlassPopoverPopup"), j = o(R)?.scene ?? null, { open: P, trigger: F, dismissible: I, setOpen: L } = A, [B, V] = p(P), [te, U] = p(null), ne = f(null), W = f(null), re = f(null), ie = i && !!j && !j.error, oe = f(null), se = f(null), ce = f(null), G = f(null), K = Y(G, A.setFaceHost), { merged: le, surface: ue } = is({
		pointAt: r && !i ? te : null,
		radius: a,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: Y(ne, x),
		held: ce
	}), [q] = p(() => /* @__PURE__ */ new Set()), [de] = p(() => ({
		x: m(),
		y: m()
	})), J = f(/* @__PURE__ */ new WeakSet()), X = f(!1);
	return P && !B && V(!0), H(() => {
		if (!B) return;
		let a = F.current, o = ne.current, s = re.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		U(a), ie && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = de, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", _ = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), j?.controllers && (r || i || p.has(e)) && (j.glide(e, { translate: m(r, i) }, r || i ? er(`${l.target}:${u.target}`, () => dn([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, y = () => {
			let e = l.value - d, t = u.value - f, n = j?.controllers && l.active ? l.value - l.target : 0, r = j?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, _(o, l.value, u.value, n, r);
				for (let i of q) {
					let a = p.get(i);
					_(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, b = eu(o), x = !0, C, w = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && C && f.left === C.left && f.top === C.top && f.width === C.width && f.height === C.height) return;
			if (C = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = tu(b), m = nu(p, f), _ = p.height - m.y - m.height, S = e === "auto" ? m.y > _ ? "top" : "bottom" : e, w = getComputedStyle(o).direction === "rtl" && (S === "top" || S === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, T = n ?? (i ? 0 : r ? 12 : 6), E = Math.min(v, c.offsetHeight), D = {
				width: o.offsetWidth,
				height: E
			}, O = i ? "over" : "beside", k = lf(m, D, S, w, T, 0, O, p);
			if (!i && (k.side === "left" || k.side === "right") && (k.side === "left" ? m.x : p.width - m.x - m.width) - T - 8 < D.width && (k = lf(m, D, "bottom", w, T, 0, O, p)), !i && (k.side === "top" || k.side === "bottom")) {
				let e = (k.side === "top" ? m.y : _) - T - 8;
				e < E && (k = lf(m, {
					...D,
					height: Math.max(0, e)
				}, k.side, w, T, 0, O, p));
			}
			let A = Math.round(k.left), j = Math.round(k.top), M = m.x + m.width / 2 - A, N = m.y + m.height / 2 - j;
			oe.current = {
				panel: {
					x: 0,
					y: 0,
					width: D.width,
					height: k.maxHeight
				},
				button: {
					x: m.x - A,
					y: m.y - j,
					width: m.width,
					height: m.height
				},
				side: k.side
			}, o.style.transformOrigin = i && !ie ? "0px 0px" : `${M}px ${N}px`;
			let P = x && o.style.left !== "" && !ae();
			for (let [e, t] of [[l, A], [u, j]]) P ? e.target !== t && g(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !x && e.active ? (e.value += t - e.target, e.target = t) : h(e, t);
			x = !1, y(), o.dataset.side !== k.side && (o.dataset.side = k.side), s.style.maxHeight = k.maxHeight + "px";
		};
		w();
		let E = performance.now(), D = l.active || u.active ? co(j, o) : void 0, O = l.active || u.active ? en(j, (e) => {
			let t = Math.max(0, e - E) / 1e3;
			return E = Math.max(E, e), T(l, t), T(u, t), y(), l.active || u.active ? !0 : (D?.(), !1);
		}, !0) : void 0, k = j?.animate(() => (j.layoutChanged && w(!0), !1), { movesLayout: !1 }), A = () => w(), M = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		M?.observe(a), M?.observe(o), M?.observe(c);
		let N = (e) => {
			S(e) || e.target instanceof Node && o.contains(e.target) || w();
		};
		return window.addEventListener("scroll", N, !0), window.addEventListener("resize", A), () => {
			O?.(), D?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", j?.glide(e, { translate: "" });
			M?.disconnect(), window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", A), ie && (to(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		j,
		B,
		F,
		t,
		e,
		n,
		r,
		i,
		ie,
		v,
		_,
		de,
		q
	]), H(() => {
		let e = ne.current, t = W.current, n = re.current, r = F.current;
		if (!B || !e || !t || !n || !r) return;
		if (!ie) {
			se.current && (ue?.setShapes([], "morph"), se.current = null, $(j, t, null), $(j, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = P && X.current && !se.current;
		return $(j, e, null), $(j, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", uo({
			state: se.current ??= ta(),
			opening: P,
			geometry: oe,
			trigger: r,
			mask: t,
			inner: n,
			proxy: G,
			scene: j,
			surface: ue,
			radius: a,
			replace: !0,
			immediate: i,
			onClosed() {
				se.current = null, V(!1);
			}
		});
	}, [
		P,
		B,
		F,
		ie,
		j,
		ue,
		a
	]), im({
		enabled: B && !ie,
		open: P,
		panel: ne,
		mask: W,
		inner: re,
		trigger: F,
		geometry: oe,
		surface: ue,
		held: ce,
		radius: a,
		arrow: r,
		replace: i,
		onClosed: () => V(!1)
	}), H(() => {
		let e = ne.current;
		P && !X.current && y && e && (sc(e)[0] ?? e).focus({ preventScroll: !0 }), !P && X.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && F.current?.focus({ preventScroll: !0 }), X.current = P;
	}, [
		P,
		y,
		F
	]), s(() => {
		if (!P || !I) return;
		let e = (e) => {
			!(e.target instanceof Node) || J.current.has(e) || F.current?.contains(e.target) || ne.current?.contains(e.target) || L(!1);
		}, t = (e) => {
			e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), L(!1));
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e), document.removeEventListener("keydown", t);
		};
	}, [
		P,
		I,
		L,
		F
	]), !B && !b ? null : /* @__PURE__ */ M("div", {
		...k,
		ref: le,
		role: A.role,
		id: A.popupId,
		"aria-labelledby": k["aria-labelledby"] ?? (!k["aria-label"] && A.hasTitle ? A.titleId : void 0),
		tabIndex: -1,
		inert: !P,
		hidden: !B || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: _,
			borderRadius: a,
			...C
		},
		onKeyDown: (e) => {
			O?.(e), P && I && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), L(!1));
		},
		onPointerDownCapture: (e) => {
			J.current.add(e.nativeEvent), E?.(e);
		},
		onFocusCapture: (e) => {
			J.current.add(e.nativeEvent), D?.(e);
		},
		children: /* @__PURE__ */ N(ee, {
			value: ue,
			children: [ie && /* @__PURE__ */ M("div", {
				ref: K,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ M(z, {
				value: q,
				children: /* @__PURE__ */ M("div", {
					"data-lg-popover-clip": "",
					ref: W,
					children: /* @__PURE__ */ M("div", {
						"data-lg-popover-scroll": "",
						ref: re,
						children: /* @__PURE__ */ M("div", {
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
var dm = tl, eh = nl, th = al, nh = ol;
function rh({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ M(rl, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function ih({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ M(cl, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/search-ring.ts
function ah(e, t) {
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
function oh(e, t, n) {
	let r = ah(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function sh({ path: e }) {
	return /* @__PURE__ */ M("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ M("path", { d: e })
	});
}
var ch = "M6 6l12 12M6 18 18 6";
function lh({ open: e, ring: t, end: n }) {
	let r = se(), i = G(), a = f(null), o = f(m(Number(e))), s = f([]);
	H(() => {
		s.current = [];
	}, [i, t]);
	let c = nt(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? h(u, l) : u.target !== l && g(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = T(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let m = p / 2, _ = p + (f - p) * Math.max(0, u.value), v = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - _, y = !1;
		if (a.current && r) {
			let e = s.current, { next: n, shown: i } = r.frameOf(c.element), o = e.at(-1);
			(r.reducedMotion || o?.height !== p) && (e.length = 0), e.length && o?.width === _ && o.x === v || e.push({
				frame: n,
				at: t,
				width: _,
				height: p,
				x: v
			});
			let l = function(e, t, n) {
				for (; e[1] && (e[1].frame <= t || n - e[1].at > 250);) e.shift();
				return e[0];
			}(e, i, t);
			y = e.length > 1, oh(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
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
					width: _,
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
	return H(() => {
		(o.current.target !== Number(e) || t && !a.current?.style.clipPath) && c();
	}, [
		c,
		e,
		t
	]), t ? /* @__PURE__ */ N("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ M("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ M("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ M("path", { strokeWidth: "3" })
		]
	}) : null;
}
function uh({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = et(n, r, i), b = f(null), x = Y(b, o), S = f(null), [C, w] = et(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ M(sh, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ N(sr, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ M(lh, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ M(ir, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ M(sh, { path: ch }) : D
			}) : !s && D,
			/* @__PURE__ */ M("input", {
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
			s ? /* @__PURE__ */ M(ir, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ M(sh, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ M(ir, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ M(sh, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : ch })
			})
		]
	});
}
function dh(e) {
	return /* @__PURE__ */ M(uh, {
		label: "Search",
		...e
	});
}
function eg(e) {
	return /* @__PURE__ */ M(uh, {
		label: "Message",
		...e
	});
}
function tg({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ N(sr, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ M("output", { children: e }),
			t && /* @__PURE__ */ M(ir, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ M(ir, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ M(sh, { path: ch })
			})
		]
	});
}
// src/react/highlight.tsx
function ng({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ce(), a = G(), o = d(() => i?.createHighlightMachine({ reducedMotion: ae }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
	]), p = nt(a, `highlight${c()}`, (t, r, a) => {
		if (!o || !i) return {
			shapes: [],
			moving: !1
		};
		o.target(e && e.isConnected ? lt(e, a.element) : null, e);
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
var rg = n(null), ig = "[data-lg-segment]", ag = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function og({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: w, onPointerUp: T, onPointerCancel: E, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let P = se(), F = "data-lg-tabbar" in A, L = ce(), R = I(), [z, B] = et(e, t, (e) => {
		e !== null && (n?.(e), R?.("selection"));
	}), [V, te] = p(0), [U, W] = p(0), ie = g && (s ?? P?.material) === "regular", { ref: oe, surface: G, element: K } = le({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: V,
		overhang: U,
		body: !0,
		floating: g && !ie,
		shadowLift: +!!ie,
		appearance: _,
		steady: !!k
	}), ue = Y(oe, y), q = f(void 0), de = f(g), J = f(null), X = f(null), tt = f([]), rt = f(null), it = f(null), at = re(), ot = f(z);
	H(() => {
		ot.current = z;
	}, [z]);
	let Z = nt(G, "lens", (e, t) => {
		let n = J.current, r = X.current?.layout;
		if (!n || !r || !L) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = L.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: F,
			selectionColor: q.current
		}), o = k?.current?.(a, r.bar, tt.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), st = a(() => {
		if (!K) return null;
		let e = [...K.querySelectorAll(ig)].filter((e) => e.closest("[data-lg-segmented]") === K), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: K.offsetWidth,
					height: K.offsetHeight
				},
				segments: e.map((e) => lt(e, K)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return X.current = t, t;
	}, [K]), ct = a(() => {
		let e = st();
		if (!e || !L || !K) return null;
		let t = Math.max(0, e.values.indexOf(ot.current ?? ""));
		q.current = L.resolveColor("var(--_lg-selection, #0091ff)", K) ?? void 0;
		let n = F ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout, r = F && tt.current.length === 1 != (n.segments.length === 1);
		tt.current = n.segments, !J.current || de.current !== g ? (de.current = g, J.current = L.createLensMachine(n, t, {
			reducedMotion: ae,
			profile: g ? "tabBar" : "segmented"
		})) : (J.current.layout(n), r ? J.current.select(t, !1) : ot.current !== null && t !== J.current.selected && J.current.select(t, !k?.current));
		let i = L.lensRoom(n, g ? "tabBar" : "segmented");
		return te(i.lensHeight), W(i.overhang), Z(), J.current;
	}, [
		K,
		st,
		Z,
		L,
		g,
		k,
		F
	]);
	H(() => {
		if (!K) return;
		ct();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => ct()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(K);
				for (let t of K.querySelectorAll(ig)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), ct();
		});
		n.observe(K, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			L && (q.current = L.resolveColor("var(--_lg-selection, #0091ff)", K) ?? void 0, Z());
		});
		return r.observe(K, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		}), () => {
			r.disconnect(), e?.disconnect(), n.disconnect();
		};
	}, [
		K,
		ct,
		L,
		Z
	]), H(() => {
		let e = J.current, t = X.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(z ?? "");
		n >= 0 && n !== e.selected && (e.select(n), Z());
	}, [z, Z]);
	let $ = (e) => {
		let t = X.current?.values[e];
		t !== void 0 && B(t);
	}, en = (e) => {
		let t = X.current?.layout;
		return t ? t.segments.findIndex((n) => ag({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, tn = (e) => {
		let t = X.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = en(e);
		if (n < 0) {
			let r = 1e400;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, nn = (e) => {
		if (i) return !1;
		let t = ct();
		if (!t) return !1;
		let n = F ? C(tt.current, e.x) : tn(e);
		return n === null || n < 0 || X.current?.layout.disabled?.[n] ? !1 : (t.press(n, e), Z(), !0);
	}, rn = (e) => {
		it.current !== e && (it.current = e, J.current?.hover(e), Z());
	}, an = (e) => {
		J.current?.move(e), Z();
	}, on = (e) => {
		let t = J.current;
		if (!t) return;
		let n = t.release(e);
		e && ($(n), at.mark()), Z();
	};
	H(() => {
		let e = J.current;
		i && e?.touching && (rt.current = null, e.release(!1), Z());
	}, [i, Z]);
	let sn = dt(P, K, {
		down: nn,
		move: an,
		up: on
	}, !i), cn = a((e) => B(e), [B]), ln = d(() => ({
		value: z,
		kind: r,
		disabled: i,
		select: cn,
		consumeClick: at.consume
	}), [
		z,
		r,
		i,
		cn,
		at
	]);
	H(() => {
		if (!K) return;
		let e = [...K.querySelectorAll(ig)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let un = (e) => {
		if (e.defaultPrevented || !K) return;
		let t = [...K.querySelectorAll(ig)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === K), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = getComputedStyle(K).direction === "rtl", i;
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
	return /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ M("div", {
		...A,
		ref: ue,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q(un, O),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && rt.current === null && K && (sn && e.pointerType === "touch" || (rn(null), nn(ut(e, K)) && (rt.current = e.pointerId, ne(K, e.pointerId))));
		}, x),
		onPointerMove: Q((e) => {
			if (K) {
				if (e.pointerId === rt.current) an(ut(e, K));
				else if (!g && e.pointerType === "mouse" && rt.current === null && !i) {
					let t = en(ut(e, K));
					rn(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => rn(null), w),
		onPointerUp: Q((e) => {
			e.pointerId === rt.current && (K && an(ut(e, K)), rt.current = null, on(!0));
		}, T),
		onPointerCancel: Q((e) => {
			e.pointerId === rt.current && (rt.current = null, e.isTrusted || at.mark(), on(!1));
		}, E),
		onLostPointerCapture: Q((e) => {
			e.pointerId === rt.current && (rt.current = null, on(!1));
		}, D),
		children: /* @__PURE__ */ M(ee, {
			value: G,
			children: /* @__PURE__ */ M(rg, {
				value: ln,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ M("input", {
		type: "hidden",
		name: v,
		value: z ?? ""
	})] });
}
function sg({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(rg);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let s = a.value === e, c = t || a.disabled;
	return /* @__PURE__ */ M("button", {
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
function cg(e, t) {
	let n = !!e?.controllers, [r, i] = p(null), [a, o] = p(t);
	return H(() => {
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
function lg(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function ug(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: lg(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function dg({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = se(), T = ce(), E = I(), [D, O] = et(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), P = Y(A, u), { fixed: F, knob: L, setKnob: R, size: z, setSize: ee } = cg(w, {
		width: 37,
		height: 24
	}), B = f(!1), { ref: V, surface: te, element: U } = le({
		radius: "capsule",
		material: r,
		tint: null,
		appearance: a,
		specular: o,
		body: !1,
		lensHeight: Math.ceil(z.height * 1.7),
		overhang: Math.ceil(z.width * .62 + (F ? 12 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), W = F ? L : U, ie = f(null), oe = f(null), G = d(() => T?.createSwitchMachine(D, { reducedMotion: ae }) ?? null, [T]), K = f(null), ue = re(), q = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), de = nt(te, "thumb", (e, t, n) => {
		if (!G || !T || F && !W) return {
			shapes: [],
			moving: !1
		};
		let r = G.advance(t, e);
		!F && W && r.offset !== q.current.offset && (q.current.offset = r.offset, W.style.translate = `${r.offset}px 0`), ie.current && q.current.well !== r.well && (q.current.well = r.well, ie.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = F && r.moving ? er(G.revision, () => un(G, (t, n) => G.advance(t, e + n * 1e3))) : void 0;
		if (oe.current && (a || i !== q.current.face) && (q.current.face = i, w ? w.glide(oe.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : oe.current.style.opacity = String(i)), k && r.on !== q.current.on && (q.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), F && w && W) {
			let e = B.current ? n.size.width - z.width : 0, t = T.thumbShapes(z, r);
			return {
				shapes: ug(w, W, z, t, e, r.offset, a?.plan((e) => ({ transform: lg(z, T.thumbShapes(z, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== z.width || n.size.height !== z.height) && ee(n.size);
		let o = T.thumbShapes(n.size, r);
		return ct(oe.current, n.size, o), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !F }), J = () => {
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
	}, X = () => {
		let e = J();
		e && W && (B.current = e.rtl, G?.layout(e), F && e.thumbSize.width > 0 && ee((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	H(() => {
		if (!k || !W || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), de();
		});
		return e.observe(k), e.observe(W), () => e.disconnect();
	}, [
		k,
		W,
		de,
		G
	]), H(() => {
		if (!W) return;
		if (G) {
			F && (W.style.translate = "");
			return;
		}
		let e = J(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		W.style.translate = t ? `${t}px 0` : "";
	}, [
		G,
		W,
		k,
		D,
		F
	]), H(() => {
		G && (G.setChecked(D), de());
	}, [
		D,
		G,
		de
	]);
	let tt = (e, t) => l || !G || G.pressed ? !1 : (X(), G.press(e, performance.now(), t), de(), !0), rt = (e) => {
		G?.drag(e), de();
	}, it = (t, n = !0) => {
		if (!G?.pressed) return;
		let r = G.release(t, performance.now(), n);
		r !== null && (ue.mark(), O(r), e !== void 0 && G.setChecked(e)), de();
	};
	H(() => {
		l && G?.pressed && (K.current = null, G.release(!1, performance.now()), de());
	}, [
		l,
		G,
		de
	]);
	let at = dt(w, k, {
		down: (e) => tt(e.x, !0),
		move: (e) => rt(e.x),
		up: it
	}, !l);
	return /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ N("button", {
		...C,
		ref: P,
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
			ue.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && K.current === null && k && (at && e.pointerType === "touch" || tt(ut(e, k).x, e.pointerType === "touch") && (K.current = e.pointerId, ne(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === K.current && k && rt(ut(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === K.current) {
				if (K.current = null, k) {
					let { x: t, y: n } = ut(e, k);
					rt(t), it(!0, t >= 0 && t <= k.offsetWidth && n >= 0 && n <= k.offsetHeight);
				} else it(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === K.current && (K.current = null, e.isTrusted || ue.mark(), it(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === K.current && (K.current = null, it(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !G || (X(), G.press(0, performance.now()), de());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && G?.pressed && K.current === null && (G.release(!1, performance.now()), de());
		}, x),
		onBlur: Q(() => {
			G?.pressed && K.current === null && (G.release(!1, performance.now()), de());
		}, S),
		children: [
			/* @__PURE__ */ M("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ M("span", {
				ref: ie,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			F && /* @__PURE__ */ M("span", {
				ref: V,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ M("span", {
				ref: F ? R : V,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": F ? "" : void 0,
				children: /* @__PURE__ */ M("span", {
					ref: oe,
					"data-lg-thumb-face": "",
					"data-lg-ignore": ""
				})
			})
		]
	}), s !== void 0 && D && /* @__PURE__ */ M("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function e_({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: k, onPointerCancel: A, onLostPointerCapture: j, ...P }) {
	let F = se(), L = ce(), R = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), z = I(), [ee, B] = et(e, O(t ?? i, R), (e) => {
		n?.(e), e === i || e === a ? z?.("boundary") : o > 0 && z?.("detent");
	}), V = O(ee, R), te = D(V, R), [U, W] = p(null), re = Y(W, y), ie = f(null), oe = f(null), { fixed: G, knob: K, setKnob: ue, size: q, setSize: de } = cg(F, {
		width: 37,
		height: 24
	}), J = f(1), X = f(null), tt = f(null), { ref: rt, surface: it, element: at } = le({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(q.height * 1.7),
		overhang: Math.ceil(q.width * .62 + (G ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), ot = G ? K : at, Z = d(() => L?.createSliderMachine({ reducedMotion: ae }), [L]), st = f(null), Q = f(null), $ = f(0), en = f(V);
	H(() => {
		en.current = V;
	}, [en, V]);
	let tn = f({
		face: NaN,
		position: null,
		pull: 0
	}), nn = f(0), rn = nt(it, "thumb", (e, t, n) => {
		if (!Z || !L || G && !ot) return {
			shapes: [],
			moving: !1
		};
		let r = nn.current || (G ? Math.max(0, n.size.width - q.width) : 0), i = D(en.current, R) * r, a = Z.advance(t, e, i, $.current, q, r), o = r > 0 && (Z.pressed || a.moving) ? Math.max(0, Math.min(1, a.position / r)) : null;
		if (G && F && ot) {
			let t = o ?? te, n = J.current, s = q.width / 2, c = r + q.width, l = Math.abs(a.pull) * L.slider.stretch, u = (e) => {
				let t = Math.abs(e), r = 1 - t / L.slider.pullLimit * L.slider.trackSqueeze;
				return e ? `translate3d(${n * e * L.slider.drift}px,0,0) scale(${1 + t * L.slider.stretch / c},${r})` : "";
			}, d = (e, t) => n * (e * r + t * (L.slider.drift + L.slider.stretch / 2)), f = a.moving && !Z.pressed && r > 0 ? er(`${Z.revision}:${i}:${$.current}:${r}`, () => un(Z, (t, n) => Z.advance(t, e + n * 1e3, i, $.current, q, r))) : void 0;
			if (X.current && (f || a.pull !== tn.current.pull) && F.glide(X.current, { transform: u(a.pull) }, f?.plan((e) => ({ transform: u(e.pull) }))), tt.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + l, s, t);
				tt.current.style.transform = `scaleX(${e / (c + l)})`;
			}
			let p = 1 - a.progress;
			oe.current && (f || p !== tn.current.face) && F.glide(oe.current, { opacity: String(p) }, f?.plan((e) => ({ opacity: String(1 - e.progress) }))), tn.current = {
				position: o,
				face: p,
				pull: a.pull
			};
			let m = n === 1 ? 0 : r, h = d(t, a.pull), g = L.thumbShapes(q, a, !1, "slider");
			return {
				shapes: ug(F, ot, q, g, m, h, f?.plan((e) => ({ transform: lg(q, L.thumbShapes(q, e, !1, "slider"), d(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: a.moving
			};
		}
		if (U && tn.current.position !== o && (tn.current.position = o, o === null ? U.style.removeProperty("--_lg-position") : U.style.setProperty("--_lg-position", String(o))), U && tn.current.pull !== a.pull) {
			tn.current.pull = a.pull, U.style.setProperty("--_lg-pull", `${a.pull}px`);
			let e = Math.abs(a.pull) / L.slider.pullLimit;
			U.style.setProperty("--_lg-thickness", String(1 - e * L.slider.trackSqueeze));
		}
		let s = 1 - a.progress;
		oe.current && s !== tn.current.face && (tn.current.face = s, oe.current.style.opacity = String(s)), (n.size.height !== q.height || n.size.width !== q.width) && de(n.size);
		let c = L.thumbShapes(n.size, a, !1, "slider");
		return ct(oe.current, n.size, c), {
			shapes: c,
			moving: a.moving
		};
	}, "still", { movesLayout: !G });
	H(() => {
		let e = ie.current;
		if (!e || (G && (J.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), nn.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== nn.current && (nn.current = e.offsetWidth, rn());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		rn,
		G,
		P.dir
	]);
	let an = (e) => {
		en.current = e, B(e);
	}, on = (e) => {
		if (l || !U || !ie.current || !ot || Q.current) return !1;
		let t = lt(ie.current, U);
		if (t.width <= 0) return !1;
		let n = getComputedStyle(U).direction === "rtl";
		J.current = n ? -1 : 1;
		let r = lt(oe.current ?? ot, U), i = Math.abs(e - r.x - r.width / 2) <= Math.max(24, r.width / 2), a = n ? t.x + t.width - e : e - t.x, o = t.width + q.width, c = Math.min(1, Math.max(0, s <= 0 ? a / t.width : (a + q.width / 2) / o)), u = i ? tn.current.position ?? te : c, d = s !== void 0 && Number.isFinite(s) && s <= 0 ? t.width : o;
		return Q.current = {
			x: e,
			fraction: u,
			width: n ? -d : d,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, ot.focus({
			preventScroll: !0,
			focusVisible: !1
		}), Z?.press(performance.now(), n, !1, s, !i), i || an(E(c, 1, R)), rn(), !0;
	}, sn = (e) => {
		let t = Q.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		$.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), an(E(i, 1, R)), rn();
	}, cn = (e) => {
		if (!Q.current) return;
		let t = Q.current, n = performance.now();
		if (e && Z && t.speed !== null && n - t.time < 50) {
			let e = Z.project(t.velocity, nn.current, Math.abs(t.width));
			e !== null && an(E(e, 1, R));
		}
		st.current = null, Q.current = null, $.current = 0, Z?.release(n), e && r?.(en.current), rn();
	};
	H(() => {
		l && cn(!1);
	}, [l]);
	let ln = dt(F, U, {
		down: (e) => on(e.x),
		move: (e) => sn(e.x),
		up: cn
	}, !l), dn = (e) => {
		if (l || e.defaultPrevented) return;
		let t = U ? getComputedStyle(U).direction === "rtl" : !1, n = o > 0 ? o : (a - i) / 100, s = Math.max(n, (a - i) / 10), c;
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
		let u = O(c, R);
		an(u), r?.(u);
	};
	return /* @__PURE__ */ N("div", {
		...P,
		ref: re,
		style: {
			...b,
			"--lg-slider-fraction": G ? void 0 : te,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && st.current === null && U && (ln && e.pointerType === "touch" || on(ut(e, U).x) && (st.current = e.pointerId, ne(U, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === st.current && U && sn(ut(e, U).x);
		},
		onPointerUp: (e) => {
			k?.(e), e.pointerId === st.current && (U && s <= 0 && sn(ut(e, U).x), cn(!0));
		},
		onPointerCancel: (e) => {
			A?.(e), e.pointerId === st.current && cn(!1);
		},
		onLostPointerCapture: (e) => {
			j?.(e), e.pointerId === st.current && cn(!1);
		},
		children: [
			/* @__PURE__ */ M("div", {
				ref: X,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ M("div", {
					ref: tt,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ M("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ M("span", {}, t))
			}),
			/* @__PURE__ */ N("div", {
				ref: ie,
				"data-lg-slider-rail": "",
				children: [G && /* @__PURE__ */ M("div", {
					ref: rt,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ M("div", {
					ref: G ? ue : rt,
					"data-lg-ignore": G ? "" : void 0,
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
					onKeyDown: dn,
					children: /* @__PURE__ */ M("span", {
						ref: oe,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ M("input", {
				type: "hidden",
				name: u,
				value: V,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var t_ = "[data-lg-toolbar-item]", n_ = {
	shapes: [],
	moving: !1
}, r_ = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function i_(e, t, n) {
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
	for (let n of t) n.hasAttribute("data-lg-toolbar-spacer") ? c() : s.push(lt(n, e));
	return c(), o;
}
function a_(e, t) {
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
function o_({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: m, onBlur: h, ...g }) {
	let { ref: _, surface: v, element: y } = le({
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
	}), b = Y(_, s), x = o === "vertical", S = f(null), C = nt(v, "clusters", (e, t, n) => {
		let i = S.current;
		return i ? {
			shapes: i_(n.element, i, x).map((e) => ({
				role: "body",
				rect: e,
				radii: a_(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : n_;
	}, "layout");
	H(() => {
		if (!y) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => C()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(r_)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
			}(y);
			if (S.current = t.some((e) => e.hasAttribute("data-lg-toolbar-spacer")) ? t : null, e) {
				e.disconnect();
				for (let t of S.current ?? []) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), C();
		});
		return n.observe(y, {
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
		}), C(), () => {
			n.disconnect(), e?.disconnect(), S.current = null;
		};
	}, [y, C]);
	let [w, T] = p(null), [E, D] = p(null), O = (e) => {
		if (!(e instanceof Element) || !y) return null;
		let t = e.closest(t_);
		return t && y.contains(t) && !t.matches(":disabled") ? t : null;
	}, k = (e) => {
		if (e.defaultPrevented || !y) return;
		let t = [...y.querySelectorAll(t_)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(y).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ M("div", {
		role: "toolbar",
		"aria-orientation": o,
		"data-lg-toolbar": "",
		"data-orientation": o,
		...g,
		ref: b,
		onKeyDown: Q(k, l),
		onPointerOver: Q((e) => {
			(e.pointerType === "mouse" || e.pointerType === "pen") && T(O(e.target));
		}, u),
		onPointerLeave: Q(() => T(null), d),
		onFocus: Q((e) => {
			let t = O(e.target);
			D(t && t.matches(":focus-visible") ? t : null);
		}, m),
		onBlur: Q(() => D(null), h),
		children: /* @__PURE__ */ N(ee, {
			value: v,
			children: [/* @__PURE__ */ M(ng, { target: w ?? E }), c]
		})
	});
}
function s_({ type: e = "button", ...t }) {
	return /* @__PURE__ */ M(ir, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function c_(e) {
	return /* @__PURE__ */ M("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function l_({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ M("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var u_ = {
	progress: .002,
	speed: .03
}, d_ = 250, e1 = 2, t1 = 1e3 / 60, n1 = (e, t, n) => e + (t - e) * n;
function r1(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = n1(0, i.x, a), l = n1(0, t.width - i.width, a), u = i.x + i.width / 2, d = n1(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: n1(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function i1(e, t, n) {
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
function a1(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function o1(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => n1(a, o, e);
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
function s1(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? n1(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var c1 = (e) => !!e && !e.error && !ae();
function l1(e, t, n, r) {
	let i = se(), a = ce(), [o, s] = p(t), c = f(null), l = f(m(Number(t))), u = f([]), d = f([]), _ = o !== t && !!a && c1(i);
	return H(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!_ || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], h(f, p), s(t);
			return;
		}
		s(null);
		let { compact: m, left: v, scale: y, canvas: x } = i1(a, r, o === !0), S = window.devicePixelRatio || 1, C = [...a.querySelectorAll("[data-lg-tab]")], E = Math.max(0, C.findIndex((e) => e.dataset.value === n)), D = u.current = C.map((e, t) => {
			let n = lt(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = v - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = a1(i + n.x + n.width / 2, i + m.x + m.width / 2, x, y, S);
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
		let k = o1(D), j = (e) => {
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
		let M = O.at(-1), N = Array.from({ length: e1 }, (e, t) => s1(O, M.at - (e1 - t) * t1)), P = i.controllers ? b(i, k, [...N, ...A(f)]) : null;
		P || j(O[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				M.frame === 0 && (M.at = e), P.startAt(e - e1 * t1 + w.latencyMs);
			}
			if (T(f, c), Math.abs(f.value - p) < u_.progress && Math.abs(f.velocity) < u_.speed && h(f, p), (P || O.at(-1).progress !== f.value) && O.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; O[1] && o - O[1].at > e1 * t1;) O.shift();
			let l = f.active || !P && O.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: r1(e, n, r, E, m, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; O[1] && (O[1].frame <= n || t - O[1].at > d_);) O.shift(), r = !0;
			r && j(O[0].progress), L = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(L);
	}, [
		_,
		t,
		i,
		e,
		r
	]), {
		folding: _,
		fold: c
	};
}
// src/react/tabbar.tsx
var u1 = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function d1({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ M(e0, {
		...t,
		search: e
	}) : /* @__PURE__ */ M(t0, { ...t });
}
function e0({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = et(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = et(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = et(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ N("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ M(t0, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ M(sr, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ M(dh, {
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
function t0({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = Y(_, g.ref), [y, b] = et(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = et(n, r, a);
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = l1(_, E, T?.props.value, u1), k = E && !D, [A, j] = p(E);
	return H(() => {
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
	}, [E, A]), /* @__PURE__ */ M(og, {
		...g,
		ref: v,
		material: t,
		value: E ? T.props.value : y,
		onValueChange: E ? void 0 : b,
		"data-minimizable": o || n !== void 0 || r || void 0,
		"data-minimized": k || void 0,
		"data-expanding": !E && A && !D || void 0,
		onClick: (e) => {
			h?.(e), E && !g.disabled && !e.defaultPrevented && S(!1);
		},
		labelsInGlass: !E && !D && !A && (g.labelsInGlass ?? !0),
		style: {
			"--lg-tab-count": C.length,
			...g.style,
			...k ? { width: u1 } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function n0({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ N(sg, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ M("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ M("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var r0 = n(null), i0 = (e) => {
	let t = o(r0);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function a0({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = et(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : o0(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ M(rd, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ N(r0, {
			value: v,
			children: [m, u !== void 0 && /* @__PURE__ */ M("input", {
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
function o0(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === l0 && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : o0(t.children, n);
	}), r;
}
function s0({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = nd("GlassSelectTrigger"), f = i0("GlassSelectTrigger"), p = Y(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ N("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ M("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ N(j, { children: [y !== void 0 && /* @__PURE__ */ M("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ M("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ M("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ M("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ N(rr, {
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
		children: [x, d.faceHost && P(x, d.faceHost)]
	});
}
function c0({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ M(ep, {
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
function l0({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = nd("GlassSelectOption"), d = ar(t, "row"), p = i0("GlassSelectOption"), m = f(null), h = Y(m, c), g = p.value === e;
	return /* @__PURE__ */ N("div", {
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
			r !== void 0 && /* @__PURE__ */ M("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ N("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ M("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ M("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ M("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: g && /* @__PURE__ */ M("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var u0 = n(void 0);
function d0(e) {
	let t = c();
	return /* @__PURE__ */ M(u0, {
		value: t,
		children: /* @__PURE__ */ M("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function ev(e) {
	let t = o(u0);
	return /* @__PURE__ */ M("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var tv = op, nv = (e) => e * e * (3 - 2 * e), rv = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), iv = (e) => Math.max(0, Math.min(1, e)), av = (e) => (e % 360 + 360) % 360;
function ov(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * nv(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var sv = /^#?([\da-f]{6})$/i;
function cv(e) {
	let t = sv.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + rv(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function lv({ h: e, s: t, v: n }) {
	return `#${ov(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function uv() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function dv(e, t = uv) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = iv(r - c + .5);
			if (!l) continue;
			let [u, d, f] = ov(av(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function ey(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await dv(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var ty = 16, ny = /* @__PURE__ */ new Map();
function ry(e) {
	let t = ny.get(e);
	if (t) return t;
	if (ny.size >= ty) {
		let e = ny.entries().next().value;
		e && (ny.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = ey(e)).catch(() => ny.delete(e)), ny.set(e, t), t;
}
var iy = 14, ay = 60, oy = 12, sy = 1.1, cy = {
	dampingRatio: .62,
	response: .3
}, ly = {
	dampingRatio: 1,
	response: .22
};
function uy({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: _, ref: v, ...b }) {
	let x = ce(), S = se(), [C, w] = p(() => cv(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), E = lv(C), [D, O] = p(e);
	if (e !== D) {
		O(e);
		let t = e === void 0 ? void 0 : cv(e);
		t && lv(t) !== E && w({
			h: t.s && t.v ? t.h : C.h,
			s: t.v ? t.s : C.s,
			v: t.v
		});
	}
	let k = f(C);
	H(() => {
		k.current = C;
	}, [C]);
	let [A, j] = p(null), [P, F] = p(), { ref: I, surface: L, element: R } = le({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: ay * sy,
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
		return ry(Math.round(i * t)).then((t) => e && F(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(m()), ee = f(m()), B = f(null), V = A === null ? 0 : A === "touch" ? sy : 1, te = f(null), U = f(null), W = nt(L, "lens", (e, t) => {
		let n = z.current, r = ee.current;
		ae() ? (h(n, V), h(r, 0)) : (n.target !== V && g(n, V, V ? cy : ly), !V && r.target !== 0 && g(r, 0, cy));
		let a = T(n, t), o = T(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = S?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = S?.controllers && a ? er(`${V}:${f}`, () => dn([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), _ = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (te.current && $(S, te.current, m(c), p?.plan((e) => m(e.value))), U.current && $(S, U.current, _(c), p?.plan((e) => _(e.value))), s < .004 || !x) return {
			shapes: [],
			moving: o
		};
		let v = iy + 46 * s, y = ee.current.value * c, b = Math.cos(l) * y, C = Math.sin(l) * y, w = v + Math.abs(b), E = v + Math.abs(C), D = {
			x: u + (b - w) / 2,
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
	H(() => {
		o && (B.current = null, j(null));
	}, [o]), H(() => {
		W();
	}, [
		W,
		V,
		C.h,
		C.s
	]);
	let re = (e) => {
		let t = lv(k.current);
		k.current = e, w(e);
		let r = lv(e);
		r !== t && n?.(r);
	}, ie = () => r?.(lv(k.current)), oe = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		g(ee.current, y(a, oy), cy), W(), re({
			h: av(Math.atan2(r, n) * 180 / Math.PI),
			s: iv(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, G = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && oe({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, K = dt(S, R, {
		down(e) {
			return o || B.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), oe(e), !0);
		},
		move: oe,
		up(e) {
			j(null), e && ie();
		}
	}, !o), ue = (e) => {
		B.current === e.pointerId && (B.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && ie());
	}, q = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: av(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: av(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: iv(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: iv(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), re(i));
	}, de = C.h * Math.PI / 180, J = S?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(de) * C.s * 50}%`,
		top: `${50 + Math.sin(de) * C.s * 50}%`
	}, Y = d(() => P ? {
		backgroundImage: `url("${P}")`,
		backgroundSize: "100% 100%"
	} : {}, [P]);
	return /* @__PURE__ */ N("div", {
		...b,
		ref: v,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			..._,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": E
		},
		children: [
			/* @__PURE__ */ M("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: Y
			}),
			/* @__PURE__ */ N("div", {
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
					o || e.isPrimary === !1 || e.button !== 0 || B.current !== null || K && e.pointerType === "touch" || (B.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), ne(e.currentTarget, e.pointerId), j(e.pointerType === "touch" ? "touch" : "pointer"), G(e));
				},
				onPointerMove: (e) => {
					!o && B.current === e.pointerId && G(e);
				},
				onPointerUp: ue,
				onPointerCancel: ue,
				onLostPointerCapture: ue,
				onKeyDown: o ? void 0 : q,
				onKeyUp: () => {
					A === "key" && (j(null), ie());
				},
				onBlur: () => {
					A === "key" && j(null);
				},
				children: [/* @__PURE__ */ M("span", {
					ref: te,
					"data-lg-color-knob": "",
					style: J,
					"aria-hidden": "true"
				}), /* @__PURE__ */ M("span", {
					ref: U,
					"data-lg-color-point": "",
					style: {
						...J,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ M("input", {
				type: "hidden",
				name: a,
				value: E,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var dy = [.5, 1];
function e2(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function t2({ detents: e = dy, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o = 30, children: s, style: c, ...l }) {
	let u = el("GlassSheetPopup"), d = se(), _ = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : dy;
	}(e), v = I(), [y, b] = et(t, n ?? _[0], (e) => {
		r?.(e), v?.("detent");
	}), x = e2(_, y), [S, C] = p(x), [w, E] = p(!1), D = f(m(x)), O = f(null);
	H(() => {
		let e = D.current;
		if (u.open && w) return;
		if (!u.open || ae()) {
			O.current = null, E(!1), h(e, x), C(x);
			return;
		}
		if (e.value === x) return;
		g(e, x, ss);
		let t = performance.now();
		return en(d, (n) => {
			let r = T(e, Math.max(0, n - t) / 1e3);
			return t = n, C(Math.min(_[_.length - 1], Math.max(_[0], e.value))), r;
		}, !0);
	}, [
		x,
		w,
		u.open,
		d,
		_[0],
		_[_.length - 1]
	]);
	let k = (e) => {
		let t = O.current;
		return Math.max(_[0], Math.min(_[_.length - 1], t.start + (t.y - e) / t.available));
	}, A = (e) => {
		O.current?.id === e.pointerId && (O.current = null, E(!1));
	};
	return /* @__PURE__ */ N(rl, {
		...l,
		placement: "bottom",
		width: a,
		radius: o,
		"data-lg-sheet": "",
		style: {
			...c,
			height: S * 100 + "%",
			"--lg-sheet-opacity": Math.max(0, 2 * S - 1)
		},
		children: [_.length > 1 && /* @__PURE__ */ M("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": _[0] * 100,
			"aria-valuemax": _[_.length - 1] * 100,
			"aria-valuenow": S * 100,
			"aria-valuetext": Math.round(S * 100) + "%",
			"data-lg-grabber": "",
			onKeyDown: (e) => {
				let t = _.indexOf(x), n = {
					ArrowUp: t + 1,
					ArrowDown: t - 1,
					Home: 0,
					End: _.length - 1
				};
				Object.hasOwn(n, e.key) && (e.preventDefault(), b(_[n[e.key]] ?? x));
			},
			onPointerDown: (e) => {
				if (e.button !== 0 || !e.isPrimary || O.current) return;
				let t = e.currentTarget.closest("[data-lg-sheet]");
				t?.offsetHeight && (ne(e.currentTarget, e.pointerId), O.current = {
					id: e.pointerId,
					y: e.clientY,
					start: S,
					available: t.offsetHeight / S
				}, h(D.current, S), E(!0));
			},
			onPointerMove: (e) => {
				if (O.current?.id !== e.pointerId) return;
				let t = k(e.clientY);
				h(D.current, t), C(t);
			},
			onPointerUp: (e) => {
				O.current?.id === e.pointerId && (b(e2(_, k(e.clientY))), A(e));
			},
			onPointerCancel: A,
			onLostPointerCapture: A
		}), /* @__PURE__ */ M("div", {
			"data-lg-sheet-body": "",
			children: s
		})]
	});
}
// src/react/sidebar.tsx
function n2({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = et(i, a ?? "", o);
	return /* @__PURE__ */ N(sr, {
		as: "nav",
		radius: 24,
		floating: !0,
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ M("div", {
				"data-lg-sidebar-list": "",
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
					let t = /* @__PURE__ */ N(j, { children: [e.icon && /* @__PURE__ */ M("span", {
						"aria-hidden": "true",
						children: e.icon
					}), e.label] }), n = {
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
function r2({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = I(), [f, p] = et(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = u(f), h = Number.isFinite(a) && a > 0 ? a : 1, g = (e, t) => {
		o || p(u(Number((m + h * e * (t ? 10 : 1)).toPrecision(15))));
	};
	return /* @__PURE__ */ M(sr, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: [-1, 1].map((e) => /* @__PURE__ */ M("button", {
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
function i2(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function a2({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = Y(c, o);
	return H(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? i2(e), n = () => {
			let n = Math.max(0, t instanceof HTMLElement ? t.scrollTop : window.scrollY), r = l.current?.offsetHeight || e.offsetHeight || 1, i = Math.min(1, n / r), a = String(i);
			e.style.getPropertyValue("--lg-collapse") !== a && e.style.setProperty("--lg-collapse", a);
		};
		n();
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(n) : null;
		return r?.observe(e), l.current && r?.observe(l.current), t.addEventListener("scroll", n, { passive: !0 }), window.addEventListener("resize", n), () => {
			r?.disconnect(), t.removeEventListener("scroll", n), window.removeEventListener("resize", n);
		};
	}, [r, a]), /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ N("div", {
		...s,
		ref: u,
		"data-lg-navigation": "",
		"data-lg-edge": i,
		children: [
			/* @__PURE__ */ M("div", {
				"data-lg-nav-leading": "",
				children: t
			}),
			r ? /* @__PURE__ */ M("span", {
				"data-lg-inline-title": "",
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ M("h1", { children: e }),
			/* @__PURE__ */ M("div", {
				"data-lg-nav-trailing": "",
				children: n
			})
		]
	}), r && /* @__PURE__ */ M("h1", {
		ref: l,
		"data-lg-large-title": "",
		children: e
	})] });
}
// src/react/date-picker.tsx
function o2({ type: e = "date", onChange: t, onValueChange: n, ...r }) {
	let i = I();
	return /* @__PURE__ */ M("input", {
		...r,
		type: e,
		"data-lg-date": "",
		onChange: (e) => {
			t?.(e), e.defaultPrevented || (n?.(e.currentTarget.value), i?.("selection"));
		}
	});
}
// src/react/notification.tsx
function s2({ title: e, icon: t, action: n, onDismiss: r, dismissLabel: i = "Dismiss", children: a, ...o }) {
	return /* @__PURE__ */ N(sr, {
		floating: !0,
		enter: !0,
		adaptive: !1,
		radius: 22,
		...o,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ M("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ N("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ M("strong", { children: e }), a]
			}),
			n && /* @__PURE__ */ M(ir, {
				type: "button",
				onClick: n.onClick,
				children: n.label
			}),
			r && /* @__PURE__ */ M(ir, {
				type: "button",
				"aria-label": i,
				onClick: r,
				children: /* @__PURE__ */ M("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					children: /* @__PURE__ */ M("path", {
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
function c2({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = et(t, n, r), u = c();
	return e.length ? /* @__PURE__ */ N("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ M("div", {
			id: u,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ M(s2, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ M(rr, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/form-controls.tsx
function l2({ type: e = "text", onChange: t, onValueChange: n, ...r }) {
	return /* @__PURE__ */ M("input", {
		...r,
		type: e,
		"data-lg-text": "",
		onChange: (e) => {
			t?.(e), e.defaultPrevented || n?.(e.currentTarget.value);
		}
	});
}
function u2({ options: e, ...t }) {
	let n = c();
	return /* @__PURE__ */ N(j, { children: [/* @__PURE__ */ M(l2, {
		...t,
		list: n
	}), /* @__PURE__ */ M("datalist", {
		id: n,
		children: [...new Set(e)].map((e) => /* @__PURE__ */ M("option", { value: e }, e))
	})] });
}
function d2({ type: e, children: t, onChange: n, onCheckedChange: r, ...i }) {
	let a = I();
	return /* @__PURE__ */ N("label", {
		"data-lg-choice": "",
		children: [/* @__PURE__ */ M("input", {
			...i,
			type: e,
			onChange: (t) => {
				n?.(t), t.defaultPrevented || (r?.(t.currentTarget.checked), a?.(e === "radio" ? "selection" : "toggle"));
			}
		}), t]
	});
}
function e4(e) {
	return /* @__PURE__ */ M(d2, {
		...e,
		type: "checkbox"
	});
}
function t4(e) {
	return /* @__PURE__ */ M(d2, {
		...e,
		type: "radio"
	});
}
function n4({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = I(), [o, s] = et(e, t, n);
	return /* @__PURE__ */ M(rr, {
		...i,
		"data-lg-toggle": "",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
function r4(e) {
	return /* @__PURE__ */ M("progress", {
		...e,
		"data-lg-progress": ""
	});
}
function i4(e) {
	return /* @__PURE__ */ M("meter", {
		...e,
		"data-lg-gauge": ""
	});
}
function a4(e) {
	return /* @__PURE__ */ M("span", {
		role: "status",
		"aria-label": "Loading",
		...e,
		"data-lg-activity": "",
		children: /* @__PURE__ */ M("svg", {
			viewBox: "0 0 32 32",
			width: "100%",
			height: "100%",
			"aria-hidden": "true",
			children: [
				62,
				93,
				115,
				106,
				97,
				88,
				79,
				70
			].map((e, t) => /* @__PURE__ */ M("path", {
				d: "M23 16h6",
				transform: `rotate(${t * 45} 16 16)`,
				stroke: "currentColor",
				strokeWidth: "4",
				strokeLinecap: "round",
				opacity: 1 - e / 128
			}, t))
		})
	});
}
export { dm as GlassActionSheet, ih as GlassActionSheetAction, nh as GlassActionSheetDescription, rh as GlassActionSheetPopup, th as GlassActionSheetTitle, eh as GlassActionSheetTrigger, a4 as GlassActivityIndicator, rr as GlassButton, rs as GlassCallout, e4 as GlassCheckbox, uy as GlassColorPicker, u2 as GlassComboBox, eg as GlassComposer, id as GlassContextMenu, ld as GlassContextMenuTrigger, o2 as GlassDatePicker, tl as GlassDialog, tl as GlassSheet, cl as GlassDialogAction, sl as GlassDialogActions, ll as GlassDialogClose, ll as GlassSheetClose, ol as GlassDialogDescription, rl as GlassDialogPopup, al as GlassDialogTitle, al as GlassSheetTitle, nl as GlassDialogTrigger, nl as GlassSheetTrigger, i4 as GlassGauge, ni as GlassGroup, ng as GlassHighlight, rd as GlassMenu, ip as GlassMenuActions, ap as GlassMenuHeading, rp as GlassMenuItem, uf as GlassMenuPopup, op as GlassMenuSeparator, sp as GlassMenuSubmenu, lp as GlassMenuSubmenuPopup, cp as GlassMenuSubmenuTrigger, ad as GlassMenuTrigger, ai as GlassMorph, a2 as GlassNavigationBar, tg as GlassNotice, s2 as GlassNotification, c2 as GlassNotificationStack, si as GlassPageControl, am as GlassPopover, sm as GlassPopoverClose, lm as GlassPopoverPopup, cm as GlassPopoverTitle, om as GlassPopoverTrigger, r4 as GlassProgress, t4 as GlassRadio, sn as GlassScene, dh as GlassSearchField, og as GlassSegmented, sg as GlassSegmentedItem, a0 as GlassSelect, d0 as GlassSelectGroup, ev as GlassSelectLabel, l0 as GlassSelectOption, c0 as GlassSelectPopup, tv as GlassSelectSeparator, s0 as GlassSelectTrigger, t2 as GlassSheetPopup, n2 as GlassSidebar, e_ as GlassSlider, r2 as GlassStepper, sr as GlassSurface, dg as GlassSwitch, n0 as GlassTab, d1 as GlassTabBar, l2 as GlassTextField, n4 as GlassToggleButton, o_ as GlassToolbar, s_ as GlassToolbarButton, c_ as GlassToolbarSeparator, l_ as GlassToolbarSpacer, an as preloadGlassEngine, I as useGlassHaptic, se as useGlassScene, le as useGlassSurface, G as useGlassSurfaceContext, K as useGlassTelemetry, J as useGlassTone, oe as useHasGlassScene, L as vibrationFeedback };
