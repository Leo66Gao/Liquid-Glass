/**
 * The only feature detection in the library, and only for the iOS 120 Hz techniques.
 *
 * Desktop WebKit can expose GestureEvent for trackpad gestures. Only run the timer,
 * scroll boost and controllers on Apple touch devices, including desktop-mode iPads.
 */
export declare const supportsIOSPacing: () => boolean;
export declare function isAppleTouchDevice(): boolean;
/** Also in a worker. */
export declare const isAndroid: () => boolean;
/** In the browser an Android app has built in (a WebView), not one of its own. */
export declare const isInsideApp: () => boolean;
