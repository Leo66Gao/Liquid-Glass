"use client";
import { Children as e, cloneElement as t, createContext as n, createElement as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useId as c, useInsertionEffect as l, useLayoutEffect as u, useMemo as d, useRef as f, useState as p, useSyncExternalStore as m } from "react";
import { F as h, H as g, I as _, L as v, M as y, N as b, O as x, _ as S, a as C, b as w, d as T, i as E, j as D, k as O, n as k, o as A, p as j, r as M, s as N, t as P, y as F, z as I } from "./range-DpTvqxvj.js";
import { Fragment as L, jsx as R, jsxs as z } from "react/jsx-runtime";
import { createPortal as B } from "react-dom";
// src/react/haptics.ts
var V = n(void 0), H = () => o(V);
function ee(e) {
	return (t) => {
		let n = e[t];
		if (!(!n || !Number.isFinite(n) || n < 0 || typeof navigator > "u") && typeof navigator.vibrate == "function") try {
			navigator.vibrate(n);
		} catch {}
	};
}
// src/react/hooks.ts
var te = n(null), U = n(null), ne = n(null), W = n(null), G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = typeof window < "u" ? u : s;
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
	n.addEventListener("pointerup", a, i), n.addEventListener("pointercancel", a, i), n.addEventListener("lostpointercapture", a, i), n.addEventListener("dragstart", (e) => e.preventDefault(), i), n.addEventListener("blur", o, { signal: r.signal }), n.addEventListener("keydown", (e) => {
		e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), o());
	}, i);
}
var ie = 500;
function ae() {
	let e = f(-1e400);
	return d(() => ({
		mark() {
			e.current = performance.now();
		},
		consume() {
			let t = performance.now() - e.current < ie;
			return e.current = -1e400, t;
		}
	}), []);
}
var J, oe = () => typeof matchMedia == "function" && (J === void 0 && (J = matchMedia("(prefers-reduced-motion: reduce)") ?? null), J?.matches ?? !1), Y = () => o(te) !== null, se = () => o(te)?.scene ?? null, ce = () => o(te)?.engine ?? null, le = () => o(ne);
function X() {
	let e = se(), [t, n] = p(null);
	return s(() => e?.telemetry.subscribe(n), [e]), t;
}
function ue(e) {
	let t = o(te), n = t?.scene ?? null, r = t?.fallback ?? null, i = o(W), [s, c] = p(null), [l, u] = p(null);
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
	let { radius: h, smoothing: g, material: _, tint: v, labelsInGlass: y, bleed: b, body: x, overhang: C, lensHeight: w, floating: T, solid: E, dim: D, shadowLift: O, appearance: k, adaptive: A, specular: j, steady: M } = e;
	return q(() => {
		if (r && s && x !== !1) return s.setAttribute("data-lg-fallback", ""), S(s, d.current), s.setAttribute("data-lg-appearance", k ?? r), () => {
			s.removeAttribute("data-lg-fallback"), s.removeAttribute("data-lg-appearance");
		};
	}, [
		r,
		s,
		k,
		x
	]), q(() => {
		if (!l) return;
		let e = m.current;
		m.current = null, e?.handle === l && Z(e.options, d.current) || l.update(d.current);
	}, [
		l,
		de(h),
		g,
		_,
		v,
		y,
		b,
		x,
		C,
		w,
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
var de = (e) => Array.isArray(e) ? e.join(",") : e, fe = [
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
function Z(e, t) {
	if (de(e.radius) !== de(t.radius)) return !1;
	for (let n of fe) if (!Object.is(e[n], t[n])) return !1;
	return !0;
}
function pe(e) {
	let t = o(ne), n = e === void 0 ? t : e, [r, i] = p(n?.tone ?? null);
	return s(() => (i(n?.tone ?? null), n?.onTone(i)), [n]), r;
}
function me(...e) {
	return a(he(...e), e);
}
function he(...e) {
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
function ge(e, t, n) {
	let [r, i] = p(t), o = e !== void 0, s = o ? e : r, c = f(s), l = f(n);
	return q(() => {
		c.current = s, l.current = n;
	}), [s, a((e) => {
		Object.is(e, c.current) || (c.current = e, o || i(e), l.current?.(e));
	}, [o])];
}
function _e(e, t, n, r, i) {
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
function et(e, t, n, r, i) {
	let s = o(te), c = s?.scene ?? null, l = s?.engine ?? null, u = i?.movesLayout ?? !1, d = i?.anchor, p = f(n);
	q(() => {
		p.current = n;
	});
	let m = f(null);
	return q(() => {
		if (!c || !l || !e) return;
		let n = e.element.ownerDocument, i, a = r === "layout" ? (e) => {
			let t = d ? G.get(d) : void 0, r = i !== t;
			return i = t, r || c.layoutChanged || it(e, n);
		} : r === "still" ? () => !1 : null, o = _e(e, t, () => p.current, l.sameShapes, a);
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
var tt = null, nt = NaN, rt = !1;
function it(e, t) {
	return (e !== nt || t !== tt) && (nt = e, tt = t, rt = typeof t.getAnimations == "function" && t.getAnimations().some((e) => e.playState === "running" && e.id !== "lg-panel")), rt;
}
var at = /* @__PURE__ */ new Map(), ot = () => {
	for (let [e, t] of at) e.style.inset !== t && (e.style.inset = t);
	at.clear();
};
function st(e, t, n, r = 0) {
	if (!e) return;
	let i = n[0]?.rect, a = i ? `${i.y + r}px ${t.width - i.x - i.width + r}px ${t.height - i.y - i.height + r}px ${i.x + r}px` : "0px";
	at.size === 0 && queueMicrotask(ot), at.set(e, a);
}
var ct = /* @__PURE__ */ new WeakMap();
function lt(e, t, n, r) {
	if (e && t && (ct.get(t) ?? !1) !== r) {
		ct.set(t, r);
		for (let e of n) e?.toggleAttribute("data-lg-ignore", !r);
		r && e.invalidate(t);
	}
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
function ft(e, t, n, r = !0, i = !0) {
	let a = f(n);
	q(() => {
		a.current = n;
	});
	let [o, s] = p(!1);
	return q(() => {
		if (!e || !t || !r) return;
		let n = () => i ? j(t) : void 0, o = e.createDragPad(t, {
			down: (e) => a.current.down(e),
			move: (e) => a.current.move(e),
			up: (e, t) => a.current.up(e, t)
		}, i);
		return o ? (t.setAttribute("data-lg-padded", ""), s(!0), () => {
			o.destroy(), t.removeAttribute("data-lg-padded"), s(!1);
		}) : n();
	}, [
		e,
		t,
		r,
		i
	]), o;
}
function $(e, t, n, r) {
	e ? e.glide(t, n, r) : n && g(t, n);
}
var pt = () => globalThis.matchMedia?.("(hover:hover) and (pointer:fine)")?.matches ?? !1, mt = (e) => e ? e.platform === "mac" : pt();
function ht(e, t, n = !1) {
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
function gt(e) {
	let t = f(e), n = f(void 0);
	return q(() => {
		t.current = e;
	}), s(() => () => clearTimeout(n.current), []), a(() => {
		clearTimeout(n.current), n.current = setTimeout(() => t.current(), 400);
	}, []);
}
// src/react/scene.tsx
var _t = null, en = null, tn = () => _t ??= Promise.all([
	import("./engine-pRW2rOkb.js"),
	import("./client-DMOk33Te.js").then((e) => (e.warmRenderWorker(), e)),
	import("./capture-CIJupR-f.js")
]).then(([e, t, n]) => (e.primeEngineModules(t.createRenderClient, n.createCapture), en = e), (e) => {
	throw _t = null, e;
}), nn = () => {
	typeof window < "u" && (en ? import("./client-DMOk33Te.js").then((e) => e.warmRenderWorker()) : tn()).catch(() => {});
};
function rn(e, t) {
	return Object.is(e.material, t.material) && Object.is(e.appearance, t.appearance) && Object.is(e.tintAmount, t.tintAmount) && Object.is(e.backdrop, t.backdrop) && Object.is(e.telemetry, t.telemetry) && Object.is(e.adaptive, t.adaptive) && Object.is(e.toneFlips, t.toneFlips) && Object.is(e.platform, t.platform) && Object.is(e.specular, t.specular);
}
function an({ captureRoot: e, captureClosest: t, material: n = "regular", onHaptic: r, appearance: i = "auto", tintAmount: a = "default", backdrop: o, telemetry: s = !1, adaptive: c = !0, toneFlips: u = "auto", platform: m = "auto", specular: h = !1, children: g, ref: _, ...v }) {
	let [y, b] = p(null), [x, S] = p(null), C = me(b, _), w = {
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
	let E = f(null);
	l(() => F(), []), q(() => {
		y && !en && y.setAttribute("data-lg-platform", m === "auto" ? pt() ? "mac" : "ios" : m);
	}, [y, m]), q(() => {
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
		return en ? i(en) : tn().then((e) => {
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
	q(() => {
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
		e?.scene === D && rn(e.options, t) || (D.configure(t), k(D.platform));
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
	let A = D ? null : i === "auto" ? typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : i, j = d(() => ({
		scene: D,
		engine: x?.engine ?? null,
		fallback: A,
		root: y
	}), [
		D,
		x,
		A,
		y,
		O
	]);
	return /* @__PURE__ */ R("div", {
		...v,
		ref: C,
		"data-lg-scene": "",
		"data-lg-scheme": i,
		children: /* @__PURE__ */ R(te, {
			value: j,
			children: /* @__PURE__ */ R(V, {
				value: r,
				children: g
			})
		})
	});
}
// src/react/modal.ts
var on = /* @__PURE__ */ new WeakMap(), sn = /* @__PURE__ */ new Set(), cn = n(!1);
function ln(e) {
	let t = o(te)?.scene ?? null;
	s(() => {
		if (!e || !t || t.platform !== "ios") return;
		let n = (e) => {
			let n = (on.get(t) ?? 0) + e;
			on.set(t, n), t.root.toggleAttribute("data-lg-behind", n > 0);
			for (let e of sn) e();
		};
		return n(1), () => n(-1);
	}, [e, t]);
}
var un = (e) => (sn.add(e), () => void sn.delete(e)), dn = 1.2, fn = I.tickMs / 1e3;
function pn(e, t) {
	let n = e.save(), r = [];
	try {
		for (let e = 1; e * fn <= dn; e += 1) {
			let n = t(fn, e * fn);
			if (r.push(n), !n.moving) break;
		}
	} finally {
		n();
	}
	return r;
}
var mn = (e, t) => pn({ save: () => b(e) }, (n) => {
	let r = !1;
	for (let t of e) r = v(t, n) || r;
	return {
		value: t(),
		moving: r
	};
});
function hn(e, t) {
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
function gn(e, t, n) {
	if (!t || !n) return "";
	let r = e.x + (e.width - t) / 2, i = e.y + (e.height - n) / 2;
	return !r && !i && t === e.width && n === e.height ? "" : `translate3d(${r}px,${i}px,0) scale(${e.width / t},${e.height / n})`;
}
function _n({ width: e, height: t }, n) {
	if (e <= 0 || t <= 0) return "";
	let r = (e) => n.map((t) => `${t / e * 100}%`).join(" ");
	return `${r(e)} / ${r(t)}`;
}
var er = "rgb(128 128 132 / .26)";
function tr({ specular: e, material: t, variant: n = "plain", tint: r, radius: i, labelsInGlass: s, bleed: c, appearance: l, adaptive: u, pressScale: p, ref: h, type: g = "button", children: _, onPointerDown: v, onPointerMove: y, onPointerUp: b, onPointerCancel: x, onLostPointerCapture: S, onKeyDown: C, onKeyUp: w, onBlur: T, ...E }) {
	let D = ce(), O = se(), k = o(W), A = function() {
		let e = o(te)?.scene ?? null, t = o(cn);
		return m(un, () => !!e && (on.get(e) ?? 0) > 0, () => !1) && !t;
	}(), j = n === "prominent" && t === "clear" && !mt(O), M = n === "prominent" && !j, N = r === void 0 && n === "prominent" ? j ? "var(--_lg-clear-main)" : "var(--lg-prominent-tint)" : r, { ref: P, surface: F, element: I } = ue({
		specular: e,
		radius: i,
		material: t,
		tint: A && N ? er : N,
		labelsInGlass: s,
		bleed: c,
		appearance: l,
		adaptive: u,
		overhang: D ? 11 + D.press.pullLimit * 1.8 : void 0,
		body: !0,
		floating: void 0,
		lensHeight: void 0
	}), L = me(P, h), B = d(() => D?.createPressMachine({
		scale: p,
		reducedMotion: oe
	}), [D, p]), V = f(null), H = f(!1), ee = f(null), U = f(null), ie = "data-lg-select-trigger" in E, ae = et(F, "press", (e, t, n) => {
		if (!B || !D) return {
			shapes: [],
			moving: !1
		};
		B.size(n.size.width, n.size.height);
		let r = B.advance(t), i = !r.moving && !B.pressed && r.light === 0 && !r.glow?.strength && r.scale === 1, a = i ? [] : D.pressShapes(r, n.radii), { width: o, height: c } = n.size, l = gn(r.body, o, c), u = O?.controllers && r.moving ? hn(B.revision, () => pn(B, (e) => B.advance(e))) : void 0;
		l ? G.set(n.element, r.body) : G.delete(n.element), u ? K.set(n.element, u) : K.delete(n.element);
		let d = u?.plan((e) => ({ transform: gn(e.body, o, c) })), f = s && !k;
		return ee.current && $(O, ee.current, { transform: f ? "" : l }, f ? void 0 : d), U.current && (ie || U.current.style.borderRadius || U.current.style.transform || n.element === n.element.ownerDocument.activeElement) && (U.current.style.borderRadius = l && a[0] ? _n(r.body, a[0].radii) : "", $(O, U.current, { transform: l }, d)), i && n.element.removeAttribute("data-lg-press"), {
			shapes: a,
			moving: r.moving
		};
	}, "still");
	q(() => () => {
		V.current = null, I?.removeAttribute("data-lg-press"), I && (G.delete(I), K.delete(I));
	}, [I, B]);
	let J = (e, t = !1) => {
		!E.disabled && B && (I?.setAttribute("data-lg-press", "held"), B.press(e, t), ae());
	}, Y = a(() => {
		V.current = null, B?.pressed && (I?.setAttribute("data-lg-press", "return"), B.release(), ae());
	}, [
		I,
		B,
		ae
	]);
	return q(() => {
		E.disabled && Y();
	}, [E.disabled, Y]), q(() => {
		if (!O?.controllers || !I || !B) return;
		let e = (e) => {
			let t = e.targetTouches[0];
			t && e.targetTouches.length === 1 && V.current !== null && (B.move(dt(t, I)), ae());
		};
		return I.addEventListener("touchmove", e, { passive: !0 }), () => I.removeEventListener("touchmove", e);
	}, [
		O,
		I,
		B,
		ae
	]), /* @__PURE__ */ R("button", {
		...E,
		type: g,
		ref: L,
		"data-lg-button": "",
		"data-lg-veiled": j || void 0,
		"data-lg-prominent": M && !A || void 0,
		"data-lg-colorless": A ? N ? "tint" : "" : void 0,
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.button !== 0 || V.current !== null || (V.current = e.pointerId, H.current = !1, re(e.currentTarget, e.pointerId), J(dt(e, e.currentTarget), e.pointerType === "mouse"));
		}, v),
		onPointerMove: Q((e) => {
			e.pointerId === V.current && I && B && (B.move(dt(e, I)), ae());
		}, y),
		onPointerUp: Q((e) => {
			if (e.pointerId !== V.current) return;
			let t = e.currentTarget.getBoundingClientRect();
			H.current = e.pointerType === "mouse" && t.width > 0 && (e.clientX < t.left || e.clientX >= t.right || e.clientY < t.top || e.clientY >= t.bottom), Y();
		}, b),
		onClickCapture: (e) => {
			H.current && e.detail > 0 ? (H.current = !1, e.preventDefault(), e.stopPropagation()) : E.onClickCapture?.(e);
		},
		onPointerCancel: Q((e) => {
			e.pointerId === V.current && Y();
		}, x),
		onLostPointerCapture: Q((e) => {
			e.pointerId === V.current && Y();
		}, S),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || J(void 0, rr());
		}, C),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && Y();
		}, w),
		onBlur: Q(() => {
			B?.pressed && Y();
		}, T),
		children: /* @__PURE__ */ z(ne, {
			value: F,
			children: [/* @__PURE__ */ R("span", {
				ref: ee,
				"data-lg-button-face": "",
				children: _
			}), /* @__PURE__ */ R("span", {
				ref: U,
				"data-lg-button-ring": "",
				"data-lg-select-ring": ie ? "" : void 0,
				"data-lg-ignore": "",
				"aria-hidden": "true"
			})]
		})
	});
}
function nr({ onPointerDown: e, disabled: t, ...n }) {
	let r = ir(t);
	return /* @__PURE__ */ R("button", {
		...n,
		disabled: t,
		onPointerDown: (t) => {
			e?.(t), r(t);
		}
	});
}
var rr = () => globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? !1;
function ir(e = !1, t = "action", n = null) {
	let r = se(), i = ce(), a = f(null), o = f(null), s = f(null);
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
		if (c.defaultPrevented || c.button !== 0 || e || s.current || !r || !i || oe()) return;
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
			reducedMotion: oe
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
			let i = f.advance(t), a = gn(i.body, h, g);
			return S ? r.glide(u, { transform: a }, i.moving ? hn(f.revision, () => pn(f, (e) => f.advance(e))).plan((e) => ({ transform: gn(e.body, h, g) })) : void 0) : a && u.style.getPropertyValue("--_lg-action-transform") !== a ? u.style.setProperty("--_lg-action-transform", a) : a || u.style.removeProperty("--_lg-action-transform"), n && i.glow && n.setShapes(i.glow.strength ? [T("body", {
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
function ar(e, t) {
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
function or(e) {
	let n = o(W), { enter: a, material: s, tint: c, radius: l, smoothing: u, labelsInGlass: d, bleed: f, floating: p, appearance: m, adaptive: h, specular: g, render: _, as: v, children: y, ref: b, ...x } = e, { ref: S, surface: C } = ue({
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
	}), w = _ && i(_) ? _ : null, T = w?.type ?? v, E = T === "button" || T === "a" || x.role === "button" || w?.props.role === "button" || !!x.onClick || !!w?.props.onClick || "data-lg-stepper" in x, D = ir(!E || !!w?.props.disabled || !!x.disabled, "surface", C);
	if (E) {
		let e = x.onPointerDown;
		x.onPointerDown = (t) => {
			e?.(t), D(t);
		}, x["data-lg-flex"] = "";
	}
	a && !n && (x["data-lg-enter"] = "");
	let O = me(S, b, w?.props.ref), k = /* @__PURE__ */ R(ne, {
		value: C,
		children: y
	});
	return w ? t(w, {
		...ar(w.props, x),
		ref: O
	}, k) : r(v ?? "div", {
		...x,
		ref: O
	}, k);
}
// src/react/group.tsx
var sr = 24 / 7.33, cr = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap();
function ur(e, t) {
	let n = e.closest("[data-lg-piece]"), r = n && lr.get(n);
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
function dr(e) {
	let t = e.element.offsetWidth, n = e.element.offsetHeight;
	return (t !== e.size.width || n !== e.size.height) && (e.size = {
		width: t,
		height: n
	}, e.radii = null), e.size;
}
function fr(e, t) {
	let n = ut(e.element, t), { x: r, y: i } = e.held;
	return r || i ? {
		...n,
		x: n.x - r,
		y: n.y - i
	} : n;
}
var pr = (e, t) => e.size === t.size && [...e].every(([e, { x: n, y: r }]) => {
	let i = t.get(e);
	return i !== void 0 && i.x === n && i.y === r;
}), mr = 0;
function hr({ material: e, tint: t, appearance: n, floating: r, spacing: i = 7.33, labelsInGlass: s = !1, liftable: c, adaptive: l, ref: u, children: p, ...m }) {
	let h = o(te), g = h?.engine ?? null, _ = h?.scene ?? null, v = f(/* @__PURE__ */ new Map()), y = f({
		surface: null,
		element: null
	}), b = f(0), x = f(/* @__PURE__ */ new Map()), S = f([]), C = !("data-lg-morph" in m), w = () => {
		let e = 0, t = 0;
		for (let n of v.current.values()) e = Math.max(e, n.options.overhang ?? 0), t = Math.max(t, n.options.lensHeight ?? 0);
		return {
			overhang: Math.max(e + 2, b.current),
			lensHeight: t
		};
	}, T = () => {
		let r = (e) => {
			for (let t of v.current.values()) if (t.options[e] !== void 0 && t.options[e] !== null) return t.options[e];
		};
		return {
			material: e ?? r("material"),
			tint: t ?? r("tint") ?? null,
			appearance: n ?? r("appearance"),
			specular: r("specular")
		};
	}, { ref: E, surface: D, element: O } = ue({
		body: !1,
		...T(),
		floating: r,
		liftable: c,
		adaptive: l,
		labelsInGlass: s,
		roomy: C,
		...w(),
		radius: void 0,
		smoothing: void 0,
		bleed: void 0
	});
	y.current = {
		surface: D,
		element: O
	};
	let k = me(E, u), A = a((e) => {
		let t = dr(e);
		if (!g) return [
			0,
			0,
			0,
			0
		];
		if (e.options.radius !== void 0 && e.options.radius !== null) return e.radii ??= g.resolveRadii(e.options.radius, t), e.radii;
		let n = e.style ??= getComputedStyle(e.element), r = `${n.borderTopLeftRadius}|${n.borderTopRightRadius}|${n.borderBottomRightRadius}|${n.borderBottomLeftRadius}`;
		return e.radii && e.radiiKey === r || (e.radiiKey = r, e.radii = g.computedRadii(n, t.width, t.height)), e.radii;
	}, [g]), j = a(() => {
		let e = y.current.element;
		if (!e) return [];
		let t = Math.max(0, i) * sr * (cr.get(e) ?? 1), n = [], r = e.hasAttribute("data-lg-morph"), a = !r;
		x.current = /* @__PURE__ */ new Map();
		for (let o of v.current.values()) {
			if (!o.element.isConnected || o.element.hasAttribute("data-lg-hidden")) continue;
			let s = r ? ur(o.element, e) : fr(o, e), c = r ? s.width / (o.element.offsetWidth || 1) : 1;
			if (c <= .001) continue;
			x.current.set(o.id, {
				x: s.x + s.width / 2,
				y: s.y + s.height / 2
			});
			let l = [...o.layers.values()].flat(), u = !o.element.hasAttribute("data-lg-group-shaped");
			(o.options.body ?? !0) && u && !l.some((e) => e.role === "body") && l.unshift({
				role: "body",
				rect: {
					x: 0,
					y: 0,
					width: s.width / c,
					height: s.height / c
				},
				radii: A(o),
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
		for (let t of v.current.values()) {
			if (!t.element.hasAttribute("data-lg-group-shaped")) continue;
			let n = fr(t, e), r = Math.max(n.width, n.height) / 3;
			o = Math.max(o, -n.x + r, -n.y + r, n.x + n.width - s + r, n.y + n.height - c + r);
		}
		for (let e of n) o = Math.max(o, -e.rect.x, -e.rect.y, e.rect.x + e.rect.width - s, e.rect.y + e.rect.height - c);
		let l = n.length > 1 ? t / 4 : 0, u = Math.ceil((o + l + 4) / 32) * 32;
		return u > b.current && (b.current = u, y.current.surface?.update(w())), n;
	}, [A, i]), M = a(() => {
		let e = y.current.element, t = e?.firstElementChild;
		if (!_ || _.controllers || !(t instanceof HTMLCanvasElement) || e.hasAttribute("data-lg-morph")) return !1;
		let { next: n, shown: r } = _.frameOf(e), i = {
			x: e.offsetLeft,
			y: e.offsetTop
		}, a = S.current;
		for (a.at(-1)?.frame === n && a.pop(), a.push({
			frame: n,
			host: i,
			at: x.current
		}); a[1] && a[1].frame <= r;) a.shift();
		let o = r < 0 || t.style.objectFit !== "cover" ? null : a[0], s = devicePixelRatio || 1, c = (e) => Math.round(e * s) / s, l = o ? {
			x: o.host.x - i.x,
			y: o.host.y - i.y
		} : {
			x: 0,
			y: 0
		}, u = c(l.x) || c(l.y) ? `${c(l.x)}px ${c(l.y)}px` : "";
		t.style.translate !== u && (t.style.translate = u);
		for (let [e, t] of x.current) {
			let n = o?.at.get(e), r = n ? l.x + n.x - t.x : 0, i = n ? l.y + n.y - t.y : 0, a = v.current.get(e);
			if (!a) continue;
			let s = `${c(r)}px ${c(i)}px`, u = c(r) || c(i) ? s : "";
			a.element.style.translate === a.heldAs && (u !== a.heldAs && (a.element.style.translate = u, a.heldAs = a.element.style.translate), a.held = {
				x: c(r),
				y: c(i)
			});
		}
		return r >= 0 && !(pr(x.current, a[0].at) && !l.x && !l.y);
	}, [_]), N = et(D, "members", () => ({
		shapes: j(),
		moving: M()
	}), "layout");
	q(() => C ? _?.onShown(() => void (S.current.length && M())) : void 0, [
		_,
		C,
		M
	]);
	let P = a(() => {
		y.current.surface?.setShapes(j(), "members"), N();
	}, [j, N]), F = d(() => ({ join(e, t) {
		let n = {
			id: mr += 1,
			element: e,
			options: t,
			layers: /* @__PURE__ */ new Map(),
			size: {
				width: 0,
				height: 0
			},
			style: null,
			radiiKey: "",
			radii: null,
			held: {
				x: 0,
				y: 0
			},
			heldAs: ""
		};
		return v.current.set(n.id, n), {
			id: -n.id,
			element: e,
			get size() {
				return dr(n);
			},
			get radii() {
				return A(n);
			},
			get smoothing() {
				return y.current.surface?.smoothing ?? 1;
			},
			get tone() {
				return y.current.surface?.tone ?? t.appearance ?? "light";
			},
			onTone(e) {
				return y.current.surface?.onTone(e) ?? (() => {});
			},
			setShapes(e, t = "default") {
				n.layers.set(t, e), P();
			},
			update(e) {
				n.options = {
					...n.options,
					...e
				}, n.radii = null, y.current.surface?.update({
					...w(),
					...T()
				}), P();
			},
			remove() {
				v.current.delete(n.id), n.heldAs && n.element.style.translate === n.heldAs && (n.element.style.translate = ""), P();
			}
		};
	} }), [P, A]);
	return /* @__PURE__ */ R("div", {
		"data-lg-group": "",
		...m,
		ref: k,
		children: /* @__PURE__ */ R(ne, {
			value: D,
			children: /* @__PURE__ */ R(W, {
				value: F,
				children: p
			})
		})
	});
}
// src/react/transition.ts
function gr(e, t, n, { enabled: r = !0, onRest: i, openResponse: a = .38, openDamping: o = .82, closeResponse: s = .28, closeDamping: c = .94, waitForGlass: l, movesLayout: u = !0 } = {}) {
	let d = se(), p = f(D(Number(t))), m = f(n), g = f(i);
	return q(() => {
		m.current = n, g.current = i;
	}), q(() => {
		let t = p.current, n = Number(e);
		if (!r) {
			h(t, n);
			return;
		}
		if (oe() || !t.active && t.value === n) {
			h(t, n), m.current(n), g.current?.();
			return;
		}
		_(t, n, {
			dampingRatio: e ? o : c,
			response: e ? a : s
		});
		let i = performance.now(), f = i, y = () => d?.controllers ? hn(i, () => mn([t], () => t.value).map((e) => e.value)) : void 0;
		return m.current(t.value, y()), ht(d, (n) => {
			let r = l?.current;
			if (e && r?.hasAttribute("data-lg-surface") && !r.matches("[data-lg-entered],[data-lg-fallback]")) return f = n, !0;
			let i = v(t, Math.max(0, n - f) / 1e3);
			return f = Math.max(f, n), m.current(t.value, i ? y() : void 0), i || g.current?.(), i;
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
function _r(e) {
	let t = 1 - Math.min(1, Math.max(0, e));
	return 1 - t * t;
}
function ei({ expanded: t, gap: n = 16, orientation: r = "horizontal", spacing: i = 12, style: a, children: o, ref: s, ...c }) {
	let l = f(null), u = me(l, s), d = se(), p = f([]), m = (e, t) => {
		let n = l.current;
		if (n) {
			cr.set(n, _r(e));
			for (let [n, { piece: r, x: i, y: a }] of p.current.entries()) {
				let o = (e) => ({
					x: i * (1 - e),
					y: a * (1 - e),
					scale: n === 0 ? 1 : _r(e)
				}), s = (e) => {
					let t = o(e), r = Math.max(0, Math.min(1, (e - .25) * 2));
					return {
						transform: `translate(${t.x}px,${t.y}px) scale(${t.scale})`,
						opacity: n === 0 ? "1" : String(r * r * (3 - 2 * r))
					};
				};
				d?.controllers ? lr.set(r, o(e)) : lr.delete(r), $(d, r, s(e), t?.plan(s));
			}
		}
	}, h = gr(t, t, m, {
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
	]), /* @__PURE__ */ R(hr, {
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
		children: e.toArray(o).map((e, n) => /* @__PURE__ */ R("div", {
			"data-lg-piece": "",
			inert: !t && n > 0,
			children: e
		}, typeof e == "object" && "key" in e ? e.key : n))
	});
}
// src/react/page-control.tsx
var ti = (e) => Number.isFinite(e) ? Math.trunc(e) : 0;
function ni({ count: e, value: t, defaultValue: n = 0, onValueChange: r, maxVisible: i = 10, hidesForSinglePage: a = !1, disabled: o = !1, onPointerDown: s, onPointerMove: c, onPointerUp: l, onPointerCancel: u, onLostPointerCapture: d, onKeyDown: m, ref: h, ...g }) {
	let _ = H(), [v, y] = ge(t, n, (e) => {
		r?.(e), _?.("selection");
	}), b = se(), [x, S] = p(null), C = me(h, S), w = !mt(b) && g.material === void 0 && g.tint === void 0, T = f(null), E = Math.max(0, ti(e)), D = Math.min(E, Math.max(3, ti(i))), O = (e) => Math.max(0, Math.min(E - 1, ti(e))), k = O(v), A = Math.min(E - D, Math.max(0, k - Math.floor(D / 2))), j = (e, t, n = !1) => {
		let r = T.current;
		if (!r || o || t !== r.id) return;
		let i = (e - r.start) * (r.rtl ? -1 : 1), a = Math.round(i / r.pitch), s = n || e === r.origin ? Math.min(D - 1, Math.max(0, a)) : a;
		y(O(r.first + s));
	}, M = (e, t) => {
		let n = x?.querySelector("[data-lg-dots]");
		if (!x || !n || o || T.current || !D) return !1;
		let r = t === null ? ut(n, x) : n.getBoundingClientRect(), i = getComputedStyle(x).direction === "rtl", a = r.width / D || 15.5, s = r.x + (i ? r.width - a / 2 : a / 2);
		return T.current = {
			id: t,
			from: k,
			origin: e,
			start: s,
			first: A,
			pitch: a,
			rtl: i
		}, x.setAttribute("data-lg-scrubbing", ""), j(e, t, !0), !0;
	}, N = () => {
		x?.removeAttribute("data-lg-scrubbing"), T.current = null;
	}, P = ft(b, x, {
		down: ({ x: e }) => M(e, null),
		move: ({ x: e }) => j(e, null),
		up: (e, t) => {
			e && t ? j(t.x, null) : !e && T.current && y(T.current.from), N();
		}
	}, !o);
	if (q(() => () => {
		x?.removeAttribute("data-lg-scrubbing"), T.current = null;
	}, [x, o]), !E || E === 1 && a) return null;
	let F = (e, t = !1) => {
		T.current?.id === e.pointerId && (t ? j(e.clientX, e.pointerId) : e.isTrusted || y(T.current.from), N());
	}, I = /* @__PURE__ */ R("span", {
		"data-lg-dots": "",
		"aria-hidden": "true",
		children: Array.from({ length: D }, (e, t) => {
			let n = A + t, r = t === 0 && A > 0 || t === D - 1 && A + D < E;
			return /* @__PURE__ */ R("span", {
				"data-lg-dot": "",
				"data-edge": r || void 0,
				"data-selected": k === n || void 0
			}, n);
		})
	}), L = {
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
			s?.(e), o || e.defaultPrevented || e.button !== 0 || T.current || P && e.pointerType === "touch" || M(e.clientX, e.pointerId) && re(e.currentTarget, e.pointerId);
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
		let { material: e, tint: t, appearance: n, adaptive: r, ...i } = L;
		return /* @__PURE__ */ R("div", {
			...i,
			ref: C,
			"data-lg-pages": "flat",
			children: I
		});
	}
	return /* @__PURE__ */ R(or, {
		...L,
		ref: C,
		radius: "capsule",
		floating: !0,
		"data-lg-pages": "",
		children: I
	});
}
// src/motion/menu.ts
var ri = {
	dampingRatio: .75,
	response: .35
}, ii = {
	dampingRatio: .8,
	response: .49
}, ai = {
	dampingRatio: 1,
	response: .14
}, oi = {
	dampingRatio: 1,
	response: .21
}, si = {
	dampingRatio: .8,
	response: .315
};
function ci() {
	return {
		open: D(),
		kick: D(),
		groupKick: D(),
		scale: D(1),
		round: D(1),
		label: D(),
		trigger: D(1),
		union: D(),
		elapsed: 0
	};
}
function li(e, t, n) {
	e.elapsed = 0;
	let r = Number(t), i = t ? ri : ii;
	if (_(e.open, r, i), _(e.trigger, 1 - r, i), _(e.kick, +!n, ai), _(e.groupKick, n || t ? 0 : 1, ii), _(e.round, t && n ? 0 : 1, i), _(e.scale, n ? 1 : 2, oi), _(e.union, n ? 0 : 20, {
		dampingRatio: 1,
		response: .07
	}), _(e.label, r, t ? oi : {
		dampingRatio: 1,
		response: .114
	}), n) for (let t of ui(e)) h(t, t.target);
}
var ui = (e) => [
	e.open,
	e.kick,
	e.groupKick,
	e.scale,
	e.round,
	e.label,
	e.trigger,
	e.union
];
function di(e, t) {
	let n = e.open.target === 1, r = n ? ri : ii, i = e.elapsed;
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
	return o(e.kick, .07, 0, r), o(e.groupKick, .105, 0, ii), o(e.scale, n ? .084 : .07, 1, si), o(e.union, n ? .21 : .07, 0, {
		dampingRatio: 1,
		response: .42
	}), o(e.round, .07, +!n, r), a;
}
var fi = (e, t, n) => e + (t - e) * n, pi = (e) => Math.min(1, Math.max(0, e)), mi = (e) => {
	let t = pi(e);
	return t * t * (3 - 2 * t);
};
function hi(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.still || t.popover, o = t.side === "top" || t.side === "bottom", s = r.x + r.width / 2, c = r.y + r.height / 2, l = n.x + n.width / 2 - s, u = n.y + n.height / 2 - c, d = Math.max(0, e.open.value), f = i ? 0 : r.height * .5 / Math.max(1, n.width, n.height), p = fi(f, 1, d), m = n.width * p, h = t.popover ? fi(n.width * f, n.height, d) : fi(n.width, n.height, d) * p, g = i ? 0 : .25 * d, _ = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, v = n.y + _ * n.height, y = i || !o || t.popover ? 0 : (1 - 2 * _) * Math.max(.5, pi((n.height - 60) / 140)), b = s + l * d - m / 2, x = c + u * d + 80 * y * e.kick.value * p - h / 2, S = t.pressed, C = i ? 1 : mi((d - .06) / .2), w = fi(1, Math.max(0, e.trigger.value), C), T = w * (S && r.width ? S.width / r.width : 1), E = w * (S && r.height ? S.height / r.height : 1), D = r.width * T, O = r.height * E, k = Math.max(0, Math.min(m, h) / 2), A = (S ? S.x + (S.width - r.width) / 2 : 0) * w, j = (S ? S.y + (S.height - r.height) / 2 : 0) * w, M = l * g + A, N = u * g - 40 * y * e.groupKick.value * E + j;
	if (!i && T > 0) {
		let t = b + m / 2, n = x + k + (h - 2 * k) * _, r = t - s - M, i = n - c - N, a = pi(1 - .86 * (k + Math.min(D, O) / 2) / Math.max(1, Math.hypot(r, i))) * pi(Math.abs(e.open.velocity) / 3);
		M += r * a, N += i * a;
	}
	M = fi(A, M, C), N = fi(j, N, C);
	let P = a ? 0 : 1 - mi((d - .62) / .32);
	return {
		panel: {
			x: b,
			y: x,
			width: m,
			height: h
		},
		corner: Math.min(k, fi(t.radius, n.width, pi(e.round.value)) * p),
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
		iconAlpha: i ? 1 - pi(d) : pi(w),
		contentAlpha: pi(e.label.value) * (a ? mi((d - .5) / .45) : 1),
		contentScale: 1 + (e.scale.value - 1) * fi(.65, .2, pi((n.height - 215) / 305)) * P,
		blur: a ? 0 : 4 * pi(e.scale.value - 1),
		shift: {
			x: (b + m / 2 - n.x - n.width / 2) * P,
			y: (x + _ * h - v) * P
		},
		anchorRest: `50% ${_ * 100}%`
	};
}
function gi(e, t) {
	if (t < .01) return "";
	let n = Math.round(e);
	return n > 0 ? `blur(${n}px)` : "";
}
// src/react/panel-morph.ts
var _i = [
	1,
	59 / 255,
	48 / 255,
	.1
];
function ea(e, t, n, r = 1, i = null) {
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
function ta(e) {
	e.removeAttribute("data-lg-hidden"), e.style.removeProperty("--lg-menu-icon"), e.style.removeProperty("--lg-menu-icon-transform");
}
function na(e, t, n) {
	if (!e) return;
	let r = getComputedStyle(n);
	e.style.left = `${t.x}px`, e.style.top = `${t.y}px`, e.style.minWidth = e.style.minHeight = "0", e.style.width = `${t.width}px`, e.style.height = `${t.height}px`, e.style.padding = r.padding, e.style.borderRadius = r.borderRadius, e.style.color = r.color, e.style.font = r.font, e.style.letterSpacing = r.letterSpacing, e.style.setProperty("-webkit-font-smoothing", r.getPropertyValue("-webkit-font-smoothing")), e.style.justifyContent = r.justifyContent, e.style.gap = r.gap, e.style.textAlign = r.textAlign;
	for (let t of [
		"data-lg-select-trigger",
		"data-placeholder",
		"data-invalid"
	]) n.hasAttribute(t) ? e.setAttribute(t, "") : e.removeAttribute(t);
	let i = n.getAttribute("data-size");
	i === null ? e.removeAttribute("data-size") : e.setAttribute("data-size", i);
}
var ra = (e) => Math.abs(e.open.value - 1) < 15e-5 && Math.abs(e.open.velocity) < .004 && Math.abs(e.scale.value - 1) < 5e-4 && Math.abs(e.scale.velocity) < .01 && Math.abs(e.kick.value) < 3e-4 && Math.abs(e.round.value) < .001, ia = (e) => Math.min(1, Math.max(0, (.28 - e) / .25)), aa = (e) => Math.round(e * 16) / 16, oa = ({ x: e, y: t, width: n, height: r }) => {
	let i = aa(e), a = aa(t);
	return {
		x: i,
		y: a,
		width: aa(e + n) - i,
		height: aa(t + r) - a
	};
}, sa = (e) => Math.abs(e.contentScale - 1) < 5e-4 && Math.abs(e.shift.x) < .05 && Math.abs(e.shift.y) < .05, ca = (e) => `translate3d(${e.tx}px,${e.ty}px,0) scale(${Math.max(.01, e.buttonScale)},${Math.max(.01, e.buttonScaleY)})`;
function la() {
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
var ua = /* @__PURE__ */ new WeakMap();
function da(e, t) {
	if (!e?.controllers) return () => {};
	ua.set(t, (ua.get(t) ?? 0) + 1), t.setAttribute("data-lg-revealing", "");
	let n = !0;
	return () => {
		if (!n) return;
		n = !1;
		let r = ua.get(t) - 1;
		ua.set(t, r), r || (t.removeAttribute("data-lg-revealing"), e.invalidate(t));
	};
}
var fa = /* @__PURE__ */ new WeakMap();
function pa({ state: e, opening: t, geometry: n, trigger: r, mask: i, inner: a, proxy: o, scene: s, surface: c, radius: l, replace: u, popupTint: d, immediate: f = !1, onClosed: p }) {
	if (t && s?.controllers && !s.error && !c) return;
	let m = f || oe() || !!s?.error;
	li(e, t, m);
	let h = u && r.hasAttribute("data-lg-button"), g = n.current;
	if (!g) return;
	if (c && h) {
		let e = g.button, n = g.panel, i = G.get(r), a = i ? Math.max(-i.x, -i.y, i.x + i.width - e.width, i.y + i.height - e.height) : 0, o = Math.ceil(Math.max(0, -e.x, -e.y, e.x + e.width - n.width, e.y + e.height - n.height) + 20 + Math.max(8, a));
		(t || o > (fa.get(c) ?? 0)) && (fa.set(c, o), c.update({ overhang: o })), r.setAttribute("data-lg-hidden", "");
	}
	h && na(o.current, g.button, r);
	let _ = s?.controllers, v = i.hasAttribute("data-lg-popover-clip"), y = v && c && !m ? da(s, c.element) : () => {}, x = !1, S = -1, C = performance.now(), w = v || !!_, T = la(), E = !1, D = (t, n) => hi(e, {
		...t,
		pressed: n,
		seedless: !h,
		popover: v,
		still: w,
		radius: l
	}), O = (e) => {
		let t = e.contentAlpha >= .999 ? "" : String(e.contentAlpha);
		return w ? { opacity: t } : {
			transform: sa(e) ? "" : `translate3d(${e.shift.x}px,${e.shift.y}px,0) scale(${e.contentScale})`,
			opacity: t
		};
	}, k = (e) => e.buttonScale > .01 ? {
		opacity: e.iconAlpha < .01 ? "0" : String(e.iconAlpha),
		transform: e.buttonScale === 1 && e.buttonScaleY === 1 && !e.tx && !e.ty ? "" : ca(e)
	} : {
		opacity: "0",
		transform: ca(e)
	}, A = (n) => {
		let i = h ? K.get(r) : void 0, { panel: a, button: o } = n, s = [
			a.width,
			a.height,
			o.x,
			o.y,
			o.width,
			o.height
		].join();
		return hn(`${C}:${s}:${i?.key}`, () => {
			let a = i?.frames(), o = h ? G.get(r) : void 0, s = 0;
			return pn({ save: () => function(e) {
				let t = b(ui(e)), { elapsed: n } = e;
				return () => {
					t(), e.elapsed = n;
				};
			}(e) }, (r) => ({
				moving: di(e, r) && !(t && ra(e)),
				view: D(n, a ? (a[s++] ?? a.at(-1))?.body : o)
			})).map((e) => e.view);
		});
	}, j = (l = !1) => {
		let f = n.current;
		if (!f) return;
		let p = D(f, h ? G.get(r) : void 0), g = !d?.current && r.hasAttribute("data-invalid") ? _i : null, y = h && p.buttonScale > .01, b = t && !y, C = [ea(b ? oa(p.panel) : p.panel, b ? aa(p.corner) : p.corner, y ? p.merge : 0, h ? 1 : Math.min(1, p.grown / .35))];
		y && C.push(ea(p.button, 1e400, p.merge, 1, g)), c?.setShapes(C, "morph");
		let j = h ? Math.round(ia(p.grown) * 64) / 64 : 0;
		j !== S && c?.update({ become: {
			element: r,
			amount: S = j
		} });
		let M = _ && s && c && !m && !l, N = p;
		if (M) {
			if (t) N = T.push(s, c, p);
			else if (!E) return;
			if (t && !T.visible) {
				if (e.open.value !== 0) return;
				N = p;
			}
		}
		let P = M && !v && h && (!t || T.visible) ? A(f) : void 0;
		if (N) {
			let e = N.panel, { width: n, height: r } = f.panel;
			i.style.clipPath = N.grown >= .998 && t ? "" : `inset(${e.y}px ${n - e.x - e.width}px ${r - e.y - e.height}px ${e.x}px round ${N.corner}px)`;
		}
		if (w ? N && $(s, v ? i : a, O(N)) : (a.style.transformOrigin = sa(p) ? "" : p.anchorRest, function(e, t) {
			e.style.filter !== t && (e.style.filter = t);
		}(a, t ? gi(p.blur, p.contentAlpha) : ""), $(s, a, O(p))), !u) return;
		let F = h && p.buttonScale > .01 ? ca(p) : "", I = p.iconAlpha < .01 ? "0" : String(p.iconAlpha), L = o.current;
		if (L && h) {
			if (_ && x && p.buttonScale <= .01 && r.hasAttribute("data-lg-face-proxied")) return;
			if (x = p.buttonScale <= .01, $(s, L, k(p), P?.plan(k)), L.hasAttribute("data-invalid")) {
				let e = Math.max(0, Math.min(1, 1 - p.grown / .14));
				L.style.setProperty("--_lg-ring", e < .01 ? "0" : String(e));
			}
			if (r.hasAttribute("data-lg-face-proxied")) return;
		}
		F && r.style.setProperty("--lg-menu-icon-transform", F), r.style.setProperty("--lg-menu-icon", I);
	}, M = () => {
		y(), t ? c?.setShapes([], "morph") : (ta(r), p());
	};
	if (j(), m) {
		M();
		return;
	}
	let N = performance.now(), P = ht(s, (n) => {
		let r = Math.max(0, (n - N) / 1e3);
		N = Math.max(n, N), E = !0;
		let i = di(e, r), a = _ && t && ra(e);
		return a && li(e, !0, !0), j(!i || !!a), !i || a || !t && e.open.value <= .006 && (!h || Math.abs(1 - e.trigger.value) < .012) ? (M(), !1) : !0;
	}, !v && !i.hasAttribute("data-lg-ignore"));
	return () => {
		P(), y();
	};
}
// src/react/callout.tsx
var ma = 10;
function ha(e, t, n) {
	let r = n.x + n.width / 2, i = n.y + n.height / 2, a = [
		-i,
		r - e.width,
		i - e.height,
		-r
	], o = Math.max(...a);
	if (o <= 0) return null;
	let s = a.indexOf(o), c = s % 2 == 0 ? e.width : e.height, l = Math.min(Math.max(s % 2 == 0 ? r : i, t), c - t) - ma / 2;
	return s === 0 ? {
		x: l,
		y: -11,
		width: ma,
		height: 12
	} : s === 2 ? {
		x: l,
		y: e.height - 1,
		width: ma,
		height: 12
	} : s === 1 ? {
		x: e.width - 1,
		y: l,
		width: 12,
		height: ma
	} : {
		x: -11,
		y: l,
		width: 12,
		height: ma
	};
}
var ga = {
	half: 13.7,
	round: 2.7,
	merge: 4
};
function _a(e, t) {
	let { half: n } = ga, r = t.width > t.height, i = r ? t.x < 0 ? 0 : e.width : t.x + t.width / 2, a = r ? t.y + t.height / 2 : t.y < 0 ? 0 : e.height;
	return {
		x: i - n,
		y: a - n,
		width: 2 * n,
		height: 2 * n
	};
}
function eo(e, t, n, r = !1) {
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
			merge: ga.merge
		}, r = -ga.round;
		return [t, {
			...t,
			rect: _a(e, n),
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
function to({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, children: s, ...c }) {
	let { merged: l, surface: u } = no({
		pointAt: e,
		radius: t,
		material: n,
		tint: r,
		appearance: i,
		adaptive: a,
		ref: o
	});
	return /* @__PURE__ */ R("div", {
		...c,
		"data-lg-callout": "",
		ref: l,
		style: {
			borderRadius: t,
			...c.style
		},
		children: /* @__PURE__ */ R(ne, {
			value: u,
			children: s
		})
	});
}
function no({ pointAt: e, radius: t = 22, material: n, tint: r, appearance: i, adaptive: a, ref: o, held: s, floating: c = "popover" }) {
	let { ref: l, element: u, surface: d } = ue({
		radius: t,
		floating: c,
		appearance: i,
		material: n,
		tint: r,
		adaptive: a,
		overhang: 14
	}), f = me(l, o), p = se(), m = !mt(p);
	return q(() => p?.requestFrame(), [p, e]), et(e ? d : null, "callout", (n, r, i) => {
		if (s?.current) return {
			shapes: s.current,
			moving: !0
		};
		if (!e?.isConnected || !u) return {
			shapes: eo(i.size, i.radii, null),
			moving: !1
		};
		let a = ut(e, u), o = G.get(e), c = o && e.offsetWidth ? a.width / e.offsetWidth : 1, l = ha(i.size, t, o ? {
			x: a.x + o.x * c,
			y: a.y + o.y * c,
			width: o.width * c,
			height: o.height * c
		} : a);
		return {
			shapes: eo(i.size, i.radii, l, m),
			moving: !1
		};
	}, "layout", { anchor: e }), {
		merged: f,
		surface: d
	};
}
// src/react/dialog.tsx
var ro = .404, io = {
	dampingRatio: 1,
	response: 2 * Math.PI * ro / 9.233413476
}, ao = {
	dampingRatio: 1,
	response: .34
}, oo = {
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
function so(e = 0, t = !1) {
	return {
		mac: t,
		scale: D(e ? 1 : t ? oo.from : 1.2),
		shift: D(e),
		alpha: D(0),
		scrim: D(0)
	};
}
var co = (e) => e.shift.target - e.shift.value < 1 && e.scrim.value <= .008;
function lo(e, t, n, r = 0) {
	let i = r !== 0;
	e.mac ? _(e.scale, t ? 1 : oo.to, t ? oo.open : oo.close) : _(e.scale, 1, io), _(e.shift, t ? 0 : r, ao), i ? h(e.alpha, 1) : _(e.alpha, Number(t), io), _(e.scrim, Number(t), i ? ao : io), n && uo(e);
}
function uo({ scale: e, shift: t, alpha: n, scrim: r }) {
	for (let i of [
		e,
		t,
		n,
		r
	]) h(i, i.target);
}
function fo(e, t, n) {
	let r = e.target - e.value, i = t / n;
	return Math.abs(r) <= i ? (h(e, e.target), !1) : (e.value += Math.sign(r) * i, !0);
}
function po(e, t) {
	let n = v(e.scale, t);
	if (e.mac) {
		let { fadeIn: r, fadeOut: i, scrim: a } = oo, o = fo(e.alpha, t, e.alpha.target ? r : i), s = fo(e.scrim, t, a);
		return o || s || n && e.alpha.target === 1;
	}
	return n = v(e.shift, t) || n, n = v(e.alpha, t) || n, n = v(e.scrim, t) || n;
}
function mo(e, t) {
	let n = {
		mac: e.mac,
		scale: { ...e.scale },
		shift: { ...e.shift },
		alpha: { ...e.alpha },
		scrim: { ...e.scrim }
	}, r = () => ({
		transform: `translate3d(0,${n.shift.value}px,0)`,
		opacity: go(n.alpha.value),
		backdrop: go(n.scrim.value)
	}), i = [r()];
	for (let e = 0; e < 60; e++) {
		if (po(n, 1 / 60), (t ? Math.abs(n.shift.value) < .05 && Math.abs(n.shift.velocity) < 1 && n.scrim.value >= .998 : co(n)) || e === 59) {
			uo(n), i.push(r());
			break;
		}
		i.push(r());
	}
	return i;
}
var ho = {
	light: .23,
	dark: .48
}, go = (e) => Math.min(1, Math.max(0, e)), _o = "button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function es(e) {
	return [...e.querySelectorAll(_o)].filter((e) => !e.hasAttribute("inert") && e.getAttribute("aria-hidden") !== "true");
}
var ts = (e) => e.props, ns = (e) => e && i(e) ? ts(e).ref : void 0, rs = (e) => e, is = n(null), as = (e) => {
	let t = o(is);
	if (!t) throw Error(`${e} must be inside a GlassDialog.`);
	return t;
};
function os({ open: e, defaultOpen: t = !1, onOpenChange: n, role: r = "dialog", dismissible: i = !0, children: o }) {
	let [s, l] = ge(e, t, n), u = c(), m = f(null), [h, g] = p(null), [_, v] = p(0), [y, b] = p(0), x = a(() => (v((e) => e + 1), () => v((e) => Math.max(0, e - 1))), []), S = a(() => (b((e) => e + 1), () => b((e) => Math.max(0, e - 1))), []), C = d(() => ({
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
	return /* @__PURE__ */ R(is, {
		value: C,
		children: o
	});
}
function ss({ render: e, ref: n, onClick: r, ...a }) {
	let o = as("GlassDialogTrigger"), s = me(o.trigger, n, ns(e)), c = {
		"aria-haspopup": "dialog",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.popupId : void 0,
		onClick: Q((e) => {
			e.defaultPrevented || o.setOpen(!o.open);
		}, r)
	};
	if (e && i(e)) {
		let { children: n, ...r } = a;
		return t(rs(e), {
			...ar(ts(e), {
				...r,
				...c
			}),
			ref: s
		}, n ?? ts(e).children);
	}
	return /* @__PURE__ */ z(tr, {
		...a,
		...c,
		ref: s,
		specular: !1,
		"data-lg-face-proxied": o.faceHost ? "" : void 0,
		children: [a.children, o.faceHost && B(a.children, o.faceHost)]
	});
}
function cs({ container: e, ...t }) {
	let n = o(te), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? B(/* @__PURE__ */ R(W, {
		value: null,
		children: /* @__PURE__ */ R(ls, { ...t })
	}), r) : null;
}
function ls({ material: e, tint: t, solid: n = 0, appearance: r, adaptive: i, radius: a = 34, lowerRadius: o = a, placement: c = "center", width: l, backdrop: u = !0, contained: m = !1, autoFocus: h = !0, style: g, children: _, onKeyDown: v, ref: y, ...b }) {
	let S = as("GlassDialogPopup"), C = se(), w = !mt(C);
	ln(S.open);
	let [T, E] = p(S.open), D = f(null), O = f(null), k = f(null), A = f(null), j = f(null), M = f(!1);
	S.open && !T && E(!0);
	let N = d(() => o === a ? a : [
		a,
		a,
		o,
		o
	], [a, o]), { ref: P, surface: F } = ue({
		body: !0,
		floating: w && u && c === "center" ? "alert" : !0,
		shadowLift: 1,
		specular: !1,
		material: e,
		tint: t,
		solid: n,
		dim: w && u ? ho[r ?? C?.appearance ?? "light"] : 0,
		appearance: r,
		adaptive: i,
		radius: N,
		overhang: 28,
		labelsInGlass: !1
	}), I = me(D, P, y);
	if (q(() => {
		if (!T) return;
		let e = D.current, t = O.current;
		if (!e || !t) return;
		let n = S.open;
		if (n && C?.controllers && !C.error && !F) return;
		let r = c === "bottom", i = r ? e.offsetHeight + 40 : void 0, o = A.current ??= so(i, !r && mt(C)), s = oe(), l = !!(F && C && !C.error);
		lo(o, n, s, i);
		let u = l && !r && !s && !!C?.controllers, d = u ? da(C, e) : () => {}, f = () => {
			let i = r ? 1 : Math.max(.01, o.scale.value), s = o.shift.value, c = go(o.alpha.value), d = go(o.scrim.value);
			k.current && $(C, k.current, { opacity: String(d) });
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
				$(C, e, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(C, t, {
					transform: f || u ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
					opacity: c >= .998 ? "" : String(c)
				});
			} else $(C, e, {
				transform: f ? "" : `translate3d(0,${s.toFixed(2)}px,0) scale(${i.toFixed(4)})`,
				opacity: c >= .998 ? "" : String(c)
			}), $(C, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = "");
		}, p = () => {
			d(), n ? (l && F?.setShapes([], "dialog"), $(C, e, null), k.current && $(C, k.current, null), e.style.transform && (e.style.transform = ""), e.style.opacity && (e.style.opacity = ""), $(C, t, null), t.style.transform && (t.style.transform = ""), t.style.opacity && (t.style.opacity = ""), t.style.filter && (t.style.filter = ""), k.current && (k.current.style.opacity = "1")) : (A.current = null, E(!1));
		};
		if (r && !s && C?.controllers && !C.error && k.current) {
			let t = mo(o, n), r = x(C, [{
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
				interrupt: (e) => po(o, e),
				done: () => {
					uo(o), p();
				}
			});
			if (r) return r.stop;
		}
		if (f(), s) {
			p();
			return;
		}
		let m = performance.now(), h = m, g = ht(C, (e) => {
			let t = Math.max(0, (e - h) / 1e3);
			h = Math.max(e, h);
			let i = po(o, t);
			return !r && (e - m) / 1e3 >= ro ? (uo(o), f(), p(), !1) : (f(), !i || r && !n && co(o) ? (p(), !1) : !0);
		}, r);
		return () => {
			g(), d();
		};
	}, [
		S.open,
		T,
		C,
		F,
		a,
		c
	]), s(() => {
		if (S.open && !M.current) {
			M.current = !0;
			let e = document.activeElement;
			if (j.current = e instanceof HTMLElement ? e : null, h && D.current) {
				let e = D.current;
				(e.querySelector("[autofocus]") ?? es(e)[0] ?? e).focus({ preventScroll: !0 });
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
	let L = (e) => {
		let t = D.current;
		if (!e.defaultPrevented && t && e.key === "Tab") {
			let n = es(t);
			if (n.length === 0) {
				e.preventDefault(), t.focus({ preventScroll: !0 });
				return;
			}
			let r = n[0], i = n[n.length - 1];
			e.shiftKey ? document.activeElement !== r && t.contains(document.activeElement) || (e.preventDefault(), i.focus({ preventScroll: !0 })) : document.activeElement !== i && t.contains(document.activeElement) || (e.preventDefault(), r.focus({ preventScroll: !0 }));
		}
	};
	return /* @__PURE__ */ z("div", {
		"data-lg-dialog-overlay": "",
		"data-placement": c,
		"data-contained": m ? "" : void 0,
		style: { pointerEvents: S.open ? void 0 : "none" },
		children: [/* @__PURE__ */ R("div", {
			ref: k,
			"data-lg-dialog-backdrop": "",
			"data-dim": u ? "" : void 0,
			style: { colorScheme: r ?? C?.appearance },
			"data-lg-ignore": "",
			"aria-hidden": "true",
			onClick: (e) => {
				S.open && S.dismissible && e.target === e.currentTarget && S.setOpen(!1);
			}
		}), /* @__PURE__ */ R("div", {
			...b,
			ref: I,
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
			onKeyDown: Q(L, v),
			children: /* @__PURE__ */ R(ne, {
				value: F,
				children: /* @__PURE__ */ R("div", {
					ref: O,
					"data-lg-dialog-content": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ R(cn, {
						value: !0,
						children: _
					})
				})
			})
		})]
	});
}
function us({ id: e, children: t, ...n }) {
	let r = as("GlassDialogTitle"), i = r.registerTitle;
	return q(() => i(), [i]), /* @__PURE__ */ R("h2", {
		...n,
		id: e ?? r.titleId,
		"data-lg-dialog-title": "",
		children: t
	});
}
function ds({ id: e, ...t }) {
	let n = as("GlassDialogDescription"), r = n.registerDescription;
	return q(() => r(), [r]), /* @__PURE__ */ R("p", {
		...t,
		id: e ?? n.descriptionId,
		"data-lg-dialog-description": ""
	});
}
function fs({ direction: e = "horizontal", ...t }) {
	return /* @__PURE__ */ R("div", {
		...t,
		"data-lg-dialog-actions": "",
		"data-direction": e
	});
}
function ps({ variant: e = "secondary", closeOnClick: t = !0, tint: n, type: r = "button", onClick: i, style: a, ...o }) {
	let s = as("GlassDialogAction");
	return /* @__PURE__ */ R(nr, {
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
function ms({ variant: e = "secondary", closeOnClick: t = !0, ...n }) {
	return /* @__PURE__ */ R(ps, {
		...n,
		variant: e,
		closeOnClick: t
	});
}
// src/react/fixed-frame.ts
var hs = (e) => !!e && e !== "none";
function gs(e) {
	return hs(e.transform) || hs(e.translate) || hs(e.rotate) || hs(e.scale) || hs(e.perspective) || hs(e.filter) || hs(e.getPropertyValue("backdrop-filter")) || /transform|translate|rotate|scale|perspective|filter/.test(e.willChange ?? "") || /paint|layout|strict|content/.test(e.contain ?? "");
}
function _s(e) {
	for (let t = e.parentElement; t && t !== document.documentElement; t = t.parentElement) if (gs(getComputedStyle(t))) return t;
	return null;
}
function ec(e) {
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
function tc(e, t) {
	return {
		x: (t.left - e.x) / e.scale,
		y: (t.top - e.y) / e.scale,
		width: t.width / e.scale,
		height: t.height / e.scale
	};
}
// src/react/context-lift.ts
var nc = 1.15, rc = 16, ic = 16.3, ac = .2, oc = "cubic-bezier(.2,.9,.25,1)", sc = 380;
function cc(e, t, n, r = !1) {
	if (!(e.width > 0 && e.height > 0)) return null;
	let i = Math.min(nc, (n.width - 32) / e.width), a = e.width * i, o = e.height * i, s = o + ic + t.height;
	if (i < .8 || s > n.height - 32) return null;
	let c = Math.min(Math.max(e.x + (e.width - a) / 2, rc), n.width - rc - a), l = Math.min(Math.max(e.y + (e.height - o) / 2, rc), n.height - rc - s), u = n.width - rc - t.width, d = r || c > u ? c + a - t.width : c;
	return {
		item: {
			x: c,
			y: l,
			width: a,
			height: o
		},
		menu: {
			left: Math.min(Math.max(d, rc), Math.max(rc, u)),
			top: l + o + ic
		}
	};
}
var lc = [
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
function uc(e, t, n, r) {
	let i = e.ownerDocument, a = oe(), o = getComputedStyle(t).zIndex, s = i.createElement("div");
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
	for (let e of lc) c.style.setProperty(e, l.getPropertyValue(e));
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
		duration: a ? 0 : sc,
		easing: oc,
		fill: "forwards"
	}), f = d(s, [{ opacity: 0 }, { opacity: ac }]), p = d(c, [{ transform: "none" }, { transform: u }]);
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
var dc = .4, fc = .03125, pc = (e) => Math.min(1, Math.max(0, e)), mc = (e) => {
	let t = pc(e);
	return t * t * (3 - 2 * t);
};
function hc(e, { panel: t, side: n }, r, i) {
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
			alpha: pc(e * 2.5),
			rows: pc(e * 4)
		};
	}
	let s = dc + .6 * e, c = {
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
		alpha: pc(e * 2.2),
		rows: mc((e - .55) / .4)
	};
}
function gc(e, t, n) {
	e && (e.style.scale = String(1 - fc * n)), t && (t.style.opacity = String(1 - .5 * n));
}
function _c({ state: e, opening: t, dismissing: n, stacked: r, geometry: i, scene: a, surface: o, mask: s, parent: c, labels: l, row: u, radius: d, onClosed: f }) {
	c?.setAttribute("data-lg-receding", "");
	let p = u?.style.opacity ?? "", m = !1, g = () => {
		m || (m = !0, l && (l.style.opacity = ""), u && (u.style.opacity = p), c && (c.style.scale = "", c.removeAttribute("data-lg-receding"), a.invalidate(c)));
	}, _ = la(), b = (e) => {
		let n = i.current;
		if (!n) return;
		o.setShapes([ea(e.box, e.corner, 0, e.alpha)], "stack");
		let r = e;
		if (t && (r = _.push(a, o, e), _.visible || (r = e)), !r) return;
		let { x: c, y: l, width: d, height: f } = r.box, { panel: p } = n;
		s.style.opacity = String(r.rows), u && (u.style.opacity = String(pc(1 - 2 * r.rows))), s.style.clipPath = `inset(${l}px ${p.width - c - d}px ${p.height - l - f}px ${c}px round ${r.corner}px)`;
	}, x = (e) => i.current && hc(e, i.current, r, d), S = () => {
		g(), t ? (o.setShapes([], "stack"), s.style.clipPath = s.style.opacity = "") : f();
	}, C = performance.now(), w;
	if (n) {
		let t = C, n = pc(e.value), r = x(n);
		w = (a) => {
			let o = pc((a - t) / 84), s = y([
				.22,
				.62,
				.34,
				1
			], o), u = 1 - .16 * s;
			if (r && i.current) {
				let { width: e, height: t } = i.current.panel, { box: n } = r;
				b({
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
			return c && (c.style.scale = String(1 - n * fc * (1 - o))), l && (l.style.opacity = String((1 - n * .5) * (1 - o))), o < 1 || (h(e, 0), S(), !1);
		}, w(t);
	} else {
		let t = () => {
			gc(c, l, e.value);
			let t = x(e.value);
			t && b(t);
		};
		w = (n) => {
			let r = v(e, Math.max(0, (n - C) / 1e3));
			return C = Math.max(C, n), t(), r || S(), r;
		}, t();
	}
	let T = ht(a, w);
	return () => {
		T(), g();
	};
}
// src/react/menu-slide.ts
var el = 150, tl = 8;
function nl(e, t, n, r) {
	let i = !1, a = (e) => ({
		x: e.clientX,
		y: e.clientY
	}), o = (e) => {
		e.pointerId === t && (i ||= Math.hypot(e.clientX - n.x, e.clientY - n.y) > tl) && r.current?.(a(e));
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
function rl(e, t, n) {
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
			f(), r.current(), nl(l, o, {
				x: s,
				y: c
			}, t);
		}, el), f = () => {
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
var il = {
	dampingRatio: .75,
	response: .35
}, al = {
	dampingRatio: .8,
	response: .49
}, ol = 3, sl = -5, cl = 190, ll = n(null), ul = n(null), dl = (e) => {
	let t = o(ll);
	if (!t) throw Error(`${e} must be inside a GlassMenu or a GlassContextMenu.`);
	return t;
};
function fl({ open: e, defaultOpen: t = !1, onOpenChange: n, children: r }) {
	let [i, o] = ge(e, t, n), s = f(null), [l, u] = p(null), [m, h] = p(null), g = f(null), _ = f(null), v = f(!1), y = c(), b = a((e, t, n) => {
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
	return /* @__PURE__ */ R(ll, {
		value: x,
		children: r
	});
}
var pl = fl;
function ml({ ref: e, onClick: n, onKeyDown: r, onPointerDown: a, render: o, ...s }) {
	let c = dl("GlassMenuTrigger"), l = rl(!mt(se()) && !c.open && !s.disabled, c.rows, () => {
		c.pressed.current = !0, c.setOpen(!0, "panel");
	}), u = me(c.trigger, e, nu(o)), d = {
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
		return t(ru(o), {
			...ar(tu(o), {
				...n,
				...d
			}),
			ref: u
		}, e ?? tu(o).children);
	}
	let f = /* @__PURE__ */ R("span", {
		"data-lg-menu-face": "",
		children: s.children
	});
	return /* @__PURE__ */ z(tr, {
		...s,
		...d,
		ref: u,
		specular: !1,
		"data-lg-face-proxied": c.faceHost ? "" : void 0,
		children: [f, c.faceHost && B(f, c.faceHost)]
	});
}
var hl = 725, gl = 400, _l = 150;
function eu({ render: e, disabled: n = !1, ignore: r, ref: a, children: o, onContextMenu: c, onKeyDown: l, onPointerDown: u, onPointerMove: d, onPointerUp: p, onPointerCancel: m, ...h }) {
	let g = dl("GlassContextMenuTrigger"), _ = me(g.trigger, a, nu(e)), v = f(null), y = () => {
		v.current && window.clearTimeout(v.current.timer), v.current = null;
	};
	s(() => () => {
		v.current && window.clearTimeout(v.current.timer);
	}, []);
	let b = H(), x = (e, t, n) => g.setOpen(!0, n, {
		x: e,
		y: t
	}), S = (e, t, n) => {
		x(t, n, "panel");
		let r = g.trigger.current;
		r && nl(r.ownerDocument, e, {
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
				}, hl)
			};
		}, u),
		onPointerMove: Q((e) => {
			let t = v.current;
			if (!t || e.pointerId !== t.id) return;
			let n = performance.now() - t.start >= _l ? 20 : 10;
			Math.max(Math.abs(e.clientX - t.x), Math.abs(e.clientY - t.y)) > n && y();
		}, d),
		onPointerUp: Q((e) => {
			let t = v.current;
			t && t.id === e.pointerId && (y(), performance.now() - t.start >= gl && x(t.x, t.y, "panel"));
		}, p),
		onPointerCancel: Q(y, m)
	};
	return e && i(e) ? t(ru(e), {
		...ar(tu(e), {
			...h,
			...w
		}),
		ref: _
	}, o ?? tu(e).children) : /* @__PURE__ */ R("div", {
		...h,
		...w,
		ref: _,
		children: o
	});
}
var tu = (e) => e.props, nu = (e) => e && i(e) ? tu(e).ref : void 0, ru = (e) => e, iu = "[data-lg-menu-item]:not([aria-disabled=true])", au = 150, ou = 600, su = 27, cu = 20, lu = 2.3, uu = 15, du = 10, fu = 6;
function pu(e, t, n) {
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
function mu(e, t) {
	let n = 0, r = e;
	for (; r instanceof HTMLElement && r !== t;) n += r.offsetTop, (r = r.offsetParent) instanceof HTMLElement && (n += r.clientTop);
	if (r !== t) return null;
	for (let r = e.parentElement; r && r !== t; r = r.parentElement) n -= r.scrollTop;
	return n;
}
var hu = 5, gu = 32, _u = 13;
function ed(e, t, n, r, i, a, o, s = ec(null), c = 8) {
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
function td(e) {
	return /* @__PURE__ */ R(rd, { ...e });
}
var nd = n(null);
function rd(e) {
	let t = dl("GlassMenuPopup"), n = o(te), r = o(nd), { container: i, ...a } = e, s = i ?? (t.sub ? r : null) ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return s ? B(/* @__PURE__ */ R(W, {
		value: null,
		children: /* @__PURE__ */ R(nd, {
			value: s,
			children: /* @__PURE__ */ R(id, { ...a })
		})
	}), s) : null;
}
function id({ side: e = "bottom", align: t, offset: n, alignOffset: r, material: i, tint: c, appearance: l, radius: u, maxHeight: m = 532, width: g, style: b, children: x, onKeyDown: S, onPointerMove: C, onPointerLeave: T, ref: E, role: O = "menu", alignItem: k = !1, keepTrigger: A = !1, ...j }) {
	let M = dl("GlassMenuPopup"), N = se(), P = mt(N), F = u ?? (P ? _u : gu), I = P && !M.sub && !M.point && !k && !A, B = A || P && !M.sub && !M.point, V = !P && !M.sub && !M.point && !k, H = t ?? (V ? "center" : "start"), ee = n ?? (I ? ol : 0), te = r ?? (I ? sl : P && k && !M.sub ? -5 : 0), W = f(null), [G, K] = p(M.open), [re, ie] = p(null), ae = f(M.open);
	q(() => {
		ae.current = M.open;
	}, [M.open]);
	let J = f(null), Y = f(null), ce = f(void 0), le = f({
		text: "",
		at: 0
	});
	s(() => () => clearTimeout(ce.current), []);
	let [X, de] = p({
		open: null,
		swapped: !1,
		stacked: !1
	}), fe = X.open, Z = a((e, t = !1) => de((n) => n.open === e ? n : {
		open: e,
		swapped: n.open !== null && e !== null,
		stacked: t
	}), []), pe = d(() => ({
		openSub: M.open ? fe : null,
		swapped: X.swapped,
		closing: !M.open,
		setOpenSub: Z
	}), [
		fe,
		X.swapped,
		Z,
		M.open
	]), he = (e) => [...e.querySelectorAll(iu)].filter((t) => t.closest("[data-lg-menu-popup]") === e), ge = f(D());
	M.open && !G && K(!0);
	let _e = f(null), et = f(null), tt = f(null), [nt, rt] = p({
		up: !1,
		down: !1
	}), it = a(() => {
		let e = _e.current;
		if (!e) return;
		let t = e.scrollTop > 2, n = e.scrollTop + e.clientHeight < e.scrollHeight - 2;
		rt((e) => e.up === t && e.down === n ? e : {
			up: t,
			down: n
		});
	}, []), at = M.setFaceHost, ot = a((e) => {
		tt.current = e, at(e);
	}, [at]), st = f(null), ct = f(null), lt = f(null), ut = f(!1), { ref: dt, surface: ft } = ue({
		body: !0,
		floating: !0,
		liftable: !M.sub,
		shadowLift: 1,
		material: i,
		tint: c,
		appearance: l,
		specular: !1,
		radius: F,
		smoothing: void 0,
		labelsInGlass: !1,
		bleed: void 0,
		overhang: void 0,
		lensHeight: void 0
	}), $ = me(W, dt, E), pt = f(void 0), gt = a(() => {
		let e = M.trigger.current;
		return V && e?.closest("[data-lg-split]") || e;
	}, [V, M.trigger]), _t = !P && !M.sub && !!M.point, en = f(null), tn = a(() => {
		let r = W.current, i = _e.current;
		if (!r || !i) return;
		let a = gt(), o = M.sub ? null : M.point;
		pt.current === void 0 && (pt.current = _s(r));
		let s = ec(pt.current), c = null;
		if (o ? c = tc(s, {
			left: o.x,
			top: o.y,
			width: 0,
			height: 0
		}) : a && (c = tc(s, a.getBoundingClientRect())), !c) return;
		let l = M.stacked ? a?.closest("[data-lg-menu-popup]") : null;
		if (l && a) {
			let e = a.closest("[data-lg-menu-content]"), t = e && a.offsetParent === e ? l.offsetTop + a.offsetTop - e.scrollTop : c.y;
			c = {
				...c,
				x: l.offsetLeft,
				width: l.offsetWidth,
				y: t - (P ? du : uu)
			}, r.style.width = `${c.width}px`;
		} else if (M.sub && a) {
			let e = a.closest("[data-lg-menu-popup]");
			if (e) {
				let t = tc(s, e.getBoundingClientRect()), n = mu(a, e);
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
		}, d = P ? fu : V ? Math.max(8, Math.min(su, (s.width - u.width) / 2)) : 8, f = getComputedStyle(r).direction === "rtl", p = c.x + c.width / 2 - s.width / 2, h = ed(c, u, l ? "bottom" : e, o || l ? "start" : V && !t ? Math.abs(p) <= cu ? "center" : p < 0 ? "start" : "end" : f && (e === "bottom" || e === "top") && H !== "center" ? H === "start" ? "end" : "start" : H, o || l ? 0 : ee, l ? 0 : M.sub ? te - hu : te, M.sub && !l || B && !k ? "beside" : "over", s, d);
		if (M.sub && (r.style.transformOrigin = l ? "50% 0%" : h.side === "left" ? "100% 0%" : "0% 0%"), _t && !en.current && a) {
			let e = tc(s, a.getBoundingClientRect()), t = cc(e, u, s, f);
			t && (en.current = {
				...t,
				from: e
			});
		}
		let g = _t ? en.current : null, _ = Math.round(g?.menu.left ?? h.left), v = h.top;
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
				!ut.current && i.scrollHeight > h.maxHeight && (ut.current = !0, i.scrollTop = Math.max(0, Math.min(i.scrollHeight - h.maxHeight, e.offsetTop + e.offsetHeight / 2 - h.maxHeight / 2)));
				let t = e.offsetTop + e.offsetHeight / 2 - i.scrollTop, n = c.y + c.height / 2 - t, r = s.height - d - h.maxHeight;
				v = Math.min(Math.max(d, n), r), P && n > r && c.y - h.maxHeight >= d ? v = c.y - h.maxHeight : P && n < d && c.y <= r && (v = Math.max(d, c.y));
			}
		} else I && n === void 0 && h.side === "top" ? v += ol : V && n === void 0 && M.pressed.current && (v = Math.min(Math.max(d, v + (h.side === "top" ? lu : -2.3)), s.height - d - h.maxHeight));
		let y = Math.round(v);
		r.style.left = `${_}px`, r.style.top = `${y}px`, r.style.maxHeight = `${Math.floor(h.maxHeight)}px`, r.dataset.side = h.side, i.toggleAttribute("data-lg-upward", V && h.side === "top" && u.height <= h.maxHeight);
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
		if (B) {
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
		st.current = {
			panel: b,
			button: x,
			side: h.side
		}, !M.sub && !o && !B && a && na(tt.current, st.current.button, a), it();
	}, [
		M.sub,
		M.stacked,
		gt,
		M.point,
		_t,
		e,
		H,
		ee,
		te,
		m,
		k,
		B,
		P,
		V,
		t,
		I,
		n,
		it
	]), nn = o(U);
	q(() => {
		let e = W.current;
		if (G && nn && e && !M.point) return nn.add(e), () => {
			nn.delete(e);
		};
	}, [
		G,
		nn,
		M.point
	]), q(() => {
		if (!G) return;
		pt.current = void 0, tn();
		let e = 0, t = (t) => {
			e || t?.target === _e.current || t && w(t) || (e = requestAnimationFrame(() => {
				e = 0, tn();
			}));
		};
		window.addEventListener("resize", t), window.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		});
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(() => t()) : null;
		return n && (_e.current && n.observe(_e.current), M.trigger.current && n.observe(M.trigger.current)), () => {
			cancelAnimationFrame(e), window.removeEventListener("resize", t), window.removeEventListener("scroll", t, { capture: !0 }), n?.disconnect();
		};
	}, [
		G,
		tn,
		M.trigger
	]);
	let rn = f(null);
	q(() => {
		let e = en.current, t = M.trigger.current;
		if (G && _t && e && t && W.current) return rn.current = uc(t, W.current, e.from, e.item), () => {
			rn.current?.remove(), rn.current = null, en.current = null;
		};
	}, [
		G,
		_t,
		M.point,
		M.trigger
	]), q(() => {
		M.open || rn.current?.drop();
	}, [M.open]);
	let an = f(c);
	q(() => {
		an.current = c;
	}, [c]), q(() => {
		if (M.sub || !G) return;
		let e = W.current, t = et.current, n = _e.current, r = gt();
		if (!e || !r || !t || !n) return;
		let i = M.open, a = M.point;
		if (i && a !== lt.current && (ct.current = null, ie(null), Z(null)), lt.current = a, P && i && (e.style.opacity = ""), P && !i && !oe() && !N?.error) {
			let t = null;
			return ht(N, (n) => {
				let r = 1 - Math.min(1, Math.max(0, n - (t ??= n)) / cl);
				return e.style.opacity = String(r * r), r > 0 || (ct.current = null, K(!1), !1);
			});
		}
		let o = ct.current ??= ci();
		return pa({
			immediate: P,
			state: o,
			opening: i,
			geometry: st,
			trigger: r,
			mask: t,
			inner: n,
			proxy: tt,
			scene: N,
			surface: ft,
			radius: F,
			replace: !a && !B,
			popupTint: an,
			onClosed() {
				ct.current = null, K(!1);
			}
		});
	}, [
		M.open,
		M.sub,
		gt,
		M.point,
		G,
		N,
		F,
		ft,
		tn,
		O,
		Z,
		B,
		P
	]), q(() => {
		if (M.sub) return;
		let e = gt();
		return () => {
			e && ta(e);
		};
	}, [
		M.sub,
		gt,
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
		if (!M.sub || !G || M.open && N?.controllers && !N.error && !ft) return;
		let e = W.current;
		if (!e) return;
		let t = +!!M.open, n = M.stacked ? {
			dampingRatio: .86,
			response: M.open ? .4 : .25
		} : M.open ? il : al, r = ge.current, i = M.stacked && M.trigger.current?.closest("[data-lg-menu-popup]") || null, a = i?.querySelector(":scope > [data-lg-menu-clip]") ?? null, o = () => {
			i && (i.style.scale = ""), a && (a.style.opacity = "");
		};
		if (N?.controllers && !N.error && ft && et.current) {
			let e = !!M.dismissing && !M.open;
			if (!oe() && (e || !M.instant)) return e || _(r, t, n), _c({
				state: r,
				opening: M.open,
				dismissing: e,
				stacked: !!M.stacked,
				geometry: st,
				scene: N,
				surface: ft,
				mask: et.current,
				parent: i,
				labels: a,
				row: M.stacked ? M.trigger.current : null,
				radius: F,
				onClosed: () => K(!1)
			});
		}
		let s = performance.now();
		if (M.dismissing && i && a && !oe() && !N?.error) {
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
			let u = ht(N, (e) => {
				let n = Math.max(0, Math.min(1, (e - t) / 84));
				return l(n), n < 1 || (h(r, 0), K(!1), !1);
			});
			return () => {
				u(), e.style.transform = "", e.style.transformOrigin = c, o();
			};
		}
		let c = () => {
			let t = r.value, n = st.current;
			if (M.stacked && n && et.current) {
				gc(i, a, t);
				let { box: r, alpha: o } = hc(t, n, !0, F);
				ft?.setShapes([ea(r, F, 0, o)], "stack"), et.current.style.clipPath = t >= 1 ? "" : `inset(0 ${r.x}px ${n.panel.height - r.height}px round ${F}px)`, e.style.opacity = String(Math.min(1, Math.max(0, t * 4)));
				return;
			}
			let o = dc + (1 - dc) * t;
			e.style.scale = Math.abs(o - 1) < .001 ? "" : String(o), e.style.opacity = t >= 1 ? "" : String(Math.max(0, Math.min(1, t * 2.2))), et.current && (et.current.style.opacity = String(Math.min(1, Math.max(0, (t - .45) / .45))));
		};
		if (oe() || M.instant || N?.error || P && !M.stacked) {
			h(r, t), c(), o(), M.open && (ft?.setShapes([], "stack"), et.current && (et.current.style.clipPath = "")), M.open || K(!1);
			return;
		}
		_(r, t, n);
		let l = (e) => {
			let t = v(r, Math.max(0, (e - s) / 1e3));
			return s = Math.max(s, e), c(), t ? !0 : (o(), M.open && M.stacked && ft?.setShapes([], "stack"), M.open || K(!1), !1);
		};
		c();
		let u = ht(N, l, !0);
		return () => {
			u(), o();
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
		ft,
		F
	]);
	let on = M.open && X.stacked, sn = a((e) => {
		if (!e) return;
		W.current?.removeAttribute("data-lg-pointer"), e.focus({ preventScroll: !0 });
		let t = _e.current;
		if (t) {
			let n = e.offsetTop - hu, r = e.offsetTop + e.offsetHeight + hu;
			n < t.scrollTop ? t.scrollTop = n : r > t.scrollTop + t.clientHeight && (t.scrollTop = r - t.clientHeight);
		}
		ie(e);
	}, []), { rows: cn, sub: ln } = M;
	if (q(() => {
		if (ln || !M.open) return;
		let e = (e) => {
			let t = W.current, n = t?.getRootNode(), r = e && (n instanceof Document || n instanceof ShadowRoot) ? n.elementFromPoint(e.x, e.y)?.closest(iu) : null, i = r && r.closest("[data-lg-menu-popup]") === t ? r : null;
			return i && t?.setAttribute("data-lg-pointer", ""), ie(i), i;
		};
		return cn.current = e, () => {
			cn.current === e && (cn.current = null);
		};
	}, [
		M.open,
		ln,
		cn
	]), s(() => {
		if (!M.open) return;
		let e = W.current;
		if (!e) return;
		let t = () => he(e), n = M.focusOnOpen.current;
		if (M.focusOnOpen.current = null, n === "first" || n === "last" || n === "selected") {
			let r = t().filter((e) => !e.hasAttribute("data-lg-menu-back")), i = n === "selected" && r.find((e) => e.getAttribute("aria-selected") === "true") || r.at(n === "last" ? -1 : 0);
			i ? sn(i) : e.focus({ preventScroll: !0 });
		} else n !== "none" && e.focus({ preventScroll: !0 });
	}, [
		M.open,
		M.focusOnOpen,
		sn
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
		M.open || (ut.current = !1, clearTimeout(ce.current), ce.current = void 0, J.current = null, Y.current = null, le.current = {
			text: "",
			at: 0
		}, ie(null), Z(null));
	}, [M.open, Z]), !G) return null;
	let un = (e) => {
		let t = W.current;
		if (e.defaultPrevented || !t || e.target.closest?.("[data-lg-menu-popup]") !== t) return;
		let n = he(t), r = n.findIndex((e) => e === document.activeElement), i = null, a = getComputedStyle(t).direction === "rtl", o = n[r]?.closest("[data-lg-menu-actions]");
		if (o && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
			e.preventDefault();
			let t = n.filter((e) => o.contains(e)), i = e.key === "ArrowRight" === a ? -1 : 1;
			sn(t[(t.indexOf(n[r]) + i + t.length) % t.length]);
		} else {
			switch (_e.current?.hasAttribute("data-lg-upward") ? e.key === "ArrowDown" ? "ArrowUp" : e.key === "ArrowUp" ? "ArrowDown" : e.key : e.key) {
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
					let t = performance.now(), i = le.current, a = e.key.toLocaleLowerCase();
					if (i.text = t - i.at > ou || i.text === a ? a : i.text + a, i.at = t, i.text === " ") return;
					let o = (e) => (e.dataset.lgLabel ?? e.textContent ?? "").trim().toLowerCase(), s = r, c = [...n.slice(s + +(i.text.length === 1)), ...n].find((e) => o(e).startsWith(i.text));
					c && (e.preventDefault(), sn(c));
					return;
				}
			}
			e.preventDefault(), sn(n[(i + n.length) % n.length]);
		}
	};
	return /* @__PURE__ */ R("div", {
		...j,
		ref: $,
		id: M.popupId,
		role: O,
		"aria-labelledby": j["aria-label"] ? void 0 : j["aria-labelledby"] ?? M.triggerId,
		inert: !M.open,
		"data-lg-menu-tree": M.rootId,
		"data-lg-menu-subpanel": M.sub ? "" : void 0,
		"data-lg-menu-covered": on ? "" : void 0,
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
			transformOrigin: M.sub ? void 0 : H === "end" ? "100% 0%" : H === "center" ? "50% 0%" : "0% 0%",
			width: g,
			borderRadius: F,
			"--lg-menu-radius": `${F}px`,
			...b
		},
		onKeyDown: Q(un, S),
		onPointerMove: Q((e) => {
			if (!M.open || on || e.pointerType === "touch") return;
			let t = {
				x: e.clientX,
				y: e.clientY
			}, n = Y.current;
			Y.current = t;
			let r = e.target instanceof Element ? e.target : null;
			if (r && r.closest("[data-lg-menu-popup]") !== W.current) {
				clearTimeout(ce.current), ce.current = void 0, J.current = null;
				return;
			}
			let i = r?.closest(iu) ?? null;
			if (!i && !fe && ie(null), !i || i === re) {
				i === re && (clearTimeout(ce.current), ce.current = void 0, J.current = null);
				return;
			}
			if (J.current === i) return;
			let a = () => {
				if (ce.current = void 0, J.current = null, !ae.current) return;
				W.current?.setAttribute("data-lg-pointer", ""), ie(i), i.focus({ preventScroll: !0 });
				let e = i.hasAttribute("data-lg-menu-stack") ? null : i.dataset.lgSubmenu ?? null;
				e !== fe && Z(e);
			};
			clearTimeout(ce.current), ce.current = void 0, J.current = null;
			let o = W.current?.getRootNode(), s = fe !== null && i.dataset.lgSubmenu !== fe && (o instanceof Document || o instanceof ShadowRoot) ? o.getElementById(`${fe}-popup`) : null;
			s && n && pu(n, t, s.getBoundingClientRect()) ? (J.current = i, ce.current = window.setTimeout(a, au)) : a();
		}, C),
		onPointerLeave: Q(() => {
			clearTimeout(ce.current), ce.current = void 0, J.current = null, fe === null && M.open && W.current?.matches(":focus-within") !== !1 && (ie(null), W.current?.focus({ preventScroll: !0 }));
		}, T),
		children: /* @__PURE__ */ R(ne, {
			value: ft,
			children: /* @__PURE__ */ z(ul, {
				value: pe,
				children: [!M.sub && !M.point && !B && !(!N || N.error) && /* @__PURE__ */ R("div", {
					ref: ot,
					"data-lg-menu-face-proxy": "",
					"data-lg-ignore": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ z("div", {
					ref: et,
					inert: on,
					"data-lg-menu-clip": "",
					"data-lg-ignore": "",
					children: [
						nt.up && /* @__PURE__ */ R("div", {
							"data-lg-scroll-cue": "up",
							"aria-hidden": "true",
							onClick: () => _e.current?.scrollBy({
								top: -140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ R("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ R("path", { d: "M4.5 9.75 8 6.25l3.5 3.5" })
							})
						}),
						/* @__PURE__ */ z("div", {
							ref: _e,
							"data-lg-menu-content": "",
							"data-scroll-top": nt.up ? "" : void 0,
							"data-scroll-bottom": nt.down ? "" : void 0,
							onScroll: it,
							children: [
								/* @__PURE__ */ R(ad, { target: on || !M.open ? null : re }),
								M.stacked && /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z("div", {
									"data-lg-menu-back": "",
									"data-lg-menu-item": "",
									role: "menuitem",
									tabIndex: -1,
									onClick: () => M.setOpen(!1, "trigger"),
									onKeyDown: (e) => {
										(e.key === "Enter" || e.key === " ") && (e.preventDefault(), M.setOpen(!1, "trigger"));
									},
									children: [M.back, /* @__PURE__ */ R("svg", {
										"data-lg-menu-chevron": "",
										viewBox: "0 0 24 24",
										"aria-hidden": "true",
										children: /* @__PURE__ */ R("path", { d: "M5 9L12 16L19 9" })
									})]
								}), /* @__PURE__ */ R(ld, {})] }),
								x
							]
						}),
						nt.down && /* @__PURE__ */ R("div", {
							"data-lg-scroll-cue": "down",
							"aria-hidden": "true",
							onClick: () => _e.current?.scrollBy({
								top: 140,
								behavior: "smooth"
							}),
							children: /* @__PURE__ */ R("svg", {
								viewBox: "0 0 16 16",
								children: /* @__PURE__ */ R("path", { d: "M4.5 6.25 8 9.75l3.5-3.5" })
							})
						})
					]
				})]
			})
		})
	});
}
function ad({ target: e }) {
	return q(() => {
		if (e) return e.setAttribute("data-lg-menu-active", ""), e.dataset.lgTint && e.style.setProperty("--lg-row-tint", e.dataset.lgTint), () => {
			e.removeAttribute("data-lg-menu-active"), e.style.removeProperty("--lg-row-tint");
		};
	}, [e]), null;
}
function od({ onSelect: e, closeOnSelect: n = !0, disabled: r = !1, icon: a, subtitle: o, destructive: s, detail: c, role: l = "menuitem", checked: u, current: d, tint: p, label: m, render: h, children: g, onClick: _, onKeyDown: v, ref: y, ...b }) {
	let x = dl("GlassMenuItem"), S = ir(r, "row"), C = f(null), w = me(C, y, nu(h)), T = () => {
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
	}, D = /* @__PURE__ */ z(L, { children: [
		a !== void 0 && /* @__PURE__ */ R("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: a
		}),
		/* @__PURE__ */ z("span", {
			"data-lg-menu-label": "",
			children: [g, o != null && /* @__PURE__ */ R("span", {
				"data-lg-menu-subtitle": "",
				children: o
			})]
		}),
		c !== void 0 && /* @__PURE__ */ R("span", {
			"data-lg-menu-detail": "",
			children: c
		}),
		l !== "menuitem" && /* @__PURE__ */ R("svg", {
			"data-lg-menu-check": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: u && /* @__PURE__ */ R("path", { d: "M5 14L8.5 17.5L19 6.5" })
		})
	] });
	if (h && i(h)) {
		let e = ar(tu(h), {
			...b,
			...E
		});
		return r && (e.onClick = E.onClick, e.onKeyDown = E.onKeyDown), t(ru(h), {
			...e,
			ref: w
		}, D);
	}
	return /* @__PURE__ */ R("div", {
		...b,
		...E,
		ref: w,
		children: D
	});
}
function sd(e) {
	return /* @__PURE__ */ R("div", {
		role: "group",
		"data-lg-menu-actions": "",
		...e
	});
}
function cd(e) {
	return /* @__PURE__ */ R("div", {
		role: "presentation",
		"data-lg-menu-heading": "",
		...e
	});
}
function ld(e) {
	return /* @__PURE__ */ R("div", {
		role: "separator",
		"data-lg-menu-separator": "",
		...e
	});
}
function ud({ onOpenChange: t, presentation: n, children: r, ...l }) {
	let u = dl("GlassMenuSubmenu"), p = se(), m = n ?? (mt(p) ? "side" : "stack"), h = o(ul), g = c(), _ = f(t);
	q(() => {
		_.current = t;
	}, [t]);
	let v = f(null), y = f(null), b = h?.openSub === g, x = m === "stack", S = e.toArray(r).find((e) => i(e) && e.type === dd)?.props, C = f(!1);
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
		back: /* @__PURE__ */ z(L, { children: [S?.icon && /* @__PURE__ */ R("span", {
			"data-lg-menu-icon": "",
			"aria-hidden": "true",
			children: S.icon
		}), /* @__PURE__ */ R("span", {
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
	return /* @__PURE__ */ R("div", {
		"data-lg-menu-submenu": "",
		...l,
		children: /* @__PURE__ */ R(ll, {
			value: E,
			children: r
		})
	});
}
function dd({ icon: e, subtitle: t, destructive: n, detail: r, disabled: i = !1, tint: a, label: o, current: s, children: c, ref: l, onClick: u, onKeyDown: d, ...f }) {
	let p = dl("GlassMenuSubmenuTrigger"), m = ir(i, "row"), h = me(p.trigger, l), g = p.popupId.slice(0, -6);
	return /* @__PURE__ */ z("div", {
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
			e !== void 0 && /* @__PURE__ */ R("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ z("span", {
				"data-lg-menu-label": "",
				children: [c, t != null && /* @__PURE__ */ R("span", {
					"data-lg-menu-subtitle": "",
					children: t
				})]
			}),
			r !== void 0 && /* @__PURE__ */ R("span", {
				"data-lg-menu-detail": "",
				children: r
			}),
			/* @__PURE__ */ R("svg", {
				"data-lg-menu-chevron": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ R("path", { d: "M9 6L15 12L9 18" })
			})
		]
	});
}
function fd({ side: e = "right", offset: t = -5, ...n }) {
	return /* @__PURE__ */ R(td, {
		side: e,
		align: "start",
		offset: t,
		...n
	});
}
// src/react/panel-transition.ts
var pd = .16, md = (e) => Math.min(1, Math.max(0, e)), hd = (e, t) => Math.max(.01, t + (1 - t) * e), gd = (e, t, n) => ({
	x: t.x + (e.x - t.x) * n,
	y: t.y + (e.y - t.y) * n,
	width: e.width * n,
	height: e.height * n
});
function _d(e, { panel: t, button: n }, r, i, a = !1) {
	let o = hd(e, pd), s = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, c = Math.min(r, t.width / 2, t.height / 2), l = i ? ha(t, r, n) : null;
	return eo(t, [
		c,
		c,
		c,
		c
	], l, a).map((t) => ({
		...t,
		rect: gd(t.rect, s, o),
		radii: t.radii.map((e) => e * o),
		merge: t.merge * o,
		alpha: md(e * 2)
	}));
}
var ef = (e) => {
	let t = md((e - .55) / .4);
	return t * t * (3 - 2 * t);
};
function tf({ enabled: e, open: t, panel: n, mask: r, inner: i, trigger: o, geometry: s, surface: c, held: l, radius: u, arrow: d, replace: p, onClosed: m }) {
	let h = se(), g = !mt(h), _ = e && !p && !!h?.controllers && !h.error, v = !p && mt(h), y = f(null), b = f(null);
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
		l.current = null, t && c?.element.isConnected && c.setShapes(e && d ? _d(1, e, u, !0, g) : [], "callout"), y.current?.(), y.current = null, r.current && (r.current.style.clipPath = r.current.style.opacity = "");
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
			if (y.current ??= da(h, c.element), l.current = _d(e, n, u, d, g), c.setShapes(l.current, "callout"), t) {
				let t = b.current ??= la();
				a = t.push(h, c, e), t.visible || (a = e);
			} else b.current = null;
		}
		if (a === void 0) return;
		let o = hd(a, pd), f = _d(a, n, u, !1)[0].rect, { width: p, height: m } = n.panel;
		i.style.opacity = String(ef(a)), i.style.clipPath = t && a >= .998 ? "" : `inset(${f.y}px ${p - f.x - f.width}px ${m - f.y - f.height}px ${f.x}px round ${u * o}px)`;
	};
	gr(t, !1, (e) => {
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
				opacity: String(md(e))
			}), i.current && (i.current.style.opacity = "");
			return;
		}
		let a = `scale(${hd(e, pd)})`;
		if (p && r) {
			let { button: t, panel: n } = r, i = hd(e, t.width / (n.width || 1)), o = hd(e, t.height / (n.height || 1));
			a = `translate(${t.x * (1 - e)}px,${t.y * (1 - e)}px) scale(${i},${o})`;
		}
		let c = md(e * (p ? 5 : 2));
		i.current && $(h, i.current, { opacity: String(md((e - .3) * 2)) }), $(h, t, {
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
var nf = os, rf = ss, af = ms, of = us;
function sf(e) {
	return /* @__PURE__ */ R(cf, { ...e });
}
function cf({ container: e, ...t }) {
	let n = o(te), r = e ?? n?.root ?? (typeof document > "u" ? null : document.body);
	return r ? B(/* @__PURE__ */ R(W, {
		value: null,
		children: /* @__PURE__ */ R(lf, { ...t })
	}), r) : null;
}
function lf({ side: e = "auto", align: t = "center", offset: n, arrow: r = !0, replaceTrigger: i = !1, radius: a, material: c, tint: l, appearance: u, adaptive: d, width: m = 300, maxHeight: g = 1e400, autoFocus: y = !0, keepMounted: b = !1, ref: x, style: S, children: C, onPointerDownCapture: T, onFocusCapture: E, onKeyDown: O, inset: k, ...A }) {
	let j = k?.along ?? 0, M = k?.margin ?? 8, N = as("GlassPopoverPopup"), P = o(te)?.scene ?? null, F = a ?? (mt(P) ? 24 : 34), { open: I, trigger: L, dismissible: B, setOpen: V } = N, [H, ee] = p(I), [W, G] = p(null), K = f(null), re = f(null), ie = f(null), ae = i && !!P && !P.error, J = f(null), Y = f(null), se = f(null), ce = f(null), le = me(ce, N.setFaceHost), { merged: X, surface: ue } = no({
		pointAt: r && !i ? W : null,
		radius: F,
		material: c,
		tint: l,
		appearance: u,
		adaptive: d,
		ref: me(K, x),
		held: se,
		floating: k ? !0 : "popover"
	}), [de] = p(() => /* @__PURE__ */ new Set()), [fe] = p(() => ({
		x: D(),
		y: D()
	})), Z = f(/* @__PURE__ */ new WeakSet()), pe = f(!1);
	return I && !H && ee(!0), ln(I && !k), q(() => {
		if (!H) return;
		let a = L.current, o = K.current, s = ie.current, c = s?.firstElementChild;
		if (!a || !o || !s || !(c instanceof HTMLElement)) return;
		G(a), ae && (a.setAttribute("data-lg-hidden", ""), a.setAttribute("data-lg-popover-source", ""));
		let { x: l, y: u } = fe, d = l.value, f = u.value, p = /* @__PURE__ */ new Map(), m = (e, t) => e || t ? `${e}px ${t}px` : "", y = (e, t, n, r, i) => {
			let a = t - r, o = n - i;
			e.style.left !== a + "px" && (e.style.left = a + "px"), e.style.top !== o + "px" && (e.style.top = o + "px"), P?.controllers && (r || i || p.has(e)) && (P.glide(e, { translate: m(r, i) }, r || i ? hn(`${l.target}:${u.target}`, () => mn([l, u], () => [l.value - l.target, u.value - u.target])).plan(({ value: e }) => ({ translate: m(...e) })) : void 0), r || i ? p.set(e, {
				x: r,
				y: i
			}) : p.delete(e));
		}, b = () => {
			let e = l.value - d, t = u.value - f, n = P?.controllers && l.active ? l.value - l.target : 0, r = P?.controllers && u.active ? u.value - u.target : 0;
			if (e || t || o.style.left === "" || p.has(o)) {
				d = l.value, f = u.value, y(o, l.value, u.value, n, r);
				for (let i of de) {
					let a = p.get(i);
					y(i, parseFloat(i.style.left) + (a?.x ?? 0) + e, parseFloat(i.style.top) + (a?.y ?? 0) + t, n, r);
				}
			}
		}, x = _s(o), S = !0, C, T = (d = !1) => {
			let f = a.getBoundingClientRect();
			if (d && C && f.left === C.left && f.top === C.top && f.width === C.width && f.height === C.height) return;
			if (C = f, f.bottom < 0 || f.right < 0 || f.top > window.innerHeight || f.left > window.innerWidth) {
				o.style.visibility = "hidden";
				return;
			}
			o.style.visibility = "";
			let p = ec(x), m = tc(p, f), v = p.height - m.y - m.height, y = m.y - 13 - 8 >= Math.min(g, c.offsetHeight), w = e === "auto" ? mt(P) ? m.y > v ? "top" : "bottom" : y ? "top" : "bottom" : e, T = getComputedStyle(o).direction === "rtl" && (w === "top" || w === "bottom") && t !== "center" ? t === "start" ? "end" : "start" : t, E = n ?? (i ? 0 : r ? mt(P) ? 14 : 13 : 6), D = Math.min(g, c.offsetHeight), O = {
				width: o.offsetWidth,
				height: D
			}, k = i ? "over" : "beside", A = ed(m, O, w, T, E, j, k, p, M);
			if (!i && (A.side === "left" || A.side === "right") && (A.side === "left" ? m.x : p.width - m.x - m.width) - E - 8 < O.width && (A = ed(m, O, "bottom", T, E, 0, k, p)), !i && (A.side === "top" || A.side === "bottom")) {
				let e = (A.side === "top" ? m.y : v) - E - 8;
				e < D && (A = ed(m, {
					...O,
					height: Math.max(0, e)
				}, A.side, T, E, 0, k, p));
			}
			let N = Math.round(A.left), F = Math.round(A.top), I = m.x + m.width / 2 - N, L = m.y + m.height / 2 - F;
			J.current = {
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
			}, o.style.transformOrigin = i && !ae ? "0px 0px" : `${I}px ${L}px`;
			let R = S && o.style.left !== "" && !oe();
			for (let [e, t] of [[l, N], [u, F]]) R ? e.target !== t && _(e, t, {
				dampingRatio: .9,
				response: .34
			}) : !S && e.active ? (e.value += t - e.target, e.target = t) : h(e, t);
			S = !1, b(), o.dataset.side !== A.side && (o.dataset.side = A.side), s.style.maxHeight = A.maxHeight + "px";
		};
		T();
		let E = performance.now(), D = l.active || u.active ? da(P, o) : void 0, O = l.active || u.active ? ht(P, (e) => {
			let t = Math.max(0, e - E) / 1e3;
			return E = Math.max(E, e), v(l, t), v(u, t), b(), l.active || u.active ? !0 : (D?.(), !1);
		}, !0) : void 0, k = P?.animate(() => (P.layoutChanged && T(!0), !1), { movesLayout: !1 }), A = () => T(), N = typeof ResizeObserver > "u" ? null : new ResizeObserver(A);
		N?.observe(a), N?.observe(o), N?.observe(c);
		let F = (e) => {
			w(e) || e.target instanceof Node && o.contains(e.target) || T();
		};
		return window.addEventListener("scroll", F, !0), window.addEventListener("resize", A), () => {
			O?.(), D?.(), k?.();
			for (let [e, t] of p) e.style.left = parseFloat(e.style.left) + t.x + "px", e.style.top = parseFloat(e.style.top) + t.y + "px", P?.glide(e, { translate: "" });
			N?.disconnect(), window.removeEventListener("scroll", F, !0), window.removeEventListener("resize", A), ae && (ta(a), a.removeAttribute("data-lg-popover-source"), a.style.removeProperty("--_lg-source-opacity"));
		};
	}, [
		P,
		H,
		L,
		t,
		e,
		n,
		r,
		i,
		ae,
		g,
		m,
		j,
		M,
		fe,
		de
	]), q(() => {
		let e = K.current, t = re.current, n = ie.current, r = L.current;
		if (!H || !e || !t || !n || !r) return;
		if (!ae) {
			Y.current && (ue?.setShapes([], "morph"), Y.current = null, $(P, t, null), $(P, n, null), t.style.clipPath = "", t.style.opacity = "", n.style.transform = "", n.style.transformOrigin = "", n.style.filter = "");
			return;
		}
		let i = I && pe.current && !Y.current;
		return $(P, e, null), $(P, n, null), n.style.opacity = "", e.style.transform = "", e.style.opacity = "", pa({
			state: Y.current ??= ci(),
			opening: I,
			geometry: J,
			trigger: r,
			mask: t,
			inner: n,
			proxy: ce,
			scene: P,
			surface: ue,
			radius: F,
			replace: !0,
			immediate: i,
			onClosed() {
				Y.current = null, ee(!1);
			}
		});
	}, [
		I,
		H,
		L,
		ae,
		P,
		ue,
		F
	]), tf({
		enabled: H && !ae,
		open: I,
		panel: K,
		mask: re,
		inner: ie,
		trigger: L,
		geometry: J,
		surface: ue,
		held: se,
		radius: F,
		arrow: r,
		replace: i,
		onClosed: () => ee(!1)
	}), q(() => {
		let e = K.current;
		I && !pe.current && y && e && (es(e)[0] ?? e).focus({ preventScroll: !0 }), !I && pe.current && (e?.contains(document.activeElement) || document.activeElement === document.body) && L.current?.focus({ preventScroll: !0 }), pe.current = I;
	}, [
		I,
		y,
		L
	]), s(() => {
		if (!I || !B) return;
		let e = (e) => {
			!(e.target instanceof Node) || Z.current.has(e) || L.current?.contains(e.target) || K.current?.contains(e.target) || V(!1);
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
		L
	]), !H && !b ? null : /* @__PURE__ */ R("div", {
		...A,
		ref: X,
		role: N.role,
		id: N.popupId,
		"aria-labelledby": A["aria-labelledby"] ?? (!A["aria-label"] && N.hasTitle ? N.titleId : void 0),
		tabIndex: -1,
		inert: !I,
		hidden: !H || void 0,
		"data-lg-popover": "",
		style: {
			position: "fixed",
			zIndex: 46,
			width: m,
			borderRadius: F,
			...S
		},
		onKeyDown: (e) => {
			O?.(e), I && B && e.key === "Escape" && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), V(!1));
		},
		onPointerDownCapture: (e) => {
			Z.current.add(e.nativeEvent), T?.(e);
		},
		onFocusCapture: (e) => {
			Z.current.add(e.nativeEvent), E?.(e);
		},
		children: /* @__PURE__ */ z(ne, {
			value: ue,
			children: [ae && /* @__PURE__ */ R("div", {
				ref: le,
				"data-lg-menu-face-proxy": "",
				"data-lg-ignore": "",
				"aria-hidden": "true"
			}), /* @__PURE__ */ R(U, {
				value: de,
				children: /* @__PURE__ */ R("div", {
					"data-lg-popover-clip": "",
					ref: re,
					children: /* @__PURE__ */ R("div", {
						"data-lg-popover-scroll": "",
						ref: ie,
						children: /* @__PURE__ */ R("div", {
							"data-lg-popover-content": "",
							children: /* @__PURE__ */ R(cn, {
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
var uf = os, df = ss, ff = us, pf = ds;
function mf({ radius: e, width: t, children: n, ...r }) {
	let i = as("GlassActionSheetPopup"), a = mt(se()), [o, s] = p(!0);
	if (q(() => {
		i.open && s(!!i.trigger.current);
	}, [i.open, i.trigger]), !a && o) {
		let { solid: i, lowerRadius: a, backdrop: o, contained: s, ...c } = r;
		return /* @__PURE__ */ R(sf, {
			...c,
			"data-lg-action-sheet": "",
			radius: e,
			width: t ?? 240,
			children: n
		});
	}
	return /* @__PURE__ */ R(cs, {
		...r,
		"data-lg-action-sheet": "",
		placement: "bottom",
		radius: e ?? 30,
		width: t ?? 380,
		children: n
	});
}
function hf({ variant: e = "secondary", ...t }) {
	return /* @__PURE__ */ R(ps, {
		...t,
		"data-lg-sheet-action": e,
		variant: e === "cancel" ? "secondary" : e
	});
}
// src/react/edit-menu.tsx
var gf = 15, _f = 16, ep = n(null);
function tp({ open: e, ...t }) {
	let n = o(te)?.root ?? (typeof document > "u" ? null : document.body);
	return !e || !n ? null : B(/* @__PURE__ */ R(W, {
		value: null,
		children: /* @__PURE__ */ R(np, { ...t })
	}), n);
}
function np({ onOpenChange: e, at: t, ref: n, style: r, children: i, ...a }) {
	let [o, c] = p(null), l = me(c, n), u = f(e);
	q(() => {
		u.current = e;
	});
	let { x: d, y: m, width: h = 0, height: g = 0 } = t;
	return q(() => {
		if (!o) return;
		let e = ec(_s(o)), t = tc(e, {
			left: d,
			top: m,
			width: h,
			height: g
		}), n = t.x + t.width / 2 - o.offsetWidth / 2, r = t.y - gf - o.offsetHeight;
		o.style.left = `${Math.max(_f, Math.min(n, e.width - _f - o.offsetWidth))}px`, o.style.top = `${r >= _f ? r : t.y + t.height + gf}px`;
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
	}, [o]), /* @__PURE__ */ R(or, {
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
		children: /* @__PURE__ */ R(ep, {
			value: () => e?.(!1),
			children: i
		})
	});
}
function rp({ onSelect: e, onClick: t, onPointerDown: n, ...r }) {
	let i = o(ep);
	return /* @__PURE__ */ R(nr, {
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
var ip = 32, ap = 6, op = 60, sp = 120, cp = (e, t) => (e % t + t) % t;
function lp({ label: e, count: t, value: n, onValueChange: r, text: i, round: a, radius: o, style: s }) {
	let c = a ? op : 1, l = (a ? Math.floor(c / 2) * t : 0) + n, [u, d] = p(l), m = f(null), h = f(void 0), g = f(!1), _ = o * 2, v = () => {
		let e = m.current;
		if (e) for (let t of e.querySelectorAll("[data-lg-wheel-row]")) {
			let n = Number(t.dataset.index) * ip - e.scrollTop, r = n / o, i = Math.abs(r) < 1.5;
			if (t.style.visibility = i ? "" : "hidden", !i) continue;
			let a = Math.max(0, 1 - Math.abs(n) / ip), s = .92 + .08 * a;
			t.style.transform = `translateY(${o * Math.sin(r) - n}px) scale(${s},${s * Math.cos(r)})`, t.style.opacity = String(a > .5 ? 1 : .42 * Math.cos(r));
		}
	};
	q(() => {
		let e = m.current;
		e && ((cp(Math.round(e.scrollTop / ip), t) !== n || e.scrollTop === 0) && (e.scrollTop = l * ip), d(Math.round(e.scrollTop / ip)));
	}, [
		n,
		t,
		l
	]), q(v), q(() => () => window.clearTimeout(h.current), []);
	let y = t * c - 1, b = (e) => m.current?.scrollTo({
		top: e * ip,
		behavior: oe() ? "auto" : "smooth"
	}), x = () => {
		window.clearTimeout(h.current), h.current = window.setTimeout(() => {
			let e = m.current;
			if (!e || g.current) return;
			let i = Math.min(y, Math.max(0, Math.round(e.scrollTop / ip)));
			if (Math.abs(e.scrollTop - i * ip) > .75) return b(i);
			let o = cp(i, t);
			a && (e.scrollTop = (Math.floor(c / 2) * t + o) * ip), o !== n && r(o);
		}, sp);
	}, S = () => {
		let e = m.current;
		e && (d(Math.round(e.scrollTop / ip)), v(), x());
	}, C = (e) => {
		g.current = e, e || x();
	}, w = (e) => {
		let i = a ? cp(n + e, t) : Math.min(t - 1, Math.max(0, n + e));
		i !== n && r(i);
	}, T = Math.max(0, u - ap), E = Array.from({ length: Math.max(0, Math.min(y, u + ap) - T + 1) }, (e, t) => T + t);
	return /* @__PURE__ */ R("div", {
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
		children: /* @__PURE__ */ R("div", {
			"aria-hidden": "true",
			style: {
				position: "relative",
				height: (y + 1) * ip + _ - ip
			},
			children: E.map((e) => /* @__PURE__ */ R("div", {
				"data-lg-wheel-row": "",
				"data-index": e,
				style: {
					top: e * ip + (_ - ip) / 2,
					height: ip,
					lineHeight: `${ip}px`
				},
				onClick: () => b(e),
				children: i(cp(e, t))
			}, e))
		})
	});
}
// src/react/date-picker.tsx
var up = (e, t) => new Date(e, t + 1, 0).getDate(), dp = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), fp = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime();
function pp(e) {
	try {
		let t = new Intl.Locale(e ?? new Intl.DateTimeFormat().resolvedOptions().locale);
		return ((t.getWeekInfo?.() ?? t.weekInfo)?.firstDay ?? 7) % 7;
	} catch {
		return 0;
	}
}
function mp(e, t, n) {
	let r = (new Date(e, t, 1).getDay() - n + 7) % 7, i = [...Array.from({ length: r }, () => null), ...Array.from({ length: up(e, t) }, (e, t) => t + 1)];
	for (; i.length % 7;) i.push(null);
	return Array.from({ length: i.length / 7 }, (e, t) => i.slice(t * 7, t * 7 + 7));
}
function hp(e) {
	let [t, n] = p(!1);
	return /* @__PURE__ */ R(os, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ R(gp, { ...e })
	});
}
function gp({ value: e, defaultValue: t, onValueChange: n, mode: r = "date", min: i, max: a, locale: o, disabled: s, name: c, material: l, appearance: u, ref: f, ...m }) {
	let h = as("GlassDatePicker"), g = H(), [_] = p(() => t ?? /* @__PURE__ */ new Date()), [v, y] = ge(e, _, (e) => {
		n?.(e), g?.("selection");
	}), [b, x] = p(r === "time" ? "time" : "date"), S = me(h.trigger, f), C = d(() => ({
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
	return /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z("div", {
		role: "group",
		...m,
		ref: S,
		"data-lg-date-picker": "",
		children: [T.map((e) => /* @__PURE__ */ R("button", {
			type: "button",
			disabled: s,
			"aria-haspopup": "dialog",
			"aria-expanded": h.open && b === e,
			onClick: () => {
				h.setOpen(!(h.open && b === e)), x(e);
			},
			children: /* @__PURE__ */ R("span", {
				suppressHydrationWarning: !0,
				children: C[e].format(v)
			})
		}, e)), c && /* @__PURE__ */ R("input", {
			type: "hidden",
			name: c,
			value: v.toISOString(),
			suppressHydrationWarning: !0
		})]
	}), /* @__PURE__ */ R(cf, {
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
		children: b === "date" ? /* @__PURE__ */ R(em, {
			date: v,
			pick: w,
			min: i,
			max: a,
			locale: o
		}) : /* @__PURE__ */ R(tm, {
			date: v,
			pick: w,
			locale: o,
			format: C.time
		})
	})] });
}
var _p = ({ d: e, size: t }) => /* @__PURE__ */ R("svg", {
	viewBox: "0 0 24 24",
	width: t,
	height: t,
	fill: "none",
	stroke: "currentColor",
	"aria-hidden": "true",
	children: /* @__PURE__ */ R("path", {
		d: e,
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
});
function em({ date: e, pick: t, min: n, max: r, locale: i }) {
	let [a, o] = p({
		year: e.getFullYear(),
		month: e.getMonth()
	}), [s, c] = p(!1), l = f(null), u = f(!1), { year: m, month: h } = a, g = d(() => {
		let e = (e) => new Intl.DateTimeFormat(i, e), t = pp(i), n = e({ weekday: "short" }), r = e({ weekday: "long" }), a = e({ month: "long" });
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
	}, [i]), _ = (t, n = h, r = m) => new Date(r, n, t, e.getHours(), e.getMinutes(), e.getSeconds()), v = (e) => (!n || fp(e) >= fp(n)) && (!r || fp(e) <= fp(r)), y = (e) => {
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
	}, x = /* @__PURE__ */ new Date(), S = mp(m, h, g.first), C = e.getFullYear() === m && e.getMonth() === h;
	return /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z("div", {
		"data-lg-calendar-head": "",
		children: [/* @__PURE__ */ z("button", {
			type: "button",
			"data-lg-calendar-title": "",
			"aria-expanded": s,
			onClick: () => c(!s),
			children: [/* @__PURE__ */ R("span", {
				"aria-live": "polite",
				children: g.title.format(new Date(m, h, 1))
			}), /* @__PURE__ */ R(_p, {
				size: 16,
				d: s ? "m4 8.5 8 8 8-8" : "m8.5 4 8 8-8 8"
			})]
		}), !s && /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("button", {
			type: "button",
			"aria-label": "Previous month",
			onClick: () => y(-1),
			children: /* @__PURE__ */ R(_p, {
				size: 24,
				d: "M15.8 4 8 12l7.8 8"
			})
		}), /* @__PURE__ */ R("button", {
			type: "button",
			"aria-label": "Next month",
			onClick: () => y(1),
			children: /* @__PURE__ */ R(_p, {
				size: 24,
				d: "M8.2 4 16 12l-7.8 8"
			})
		})] })]
	}), s ? /* @__PURE__ */ z("div", {
		"data-lg-wheels": "",
		children: [/* @__PURE__ */ R(lp, {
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
				}), t(_(Math.min(e.getDate(), up(m, n)), n));
			}
		}), /* @__PURE__ */ R(lp, {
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
				}), t(_(Math.min(e.getDate(), up(n + 1, h)), h, n + 1));
			}
		})]
	}) : /* @__PURE__ */ z("div", {
		ref: l,
		"data-lg-calendar": "",
		"data-weeks": S.length,
		onKeyDown: b,
		children: [g.weekdays.map(({ short: e, long: t }) => /* @__PURE__ */ R("abbr", {
			title: t,
			children: e
		}, t)), S.flat().map((n, r) => {
			if (n === null) return /* @__PURE__ */ R("span", {}, `empty${r}`);
			let i = _(n), a = dp(i, e);
			return /* @__PURE__ */ R("button", {
				type: "button",
				"data-day": n,
				"aria-label": g.full.format(i),
				"aria-pressed": a,
				"aria-current": dp(i, x) ? "date" : void 0,
				disabled: !v(i),
				tabIndex: a || !C && n === 1 ? 0 : -1,
				onClick: () => t(i),
				children: n
			}, n);
		})]
	})] });
}
function tm({ date: e, pick: t, locale: n, format: r }) {
	let i = r.resolvedOptions().hour12 === !0, a = e.getHours(), o = e.getMinutes(), s = (t, n) => new Date(e.getFullYear(), e.getMonth(), e.getDate(), t, n, e.getSeconds()), c = d(() => [9, 15].map((e) => new Intl.DateTimeFormat(n, {
		hour: "numeric",
		hour12: !0
	}).formatToParts(new Date(2024, 0, 1, e)).find((e) => e.type === "dayPeriod")?.value ?? (e < 12 ? "AM" : "PM")), [n]), l = i ? 60 : 73;
	return /* @__PURE__ */ z("div", {
		"data-lg-wheels": "",
		children: [
			/* @__PURE__ */ R(lp, {
				label: "Hours",
				round: !0,
				radius: 72,
				style: { width: l },
				count: i ? 12 : 24,
				value: i ? a % 12 : a,
				text: (e) => String(i ? e || 12 : e).padStart(i ? 1 : 2, "0"),
				onValueChange: (e) => t(s(i ? e + (a >= 12 ? 12 : 0) : e, o))
			}),
			/* @__PURE__ */ R(lp, {
				label: "Minutes",
				round: !0,
				radius: 72,
				style: { width: l },
				count: 60,
				value: o,
				text: (e) => String(e).padStart(2, "0"),
				onValueChange: (e) => t(s(a, e))
			}),
			i && /* @__PURE__ */ R(lp, {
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
function nm(e, t) {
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
function rm(e, t, n) {
	let r = nm(t, n);
	if (e.firstElementChild?.getAttribute("d") !== r) {
		e.style.clipPath = `path(evenodd, "M-12 -12 H${t + 12} V${n + 12} H-12 Z ${r}")`;
		for (let t of e.children) t.setAttribute("d", r);
	}
}
// src/react/fields.tsx
function im({ path: e }) {
	return /* @__PURE__ */ R("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ R("path", { d: e })
	});
}
var am = "M6 6l12 12M6 18 18 6";
function om({ open: e, ring: t, end: n }) {
	let r = se(), i = le(), a = f(null), o = f(D(Number(e))), s = f([]);
	q(() => {
		s.current = [];
	}, [i, t]);
	let c = et(i, "search", (t, i, c) => {
		let l = Number(e), u = o.current;
		r?.reducedMotion ? h(u, l) : u.target !== l && _(u, l, {
			dampingRatio: .82,
			response: .32
		});
		let d = v(u, i), f = c.size.width || c.element.offsetWidth, p = c.size.height || c.element.offsetHeight;
		if (!p || !f) return {
			shapes: [],
			moving: !1
		};
		let m = p / 2, g = p + (f - p) * Math.max(0, u.value), y = n === (getComputedStyle(c.element).direction === "rtl") ? 0 : f - g, b = !1;
		if (a.current && r) {
			let e = s.current, { next: n, shown: i } = r.frameOf(c.element), o = e.at(-1);
			(r.reducedMotion || o?.height !== p) && (e.length = 0), e.length && o?.width === g && o.x === y || e.push({
				frame: n,
				at: t,
				width: g,
				height: p,
				x: y
			});
			let l = function(e, t, n) {
				for (; e[1] && (e[1].frame <= t || n - e[1].at > 250);) e.shift();
				return e[0];
			}(e, i, t);
			b = e.length > 1, rm(a.current, l.width, l.height), a.current.style.transform = "translateX(" + l.x + "px)";
		}
		return e && !d ? {
			shapes: [],
			moving: b
		} : {
			moving: d || b,
			shapes: [{
				role: "body",
				rect: {
					x: y,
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
	return q(() => {
		(o.current.target !== Number(e) || t && !a.current?.style.clipPath) && c();
	}, [
		c,
		e,
		t
	]), t ? /* @__PURE__ */ z("svg", {
		ref: a,
		"data-lg-search-ring": "",
		"aria-hidden": "true",
		width: "0",
		height: "0",
		fill: "none",
		children: [
			/* @__PURE__ */ R("path", {
				strokeWidth: "8",
				opacity: ".32"
			}),
			/* @__PURE__ */ R("path", { strokeWidth: "4.4" }),
			/* @__PURE__ */ R("path", { strokeWidth: "3" })
		]
	}) : null;
}
function sm({ label: e, placeholder: t, value: n, defaultValue: r = "", onValueChange: i, disabled: a, ref: o, onSend: s, sendLabel: c = "Send", expandable: l = !1, expanded: u, onExpandedChange: d, expandFromEnd: p = !1, closeLabel: m = "Close search", clearLabel: h = "Clear search", focusRing: g = !1, ..._ }) {
	let [v, y] = ge(n, r, i), b = f(null), x = me(b, o), S = f(null), [C, w] = ge(u, !1, d), T = !l || C || u === void 0 && !!v, E = () => {
		y(""), w(!1), S.current?.focus();
	}, D = /* @__PURE__ */ R(im, { path: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6" }), O = () => {
		y(""), b.current?.focus();
	}, k = () => {
		!a && s && v.trim() && (s(v.trim()), O());
	};
	return /* @__PURE__ */ z(or, {
		..._,
		radius: "capsule",
		"data-lg-expand-end": p || void 0,
		"data-lg-expand": l ? String(T) : void 0,
		"data-lg-field": s ? "composer" : "search",
		children: [
			!s && (l || g) && /* @__PURE__ */ R(om, {
				open: T,
				ring: g,
				end: p
			}),
			l ? /* @__PURE__ */ R(nr, {
				type: "button",
				ref: S,
				disabled: a,
				"aria-label": T ? m : e,
				"aria-expanded": T,
				onClick: () => {
					T ? E() : (w(!0), b.current?.focus());
				},
				children: p && T ? /* @__PURE__ */ R(im, { path: am }) : D
			}) : !s && D,
			/* @__PURE__ */ R("input", {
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
			s ? /* @__PURE__ */ R(nr, {
				type: "button",
				"data-lg-send": "",
				"aria-label": c,
				disabled: a || !v.trim(),
				onClick: k,
				children: /* @__PURE__ */ R(im, { path: "M12 20V4m-7 7 7-7 7 7" })
			}) : T && v && /* @__PURE__ */ R(nr, {
				type: "button",
				"aria-label": h,
				disabled: a,
				onClick: O,
				children: /* @__PURE__ */ R(im, { path: p ? "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9l6 6M9 15l6-6" : am })
			})
		]
	});
}
function cm(e) {
	return /* @__PURE__ */ R(sm, {
		label: "Search",
		...e
	});
}
function lm(e) {
	return /* @__PURE__ */ R(sm, {
		label: "Message",
		...e
	});
}
function um({ children: e, action: t, onDismiss: n, ...r }) {
	return /* @__PURE__ */ z(or, {
		...r,
		"data-lg-notice": "",
		radius: 22,
		children: [
			/* @__PURE__ */ R("output", { children: e }),
			t && /* @__PURE__ */ R(nr, {
				type: "button",
				onClick: t.onClick,
				children: t.label
			}),
			n && /* @__PURE__ */ R(nr, {
				type: "button",
				"aria-label": "Dismiss",
				onClick: n,
				children: /* @__PURE__ */ R(im, { path: am })
			})
		]
	});
}
// src/react/highlight.tsx
function dm({ target: e, radius: t, concentric: n = !0, tint: r = null }) {
	let i = ce(), a = le(), o = d(() => i?.createHighlightMachine({ reducedMotion: oe }), [i]), l = d(() => r && i && a ? i.resolveColor(r, a.element) : null, [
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
	]), p = et(a, `highlight${c()}`, (t, r, a) => {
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
// src/react/segmented-context.ts
var fm = n(null), pm = "[data-lg-segment]";
function mm(e, t, n) {
	if (e.defaultPrevented || !t) return;
	let r = [...t.querySelectorAll(pm)].filter((e) => !e.disabled && e.closest("[data-lg-segmented]") === t), i = r.findIndex((e) => e === document.activeElement);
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
var hm = .065, gm = .085;
function _m({ value: e, onValueChange: t, kind: n = "tabs", disabled: r = !1, appearance: i, name: o, ref: s, children: c, onPointerDown: l, onPointerMove: u, onPointerUp: m, onPointerCancel: h, onLostPointerCapture: g, onKeyDown: _, ...v }) {
	let y = se(), b = ce(), x = H(), [S, C] = p(null), w = me(C, s), T = f(null), [E, D] = p({
		lensHeight: 48,
		overhang: 46
	}), { ref: O, surface: k } = ue({
		radius: "capsule",
		material: "clear",
		tint: null,
		appearance: i,
		body: !1,
		lensHeight: E.lensHeight,
		overhang: E.overhang
	}), A = f(null), j = f(null), M = f(null), N = ae(), P = f(null), F = f(1), I = f(null), B = f(e);
	q(() => {
		B.current = e;
	}, [e]);
	let V = a((e) => {
		e !== B.current && (t?.(e), x?.("selection"));
	}, [t, x]), ee = et(k, "lens", (e, t) => {
		let n = A.current;
		if (!n || !b) return {
			shapes: [],
			moving: !1
		};
		let r = n.advance(t, e), i = r.moving && P.current ? P.current : r.lens;
		P.current = r.lens;
		let a = +!r.raised;
		oe() ? F.current = a : F.current += (a - F.current) * (1 - Math.exp(-t / (a ? gm : hm))), Math.abs(a - F.current) < .004 && (F.current = a);
		let o = n.touching ? S?.querySelectorAll("[data-lg-segment]")[r.highlighted] ?? null : null;
		I.current !== o && (I.current?.removeAttribute("data-lg-held"), o?.setAttribute("data-lg-held", ""), I.current = o);
		let s = T.current;
		return s && (s.style.width = `${i.width}px`, s.style.height = `${i.height}px`, s.style.setProperty("--_lg-r", `${i.height / 2}px`), s.style.translate = `${i.x}px ${i.y}px`, s.style.opacity = B.current === null ? "0" : String(F.current)), lt(y, S, [], !r.moving && F.current === 1 && i.width > 0), {
			shapes: b.liftedShapes(r),
			moving: r.moving || F.current !== a
		};
	}, "still"), te = a(() => {
		if (!S || !b) return null;
		let e = [...S.querySelectorAll(pm)].filter((e) => e.closest("[data-lg-segmented]") === S), t = {
			bar: {
				x: 0,
				y: 0,
				width: S.offsetWidth,
				height: S.offsetHeight
			},
			segments: e.map((e) => ut(e, S)),
			disabled: e.map((e) => e.disabled),
			dpr: window.devicePixelRatio || 1
		}, n = e.map((e) => e.dataset.value ?? "");
		j.current = {
			layout: t,
			values: n
		};
		let r = Math.max(0, n.indexOf(B.current ?? ""));
		A.current ? A.current.layout(t) : A.current = b.createLensMachine(t, r, {
			reducedMotion: oe,
			profile: "segmented"
		});
		let i = b.lensRoom(t, "segmented");
		return D((e) => e.lensHeight === i.lensHeight && e.overhang === i.overhang ? e : i), ee(), A.current;
	}, [
		S,
		b,
		ee
	]);
	q(() => {
		if (!S || (te(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => te()), t = () => {
			e.disconnect(), e.observe(S);
			for (let t of S.querySelectorAll(pm)) e.observe(t);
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
		t && n >= 0 && n !== t.selected && t.select(n), ee();
	}, [e, ee]);
	let U = gt(() => {
		let t = A.current, n = j.current?.values.indexOf(e ?? "") ?? -1;
		!t || t.touching || n < 0 || n === t.selected || (t.select(n), ee());
	}), ne = (e) => {
		let t = r ? null : te(), n = j.current?.layout;
		if (!t || !n) return !1;
		let i = eh(n, e.x);
		return i < 0 || n.disabled?.[i] ? !1 : (t.press(i, e), ee(), !0);
	}, W = (e) => {
		A.current?.move(e), ee();
	}, G = (e) => {
		let t = A.current;
		if (!t?.touching) return;
		let n = j.current?.values[t.release(e)];
		e && (n !== void 0 && (V(n), U()), N.mark()), ee();
	};
	q(() => {
		r && A.current?.touching && (M.current = null, A.current.release(!1), ee());
	}, [r, ee]);
	let K = ft(y, S, {
		down: ne,
		move: W,
		up(e, t) {
			e && t && W(t), G(e);
		}
	}, !r), ie = d(() => ({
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
	q(() => {
		let e = [...S?.querySelectorAll("[data-lg-segment]") ?? []];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	});
	let J = (e) => (t) => {
		t.pointerId === M.current && (e && S && W(dt(t, S)), M.current = null, G(e || t.isTrusted && !!A.current?.dragging));
	};
	return /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z("div", {
		...v,
		ref: w,
		role: n === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": r || void 0,
		"data-lg-segmented": "",
		"data-lg-solid": "",
		onKeyDown: Q((e) => mm(e, S, V), _),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !S || M.current !== null && M.current !== e.pointerId || K && e.pointerType === "touch" || ne(dt(e, S)) && (M.current = e.pointerId, re(S, e.pointerId));
		}, l),
		onPointerMove: Q((e) => {
			S && e.pointerId === M.current && W(dt(e, S));
		}, u),
		onPointerUp: Q(J(!0), m),
		onPointerCancel: Q(J(!1), h),
		onLostPointerCapture: Q(J(!1), g),
		children: [
			/* @__PURE__ */ R("span", {
				ref: T,
				"aria-hidden": "true",
				"data-lg-segment-face": ""
			}),
			/* @__PURE__ */ R(fm, {
				value: ie,
				children: c
			}),
			/* @__PURE__ */ R("span", {
				ref: O,
				"aria-hidden": "true",
				"data-lg-thumb-stage": ""
			})
		]
	}), n === "radio" && o !== void 0 && /* @__PURE__ */ R("input", {
		type: "hidden",
		name: o,
		value: e ?? ""
	})] });
}
function eh(e, t) {
	let n = -1, r = 1e400;
	return e.segments.forEach((e, i) => {
		let a = Math.abs(e.x + e.width / 2 - t);
		a < r && ([n, r] = [i, a]);
	}), n;
}
// src/react/segmented.tsx
var th = (e, t, n) => t >= e.x && t < e.x + e.width && n >= e.y && n < e.y + e.height;
function nh({ value: e, defaultValue: t = null, onValueChange: n, ...r }) {
	let i = se(), [a, o] = ge(e, t, (e) => {
		e !== null && n?.(e);
	}), s = i !== null && !mt(i) && !r.floating && [
		r.material,
		r.tint,
		r.radius,
		r.segmentRadius
	].every((e) => e == null) ? _m : rh;
	return /* @__PURE__ */ R(s, {
		...r,
		value: a,
		onValueChange: o
	});
}
function rh({ value: e, defaultValue: t = null, onValueChange: n, kind: r = "tabs", disabled: i = !1, specular: o, material: s, tint: c, radius: l = "capsule", segmentRadius: u, labelsInGlass: m = !0, bleed: h, floating: g = !1, appearance: _, name: v, ref: y, children: b, onPointerDown: x, onPointerMove: S, onPointerLeave: C, onPointerUp: w, onPointerCancel: T, onLostPointerCapture: E, onKeyDown: D, fold: O, ...k }) {
	let j = se(), M = "data-lg-tabbar" in k, N = ce(), P = H(), [F, I] = ge(e, t, (e) => {
		e !== null && (n?.(e), P?.("selection"));
	}), [B, V] = p(0), [ee, te] = p(0), U = g && (s ?? j?.material) === "regular", { ref: W, surface: G, element: K } = ue({
		specular: o,
		radius: l,
		material: s,
		tint: c,
		labelsInGlass: m,
		bleed: h,
		lensHeight: B,
		overhang: ee,
		body: !0,
		floating: g && !U,
		appearance: _,
		steady: !!O
	}), ie = me(W, y), J = f(void 0), Y = f(g), le = f(null), X = f(null), de = f([]), fe = f(null), Z = f(null), pe = f(null), he = ae(), _e = f(F);
	q(() => {
		_e.current = F;
	}, [F]);
	let tt = et(G, "lens", (e, t) => {
		let n = le.current, r = X.current?.layout;
		if (!n || !r || !N) return {
			shapes: [],
			moving: !1
		};
		let i = n.advance(t, e), a = N.lensShapes(i, {
			bar: l,
			segment: u ?? null,
			restBar: r.bar,
			tabBar: M,
			selectionColor: J.current
		}), o = O?.current?.(a, r.bar, de.current, e, t);
		return o ? {
			shapes: o.shapes,
			moving: o.moving || i.moving
		} : {
			shapes: a,
			moving: i.moving
		};
	}, "still"), nt = a(() => {
		if (!K) return null;
		let e = [...K.querySelectorAll(pm)].filter((e) => e.closest("[data-lg-segmented]") === K), t = {
			layout: {
				bar: {
					x: 0,
					y: 0,
					width: K.offsetWidth,
					height: K.offsetHeight
				},
				segments: e.map((e) => ut(e, K)),
				disabled: e.map((e) => e.disabled),
				dpr: window.devicePixelRatio || 1
			},
			values: e.map((e) => e.dataset.value ?? "")
		};
		return X.current = t, t;
	}, [K]), rt = a(() => {
		let e = nt();
		if (!e || !N || !K) return null;
		let t = Math.max(0, e.values.indexOf(_e.current ?? ""));
		J.current = N.resolveColor("var(--_lg-selection, #0091ff)", K) ?? void 0;
		let n = M ? Math.max(4, (Number.parseFloat(getComputedStyle(K).paddingInlineStart) || 8) - 4) : 0, r = M ? {
			...e.layout,
			segments: e.layout.segments.map((e) => ({
				...e,
				x: e.x - n,
				width: e.width + n * 2
			}))
		} : e.layout, i = M && de.current.length === 1 != (r.segments.length === 1);
		de.current = r.segments, !le.current || Y.current !== g ? (Y.current = g, le.current = N.createLensMachine(r, t, {
			reducedMotion: oe,
			profile: g ? "tabBar" : "segmented"
		})) : (le.current.layout(r), i ? le.current.select(t, !1) : _e.current !== null && t !== le.current.selected && le.current.select(t, !O?.current));
		let a = N.lensRoom(r, g ? "tabBar" : "segmented");
		return V(a.lensHeight), te(a.overhang), tt(), le.current;
	}, [
		K,
		nt,
		tt,
		N,
		g,
		O,
		M
	]);
	q(() => {
		if (!K) return;
		rt();
		let e = typeof ResizeObserver < "u" ? new ResizeObserver(() => rt()) : null, t = () => {
			if (e) {
				e.disconnect(), e.observe(K);
				for (let t of K.querySelectorAll(pm)) e.observe(t);
			}
		};
		t();
		let n = new MutationObserver(() => {
			t(), rt();
		});
		n.observe(K, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["disabled", "data-value"]
		});
		let r = new MutationObserver(() => {
			if (!N) return;
			let e = N.resolveColor("var(--_lg-selection, #0091ff)", K) ?? void 0;
			String(e) !== String(J.current) && (J.current = e, tt());
		});
		r.observe(K, {
			attributes: !0,
			attributeFilter: [
				"style",
				"class",
				"data-lg-tone"
			]
		});
		for (let e = K.parentElement; e; e = e.parentElement) r.observe(e, {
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
		K,
		rt,
		N,
		tt
	]), q(() => {
		let e = le.current, t = X.current?.values;
		if (!e || !t) return;
		let n = t.indexOf(F ?? "");
		n >= 0 && n !== e.selected && (e.select(n), tt());
	}, [F, tt]);
	let it = gt(() => {
		let e = le.current, t = X.current?.values.indexOf(F ?? "") ?? -1;
		!e || e.touching || t < 0 || t === e.selected || (e.select(t), tt());
	}), at = (e) => {
		let t = X.current?.values[e];
		t !== void 0 && (I(t), it());
	}, ot = (e) => {
		let t = X.current?.layout;
		return t ? t.segments.findIndex((n) => th({
			...n,
			y: 0,
			height: t.bar.height
		}, e.x, e.y)) : -1;
	}, st = (e) => {
		let t = X.current?.layout;
		if (!t || t.segments.length === 0) return null;
		let n = ot(e);
		if (n < 0) {
			let r = 1e400;
			t.segments.forEach((t, i) => {
				let a = Math.abs(t.x + t.width / 2 - e.x);
				a < r && (r = a, n = i);
			});
		}
		return t.disabled?.[n] ? null : n;
	}, ct = (e) => {
		if (i) return !1;
		let t = rt(), n = t && M ? A(de.current, e.x) : st(e);
		return n === null || n < 0 || X.current?.layout.disabled?.[n] ? !1 : t ? (t.press(n, e), tt(), !0) : (fe.current = n, !0);
	}, lt = (e) => {
		pe.current !== e && (pe.current = e, le.current?.hover(e), tt());
	}, $ = (e) => {
		fe.current === null ? (le.current?.move(e), tt()) : fe.current = st(e) ?? -1;
	}, pt = (e) => {
		let t = le.current, n = fe.current ?? t?.release(e);
		fe.current = null, n !== void 0 && (e && (at(n), he.mark()), tt());
	};
	q(() => {
		let e = le.current;
		i && (fe.current = null, Z.current = null, e?.touching && (e.release(!1), tt()));
	}, [i, tt]);
	let mt = ft(j, K, {
		down: ct,
		move: $,
		up(e, t) {
			e && t && $(t), pt(e);
		}
	}, !i), ht = a((e) => I(e), [I]), _t = d(() => ({
		value: F,
		kind: r,
		disabled: i,
		select: ht,
		consumeClick: he.consume
	}), [
		F,
		r,
		i,
		ht,
		he
	]);
	return q(() => {
		if (!K) return;
		let e = [...K.querySelectorAll(pm)];
		if (e.some((e) => e.tabIndex === 0)) return;
		let t = e.find((e) => !e.disabled);
		t && (t.tabIndex = 0);
	}), /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("div", {
		...k,
		ref: ie,
		role: r === "radio" ? "radiogroup" : "tablist",
		"aria-orientation": "horizontal",
		"aria-disabled": i || void 0,
		"data-lg-segmented": "",
		"data-lg-native-labels": !m || void 0,
		onKeyDown: Q((e) => mm(e, K, I), D),
		onPointerDown: Q((e) => {
			e.defaultPrevented || e.isPrimary === !1 || e.button !== 0 || !K || Z.current !== null && Z.current !== e.pointerId || mt && e.pointerType === "touch" || (lt(null), ct(dt(e, K)) && (Z.current = e.pointerId, re(K, e.pointerId)));
		}, x),
		onPointerMove: Q((e) => {
			if (K) {
				if (e.pointerId === Z.current) $(dt(e, K));
				else if (!g && e.pointerType === "mouse" && Z.current === null && !i) {
					let t = ot(dt(e, K));
					lt(t < 0 ? null : t);
				}
			}
		}, S),
		onPointerLeave: Q(() => lt(null), C),
		onPointerUp: Q((e) => {
			e.pointerId === Z.current && (K && $(dt(e, K)), Z.current = null, pt(!0));
		}, w),
		onPointerCancel: Q((e) => {
			e.pointerId === Z.current && (Z.current = null, e.isTrusted || he.mark(), pt(e.isTrusted && !!le.current?.dragging));
		}, T),
		onLostPointerCapture: Q((e) => {
			e.pointerId === Z.current && (Z.current = null, pt(e.isTrusted && !!le.current?.dragging));
		}, E),
		children: /* @__PURE__ */ R(ne, {
			value: G,
			children: /* @__PURE__ */ R(fm, {
				value: _t,
				children: b
			})
		})
	}), r === "radio" && v !== void 0 && /* @__PURE__ */ R("input", {
		type: "hidden",
		name: v,
		value: F ?? ""
	})] });
}
function ih({ value: e, disabled: t, onClick: n, children: r, ...i }) {
	let a = o(fm);
	if (!a) throw Error("GlassSegmentedItem must be inside a GlassSegmented.");
	let s = a.value === e, c = t || a.disabled;
	return /* @__PURE__ */ R("button", {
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
function ah(e, t) {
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
function oh(e, t, n) {
	let r = t[0]?.rect, i = r ? r.x + (r.width - e.width) / 2 : 0, a = r ? r.y + (r.height - e.height) / 2 : 0, o = r ? ` scale(${r.width / e.width},${r.height / e.height})` : "";
	return `translate3d(${n + i}px,${a}px,0)${o}`;
}
function sh(e, t, n, r, i, a, o) {
	return e.glide(t, { transform: oh(n, r, a) }, o), r.map((e) => ({
		...e,
		rect: {
			...e.rect,
			x: e.rect.x + i + a
		}
	}));
}
// src/react/switch.tsx
function ch({ checked: e, defaultChecked: t = !1, onCheckedChange: n, material: r = "clear", tint: i, appearance: a, specular: o, name: s, value: c = "on", disabled: l, ref: u, onClick: m, onPointerDown: h, onPointerMove: g, onPointerUp: _, onPointerCancel: v, onLostPointerCapture: y, onKeyDown: b, onKeyUp: x, onBlur: S, ...C }) {
	let w = se(), T = ce(), E = H(), [D, O] = ge(e, t, (e) => {
		n?.(e), E?.("toggle");
	}), [k, A] = p(null), j = me(A, u), { fixed: M, knob: N, setKnob: P, size: F, setSize: I } = ah(w, {
		width: 37,
		height: 24
	}), B = f(!1), { ref: V, surface: ee, element: te } = ue({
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
	}), U = M ? N : te, ne = f(null), W = f(null), G = d(() => T?.createSwitchMachine(D, { reducedMotion: oe }) ?? null, [T]), K = f(null), ie = ae(), J = f({
		offset: NaN,
		face: NaN,
		on: D,
		well: NaN
	}), Y = et(ee, "thumb", (e, t, n) => {
		if (!G || !T || M && !U) return {
			shapes: [],
			moving: !1
		};
		let r = G.advance(t, e);
		!M && U && r.offset !== J.current.offset && (J.current.offset = r.offset, U.style.translate = `${r.offset}px 0`), ne.current && J.current.well !== r.well && (J.current.well = r.well, ne.current.style.opacity = String(r.well));
		let i = 1 - r.progress, a = M && r.moving ? hn(G.revision, () => pn(G, (t, n) => G.advance(t, e + n * 1e3))) : void 0;
		if (W.current && (a || i !== J.current.face) && (J.current.face = i, w ? w.glide(W.current, { opacity: String(i) }, a?.plan((e) => ({ opacity: String(1 - e.progress) }))) : W.current.style.opacity = String(i)), W.current && !M && r.clarity !== J.current.clarity && (J.current.clarity = r.clarity, r.clarity === void 0 ? W.current.style.removeProperty("--_lg-band") : W.current.style.setProperty("--_lg-band", String(i ** 1.2))), k && r.on !== J.current.on && (J.current.on = r.on, k.toggleAttribute("data-lg-on", r.on)), lt(w, k, M ? [U, W.current] : [W.current], !r.moving && i === 1), M && w && U) {
			let e = B.current ? n.size.width - F.width : 0, t = T.thumbShapes(F, r);
			return {
				shapes: sh(w, U, F, t, e, r.offset, a?.plan((e) => ({ transform: oh(F, T.thumbShapes(F, e), e.offset) }))),
				moving: r.moving
			};
		}
		(n.size.width !== F.width || n.size.height !== F.height) && I(n.size);
		let o = T.thumbShapes(n.size, r);
		return st(W.current, n.size, o, r.clarity), {
			shapes: o,
			moving: r.moving
		};
	}, "still", { movesLayout: !M }), le = () => {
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
		let e = le();
		e && U && (B.current = e.rtl, G?.layout(e), M && e.thumbSize.width > 0 && I((t) => t.width === e.thumbSize.width && t.height === e.thumbSize.height ? t : e.thumbSize));
	};
	q(() => {
		if (!k || !U || (X(), typeof ResizeObserver > "u")) return;
		let e = new ResizeObserver(() => {
			X(), Y();
		});
		return e.observe(k), e.observe(U), () => e.disconnect();
	}, [
		k,
		U,
		Y,
		G
	]), q(() => {
		if (!U) return;
		if (G) {
			M && (U.style.translate = "");
			return;
		}
		let e = le(), t = D && e ? e.travel * (e.rtl ? -1 : 1) : 0;
		U.style.translate = t ? `${t}px 0` : "";
	}, [
		G,
		U,
		k,
		D,
		M
	]), q(() => {
		G && (G.setChecked(D), Y());
	}, [
		D,
		G,
		Y
	]);
	let de = (e, t) => l || !G || G.pressed ? !1 : (X(), G.press(e, performance.now(), t), Y(), !0), fe = (e) => {
		G?.drag(e), Y();
	}, Z = (t, n = !0) => {
		if (!G?.pressed) return;
		let r = G.release(t, performance.now(), n);
		r !== null && (ie.mark(), O(r), e !== void 0 && G.setChecked(e)), Y();
	};
	q(() => {
		l && G?.pressed && (K.current = null, G.release(!1, performance.now()), Y());
	}, [
		l,
		G,
		Y
	]);
	let pe = ft(w, k, {
		down: (e) => de(e.x, !0),
		move: (e) => fe(e.x),
		up(e, t) {
			e && t && fe(t.x), Z(e);
		}
	}, !l);
	return /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z("button", {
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
			ie.consume() || e.defaultPrevented || O(!D);
		}, m),
		onPointerDown: Q((e) => {
			!e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && K.current === null && k && (pe && e.pointerType === "touch" || de(dt(e, k).x, e.pointerType === "touch") && (K.current = e.pointerId, re(k, e.pointerId)));
		}, h),
		onPointerMove: Q((e) => {
			e.pointerId === K.current && k && fe(dt(e, k).x);
		}, g),
		onPointerUp: Q((e) => {
			if (e.pointerId === K.current) {
				if (K.current = null, k) {
					let { x: t, y: n } = dt(e, k);
					fe(t), Z(!0, t >= 0 && t <= k.offsetWidth && n >= -8 && n <= k.offsetHeight + 8);
				} else Z(!0);
			}
		}, _),
		onPointerCancel: Q((e) => {
			e.pointerId === K.current && (K.current = null, e.isTrusted || ie.mark(), Z(!1));
		}, v),
		onLostPointerCapture: Q((e) => {
			e.pointerId === K.current && (K.current = null, Z(!1));
		}, y),
		onKeyDown: Q((e) => {
			e.repeat || e.key !== " " && e.key !== "Enter" || l || !G || (X(), G.press(0, performance.now()), Y());
		}, b),
		onKeyUp: Q((e) => {
			(e.key === " " || e.key === "Enter") && G?.pressed && K.current === null && (G.release(!1, performance.now()), Y());
		}, x),
		onBlur: Q(() => {
			G?.pressed && K.current === null && (G.release(!1, performance.now()), Y());
		}, S),
		children: [
			/* @__PURE__ */ R("span", {
				"data-lg-switch-track": "off",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ R("span", {
				ref: ne,
				"data-lg-switch-track": "on",
				"aria-hidden": "true"
			}),
			M && /* @__PURE__ */ R("span", {
				ref: V,
				"data-lg-thumb-stage": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ R("span", {
				ref: M ? P : V,
				"data-lg-switch-thumb": "",
				"data-lg-ignore": M ? "" : void 0,
				children: /* @__PURE__ */ R("span", {
					ref: W,
					"data-lg-thumb-face": "",
					"data-lg-ignore": "",
					children: /* @__PURE__ */ R("span", {})
				})
			})
		]
	}), s !== void 0 && D && /* @__PURE__ */ R("input", {
		type: "hidden",
		name: s,
		value: c,
		disabled: l
	})] });
}
// src/react/slider.tsx
function lh({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i = 0, max: a = 100, step: o = P(i, a), weight: s = 0, ticks: c = !1, disabled: l = !1, name: u, getValueText: m, material: h = "clear", tint: g, appearance: _, specular: v, ref: y, style: b, "aria-label": x, "aria-labelledby": S, "aria-describedby": w, onPointerDown: T, onPointerMove: D, onPointerUp: O, onPointerCancel: A, onLostPointerCapture: j, ...N }) {
	let F = se(), I = ce(), L = k({
		min: i,
		max: a,
		step: o
	}), B = d(() => ({
		min: i,
		max: L,
		step: o
	}), [
		i,
		L,
		o
	]), V = H(), [ee, te] = ge(e, M(t ?? i, B), (e) => {
		n?.(e), e === i || e === L ? V?.("boundary") : o > 0 && V?.("detent");
	}), U = M(ee, B), ne = C(U, B), [W, G] = p(null), K = me(G, y), ie = f(null), ae = f(null), { fixed: J, knob: Y, setKnob: le, size: X, setSize: de } = ah(F, {
		width: 37,
		height: 24
	}), fe = f(1), Z = f(null), pe = f(null), { ref: he, surface: _e, element: tt } = ue({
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
	}), nt = J ? Y : tt, rt = d(() => I?.createSliderMachine({ reducedMotion: oe }), [I]), it = f(null), at = f(null), ot = f(0), ct = f(null), Q = !c && o > 0 && o <= (L - i) / 50, $ = f(U);
	q(() => {
		$.current = U;
	}, [$, U]);
	let pt = f({
		face: NaN,
		position: null,
		pull: 0
	}), ht = f(0), gt = et(_e, "thumb", (e, t, n) => {
		if (!rt || !I || J && !nt) return {
			shapes: [],
			moving: !1
		};
		let r = ht.current || (J ? Math.max(0, n.size.width - X.width) : 0), i = (ct.current ?? C($.current, B)) * r, a = mt(F) ? 0 : ot.current, o = rt.advance(t, e, i, a, X, r), s = r > 0 && (rt.pressed || o.moving) ? Math.max(0, Math.min(1, o.position / r)) : null, c = fe.current, l = r + X.width, u = (e) => {
			let t = Math.abs(e), n = 1 - t / I.slider.pullLimit * I.slider.trackSqueeze;
			return e ? `translate3d(${c * e * I.slider.drift}px,0,0) scale(${1 + t * I.slider.stretch / l},${n})` : "";
		};
		if (J && F && nt) {
			let t = s ?? ne, n = X.width / 2, d = Math.abs(o.pull) * I.slider.stretch, f = (e, t) => c * (e * r + t * (I.slider.drift + I.slider.stretch / 2)), p = o.moving && !rt.pressed && r > 0 ? hn(`${rt.revision}:${i}:${ot.current}:${r}`, () => pn(rt, (t, n) => rt.advance(t, e + n * 1e3, i, a, X, r))) : void 0;
			if (Z.current && (p || o.pull !== pt.current.pull) && F.glide(Z.current, { transform: u(o.pull) }, p?.plan((e) => ({ transform: u(e.pull) }))), pe.current) {
				let e = function(e, t, n) {
					let r = t * Math.min(1, n / .02, (1 - n) / .02);
					return r + n * (e + 2 * (t - r));
				}(r + d, n, t);
				pe.current.style.transform = `scaleX(${e / (l + d)})`;
			}
			let m = 1 - o.progress;
			ae.current && (p || m !== pt.current.face) && F.glide(ae.current, { opacity: String(m) }, p?.plan((e) => ({ opacity: String(1 - e.progress) }))), pt.current = {
				position: s,
				face: m,
				pull: o.pull
			}, lt(F, W, [nt, ae.current], !o.moving && m === 1);
			let h = c === 1 ? 0 : r, g = f(t, o.pull), _ = I.thumbShapes(X, o, !1, "slider");
			return {
				shapes: sh(F, nt, X, _, h, g, p?.plan((e) => ({ transform: oh(X, I.thumbShapes(X, e, !1, "slider"), f(Math.max(0, Math.min(1, e.position / r)), e.pull)) }))),
				moving: o.moving
			};
		}
		W && pt.current.position !== s && (pt.current.position = s, s === null ? W.style.removeProperty("--_lg-position") : W.style.setProperty("--_lg-position", String(s))), W && pt.current.pull !== o.pull && (pt.current.pull = o.pull, W.style.setProperty("--_lg-pull", `${o.pull}px`), Z.current && (Z.current.style.transform = u(o.pull)));
		let d = 1 - o.progress;
		ae.current && d !== pt.current.face && (pt.current.face = d, ae.current.style.opacity = String(d)), (n.size.height !== X.height || n.size.width !== X.width) && de(n.size);
		let f = I.thumbShapes(n.size, o, !1, "slider");
		return st(ae.current, n.size, f, o.clarity), lt(F, W, [ae.current], !o.moving && d === 1), {
			shapes: f,
			moving: o.moving
		};
	}, "still", { movesLayout: !J });
	q(() => {
		let e = ie.current;
		if (!e || (J && (fe.current = getComputedStyle(e).direction === "rtl" ? -1 : 1), ht.current = e.offsetWidth, typeof ResizeObserver > "u")) return;
		let t = new ResizeObserver(() => {
			e.offsetWidth !== ht.current && (ht.current = e.offsetWidth, gt());
		});
		return t.observe(e), () => t.disconnect();
	}, [
		gt,
		J,
		N.dir
	]);
	let _t = (e) => {
		$.current = e, te(e);
	}, en = (e, t = !1) => {
		if (l || !W || !ie.current || !nt || at.current) return !1;
		let n = ut(ie.current, W);
		if (n.width <= 0) return !1;
		let r = getComputedStyle(W).direction === "rtl";
		fe.current = r ? -1 : 1;
		let i = ut(ae.current ?? nt, W), a = Math.abs(e - i.x - i.width / 2) <= Math.max(24, i.width / 2), o = r ? n.x + n.width - e : e - n.x, c = n.width + X.width, u = Math.min(1, Math.max(0, s <= 0 ? o / n.width : (o + X.width / 2) / c)), d = a ? pt.current.position ?? ne : u, f = s !== void 0 && Number.isFinite(s) && s <= 0 ? n.width : c;
		return at.current = {
			from: $.current,
			x: e,
			fraction: d,
			width: r ? -f : f,
			time: performance.now(),
			lastX: e,
			speed: null,
			velocity: 0
		}, nt.focus({
			preventScroll: !0,
			focusVisible: !1
		}), rt?.press(performance.now(), r, !1, s, !a, t), ct.current = Q ? d : null, a || _t(E(u, 1, B)), gt(), !0;
	}, tn = (e) => {
		let t = at.current;
		if (!t || l) return;
		let n = performance.now(), r = n - t.time;
		if (r > 0) {
			let i = r < 1 ? 0 : (e - t.lastX) * 1e3 / r;
			t.velocity = t.speed === null ? i : .2 * i + .8 * t.speed, t.speed = i, t.time = n, t.lastX = e;
		}
		let i = t.fraction + (e - t.x) / t.width;
		ot.current = (i - Math.max(0, Math.min(1, i))) * Math.abs(t.width), Q && (ct.current = Math.max(0, Math.min(1, i)));
		let a = E(i, 1, B);
		a !== $.current && _t(a), gt();
	}, nn = (e, t = !1) => {
		if (!at.current) return;
		let n = at.current, i = performance.now();
		if (e && rt && n.speed !== null && i - n.time < 50) {
			let e = rt.project(n.velocity, ht.current, Math.abs(n.width));
			e !== null && _t(E(e, 1, B));
		}
		it.current = null, at.current = null;
		let a = ct.current !== null && ot.current === 0;
		ot.current = 0, ct.current = null, rt?.release(i, a), e ? r?.($.current) : t && $.current !== n.from && _t(n.from), gt();
	};
	q(() => {
		l && nn(!1);
	}, [l]);
	let rn = ft(F, W, {
		down: (e) => en(e.x),
		move: (e) => tn(e.x),
		up(e, t) {
			e && t && s <= 0 && tn(t.x), nn(e, !0);
		}
	}, !l), an = (e) => {
		if (l || e.defaultPrevented) return;
		let t = W ? getComputedStyle(W).direction === "rtl" : !1, n = o > 0 ? o : (L - i) / 100, a = Math.max(n, (L - i) / 10), s;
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
				s = L;
				break;
			default: return;
		}
		e.preventDefault();
		let c = M(s, B);
		_t(c), r?.(c);
	};
	return /* @__PURE__ */ z("div", {
		...N,
		ref: K,
		style: {
			...b,
			"--lg-slider-fraction": J ? void 0 : ne,
			...g ? { "--lg-slider-fill": g } : {}
		},
		"data-lg-slider": "",
		"data-disabled": l || void 0,
		onPointerDown: (e) => {
			T?.(e), !e.defaultPrevented && e.isPrimary !== !1 && e.button === 0 && it.current === null && W && (rn && e.pointerType === "touch" || en(dt(e, W).x, e.pointerType !== "touch") && (it.current = e.pointerId, re(W, e.pointerId), e.preventDefault()));
		},
		onPointerMove: (e) => {
			D?.(e), e.pointerId === it.current && W && tn(dt(e, W).x);
		},
		onPointerUp: (e) => {
			O?.(e), e.pointerId === it.current && (W && s <= 0 && tn(dt(e, W).x), nn(!0));
		},
		onPointerCancel: (e) => {
			A?.(e), e.pointerId === it.current && nn(!1, !e.isTrusted);
		},
		onLostPointerCapture: (e) => {
			j?.(e), e.pointerId === it.current && nn(!1);
		},
		children: [
			/* @__PURE__ */ R("div", {
				ref: Z,
				"data-lg-slider-track": "",
				children: /* @__PURE__ */ R("div", {
					ref: pe,
					"data-lg-slider-fill": ""
				})
			}),
			c && o > 0 && (L - i) / o <= 40 && /* @__PURE__ */ R("div", {
				"data-lg-slider-ticks": "",
				"aria-hidden": "true",
				children: Array.from({ length: Math.round((L - i) / o) + 1 }, (e, t) => /* @__PURE__ */ R("span", {}, t))
			}),
			/* @__PURE__ */ z("div", {
				ref: ie,
				"data-lg-slider-rail": "",
				children: [J && /* @__PURE__ */ R("div", {
					ref: he,
					"data-lg-thumb-stage": "",
					"aria-hidden": "true"
				}), /* @__PURE__ */ R("div", {
					ref: J ? le : he,
					"data-lg-ignore": J ? "" : void 0,
					role: "slider",
					tabIndex: l ? -1 : 0,
					"aria-valuemin": i,
					"aria-valuemax": L,
					"aria-valuenow": U,
					"aria-valuetext": m?.(U),
					"aria-orientation": "horizontal",
					"aria-disabled": l || void 0,
					"aria-label": x,
					"aria-labelledby": S,
					"aria-describedby": w,
					"data-lg-slider-thumb": "",
					onKeyDown: an,
					children: /* @__PURE__ */ R("span", {
						ref: ae,
						"data-lg-thumb-face": "",
						"data-lg-ignore": "",
						children: /* @__PURE__ */ R("span", {})
					})
				})]
			}),
			u !== void 0 && /* @__PURE__ */ R("input", {
				type: "hidden",
				name: u,
				value: U,
				disabled: l
			})
		]
	});
}
// src/react/toolbar.tsx
var uh = "[data-lg-toolbar-item]", dh = [
	"pointerup",
	"pointercancel",
	"blur"
], fh = (e, t) => t.x >= e.x && t.x <= e.x + e.width && t.y >= e.y && t.y <= e.y + e.height, ph = {
	shapes: [],
	moving: !1
}, mh = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";
function hh(e, t, n) {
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
function gh(e, t) {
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
function _h({ specular: e, material: t, tint: n, radius: r = "capsule", floating: i, appearance: a, orientation: o = "horizontal", ref: s, children: c, onKeyDown: l, onPointerDown: u, onPointerOver: d, onPointerLeave: m, onFocus: h, onBlur: g, ..._ }) {
	let { ref: v, surface: y, element: b } = ue({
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
	}), x = me(v, s), S = ce(), C = f(null), w = o === "vertical", T = f(null), E = et(y, "clusters", (e, t, n) => {
		let i = T.current, a = C.current;
		if (!i && !a) return ph;
		let { width: o, height: s } = n.size, c = i ? hh(n.element, i, w) : [{
			x: 0,
			y: 0,
			width: o,
			height: s
		}], l = c.map((e) => ({
			role: "body",
			rect: e,
			radii: i ? gh(r, e) : n.radii,
			lift: 0,
			magnify: 1,
			alpha: 1,
			merge: 0,
			tint: null,
			light: 0
		})), u = a ? c.findIndex((e) => fh(e, a.at)) : -1, d = c[u], f = l[u];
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
				return [...e.querySelectorAll(mh)].filter((t) => t.closest("[data-lg-toolbar]") === e && !t.closest("[data-lg-menu-popup]"));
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
		let t = e.closest(uh);
		return t && b.contains(t) && !t.matches(":disabled") ? t : null;
	}, M = (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0 || e.defaultPrevented || !S || !b || !j(e.target)) return;
		let t = dt(e, b), n = T.current, { offsetWidth: r, offsetHeight: i } = b, a = n ? hh(b, n, w).find((e) => fh(e, t)) : {
			x: 0,
			y: 0,
			width: r,
			height: i
		};
		if (!a) return;
		let o = (e) => ({
			x: e.x - a.x,
			y: e.y - a.y
		}), s = S.createPressMachine({ reducedMotion: oe });
		s.size(a.width, a.height), s.press(o(t), !0, !1), C.current = {
			machine: s,
			at: t
		};
		let c = b.ownerDocument.defaultView, l = (t) => {
			t.pointerId === e.pointerId && (s.move(o(dt(t, b))), E());
		}, u = (t) => {
			if (t.type === "blur" || t.pointerId === e.pointerId) {
				c?.removeEventListener("pointermove", l, !0);
				for (let e of dh) c?.removeEventListener(e, u, !0);
				s.release(), E();
			}
		};
		c?.addEventListener("pointermove", l, !0);
		for (let e of dh) c?.addEventListener(e, u, !0);
		E();
	}, N = (e) => {
		if (e.defaultPrevented || !b) return;
		let t = [...b.querySelectorAll(uh)].filter((e) => !e.matches(":disabled")), n = t.findIndex((e) => e === document.activeElement);
		if (n < 0) return;
		let r = o === "horizontal" ? "ArrowRight" : "ArrowDown", i = o === "horizontal" ? "ArrowLeft" : "ArrowUp", a = o === "horizontal" && getComputedStyle(b).direction === "rtl", s;
		if (e.key === r) s = n + (a ? -1 : 1);
		else if (e.key === i) s = n + (a ? 1 : -1);
		else if (e.key === "Home") s = 0;
		else if (e.key === "End") s = t.length - 1;
		else return;
		e.preventDefault(), t[(s + t.length) % t.length]?.focus();
	};
	return /* @__PURE__ */ R("div", {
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
		children: /* @__PURE__ */ z(ne, {
			value: y,
			children: [/* @__PURE__ */ R(dm, { target: D ?? k }), c]
		})
	});
}
function eg({ type: e = "button", ...t }) {
	return /* @__PURE__ */ R(nr, {
		type: e,
		"data-lg-toolbar-item": "",
		...t
	});
}
function tg(e) {
	return /* @__PURE__ */ R("span", {
		role: "separator",
		"data-lg-toolbar-separator": "",
		...e
	});
}
function ng({ sizing: e = "flexible", ...t }) {
	return /* @__PURE__ */ R("span", {
		"aria-hidden": "true",
		"data-lg-toolbar-spacer": "",
		"data-sizing": e,
		...t
	});
}
// src/react/tabbar-fold.ts
var rg = {
	progress: .002,
	speed: .03
}, ig = 250, ag = 2, og = 1e3 / 60, sg = (e, t, n) => e + (t - e) * n;
function cg(e, t, n, r, i, a) {
	let o = n[r];
	if (!o || a === 0) return [...e];
	let s = Math.min(...n.map((e) => e.x)), c = sg(0, i.x, a), l = sg(0, t.width - i.width, a), u = i.x + i.width / 2, d = sg(1, (i.width - 2 * s) / o.width, a);
	return e.map((e) => {
		let t = e.role === "body" ? {
			...e.rect,
			x: c + e.rect.x,
			width: e.rect.width - l
		} : {
			...e.rect,
			x: sg(e.rect.x + e.rect.width / 2, u, a) - e.rect.width * d / 2,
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
function lg(e, t, n) {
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
function ug(e, t, n, r, i) {
	let a = r * i, o = (e) => Math.round(Math.fround(e * a)) / a, s = o(e), c = o(n.x), l = o(n.x + n.width) - c, u = n.pixels && Math.abs(l * i - n.pixels) < 1.5 ? l * i / n.pixels : 1;
	return {
		start: c + (e - n.x) * u - s,
		travel: o(t) - s
	};
}
function dg(e) {
	let t = [], n = (e) => String(Math.min(1, Math.max(0, 1 - 2 * e)));
	for (let { icon: r, label: i, start: a, travel: o, drop: s, active: c } of e) {
		let e = (e) => sg(a, o, e);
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
function fg(e, t) {
	let n = e.findIndex((e) => e.at > t);
	if (n < 0) return e.at(-1).progress;
	let r = e[n], i = e[n - 1];
	return i ? sg(i.progress, r.progress, (t - i.at) / (r.at - i.at)) : r.progress;
}
var pg = (e) => !!e && !e.error && !oe();
function mg(e, t, n, r) {
	let i = se(), a = ce(), [o, s] = p(t), c = f(null), l = f(D(Number(t))), u = f([]), d = f([]), m = o !== t && !!a && pg(i);
	return q(() => {
		let a = e.current, f = l.current, p = Number(t);
		if (!m || !a || !i) {
			c.current = null, d.current = [], function(e, t) {
				for (let { icon: n, label: r } of t) for (let t of [n, r]) t && (e?.glide(t, null), t.style.transform = t.style.opacity = t.style.willChange = "");
			}(i, u.current), u.current = [], h(f, p), s(t);
			return;
		}
		s(null);
		let { compact: g, left: y, scale: b, canvas: S } = lg(a, r, o === !0), C = window.devicePixelRatio || 1, w = [...a.querySelectorAll("[data-lg-tab]")], T = Math.max(0, w.findIndex((e) => e.dataset.value === n)), E = u.current = w.map((e, t) => {
			let n = ut(e, a), r = e.querySelector("[data-lg-tab-icon]"), i = y - (r?.offsetWidth ?? 0) / 2, { start: o, travel: s } = ug(i + n.x + n.width / 2, i + g.x + g.width / 2, S, b, C);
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
		let D = d.current;
		D.length || D.push({
			frame: 0,
			at: 0,
			progress: f.value
		});
		let k = dg(E), A = (e) => {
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
		let j = D.at(-1), M = Array.from({ length: ag }, (e, t) => fg(D, j.at - (ag - t) * og)), N = i.controllers ? x(i, k, [...M, ...O(f)]) : null;
		N || A(D[0].progress);
		let P = !1, F = !1;
		if (c.current = (e, n, r, o, c) => {
			if (N && !P) {
				P = !0;
				let e = o - c * 1e3;
				j.frame === 0 && (j.at = e), N.startAt(e - ag * og + I.latencyMs);
			}
			if (v(f, c), Math.abs(f.value - p) < rg.progress && Math.abs(f.velocity) < rg.speed && h(f, p), (N || D.at(-1).progress !== f.value) && D.push({
				frame: i.frameOf(a).next,
				at: o,
				progress: f.value
			}), N) for (; D[1] && o - D[1].at > ag * og;) D.shift();
			let l = f.active || !N && D.length > 1;
			return !l && !F && (F = !0, s(t)), {
				shapes: cg(e, n, r, T, g, f.value),
				moving: l
			};
		}, i.requestFrame(), N) return N.stop;
		let L = requestAnimationFrame(function e(t) {
			let { shown: n } = i.frameOf(a), r = !1;
			for (; D[1] && (D[1].frame <= n || t - D[1].at > ig);) D.shift(), r = !0;
			r && A(D[0].progress), L = requestAnimationFrame(e);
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
var hg = "calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px))";
function gg({ search: e, ...t }) {
	return e || t.accessory != null ? /* @__PURE__ */ R(_g, {
		...t,
		search: e
	}) : /* @__PURE__ */ R(e_, { ...t });
}
function _g({ search: t, accessory: n, ...r }) {
	let i = t ?? {}, [a, o] = ge(i.expanded, !!(i.value ?? i.defaultValue), i.onExpandedChange), [s, c] = ge(i.value, i.defaultValue ?? "", i.onValueChange), [l, u] = ge(r.minimized, r.defaultMinimized ?? !1, r.onMinimizedChange), d = f(null), p = (e) => {
		e || c(""), o(e);
	};
	return /* @__PURE__ */ z("div", {
		ref: d,
		"data-lg-search-tabs": "",
		"data-lg-many": e.count(r.children) > 3 || void 0,
		"data-no-search": !t || void 0,
		"data-inline": l && !a || void 0,
		"data-searching": a || void 0,
		style: { "--lg-tab-count": e.count(r.children) },
		children: [
			/* @__PURE__ */ R(e_, {
				...r,
				minimized: a || l,
				minimizeOnScroll: !a && r.minimizeOnScroll,
				onMinimizedChange: (e) => {
					a && !e ? (p(!1), d.current?.querySelector("[data-lg-field] button")?.focus()) : u(e);
				}
			}),
			n != null && !a && /* @__PURE__ */ R(or, {
				"data-lg-tab-accessory": "",
				floating: !0,
				adaptive: !1,
				radius: "capsule",
				appearance: r.appearance,
				material: r.material,
				tint: r.tint,
				children: typeof n == "function" ? n(l) : n
			}),
			t && /* @__PURE__ */ R(cm, {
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
function e_({ material: t = "regular", minimized: n, defaultMinimized: r = !1, onMinimizedChange: a, minimizeOnScroll: o = !1, scrollTarget: c, value: l, defaultValue: u = null, onValueChange: d, children: m, onClick: h, ...g }) {
	let _ = f(null), v = me(_, g.ref), [y, b] = ge(l, u, (e) => {
		e !== null && d?.(e);
	}), [x, S] = ge(n, r, a);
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
	let C = e.toArray(m), w = C.filter((e) => i(e)), T = w.find((e) => e.props.value === y && !e.props.disabled) ?? w.find((e) => !e.props.disabled), E = x && !!T, { folding: D, fold: O } = mg(_, E, T?.props.value, hg), k = E && !D, [A, j] = p(E);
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
	}, [E, A]), /* @__PURE__ */ R(rh, {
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
			...k ? { width: hg } : {}
		},
		fold: O,
		kind: "tabs",
		floating: !0,
		"data-lg-tabbar": "",
		children: k ? [T] : C
	});
}
function t_({ icon: e, label: t, ...n }) {
	return /* @__PURE__ */ z(ih, {
		...n,
		"data-lg-tab": "",
		children: [/* @__PURE__ */ R("span", {
			"data-lg-tab-icon": "",
			"aria-hidden": "true",
			children: e
		}), /* @__PURE__ */ R("span", {
			"data-lg-tab-label": "",
			children: t
		})]
	});
}
// src/react/select.tsx
var n_ = n(null), r_ = (e) => {
	let t = o(n_);
	if (!t) throw Error(`${e} must be inside a GlassSelect.`);
	return t;
};
function i_({ value: e, defaultValue: t = null, onValueChange: n, open: r, defaultOpen: i, onOpenChange: a, placeholder: o, disabled: s = !1, invalid: c = !1, required: l = !1, name: u, autoComplete: f, form: p, children: m }) {
	let [h, g] = ge(e, t, (e) => {
		e !== null && n?.(e);
	}), _ = d(() => h === null ? null : a_(m, h) ?? { label: h }, [m, h]), v = d(() => ({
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
	return /* @__PURE__ */ R(fl, {
		open: s && r === void 0 ? !1 : r,
		defaultOpen: !s && i,
		onOpenChange: (e) => {
			s && e || a?.(e);
		},
		children: /* @__PURE__ */ z(n_, {
			value: v,
			children: [m, u !== void 0 && /* @__PURE__ */ R("input", {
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
function a_(t, n) {
	let r;
	return e.forEach(t, (e) => {
		if (r !== void 0 || !i(e)) return;
		let t = e.props;
		r = e.type === c_ && t.value === n ? {
			label: t.children ?? t.textValue ?? n,
			icon: t.icon
		} : a_(t.children, n);
	}), r;
}
function o_({ placeholder: e, size: t = "default", invalid: n, icon: r, tint: i, ref: a, onClick: o, onKeyDown: s, onPointerDown: c, disabled: l, children: u, ...d }) {
	let f = dl("GlassSelectTrigger"), p = r_("GlassSelectTrigger"), m = me(f.trigger, a), h = p.value === null, g = l ?? p.disabled, _ = rl(!mt(se()) && !f.open && !g, f.rows, () => f.setOpen(!0, "selected")), v = d["aria-invalid"], y = v !== void 0 && v !== !1 && v !== "false", b = n ?? (p.invalid || y), x = h ? r : p.selected?.icon ?? r, S = h ? e ?? p.placeholder : p.selected?.label, C = /* @__PURE__ */ z("span", {
		"data-lg-menu-face": "",
		children: [/* @__PURE__ */ R("span", {
			"data-lg-select-value": "",
			children: u ?? /* @__PURE__ */ z(L, { children: [x !== void 0 && /* @__PURE__ */ R("span", {
				"data-lg-select-icon": "",
				"aria-hidden": "true",
				children: x
			}), /* @__PURE__ */ R("span", {
				"data-lg-select-text": "",
				children: S
			})] })
		}), /* @__PURE__ */ R("svg", {
			"data-lg-select-chevron": "",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ R("path", { d: "M7.5 9.5L12 5L16.5 9.5M7.5 14.5L12 19L16.5 14.5" })
		})]
	});
	return /* @__PURE__ */ z(tr, {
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
		children: [C, f.faceHost && B(C, f.faceHost)]
	});
}
function s_({ radius: e, alignItemWithTrigger: t = !0, offset: n, ...r }) {
	return /* @__PURE__ */ R(rd, {
		"data-lg-select-popup": "",
		"data-align-trigger": t ? "true" : "false",
		...r,
		offset: n ?? (t ? 0 : 6),
		radius: e ?? (mt(se()) ? void 0 : 28),
		role: "listbox",
		alignItem: t,
		keepTrigger: !t
	});
}
function c_({ value: e, disabled: t = !1, textValue: n, icon: r, description: i, children: a, onClick: o, onKeyDown: s, ref: c, ...l }) {
	let u = dl("GlassSelectOption"), d = ir(t, "row"), p = r_("GlassSelectOption"), m = f(null), h = me(m, c), g = p.value === e;
	return /* @__PURE__ */ z("div", {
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
			r !== void 0 && /* @__PURE__ */ R("span", {
				"data-lg-menu-icon": "",
				"aria-hidden": "true",
				children: r
			}),
			/* @__PURE__ */ z("span", {
				"data-lg-menu-label": "",
				children: [/* @__PURE__ */ R("span", {
					"data-lg-select-option-title": "",
					children: a
				}), i != null && /* @__PURE__ */ R("span", {
					"data-lg-menu-subtitle": "",
					children: i
				})]
			}),
			/* @__PURE__ */ R("svg", {
				"data-lg-select-check": "",
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: g && /* @__PURE__ */ R("path", { d: "M5 13L9.5 17.5L19 7" })
			})
		]
	});
}
var l_ = n(void 0);
function u_(e) {
	let t = c();
	return /* @__PURE__ */ R(l_, {
		value: t,
		children: /* @__PURE__ */ R("div", {
			role: "group",
			"aria-labelledby": t,
			"data-lg-select-group": "",
			...e
		})
	});
}
function d_(e) {
	let t = o(l_);
	return /* @__PURE__ */ R("div", {
		id: t,
		role: "presentation",
		"data-lg-menu-heading": "",
		"data-lg-select-label": "",
		...e
	});
}
var f_ = ld, p_ = (e) => e * e * (3 - 2 * e), m_ = (e) => .5 - Math.sin(Math.asin(1 - 2 * e) / 3), h_ = (e) => Math.max(0, Math.min(1, e)), g_ = (e) => (e % 360 + 360) % 360;
function __(e, t, n) {
	let r = (r) => {
		let i = (r + e / 60) % 6;
		return n - n * t * p_(Math.max(0, Math.min(i, 4 - i, 1)));
	};
	return [
		r(5),
		r(3),
		r(1)
	];
}
var e1 = /^#?([\da-f]{6})$/i;
function t1(e) {
	let t = e1.exec(e);
	if (!t?.[1]) return;
	let n = Number.parseInt(t[1], 16), r = (n >> 16 & 255) / 255, i = (n >> 8 & 255) / 255, a = (n & 255) / 255, o = Math.max(r, i, a), s = o - Math.min(r, i, a), c = 0;
	s && (c = o === r ? ((i - a) / s + 6) % 6 : o === i ? (a - r) / s + 2 : (r - i) / s + 4);
	let l = Math.floor(c);
	return {
		h: (l + m_(c - l)) * 60,
		s: o ? s / o : 0,
		v: o
	};
}
function n1({ h: e, s: t, v: n }) {
	return `#${__(e, t, n).map((e) => Math.round(e * 255).toString(16).padStart(2, "0")).join("")}`;
}
async function r1() {
	let e = globalThis.scheduler;
	e?.yield ? await e.yield() : await new Promise((e) => setTimeout(e, 0));
}
async function i1(e, t = r1) {
	let n = e.width, r = n / 2, i = 1, a = () => (i = i * 16807 % 0x7fffffff) / 0x7fffffff - .5, o = performance.now();
	for (let i = 0; i < n; i += 1) {
		for (let t = 0; t < n; t += 1) {
			let o = t + .5 - r, s = i + .5 - r, c = Math.hypot(o, s), l = h_(r - c + .5);
			if (!l) continue;
			let [u, d, f] = __(g_(Math.atan2(s, o) * 180 / Math.PI), Math.min(1, c / r), 1), p = (i * n + t) * 4;
			e.data[p] = u * 255 + a(), e.data[p + 1] = d * 255 + a(), e.data[p + 2] = f * 255 + a(), e.data[p + 3] = l * 255;
		}
		i + 1 < n && performance.now() - o >= 2 && (await t(), o = performance.now());
	}
}
async function a1(e) {
	let t = document.createElement("canvas");
	t.width = t.height = e;
	let n = t.getContext("2d");
	if (!n) throw Error("Canvas 2D is unavailable.");
	let r = n.createImageData(e, e);
	return await i1(r), n.putImageData(r, 0, 0), new Promise((e, n) => {
		t.toBlob((t) => t ? e(URL.createObjectURL(t)) : n(/* @__PURE__ */ Error("Wheel encoding failed.")));
	});
}
var o1 = 16, s1 = /* @__PURE__ */ new Map();
function c1(e) {
	let t = s1.get(e);
	if (t) return t;
	if (s1.size >= o1) {
		let e = s1.entries().next().value;
		e && (s1.delete(e[0]), e[1].then((e) => URL.revokeObjectURL(e), () => void 0));
	}
	return (t = a1(e)).catch(() => s1.delete(e)), s1.set(e, t), t;
}
var l1 = 14, u1 = 60, d1 = 12, f1 = 1.1, p1 = {
	dampingRatio: .62,
	response: .3
}, m1 = {
	dampingRatio: 1,
	response: .22
};
function h1({ value: e, defaultValue: t = "#007aff", onValueChange: n, onValueCommit: r, size: i = 240, name: a, disabled: o = !1, appearance: c, specular: l, "aria-label": u = "Color", style: m, ref: g, ...y }) {
	let b = ce(), x = se(), [S, C] = p(() => t1(e ?? t) ?? {
		h: 211,
		s: 1,
		v: 1
	}), w = n1(S), [T, E] = p(e);
	if (e !== T) {
		E(e);
		let t = e === void 0 ? void 0 : t1(e);
		t && n1(t) !== w && C({
			h: t.s && t.v ? t.h : S.h,
			s: t.v ? t.s : S.s,
			v: t.v
		});
	}
	let O = f(S);
	q(() => {
		O.current = S;
	}, [S]);
	let [k, A] = p(null), [j, M] = p(), { ref: P, surface: F, element: I } = ue({
		body: !1,
		material: "clear",
		appearance: c,
		specular: l,
		lensHeight: u1 * f1,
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
		return c1(Math.round(i * t)).then((t) => e && M(t), () => void 0), () => {
			e = !1;
		};
	}, [i]);
	let L = f(D()), B = f(D()), V = f(null), H = k === null ? 0 : k === "touch" ? f1 : 1, ee = f(null), te = f(null), U = et(F, "lens", (e, t) => {
		let n = L.current, r = B.current;
		oe() ? (h(n, H), h(r, 0)) : (n.target !== H && _(n, H, H ? p1 : m1), !H && r.target !== 0 && _(r, 0, p1));
		let a = v(n, t), o = v(r, t) || a, s = Math.max(0, n.value), c = Math.min(1, s), l = O.current.h * Math.PI / 180, u = i / 2 + Math.cos(l) * O.current.s * (i / 2), d = i / 2 + Math.sin(l) * O.current.s * (i / 2), f = x?.controllers ? `translate3d(${u}px,${d}px,0)` : void 0, p = x?.controllers && a ? hn(`${H}:${f}`, () => mn([n], () => Math.min(1, Math.max(0, n.value)))) : void 0, m = (e) => ({
			transform: f,
			opacity: String(1 - Math.min(1, e * 3))
		}), g = (e) => ({
			transform: f,
			opacity: String(Math.min(1, Math.max(0, e * 2 - 1)))
		});
		if (ee.current && $(x, ee.current, m(c), p?.plan((e) => m(e.value))), te.current && $(x, te.current, g(c), p?.plan((e) => g(e.value))), s < .004 || !b) return {
			shapes: [],
			moving: o
		};
		let y = l1 + 46 * s, S = B.current.value * c, C = Math.cos(l) * S, w = Math.sin(l) * S, T = y + Math.abs(C), E = y + Math.abs(w), D = {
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
		H,
		S.h,
		S.s
	]);
	let ne = (e) => {
		let t = n1(O.current);
		O.current = e, C(e);
		let r = n1(e);
		r !== t && n?.(r);
	}, W = () => r?.(n1(O.current)), G = ({ x: e, y: t }) => {
		if (o || i <= 0) return;
		let n = e - i / 2, r = t - i / 2, a = Math.max(0, Math.hypot(n, r) - i / 2);
		_(B.current, N(a, d1), p1), U(), ne({
			h: g_(Math.atan2(r, n) * 180 / Math.PI),
			s: h_(Math.hypot(n, r) / (i / 2)),
			v: 1
		});
	}, K = (e) => {
		let t = e.currentTarget.getBoundingClientRect();
		t.width && G({
			x: (e.clientX - t.left) * i / t.width,
			y: (e.clientY - t.top) * i / t.width
		});
	}, ie = ft(x, I, {
		down(e) {
			return o || V.current !== null || !I ? !1 : (I.focus({
				preventScroll: !0,
				focusVisible: !1
			}), A("touch"), G(e), !0);
		},
		move: G,
		up(e) {
			A(null), e && W();
		}
	}, !o, !1), ae = (e) => {
		V.current === e.pointerId && (V.current = null, e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), A(null), e.type === "pointerup" && W());
	}, J = (e) => {
		let t = e.shiftKey ? 10 : 1, { h: n, s: r } = O.current, i = e.key === "ArrowRight" ? {
			h: g_(n + t),
			s: r,
			v: 1
		} : e.key === "ArrowLeft" ? {
			h: g_(n - t),
			s: r,
			v: 1
		} : e.key === "ArrowUp" ? {
			h: n,
			s: h_(r + t / 100),
			v: 1
		} : e.key === "ArrowDown" ? {
			h: n,
			s: h_(r - t / 100),
			v: 1
		} : void 0;
		i && (e.preventDefault(), k === null && A("key"), ne(i));
	}, Y = S.h * Math.PI / 180, le = x?.controllers ? {
		left: 0,
		top: 0
	} : {
		left: `${50 + Math.cos(Y) * S.s * 50}%`,
		top: `${50 + Math.sin(Y) * S.s * 50}%`
	}, X = d(() => j ? {
		backgroundImage: `url("${j}")`,
		backgroundSize: "100% 100%"
	} : {}, [j]);
	return /* @__PURE__ */ z("div", {
		...y,
		ref: g,
		"data-lg-color-picker": "",
		"data-disabled": o || void 0,
		style: {
			...m,
			"--lg-color-wheel-size": `${i}px`,
			"--lg-color": w
		},
		children: [
			/* @__PURE__ */ R("div", {
				"data-lg-color-wheel-colors": "",
				"aria-hidden": "true",
				style: X
			}),
			/* @__PURE__ */ z("div", {
				ref: P,
				"data-lg-color-wheel": "",
				role: "slider",
				tabIndex: o ? -1 : 0,
				"aria-label": u,
				"aria-roledescription": "color wheel",
				"aria-valuemin": 0,
				"aria-valuemax": 360,
				"aria-valuenow": Math.round(S.h),
				"aria-valuetext": `${w}, hue ${Math.round(S.h)} degrees, saturation ${Math.round(S.s * 100)} percent`,
				"aria-disabled": o || void 0,
				onPointerDown: (e) => {
					o || e.isPrimary === !1 || e.button !== 0 || V.current !== null || ie && e.pointerType === "touch" || (V.current = e.pointerId, e.preventDefault(), e.currentTarget.focus({
						preventScroll: !0,
						focusVisible: !1
					}), re(e.currentTarget, e.pointerId), A(e.pointerType === "touch" ? "touch" : "pointer"), K(e));
				},
				onPointerMove: (e) => {
					!o && V.current === e.pointerId && K(e);
				},
				onPointerUp: ae,
				onPointerCancel: ae,
				onLostPointerCapture: ae,
				onKeyDown: o ? void 0 : J,
				onKeyUp: () => {
					k === "key" && (A(null), W());
				},
				onBlur: () => {
					k === "key" && A(null);
				},
				children: [/* @__PURE__ */ R("span", {
					ref: ee,
					"data-lg-color-knob": "",
					style: le,
					"aria-hidden": "true"
				}), /* @__PURE__ */ R("span", {
					ref: te,
					"data-lg-color-point": "",
					style: {
						...le,
						opacity: 0
					},
					"aria-hidden": "true"
				})]
			}),
			a !== void 0 && /* @__PURE__ */ R("input", {
				type: "hidden",
				name: a,
				value: w,
				disabled: o
			})
		]
	});
}
// src/react/sheet.tsx
var g1 = [.5, 1];
function _1(e, t) {
	return e.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
}
function e0({ detents: e = g1, detent: t, defaultDetent: n, onDetentChange: r, resizeLabel: i = "Sheet height", width: a = 540, radius: o, lowerRadius: s, children: c, style: l, ...u }) {
	let d = as("GlassSheetPopup"), m = se(), g = !mt(m), y = o ?? (g ? 37 : 30), b = s ?? (g && o === void 0 ? 53 : y), x = function(e) {
		let t = [...new Set(e.filter((e) => e > 0 && e <= 1))].sort((e, t) => e - t);
		return t.length ? t : g1;
	}(e), S = H(), [C, w] = ge(t, n ?? x[0], (e) => {
		r?.(e), S?.("detent");
	}), T = _1(x, C), [E, O] = p(T), [k, A] = p(!1), j = f(D(T)), M = f(null);
	q(() => {
		let e = j.current;
		if (d.open && k) return;
		if (!d.open || oe()) {
			M.current = null, A(!1), h(e, T), O(T);
			return;
		}
		if (e.value === T) return;
		_(e, T, ao);
		let t = performance.now();
		return ht(m, (n) => {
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
	}, F = x[x.length - 1] === 1 && x.length > 1 ? Math.max(0, Math.min(1, (E - x[0]) / (1 - x[0]))) : 0;
	return /* @__PURE__ */ z(cs, {
		...u,
		placement: "bottom",
		width: a,
		radius: y,
		lowerRadius: b,
		"data-lg-sheet": "",
		style: {
			...l,
			"--lg-sheet-inset": 8 * (1 - F) + "px",
			"--lg-sheet-under": b * F + "px",
			height: `calc(${E * 100}% + var(--lg-sheet-under) + ${1 - F} * var(--_lg-sheet-extra,0px))`
		},
		solid: Math.max(0, 2 * E - 1),
		children: [x.length > 1 && /* @__PURE__ */ R("div", {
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
				t?.offsetHeight && (re(e.currentTarget, e.pointerId), M.current = {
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
				M.current?.id === e.pointerId && (w(_1(x, N(e.clientY))), P(e));
			},
			onPointerCancel: P,
			onLostPointerCapture: P
		}), /* @__PURE__ */ R("div", {
			"data-lg-sheet-body": "",
			children: c
		})]
	});
}
// src/react/sidebar.tsx
function t0({ items: e, header: t, footer: n, value: i, defaultValue: a, onValueChange: o, ...s }) {
	let [c, l] = ge(i, a ?? "", o), u = f(null);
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
	return /* @__PURE__ */ z(or, {
		as: "nav",
		radius: 24,
		floating: "sidebar",
		adaptive: !1,
		...s,
		"data-lg-sidebar": "",
		children: [
			t,
			/* @__PURE__ */ R("div", {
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
					let t = /* @__PURE__ */ z(L, { children: [e.icon && /* @__PURE__ */ R("span", {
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
function n0({ value: e, defaultValue: t, onValueChange: n, min: r = 0, max: i = 100, step: a = 1, disabled: o, decrementLabel: s = "Decrease", incrementLabel: c = "Increase", ...l }) {
	let u = (e) => Math.max(r, Math.min(i, e)), d = H(), [f, p] = ge(e, u(t ?? r), (e) => {
		n?.(e), d?.("detent");
	}), m = !mt(se()) && l.material === void 0 && l.tint === void 0, h = u(f), g = Number.isFinite(a) && a > 0 ? a : 1, _ = (e, t) => {
		o || p(u(Number((h + g * e * (t ? 10 : 1)).toPrecision(15))));
	}, v = [-1, 1].map((e) => /* @__PURE__ */ R("button", {
		type: "button",
		"aria-label": e < 0 ? s : c,
		disabled: o || (e < 0 ? h <= r : h >= i),
		onClick: (t) => _(e, t.shiftKey),
		onKeyDown: (e) => {
			(e.key === "ArrowUp" || e.key === "ArrowDown") && (e.preventDefault(), _(e.key === "ArrowUp" ? 1 : -1, e.shiftKey));
		},
		children: /* @__PURE__ */ R("svg", {
			viewBox: "0 0 14 14",
			width: "14",
			height: "14",
			stroke: "currentColor",
			strokeWidth: "1.9",
			strokeLinecap: "round",
			"aria-hidden": "true",
			children: /* @__PURE__ */ R("path", { d: e < 0 ? "M1.4 7h11.2" : "M.95 7h12.1M7 .95v12.1" })
		})
	}, e));
	if (m) {
		let { material: e, tint: t, radius: n, smoothing: r, labelsInGlass: i, bleed: a, floating: o, appearance: s, adaptive: c, specular: u, enter: d, render: f, ...p } = l;
		return /* @__PURE__ */ R("div", {
			role: "group",
			...p,
			"data-lg-stepper": "flat",
			children: v
		});
	}
	return /* @__PURE__ */ R(or, {
		radius: "capsule",
		adaptive: !1,
		role: "group",
		...l,
		"data-lg-stepper": "",
		children: v
	});
}
// src/react/navigation-bar.tsx
function r0(e) {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (/^(auto|scroll|overlay|hidden)$/.test(getComputedStyle(t).overflowY)) return t;
	return window;
}
function i0({ title: e, leading: t, trailing: n, largeTitle: r = !0, scrollEdge: i = "soft", scrollTarget: a, ref: o, ...s }) {
	let c = f(null), l = f(null), u = me(c, o);
	return q(() => {
		let e = c.current;
		if (!e) return;
		let t = a ?? r0(e), n = () => {
			let n = Math.max(0, t instanceof HTMLElement ? t.scrollTop : window.scrollY), r = l.current?.offsetHeight || e.offsetHeight || 1, i = Math.min(1, n / r), a = String(i);
			e.style.getPropertyValue("--lg-collapse") !== a && e.style.setProperty("--lg-collapse", a);
		};
		n();
		let r = typeof ResizeObserver == "function" ? new ResizeObserver(n) : null;
		return r?.observe(e), l.current && r?.observe(l.current), t.addEventListener("scroll", n, { passive: !0 }), window.addEventListener("resize", n), () => {
			r?.disconnect(), t.removeEventListener("scroll", n), window.removeEventListener("resize", n);
		};
	}, [r, a]), /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ z("div", {
		...s,
		ref: u,
		"data-lg-navigation": "",
		"data-lg-edge": i,
		children: [
			/* @__PURE__ */ R("div", {
				"data-lg-nav-leading": "",
				children: t
			}),
			r ? /* @__PURE__ */ R("span", {
				"data-lg-inline-title": "",
				"aria-hidden": "true",
				children: e
			}) : /* @__PURE__ */ R("h1", { children: e }),
			/* @__PURE__ */ R("div", {
				"data-lg-nav-trailing": "",
				children: n
			})
		]
	}), r && /* @__PURE__ */ R("h1", {
		ref: l,
		"data-lg-large-title": "",
		children: e
	})] });
}
// src/react/notification.tsx
var a0 = {
	openResponse: .317,
	openDamping: 1,
	closeResponse: .29,
	closeDamping: 1
}, o0 = 16, s0 = 4, c0 = {
	openResponse: .562,
	openDamping: .63,
	closeResponse: .372,
	closeDamping: .8
}, l0 = {
	openResponse: .865,
	openDamping: .74,
	closeResponse: .372,
	closeDamping: .8
}, u0 = .17, d0 = 17, f0 = 160;
function p0(e) {
	return /* @__PURE__ */ R(m0, { ...e });
}
function m0({ title: e, icon: t, time: n, action: r, onDismiss: i, dismissLabel: a = "Dismiss", children: o, ref: s, revealed: c = !1, folding: l = !1, onLeave: u, onFolded: d, ...m }) {
	let h = se(), g = f(null), _ = me(g, s), [v, y] = p(!1), b = mt(h), x = f({
		shown: 0,
		way: 0
	}), S = () => !g.current?.previousElementSibling, C = () => (v || !c) && (b || S());
	return q(() => {
		g.current?.toggleAttribute("data-lg-slides", v || l || C());
	}, [
		b,
		v,
		l
	]), gr(!l, !0, (e) => {
		let t = g.current;
		!t || v || e === 1 && !t.style.opacity || $(h, t, {
			transform: e === 1 ? "" : `translate3d(0,${((e - 1) * Number.parseFloat(t.style.top || "0")).toFixed(2)}px,0)`,
			opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e * 1.6 - .6)))
		});
	}, {
		...a0,
		openResponse: a0.closeResponse,
		movesLayout: !1,
		onRest: () => {
			l && d?.();
		}
	}), gr(!v, !1, (e) => {
		let t = g.current;
		!b && t && ((e === 0 || e === 1) && (x.current.way = Math.min(f0, t.getBoundingClientRect().bottom + d0)), x.current.shown = e);
	}, {
		...b ? a0 : c0,
		waitForGlass: g,
		movesLayout: !1
	}), gr(!v, !1, (e) => {
		let t = g.current;
		if (!t || l) return;
		if (!C()) {
			v && $(h, t, {
				transform: `scale(${(.9 + .1 * e).toFixed(4)})`,
				opacity: String(Math.min(1, Math.max(0, e)))
			});
			return;
		}
		let n = 1 - e, r;
		if (b) $(h, t, {
			transform: e === 1 ? "" : `translate3d(${(n * (t.offsetWidth + o0)).toFixed(2)}px,0,0)`,
			opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e)))
		}), r = n * s0;
		else {
			let { shown: n, way: i } = x.current, a = u0 + .83 * Math.max(0, e), o = e === 1 && n === 1;
			$(h, t, {
				transform: o ? "" : `translate3d(0,${(Math.max(-1, n - 1) * i).toFixed(2)}px,0) scale(${a.toFixed(4)},1)`,
				opacity: o ? "" : String(Math.min(1, Math.max(0, e * 12)))
			}), r = s0 * Math.max(0, 1 - e / .6);
		}
		(r = Math.round(r * 2) / 2) > 0 ? t.style.setProperty("--_lg-soft", `blur(${r}px)`) : t.style.removeProperty("--_lg-soft");
	}, {
		...b ? a0 : l0,
		waitForGlass: g,
		onRest: () => {
			v && i?.();
		}
	}), /* @__PURE__ */ z(or, {
		floating: "banner",
		enter: !0,
		adaptive: !1,
		radius: b ? 20 : 23,
		...m,
		ref: _,
		"data-lg-notification": "",
		children: [
			t && /* @__PURE__ */ R("span", {
				"aria-hidden": "true",
				children: t
			}),
			/* @__PURE__ */ z("div", {
				role: "status",
				"aria-atomic": "true",
				children: [/* @__PURE__ */ R("strong", { children: e }), o]
			}),
			n && /* @__PURE__ */ R("time", { children: n }),
			r && /* @__PURE__ */ R(nr, {
				type: "button",
				onClick: r.onClick,
				children: r.label
			}),
			i && /* @__PURE__ */ R(nr, {
				type: "button",
				"aria-label": a,
				onClick: () => {
					y(!0), u?.();
				},
				children: /* @__PURE__ */ R("svg", {
					"aria-hidden": "true",
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					children: /* @__PURE__ */ R("path", {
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
function h0(e, t) {
	let n = se(), r = f(/* @__PURE__ */ new Map()), i = f(/* @__PURE__ */ new Map()), a = f(null);
	s(() => () => {
		a.current?.(), a.current = null;
	}, []), q(() => {
		let t = e.current, o = t?.nextElementSibling, s = [...t?.children ?? [], ...o ? [o] : []], c = r.current;
		for (let e of t?.children ?? []) {
			let { style: n, dataset: r } = e, i = r.lgOut !== void 0;
			i !== (n.position === "absolute") && (n.top = i ? `${(c.get(e) ?? 0) - (t.offsetParent === e.offsetParent ? t.offsetTop : 0)}px` : "", n.position = i ? "absolute" : "");
		}
		r.current = new Map(s.map((e) => [e, e.offsetTop]));
		for (let e of i.current.keys()) r.current.has(e) || i.current.delete(e);
		if (oe()) return;
		for (let [e, t] of r.current) {
			let n = c.get(e);
			if (n === void 0 || n === t) continue;
			let r = i.current.get(e) ?? {
				away: 0,
				speed: 0
			};
			r.away += n - t, i.current.set(e, r), e.style.translate = `0 ${r.away}px`;
		}
		if (!i.current.size || a.current) return;
		let l = 0, u = 2 * Math.PI / a0.closeResponse;
		a.current = ht(n, (e) => {
			let t = l ? Math.min(.05, (e - l) / 1e3) : 1 / 120;
			l = e;
			let n = Math.exp(-u * t);
			for (let [e, r] of i.current) {
				let a = r.speed + u * r.away;
				r.away = (r.away + a * t) * n, r.speed = a * n - u * r.away, Math.abs(r.away) < .1 && Math.abs(r.speed) < 5 ? (i.current.delete(e), e.style.translate = "") : e.style.translate = `0 ${r.away.toFixed(2)}px`;
			}
			return i.current.size || (a.current = null), i.current.size > 0;
		}, !0);
	}, [t]);
}
function g0({ items: e, expanded: t, defaultExpanded: n = !1, onExpandedChange: r, moreLabel: i = (e) => "Show " + e + " more", lessLabel: a = "Show less", ...o }) {
	let [l, u] = ge(t, n, r), d = c(), m = f(null), [h, g] = p(_0), [_, v] = p(_0), [y, b] = p(_0), x = e.filter((e) => !h.has(e.id)), [S, C] = p(l);
	S !== l && (C(l), b(l ? _0 : new Set(x.slice(1).map((e) => e.id))));
	let w = f(_0);
	s(() => {
		w.current = new Set(e.map((e) => e.id)), g((e) => ev(e, (e) => !w.current.has(e))), v((e) => ev(e, (e) => !w.current.has(e))), b((e) => ev(e, (e) => !w.current.has(e)));
	}, [e]);
	let T = new Set((l ? x : x.slice(0, 1)).map((e) => e.id)), E = e.filter(({ id: e }) => T.has(e) || h.has(e) && !_.has(e) || y.has(e)), D = (e) => !T.has(e);
	return h0(m, E.map(({ id: e }) => e + (D(e) ? "-" : "+")).join() + (x.length > 1)), e.length ? /* @__PURE__ */ z("div", {
		...o,
		"data-lg-notifications": "",
		children: [/* @__PURE__ */ R("div", {
			id: d,
			ref: m,
			children: E.map((e) => /* @__PURE__ */ R(m0, {
				...e,
				"aria-hidden": D(e.id) || void 0,
				"data-lg-out": D(e.id) ? "" : void 0,
				revealed: w.current.has(e.id),
				folding: D(e.id) && !h.has(e.id),
				onDismiss: e.onDismiss && (() => {
					e.onDismiss?.(), v((t) => new Set(t).add(e.id));
				}),
				onLeave: () => g((t) => new Set(t).add(e.id)),
				onFolded: () => b((t) => ev(t, (t) => t === e.id))
			}, e.id))
		}), /* @__PURE__ */ R(tv, {
			needed: x.length > 1,
			"aria-expanded": l,
			"aria-controls": d,
			onClick: () => u(!l),
			children: l ? a : i(x.length - 1)
		})]
	}) : null;
}
var _0 = /* @__PURE__ */ new Set();
function ev(e, t) {
	let n = [...e].filter((e) => !t(e));
	return n.length === e.size ? e : new Set(n);
}
function tv({ needed: e, children: t, ...n }) {
	let r = se(), i = f(null), [a, o] = p(e);
	e && !a && o(!0);
	let s = f(t);
	return e && (s.current = t), gr(e, e, (e) => {
		let t = i.current;
		t && (e < 1 || t.style.opacity) && $(r, t, { opacity: e === 1 ? "" : String(Math.min(1, Math.max(0, e))) });
	}, {
		...a0,
		closeResponse: .2,
		movesLayout: !1,
		onRest: () => {
			e || o(!1);
		}
	}), a ? /* @__PURE__ */ R(tr, {
		...n,
		ref: i,
		type: "button",
		"data-lg-out": e ? void 0 : "",
		children: s.current
	}) : null;
}
// src/react/toggle-button.tsx
function nv({ pressed: e, defaultPressed: t = !1, onPressedChange: n, onClick: r, ...i }) {
	let a = H(), [o, s] = ge(e, t, n);
	return /* @__PURE__ */ R(tr, {
		...i,
		variant: o ? "prominent" : "plain",
		"aria-pressed": o,
		onClick: (e) => {
			r?.(e), e.defaultPrevented || (s(!o), a?.("toggle"));
		}
	});
}
// src/react/inspector.tsx
function rv({ title: e, onClose: t, closeLabel: n = "Close inspector", children: r, footer: i, ...a }) {
	let o = c();
	return /* @__PURE__ */ z(or, {
		as: "aside",
		radius: 24,
		floating: !0,
		adaptive: !1,
		"aria-labelledby": a["aria-label"] ? void 0 : o,
		...a,
		"data-lg-inspector": "",
		children: [
			/* @__PURE__ */ z("div", {
				"data-lg-inspector-heading": "",
				children: [/* @__PURE__ */ R("h2", {
					id: o,
					children: e
				}), t && /* @__PURE__ */ R("button", {
					type: "button",
					"aria-label": n,
					onClick: t,
					children: "×"
				})]
			}),
			/* @__PURE__ */ R("div", {
				"data-lg-inspector-body": "",
				children: r
			}),
			i
		]
	});
}
// src/react/split-button.tsx
function iv({ label: e, onAction: t, menuLabel: n, children: r, disabled: i, ...a }) {
	let o = mt(se());
	return /* @__PURE__ */ z(_h, {
		"aria-label": e,
		...a,
		"data-lg-split": "",
		children: [
			/* @__PURE__ */ R(eg, {
				disabled: i,
				onClick: t,
				children: e
			}),
			/* @__PURE__ */ R(tg, {}),
			/* @__PURE__ */ z(fl, { children: [/* @__PURE__ */ R(ml, {
				render: /* @__PURE__ */ R(eg, {}),
				"aria-label": n,
				disabled: i,
				children: /* @__PURE__ */ R("svg", {
					viewBox: "0 0 16 16",
					"aria-hidden": "true",
					children: /* @__PURE__ */ R("path", {
						d: "m3 6 5 5 5-5",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				})
			}), /* @__PURE__ */ R(td, {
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
// src/react/text.tsx
var av = 0;
function ov(e) {
	let t = e.getBoundingClientRect(), n = e.offsetWidth ? t.width / e.offsetWidth : 0;
	if (!n) return null;
	let r = getComputedStyle(e), i = Number.parseFloat(r.fontSize), a = Math.ceil(i * .12), o = Math.min(3, Math.max(2, 240 / i)), s = e.offsetWidth + 2 * a, c = e.offsetHeight + 2 * a, l = Math.min(2048, Math.ceil(s * o)), u = Math.min(2048, Math.ceil(c * o)), d = document.createElement("canvas");
	d.width = l, d.height = u;
	let f = d.getContext("2d", { willReadFrequently: !0 });
	if (!f) return null;
	f.setTransform(l / s, 0, 0, u / c, 0, 0), f.font = `${r.fontStyle} ${r.fontWeight} ${i}px ${r.fontFamily}`;
	let p = f.measureText("0").fontBoundingBoxAscent, m = document.createRange(), h = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (; h.nextNode();) {
		let e = h.currentNode, r = 0;
		for (let i of e.data) {
			m.setStart(e, r), r += i.length, m.setEnd(e, r);
			let o = m.getBoundingClientRect();
			o.width && i.trim() && f.fillText(i, (o.left - t.left) / n + a, (o.top - t.top) / n + a + p);
		}
	}
	let { data: g } = f.getImageData(0, 0, l, u), _ = new Uint8Array(l * u);
	for (let e = 0; e < _.length; e += 1) _[e] = g[e * 4 + 3];
	return {
		id: av += 1,
		rect: {
			x: -a,
			y: -a,
			width: s,
			height: c
		},
		columns: l,
		rows: u,
		alpha: _
	};
}
function sv({ as: e = "span", material: t = "clear", tint: n, appearance: r, adaptive: i, ref: a, children: o, ...s }) {
	let c = f(null), { ref: l, surface: u } = ue({
		material: t,
		tint: n,
		appearance: r,
		adaptive: i,
		radius: 0,
		body: !0,
		overhang: void 0,
		lensHeight: void 0
	}), d = me(l, c, a);
	return q(() => {
		let e = c.current;
		if (!u || !e) return;
		let t = !0, n = () => {
			let n = t ? ov(e) : null;
			n && u.setShapes([{
				...T("body", n.rect, [
					0,
					0,
					0,
					0
				]),
				outline: n
			}], "text");
		};
		n();
		let r = !0, i = new ResizeObserver(() => {
			r || n(), r = !1;
		});
		return i.observe(e), document.fonts?.status === "loading" && document.fonts.ready.then(n), () => {
			t = !1, i.disconnect();
		};
	}, [
		u,
		o,
		s.style,
		s.className
	]), /* @__PURE__ */ R(e, {
		...s,
		ref: d,
		"data-lg-text": "",
		children: o
	});
}
export { uf as GlassActionSheet, hf as GlassActionSheetAction, pf as GlassActionSheetDescription, mf as GlassActionSheetPopup, ff as GlassActionSheetTitle, df as GlassActionSheetTrigger, tr as GlassButton, to as GlassCallout, h1 as GlassColorPicker, lm as GlassComposer, pl as GlassContextMenu, eu as GlassContextMenuTrigger, hp as GlassDatePicker, os as GlassDialog, os as GlassSheet, ps as GlassDialogAction, fs as GlassDialogActions, ms as GlassDialogClose, ms as GlassSheetClose, ds as GlassDialogDescription, cs as GlassDialogPopup, us as GlassDialogTitle, us as GlassSheetTitle, ss as GlassDialogTrigger, ss as GlassSheetTrigger, tp as GlassEditMenu, rp as GlassEditMenuItem, hr as GlassGroup, dm as GlassHighlight, rv as GlassInspector, fl as GlassMenu, sd as GlassMenuActions, cd as GlassMenuHeading, od as GlassMenuItem, td as GlassMenuPopup, ld as GlassMenuSeparator, ud as GlassMenuSubmenu, fd as GlassMenuSubmenuPopup, dd as GlassMenuSubmenuTrigger, ml as GlassMenuTrigger, ei as GlassMorph, i0 as GlassNavigationBar, um as GlassNotice, p0 as GlassNotification, g0 as GlassNotificationStack, ni as GlassPageControl, nf as GlassPopover, af as GlassPopoverClose, sf as GlassPopoverPopup, of as GlassPopoverTitle, rf as GlassPopoverTrigger, an as GlassScene, cm as GlassSearchField, nh as GlassSegmented, ih as GlassSegmentedItem, i_ as GlassSelect, u_ as GlassSelectGroup, d_ as GlassSelectLabel, c_ as GlassSelectOption, s_ as GlassSelectPopup, f_ as GlassSelectSeparator, o_ as GlassSelectTrigger, e0 as GlassSheetPopup, t0 as GlassSidebar, lh as GlassSlider, iv as GlassSplitButton, n0 as GlassStepper, or as GlassSurface, ch as GlassSwitch, t_ as GlassTab, gg as GlassTabBar, sv as GlassText, nv as GlassToggleButton, _h as GlassToolbar, eg as GlassToolbarButton, tg as GlassToolbarSeparator, ng as GlassToolbarSpacer, cf as PopoverPanel, nn as preloadGlassEngine, H as useGlassHaptic, se as useGlassScene, ue as useGlassSurface, le as useGlassSurfaceContext, X as useGlassTelemetry, pe as useGlassTone, Y as useHasGlassScene, ee as vibrationFeedback };
