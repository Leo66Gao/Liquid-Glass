import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p } from "react";
import { A as m, C as h, D as g, E as _, I as v, N as y, S as b, T as x, a as S, c as C, i as w, j as T, k as E, m as D, n as O, p as k, r as A, t as j } from "./range-BZTaOLVj.js";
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
function U(e, t) {
	try {
		e.setPointerCapture?.(t);
	} catch {}
}
function re(e, t) {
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
function ie() {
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
var G, ae = () => typeof matchMedia == "function" && (G === void 0 && (G = matchMedia("(prefers-reduced-motion: reduce)") ?? null), G?.matches ?? !1), K = () => o(z) !== null, oe = () => o(z)?.scene ?? null, se = () => o(z)?.engine ?? null, q = () => o(te);
function ce() {
	let e = oe(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function le(e) {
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
		m.current = null, e?.handle === l && Y(e.options, d.current) || l.update(d.current);
	}, [
		l,
		J(h),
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
var J = (e) => Array.isArray(e) ? e.join(",") : e, ue = [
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
function Y(e, t) {
	if (J(e.radius) !== J(t.radius)) return !1;
	for (let n of ue) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function X(e) {
	let t = o(te), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function Z(...e) {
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
	let s = o(z), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	H(() => {
		p.current = n;
	});
	let m = f(null);
	return H(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? ne.get(d) : void 0, r = i !== t;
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
var st = /* @__PURE__ */ new Map(), ct = () => {
	for (let [e, t] of st) e.style.inset !== t && (e.style.inset = t);
	st.clear();
};
function lt(e, t, n) {
	if (!e) return;
	let r = n[0]?.rect, i = r ? `${r.y}px ${t.width - r.x - r.width}px ${t.height - r.y - r.height}px ${r.x}px` : "0px";
	st.size === 0 && queueMicrotask(ct), st.set(e, i);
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
function tn(e, t, n = !1) {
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
var nn = null, rn = null, an = () => nn ??= Promise.all([
	import("./engine-D5Fa4FUi.js"),
	import("./client-BoDWRmlg.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-sKi1Lj7N.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), rn = e), (e) => {
	throw nn = null, e;
}), on = () => {
	typeof window < "u" && (rn ? import("./client-BoDWRmlg.js").then((e) => e.warmRenderWorker()) : an()).catch(() => {});
};
function sn(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.specular, t.specular);
}
function cn({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", specular: m = !1, children: h, ref: g, ..._ }) {
	let [v, y] = p(null), [b, x] = p(null), S = Z(y, g), C = {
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
		return rn ? i(rn) : an().then((e) => {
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
		e?.scene === E && sn(e.options, t) || E.configure(t);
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
var ln = 1.2, un = y.tickMs / 1e3;
function dn(e, t) {
	let n = e.save(), r = [];
	try {
		for (let e = 1; e * un <= ln; e += 1) {
			let n = t(un, e * un);
			if (r.push(n), !n.moving) break;
		}
	} finally {
		n();
	}
	return r;
}
var er = (e, t) => dn({ save: () => g(e) }, (n) => {
	let r = !1;
	for (let t of e) r = T(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function tr(e, t) {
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
function nr(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function rr({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
function ir({ specular: e, material: t, tint: n, radius: r, labelsInGlass: i, bleed: s, appearance: c, adaptive: l, pressScale: u, ref: p, type: m = "button", children: h, onPointerDown: g, onPointerMove: _, onPointerUp: v, onPointerCancel: y, onLostPointerCapture: b, onKeyDown: x, onKeyUp: S, onBlur: C, ...w }) {
	let T = se(), E = oe(), D = o(B), { ref: O, surface: k, element: A } = le({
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
	}), j = Z(O, p), M = d(() => T?.createPressMachine({
		scale: u,
		reducedMotion: ae
	}), [T, u]), F = f(null), I = f(null), L = f(null), R = "data-lg-select-trigger" in w, z = nt(k, "press", (e, t, n) => {
		if (!M || !T) return {
			shapes: [],
			moving: !1
		};
		M.size(n.size.width, n.size.height);
		let r = M.advance(t), a = !r.moving && !M.pressed && r.light === 0 && r.scale === 1, o = a ? [] : T.pressShapes(r, n.radii), { width: s, height: c } = n.size, l = nr(r.body, s, c), u = E?.controllers && r.moving ? tr(M.revision, () => dn(M, (e) => M.advance(e))) : void 0;
		l ? ne.set(n.element, r.body) : ne.delete(n.element), u ? V.set(n.element, u) : V.delete(n.element);
		let d = u?.plan((e) => ({ transform: nr(e.body, s, c) })), f = i && !D;
		return I.current && $(E, I.current, { transform: f ? "" : l }, f ? void 0 : d), L.current && (R || L.current.style.borderRadius || L.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (L.current.style.borderRadius = l && o[0] ? rr(r.body, o[0].radii) : "", $(E, L.current, { transform: l }, d)), a && n.element.removeAttribute("data-lg-press"), {
			shapes: o,
			moving: r.moving
		};
	}, "still");
	H(() => () => {
		F.current = null, A?.removeAttribute("data-lg-press"), A && (ne.delete(A), V.delete(A));
	}, [A, M]);
	let ee = (e) => {
		!w.disabled && M && (A?.setAttribute("data-lg-press", "held"), M.press(e), z());
	}, re = a(() => {
		F.current = null, M?.pressed && (A?.setAttribute("data-lg-press", "return"), M.release(), z());
	}, [
		A,
		M,
		z
	]);
	return H(() => {
		w.disabled && re();
	}, [w.disabled, re]), H(() => {
		if (!E?.controllers || !A || !M) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && F.current !== null && (M.move(dt(t, A)), z());
		};
		return A.addEventListener("touchmove", e, { passive: !0 }), () => A.removeEventListener("touchmove", e);
	}, [
		E,
		A,
		M,
		z
	]), /* @__PURE__ */ N("button", {
		...w,
		type: m,
		ref: j,
		"data-lg-button": "",
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || F.current !== null || (F.current = e.pointerId, U(e.currentTarget, e.pointerId), ee(dt(e, e.currentTarget)));
		}, g),
		onPointerMove: Q((e) => {
			e.pointerId === F.current && A && M && (M.move(dt(e, A)), z());
		}, _),
		onPointerUp: Q((e) => {
			e.pointerId === F.current && re();
		}, v),
		onPointerCancel: Q((e) => {
			e.pointerId === F.current && re();
		}, y),
		onLostPointerCapture: Q((e) => {
			e.pointerId === F.current && re();
		}, b),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || ee();
		}, x),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && re();
		}, S),
		onBlur: Q(() => {
			M?.pressed && re();
		}, C),
		children: /* @__PURE__ */ P(te, {
			value: k,
			children: [/* @__PURE__ */ N("span", {
				ref: I,
				"data-lg-button-face": "",
				children: h
			}), /* @__PURE__ */ N("span", {
				ref: L,
				"data-lg-button-ring": "",
				"data-lg-select-ring": R ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function ar({ onPointerDown: e, disabled: t, ...n }) {
	let r = or(t);
	return /* @__PURE__ */ N("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
function or(e = !1, t = "action") {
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
		o.current = y, d.addEventListener("pointermove", g, !0), n.controllers && s.pointerType === "touch" && c.addEventListener("touchmove", _, { passive: !0 }), d.addEventListener("pointerup", v, !0), d.addEventListener("pointercancel", v, !0), d.addEventListener("blur", y), u.size(p, m), u.press(dt(s, c));
		let b = n.controllers && !c.style.transform && !c.closest("[data-lg-menu-submenu],[data-lg-menu-subpanel]"), x = n.animate((e, t) => {
			let r = u.advance(t), i = nr(r.body, p, m);
			return b ? n.glide(c, { transform: i }, r.moving ? tr(u.revision, () => dn(u, (e) => u.advance(e))).plan((e) => ({ transform: nr(e.body, p, m) })) : void 0) : i && c.style.getPropertyValue("--_lg-action-transform") !== i ? c.style.setProperty("--_lg-action-transform", i) : i || c.style.removeProperty("--_lg-action-transform"), !u.pressed && !r.moving && a.current?.(), r.moving;
		}, { movesLayout: t === "surface" || c.hasAttribute("data-lg-toolbar-item") });
		a.current = () => {
			x(), b && (n.glide(c, null), c.style.transform = ""), c.style.removeProperty("--_lg-action-transform"), a.current = null;
		};
	};
}
// src/react/surface.tsx
function sr(e, t) {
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
function cr(e) {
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick, D = or(!E || !!w?.props.disabled || !!x.disabled, "surface");
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = Z(S, b, w?.props.ref), k = /* @__PURE__ */ N(te, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...sr(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var lr = 24 / 7.33, ur = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakMap();
function ei(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && dr.get(n);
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
function ti(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
var ni = 0;
function ri({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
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
	}, { ref: x, surface: S, element: w } = le({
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
	let T = Z(x, u), E = a((e) => {
		let t = ti(e);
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
		let t = Math.max(0, i) * lr * (ur.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r && !C();
		for (let o of g.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? ei(o.element, e) : ut(o.element, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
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
			let n = ut(t.element, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = Math.ceil((o + 4) / 32) * 32;
		return l > v.current && (v.current = l, _.current.surface?.update(y())), n;
	}, [E, i]), O = nt(S, "members", () => ({
		shapes: D(),
		moving: !1
	}), "layout"), k = a(() => {
		_.current.surface?.setShapes(D(), "members"), O();
	}, [D, O]), A = d(() => ({ join(e, t) {
		let n = {
			id: ni += 1,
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
				return ti(n);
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
function ii(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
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
		let i = performance.now(), f = i, _ = () => d?.controllers ? tr(i, () => er([t], () => t.value).map((e) => e.value)) : void 0;
		return h.current(t.value, _()), tn(d, (n) => {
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
function ai(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function oi({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = Z(l, s), d = oe(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			ur.set(n, ai(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : ai(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? dr.set(r, o(e)) : dr.delete(r), $(d, r, s(e), t?.plan(s));
			}
		}
	}, h = ii(t, t, m, {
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
	]), /* @__PURE__ */ N(ri, {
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
var si = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function ci({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = L(), [v, y] = et(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = oe(), [x, S] = p(null), C = Z(h, S), w = f(null), T = Math.max(0, si(e)), E = Math.min(T, Math.max(3, si(i))), D = (e) => Math.max(0, Math.min(T - 1, si(e))), O = D(v), k = Math.min(T - E, Math.max(0, O - Math.floor(E / 2))), A = (e, t, n = !1) => {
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
	}, P = en(b, x, {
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
	return /* @__PURE__ */ N(cr, {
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
var li = {
	dampingRatio: .75,
	response: .35
}, ui = {
	dampingRatio: .8,
	response: .49
}, di = {
	dampingRatio: 1,
	response: .14
}, ea = {
	dampingRatio: 1,
	response: .21
}, ta = {
	dampingRatio: .8,
	response: .315
};
function na() {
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
function ra(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? li : ui;
	if (m(e.open, r, i), m(e.trigger, 1 - r, i), m(e.kick, +!n, di), m(e.groupKick, n || t ? 0 : 1, ui), m(e.round, t && n ? 0 : 1, i), m(e.scale, n ? 1 : 2, ea), m(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), m(e.label, r, t ? ea : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ia(e)) E(t, t.target);
}
var ia = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function aa(e, t) {
	let n = e.open.target === 1, r = n ? li : ui, i = e.elapsed;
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
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, ui), o(e.scale, n ? .084 : .07, 1, ta), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var oa = (e, t, n) => e + (t - e) * n, sa = (e) => Math.min(1, Math.max(0, e)), ca = (e) => {
	let t = sa(e);
	return t * t * (3 - 2 * t);
};
function la(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = oa(f, 1, d), m = n.width * p, h = t.popover ? oa(n.width * f, n.height, d) : oa(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, sa((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : ca((d - .06) / .2), w = oa(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = sa(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * sa(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = oa(A, M, C), N = oa(j, N, C);
	let P = a ? 0 : 1 - ca((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, oa(t.radius, n.width, sa(e.round.value)) * p),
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
		iconAlpha: i ? 1 - sa(d) : sa(w),
		contentAlpha: sa(e.label.value) * (a ? ca((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * oa(.65, .2, sa((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * sa(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function ua(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
function da(e, t) {
	e.style.filter !== t && (e.style.filter = t);
}
// src/react/panel-morph.ts
var eo = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function to(e, t, n, r = 1, i = null) {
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
function no(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function ro(e, t, n) {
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
var io = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, ao = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, oo = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function so() {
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
var co = /* @__PURE__ */ new WeakMap();
function lo(e, t) {
	if (!e?.controllers) return () => {};
	co.set(t, (co.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = co.get(t) - 1;
		co.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var uo = /* @__PURE__ */ new WeakMap();
function es({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || ae() || !!s?.error;
	ra(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), _ = n.current;
	if (!_) return;
	if (c && h) {
		let e = _.button, n = _.panel, i = ne.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (uo.get(c) ?? 0)) && (uo.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && ro(o.current, _.button, r);
	let v = s?.controllers, y = i.hasAttribute("data-lg-popover-clip"), b = y && c && !m ? lo(s, c.element) : () => {}, x = !1, S = performance.now(), C = y || !!v, w = so(), T = !1, E = (t, n) => la(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: y,
		still: C,
		radius: l
	}), D = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return C ? { opacity: t } : {
			transform: ao(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, O = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : oo(e)
	} : {
		opacity: "0",
		transform: oo(e)
	}, k = (n) => {
		let i = h ? V.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return tr(`${S}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? ne.get(r) : void 0, s = 0;
			return dn({ save: () => function(e) {
				let t = g(ia(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: aa(e, r) && !(t && io(e)),
				view: E(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, A = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = E(f, h ? ne.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? eo : null, _ = [to(p.panel, p.corner, p.merge, h ? 1 : Math.min(1, p.grown / .35))];
		h && p.buttonScale > .01 && _.push(to(p.button, 1e400, p.merge, 1, g)), c?.setShapes(_, "morph");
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
		if (C ? S && $(s, y ? i : a, D(S)) : (a.style.transformOrigin = ao(p) ? "" : p.anchorRest, da(a, t ? ua(p.blur, p.contentAlpha) : ""), $(s, a, D(p))), !u) return;
		let j = h && p.buttonScale > .01 ? oo(p) : "", M = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), N = o.current;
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
		b(), t ? c?.setShapes([], "morph") : (no(r), p());
	};
	if (A(), m) {
		j();
		return;
	}
	let M = performance.now(), N = tn(s, (n) => {
		let r = Math.max(0, (n - M) / 1e3);
		M = Math.max(n, M), T = !0;
		let i = aa(e, r), a = v && t && io(e);
		return a && ra(e, !0, !0), A(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (j(), !1) : !0;
	}, !y && !i.hasAttribute("data-lg-ignore"));
	return () => {
		N(), b();
	};
}
// src/react/callout.tsx
var ts = 10;
function ns(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - ts / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: ts,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: ts,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: ts
	} : {
		x: -11,
		y: l,
		width: 12,
		height: ts
	};
}
function rs(e, t, n) {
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
function is({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = as({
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
function as({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s }) {
	let { ref: c, element: l, surface: u } = le({
		radius: t,
		floating: !0,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), d = Z(c, o), f = oe();
	return H(() => f?.requestFrame(), [f, e]), nt(e ? u : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !l) return {
			shapes: rs(i.size, i.radii, null),
			moving: !1
		};
		let a = ut(e, l), o = ne.get(e), c = ns(i.size, t, o ? {
			...o,
			x: a.x + o.x,
			y: a.y + o.y
		} : a);
		return {
			shapes: rs(i.size, i.radii, c),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: d,
		surface: u
	};
}
// src/react/dialog.tsx
var os = .404, ss = {
	dampingRatio: 1,
	response: 2 * Math.PI * os / 9.233413476
}, cs = {
	dampingRatio: .82,
	response: .32
}, ls = {
	dampingRatio: .96,
	response: .19
}, us = {
	dampingRatio: 1,
	response: .16
}, ds = {
	dampingRatio: 1,
	response: .135
}, ec = {
	dampingRatio: 1,
	response: .22
}, tc = {
	dampingRatio: 1,
	response: .15
};
function nc(e = 0) {
	return {
		scale: x(e ? 1 : 1.2),
		shift: x(e),
		alpha: x(0),
		scrim: x(0)
	};
}
function rc(e, t, n, r = 0) {
	let i = r !== 0;
	m(e.scale, 1, ss), m(e.shift, t ? 0 : r, t ? cs : ls), m(e.alpha, Number(t), i ? t ? us : ds : ss), m(e.scrim, Number(t), i ? t ? ec : tc : ss), n && (E(e.scale, e.scale.target), E(e.shift, e.shift.target), E(e.alpha, e.alpha.target), E(e.scrim, e.scrim.target));
}
function ic(e, t) {
	let n = T(e.scale, t);
	return n = T(e.shift, t) || n, n = T(e.alpha, t) || n, n = T(e.scrim, t) || n;
}
function ac(e, t) {
	let n = {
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
		if (ic(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 && n.alpha.value >= .998 : n.alpha.value <= .008 && n.scrim.value <= .008) || e === 59) {
			for (let e of Object.values(n)) E(e, e.target);
			i.push(r());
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
	return /* @__PURE__ */ N(el, {
		value: C,
		children: o
	});
}
function rl({ render: e, ref: n, onClick: r, ...a }) {
	let o = tl("GlassDialogTrigger"), s = Z(o.trigger, n, uc(e)), c = {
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
			...sr(lc(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? lc(e).children);
	}
	return /* @__PURE__ */ P(ir, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && F(a.children, o.faceHost)]
	});
}
function il({ container: e, ...t }) {
	let n = o(z), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? F(/* @__PURE__ */ N(B, {
		value: null,
		children: /* @__PURE__ */ N(al, { ...t })
	}), r) : null;
}
function al({ material: e, tint: t, appearance: n, adaptive: r, radius: i = 34, placement: a = "center", width: o, backdrop: c = !0, contained: l = !1, autoFocus: u = !0, style: d, children: m, onKeyDown: h, ref: g, ..._ }) {
	let v = tl("GlassDialogPopup"), y = oe(), [x, S] = p(v.open), C = f(null), w = f(null), T = f(null), D = f(null), O = f(null), k = f(!1);
	v.open && !x && S(!0);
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
	}), M = Z(C, A, g);
	if (H(() => {
		if (!x) return;
		let e = C.current, t = w.current;
		if (!e || !t) return;
		let n = v.open;
		if (n && y?.controllers && !y.error && !j) return;
		let r = a === "bottom", o = r ? e.offsetHeight + 40 : void 0, s = D.current ??= nc(o), c = ae(), l = !!(j && y && !y.error);
		rc(s, n, c, o);
		let u = l && !r && !c && !!y?.controllers, d = u ? lo(y, e) : () => {}, f = () => {
			let a = r ? 1 : Math.max(.01, s.scale.value), o = s.shift.value, c = oc(s.alpha.value), d = oc(s.scrim.value), f = r && n ? 3.2 * (1 - c) : 0;
			T.current && $(y, T.current, { opacity: String(d) });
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
				$(y, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(y, t, {
					transform: p || u ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				}), da(t, ua(f, c));
			} else $(y, e, {
				transform: p ? "" : `translate3d(0,${o.toFixed(2)}px,0) scale(${a.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(y, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), da(t, ua(f, c));
		}, p = () => {
			d(), n ? (l && j?.setShapes([], "dialog"), $(y, e, null), T.current && $(y, T.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(y, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), T.current && (T.current.style.opacity = "1")) : (D.current = null, S(!1));
		};
		if (r && !c && y?.controllers && !y.error && T.current) {
			let t = ac(s, n), r = b(y, [{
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
		let m = performance.now(), h = m, g = tn(y, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = ic(s, t);
			if (!r && (e - m) / 1e3 >= os) {
				for (let e of Object.values(s)) E(e, e.target);
				return f(), p(), !1;
			}
			return f(), !i || r && !n && s.alpha.value <= .008 && s.scrim.value <= .008 ? (p(), !1) : !0;
		}, r);
		return () => {
			g(), d();
		};
	}, [
		v.open,
		x,
		y,
		j,
		i,
		a
	]), s(() => {
		if (v.open && !k.current) {
			k.current = !0;
			let e = document.activeElement;
			if (O.current = e instanceof HTMLElement ? e : null, u && C.current) {
				let e = C.current;
				(e.querySelector("[autofocus]") ?? cc(e)[0] ?? e).focus({ preventScroll: !0 });
			}
		} else if (!v.open && k.current) {
			k.current = !1;
			let e = C.current, t = document.activeElement, n = !e || t instanceof Node && e.contains(t), r = t === document.body || t === null;
			(n || r) && ((v.trigger.current?.isConnected ? v.trigger.current : null) ?? (O.current?.isConnected ? O.current : null))?.focus({ preventScroll: !0 }), O.current = null;
		}
	}, [
		v.open,
		v.trigger,
		u
	]), s(() => {
		if (!v.open || !v.dismissible) return;
		let e = (e) => {
			e.defaultPrevented || e.key !== "Escape" || (e.preventDefault(), v.setOpen(!1));
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [v]), !x) return null;
	let F = (e) => {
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
	return /* @__PURE__ */ P("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": a,
		"data-contained": l ? "" : void 0,
		style: { pointerEvents: v.open ? void 0 : "none" },
		children: [/* @__PURE__ */ N("div", {
			ref: T,
			"data-lg-dialog-backdrop": "",
			"data-dim": c ? "" : void 0,
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				v.open && v.dismissible && e.target === e.currentTarget && v.setOpen(!1);
			}
		}), /* @__PURE__ */ N("div", {
			..._,
			ref: M,
			id: v.popupId,
			role: v.role,
			"aria-modal": "true",
			"aria-labelledby": _["aria-label"] ? void 0 : _["aria-labelledby"] ?? (v.hasTitle ? v.titleId : void 0),
			"aria-describedby": _["aria-describedby"] ?? (v.hasDescription ? v.descriptionId : void 0),
			inert: !v.open,
			tabIndex: -1,
			"data-lg-dialog-popup": "",
			style: {
				width: o,
				borderRadius: i,
				"--lg-dialog-radius": `${i}px`,
				...d
			},
			onKeyDown: Q(F, h),
			children: /* @__PURE__ */ N(te, {
				value: j,
				children: /* @__PURE__ */ N("div", {
					ref: w,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: m
				})
			})
		})]
	});
}
function ol({ id: e, children: t, ...n }) {
	let r = tl("GlassDialogTitle"), i = r.registerTitle;
	return H(() => i(), [i]), /* @__PURE__ */ N("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function sl({ id: e, ...t }) {
	let n = tl("GlassDialogDescription"), r = n.registerDescription;
	return H(() => r(), [r]), /* @__PURE__ */ N("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function cl({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ N("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function ll({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = tl("GlassDialogAction");
	return /* @__PURE__ */ N(ar, {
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
	return /* @__PURE__ */ N(ll, {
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
	}, g = so(), v = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([to(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = g.push(a, o, e), g.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(ou(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, y = (e) => i.current && cu(e, i.current, r, d), b = () => {
		h(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, x = performance.now(), S;
	if (n) {
		let t = x, n = ou(e.value), r = y(n);
		S = (a) => {
			let o = ou((a - t) / 84), s = _([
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
			return c && (c.style.scale = String(1 - n * au * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (E(e, 0), b(), !1);
		}, S(t);
	} else {
		let t = () => {
			lu(c, l, e.value);
			let t = y(e.value);
			t && v(t);
		};
		S = (n) => {
			let r = T(e, Math.max(0, (n - x) / 1e3));
			return x = Math.max(x, n), t(), r || b(), r;
		}, t();
	}
	let C = tn(a, S);
	return () => {
		C(), h();
	};
}
// src/react/menu.tsx
var du = {
	dampingRatio: .75,
	response: .35
}, ed = {
	dampingRatio: .8,
	response: .49
}, td = n(null), nd = n(null), rd = (e) => {
	let t = o(td);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function id({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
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
	return /* @__PURE__ */ N(td, {
		value: y,
		children: r
	});
}
var ad = id;
function od({ ref: e, onClick: n, onKeyDown: r, render: a, ...o }) {
	let s = rd("GlassMenuTrigger"), c = Z(s.trigger, e, ef(a)), l = {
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
		return t(tf(a), {
			...sr(dd(a), {
				...n,
				...l
			}),
			ref: c
		}, e ?? dd(a).children);
	}
	let u = /* @__PURE__ */ N("span", {
		"data-lg-menu-face": "",
		children: o.children
	});
	return /* @__PURE__ */ P(ir, {
		...o,
		...l,
		ref: c,
		specular: !1,
		"data-lg-face-proxied": s.faceHost ? "" : void 0,
		children: [u, s.faceHost && F(u, s.faceHost)]
	});
}
var sd = 725, cd = 400, ld = 150;
function ud({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = rd("GlassContextMenuTrigger"), _ = Z(g.trigger, a, ef(e)), v = f(null), y = () => {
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
				}, sd)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= ld ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= cd && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(tf(e), {
		...sr(dd(e), {
			...h,
			...C
		}),
		ref: _
	}, o ?? dd(e).children) : /* @__PURE__ */ N("div", {
		...h,
		...C,
		ref: _,
		children: o
	});
}
var dd = (e) => e.props, ef = (e) => e && i(e) ? dd(e).ref : void 0, tf = (e) => e, nf = "[data-lg-menu-item]:not([aria-disabled=true])", rf = 150, af = 600, of = 8;
function sf(e, t, n) {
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
function cf(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var lf = 6;
function uf(e, t, n, r, i, a, o, s = nu(null)) {
	let { width: c, height: l } = s, u = of, d = n === "top" || n === "bottom", f = d ? e.y : e.x, p = d ? e.height : e.width, m = d ? l : c, h = d ? t.height : t.width, g = o === "over" ? f + i : f + p + i, _ = o === "over" ? f + p - i : f - i, v = m - u - g, y = _ - u, b = n === "bottom" || n === "right", x = b;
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
function df(e) {
	return /* @__PURE__ */ N(tp, { ...e });
}
var ep = n(null);
function tp(e) {
	let t = rd("GlassMenuPopup"), n = o(z), r = o(ep), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? F(/* @__PURE__ */ N(B, {
		value: null,
		children: /* @__PURE__ */ N(ep, {
			value: s,
			children: /* @__PURE__ */ N(np, { ...a })
		})
	}), s) : null;
}
function np({ side: e = "bottom", align: t = "start", offset: n = 0, alignOffset: r = 0, material: i, tint: c, appearance: l, radius: u = 32, maxHeight: h = 532, width: g, style: v, children: y, onKeyDown: b, onPointerMove: S, onPointerLeave: C, ref: w, role: O = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let F = rd("GlassMenuPopup"), I = oe(), L = f(null), [R, z] = p(F.open), [B, ne] = p(null), V = f(F.open);
	H(() => {
		V.current = F.open;
	}, [F.open]);
	let U = f(null), re = f(null), W = f(void 0), ie = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(W.current), []);
	let [G, K] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), se = G.open, q = a((e, t = !1) => K((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), ce = d(() => ({
		openSub: F.open ? se : null,
		swapped: G.swapped,
		closing: !F.open,
		setOpenSub: q
	}), [
		se,
		G.swapped,
		q,
		F.open
	]), J = (e) => [...e.querySelectorAll(nf)].filter((t) => t.closest("[data-lg-menu-popup]") === e), ue = f(x());
	F.open && !R && z(!0);
	let Y = f(null), X = f(null), de = f(null), [et, tt] = p({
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
	}, [rt]), at = f(null), ot = f(null), st = f(null), ct = f(!1), { ref: lt, surface: ut } = le({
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
	}), dt = Z(L, lt, w), en = f(void 0), $ = a(() => {
		let i = L.current, a = Y.current;
		if (!i || !a) return;
		let o = F.trigger.current, s = F.sub ? null : F.point;
		en.current === void 0 && (en.current = tu(i));
		let c = nu(en.current), l = null;
		if (s ? l = ru(c, {
			left: s.x,
			top: s.y,
			width: 0,
			height: 0
		}) : o && (l = ru(c, o.getBoundingClientRect())), !l) return;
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
				let t = ru(c, e.getBoundingClientRect()), n = cf(o, e);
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
		}, f = getComputedStyle(i).direction === "rtl" && (e === "bottom" || e === "top") && t !== "center" ? t === "start" ? "end" : "start" : t, p = uf(l, d, u ? "bottom" : e, s || u ? "start" : f, s || u ? 0 : n, u ? 0 : F.sub ? r - lf : r, F.sub && !u || A ? "beside" : "over", c);
		F.sub && (i.style.transformOrigin = u ? "50% 0%" : p.side === "left" ? "100% 0%" : "0% 0%");
		let m = Math.round(p.left), g = p.top;
		if (u) g = Math.min(Math.max(of, l.y), c.height - of - p.maxHeight);
		else if (k && !F.sub && !s && !A) {
			let e = a.querySelector("[role=\"option\"][aria-selected=\"true\"]") ?? a.querySelector("[role=\"option\"]:not([aria-disabled=\"true\"])");
			if (e) {
				!ct.current && a.scrollHeight > p.maxHeight && (ct.current = !0, a.scrollTop = Math.max(0, Math.min(a.scrollHeight - p.maxHeight, e.offsetTop + e.offsetHeight / 2 - p.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - a.scrollTop, n = l.y + l.height / 2 - t;
				g = Math.min(Math.max(of, n), c.height - of - p.maxHeight);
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
		}, !F.sub && !s && !A && o && ro(de.current, at.current.button, o), nt();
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
		en.current = void 0, $();
		let e = 0, t = (t) => {
			e || t?.target === Y.current || t && D(t) || (e = requestAnimationFrame(() => {
				e = 0, $();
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
		$,
		F.trigger
	]);
	let rn = f(c);
	H(() => {
		rn.current = c;
	}, [c]), H(() => {
		if (F.sub || !R) return;
		let e = L.current, t = X.current, n = Y.current, r = F.trigger.current;
		if (!e || !r || !t || !n) return;
		let i = F.open, a = F.point;
		return i && a !== st.current && (ot.current = null, ne(null), q(null)), st.current = a, es({
			state: ot.current ??= na(),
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
		$,
		O,
		q,
		A
	]), H(() => {
		if (F.sub) return;
		let e = F.trigger.current;
		return () => {
			e && no(e);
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
		} : F.open ? du : ed, r = ue.current, i = F.stacked && F.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (I?.controllers && !I.error && ut && X.current) {
			let e = !!F.dismissing && !F.open;
			if (!ae() && (e || !F.instant)) return e || m(r, t, n), uu({
				state: r,
				opening: F.open,
				dismissing: e,
				stacked: !!F.stacked,
				geometry: at,
				scene: I,
				surface: ut,
				mask: X.current,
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
			let u = tn(I, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (E(r, 0), z(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = at.current;
			if (F.stacked && n && X.current) {
				lu(i, a, t);
				let { box: r, alpha: o } = cu(t, n, !0, u);
				ut?.setShapes([to(r, u, 0, o)], "stack"), X.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${u}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = iu + (1 - iu) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), X.current && (X.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (ae() || F.instant || I?.error) {
			E(r, t), c(), o(), F.open && (ut?.setShapes([], "stack"), X.current && (X.current.style.clipPath = "")), F.open || z(!1);
			return;
		}
		m(r, t, n);
		let l = (e) => {
			let t = T(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), F.open && F.stacked && ut?.setShapes([], "stack"), F.open || z(!1), !1);
		};
		c();
		let d = tn(I, l, !0);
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
			let n = e.offsetTop - lf, r = e.offsetTop + e.offsetHeight + lf;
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
		F.open || (ct.current = !1, clearTimeout(W.current), W.current = void 0, U.current = null, re.current = null, ie.current = {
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
					let t = performance.now(), i = ie.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > af || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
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
			}, n = re.current;
			re.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== L.current) {
				clearTimeout(W.current), W.current = void 0, U.current = null;
				return;
			}
			let i = r?.closest(nf) ?? null;
			if (!i && !se && ne(null), !i || i === B) {
				i === B && (clearTimeout(W.current), W.current = void 0, U.current = null);
				return;
			}
			if (U.current === i) return;
			let a = () => {
				if (W.current = void 0, U.current = null, !V.current) return;
				L.current?.setAttribute("data-lg-pointer", ""), ne(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== se && q(e);
			};
			clearTimeout(W.current), W.current = void 0, U.current = null;
			let o = L.current?.getRootNode(), s = se !== null && i.dataset.lgSubmenu !== se && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${se}-popup`) : null;
			s && n && sf(n, t, s.getBoundingClientRect()) ? (U.current = i, W.current = window.setTimeout(a, rf)) : a();
		}, S),
		onPointerLeave: Q(() => {
			clearTimeout(W.current), W.current = void 0, U.current = null, se === null && F.open && L.current?.matches(":focus-within") !== !1 && (ne(null), L.current?.focus({ preventScroll: !0 }));
		}, C),
		children: /* @__PURE__ */ N(te, {
			value: ut,
			children: /* @__PURE__ */ P(nd, {
				value: ce,
				children: [!F.sub && !F.point && !A && !(!I || I.error) && /* @__PURE__ */ N("div", {
					ref: it,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ P("div", {
					ref: X,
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
								/* @__PURE__ */ N(rp, { target: an || !F.open ? null : B }),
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
								}), /* @__PURE__ */ N(sp, {})] }),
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
function rp({ target: e }) {
	return H(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function ip({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = rd("GlassMenuItem"), S = or(r, "row"), C = f(null), w = Z(C, y, ef(h)), T = () => {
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
		let e = sr(dd(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(tf(h), {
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
function ap(e) {
	return /* @__PURE__ */ N("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function op(e) {
	return /* @__PURE__ */ N("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function sp(e) {
	return /* @__PURE__ */ N("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function cp({ onOpenChange: t, presentation: n = "stack", children: r, ...l }) {
	let u = rd("GlassMenuSubmenu"), p = o(nd), m = c(), h = f(t);
	H(() => {
		h.current = t;
	}, [t]);
	let g = f(null), _ = f(null), v = p?.openSub === m, y = n === "stack", b = e.toArray(r).find((e) => i(e) && e.type === lp)?.props, x = f(!1);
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
		children: /* @__PURE__ */ N(td, {
			value: w,
			children: r
		})
	});
}
function lp({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = rd("GlassMenuSubmenuTrigger"), m = or(i, "row"), h = Z(p.trigger, l), g = p.popupId.slice(0, -6);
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
function up({ side: e = "right", offset: t = -8, ...n }) {
	return /* @__PURE__ */ N(df, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var dp = .16, em = (e) => Math.min(1, Math.max(0, e)), tm = (e, t) => Math.max(.01, t + (1 - t) * e), nm = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function rm(e, { panel: t, button: n }, r, i) {
	let a = tm(e, dp), o = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, s = Math.min(r, t.width / 2, t.height / 2), c = i ? ns(t, r, n) : null;
	return rs(t, [
		s,
		s,
		s,
		s
	], c).map((t) => ({
		...t,
		rect: nm(t.rect, o, a),
		radii: t.radii.map((e) => e * a),
		merge: t.merge * a,
		alpha: em(e * 2)
	}));
}
var im = (e) => {
	let t = em((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function am({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? rm(1, e, u, !0) : [], "callout"), v.current?.(), v.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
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
			if (v.current ??= lo(h, c.element), l.current = rm(e, n, u, d), c.setShapes(l.current, "callout"), t) {
				let t = y.current ??= so();
				a = t.push(h, c, e), t.visible || (a = e);
			} else y.current = null;
		}
		if (a === void 0) return;
		let o = tm(a, dp), f = rm(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(im(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	ii(t, !1, (e) => {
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
				opacity: String(em(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${tm(e, dp)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = tm(e, t.width / (n.width || 1)), o = tm(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = em(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(em((e - .3) * 2)) }), $(h, t, {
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
var om = nl, sm = rl, cm = ul, lm = ol;
function um({ container: e, ...t }) {
	let n = o(z), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? F(/* @__PURE__ */ N(B, {
		value: null,
		children: /* @__PURE__ */ N(dm, { ...t })
	}), r) : null;
}
function dm({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a = 24, material: c, tint: l, appearance: u, adaptive: d, width: h = 300, maxHeight: g = 1e400, autoFocus: _ = !0, keepMounted: v = !1, ref: y, style: b, children: S, onPointerDownCapture: C, onFocusCapture: w, onKeyDown: O, ...k }) {
	let A = tl("GlassPopoverPopup"), j = o(z)?.scene ?? null, { open: M, trigger: F, dismissible: I, setOpen: L } = A, [R, B] = p(M), [ne, V] = p(null), U = f(null), re = f(null), W = f(null), ie = i && !!j && !j.error, G = f(null), K = f(null), oe = f(null), se = f(null), q = Z(se, A.setFaceHost), { merged: ce, surface: le } = as({
		pointAt: r && !i ? ne : null,
		radius: a,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: Z(U, y),
		held: oe
	}), [J] = p(() => /* @__PURE__ */ new Set()), [ue] = p(() => ({
		x: x(),
		y: x()
	})), Y = f(/* @__PURE__ */ new WeakSet()), X = f(!1);
	return M && !R && B(!0), H(() => {
		if (!R) return;
		let a = F.current, o = U.current, s = W.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		V(a), ie && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = ue, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), h = (e, t) => e || t ? `${e}px ${t}px` : "", _ = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), j?.controllers && (r || i || p.has(e)) && (j.glide(e, { translate: h(r, i) }, r || i ? tr(`${l.target}:${u.target}`, () => er([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: h(...e) })) : void 0), r || i ? p.set(e, {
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
		}, y = tu(o), b = !0, x, S = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && x && f.left === x.left && f.top === x.top && f.width === x.width && f.height === x.height) return;
			if (x = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = nu(y), h = ru(p, f), _ = p.height - h.y - h.height, S = e === "auto" ? h.y > _ ? "top" : "bottom" : e, C = getComputedStyle(o).direction === "rtl" && (S === "top" || S === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, w = n ?? (i ? 0 : r ? 12 : 6), T = Math.min(g, c.offsetHeight), D = {
				width: o.offsetWidth,
				height: T
			}, O = i ? "over" : "beside", k = uf(h, D, S, C, w, 0, O, p);
			if (!i && (k.side === "left" || k.side === "right") && (k.side === "left" ? h.x : p.width - h.x - h.width) - w - 8 < D.width && (k = uf(h, D, "bottom", C, w, 0, O, p)), !i && (k.side === "top" || k.side === "bottom")) {
				let e = (k.side === "top" ? h.y : _) - w - 8;
				e < T && (k = uf(h, {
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
			}, o.style.transformOrigin = i && !ie ? "0px 0px" : `${M}px ${N}px`;
			let P = b && o.style.left !== "" && !ae();
			for (let [e, t] of [[l, A], [u, j]]) P ? e.target !== t && m(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !b && e.active ? (e.value += t - e.target, e.target = t) : E(e, t);
			b = !1, v(), o.dataset.side !== k.side && (o.dataset.side = k.side), s.style.maxHeight = k.maxHeight + "px";
		};
		S();
		let C = performance.now(), w = l.active || u.active ? lo(j, o) : void 0, O = l.active || u.active ? tn(j, (e) => {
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
			M?.disconnect(), window.removeEventListener("scroll", N, !0), window.removeEventListener("resize", A), ie && (no(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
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
		ie,
		g,
		h,
		ue,
		J
	]), H(() => {
		let e = U.current, t = re.current, n = W.current, r = F.current;
		if (!R || !e || !t || !n || !r) return;
		if (!ie) {
			K.current && (le?.setShapes([], "morph"), K.current = null, $(j, t, null), $(j, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = M && X.current && !K.current;
		return $(j, e, null), $(j, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", es({
			state: K.current ??= na(),
			opening: M,
			geometry: G,
			trigger: r,
			mask: t,
			inner: n,
			proxy: se,
			scene: j,
			surface: le,
			radius: a,
			replace: !0,
			immediate: i,
			onClosed() {
				K.current = null, B(!1);
			}
		});
	}, [
		M,
		R,
		F,
		ie,
		j,
		le,
		a
	]), am({
		enabled: R && !ie,
		open: M,
		panel: U,
		mask: re,
		inner: W,
		trigger: F,
		geometry: G,
		surface: le,
		held: oe,
		radius: a,
		arrow: r,
		replace: i,
		onClosed: () => B(!1)
	}), H(() => {
		let e = U.current;
		M && !X.current && _ && e && (cc(e)[0] ?? e).focus({ preventScroll: !0 }), !M && X.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && F.current?.focus({ preventScroll: !0 }), X.current = M;
	}, [
		M,
		_,
		F
	]), s(() => {
		if (!M || !I) return;
		let e = (e) => {
			!(e.target instanceof Node) || Y.current.has(e) || F.current?.contains(e.target) || U.current?.contains(e.target) || L(!1);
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
			children: [ie && /* @__PURE__ */ N("div", {
				ref: q,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ N(ee, {
				value: J,
				children: /* @__PURE__ */ N("div", {
					"data-lg-popover-clip": "",
					ref: re,
					children: /* @__PURE__ */ N("div", {
						"data-lg-popover-scroll": "",
						ref: W,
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
var eh = nl, th = rl, nh = ol, rh = sl;
function ih({ radius: e = 30, width: t = 380, ...n }) {
	return /* @__PURE__ */ N(il, {
		...n,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e,
		width: t
	});
}
function ah({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ N(ll, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/search-ring.ts
function oh(e, t) {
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
function sh(e, t, n) {
	let r = oh(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function ch({ path: e }) {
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
var lh = "M6 6l12 12M6 18 18 6";
function uh({ open: e, ring: t, end: n }) {
	let r = oe(), i = q(), a = f(null), o = f(x(Number(e))), s = f([]);
	H(() => {
		s.current = [];
	}, [i, t]);
	let c = nt(i, "search", (t, i, c) => {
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
			v = e.length > 1, sh(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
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
function dh({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = et(n, r, i), b = f(null), x = Z(b, o), S = f(null), [C, w] = et(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ N(ch, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ P(cr, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ N(uh, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ N(ar, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ N(ch, { path: lh }) : D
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
			s ? /* @__PURE__ */ N(ar, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ N(ch, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ N(ar, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ N(ch, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : lh })
			})
		]
	});
}
function eg(e) {
	return /* @__PURE__ */ N(dh, {
		label: "Search",
		...e
	});
}
function tg(e) {
	return /* @__PURE__ */ N(dh, {
		label: "Message",
		...e
	});
}
function ng({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ P(cr, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ N("output", { children: e }),
			t && /* @__PURE__ */ N(ar, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ N(ar, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ N(ch, { path: lh })
			})
		]
	});
}
// src/react/highlight.tsx
function rg({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = se(), a = q(), o = d(() => i?.createHighlightMachine({ reducedMotion: ae }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
var ig = n(null), ag = "[data-lg-segment]", og = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function sg({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: T, onPointerCancel: E, onLostPointerCapture: D, onKeyDown: O, fold: k, ...A }) {
	let j = oe(), F = "data-lg-tabbar" in A, I = se(), R = L(), [z, ee] = et(e, t, (e) => {
		e !== null && (n?.(e), R?.("selection"));
	}), [B, ne] = p(0), [V, U] = p(0), W = g && (s ?? j?.material) === "regular", { ref: G, surface: K, element: q } = le({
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
		shadowLift: +!!W,
		appearance: _,
		steady: !!k
	}), ce = Z(G, y), J = f(void 0), ue = f(g), Y = f(null), X = f(null), de = f([]), tt = f(null), rt = f(null), it = f(null), at = ie(), ot = f(z);
	H(() => {
		ot.current = z;
	}, [z]);
	let st = nt(K, "lens", (e, t) => {
		let n = Y.current, r = X.current?.layout;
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
		}), o = k?.current?.(a, r.bar, de.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), ct = a(() => {
		if (!q) return null;
		let e = [...q.querySelectorAll(ag)].filter((e) => e.closest("[data-lg-segmented]") === q), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: q.offsetWidth,
					height: q.offsetHeight
				},
				segments: e.map((e) => ut(e, q)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return X.current = t, t;
	}, [q]), lt = a(() => {
		let e = ct();
		if (!e || !I || !q) return null;
		let t = Math.max(0, e.values.indexOf(ot.current ?? ""));
		J.current = I.resolveColor("var(--_lg-selection, #0091ff)", q) ?? void 0;
		let n = F ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - 4,
				width: e.width + 8
			}))
		} : e.layout, r = F && de.current.length === 1 != (n.segments.length === 1);
		de.current = n.segments, !Y.current || ue.current !== g ? (ue.current = g, Y.current = I.createLensMachine(n, t, {
			reducedMotion: ae,
			profile: g ? "tabBar" : "segmented"
		})) : (Y.current.layout(n), r ? Y.current.select(t, !1) : ot.current !== null && t !== Y.current.selected && Y.current.select(t, !k?.current));
		let i = I.lensRoom(n, g ? "tabBar" : "segmented");
		return ne(i.lensHeight), U(i.overhang), st(), Y.current;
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
		lt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => lt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(q);
				for (let t of q.querySelectorAll(ag)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), lt();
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
		lt,
		I,
		st
	]), H(() => {
		let e = Y.current, t = X.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(z ?? "");
		n >= 0 && n !== e.selected && (e.select(n), st());
	}, [z, st]);
	let $ = (e) => {
		let t = X.current?.values[e];
		t !== void 0 && ee(t);
	}, tn = (e) => {
		let t = X.current?.layout;
		return t ? t.segments.findIndex((n) => og({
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
		let t = lt(), n = t && F ? w(de.current, e.x) : nn(e);
		return n === null || n < 0 || X.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), st(), !0) : (tt.current = n, !0);
	}, an = (e) => {
		it.current !== e && (it.current = e, Y.current?.hover(e), st());
	}, on = (e) => {
		tt.current === null ? (Y.current?.move(e), st()) : tt.current = nn(e) ?? -1;
	}, sn = (e) => {
		let t = Y.current, n = tt.current ?? t?.release(e);
		tt.current = null, n !== void 0 && (e && ($(n), at.mark()), st());
	};
	H(() => {
		let e = Y.current;
		i && (tt.current = null, rt.current = null, e?.touching && (e.release(!1), st()));
	}, [i, st]);
	let cn = en(j, q, {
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
		let e = [...q.querySelectorAll(ag)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let dn = (e) => {
		if (e.defaultPrevented || !q) return;
		let t = [...q.querySelectorAll(ag)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === q), n = t.findIndex((e) => e === document.activeElement);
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
		ref: ce,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q(dn, O),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && rt.current === null && q && (cn && e.pointerType === "touch" || (an(null), rn(dt(e, q)) && (rt.current = e.pointerId, re(q, e.pointerId))));
		}, x),
		onPointerMove: Q((e) => {
			if (q) {
				if (e.pointerId === rt.current) on(dt(e, q));
				else if (!g && e.pointerType === "mouse" && rt.current === null && !i) {
					let t = tn(dt(e, q));
					an(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => an(null), C),
		onPointerUp: Q((e) => {
			e.pointerId === rt.current && (q && on(dt(e, q)), rt.current = null, sn(!0));
		}, T),
		onPointerCancel: Q((e) => {
			e.pointerId === rt.current && (rt.current = null, e.isTrusted || at.mark(), sn(!1));
		}, E),
		onLostPointerCapture: Q((e) => {
			e.pointerId === rt.current && (rt.current = null, sn(!1));
		}, D),
		children: /* @__PURE__ */ N(te, {
			value: K,
			children: /* @__PURE__ */ N(ig, {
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
function cg({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(ig);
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
function lg(e, t) {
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
function ug(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function dg(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: ug(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function e_({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = oe(), T = se(), E = L(), [D, O] = et(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = Z(A, u), { fixed: F, knob: I, setKnob: R, size: z, setSize: ee } = lg(w, {
		width: 37,
		height: 24
	}), te = f(!1), { ref: B, surface: ne, element: V } = le({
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
	}), U = F ? I : V, W = f(null), G = f(null), K = d(() => T?.createSwitchMachine(D, { reducedMotion: ae }) ?? null, [T]), q = f(null), ce = ie(), J = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), ue = nt(ne, "thumb", (e, t, n) => {
		if (!K || !T || F && !U) return {
			shapes: [],
			moving: !1
		};
		let r = K.advance(t, e);
		!F && U && r.offset !== J.current.offset && (J.current.offset = r.offset, U.style.translate = `${r.offset}px 0`), W.current && J.current.well !== r.well && (J.current.well = r.well, W.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = F && r.moving ? tr(K.revision, () => dn(K, (t, n) => K.advance(t, e + n * 1e3))) : void 0;
		if (G.current && (a || i !== J.current.face) && (J.current.face = i, w ? w.glide(G.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : G.current.style.opacity = String(i)), k && r.on !== J.current.on && (J.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), F && w && U) {
			let e = te.current ? n.size.width - z.width : 0, t = T.thumbShapes(z, r);
			return {
				shapes: dg(w, U, z, t, e, r.offset, a?.plan((e) => ({ transform: ug(z, T.thumbShapes(z, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== z.width || n.size.height !== z.height) && ee(n.size);
		let o = T.thumbShapes(n.size, r);
		return lt(G.current, n.size, o), {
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
	}, X = () => {
		let e = Y();
		e && U && (te.current = e.rtl, K?.layout(e), F && e.thumbSize.width > 0 && ee((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	H(() => {
		if (!k || !U || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), ue();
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
	let de = (e, t) => l || !K || K.pressed ? !1 : (X(), K.press(e, performance.now(), t), ue(), !0), tt = (e) => {
		K?.drag(e), ue();
	}, rt = (t, n = !0) => {
		if (!K?.pressed) return;
		let r = K.release(t, performance.now(), n);
		r !== null && (ce.mark(), O(r), e !== void 0 && K.setChecked(e)), ue();
	};
	H(() => {
		l && K?.pressed && (q.current = null, K.release(!1, performance.now()), ue());
	}, [
		l,
		K,
		ue
	]);
	let it = en(w, k, {
		down: (e) => de(e.x, !0),
		move: (e) => tt(e.x),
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
			ce.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && q.current === null && k && (it && e.pointerType === "touch" || de(dt(e, k).x, e.pointerType === "touch") && (q.current = e.pointerId, re(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === q.current && k && tt(dt(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === q.current) {
				if (q.current = null, k) {
					let { x: t, y: n } = dt(e, k);
					tt(t), rt(!0, t >= 0 && t <= k.offsetWidth && n >= 0 && n <= k.offsetHeight);
				} else rt(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === q.current && (q.current = null, e.isTrusted || ce.mark(), rt(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === q.current && (q.current = null, rt(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !K || (X(), K.press(0, performance.now()), ue());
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
function t_({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = 1, weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": C, onPointerDown: w, onPointerMove: T, onPointerUp: E, onPointerCancel: D, onLostPointerCapture: k, ...M }) {
	let F = oe(), I = se(), R = d(() => ({
		min: i,
		max: a,
		step: o
	}), [
		i,
		a,
		o
	]), z = L(), [ee, te] = et(e, j(t ?? i, R), (e) => {
		n?.(e), e === i || e === a ? z?.("boundary") : o > 0 && z?.("detent");
	}), B = j(ee, R), ne = A(B, R), [V, U] = p(null), W = Z(U, y), ie = f(null), G = f(null), { fixed: K, knob: q, setKnob: ce, size: J, setSize: ue } = lg(F, {
		width: 37,
		height: 24
	}), Y = f(1), X = f(null), de = f(null), { ref: tt, surface: rt, element: it } = le({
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
	}), at = K ? q : it, ot = d(() => I?.createSliderMachine({ reducedMotion: ae }), [I]), st = f(null), ct = f(null), Q = f(0), $ = f(B);
	H(() => {
		$.current = B;
	}, [$, B]);
	let tn = f({
		face: NaN,
		position: null,
		pull: 0
	}), nn = f(0), rn = nt(rt, "thumb", (e, t, n) => {
		if (!ot || !I || K && !at) return {
			shapes: [],
			moving: !1
		};
		let r = nn.current || (K ? Math.max(0, n.size.width - J.width) : 0), i = A($.current, R) * r, a = ot.advance(t, e, i, Q.current, J, r), o = r > 0 && (ot.pressed || a.moving) ? Math.max(0, Math.min(1, a.position / r)) : null;
		if (K && F && at) {
			let t = o ?? ne, n = Y.current, s = J.width / 2, c = r + J.width, l = Math.abs(a.pull) * I.slider.stretch, u = (e) => {
				let t = Math.abs(e), r = 1 - t / I.slider.pullLimit * I.slider.trackSqueeze;
				return e ? `translate3d(${n * e * I.slider.drift}px,0,0) scale(${1 + t * I.slider.stretch / c},${r})` : "";
			}, d = (e, t) => n * (e * r + t * (I.slider.drift + I.slider.stretch / 2)), f = a.moving && !ot.pressed && r > 0 ? tr(`${ot.revision}:${i}:${Q.current}:${r}`, () => dn(ot, (t, n) => ot.advance(t, e + n * 1e3, i, Q.current, J, r))) : void 0;
			if (X.current && (f || a.pull !== tn.current.pull) && F.glide(X.current, { transform: u(a.pull) }, f?.plan((e) => ({ transform: u(e.pull) }))), de.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + l, s, t);
				de.current.style.transform = `scaleX(${e / (c + l)})`;
			}
			let p = 1 - a.progress;
			G.current && (f || p !== tn.current.face) && F.glide(G.current, { opacity: String(p) }, f?.plan((e) => ({ opacity: String(1 - e.progress) }))), tn.current = {
				position: o,
				face: p,
				pull: a.pull
			};
			let m = n === 1 ? 0 : r, h = d(t, a.pull), g = I.thumbShapes(J, a, !1, "slider");
			return {
				shapes: dg(F, at, J, g, m, h, f?.plan((e) => ({ transform: ug(J, I.thumbShapes(J, e, !1, "slider"), d(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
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
		return lt(G.current, n.size, c), {
			shapes: c,
			moving: a.moving
		};
	}, "still", { movesLayout: !K });
	H(() => {
		let e = ie.current;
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
		$.current = e, te(e);
	}, on = (e) => {
		if (l || !V || !ie.current || !at || ct.current) return !1;
		let t = ut(ie.current, V);
		if (t.width <= 0) return !1;
		let n = getComputedStyle(V).direction === "rtl";
		Y.current = n ? -1 : 1;
		let r = ut(G.current ?? at, V), i = Math.abs(e - r.x - r.width / 2) <= Math.max(24, r.width / 2), a = n ? t.x + t.width - e : e - t.x, o = t.width + J.width, c = Math.min(1, Math.max(0, s <= 0 ? a / t.width : (a + J.width / 2) / o)), u = i ? tn.current.position ?? ne : c, d = s !== void 0 && Number.isFinite(s) && s <= 0 ? t.width : o;
		return ct.current = {
			x: e,
			fraction: u,
			width: n ? -d : d,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, at.focus({
			preventScroll: !0,
			focusVisible: !1
		}), ot?.press(performance.now(), n, !1, s, !i), i || an(O(c, 1, R)), rn(), !0;
	}, sn = (e) => {
		let t = ct.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		Q.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), an(O(i, 1, R)), rn();
	}, cn = (e) => {
		if (!ct.current) return;
		let t = ct.current, n = performance.now();
		if (e && ot && t.speed !== null && n - t.time < 50) {
			let e = ot.project(t.velocity, nn.current, Math.abs(t.width));
			e !== null && an(O(e, 1, R));
		}
		st.current = null, ct.current = null, Q.current = 0, ot?.release(n), e && r?.($.current), rn();
	};
	H(() => {
		l && cn(!1);
	}, [l]);
	let ln = en(F, V, {
		down: (e) => on(e.x),
		move: (e) => sn(e.x),
		up: cn
	}, !l), un = (e) => {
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
		ref: W,
		style: {
			...b,
			"--lg-slider-fraction": K ? void 0 : ne,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			w?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && st.current === null && V && (ln && e.pointerType === "touch" || on(dt(e, V).x) && (st.current = e.pointerId, re(V, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			T?.(e), e.pointerId === st.current && V && sn(dt(e, V).x);
		},
		onPointerUp: (e) => {
			E?.(e), e.pointerId === st.current && (V && s <= 0 && sn(dt(e, V).x), cn(!0));
		},
		onPointerCancel: (e) => {
			D?.(e), e.pointerId === st.current && cn(!1);
		},
		onLostPointerCapture: (e) => {
			k?.(e), e.pointerId === st.current && cn(!1);
		},
		children: [
			/* @__PURE__ */ N("div", {
				ref: X,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ N("div", {
					ref: de,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (a - i) / o <= 40 && /* @__PURE__ */ N("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((a - i) / o) + 1 }, (e, t) => /* @__PURE__ */ N("span", {}, t))
			}),
			/* @__PURE__ */ P("div", {
				ref: ie,
				"data-lg-slider-rail": "",
				children: [K && /* @__PURE__ */ N("div", {
					ref: tt,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ N("div", {
					ref: K ? ce : tt,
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
					onKeyDown: un,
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
var n_ = "[data-lg-toolbar-item]", r_ = {
	shapes: [],
	moving: !1
}, i_ = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function a_(e, t, n) {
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
function o_(e, t) {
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
function s_({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerOver: u, onPointerLeave: d, onFocus: m, onBlur: h, ...g }) {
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
	}), b = Z(_, s), x = o === "vertical", S = f(null), C = nt(v, "clusters", (e, t, n) => {
		let i = S.current;
		return i ? {
			shapes: a_(n.element, i, x).map((e) => ({
				role: "body",
				rect: e,
				radii: o_(r, e),
				lift: 0,
				magnify: 1,
				alpha: 1,
				merge: 0,
				tint: null,
				light: 0
			})),
			moving: !1
		} : r_;
	}, "layout");
	H(() => {
		if (!y) return;
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => C()) : null, t = () => {
			let t = function(e) {
				return [...e.querySelectorAll(i_)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(n_);
		return t && y.contains(t) && !t.matches(":disabled") ? t : null;
	}, k = (e) => {
		if (e.defaultPrevented || !y) return;
		let t = [...y.querySelectorAll(n_)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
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
			children: [/* @__PURE__ */ N(rg, { target: w ?? E }), c]
		})
	});
}
function c_({ type: e = "button", ...t }) {
	return /* @__PURE__ */ N(ar, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function l_(e) {
	return /* @__PURE__ */ N("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function u_({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ N("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var d_ = {
	progress: .002,
	speed: .03
}, e1 = 250, t1 = 2, n1 = 1e3 / 60, r1 = (e, t, n) => e + (t - e) * n;
function i1(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = r1(0, i.x, a), l = r1(0, t.width - i.width, a), u = i.x + i.width / 2, d = r1(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: r1(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function a1(e, t, n) {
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
function o1(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function s1(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => r1(a, o, e);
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
function c1(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? r1(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var l1 = (e) => !!e && !e.error && !ae();
function u1(e, t, n, r) {
	let i = oe(), a = se(), [o, s] = p(t), c = f(null), l = f(x(Number(t))), u = f([]), d = f([]), g = o !== t && !!a && l1(i);
	return H(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!g || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], E(f, p), s(t);
			return;
		}
		s(null);
		let { compact: _, left: v, scale: x, canvas: S } = a1(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], D = Math.max(0, w.findIndex((e) => e.dataset.value === n)), O = u.current = w.map((e, t) => {
			let n = ut(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = v - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = o1(i + n.x + n.width / 2, i + _.x + _.width / 2, S, x, C);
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
		let A = s1(O), j = (e) => {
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
		let M = k.at(-1), N = Array.from({ length: t1 }, (e, t) => c1(k, M.at - (t1 - t) * n1)), P = i.controllers ? b(i, A, [...N, ...h(f)]) : null;
		P || j(k[0].progress);
		let F = !1, I = !1;
		if (c.current = (e, n, r, o, c) => {
			if (P && !F) {
				F = !0;
				let e = o - c * 1e3;
				M.frame === 0 && (M.at = e), P.startAt(e - t1 * n1 + y.latencyMs);
			}
			if (T(f, c), Math.abs(f.value - p) < d_.progress && Math.abs(f.velocity) < d_.speed && E(f, p), (P || k.at(-1).progress !== f.value) && k.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), P) for (; k[1] && o - k[1].at > t1 * n1;) k.shift();
			let l = f.active || !P && k.length > 1;
			return !l && !I && (I = !0, s(t)), {
				shapes: i1(e, n, r, D, _, f.value),
				moving: l
			};
		}, i.requestFrame(), P) return P.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; k[1] && (k[1].frame <= n || t - k[1].at > e1);) k.shift(), r = !0;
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
var d1 = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function e0({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ N(t0, {
		...t,
		search: e
	}) : /* @__PURE__ */ N(n0, { ...t });
}
function t0({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = et(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = et(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = et(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ P("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ N(n0, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ N(cr, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ N(eg, {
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
function n0({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = Z(_, g.ref), [y, b] = et(l, u, (e) => {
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = u1(_, E, T?.props.value, d1), k = E && !D, [A, j] = p(E);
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
	}, [E, A]), /* @__PURE__ */ N(sg, {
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
			...k ? { width: d1 } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function r0({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ P(cg, {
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
var i0 = n(null), a0 = (e) => {
	let t = o(i0);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function o0({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = et(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : s0(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ N(id, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ P(i0, {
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
function s0(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === u0 && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : s0(t.children, n);
	}), r;
}
function c0({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, disabled: c, children: l, ...u }) {
	let d = rd("GlassSelectTrigger"), f = a0("GlassSelectTrigger"), p = Z(d.trigger, a), m = f.value === null, h = c ?? f.disabled, g = u["aria-invalid"], _ = g !== void 0 && g !== !1 && g !== "false", v = n ?? (f.invalid || _), y = m ? r : f.selected?.icon ?? r, b = m ? e ?? f.placeholder : f.selected?.label, x = /* @__PURE__ */ P("span", {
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
	return /* @__PURE__ */ P(ir, {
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
function l0({ radius: e = 28, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ N(tp, {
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
function u0({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = rd("GlassSelectOption"), d = or(t, "row"), p = a0("GlassSelectOption"), m = f(null), h = Z(m, c), g = p.value === e;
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
var d0 = n(void 0);
function ev(e) {
	let t = c();
	return /* @__PURE__ */ N(d0, {
		value: t,
		children: /* @__PURE__ */ N("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function tv(e) {
	let t = o(d0);
	return /* @__PURE__ */ N("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var nv = sp, rv = (e) => e * e * (3 - 2 * e), iv = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), av = (e) => Math.max(0, Math.min(1, e)), ov = (e) => (e % 360 + 360) % 360;
function sv(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * rv(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var cv = /^#?([\da-f]{6})$/i;
function lv(e) {
	let t = cv.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + iv(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function uv({ h: e, s: t, v: n }) {
	return `#${sv(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function dv() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function ey(e, t = dv) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = av(r - c + .5);
			if (!l) continue;
			let [u, d, f] = sv(ov(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function ty(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await ey(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var ny = 16, ry = /* @__PURE__ */ new Map();
function iy(e) {
	let t = ry.get(e);
	if (t) return t;
	if (ry.size >= ny) {
		let e = ry.entries().next().value;
		e && (ry.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = ty(e)).catch(() => ry.delete(e)), ry.set(e, t), t;
}
var ay = 14, oy = 60, sy = 12, cy = 1.1, ly = {
	dampingRatio: .62,
	response: .3
}, uy = {
	dampingRatio: 1,
	response: .22
};
function dy({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: h, ref: g, ..._ }) {
	let v = se(), y = oe(), [b, C] = p(() => lv(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), w = uv(b), [D, O] = p(e);
	if (e !== D) {
		O(e);
		let t = e === void 0 ? void 0 : lv(e);
		t && uv(t) !== w && C({
			h: t.s && t.v ? t.h : b.h,
			s: t.v ? t.s : b.s,
			v: t.v
		});
	}
	let k = f(b);
	H(() => {
		k.current = b;
	}, [b]);
	let [A, j] = p(null), [M, F] = p(), { ref: I, surface: L, element: R } = le({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: oy * cy,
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
		return iy(Math.round(i * t)).then((t) => e && F(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let z = f(x()), ee = f(x()), te = f(null), B = A === null ? 0 : A === "touch" ? cy : 1, ne = f(null), V = f(null), U = nt(L, "lens", (e, t) => {
		let n = z.current, r = ee.current;
		ae() ? (E(n, B), E(r, 0)) : (n.target !== B && m(n, B, B ? ly : uy), !B && r.target !== 0 && m(r, 0, ly));
		let a = T(n, t), o = T(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = k.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * k.current.s * (i / 2), d = i / 2 + Math.sin(l) * k.current.s * (i / 2), f = y?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = y?.controllers && a ? tr(`${B}:${f}`, () => er([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, h = (e) => ({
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
		let _ = ay + 46 * s, b = ee.current.value * c, x = Math.cos(l) * b, S = Math.sin(l) * b, C = _ + Math.abs(x), w = _ + Math.abs(S), D = {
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
	let W = (e) => {
		let t = uv(k.current);
		k.current = e, C(e);
		let r = uv(e);
		r !== t && n?.(r);
	}, ie = () => r?.(uv(k.current)), G = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		m(ee.current, S(a, sy), ly), U(), W({
			h: ov(Math.atan2(r, n) * 180 / Math.PI),
			s: av(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, K = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && G({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, q = en(y, R, {
		down(e) {
			return o || te.current !== null || !R ? !1 : (R.focus({
				preventScroll: !0,
				focusVisible: !1
			}), j("touch"), G(e), !0);
		},
		move: G,
		up(e) {
			j(null), e && ie();
		}
	}, !o), ce = (e) => {
		te.current === e.pointerId && (te.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), j(null), e.type === "pointerup" && ie());
	}, J = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = k.current, i = e.key === "ArrowRight" ? {
			h: ov(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: ov(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: av(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: av(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), A === null && j("key"), W(i));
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
				onPointerUp: ce,
				onPointerCancel: ce,
				onLostPointerCapture: ce,
				onKeyDown: o ? void 0 : J,
				onKeyUp: () => {
					A === "key" && (j(null), ie());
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
var e2 = [.5, 1];
function t2(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function n2({ detents: e = e2, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o = 30, children: s, style: c, ...l }) {
	let u = tl("GlassSheetPopup"), d = oe(), h = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : e2;
	}(e), g = L(), [_, v] = et(t, n ?? h[0], (e) => {
		r?.(e), g?.("detent");
	}), y = t2(h, _), [b, S] = p(y), [C, w] = p(!1), D = f(x(y)), O = f(null);
	H(() => {
		let e = D.current;
		if (u.open && C) return;
		if (!u.open || ae()) {
			O.current = null, w(!1), E(e, y), S(y);
			return;
		}
		if (e.value === y) return;
		m(e, y, cs);
		let t = performance.now();
		return tn(d, (n) => {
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
	};
	return /* @__PURE__ */ P(il, {
		...l,
		placement: "bottom",
		width: a,
		radius: o,
		"data-lg-sheet": "",
		style: {
			...c,
			height: b * 100 + "%",
			"--lg-sheet-opacity": Math.max(0, 2 * b - 1)
		},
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
					available: t.offsetHeight / b
				}, E(D.current, b), w(!0));
			},
			onPointerMove: (e) => {
				if (O.current?.id !== e.pointerId) return;
				let t = k(e.clientY);
				E(D.current, t), S(t);
			},
			onPointerUp: (e) => {
				O.current?.id === e.pointerId && (v(t2(h, k(e.clientY))), A(e));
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
function r2({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = et(i, a ?? "", o);
	return /* @__PURE__ */ P(cr, {
		as: "nav",
		radius: 24,
		floating: !0,
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ N("div", {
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
					let t = /* @__PURE__ */ P(M, { children: [e.icon && /* @__PURE__ */ N("span", {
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
function i2({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = L(), [f, p] = et(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = u(f), h = Number.isFinite(a) && a > 0 ? a : 1, g = (e, t) => {
		o || p(u(Number((m + h * e * (t ? 10 : 1)).toPrecision(15))));
	};
	return /* @__PURE__ */ N(cr, {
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
function a2(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function o2({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = Z(c, o);
	return H(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? a2(e), n = () => {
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
// src/react/date-picker.tsx
function s2({ type: e = "date", onChange: t, onValueChange: n, ...r }) {
	let i = L();
	return /* @__PURE__ */ N("input", {
		...r,
		type: e,
		"data-lg-date": "",
		onChange: (e) => {
			t?.(e), e.defaultPrevented || (n?.(e.currentTarget.value), i?.("selection"));
		}
	});
}
// src/react/notification.tsx
function c2({ title: e, icon: t, action: n, onDismiss: r, dismissLabel: i = "Dismiss", children: a, ...o }) {
	return /* @__PURE__ */ P(cr, {
		floating: !0,
		enter: !0,
		adaptive: !1,
		radius: 22,
		...o,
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
			n && /* @__PURE__ */ N(ar, {
				type: "button",
				onClick: n.onClick,
				children: n.label
			}),
			r && /* @__PURE__ */ N(ar, {
				type: "button",
				"aria-label": i,
				onClick: r,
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
function l2({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [s, l] = et(t, n, r), u = c();
	return e.length ? /* @__PURE__ */ P("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ N("div", {
			id: u,
			children: (s ? e : e.slice(0, 1)).map((e) => /* @__PURE__ */ N(c2, { ...e }, e.id))
		}), e.length > 1 && /* @__PURE__ */ N(ir, {
			type: "button",
			"aria-expanded": s,
			"aria-controls": u,
			onClick: () => l(!s),
			children: s ? a : i(e.length - 1)
		})]
	}) : null;
}
// src/react/form-controls.tsx
function u2({ type: e = "text", onChange: t, onValueChange: n, ...r }) {
	return /* @__PURE__ */ N("input", {
		...r,
		type: e,
		"data-lg-text": "",
		onChange: (e) => {
			t?.(e), e.defaultPrevented || n?.(e.currentTarget.value);
		}
	});
}
function d2({ options: e, ...t }) {
	let n = c();
	return /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N(u2, {
		...t,
		list: n
	}), /* @__PURE__ */ N("datalist", {
		id: n,
		children: [...new Set(e)].map((e) => /* @__PURE__ */ N("option", { value: e }, e))
	})] });
}
function e4({ type: e, children: t, onChange: n, onCheckedChange: r, ...i }) {
	let a = L();
	return /* @__PURE__ */ P("label", {
		"data-lg-choice": "",
		children: [/* @__PURE__ */ N("input", {
			...i,
			type: e,
			onChange: (t) => {
				n?.(t), t.defaultPrevented || (r?.(t.currentTarget.checked), a?.(e === "radio" ? "selection" : "toggle"));
			}
		}), t]
	});
}
function t4(e) {
	return /* @__PURE__ */ N(e4, {
		...e,
		type: "checkbox"
	});
}
function n4(e) {
	return /* @__PURE__ */ N(e4, {
		...e,
		type: "radio"
	});
}
function r4({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = L(), [o, s] = et(e, t, n);
	return /* @__PURE__ */ N(ir, {
		...i,
		"data-lg-toggle": "",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
function i4(e) {
	return /* @__PURE__ */ N("progress", {
		...e,
		"data-lg-progress": ""
	});
}
function a4(e) {
	return /* @__PURE__ */ N("meter", {
		...e,
		"data-lg-gauge": ""
	});
}
function o4(e) {
	return /* @__PURE__ */ N("span", {
		role: "status",
		"aria-label": "Loading",
		...e,
		"data-lg-activity": "",
		children: /* @__PURE__ */ N("svg", {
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
			].map((e, t) => /* @__PURE__ */ N("path", {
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
export { eh as GlassActionSheet, ah as GlassActionSheetAction, rh as GlassActionSheetDescription, ih as GlassActionSheetPopup, nh as GlassActionSheetTitle, th as GlassActionSheetTrigger, o4 as GlassActivityIndicator, ir as GlassButton, is as GlassCallout, t4 as GlassCheckbox, dy as GlassColorPicker, d2 as GlassComboBox, tg as GlassComposer, ad as GlassContextMenu, ud as GlassContextMenuTrigger, s2 as GlassDatePicker, nl as GlassDialog, nl as GlassSheet, ll as GlassDialogAction, cl as GlassDialogActions, ul as GlassDialogClose, ul as GlassSheetClose, sl as GlassDialogDescription, il as GlassDialogPopup, ol as GlassDialogTitle, ol as GlassSheetTitle, rl as GlassDialogTrigger, rl as GlassSheetTrigger, a4 as GlassGauge, ri as GlassGroup, rg as GlassHighlight, id as GlassMenu, ap as GlassMenuActions, op as GlassMenuHeading, ip as GlassMenuItem, df as GlassMenuPopup, sp as GlassMenuSeparator, cp as GlassMenuSubmenu, up as GlassMenuSubmenuPopup, lp as GlassMenuSubmenuTrigger, od as GlassMenuTrigger, oi as GlassMorph, o2 as GlassNavigationBar, ng as GlassNotice, c2 as GlassNotification, l2 as GlassNotificationStack, ci as GlassPageControl, om as GlassPopover, cm as GlassPopoverClose, um as GlassPopoverPopup, lm as GlassPopoverTitle, sm as GlassPopoverTrigger, i4 as GlassProgress, n4 as GlassRadio, cn as GlassScene, eg as GlassSearchField, sg as GlassSegmented, cg as GlassSegmentedItem, o0 as GlassSelect, ev as GlassSelectGroup, tv as GlassSelectLabel, u0 as GlassSelectOption, l0 as GlassSelectPopup, nv as GlassSelectSeparator, c0 as GlassSelectTrigger, n2 as GlassSheetPopup, r2 as GlassSidebar, t_ as GlassSlider, i2 as GlassStepper, cr as GlassSurface, e_ as GlassSwitch, r0 as GlassTab, e0 as GlassTabBar, u2 as GlassTextField, r4 as GlassToggleButton, s_ as GlassToolbar, c_ as GlassToolbarButton, l_ as GlassToolbarSeparator, u_ as GlassToolbarSpacer, on as preloadGlassEngine, L as useGlassHaptic, oe as useGlassScene, le as useGlassSurface, q as useGlassSurfaceContext, ce as useGlassTelemetry, X as useGlassTone, K as useHasGlassScene, R as vibrationFeedback };
