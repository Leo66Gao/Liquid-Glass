import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p } from "react";
import { A as m, C as h, D as g, E as _, I as v, N as y, S as b, T as x, a as S, c as C, i as w, j as T, k as E, m as D, n as O, p as k, r as A, t as j } from "./range-DZHoE0Yu.js";
import { Fragment as M, jsx as N, jsxs as P } from "react/jsx-runtime";
import { createPortal as F } from "react-dom";
// src/react/haptics.ts
var I = n(void 0), L = () => o(I);
function R(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var z = n(null), ee = n(null), te = n(null), B = n(null), ne = /* @__PURE__ */ new WeakMap(), V = /* @__PURE__ */ new WeakMap(), H = typeof window < "u" ? u : s;
function re(e, t) {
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
var U = 500;
function ie() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < U;
			return e.current = -1e400, t;
		}
	}), []);
}
var W, ae = () => typeof matchMedia == "function" && (W === void 0 && (W = matchMedia("(prefers-reduced-motion: reduce)") ?? null), W?.matches ?? !1), G = () => o(z) !== null, oe = () => o(z)?.scene ?? null, se = () => o(z)?.engine ?? null, K = () => o(te);
function q() {
	let e = oe(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function ce(e) {
	let t = o(z), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(B), [s, c] = p(null), [l, u] = p(null);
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
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: S, lensHeight: C, floating: w, solid: T, shadowLift: E, appearance: D, adaptive: O, specular: k, steady: A } = e;
	return H(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), s.setAttribute("data-lg-appearance", D ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		D,
		x
	]), H(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && ue(e.options, d.current) || l.update(d.current);
	}, [
		l,
		le(h),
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
var le = (e) => Array.isArray(e) ? e.join(",") : e, J = [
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
	if (le(e.radius) !== le(t.radius)) return !1;
	for (let n of J) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function Y(e) {
	let t = o(te), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function X(...e) {
	return a(Z(...e), e);
}
function Z(...e) {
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
function de(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return H(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function et(e, t, n, r, i) {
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
function tt(e, t, n, r, i) {
	let s = o(z), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	H(() => {
		p.current = n;
	});
	let m = f(null);
	return H(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? ne.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || at(e, n);
		} : r === "still" ? () => !1 : null, o = et(e, t, () => p.current, l.sameShapes, a);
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
var nt = null, rt = NaN, it = !1;
function at(e, t) {
	return (e !== rt || t !== nt) && (rt = e, nt = t, it = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), it;
}
var ot = /* @__PURE__ */ new Map(), st = () => {
	for (let [e, t] of ot) e.style.inset !== t && (e.style.inset = t);
	ot.clear();
};
function ct(e, t, n, r = 0) {
	if (!e) return;
	let i = n[0]?.rect, a = i ? `${i.y + r}px ${t.width - i.x - i.width + r}px ${t.height - i.y - i.height + r}px ${i.x + r}px` : "0px";
	ot.size === 0 && queueMicrotask(st), ot.set(e, a);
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
	e ? e.glide(t, n, r) : n && v(t, n);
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
	import("./engine-CUmiiQJY.js"),
	import("./client-DZS3V83q.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-Ds4kocKk.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), nn = e), (e) => {
	throw tn = null, e;
}), an = () => {
	typeof window < "u" && (nn ? import("./client-DZS3V83q.js").then((e) => e.warmRenderWorker()) : rn()).catch(() => {});
};
function on(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.specular, t.specular);
}
function sn({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", specular: m = !1, children: h, ref: g, ..._ }) {
	let [v, y] = p(null), [b, x] = p(null), S = X(y, g), C = {
		material: n,
		appearance: i,
		tintAmount: a,
		backdrop: o,
		telemetry: s,
		adaptive: c,
		toneFlips: u,
		specular: m
	}, w = f(C);
	H(() => {
		w.current = C;
	});
	let T = f(null);
	l(() => k(), []), H(() => {
		if (!v) return;
		let n = null, r = !0, i = (r) => {
			let i = t ? v.closest(t) : null, a = w.current;
			n = r.createGlassScene({
				root: e ?? i ?? v,
				...a
			}), T.current = {
				scene: n,
				options: a
			}, x({
				scene: n,
				engine: r
			});
		};
		return nn ? i(nn) : rn().then((e) => {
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
	let E = b?.scene ?? null;
	H(() => {
		if (!E) return;
		let e = T.current;
		T.current = null;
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
		e?.scene === E && on(e.options, t) || E.configure(t);
	}, [
		E,
		n,
		i,
		a,
		o,
		s,
		c,
		u,
		m
	]);
	let D = E ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, O = d(() => ({
		scene: E,
		engine: b?.engine ?? null,
		fallback: D,
		root: v
	}), [
		E,
		b,
		D,
		v
	]);
	return /* @__PURE__ */ N("div", {
		..._,
		ref: S,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ N(z, {
			value: O,
			children: /* @__PURE__ */ N(I, {
				value: r,
				children: h
			})
		})
	});
}
// src/scene/ios/forecast.ts
var cn = 1.2, ln = y.tickMs / 1e3;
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
var dn = (e, t) => un({ save: () => g(e) }, (n) => {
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
function rr({ specular: e, material: t, variant: n = "plain", tint: r = n === "prominent" ? "var(--lg-prominent-tint)" : void 0, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: m, type: h = "button", children: g, onPointerDown: _, onPointerMove: v, onPointerUp: y, onPointerCancel: b, onLostPointerCapture: x, onKeyDown: S, onKeyUp: C, onBlur: w, ...T }) {
	let E = se(), D = oe(), O = o(B), { ref: k, surface: A, element: j } = ce({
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
	}), M = X(k, m), F = d(() => E?.createPressMachine({
		scale: p,
		reducedMotion: ae
	}), [E, p]), I = f(null), L = f(!1), R = f(null), z = f(null), ee = "data-lg-select-trigger" in T, U = tt(A, "press", (e, t, n) => {
		if (!F || !E) return {
			shapes: [],
			moving: !1
		};
		F.size(n.size.width, n.size.height);
		let r = F.advance(t), i = !r.moving && !F.pressed && r.light === 0 && r.scale === 1, a = i ? [] : E.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = tr(r.body, o, c), u = D?.controllers && r.moving ? er(F.revision, () => un(F, (e) => F.advance(e))) : void 0;
		l ? ne.set(n.element, r.body) : ne.delete(n.element), u ? V.set(n.element, u) : V.delete(n.element);
		let d = u?.plan((e) => ({ transform: tr(e.body, o, c) })), f = s && !O;
		return R.current && $(D, R.current, { transform: f ? "" : l }, f ? void 0 : d), z.current && (ee || z.current.style.borderRadius || z.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (z.current.style.borderRadius = l && a[0] ? nr(r.body, a[0].radii) : "", $(D, z.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	H(() => () => {
		I.current = null, j?.removeAttribute("data-lg-press"), j && (ne.delete(j), V.delete(j));
	}, [j, F]);
	let ie = (e, i = !1) => {
		!T.disabled && F && (j?.setAttribute("data-lg-press", "held"), F.press(e, i && p === void 0 && (!r || n === "prominent") && (t ?? D?.material) === "regular"), U());
	}, W = a(() => {
		I.current = null, F?.pressed && (j?.setAttribute("data-lg-press", "return"), F.release(), U());
	}, [
		j,
		F,
		U
	]);
	return H(() => {
		T.disabled && W();
	}, [T.disabled, W]), H(() => {
		if (!D?.controllers || !j || !F) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && I.current !== null && (F.move(ut(t, j)), U());
		};
		return j.addEventListener("touchmove", e, { passive: !0 }), () => j.removeEventListener("touchmove", e);
	}, [
		D,
		j,
		F,
		U
	]), /* @__PURE__ */ N("button", {
		...T,
		type: h,
		ref: M,
		"data-lg-button": "",
		"data-lg-prominent": n === "prominent" || void 0,
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || I.current !== null || (I.current = e.pointerId, L.current = !1, re(e.currentTarget, e.pointerId), ie(ut(e, e.currentTarget), e.pointerType === "mouse"));
		}, _),
		onPointerMove: Q((e) => {
			e.pointerId === I.current && j && F && (F.move(ut(e, j)), U());
		}, v),
		onPointerUp: Q((e) => {
			if (e.pointerId !== I.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			L.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), W();
		}, y),
		onClickCapture: (e) => {
			L.current && e.detail > 0 ? (L.current = !1, e.preventDefault(), e.stopPropagation()) : T.onClickCapture?.(e);
		},
		onPointerCancel: Q((e) => {
			e.pointerId === I.current && W();
		}, b),
		onLostPointerCapture: Q((e) => {
			e.pointerId === I.current && W();
		}, x),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || ie();
		}, S),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && W();
		}, C),
		onBlur: Q(() => {
			F?.pressed && W();
		}, w),
		children: /* @__PURE__ */ P(te, {
			value: A,
			children: [/* @__PURE__ */ N("span", {
				ref: R,
				"data-lg-button-face": "",
				children: g
			}), /* @__PURE__ */ N("span", {
				ref: z,
				"data-lg-button-ring": "",
				"data-lg-select-ring": ee ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function ir({ onPointerDown: e, disabled: t, ...n }) {
	let r = ar(t);
	return /* @__PURE__ */ N("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function ar(e = !1, t = "action") {
	let n = oe(), r = se(), i = f(null), a = f(null), o = f(null);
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
	let n = o(B), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = ce({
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
	let O = X(S, b, w?.props.ref), k = /* @__PURE__ */ N(te, {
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
	let h = o(z)?.engine ?? null, g = f(/* @__PURE__ */ new Map()), _ = f({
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
	}, { ref: x, surface: S, element: w } = ce({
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
		element: w
	};
	let T = X(x, u), E = a((e) => {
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
	}, [h]), D = a(() => {
		let e = _.current.element;
		if (!e) return [];
		let t = Math.max(0, i) * cr * (lr.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r && !C();
		for (let o of g.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? dr(o.element, e) : lt(o.element, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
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
				radii: E(o),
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
			let n = lt(t.element, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = Math.ceil((o + 4) / 32) * 32;
		return l > v.current && (v.current = l, _.current.surface?.update(y())), n;
	}, [E, i]), O = tt(S, "members", () => ({
		shapes: D(),
		moving: !1
	}), "layout"), k = a(() => {
		_.current.surface?.setShapes(D(), "members"), O();
	}, [D, O]), A = d(() => ({ join(e, t) {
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
				return E(n);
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
				n.layers.set(t, e), k();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, _.current.surface?.update({
					...y(),
					...b()
				}), k();
			},
			remove() {
				g.current.delete(n.id), k();
			}
		};
	} }), [k, E]);
	return /* @__PURE__ */ N("div", {
		"data-lg-group": "",
		...m,
		ref: T,
		children: /* @__PURE__ */ N(te, {
			value: S,
			children: /* @__PURE__ */ N(B, {
				value: A,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function ri(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = oe(), p = f(x(Number(t))), h = f(n), g = f(i);
	return H(() => {
		h.current = n, g.current = i;
	}), H(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			E(t, n);
			return;
		}
		if (ae() || !t.active && t.value === n) {
			E(t, n), h.current(n), g.current?.();
			return;
		}
		m(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, _ = () => d?.controllers ? er(i, () => dn([t], () => t.value).map((e) => e.value)) : void 0;
		return h.current(t.value, _()), en(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = T(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), h.current(t.value, i ? _() : void 0), i || g.current?.(), i;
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
	let l = f(null), u = X(l, s), d = oe(), p = f([]), m = (e, t) => {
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
	]), /* @__PURE__ */ N(ni, {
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
		children: e.toArray(o).map((e, n) => /* @__PURE__ */ N("div", {
			"data-lg-piece": "",
			inert: !t && n > 0,
			children: e
		}, typeof e == "object" && "key" in e ? e.key : n))
	});
}
// src/react/page-control.tsx
var oi = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function si({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = L(), [v, y] = de(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = oe(), [x, S] = p(null), C = X(h, S), w = f(null), T = Math.max(0, oi(e)), E = Math.min(T, Math.max(3, oi(i))), D = (e) => Math.max(0, Math.min(T - 1, oi(e))), O = D(v), k = Math.min(T - E, Math.max(0, O - Math.floor(E / 2))), A = (e, t, n = !1) => {
		let r = w.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(E - 1, Math.max(0, a)) : a;
		y(D(r.first + s));
	}, j = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || w.current || !E) return !1;
		let r = t === null ? lt(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / E || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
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
	}, P = dt(b, x, {
		down: ({ x: e }) => j(e, null),
		move: ({ x: e }) => A(e, null),
		up: (e, t) => {
			e && t && A(t.x, null), M();
		}
	}, !o);
	if (H(() => () => {
		x?.removeAttribute("data-lg-scrubbing"), w.current = null;
	}, [x, o]), !T || T === 1 && a) return null;
	let F = (e, t = !1) => {
		w.current?.id === e.pointerId && (t && A(e.clientX, e.pointerId), M());
	};
	return /* @__PURE__ */ N(sr, {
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
			s?.(e), o || e.defaultPrevented || e.button !== 0 || w.current || P && e.pointerType === "touch" || j(e.clientX, e.pointerId) && re(e.currentTarget, e.pointerId);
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
		children: /* @__PURE__ */ N("span", {
			"data-lg-dots": "",
			"aria-hidden": "true",
			children: Array.from({ length: E }, (e, t) => {
				let n = k + t, r = t === 0 && k > 0 || t === E - 1 && k + E < T;
				return /* @__PURE__ */ N("span", {
					"data-lg-dot": "",
					"data-edge": r || void 0,
					"data-selected": O === n || void 0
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
		open: x(),
		kick: x(),
		groupKick: x(),
		scale: x(1),
		round: x(1),
		label: x(),
		trigger: x(1),
		union: x(),
		elapsed: 0
	};
}
function na(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? ci : li;
	if (m(e.open, r, i), m(e.trigger, 1 - r, i), m(e.kick, +!n, ui), m(e.groupKick, n || t ? 0 : 1, li), m(e.round, t && n ? 0 : 1, i), m(e.scale, n ? 1 : 2, di), m(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), m(e.label, r, t ? di : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ra(e)) E(t, t.target);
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
		i < r && e.elapsed >= r ? (T(n, r - i), m(n, o, s), a = T(n, e.elapsed - r) || a) : a = T(n, t) || a;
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
// src/react/panel-morph.ts
var ua = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function da(e, t, n, r = 1, i = null) {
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
function eo(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function to(e, t, n) {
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
var no = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, ro = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, io = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function ao() {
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
var oo = /* @__PURE__ */ new WeakMap();
function so(e, t) {
	if (!e?.controllers) return () => {};
	oo.set(t, (oo.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = oo.get(t) - 1;
		oo.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var co = /* @__PURE__ */ new WeakMap();
function lo({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || ae() || !!s?.error;
	na(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && h) {
		let e = _.button, n = _.panel, i = ne.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (co.get(c) ?? 0)) && (co.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && to(o.current, _.button, r);
	let v = s?.controllers, y = i.hasAttribute("data-lg-popover-clip"), b = y && c && !m ? so(s, c.element) : () => {}, x = !1, S = performance.now(), C = y || !!v, w = ao(), T = !1, E = (t, n) => ca(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: y,
		still: C,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return C ? { opacity: t } : {
			transform: ro(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : io(e)
	} : {
		opacity: "0",
		transform: io(e)
	}, k = (n) => {
		let i = h ? V.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return er(`${S}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? ne.get(r) : void 0, s = 0;
			return un({ save: () => function(e) {
				let t = g(ra(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: ia(e, r) && !(t && no(e)),
				view: E(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = E(f, h ? ne.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? ua : null, _ = [da(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && _.push(da(p.button, 1e400, p.merge, 1, g)), c?.setShapes(_, "morph");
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
		if (C ? S && $(s, y ? i : a, D(S)) : (a.style.transformOrigin = ro(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? la(p.blur, p.contentAlpha) : ""), $(s, a, D(p))), !u) return;
		let j = h && p.buttonScale > .01 ? io(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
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
		b(), t ? c?.setShapes([], "morph") : (eo(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = en(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), T = !0;
		let i = ia(e, r), a = v && t && no(e);
		return a && na(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !y && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), b();
	};
}
// src/react/callout.tsx
var uo = 10;
function es(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - uo / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: uo,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: uo,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: uo
	} : {
		x: -11,
		y: l,
		width: 12,
		height: uo
	};
}
function ts(e, t, n) {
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
function ns({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = rs({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ N("div", {
		...c,
		"data-lg-callout": "",
		ref: l,
		style: {
			borderRadius: t,
			...c.style
		},
		children: /* @__PURE__ */ N(te, {
			value: u,
			children: s
		})
	});
}
function rs({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s }) {
	let { ref: c, element: l, surface: u } = ce({
		radius: t,
		floating: "popover",
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), d = X(c, o), f = oe();
	return H(() => f?.requestFrame(), [f, e]), tt(e ? u : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !l) return {
			shapes: ts(i.size, i.radii, null),
			moving: !1
		};
		let a = lt(e, l), o = ne.get(e), c = es(i.size, t, o ? {
			...o,
			x: a.x + o.x,
			y: a.y + o.y
		} : a);
		return {
			shapes: ts(i.size, i.radii, c),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: d,
		surface: u
	};
}
// src/react/dialog.tsx
var is = .404, as = {
	dampingRatio: 1,
	response: 2 * Math.PI * is / 9.233413476
}, os = {
	dampingRatio: 1,
	response: .34
};
function ss(e = 0) {
	return {
		scale: x(e ? 1 : 1.2),
		shift: x(e),
		alpha: x(0),
		scrim: x(0)
	};
}
var cs = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function ls(e, t, n, r = 0) {
	let i = r !== 0;
	m(e.scale, 1, as), m(e.shift, t ? 0 : r, os), i ? E(e.alpha, 1) : m(e.alpha, Number(t), as), m(e.scrim, Number(t), i ? os : as), n && (E(e.scale, e.scale.target), E(e.shift, e.shift.target), E(e.alpha, e.alpha.target), E(e.scrim, e.scrim.target));
}
function us(e, t) {
	let n = T(e.scale, t);
	return n = T(e.shift, t) || n, n = T(e.alpha, t) || n, n = T(e.scrim, t) || n;
}
function ds(e, t) {
	let n = {
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: ec(n.alpha.value),
		backdrop: ec(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (us(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 : cs(n)) || e === 59) {
			for (let e of Object.values(n)) E(e, e.target);
			i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var ec = (e) => Math.min(1, Math.max(0, e)), tc = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function nc(e) {
	return [...e.querySelectorAll(tc)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var rc = (e) => e.props, ic = (e) => e && i(e) ? rc(e).ref : void 0, ac = (e) => e, oc = n(null), sc = (e) => {
	let t = o(oc);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function cc({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = de(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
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
	return /* @__PURE__ */ N(oc, {
		value: C,
		children: o
	});
}
function lc({ render: e, ref: n, onClick: r, ...a }) {
	let o = sc("GlassDialogTrigger"), s = X(o.trigger, n, ic(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(ac(e), {
			...or(rc(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? rc(e).children);
	}
	return /* @__PURE__ */ P(rr, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && F(a.children, o.faceHost)]
	});
}
function uc({ container: e, ...t }) {
	let n = o(z), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? F(/* @__PURE__ */ N(B, {
		value: null,
		children: /* @__PURE__ */ N(dc, { ...t })
	}), r) : null;
}
function dc({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, placement: o = "center", width: c, backdrop: l = !0, contained: u = !1, autoFocus: d = !0, style: m, children: h, onKeyDown: g, ref: _, ...v }) {
	let y = sc("GlassDialogPopup"), x = oe(), [S, C] = p(y.open), w = f(null), T = f(null), D = f(null), O = f(null), k = f(null), A = f(!1);
	y.open && !S && C(!0);
	let { ref: j, surface: M } = ce({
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
	}), F = X(w, j, _);
	if (H(() => {
		if (!S) return;
		let e = w.current, t = T.current;
		if (!e || !t) return;
		let n = y.open;
		if (n && x?.controllers && !x.error && !M) return;
		let r = o === "bottom", i = r ? e.offsetHeight + 40 : void 0, s = O.current ??= ss(i), c = ae(), l = !!(M && x && !x.error);
		ls(s, n, c, i);
		let u = l && !r && !c && !!x?.controllers, d = u ? so(x, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = ec(s.alpha.value), d = ec(s.scrim.value);
			D.current && $(x, D.current, { opacity: String(d) });
			let f = n && Math.abs(i - 1) < 5e-4 && Math.abs(o) < .05 && c >= .998;
			if (l && !r) {
				if (f) M?.setShapes([], "dialog");
				else {
					let t = M?.size.width || e.offsetWidth, n = M?.size.height || e.offsetHeight, r = t * i, s = n * i, l = (t - r) / 2, u = (n - s) / 2 + o;
					M?.setShapes([function(e, t, n) {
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
				$(x, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(x, t, {
					transform: f || u ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				});
			} else $(x, e, {
				transform: f ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(x, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = "");
		}, p = () => {
			d(), n ? (l && M?.setShapes([], "dialog"), $(x, e, null), D.current && $(x, D.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(x, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), D.current && (D.current.style.opacity = "1")) : (O.current = null, C(!1));
		};
		if (r && !c && x?.controllers && !x.error && D.current) {
			let t = ds(s, n), r = b(x, [{
				element: e,
				frame: ({ transform: e, opacity: t }) => ({
					transform: e,
					opacity: t
				})
			}, {
				element: D.current,
				frame: (e) => ({ opacity: e.backdrop })
			}], t, {
				releaseOnFinish: n,
				interrupt: (e) => us(s, e),
				done: () => {
					for (let e of Object.values(s)) E(e, e.target);
					p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), c) {
			p();
			return;
		}
		let m = performance.now(), h = m, g = en(x, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = us(s, t);
			if (!r && (e - m) / 1e3 >= is) {
				for (let e of Object.values(s)) E(e, e.target);
				return f(), p(), !1;
			}
			return f(), !i || r && !n && cs(s) ? (p(), !1) : !0;
		}, r);
		return () => {
			g(), d();
		};
	}, [
		y.open,
		S,
		x,
		M,
		a,
		o
	]), s(() => {
		if (y.open && !A.current) {
			A.current = !0;
			let e = document.activeElement;
			if (k.current = e instanceof HTMLElement ? e : null, d && w.current) {
				let e = w.current;
				(e.querySelector("[autofocus]") ?? nc(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!y.open && A.current) {
			A.current = !1;
			let e = w.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((y.trigger.current?.isConnected ? y.trigger.current : null) ?? (k.current?.isConnected ? k.current : null))?.focus({ preventScroll: !0 }), k.current = null;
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
	}, [y]), !S) return null;
	let I = (e) => {
		let t = w.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = nc(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ P("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": o,
		"data-contained": u ? "" : void 0,
		style: { pointerEvents: y.open ? void 0 : "none" },
		children: [/* @__PURE__ */ N("div", {
			ref: D,
			"data-lg-dialog-backdrop": "",
			"data-dim": l ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				y.open && y.dismissible && e.target === e.currentTarget && y.setOpen(!1);
			}
		}), /* @__PURE__ */ N("div", {
			...v,
			ref: F,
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
			onKeyDown: Q(I, g),
			children: /* @__PURE__ */ N(te, {
				value: M,
				children: /* @__PURE__ */ N("div", {
					ref: T,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: h
				})
			})
		})]
	});
}
function el({ id: e, children: t, ...n }) {
	let r = sc("GlassDialogTitle"), i = r.registerTitle;
	return H(() => i(), [i]), /* @__PURE__ */ N("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function tl({ id: e, ...t }) {
	let n = sc("GlassDialogDescription"), r = n.registerDescription;
	return H(() => r(), [r]), /* @__PURE__ */ N("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function nl({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ N("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function rl({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = sc("GlassDialogAction");
	return /* @__PURE__ */ N(ir, {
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
function il({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ N(rl, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var al = (e) => !!e && e !== "none";
function ol(e) {
	return al(e.transform) || al(e.translate) || al(e.rotate) || al(e.scale) || al(e.perspective) || al(e.filter) || al(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function sl(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (ol(getComputedStyle(t))) return t;
	return null;
}
function cl(e) {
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
function ll(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/submenu-motion.ts
var ul = .4, dl = .03125, eu = (e) => Math.min(1, Math.max(0, e)), tu = (e) => {
	let t = eu(e);
	return t * t * (3 - 2 * t);
};
function nu(e, { panel: t, side: n }, r, i) {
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
			alpha: eu(e * 2.5),
			rows: eu(e * 4)
		};
	}
	let s = ul + .6 * e, c = {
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
		alpha: eu(e * 2.2),
		rows: tu((e - .55) / .4)
	};
}
function ru(e, t, n) {
	e && (e.style.scale = String(1 - dl * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function iu({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, h = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, g = ao(), v = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([da(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = g.push(a, o, e), g.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(eu(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, y = (e) => i.current && nu(e, i.current, r, d), b = () => {
		h(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, x = performance.now(), S;
	if (n) {
		let t = x, n = eu(e.value), r = y(n);
		S = (a) => {
			let o = eu((a - t) / 84), s = _([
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
			return c && (c.style.scale = String(1 - n * dl * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (E(e, 0), b(), !1);
		}, S(t);
	} else {
		let t = () => {
			ru(c, l, e.value);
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
		C(), h();
	};
}
// src/react/menu.tsx
var au = {
	dampingRatio: .75,
	response: .35
}, ou = {
	dampingRatio: .8,
	response: .49
}, su = 220, cu = n(null), lu = n(null), uu = (e) => {
	let t = o(cu);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function du({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = de(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = c(), v = a((e, t, n) => {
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
	return /* @__PURE__ */ N(cu, {
		value: y,
		children: r
	});
}
var ed = du;
function td({ ref: e, onClick: n, onKeyDown: r, render: a, ...o }) {
	let s = uu("GlassMenuTrigger"), c = X(s.trigger, e, sd(a)), l = {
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
		return t(cd(a), {
			...or(od(a), {
				...n,
				...l
			}),
			ref: c
		}, e ?? od(a).children);
	}
	let u = /* @__PURE__ */ N("span", {
		"data-lg-menu-face": "",
		children: o.children
	});
	return /* @__PURE__ */ P(rr, {
		...o,
		...l,
		ref: c,
		specular: !1,
		"data-lg-face-proxied": s.faceHost ? "" : void 0,
		children: [u, s.faceHost && F(u, s.faceHost)]
	});
}
var nd = 725, rd = 400, id = 150;
function ad({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = uu("GlassContextMenuTrigger"), _ = X(g.trigger, a, sd(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = L(), x = (e, t, n) => g.setOpen(!0, n, {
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
				}, nd)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= id ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= rd && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(cd(e), {
		...or(od(e), {
			...h,
			...C
		}),
		ref: _
	}, o ?? od(e).children) : /* @__PURE__ */ N("div", {
		...h,
		...C,
		ref: _,
		children: o
	});
}
var od = (e) => e.props, sd = (e) => e && i(e) ? od(e).ref : void 0, cd = (e) => e, ld = "[data-lg-menu-item]:not([aria-disabled=true])", ud = 150, dd = 600, ef = 8;
function tf(e, t, n) {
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
function nf(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var rf = 6;
function af(e, t, n, r, i, a, o, s = cl(null)) {
	let { width: c, height: l } = s, u = ef, d = n === "top" || n === "bottom", f = d ? e.y : e.x, p = d ? e.height : e.width, m = d ? l : c, h = d ? t.height : t.width, g = o === "over" ? f + i : f + p + i, _ = o === "over" ? f + p - i : f - i, v = m - u - g, y = _ - u, b = n === "bottom" || n === "right", x = b;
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
function of(e) {
	return /* @__PURE__ */ N(cf, { ...e });
}
var sf = n(null);
function cf(e) {
	let t = uu("GlassMenuPopup"), n = o(z), r = o(sf), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? F(/* @__PURE__ */ N(B, {
		value: null,
		children: /* @__PURE__ */ N(sf, {
			value: s,
			children: /* @__PURE__ */ N(lf, { ...a })
		})
	}), s) : null;
}
function lf({ side: e = "bottom", align: t = "start", offset: n = 0, alignOffset: r = 0, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: h = 532, width: g, style: v, children: y, onKeyDown: b, onPointerMove: S, onPointerLeave: C, ref: w, role: O = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let F = uu("GlassMenuPopup"), I = oe(), L = f(null), [R, z] = p(F.open), [B, ne] = p(null), V = f(F.open);
	H(() => {
		V.current = F.open;
	}, [F.open]);
	let re = f(null), U = f(null), ie = f(void 0), W = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(ie.current), []);
	let [G, se] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), K = G.open, q = a((e, t = !1) => se((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), le = d(() => ({
		openSub: F.open ? K : null,
		swapped: G.swapped,
		closing: !F.open,
		setOpenSub: q
	}), [
		K,
		G.swapped,
		q,
		F.open
	]), J = (e) => [...e.querySelectorAll(ld)].filter((t) => t.closest("[data-lg-menu-popup]") === e), ue = f(x());
	F.open && !R && z(!0);
	let Y = f(null), Z = f(null), de = f(null), [et, tt] = p({
		up: !1,
		down: !1
	}), nt = a(() => {
		let e = Y.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		tt((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), rt = F.setFaceHost, it = a((e) => {
		de.current = e, rt(e);
	}, [rt]), at = f(null), ot = f(null), st = f(null), ct = f(!1), { ref: lt, surface: ut } = ce({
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
	}), dt = X(L, lt, w), $ = f(void 0), tn = a(() => {
		let i = L.current, a = Y.current;
		if (!i || !a) return;
		let o = F.trigger.current, s = F.sub ? null : F.point;
		$.current === void 0 && ($.current = sl(i));
		let c = cl($.current), l = null;
		if (s ? l = ll(c, {
			left: s.x,
			top: s.y,
			width: 0,
			height: 0
		}) : o && (l = ll(c, o.getBoundingClientRect())), !l) return;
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
				let t = ll(c, e.getBoundingClientRect()), n = nf(o, e);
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
			height: Math.min(h, a.scrollHeight)
		}, f = getComputedStyle(i).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, p = af(l, d, u ? "bottom" : e, s || u ? "start" : f, s || u ? 0 : n, u ? 0 : F.sub ? r - rf : r, F.sub && !u || A ? "beside" : "over", c);
		F.sub && (i.style.transformOrigin = u ? "50% 0%" : p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), g = p.top;
		if (u) g = Math.min(Math.max(ef, l.y), c.height - ef - p.maxHeight);
		else if (k && !F.sub && !s && !A) {
			let e = a.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? a.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ct.current && a.scrollHeight > p.maxHeight && (ct.current = !0, a.scrollTop = Math.max(0, Math.min(a.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - a.scrollTop, n = l.y + l.height / 2 - t;
				g = Math.min(Math.max(ef, n), c.height - ef - p.maxHeight);
			}
		}
		let _ = Math.round(g);
		i.style.left = `${m}px`, i.style.top = `${_}px`, i.style.maxHeight = `${Math.floor(p.maxHeight)}px`, i.dataset.side = p.side;
		let v = {
			x: 0,
			y: 0,
			width: d.width,
			height: Math.floor(p.maxHeight)
		}, y = {
			...l,
			x: l.x - m,
			y: l.y - _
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
		at.current = {
			panel: v,
			button: y,
			side: p.side
		}, !F.sub && !s && !A && o && to(de.current, at.current.button, o), nt();
	}, [
		F.sub,
		F.stacked,
		F.trigger,
		F.point,
		e,
		t,
		n,
		r,
		h,
		k,
		A,
		nt
	]), nn = o(ee);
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
			e || t?.target === Y.current || t && D(t) || (e = requestAnimationFrame(() => {
				e = 0, tn();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (Y.current && n.observe(Y.current), F.trigger.current && n.observe(F.trigger.current)), () => {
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
		let e = L.current, t = Z.current, n = Y.current, r = F.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = F.open, a = F.point;
		i && a !== st.current && (ot.current = null, ne(null), q(null)), st.current = a;
		let o = !!a && !I?.controllers && typeof matchMedia == "function" && !!matchMedia("(hover:hover) and (pointer:fine)")?.matches;
		if (o && i && (e.style.opacity = ""), o && !i && !ae() && !I?.error) {
			let t = null;
			return en(I, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / su);
				return e.style.opacity = String(r * r), r > 0 || (ot.current = null, z(!1), !1);
			});
		}
		return lo({
			immediate: o,
			state: ot.current ??= ta(),
			opening: i,
			geometry: at,
			trigger: r,
			mask: t,
			inner: n,
			proxy: de,
			scene: I,
			surface: ut,
			radius: u,
			replace: !a && !A,
			popupTint: rn,
			onClosed() {
				ot.current = null, z(!1);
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
		O,
		q,
		A
	]), H(() => {
		if (F.sub) return;
		let e = F.trigger.current;
		return () => {
			e && eo(e);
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
		} : F.open ? au : ou, r = ue.current, i = F.stacked && F.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (I?.controllers && !I.error && ut && Z.current) {
			let e = !!F.dismissing && !F.open;
			if (!ae() && (e || !F.instant)) return e || m(r, t, n), iu({
				state: r,
				opening: F.open,
				dismissing: e,
				stacked: !!F.stacked,
				geometry: at,
				scene: I,
				surface: ut,
				mask: Z.current,
				parent: i,
				labels: a,
				row: F.stacked ? F.trigger.current : null,
				radius: u,
				onClosed: () => z(!1)
			});
		}
		let s = performance.now();
		if (F.dismissing && i && a && !ae() && !I?.error) {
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
			let u = en(I, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (E(r, 0), z(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = at.current;
			if (F.stacked && n && Z.current) {
				ru(i, a, t);
				let { box: r, alpha: o } = nu(t, n, !0, u);
				ut?.setShapes([da(r, u, 0, o)], "stack"), Z.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = ul + (1 - ul) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), Z.current && (Z.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (ae() || F.instant || I?.error) {
			E(r, t), c(), o(), F.open && (ut?.setShapes([], "stack"), Z.current && (Z.current.style.clipPath = "")), F.open || z(!1);
			return;
		}
		m(r, t, n);
		let l = (e) => {
			let t = T(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), F.open && F.stacked && ut?.setShapes([], "stack"), F.open || z(!1), !1);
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
	let an = F.open && G.stacked, on = a((e) => {
		if (!e) return;
		L.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = Y.current;
		if (t) {
			let n = e.offsetTop - rf, r = e.offsetTop + e.offsetHeight + rf;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		ne(e);
	}, []);
	if (s(() => {
		if (!F.open) return;
		let e = L.current;
		if (!e) return;
		let t = () => J(e), n = F.focusOnOpen.current;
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
		F.open || (ct.current = !1, clearTimeout(ie.current), ie.current = void 0, re.current = null, U.current = null, W.current = {
			text: "",
			at: 0
		}, ne(null), q(null));
	}, [F.open, q]), !R) return null;
	let sn = (e) => {
		let t = L.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = J(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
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
					let t = performance.now(), i = W.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > dd || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), on(c));
					return;
				}
			}
			e.preventDefault(), on(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ N("div", {
		...j,
		ref: dt,
		id: F.popupId,
		role: O,
		"aria-labelledby": j["aria-label"] ? void 0 : j["aria-labelledby"] ?? F.triggerId,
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
			width: g,
			borderRadius: u,
			"--lg-menu-radius": `${u}px`,
			...v
		},
		onKeyDown: Q(sn, b),
		onPointerMove: Q((e) => {
			if (!F.open || an || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = U.current;
			U.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== L.current) {
				clearTimeout(ie.current), ie.current = void 0, re.current = null;
				return;
			}
			let i = r?.closest(ld) ?? null;
			if (!i && !K && ne(null), !i || i === B) {
				i === B && (clearTimeout(ie.current), ie.current = void 0, re.current = null);
				return;
			}
			if (re.current === i) return;
			let a = () => {
				if (ie.current = void 0, re.current = null, !V.current) return;
				L.current?.setAttribute("data-lg-pointer", ""), ne(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== K && q(e);
			};
			clearTimeout(ie.current), ie.current = void 0, re.current = null;
			let o = L.current?.getRootNode(), s = K !== null && i.dataset.lgSubmenu !== K && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${K}-popup`) : null;
			s && n && tf(n, t, s.getBoundingClientRect()) ? (re.current = i, ie.current = window.setTimeout(a, ud)) : a();
		}, S),
		onPointerLeave: Q(() => {
			clearTimeout(ie.current), ie.current = void 0, re.current = null, K === null && F.open && L.current?.matches(":focus-within") !== !1 && (ne(null), L.current?.focus({ preventScroll: !0 }));
		}, C),
		children: /* @__PURE__ */ N(te, {
			value: ut,
			children: /* @__PURE__ */ P(lu, {
				value: le,
				children: [!F.sub && !F.point && !A && !(!I || I.error) && /* @__PURE__ */ N("div", {
					ref: it,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ P("div", {
					ref: Z,
					inert: an,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						et.up && /* @__PURE__ */ N("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => Y.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ N("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ N("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ P("div", {
							ref: Y,
							"data-lg-menu-content": "",
							"data-scroll-top": et.up ? "" : void 0,
							"data-scroll-bottom": et.down ? "" : void 0,
							onScroll: nt,
							children: [
								/* @__PURE__ */ N(uf, { target: an || !F.open ? null : B }),
								F.stacked && /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ P("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => F.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), F.setOpen(!1, "trigger"));
									},
									children: [F.back, /* @__PURE__ */ N("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ N("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ N(np, {})] }),
								y
							]
						}),
						et.down && /* @__PURE__ */ N("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => Y.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ N("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ N("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function uf({ target: e }) {
	return H(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function df({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = uu("GlassMenuItem"), S = ar(r, "row"), C = f(null), w = X(C, y, sd(h)), T = () => {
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
	}, D = /* @__PURE__ */ P(M, { children: [
		a !== void 0 && /* @__PURE__ */ N("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: a
		}),
		/* @__PURE__ */ P("span", {
			"data-lg-menu-label": "",
			children: [g, o != null && /* @__PURE__ */ N("span", {
				"data-lg-menu-subtitle": "",
				children: o
			})]
		}),
		c !== void 0 && /* @__PURE__ */ N("span", {
			"data-lg-menu-detail": "",
			children: c
		}),
		l !== "menuitem" && /* @__PURE__ */ N("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: u && /* @__PURE__ */ N("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (h && i(h)) {
		let e = or(od(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(cd(h), {
			...e,
			ref: w
		}, D);
	}
	return /* @__PURE__ */ N("div", {
		...b,
		...E,
		ref: w,
		children: D
	});
}
function ep(e) {
	return /* @__PURE__ */ N("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function tp(e) {
	return /* @__PURE__ */ N("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function np(e) {
	return /* @__PURE__ */ N("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function rp({ onOpenChange: t, presentation: n = "stack", children: r, ...l }) {
	let u = uu("GlassMenuSubmenu"), p = o(lu), m = c(), h = f(t);
	H(() => {
		h.current = t;
	}, [t]);
	let g = f(null), _ = f(null), v = p?.openSub === m, y = n === "stack", b = e.toArray(r).find((e) => i(e) && e.type === ip)?.props, x = f(!1);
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
		back: /* @__PURE__ */ P(M, { children: [b?.icon && /* @__PURE__ */ N("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: b.icon
		}), /* @__PURE__ */ N("span", {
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
	return /* @__PURE__ */ N("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ N(cu, {
			value: w,
			children: r
		})
	});
}
function ip({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = uu("GlassMenuSubmenuTrigger"), m = ar(i, "row"), h = X(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ P("div", {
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
			e !== void 0 && /* @__PURE__ */ N("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ P("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ N("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ N("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ N("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ N("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function ap({ side: e = "right", offset: t = -8, ...n }) {
	return /* @__PURE__ */ N(of, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var op = .16, sp = (e) => Math.min(1, Math.max(0, e)), cp = (e, t) => Math.max(.01, t + (1 - t) * e), lp = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function up(e, { panel: t, button: n }, r, i) {
	let a = cp(e, op), o = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, s = Math.min(r, t.width / 2, t.height / 2), c = i ? es(t, r, n) : null;
	return ts(t, [
		s,
		s,
		s,
		s
	], c).map((t) => ({
		...t,
		rect: lp(t.rect, o, a),
		radii: t.radii.map((e) => e * a),
		merge: t.merge * a,
		alpha: sp(e * 2)
	}));
}
var dp = (e) => {
	let t = sp((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function em({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = oe(), g = e && !p && !!h?.controllers && !h.error, _ = !p && !h?.controllers && typeof matchMedia == "function" && matchMedia("(pointer: fine)")?.matches, v = f(null), y = f(null);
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? up(1, e, u, !0) : [], "callout"), v.current?.(), v.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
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
			if (v.current ??= so(h, c.element), l.current = up(e, n, u, d), c.setShapes(l.current, "callout"), t) {
				let t = y.current ??= ao();
				a = t.push(h, c, e), t.visible || (a = e);
			} else y.current = null;
		}
		if (a === void 0) return;
		let o = cp(a, op), f = up(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(dp(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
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
				opacity: String(sp(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${cp(e, op)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = cp(e, t.width / (n.width || 1)), o = cp(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = sp(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(sp((e - .3) * 2)) }), $(h, t, {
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
var tm = cc, nm = lc, rm = il, im = el;
function am({ container: e, ...t }) {
	let n = o(z), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? F(/* @__PURE__ */ N(B, {
		value: null,
		children: /* @__PURE__ */ N(om, { ...t })
	}), r) : null;
}
function om({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a = 24, material: c, tint: l, appearance: u, adaptive: d, width: h = 300, maxHeight: g = 1e400, autoFocus: _ = !0, keepMounted: v = !1, ref: y, style: b, children: S, onPointerDownCapture: C, onFocusCapture: w, onKeyDown: O, ...k }) {
	let A = sc("GlassPopoverPopup"), j = o(z)?.scene ?? null, { open: M, trigger: F, dismissible: I, setOpen: L } = A, [R, B] = p(M), [ne, V] = p(null), re = f(null), U = f(null), ie = f(null), W = i && !!j && !j.error, G = f(null), oe = f(null), se = f(null), K = f(null), q = X(K, A.setFaceHost), { merged: ce, surface: le } = rs({
		pointAt: r && !i ? ne : null,
		radius: a,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: X(re, y),
		held: se
	}), [J] = p(() => /* @__PURE__ */ new Set()), [ue] = p(() => ({
		x: x(),
		y: x()
	})), Y = f(/* @__PURE__ */ new WeakSet()), Z = f(!1);
	return M && !R && B(!0), H(() => {
		if (!R) return;
		let a = F.current, o = re.current, s = ie.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		V(a), W && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = ue, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), h = (e, t) => e || t ? `${e}px ${t}px` : "", _ = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), j?.controllers && (r || i || p.has(e)) && (j.glide(e, { translate: h(r, i) }, r || i ? er(`${l.target}:${u.target}`, () => dn([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: h(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, v = () => {
			let e = l.value - d, t = u.value - f, n = j?.controllers && l.active ? l.value - l.target : 0, r = j?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, _(o, l.value, u.value, n, r);
				for (let i of J) {
					let a = p.get(i);
					_(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, y = sl(o), b = !0, x, S = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && x && f.left === x.left && f.top === x.top && f.width === x.width && f.height === x.height) return;
			if (x = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = cl(y), h = ll(p, f), _ = p.height - h.y - h.height, S = e === "auto" ? h.y > _ ? "top" : "bottom" : e, C = getComputedStyle(o).direction === "rtl" && (S === "top" || S === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, w = n ?? (i ? 0 : r ? 12 : 6), T = Math.min(g, c.offsetHeight), D = {
				width: o.offsetWidth,
				height: T
			}, O = i ? "over" : "beside", k = af(h, D, S, C, w, 0, O, p);
			if (!i && (k.side === "left" || k.side === "right") && (k.side === "left" ? h.x : p.width - h.x - h.width) - w - 8 < D.width && (k = af(h, D, "bottom", C, w, 0, O, p)), !i && (k.side === "top" || k.side === "bottom")) {
				let e = (k.side === "top" ? h.y : _) - w - 8;
				e < T && (k = af(h, {
					...D,
					height: Math.max(0, e)
				}, k.side, C, w, 0, O, p));
			}
			let A = Math.round(k.left), j = Math.round(k.top), M = h.x + h.width / 2 - A, N = h.y + h.height / 2 - j;
			G.current = {
				panel: {
					x: 0,
					y: 0,
					width: D.width,
					height: k.maxHeight
				},
				button: {
					x: h.x - A,
					y: h.y - j,
					width: h.width,
					height: h.height
				},
				side: k.side
			}, o.style.transformOrigin = i && !W ? "0px 0px" : `${M}px ${N}px`;
			let P = b && o.style.left !== "" && !ae();
			for (let [e, t] of [[l, A], [u, j]]) P ? e.target !== t && m(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !b && e.active ? (e.value += t - e.target, e.target = t) : E(e, t);
			b = !1, v(), o.dataset.side !== k.side && (o.dataset.side = k.side), s.style.maxHeight = k.maxHeight + "px";
		};
		S();
		let C = performance.now(), w = l.active || u.active ? so(j, o) : void 0, O = l.active || u.active ? en(j, (e) => {
			let t = Math.max(0, e - C) / 1e3;
			return C = Math.max(C, e), T(l, t), T(u, t), v(), l.active || u.active ? !0 : (w?.(), !1);
		}, !0) : void 0, k = j?.animate(() => (j.layoutChanged && S(!0), !1), { movesLayout: !1 }), A = () => S(), M = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		M?.observe(a), M?.observe(o), M?.observe(c);
		let N = (e) => {
			D(e) || e.target instanceof Node && o.contains(e.target) || S();
		};
		return window.addEventListener("scroll", N, !0), window.addEventListener("resize", A), () => {
			O?.(), w?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", j?.glide(e, { translate: "" });
			M?.disconnect(), window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", A), W && (eo(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		j,
		R,
		F,
		t,
		e,
		n,
		r,
		i,
		W,
		g,
		h,
		ue,
		J
	]), H(() => {
		let e = re.current, t = U.current, n = ie.current, r = F.current;
		if (!R || !e || !t || !n || !r) return;
		if (!W) {
			oe.current && (le?.setShapes([], "morph"), oe.current = null, $(j, t, null), $(j, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = M && Z.current && !oe.current;
		return $(j, e, null), $(j, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", lo({
			state: oe.current ??= ta(),
			opening: M,
			geometry: G,
			trigger: r,
			mask: t,
			inner: n,
			proxy: K,
			scene: j,
			surface: le,
			radius: a,
			replace: !0,
			immediate: i,
			onClosed() {
				oe.current = null, B(!1);
			}
		});
	}, [
		M,
		R,
		F,
		W,
		j,
		le,
		a
	]), em({
		enabled: R && !W,
		open: M,
		panel: re,
		mask: U,
		inner: ie,
		trigger: F,
		geometry: G,
		surface: le,
		held: se,
		radius: a,
		arrow: r,
		replace: i,
		onClosed: () => B(!1)
	}), H(() => {
		let e = re.current;
		M && !Z.current && _ && e && (nc(e)[0] ?? e).focus({ preventScroll: !0 }), !M && Z.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && F.current?.focus({ preventScroll: !0 }), Z.current = M;
	}, [
		M,
		_,
		F
	]), s(() => {
		if (!M || !I) return;
		let e = (e) => {
			!(e.target instanceof Node) || Y.current.has(e) || F.current?.contains(e.target) || re.current?.contains(e.target) || L(!1);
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
		F
	]), !R && !v ? null : /* @__PURE__ */ N("div", {
		...k,
		ref: ce,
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
			...b
		},
		onKeyDown: (e) => {
			O?.(e), M && I && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), L(!1));
		},
		onPointerDownCapture: (e) => {
			Y.current.add(e.nativeEvent), C?.(e);
		},
		onFocusCapture: (e) => {
			Y.current.add(e.nativeEvent), w?.(e);
		},
		children: /* @__PURE__ */ P(te, {
			value: le,
			children: [W && /* @__PURE__ */ N("div", {
				ref: q,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ N(ee, {
				value: J,
				children: /* @__PURE__ */ N("div", {
					"data-lg-popover-clip": "",
					ref: U,
					children: /* @__PURE__ */ N("div", {
						"data-lg-popover-scroll": "",
						ref: ie,
						children: /* @__PURE__ */ N("div", {
							"data-lg-popover-content": "",
							children: S
						})
					})
				})
			})]
		})
	});
}
// src/react/action-sheet.tsx
var sm = cc, cm = lc, lm = el, um = tl;
function dm({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ N(uc, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function eh({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ N(rl, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/search-ring.ts
function th(e, t) {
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
function nh(e, t, n) {
	let r = th(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function rh({ path: e }) {
	return /* @__PURE__ */ N("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ N("path", { d: e })
	});
}
var ih = "M6 6l12 12M6 18 18 6";
function ah({ open: e, ring: t, end: n }) {
	let r = oe(), i = K(), a = f(null), o = f(x(Number(e))), s = f([]);
	H(() => {
		s.current = [];
	}, [i, t]);
	let c = tt(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? E(u, l) : u.target !== l && m(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = T(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let h = p / 2, g = p + (f - p) * Math.max(0, u.value), _ = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - g, v = !1;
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
			v = e.length > 1, nh(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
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
					h,
					h,
					h,
					h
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
	]), t ? /* @__PURE__ */ P("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ N("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ N("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ N("path", { strokeWidth: "3" })
		]
	}) : null;
}
function oh({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = de(n, r, i), b = f(null), x = X(b, o), S = f(null), [C, w] = de(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ N(rh, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ P(sr, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ N(ah, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ N(ir, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ N(rh, { path: ih }) : D
			}) : !s && D,
			/* @__PURE__ */ N("input", {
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
			s ? /* @__PURE__ */ N(ir, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ N(rh, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ N(ir, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ N(rh, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : ih })
			})
		]
	});
}
function sh(e) {
	return /* @__PURE__ */ N(oh, {
		label: "Search",
		...e
	});
}
function ch(e) {
	return /* @__PURE__ */ N(oh, {
		label: "Message",
		...e
	});
}
function lh({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ P(sr, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ N("output", { children: e }),
			t && /* @__PURE__ */ N(ir, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ N(ir, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ N(rh, { path: ih })
			})
		]
	});
}
// src/react/highlight.tsx
function uh({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = se(), a = K(), o = d(() => i?.createHighlightMachine({ reducedMotion: ae }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
	]), p = tt(a, `highlight${c()}`, (t, r, a) => {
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
var dh = n(null), eg = "[data-lg-segment]", tg = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function ng({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: T, onPointerCancel: E, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let j = oe(), F = "data-lg-tabbar" in A, I = se(), R = L(), [z, ee] = de(e, t, (e) => {
		e !== null && (n?.(e), R?.("selection"));
	}), [B, ne] = p(0), [V, U] = p(0), W = g && (s ?? j?.material) === "regular", { ref: G, surface: K, element: q } = ce({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: B,
		overhang: V,
		body: !0,
		floating: g && !W,
		appearance: _,
		steady: !!k
	}), le = X(G, y), J = f(void 0), ue = f(g), Y = f(null), Z = f(null), et = f([]), nt = f(null), rt = f(null), it = f(null), at = ie(), ot = f(z);
	H(() => {
		ot.current = z;
	}, [z]);
	let st = tt(K, "lens", (e, t) => {
		let n = Y.current, r = Z.current?.layout;
		if (!n || !r || !I) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = I.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: F,
			selectionColor: J.current
		}), o = k?.current?.(a, r.bar, et.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), ct = a(() => {
		if (!q) return null;
		let e = [...q.querySelectorAll(eg)].filter((e) => e.closest("[data-lg-segmented]") === q), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: q.offsetWidth,
					height: q.offsetHeight
				},
				segments: e.map((e) => lt(e, q)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return Z.current = t, t;
	}, [q]), $ = a(() => {
		let e = ct();
		if (!e || !I || !q) return null;
		let t = Math.max(0, e.values.indexOf(ot.current ?? ""));
		J.current = I.resolveColor("var(--_lg-selection, #0091ff)", q) ?? void 0;
		let n = F ? Math.max(4, (Number.parseFloat(getComputedStyle(q).paddingInlineStart) || 8) - 4) : 0, r = F ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = F && et.current.length === 1 != (r.segments.length === 1);
		et.current = r.segments, !Y.current || ue.current !== g ? (ue.current = g, Y.current = I.createLensMachine(r, t, {
			reducedMotion: ae,
			profile: g ? "tabBar" : "segmented"
		})) : (Y.current.layout(r), i ? Y.current.select(t, !1) : ot.current !== null && t !== Y.current.selected && Y.current.select(t, !k?.current));
		let a = I.lensRoom(r, g ? "tabBar" : "segmented");
		return ne(a.lensHeight), U(a.overhang), st(), Y.current;
	}, [
		q,
		ct,
		st,
		I,
		g,
		k,
		F
	]);
	H(() => {
		if (!q) return;
		$();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => $()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(q);
				for (let t of q.querySelectorAll(eg)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), $();
		});
		n.observe(q, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			I && (J.current = I.resolveColor("var(--_lg-selection, #0091ff)", q) ?? void 0, st());
		});
		return r.observe(q, {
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
		q,
		$,
		I,
		st
	]), H(() => {
		let e = Y.current, t = Z.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(z ?? "");
		n >= 0 && n !== e.selected && (e.select(n), st());
	}, [z, st]);
	let en = (e) => {
		let t = Z.current?.values[e];
		t !== void 0 && ee(t);
	}, tn = (e) => {
		let t = Z.current?.layout;
		return t ? t.segments.findIndex((n) => tg({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, nn = (e) => {
		let t = Z.current?.layout;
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
		let t = $(), n = t && F ? w(et.current, e.x) : nn(e);
		return n === null || n < 0 || Z.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), st(), !0) : (nt.current = n, !0);
	}, an = (e) => {
		it.current !== e && (it.current = e, Y.current?.hover(e), st());
	}, on = (e) => {
		nt.current === null ? (Y.current?.move(e), st()) : nt.current = nn(e) ?? -1;
	}, sn = (e) => {
		let t = Y.current, n = nt.current ?? t?.release(e);
		nt.current = null, n !== void 0 && (e && (en(n), at.mark()), st());
	};
	H(() => {
		let e = Y.current;
		i && (nt.current = null, rt.current = null, e?.touching && (e.release(!1), st()));
	}, [i, st]);
	let cn = dt(j, q, {
		down: rn,
		move: on,
		up(e, t) {
			e && t && on(t), sn(e);
		}
	}, !i), ln = a((e) => ee(e), [ee]), un = d(() => ({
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
	H(() => {
		if (!q) return;
		let e = [...q.querySelectorAll(eg)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let dn = (e) => {
		if (e.defaultPrevented || !q) return;
		let t = [...q.querySelectorAll(eg)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === q), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = getComputedStyle(q).direction === "rtl", i;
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
		o !== void 0 && ee(o);
	};
	return /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N("div", {
		...A,
		ref: le,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q(dn, O),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && rt.current === null && q && (cn && e.pointerType === "touch" || (an(null), rn(ut(e, q)) && (rt.current = e.pointerId, re(q, e.pointerId))));
		}, x),
		onPointerMove: Q((e) => {
			if (q) {
				if (e.pointerId === rt.current) on(ut(e, q));
				else if (!g && e.pointerType === "mouse" && rt.current === null && !i) {
					let t = tn(ut(e, q));
					an(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => an(null), C),
		onPointerUp: Q((e) => {
			e.pointerId === rt.current && (q && on(ut(e, q)), rt.current = null, sn(!0));
		}, T),
		onPointerCancel: Q((e) => {
			e.pointerId === rt.current && (rt.current = null, e.isTrusted || at.mark(), sn(!1));
		}, E),
		onLostPointerCapture: Q((e) => {
			e.pointerId === rt.current && (rt.current = null, sn(!1));
		}, D),
		children: /* @__PURE__ */ N(te, {
			value: K,
			children: /* @__PURE__ */ N(dh, {
				value: un,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ N("input", {
		type: "hidden",
		name: v,
		value: z ?? ""
	})] });
}
function rg({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(dh);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let s = a.value === e, c = t || a.disabled;
	return /* @__PURE__ */ N("button", {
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
function ig(e, t) {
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
function ag(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function og(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: ag(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function sg({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = oe(), T = se(), E = L(), [D, O] = de(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = X(A, u), { fixed: F, knob: I, setKnob: R, size: z, setSize: ee } = ig(w, {
		width: 37,
		height: 24
	}), te = f(!1), { ref: B, surface: ne, element: V } = ce({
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
	}), U = F ? I : V, W = f(null), G = f(null), K = d(() => T?.createSwitchMachine(D, { reducedMotion: ae }) ?? null, [T]), q = f(null), le = ie(), J = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), ue = tt(ne, "thumb", (e, t, n) => {
		if (!K || !T || F && !U) return {
			shapes: [],
			moving: !1
		};
		let r = K.advance(t, e);
		!F && U && r.offset !== J.current.offset && (J.current.offset = r.offset, U.style.translate = `${r.offset}px 0`), W.current && J.current.well !== r.well && (J.current.well = r.well, W.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = F && r.moving ? er(K.revision, () => un(K, (t, n) => K.advance(t, e + n * 1e3))) : void 0;
		if (G.current && (a || i !== J.current.face) && (J.current.face = i, w ? w.glide(G.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : G.current.style.opacity = String(i)), G.current && !F && r.clarity !== J.current.clarity && (J.current.clarity = r.clarity, r.clarity === void 0 ? G.current.style.removeProperty("--_lg-band") : G.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== J.current.on && (J.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), F && w && U) {
			let e = te.current ? n.size.width - z.width : 0, t = T.thumbShapes(z, r);
			return {
				shapes: og(w, U, z, t, e, r.offset, a?.plan((e) => ({ transform: ag(z, T.thumbShapes(z, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== z.width || n.size.height !== z.height) && ee(n.size);
		let o = T.thumbShapes(n.size, r);
		return ct(G.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !F }), Y = () => {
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
	}, Z = () => {
		let e = Y();
		e && U && (te.current = e.rtl, K?.layout(e), F && e.thumbSize.width > 0 && ee((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	H(() => {
		if (!k || !U || (Z(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			Z(), ue();
		});
		return e.observe(k), e.observe(U), () => e.disconnect();
	}, [
		k,
		U,
		ue,
		K
	]), H(() => {
		if (!U) return;
		if (K) {
			F && (U.style.translate = "");
			return;
		}
		let e = Y(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		U.style.translate = t ? `${t}px 0` : "";
	}, [
		K,
		U,
		k,
		D,
		F
	]), H(() => {
		K && (K.setChecked(D), ue());
	}, [
		D,
		K,
		ue
	]);
	let et = (e, t) => l || !K || K.pressed ? !1 : (Z(), K.press(e, performance.now(), t), ue(), !0), nt = (e) => {
		K?.drag(e), ue();
	}, rt = (t, n = !0) => {
		if (!K?.pressed) return;
		let r = K.release(t, performance.now(), n);
		r !== null && (le.mark(), O(r), e !== void 0 && K.setChecked(e)), ue();
	};
	H(() => {
		l && K?.pressed && (q.current = null, K.release(!1, performance.now()), ue());
	}, [
		l,
		K,
		ue
	]);
	let it = dt(w, k, {
		down: (e) => et(e.x, !0),
		move: (e) => nt(e.x),
		up: (e) => rt(e)
	}, !l);
	return /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ P("button", {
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
			le.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && q.current === null && k && (it && e.pointerType === "touch" || et(ut(e, k).x, e.pointerType === "touch") && (q.current = e.pointerId, re(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === q.current && k && nt(ut(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === q.current) {
				if (q.current = null, k) {
					let { x: t, y: n } = ut(e, k);
					nt(t), rt(!0, t >= 0 && t <= k.offsetWidth && n >= 0 && n <= k.offsetHeight);
				} else rt(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === q.current && (q.current = null, e.isTrusted || le.mark(), rt(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === q.current && (q.current = null, rt(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !K || (Z(), K.press(0, performance.now()), ue());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && K?.pressed && q.current === null && (K.release(!1, performance.now()), ue());
		}, x),
		onBlur: Q(() => {
			K?.pressed && q.current === null && (K.release(!1, performance.now()), ue());
		}, S),
		children: [
			/* @__PURE__ */ N("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ N("span", {
				ref: W,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			F && /* @__PURE__ */ N("span", {
				ref: B,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ N("span", {
				ref: F ? R : B,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": F ? "" : void 0,
				children: /* @__PURE__ */ N("span", {
					ref: G,
					"data-lg-thumb-face": "",
					"data-lg-ignore": ""
				})
			})
		]
	}), s !== void 0 && D && /* @__PURE__ */ N("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function cg({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: E, onPointerCancel: D, onLostPointerCapture: k, ...M }) {
	let F = oe(), I = se(), R = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), z = L(), [ee, te] = de(e, j(t ?? i, R), (e) => {
		n?.(e), e === i || e === a ? z?.("boundary") : o > 0 && z?.("detent");
	}), B = j(ee, R), ne = A(B, R), [V, U] = p(null), ie = X(U, y), W = f(null), G = f(null), { fixed: K, knob: q, setKnob: le, size: J, setSize: ue } = ig(F, {
		width: 37,
		height: 24
	}), Y = f(1), Z = f(null), et = f(null), { ref: nt, surface: rt, element: it } = ce({
		radius: "capsule",
		material: h,
		tint: null,
		appearance: _,
		specular: v,
		body: !1,
		lensHeight: Math.ceil(J.height * 1.7),
		overhang: Math.ceil(J.width * .62 + (K ? 14 : 0)),
		labelsInGlass: void 0,
		bleed: void 0,
		floating: void 0
	}), at = K ? q : it, ot = d(() => I?.createSliderMachine({ reducedMotion: ae }), [I]), st = f(null), Q = f(null), $ = f(0), en = f(B);
	H(() => {
		en.current = B;
	}, [en, B]);
	let tn = f({
		face: NaN,
		position: null,
		pull: 0
	}), nn = f(0), rn = tt(rt, "thumb", (e, t, n) => {
		if (!ot || !I || K && !at) return {
			shapes: [],
			moving: !1
		};
		let r = nn.current || (K ? Math.max(0, n.size.width - J.width) : 0), i = A(en.current, R) * r, a = ot.advance(t, e, i, $.current, J, r), o = r > 0 && (ot.pressed || a.moving) ? Math.max(0, Math.min(1, a.position / r)) : null;
		if (K && F && at) {
			let t = o ?? ne, n = Y.current, s = J.width / 2, c = r + J.width, l = Math.abs(a.pull) * I.slider.stretch, u = (e) => {
				let t = Math.abs(e), r = 1 - t / I.slider.pullLimit * I.slider.trackSqueeze;
				return e ? `translate3d(${n * e * I.slider.drift}px,0,0) scale(${1 + t * I.slider.stretch / c},${r})` : "";
			}, d = (e, t) => n * (e * r + t * (I.slider.drift + I.slider.stretch / 2)), f = a.moving && !ot.pressed && r > 0 ? er(`${ot.revision}:${i}:${$.current}:${r}`, () => un(ot, (t, n) => ot.advance(t, e + n * 1e3, i, $.current, J, r))) : void 0;
			if (Z.current && (f || a.pull !== tn.current.pull) && F.glide(Z.current, { transform: u(a.pull) }, f?.plan((e) => ({ transform: u(e.pull) }))), et.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + l, s, t);
				et.current.style.transform = `scaleX(${e / (c + l)})`;
			}
			let p = 1 - a.progress;
			G.current && (f || p !== tn.current.face) && F.glide(G.current, { opacity: String(p) }, f?.plan((e) => ({ opacity: String(1 - e.progress) }))), tn.current = {
				position: o,
				face: p,
				pull: a.pull
			};
			let m = n === 1 ? 0 : r, h = d(t, a.pull), g = I.thumbShapes(J, a, !1, "slider");
			return {
				shapes: og(F, at, J, g, m, h, f?.plan((e) => ({ transform: ag(J, I.thumbShapes(J, e, !1, "slider"), d(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: a.moving
			};
		}
		if (V && tn.current.position !== o && (tn.current.position = o, o === null ? V.style.removeProperty("--_lg-position") : V.style.setProperty("--_lg-position", String(o))), V && tn.current.pull !== a.pull) {
			tn.current.pull = a.pull, V.style.setProperty("--_lg-pull", `${a.pull}px`);
			let e = Math.abs(a.pull) / I.slider.pullLimit;
			V.style.setProperty("--_lg-thickness", String(1 - e * I.slider.trackSqueeze));
		}
		let s = 1 - a.progress;
		G.current && s !== tn.current.face && (tn.current.face = s, G.current.style.opacity = String(s)), (n.size.height !== J.height || n.size.width !== J.width) && ue(n.size);
		let c = I.thumbShapes(n.size, a, !1, "slider");
		return ct(G.current, n.size, c, a.clarity), {
			shapes: c,
			moving: a.moving
		};
	}, "still", { movesLayout: !K });
	H(() => {
		let e = W.current;
		if (!e || (K && (Y.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), nn.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== nn.current && (nn.current = e.offsetWidth, rn());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		rn,
		K,
		M.dir
	]);
	let an = (e) => {
		en.current = e, te(e);
	}, on = (e, t = !1) => {
		if (l || !V || !W.current || !at || Q.current) return !1;
		let n = lt(W.current, V);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(V).direction === "rtl";
		Y.current = r ? -1 : 1;
		let i = lt(G.current ?? at, V), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + J.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + J.width / 2) / c)), d = a ? tn.current.position ?? ne : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
		return Q.current = {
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
		}), ot?.press(performance.now(), r, !1, s, !a, t), a || an(O(u, 1, R)), rn(), !0;
	}, sn = (e) => {
		let t = Q.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		$.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), an(O(i, 1, R)), rn();
	}, cn = (e) => {
		if (!Q.current) return;
		let t = Q.current, n = performance.now();
		if (e && ot && t.speed !== null && n - t.time < 50) {
			let e = ot.project(t.velocity, nn.current, Math.abs(t.width));
			e !== null && an(O(e, 1, R));
		}
		st.current = null, Q.current = null, $.current = 0, ot?.release(n), e && r?.(en.current), rn();
	};
	H(() => {
		l && cn(!1);
	}, [l]);
	let ln = dt(F, V, {
		down: (e) => on(e.x),
		move: (e) => sn(e.x),
		up: cn
	}, !l), dn = (e) => {
		if (l || e.defaultPrevented) return;
		let t = V ? getComputedStyle(V).direction === "rtl" : !1, n = o > 0 ? o : (a - i) / 100, s = Math.max(n, (a - i) / 10), c;
		switch (e.key) {
			case "ArrowRight":
				c = B + (t ? -n : n);
				break;
			case "ArrowLeft":
				c = B + (t ? n : -n);
				break;
			case "ArrowUp":
				c = B + n;
				break;
			case "ArrowDown":
				c = B - n;
				break;
			case "PageUp":
				c = B + s;
				break;
			case "PageDown":
				c = B - s;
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
		let u = j(c, R);
		an(u), r?.(u);
	};
	return /* @__PURE__ */ P("div", {
		...M,
		ref: ie,
		style: {
			...b,
			"--lg-slider-fraction": K ? void 0 : ne,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && st.current === null && V && (ln && e.pointerType === "touch" || on(ut(e, V).x, e.pointerType !== "touch") && (st.current = e.pointerId, re(V, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === st.current && V && sn(ut(e, V).x);
		},
		onPointerUp: (e) => {
			E?.(e), e.pointerId === st.current && (V && s <= 0 && sn(ut(e, V).x), cn(!0));
		},
		onPointerCancel: (e) => {
			D?.(e), e.pointerId === st.current && cn(!1);
		},
		onLostPointerCapture: (e) => {
			k?.(e), e.pointerId === st.current && cn(!1);
		},
		children: [
			/* @__PURE__ */ N("div", {
				ref: Z,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ N("div", {
					ref: et,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ N("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ N("span", {}, t))
			}),
			/* @__PURE__ */ P("div", {
				ref: W,
				"data-lg-slider-rail": "",
				children: [K && /* @__PURE__ */ N("div", {
					ref: nt,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ N("div", {
					ref: K ? le : nt,
					"data-lg-ignore": K ? "" : void 0,
					role: "slider",
					tabIndex: l ? -1 : 0,
					"aria-valuemin": i,
					"aria-valuemax": a,
					"aria-valuenow": B,
					"aria-valuetext": m?.(B),
					"aria-orientation": "horizontal",
					"aria-disabled": l || void 0,
					"aria-label": x,
					"aria-labelledby": S,
					"aria-describedby": C,
					"data-lg-slider-thumb": "",
					onKeyDown: dn,
					children: /* @__PURE__ */ N("span", {
						ref: G,
						"data-lg-thumb-face": "",
						"data-lg-ignore": ""
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ N("input", {
				type: "hidden",
				name: u,
				value: B,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var lg = "[data-lg-toolbar-item]", ug = {
	shapes: [],
	moving: !1
}, dg = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function e_(e, t, n) {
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
function t_(e, t) {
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
function n_({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: m, onBlur: h, ...g }) {
	let { ref: _, surface: v, element: y } = ce({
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
	}), b = X(_, s), x = o === "vertical", S = f(null), C = tt(v, "clusters", (e, t, n) => {
		let i = S.current;
		return i ? {
			shapes: e_(n.element, i, x).map((e) => ({
				role: "body",
				rect: e,
				radii: t_(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : ug;
	}, "layout");
	H(() => {
		if (!y) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => C()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(dg)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(lg);
		return t && y.contains(t) && !t.matches(":disabled") ? t : null;
	}, k = (e) => {
		if (e.defaultPrevented || !y) return;
		let t = [...y.querySelectorAll(lg)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(y).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ N("div", {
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
		children: /* @__PURE__ */ P(te, {
			value: v,
			children: [/* @__PURE__ */ N(uh, { target: w ?? E }), c]
		})
	});
}
function r_({ type: e = "button", ...t }) {
	return /* @__PURE__ */ N(ir, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function i_(e) {
	return /* @__PURE__ */ N("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function a_({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ N("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var o_ = {
	progress: .002,
	speed: .03
}, s_ = 250, c_ = 2, l_ = 1e3 / 60, u_ = (e, t, n) => e + (t - e) * n;
function d_(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = u_(0, i.x, a), l = u_(0, t.width - i.width, a), u = i.x + i.width / 2, d = u_(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: u_(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function e1(e, t, n) {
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
function t1(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function n1(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => u_(a, o, e);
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
function r1(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? u_(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var i1 = (e) => !!e && !e.error && !ae();
function a1(e, t, n, r) {
	let i = oe(), a = se(), [o, s] = p(t), c = f(null), l = f(x(Number(t))), u = f([]), d = f([]), g = o !== t && !!a && i1(i);
	return H(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!g || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], E(f, p), s(t);
			return;
		}
		s(null);
		let { compact: _, left: v, scale: x, canvas: S } = e1(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], D = Math.max(0, w.findIndex((e) => e.dataset.value === n)), O = u.current = w.map((e, t) => {
			let n = lt(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = v - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = t1(i + n.x + n.width / 2, i + _.x + _.width / 2, S, x, C);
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
		let A = n1(O), j = (e) => {
			for (let { element: t, frame: n } of A) i.glide(t, n(e));
		};
		m(f, p, t ? {
			dampingRatio: .9,
			response: .38,
			clamp: !0
		} : {
			dampingRatio: .8,
			response: .42
		});
		let M = k.at(-1), N = Array.from({ length: c_ }, (e, t) => r1(k, M.at - (c_ - t) * l_)), P = i.controllers ? b(i, A, [...N, ...h(f)]) : null;
		P || j(k[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				M.frame === 0 && (M.at = e), P.startAt(e - c_ * l_ + y.latencyMs);
			}
			if (T(f, c), Math.abs(f.value - p) < o_.progress && Math.abs(f.velocity) < o_.speed && E(f, p), (P || k.at(-1).progress !== f.value) && k.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; k[1] && o - k[1].at > c_ * l_;) k.shift();
			let l = f.active || !P && k.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: d_(e, n, r, D, _, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; k[1] && (k[1].frame <= n || t - k[1].at > s_);) k.shift(), r = !0;
			r && j(k[0].progress), L = requestAnimationFrame(e);
		});
		return () => cancelAnimationFrame(L);
	}, [
		g,
		t,
		i,
		e,
		r
	]), {
		folding: g,
		fold: c
	};
}
// src/react/tabbar.tsx
var o1 = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function s1({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ N(c1, {
		...t,
		search: e
	}) : /* @__PURE__ */ N(l1, { ...t });
}
function c1({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = de(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = de(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = de(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ P("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-lg-many": e.count(r.children) > 3 || void 0,
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ N(l1, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ N(sr, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ N(sh, {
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
function l1({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = X(_, g.ref), [y, b] = de(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = de(n, r, a);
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = a1(_, E, T?.props.value, o1), k = E && !D, [A, j] = p(E);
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
	}, [E, A]), /* @__PURE__ */ N(ng, {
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
			...k ? { width: o1 } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function u1({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ P(rg, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ N("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ N("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var d1 = n(null), e0 = (e) => {
	let t = o(d1);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function t0({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = de(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : n0(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ N(du, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ P(d1, {
			value: v,
			children: [m, u !== void 0 && /* @__PURE__ */ N("input", {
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
function n0(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === a0 && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : n0(t.children, n);
	}), r;
}
function r0({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = uu("GlassSelectTrigger"), f = e0("GlassSelectTrigger"), p = X(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ P("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ N("span", {
			"data-lg-select-value": "",
			children: l ?? /* @__PURE__ */ P(M, { children: [y !== void 0 && /* @__PURE__ */ N("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: y
			}), /* @__PURE__ */ N("span", {
				"data-lg-select-text": "",
				children: b
			})] })
		}), /* @__PURE__ */ N("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ N("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ P(rr, {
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
		children: [x, d.faceHost && F(x, d.faceHost)]
	});
}
function i0({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ N(cf, {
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
function a0({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = uu("GlassSelectOption"), d = ar(t, "row"), p = e0("GlassSelectOption"), m = f(null), h = X(m, c), g = p.value === e;
	return /* @__PURE__ */ P("div", {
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
			r !== void 0 && /* @__PURE__ */ N("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ P("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ N("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ N("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ N("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: g && /* @__PURE__ */ N("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var o0 = n(void 0);
function s0(e) {
	let t = c();
	return /* @__PURE__ */ N(o0, {
		value: t,
		children: /* @__PURE__ */ N("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function c0(e) {
	let t = o(o0);
	return /* @__PURE__ */ N("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var l0 = np, u0 = (e) => e * e * (3 - 2 * e), d0 = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), ev = (e) => Math.max(0, Math.min(1, e)), tv = (e) => (e % 360 + 360) % 360;
function nv(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * u0(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var rv = /^#?([\da-f]{6})$/i;
function iv(e) {
	let t = rv.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + d0(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function av({ h: e, s: t, v: n }) {
	return `#${nv(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function ov() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function sv(e, t = ov) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = ev(r - c + .5);
			if (!l) continue;
			let [u, d, f] = nv(tv(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function cv(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await sv(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var lv = 16, uv = /* @__PURE__ */ new Map();
function dv(e) {
	let t = uv.get(e);
	if (t) return t;
	if (uv.size >= lv) {
		let e = uv.entries().next().value;
		e && (uv.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = cv(e)).catch(() => uv.delete(e)), uv.set(e, t), t;
}
var ey = 14, ty = 60, ny = 12, ry = 1.1, iy = {
	dampingRatio: .62,
	response: .3
}, ay = {
	dampingRatio: 1,
	response: .22
};
function oy({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: h, ref: g, ..._ }) {
	let v = se(), y = oe(), [b, C] = p(() => iv(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), w = av(b), [D, O] = p(e);
	if (e !== D) {
		O(e);
		let t = e === void 0 ? void 0 : iv(e);
		t && av(t) !== w && C({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let k = f(b);
	H(() => {
		k.current = b;
	}, [b]);
	let [A, j] = p(null), [M, F] = p(), { ref: I, surface: L, element: R } = ce({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: ty * ry,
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
		return dv(Math.round(i * t)).then((t) => e && F(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(x()), ee = f(x()), te = f(null), B = A === null ? 0 : A === "touch" ? ry : 1, ne = f(null), V = f(null), U = tt(L, "lens", (e, t) => {
		let n = z.current, r = ee.current;
		ae() ? (E(n, B), E(r, 0)) : (n.target !== B && m(n, B, B ? iy : ay), !B && r.target !== 0 && m(r, 0, iy));
		let a = T(n, t), o = T(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = y?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = y?.controllers && a ? er(`${B}:${f}`, () => dn([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, h = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), g = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (ne.current && $(y, ne.current, h(c), p?.plan((e) => h(e.value))), V.current && $(y, V.current, g(c), p?.plan((e) => g(e.value))), s < .004 || !v) return {
			shapes: [],
			moving: o
		};
		let _ = ey + 46 * s, b = ee.current.value * c, x = Math.cos(l) * b, S = Math.sin(l) * b, C = _ + Math.abs(x), w = _ + Math.abs(S), D = {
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
	H(() => {
		o && (te.current = null, j(null));
	}, [o]), H(() => {
		U();
	}, [
		U,
		B,
		b.h,
		b.s
	]);
	let ie = (e) => {
		let t = av(k.current);
		k.current = e, C(e);
		let r = av(e);
		r !== t && n?.(r);
	}, W = () => r?.(av(k.current)), G = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		m(ee.current, S(a, ny), iy), U(), ie({
			h: tv(Math.atan2(r, n) * 180 / Math.PI),
			s: ev(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, K = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && G({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, q = dt(y, R, {
		down(e) {
			return o || te.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), G(e), !0);
		},
		move: G,
		up(e) {
			j(null), e && W();
		}
	}, !o), le = (e) => {
		te.current === e.pointerId && (te.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && W());
	}, J = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: tv(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: tv(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: ev(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: ev(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), ie(i));
	}, ue = b.h * Math.PI / 180, Y = y?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(ue) * b.s * 50}%`,
		top: `${50 + Math.sin(ue) * b.s * 50}%`
	}, X = d(() => M ? {
		backgroundImage: `url("${M}")`,
		backgroundSize: "100% 100%"
	} : {}, [M]);
	return /* @__PURE__ */ P("div", {
		..._,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			...h,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": w
		},
		children: [
			/* @__PURE__ */ N("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: X
			}),
			/* @__PURE__ */ P("div", {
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
					o || e.isPrimary === !1 || e.button !== 0 || te.current !== null || q && e.pointerType === "touch" || (te.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), re(e.currentTarget, e.pointerId), j(e.pointerType === "touch" ? "touch" : "pointer"), K(e));
				},
				onPointerMove: (e) => {
					!o && te.current === e.pointerId && K(e);
				},
				onPointerUp: le,
				onPointerCancel: le,
				onLostPointerCapture: le,
				onKeyDown: o ? void 0 : J,
				onKeyUp: () => {
					A === "key" && (j(null), W());
				},
				onBlur: () => {
					A === "key" && j(null);
				},
				children: [/* @__PURE__ */ N("span", {
					ref: ne,
					"data-lg-color-knob": "",
					style: Y,
					"aria-hidden": "true"
				}), /* @__PURE__ */ N("span", {
					ref: V,
					"data-lg-color-point": "",
					style: {
						...Y,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ N("input", {
				type: "hidden",
				name: a,
				value: w,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var sy = [.5, 1];
function cy(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function ly({ detents: e = sy, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o = 30, children: s, style: c, ...l }) {
	let u = sc("GlassSheetPopup"), d = oe(), h = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : sy;
	}(e), g = L(), [_, v] = de(t, n ?? h[0], (e) => {
		r?.(e), g?.("detent");
	}), y = cy(h, _), [b, S] = p(y), [C, w] = p(!1), D = f(x(y)), O = f(null);
	H(() => {
		let e = D.current;
		if (u.open && C) return;
		if (!u.open || ae()) {
			O.current = null, w(!1), E(e, y), S(y);
			return;
		}
		if (e.value === y) return;
		m(e, y, os);
		let t = performance.now();
		return en(d, (n) => {
			let r = T(e, Math.max(0, n - t) / 1e3);
			return t = n, S(Math.min(h[h.length - 1], Math.max(h[0], e.value))), r;
		}, !0);
	}, [
		y,
		C,
		u.open,
		d,
		h[0],
		h[h.length - 1]
	]);
	let k = (e) => {
		let t = O.current;
		return Math.max(h[0], Math.min(h[h.length - 1], t.start + (t.y - e) / t.available));
	}, A = (e) => {
		O.current?.id === e.pointerId && (O.current = null, w(!1));
	}, j = h[h.length - 1] === 1 && h.length > 1 ? Math.max(0, Math.min(1, (b - h[0]) / (1 - h[0]))) : 0;
	return /* @__PURE__ */ P(uc, {
		...l,
		placement: "bottom",
		width: a,
		radius: o,
		"data-lg-sheet": "",
		style: {
			...c,
			"--lg-sheet-inset": 8 * (1 - j) + "px",
			"--lg-sheet-under": o * j + "px",
			height: `calc(${b * 100}% + var(--lg-sheet-under))`
		},
		solid: Math.max(0, 2 * b - 1),
		children: [h.length > 1 && /* @__PURE__ */ N("div", {
			role: "slider",
			"aria-label": i,
			tabIndex: 0,
			"aria-orientation": "vertical",
			"aria-valuemin": h[0] * 100,
			"aria-valuemax": h[h.length - 1] * 100,
			"aria-valuenow": b * 100,
			"aria-valuetext": Math.round(b * 100) + "%",
			"data-lg-grabber": "",
			onKeyDown: (e) => {
				let t = h.indexOf(y), n = {
					ArrowUp: t + 1,
					ArrowDown: t - 1,
					Home: 0,
					End: h.length - 1
				};
				Object.hasOwn(n, e.key) && (e.preventDefault(), v(h[n[e.key]] ?? y));
			},
			onPointerDown: (e) => {
				if (e.button !== 0 || !e.isPrimary || O.current) return;
				let t = e.currentTarget.closest("[data-lg-sheet]");
				t?.offsetHeight && (re(e.currentTarget, e.pointerId), O.current = {
					id: e.pointerId,
					y: e.clientY,
					start: b,
					available: t.parentElement.clientHeight
				}, E(D.current, b), w(!0));
			},
			onPointerMove: (e) => {
				if (O.current?.id !== e.pointerId) return;
				let t = k(e.clientY);
				E(D.current, t), S(t);
			},
			onPointerUp: (e) => {
				O.current?.id === e.pointerId && (v(cy(h, k(e.clientY))), A(e));
			},
			onPointerCancel: A,
			onLostPointerCapture: A
		}), /* @__PURE__ */ N("div", {
			"data-lg-sheet-body": "",
			children: s
		})]
	});
}
// src/react/sidebar.tsx
function uy({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = de(i, a ?? "", o), u = f(null);
	H(() => {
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
	return /* @__PURE__ */ P(sr, {
		as: "nav",
		radius: 24,
		floating: "sidebar",
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ N("div", {
				ref: u,
				"data-lg-sidebar-list": "",
				onPointerDown: (e) => {
					let t = e.currentTarget;
					d.current === null && e.button === 0 && e.isPrimary !== !1 && e.target.closest("button:enabled") && (e.pointerType === "touch" && t.scrollHeight > t.clientHeight || (d.current = e.pointerId, re(t, e.pointerId), h(g(e))));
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
					let t = /* @__PURE__ */ P(M, { children: [e.icon && /* @__PURE__ */ N("span", {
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
function dy({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = L(), [f, p] = de(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = u(f), h = Number.isFinite(a) && a > 0 ? a : 1, g = (e, t) => {
		o || p(u(Number((m + h * e * (t ? 10 : 1)).toPrecision(15))));
	};
	return /* @__PURE__ */ N(sr, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: [-1, 1].map((e) => /* @__PURE__ */ N("button", {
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
function e2(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function t2({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = X(c, o);
	return H(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? e2(e), n = () => {
			let n = Math.max(0, t instanceof HTMLElement ? t.scrollTop : window.scrollY), r = l.current?.offsetHeight || e.offsetHeight || 1, i = Math.min(1, n / r), a = String(i);
			e.style.getPropertyValue("--lg-collapse") !== a && e.style.setProperty("--lg-collapse", a);
		};
		n();
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(n) : null;
		return r?.observe(e), l.current && r?.observe(l.current), t.addEventListener("scroll", n, { passive: !0 }), window.addEventListener("resize", n), () => {
			r?.disconnect(), t.removeEventListener("scroll", n), window.removeEventListener("resize", n);
		};
	}, [r, a]), /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ P("div", {
		...s,
		ref: u,
		"data-lg-navigation": "",
		"data-lg-edge": i,
		children: [
			/* @__PURE__ */ N("div", {
				"data-lg-nav-leading": "",
				children: t
			}),
			r ? /* @__PURE__ */ N("span", {
				"data-lg-inline-title": "",
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ N("h1", { children: e }),
			/* @__PURE__ */ N("div", {
				"data-lg-nav-trailing": "",
				children: n
			})
		]
	}), r && /* @__PURE__ */ N("h1", {
		ref: l,
		"data-lg-large-title": "",
		children: e
	})] });
}
// src/react/notification.tsx
var n2 = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, r2 = 16, i2 = 4;
function a2({ title: e, icon: t, action: n, onDismiss: r, dismissLabel: i = "Dismiss", children: a, ref: o, ...s }) {
	let c = oe(), l = f(null), u = X(l, o), [d, m] = p(!1), h = !c?.controllers && typeof matchMedia == "function" && !!matchMedia("(hover:hover) and (pointer:fine)")?.matches;
	return H(() => {
		l.current?.toggleAttribute("data-lg-slides", h);
	}, [h]), ri(!d, !h, (e) => {
		let t = l.current;
		if (!t || !h) return;
		let n = 1 - e, r = Math.min(1, Math.max(0, e));
		$(c, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + r2)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(r)
		});
		let i = Math.round(n * i2 * 2) / 2;
		i > 0 ? t.style.setProperty("--_lg-soft", `blur(${i}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...n2,
		waitForGlass: l,
		onRest: () => {
			d && r?.();
		}
	}), /* @__PURE__ */ P(sr, {
		floating: "banner",
		enter: !0,
		adaptive: !1,
		radius: 20,
		...s,
		ref: u,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ N("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ P("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ N("strong", { children: e }), a]
			}),
			n && /* @__PURE__ */ N(ir, {
				type: "button",
				onClick: n.onClick,
				children: n.label
			}),
			r && /* @__PURE__ */ N(ir, {
				type: "button",
				"aria-label": i,
				onClick: () => h ? m(!0) : r(),
				children: /* @__PURE__ */ N("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					children: /* @__PURE__ */ N("path", {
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
function o2({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = de(t, n, r), u = c();
	return e.length ? /* @__PURE__ */ P("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ N("div", {
			id: u,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ N(a2, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ N(rr, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/toggle-button.tsx
function s2({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = L(), [o, s] = de(e, t, n);
	return /* @__PURE__ */ N(rr, {
		...i,
		variant: o ? "prominent" : "plain",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
// src/react/inspector.tsx
function c2({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
	let o = c();
	return /* @__PURE__ */ P(sr, {
		as: "aside",
		radius: 24,
		floating: !0,
		adaptive: !1,
		"aria-labelledby": a["aria-label"] ? void 0 : o,
		...a,
		"data-lg-inspector": "",
		children: [
			/* @__PURE__ */ P("div", {
				"data-lg-inspector-heading": "",
				children: [/* @__PURE__ */ N("h2", {
					id: o,
					children: e
				}), t && /* @__PURE__ */ N("button", {
					type: "button",
					"aria-label": n,
					onClick: t,
					children: "×"
				})]
			}),
			/* @__PURE__ */ N("div", {
				"data-lg-inspector-body": "",
				children: r
			}),
			i
		]
	});
}
// src/react/split-button.tsx
function l2({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	return /* @__PURE__ */ P(n_, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ N(r_, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ N(i_, {}),
			/* @__PURE__ */ P(du, { children: [/* @__PURE__ */ N(td, {
				render: /* @__PURE__ */ N(r_, {}),
				"aria-label": n,
				disabled: i,
				children: /* @__PURE__ */ N("svg", {
					viewBox: "0 0 16 16",
					"aria-hidden": "true",
					children: /* @__PURE__ */ N("path", {
						d: "m3 6 5 5 5-5",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}), /* @__PURE__ */ N(of, {
				align: "end",
				"aria-label": n,
				children: r
			})] })
		]
	});
}
export { sm as GlassActionSheet, eh as GlassActionSheetAction, um as GlassActionSheetDescription, dm as GlassActionSheetPopup, lm as GlassActionSheetTitle, cm as GlassActionSheetTrigger, rr as GlassButton, ns as GlassCallout, oy as GlassColorPicker, ch as GlassComposer, ed as GlassContextMenu, ad as GlassContextMenuTrigger, cc as GlassDialog, cc as GlassSheet, rl as GlassDialogAction, nl as GlassDialogActions, il as GlassDialogClose, il as GlassSheetClose, tl as GlassDialogDescription, uc as GlassDialogPopup, el as GlassDialogTitle, el as GlassSheetTitle, lc as GlassDialogTrigger, lc as GlassSheetTrigger, ni as GlassGroup, uh as GlassHighlight, c2 as GlassInspector, du as GlassMenu, ep as GlassMenuActions, tp as GlassMenuHeading, df as GlassMenuItem, of as GlassMenuPopup, np as GlassMenuSeparator, rp as GlassMenuSubmenu, ap as GlassMenuSubmenuPopup, ip as GlassMenuSubmenuTrigger, td as GlassMenuTrigger, ai as GlassMorph, t2 as GlassNavigationBar, lh as GlassNotice, a2 as GlassNotification, o2 as GlassNotificationStack, si as GlassPageControl, tm as GlassPopover, rm as GlassPopoverClose, am as GlassPopoverPopup, im as GlassPopoverTitle, nm as GlassPopoverTrigger, sn as GlassScene, sh as GlassSearchField, ng as GlassSegmented, rg as GlassSegmentedItem, t0 as GlassSelect, s0 as GlassSelectGroup, c0 as GlassSelectLabel, a0 as GlassSelectOption, i0 as GlassSelectPopup, l0 as GlassSelectSeparator, r0 as GlassSelectTrigger, ly as GlassSheetPopup, uy as GlassSidebar, cg as GlassSlider, l2 as GlassSplitButton, dy as GlassStepper, sr as GlassSurface, sg as GlassSwitch, u1 as GlassTab, s1 as GlassTabBar, s2 as GlassToggleButton, n_ as GlassToolbar, r_ as GlassToolbarButton, i_ as GlassToolbarSeparator, a_ as GlassToolbarSpacer, an as preloadGlassEngine, L as useGlassHaptic, oe as useGlassScene, ce as useGlassSurface, K as useGlassSurfaceContext, q as useGlassTelemetry, Y as useGlassTone, G as useHasGlassScene, R as vibrationFeedback };
