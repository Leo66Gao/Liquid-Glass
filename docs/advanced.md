# Advanced

## Loading the engine

`<GlassScene>` is the root of the app: its children are both the content that glass refracts and
the glass itself. Glass refracts what is inside the scene's root element, so put it high in the
tree. `useGlassScene()` returns the scene once its engine has loaded (null before).

The engine loads when the first scene mounts. `preloadGlassEngine()` starts loading it, and starts
its renderer's worker on its WebGL context and shaders, earlier, such as as the app starts; a
scene mounting once it's there draws its surfaces in the same commit. `scene.drawn()` resolves
once every visible surface's glass is on screen and settled, so an app that keeps its window
hidden until its first frame is complete (a desktop app) can show it with its glass. Every scene
has a renderer of its own, and the next scene to mount takes the one `preloadGlassEngine()` warmed:
call it again ahead of a scene that mounts later, such as a popover's when the pointer reaches its
trigger, and its glass draws without waiting for a renderer to start.

## Without React

```ts
import { createGlassScene } from "mizu-glass";

const scene = createGlassScene({ root: document.body, appearance: "auto" });
const surface = scene.addSurface(document.querySelector(".toolbar")!, {
  radius: "capsule",
  material: "regular",
  floating: true,
});

// Later:
surface.remove();
scene.destroy();
```

`createGlassScene` returns at once; surfaces, shapes, sources and motion added before the engine
has loaded are kept and drawn when it arrives.

## Telemetry

```ts
const scene = createGlassScene({ telemetry: true });
scene.telemetry.subscribe((report) => {
  // report.counters: { name: { count, ms } } since the last report (report.intervalMs)
});
```

In React: `<GlassScene telemetry>` and `useGlassTelemetry()`. Counters: `page.frame` (frames
posted), `page.measure`, `page.capture`, `page.capture.items`, `page.gap` (gaps of 20 ms or more
while moving), `input.sample`, `input.unique`, and the worker's `worker.present`,
`worker.underlay`, `worker.frost`, `worker.glass`, `worker.copy`, `worker.commit` (time the
browser spends presenting placeholders after a frame), `worker.partial` and `worker.kpx`
(placeholders redrawn only in part, and thousands of pixels redrawn: counts). Boot marks
(`liquid-glass:scene`, `liquid-glass:engine`, `liquid-glass:worker`, `liquid-glass:first-capture`,
`liquid-glass:first-present`, `liquid-glass:first-reading` and `liquid-glass:drawn`) are
`performance.mark`s.

## High refresh rates on iOS

On iPhones and iPads with WebKit gesture support, the scene uses the techniques described
in [Rida F'kih's Safari article](https://rida.dev/blog/bypassing-ios-safari-60-fps-limit).
Safari can limit page paints to 60 Hz even on a 120 Hz display.

- **Rendering.** A MessageChannel and timer loop follows the phase of `requestAnimationFrame`.
  The worker draws into transferred OffscreenCanvas placeholders that can present between page
  paints. It draws each frame at once and shows it at a set point of the refresh cycle, so every
  frame stays on screen equally long. Switch and slider lenses travel inside a stationary canvas.
  A one-pixel CSS animation has ProMotion refresh at 120 Hz during motion and stops after the
  scene rests. The article adds a hidden scroll, which the scene leaves out: it isn't needed for
  the rate and makes frames reach the screen unevenly.
- **Touch.** Tabs, segments, switches, sliders, page controls and the color wheel use native
  scroll positions sampled twice per target frame. Pressable buttons also listen for passive
  touch moves so normal clicks and page scrolling still work. Mouse and pen keep pointer events.
- **DOM motion.** `scene.glide(element, style, plan)` writes inline styles. With a `plan`, the
  frames still to come if nothing else happens, the browser's compositor plays the rest of the
  motion as one Web Animation, timed to match the glass, until the motion ends or changes course.
  Knobs and press feedback use this path. A layout read during playback sees the displayed
  position. Pass `null` for the style to cancel playback. Reduced motion and pages already
  updating near 120 Hz use inline styles directly.
- **Panels.** In menus, submenus, selects, popovers and dialogs only the glass moves, drawn by the
  worker for every frame. Their content stays where it is laid out and fades in, clipped to the
  glass on screen, because the page could only move it at 60 Hz. Glass controls inside a panel are
  drawn one at a time as it opens and keep that picture until it stops. The menu under a stacked
  submenu keeps its picture too while it steps back. Action sheets slide as one finished picture,
  played by the compositor as a Web Animation.
- **Tabs and sliders.** During a fold, WebKit plays the tab icons and labels from a single
  set of spring keyframes, timed to match the glass. The worker still reshapes the bar and draws the interactive lens.
  Slider drags position the lens and fill from the latest touch sample. The spring still
  controls the stretch and release.

The actual rate depends on WebKit, the display, power settings and the work per frame. Clips,
blur, SVG paths and changing colors may still need page paints. With telemetry enabled,
`input.unique`, `page.frame` and `worker.present` count changed controller samples, submitted
frames and worker presentations. To verify distinct frames on the display, film a moving
control with a high-speed camera and count the different positions over a known interval.

In your own app, `scene.telemetry.subscribeFrames((at, redrawn) => { … })` returns an
unsubscribe function. `at` is the worker completion timestamp on the page's
`performance.now()` clock. Check `redrawn.includes(surface.id)` to exclude cached surfaces
and unrelated motion. The worker collects IDs only while a subscriber is listening.

Electron: use it like Chrome. For a window with a transparent background, pass `backdrop` (the
color the glass should assume where the page is transparent).

## Reduced motion

With `prefers-reduced-motion: reduce`, presses, lenses and thumbs move without springs and
stretch.
