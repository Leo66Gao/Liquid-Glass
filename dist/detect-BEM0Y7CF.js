// src/scene/ios/detect.ts
var e = () => typeof window < "u" && "GestureEvent" in window && t();
function t() {
	return typeof navigator > "u" ? !1 : /\b(iPhone|iPad|iPod)\b/.test(navigator.userAgent) ? !0 : navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}
var n = () => typeof navigator < "u" && /; wv\)/.test(navigator.userAgent);
export { n, e as r, t };
