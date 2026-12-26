/**
 * The only feature detection in the library, and only for the iOS 120 Hz techniques.
 *
 * Desktop WebKit can expose GestureEvent for trackpad gestures. Only run the timer,
 * scroll boost and controllers on Apple touch devices, including desktop-mode iPads.
 */

export const supportsIOSPacing = (): boolean =>
  typeof window !== "undefined" && "GestureEvent" in window && isAppleTouchDevice();

export function isAppleTouchDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  if (/\b(iPhone|iPad|iPod)\b/.test(navigator.userAgent)) return true;
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}

/** Also in a worker. */
export const isAndroid = (): boolean =>
  typeof navigator !== "undefined" && /\bAndroid\b/.test(navigator.userAgent);

/** In the browser an Android app has built in (a WebView), not one of its own. */
export const isInsideApp = (): boolean =>
  typeof navigator !== "undefined" && /; wv\)/.test(navigator.userAgent);
