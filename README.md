# mizu-glass

![Koi pond example with a lifted tab bar lens](docs/koi-pond.jpg)

Liquid Glass for the web: refraction, frost, rim light and springy motion, drawn by one WebGL2
renderer in a worker. It runs in Chromium, Electron, WebKit and Gecko and targets up to
120 Hz on ProMotion devices in iOS Safari.

The browser never composites the glass: no `backdrop-filter`, no SVG filters. The page captures
its own DOM into a display list, the worker repaints it on the GPU and draws every glass surface
over it. Everything a person reads or clicks stays real DOM; the glass is a canvas behind it.

## Install

```sh
npm install github:Leo66Gao/Liquid-Glass
```

It isn't on the npm registry. The built files are in the repository, so nothing is compiled on
install.

To try the koi pond example or change the glass:

```sh
git clone https://github.com/Leo66Gao/Liquid-Glass.git
cd Liquid-Glass
npm install
npm run dev
```

`npm test` runs the tests. Run `npm run build` and commit `dist` after changing `src`.

This is a fork of [unzoid/liquid-glass](https://github.com/unzoid/liquid-glass), see
[UPSTREAM.md](UPSTREAM.md). It isn't made or endorsed by Apple.

React 19 is an optional peer dependency (only for `mizu-glass/react`). No bundler
setup is needed: the worker ships inlined.

The whole React entry is about 60 KB gzip, less once your bundler drops the components you don't
use. The engine (scene and motion, the capture, and the renderer with its worker) loads on demand
when a scene is created, about 115 KB gzip.

## Quick start

### React

```tsx
import { GlassButton, GlassScene, GlassSurface } from "mizu-glass/react";

export function App() {
  return (
    <GlassScene appearance="auto" material="regular">
      <main>…your page…</main>
      <GlassSurface className="toolbar" radius="capsule" floating>
        <GlassButton onClick={save}>Save</GlassButton>
      </GlassSurface>
    </GlassScene>
  );
}
```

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

### Vanilla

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

## Components

| Component                                                                                                                                                                            | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GlassScene`                                                                                                                                                                         | The root. Props: `material` (`"regular"`, `"clear"`), `appearance` (`"light"`, `"dark"`, `"auto"`), `tintAmount` (`"clear"`, `"default"`, `"tinted"` or 0..1, see Materials), `backdrop` (CSS color shown where the page is transparent), `adaptive` (default true, see Readability), `specular` (default false), `telemetry`.                                                                                                                                                                                                 |
| `GlassSurface`                                                                                                                                                                       | Glass behind its children. `as` or `render` makes any element glass. Props: `material`, `appearance`, `tint`, `radius` (`"capsule"`, a number or four), `smoothing` (see Corners), `floating` (menus, popovers, dialogs: panel look, deeper shadow), `labelsInGlass`, `bleed`, `adaptive`, `specular`.                                                                                                                                                                                                                         |
| `GlassButton`                                                                                                                                                                        | A real `<button>` that is glass: regular untinted mouse presses shade the face. Touch presses stretch and rebound. Set `pressScale` for custom growth.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `GlassHighlight`                                                                                                                                                                     | Inside a surface: a pill that follows a target element (the hovered row), concentric with the surface's corners near them.                                                                                                                                                                                                                                                                                                                                                                                                     |
| `GlassToolbar`, `GlassToolbarButton`, `GlassToolbarSeparator`, `GlassToolbarSpacer`                                                                                                  | A row of tools on one piece of glass, with a pill under the tool being pointed at. A spacer (`sizing="fixed"` or `"flexible"`) splits the bar into separate pieces of glass. Arrow keys, Home and End move between tools.                                                                                                                                                                                                                                                                                                      |
| `GlassTabBar`, `GlassTab`                                                                                                                                                            | A floating tab bar of tabs (`icon` over `label`), whose selection lifts into a lens that follows a drag and stretches the bar at its ends.                                                                                                                                                                                                                                                                                                                                                                                     |
| `GlassSegmented`, `GlassSegmentedItem`                                                                                                                                               | Tabs or a choice: the selected segment sits on a pill concentric with the bar; pressing lifts a lens a third of its height past each end, which follows the pointer and glides to a tapped segment; a hovering mouse shows a faint pill. Keyboard: arrows, Home, End.                                                                                                                                                                                                                                                          |
| `GlassMenu`, `GlassMenuTrigger`, `GlassMenuPopup`, `GlassMenuItem`, `GlassMenuSeparator`, `GlassMenuHeading`, `GlassMenuSubmenu`, `GlassMenuSubmenuTrigger`, `GlassMenuSubmenuPopup` | The trigger morphs into a floating, scrollable panel. Set `width`, `maxHeight`, `radius`, `material` and `tint` on `GlassMenuPopup`. A submenu expands over its row by default. Use `presentation="side"` for a flyout. Items support `subtitle`, `destructive`, `checked` with `role="menuitemradio"` or `role="menuitemcheckbox"`, links via `render`, and `closeOnSelect={false}`. Navigate with arrows, Home, End or typeahead. Escape closes one level.                                                                   |
| `GlassMenuActions`                                                                                                                                                                   | Groups related menu items into a row of icons and labels. Left and Right cycle through the actions.                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `GlassContextMenu`, `GlassContextMenuTrigger`                                                                                                                                        | The same menu for a region: right-clicking, long-pressing or the menu key opens it at the pointer, growing out of that point. `ignore` leaves matching descendants to handle right-clicks and long presses.                                                                                                                                                                                                                                                                                                                    |
| `GlassSelect`, `GlassSelectTrigger`, `GlassSelectPopup`, `GlassSelectOption`, `GlassSelectGroup`, `GlassSelectLabel`, `GlassSelectSeparator`                                         | A select on the menu's glass: the trigger shows the chosen option (with its `icon`, or `placeholder`) and chevron, supports `size="sm"`, `invalid` (`aria-invalid`), `disabled`, `required` and `name` for forms. `GlassSelectPopup` supports `alignItemWithTrigger` (default true; false opens beside the trigger), scrollable long lists with edge cues, option `description`s, disabled options, groups, labels and separators. Arrows, Home, End, typeahead, Enter or Space to choose, Escape or a click outside to close. |
| `GlassDialog`, `GlassDialogTrigger`, `GlassDialogPopup`, `GlassDialogTitle`, `GlassDialogDescription`, `GlassDialogActions`, `GlassDialogAction`, `GlassDialogClose`                 | A floating Liquid Glass dialog/alert with continuous corners concentric with its bottom capsule action buttons (`variant="secondary"`, `"primary"`, or `"destructive"`, in a row or stacked). Spring entrance and exit locked to the WebGL scene clock, modal focus trap, automatic `aria-labelledby`/`aria-describedby`, Escape and backdrop dismissal (`dismissible`).                                                                                                                                                       |
| `GlassSwitch`                                                                                                                                                                        | A switch whose thumb lifts into a lens while held. `tint` colors the track while on.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `GlassSlider`                                                                                                                                                                        | A slider whose thumb lifts into a lens while dragged, continuous or in `step`s with `ticks`. `tint` colors the fill. `weight` sets drag feel from 0 (direct) to 2 (heaviest). The default is 0 for direct touch and pointer tracking.                                                                                                                                                                                                                                                                                               |
| `GlassColorPicker`                                                                                                                                                                   | A hue and saturation wheel whose knob lifts into a clear lens while dragged.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `GlassCallout`                                                                                                                                                                       | A floating panel of glass with a tip that points at `pointAt` (a popover's trigger), from whichever edge faces it, kept clear of the corners. The tip is the same glass as the panel, so the rim runs on around it and it follows the panel as it moves and scales in. Put a scroller inside it rather than scrolling the callout itself. Props: `radius` (default 22), `material`, `appearance`.                                                                                                                              |
| `GlassGroup`                                                                                                                                                                         | Draws the glass inside it as one piece, with container `spacing` (default 7.33 px). On desktop, round neighbours join at about half that gap. Apple touch devices and morphs retain their previous curves.                                                                                                                                                                                                                                                                                                                                            |
| `GlassMorph`                                                                                                                                                                         | Toggle `expanded` to spread glass children out or merge them into the first child. The expanded layout stays reserved. Use `orientation="vertical"` for a column. Set `gap` above `spacing` to keep pieces separate at rest.                                                                                                                                                                                                                                                                                                   |
| `GlassPageControl`                                                                                                                                                                   | Pass `count` and a zero-based `value` or `defaultValue`. `onValueChange` follows taps, dragging and keyboard navigation. `maxVisible` defaults to ten dots. Scrubbing starts immediately and samples the release point.                                                                                                                                                                                                                                                                                                                                                                  |
| `GlassPopover`, `GlassPopoverTrigger`, `GlassPopoverPopup`, `GlassPopoverTitle`, `GlassPopoverClose`                                                                                 | A nonmodal panel for arbitrary controls. Set `side`, `align`, `offset` and `arrow` on the popup. `replaceTrigger` grows over the button. Give the panel a title or an accessible label.                                                                                                                                                                                                                                                                                                                                        |
| `GlassActionSheet`, `GlassActionSheetTrigger`, `GlassActionSheetPopup`, `GlassActionSheetTitle`, `GlassActionSheetDescription`, `GlassActionSheetAction`                             | Bottom-aligned modal with stacked actions. Use `variant="destructive"` for removal and put `variant="cancel"` last. Actions close the sheet unless prevented.                                                                                                                                                                                                                                                                                                                                                                  |

Pass `minimizeOnScroll` to `GlassTabBar` to minimize on downward scroll and expand on upward scroll.
By default it watches the window. Set `scrollTarget` to a scrollable element to watch it instead.
Use `defaultMinimized` for the initial state or `minimized` and `onMinimizedChange` to control it.
Activating the compact bar requests expansion and preserves the selected tab.

Hooks: `useGlassScene`, `useGlassSurface` (make your own element glass), `useGlassSurfaceContext`,
`useGlassTone` (the resolved tone of the enclosing surface), `useGlassTelemetry`.

A select lists its options once; the trigger finds the chosen option's label among them even
before the options first open:

```tsx
<GlassSelect placeholder="Select a fruit" value={fruit} onValueChange={setFruit} name="fruit">
  <GlassSelectTrigger aria-label="Fruit" />
  <GlassSelectPopup>
    <GlassSelectGroup>
      <GlassSelectLabel>Fruits</GlassSelectLabel>
      <GlassSelectOption value="apple">Apple</GlassSelectOption>
      <GlassSelectOption value="banana">Banana</GlassSelectOption>
    </GlassSelectGroup>
  </GlassSelectPopup>
</GlassSelect>
```

Glass components take `material`, `tint`, `appearance` and `specular`. A `tint` is any CSS color,
including `var(--accent)`: variables are resolved on the surface element every frame, so tints
follow theme changes.

### Styling

The library injects one small stylesheet. Its component defaults live in
`@layer liquid-glass`, declared first, so any app style wins, layered or not. Sizes and colors
are custom properties:

| Property                                                                                   | Default                                      |
| ------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `--lg-button-height`, `--lg-button-padding`, `--lg-button-gap`, `--lg-button-radius`       | 28px, 10px, 4px, 999px                       |
| `--lg-toolbar-padding`, `--lg-toolbar-gap`, `--lg-toolbar-item-size`, `--lg-toolbar-space` | 3px, 4px, 22px, 8px                          |
| `--lg-segmented-padding`, `--lg-segmented-radius`                                          | 2px, 999px                                   |
| `--lg-segment-height`, `--lg-segment-padding`, `--lg-segment-gap`                          | 28px, 9px, 6px                               |
| `--lg-segment-selected-color`                                                              | #0091ff                                      |
| `--lg-tab-width`, `--lg-tab-icon-size`, `--lg-tab-selected-color`                          | 86px, 28px, #0091ff                          |
| `--lg-menu-width`, `--lg-menu-padding`, `--lg-menu-row`, `--lg-menu-row-radius`            | 256px, 6px, 44px, 13px                       |
| `--lg-select-width`, `--lg-select-height`, `--lg-select-height-sm`, `--lg-select-row`      | 180px, 36px, 30px, 36px                      |
| `--lg-dialog-width`, `--lg-dialog-padding`, `--lg-dialog-action-height`                    | 300px, 20px 14px 14px, 42px                  |
| `--lg-dialog-primary`, `--lg-dialog-destructive`, `--lg-dialog-backdrop`                   | #0088ff, #ff3b30/#ff453a, 18%/44% black      |
| `--lg-switch-width`, `--lg-switch-height`                                                  | 63px, 28px                                   |
| `--lg-switch-on`, `--lg-switch-off`                                                        | #34c759, #e9e9ea (dark #30d158, #59595e)     |
| `--lg-slider-height`, `--lg-slider-thumb-width`, `--lg-slider-thumb-height`                | 44px, 37px, 24px                             |
| `--lg-slider-track-height`, `--lg-slider-thumb`                                            | 6px, #fff                                    |
| `--lg-slider-track`                                                                        | 10% black (light), 10% white (dark)          |
| `--lg-slider-fill`                                                                         | #0088ff (light), #0091ff (dark)              |
| `--lg-disabled-opacity`, `--lg-focus-ring`                                                 | .45 (.5 for sliders), 2px solid Highlight    |
| `--lg-label-light`, `--lg-label-dark`                                                      | #000, #fff: text on glass whose tone flipped |

Give glass elements a transparent background: the glass is drawn behind the element's content,
above its own background.

### Text and icons

`GlassTabBar` and `GlassSegmented` draw their text and icons in the glass by default, so the
lifted lens magnifies them and splits their colors at its rim. Set `labelsInGlass={false}` to
keep them in the DOM, which keeps small labels sharpest at fractional zoom; the glass, pill and
lens still render on the canvas. `GlassGroup` leaves labels in the DOM unless its
`labelsInGlass` is set.

### Search, compose and show feedback

Import `GlassSearchField`, `GlassComposer` and `GlassNotice` from
`mizu-glass/react` and render them inside a `GlassScene`.

```tsx
<GlassSearchField expandable label="Search notes" value={query} onValueChange={setQuery} />
<GlassComposer label="New note" sendLabel="Add note" onSend={addNote} />
{deleted && (
  <GlassNotice action={{ label: "Undo", onClick: undo }} onDismiss={dismiss}>
    Note deleted
  </GlassNotice>
)}
```

Both fields support `defaultValue` for uncontrolled use and forward their ref to the input.
Escape clears search. Enter or the send button submits trimmed, nonempty text and clears
the composer. The parent controls when the notice disappears.

With `expandable`, the field reserves its full layout width while the glass expands from
the magnifier. This keeps the canvas size fixed. Escape clears a query, then closes the field.

A focused search field shows its caret and no ring, as on iOS. `<GlassSearchField focusRing />`
adds a blue ring with a softer outer edge.

### Entrance motion and portals

```tsx
<GlassSurface enter radius="capsule">
  Saved
</GlassSurface>
```

Set `enter` on `GlassSurface` to start a short entrance after the first glass frame or on CSS
fallback. Mount the surface when you want it to appear; a new React key replays the entrance, and
reduced motion skips it. Use individual surfaces for this effect, as grouped members share a canvas.
For a portal, set `captureRoot={document.body}` on its `GlassScene` to include the
page behind the overlay. Mount that scene only while the overlay is present.
A scene inside the content it refracts can name it with `captureClosest=".scroller"`
instead: the scene captures its closest ancestor matching the selector.

## Corners

Glass draws every corner as a continuous corner, not a circular arc: a squircle that keeps a
circular arc around its middle and eases into each edge, reaching about 1.8 r along it.
`smoothing` on a surface (or on a `Shape`) goes from 0 (circular arcs) to 1 (continuous, the
default). A side too short for its full curve gives up smoothing on that side only, so a
capsule's ends stay half circles while its long sides still ease in.

Shapes nested in glass are concentric with it, the same curve moved inward:

- `GlassHighlight`: each corner of the pill near a corner of its surface takes the surface's
  radius less the pill's distance from that corner; elsewhere it keeps `radius` (by default the
  target's own `border-radius`). The first row of a menu follows the menu's corners, the rows
  between keep their own, and the pill rounds into a corner as it slides there.
- `GlassSegmented`: the pill is the bar's radius less its inset (`segmentRadius` overrides it).
- `concentricRadii(inner, containerSize, containerRadii, own)` gives the same corners for your
  own shapes.

The library leaves your CSS alone. Elements drawn by CSS keep circular `border-radius`
corners, and so do their copies under the glass. Where both are small radii the two curves differ
by under half a pixel. Where you need an exact match, draw the element as glass (a
`GlassHighlight` instead of a CSS hover background). CSS `corner-shape: squircle` would do it in
Chrome and Safari, but Firefox doesn't ship it yet.

## Materials

- **Regular** bends the backdrop at its rim, lays a soft veil over it and lifts (light) or holds
  down (dark) its tone. Small controls stay sharp under the veil. Past 64 px on the short side the
  bent image frosts too, and by 160 px a panel casts a deeper shadow and picks up nearby color.
- **Clear** bends the backdrop more and lifts it slightly, with bright top and bottom edges and no
  veil. Clear panels that float (menus, popovers) frost lightly, since they carry text.

The numbers are measured from Apple's own glass on macOS 27.3.
The light comes from straight above and below and does not move.

The optional `specular` setting moves the directional highlights with the pointer or device
tilt where available. Apple's glass doesn't do that on the Mac, so it is off by default. Nearby color responds to the scene on large glass either way.

### Clear or tinted regular glass (`tintAmount`)

The scene's `tintAmount` follows the system's clear-to-tinted slider. Toward "clear" more of what
is behind shows through; toward "tinted" the veil covers more and the face gets flatter. Clear
glass only gets hazier with it.

```tsx
<GlassScene tintAmount="clear">…</GlassScene>; // or "default" (0.5), "tinted", 0..1
createGlassScene({ tintAmount: 0.25 }); // scene.configure({ tintAmount }) changes it live
```

## Readability: glass adapts to what is behind it

The worker measures what is behind every surface it draws (mean luma, contrast, the bright
share and fine detail, on the GPU) and the page adapts the glass:

- **Small regular glass can change tone.** With the default `toneFlips="auto"`,
  fine pointers keep the system or explicitly selected appearance. This follows the
  Mac glass and toolbar captures. Coarse pointers retain the existing unverified
  thresholds. Set `toneFlips={true}` for the previous behavior on every input or
  `toneFlips={false}` to keep appearance stable without disabling shadows or dimming.
  When enabled, controls, toolbars and tab bars (88 px or less on the shorter
  side, not floating, not tinted, no pinned `appearance`) turn into dark glass over dark content
  and light glass over light content, with hysteresis: in light mode dark below a
  mean luma of 0.34 and light again above 0.48, in dark mode light above 0.63 and dark again below
  0.46. After the first reading, changes must persist for 0.35 s and cross-fade over 0.5 s.
  Tab bars keep their floating shadow while adapting with nearby controls.
  Larger glass (panels, menus, sidebars) never flips, and
  glass inside glass follows the glass it sits on.
- **Regular glass softens busy backgrounds** by reducing contrast and saturation behind
  labels. Its shadow deepens over text (up to 2.5×) and lightens over flat light backgrounds.
- **Clear glass dims bright content.** A black layer under the glass at up to 35%, plus up to 25% more over busy content with bright strokes, and a σ 3 px
  frost over dense text. Over flat, light content it takes dark labels and no dimming.
- **Labels follow.** Each surface carries `data-lg-tone="light|dark"`: the tone its labels
  should take ("dark" glass wants light labels). By default the resolved
  appearance sets the surface text to `--lg-label-light` (default `#000`) or
  `--lg-label-dark` (default `#fff`); elements with a color of their own keep it. Read it in
  script with `surface.tone` / `surface.onTone(listener)`, or `useGlassTone()` in React.

Turn it off with `adaptive: false` on the scene or a surface (`<GlassScene adaptive={false}>`).

```tsx
function ToolbarIcon() {
  const tone = useGlassTone(); // the enclosing surface's tone, null outside one
  return <Icon color={tone === "light" ? "black" : "white"} />;
}
```

```css
/* Or in CSS: */
.toolbar[data-lg-tone="light"] .badge {
  background: rgb(0 0 0 / 0.08);
}
```

## What can be under glass

Glass refracts what the capture can redraw:

- Supported: background colors and gradients, borders, border radii, outer box shadows, text in
  any script (each line run is rasterised by the browser, so shaping, ligatures and emoji are the
  browser's own), images (same origin or CORS-enabled), inline SVG, `<input>` and `<textarea>`
  values, opacity, overflow clips, nested scrollers (scrolling needs no recapture), other glass
  surfaces and their content.
- Fed live: `<canvas>` and `<video>` elements, with `scene.addSource(element)` (or
  `useGlassScene()?.addSource(element)` in an effect). It returns a stop function.
- Cross-origin `<img>` loaded without `crossorigin` is fetched again with CORS for the glass, so
  it shows when its server allows CORS.
- Not supported: iframes and cross-origin images whose server refuses CORS (a neutral
  placeholder under glass); CSS filters, blend modes, masks, inset shadows and
  `backdrop-filter` on content (the content is drawn without the effect); 3D perspective.

Changes under glass are picked up by MutationObserver, ResizeObserver, font and image loads.
Script-driven changes the scene can't see (a canvas you draw into without `addSource`) need
`scene.invalidate(element)`.

## Layout notes

- A surface gets `isolation: isolate`, and `position: relative` if it was static.
- Its canvas is normally its first child. A surface that clips or scrolls its content (`overflow`
  other than `visible`: a menu with a scrolling list) gets its canvas as the previous sibling
  instead, so shadows aren't clipped and the canvas doesn't scroll or add to the scroll range.
  Its transform and opacity are copied to the canvas each frame.
- Canvases never widen the page: near the right edge their overhang is trimmed.
- Canvases are `aria-hidden`, `pointer-events: none` and carry `data-lg-canvas`; selectors like
  `:first-child` inside a surface see them.
- A surface gets `data-lg-entered` once its first glass frame is on screen. Keep a CSS look on it
  until then: on a cold GPU cache the renderer can take seconds to compile its shaders (they compile
  off the page's compositor, so the page itself keeps running).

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

## Browser support

Chrome and Edge 111+, Safari 17+ (macOS, iOS, iPadOS), Firefox 117+, and Electron with a
Chromium of the same age. It needs WebGL2 in workers, `OffscreenCanvas` and
`transferControlToOffscreen()`. Where those are missing, or the GPU context fails, surfaces fall
back to a translucent CSS background (`data-lg-fallback`) and `scene.error` says why.

### High refresh rates on iOS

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

On the demo site, tap **FPS** beside Copy or append `?fps=1` to a component URL. The table
samples the first 300 ms of a press or panel transition. Open the popover with **Replace
trigger** off, turn it on, dismiss the popover and reopen it. The table keeps both openings.
**Page/s** counts animation frame callbacks and **Glass/s** counts worker redraws of the
selected surface, scaled to one second. A brief animation may finish before the sample ends.
On the tab bar demo, **Minimize**, **Expand** and **Tab input** all measure the bar itself.
**First** measures the time from the start of sampling to the first glass redraw.
**Max gap** measures the longest interval between subsequent redraws.
**WAAPI** beside the action means the browser animates a layer. The glass may redraw once
or even zero times while that layer moves. Neither counter measures displayed frames.

In your own app, `scene.telemetry.subscribeFrames((at, redrawn) => { … })` returns an
unsubscribe function. `at` is the worker completion timestamp on the page's
`performance.now()` clock. Check `redrawn.includes(surface.id)` to exclude cached surfaces
and unrelated motion. The worker collects IDs only while a subscriber is listening.

Electron: use it like Chrome. For a window with a transparent background, pass `backdrop` (the
color the glass should assume where the page is transparent).

## Reduced motion

With `prefers-reduced-motion: reduce`, presses, lenses and thumbs move without springs and
stretch.

### Measuring the pond

Open the koi pond with `?fps=1` and tap the readout to reset it before each interaction.
It reports page callbacks per second, glass worker completions per second, the longest
page gap, and the share of gaps over 20 ms, matching the 60 Hz lag script. Check the
worker is active before recording. These counters do not measure display scanout.
Returning from a hidden tab starts a fresh sample.

### Resizable sheets

Inside a GlassScene, import these components from `mizu-glass/react`.

```tsx
<GlassSheet>
  <GlassSheetTrigger>Details</GlassSheetTrigger>
  <GlassSheetPopup detents={[0.5, 1]}>
    <GlassSheetTitle>Details</GlassSheetTitle>
    <GlassSheetClose>Done</GlassSheetClose>
  </GlassSheetPopup>
</GlassSheet>
```

Drag the handle or use Up, Down, Home and End. The body scrolls independently.
Stops are fractions of available height. Pass `detent` and `onDetentChange` to control the stop,
or `defaultDetent` for the initial stop. Pass `resizeLabel` to localize the handle.
The defaults follow Apple's [medium and large detents](https://developer.apple.com/documentation/uikit/uisheetpresentationcontroller/detent).
The spring, nearest-stop release and fade to an opaque full sheet are web choices.
Their timing and appearance are unverified on iPhone.

### Sidebar and stepper

`GlassSidebar` renders a navigation landmark. Each item takes a unique `value`, a `label`,
and optionally an `icon`, `href` or `disabled`. Up, Down, Home and End move focus.
Use `value` with `onValueChange` to sync the current page with a router.
Pass `header` and `footer` to place content outside the scrollable list.

```tsx
<GlassSidebar aria-label="Library" defaultValue="all" items={[
  { value: "all", label: "All photos", href: "#all" },
  { value: "saved", label: "Favorites", href: "#saved" },
]} />
<output>{copies} copies</output>
<GlassStepper aria-label="Copies" min={1} max={50} step={1}
  value={copies} onValueChange={setCopies} />
```

As in Apple's [stepper guidance](https://developer.apple.com/design/human-interface-guidelines/steppers),
show the value beside the buttons. Shift-click changes ten steps. Up and Down change one.
Use `incrementLabel` and `decrementLabel` for translations. The default range is 0–100.

### Motion lab

Run `node_modules/.bin/vite examples/controls --config vite.example.config.ts --port 5190`.
Use the sidebar to change the backdrop and the stepper to vary its layers.
Open Appearance to try the sheet and switch between system, light and dark.
For a screenshot of local browser frame intervals, run the six-second check while
dragging and tapping. It counts animation callbacks, not GPU presentation or touch latency.

### Navigation bar

Place `<GlassNavigationBar title="Library" trailing={<GlassButton>Add</GlassButton>} />`
first inside the scrolling element. Set `largeTitle={false}` for a single compact heading.
The leading and trailing slots accept buttons or toolbars. The nearest vertical scroller
drives collapse directly. Pass `scrollTarget` to select it explicitly.
Following Apple's [scroll view guidance](https://developer.apple.com/design/human-interface-guidelines/scroll-views),
`scrollEdge` accepts `"soft"` (default fade), `"hard"` (tinted divider), or `"none"`.
Set `--lg-nav-background` and `--lg-nav-color` for custom page colors.
The fade approximates occlusion. It does not reproduce AppKit's spatial blur.

### Search in the tab bar

```tsx
<GlassTabBar defaultValue="library" search={{ value: query, onValueChange: setQuery }}>
  <GlassTab value="library" label="Library" icon={books} />
  <GlassTab value="recent" label="Recent" icon={clock} />
</GlassTabBar>
```

The optional `search` prop follows Apple's [search tab pattern](https://developer.apple.com/videos/play/meet-with-apple/201/).
The selected tab stays available as search expands from the trailing side.
Use `expanded` and `onExpandedChange` to coordinate results with the field.
Escape clears a query first, then closes the field. Closing clears the query.
Set `label`, `placeholder`, `clearLabel` and `closeLabel` for localization.
The field and tab fold retain their existing springs, unverified on iPhone.
Run `node_modules/.bin/vite examples/navigation --config vite.example.config.ts --port 5191`
to try both navigation components.

### Optional haptics

`<GlassScene onHaptic={handleFeedback}>` accepts a native bridge or a web handler.
The hook `useGlassHaptic()` exposes it to custom controls. Events are value changes
requested by the user, including keyboard changes. A controlled parent can decline them.

- `selection` for tabs, segments and page changes
- `toggle` for a switch
- `detent` for steps and sheet stops, or `boundary` for a slider endpoint
- `longPress` for a touch context menu that reaches its hold timer

Nothing vibrates by default. Pass `vibrationFeedback(durations)` for a partial map of event
names to milliseconds on supporting browsers. Unmapped and unsupported events are silent.
An exposed API does not guarantee a physical pulse. Native apps can route selection changes
to [UISelectionFeedbackGenerator](https://developer.apple.com/documentation/uikit/uiselectionfeedbackgenerator/selectionchanged%28%29).
The event mapping is a web convention. Exact hardware feedback is unverified.

On a mouse or trackpad, the lifted switch stays at a stop until the pointer crosses
the midpoint from the thumb side. The two travel curves were fitted separately to
AppKit NSSwitch on macOS 27.3. Reversing preserves velocity. Touch retains continuous
travel and the provisional midpoint choice. iPhone motion remains unverified.

### Compact dates and in-app notifications

Use `<GlassDatePicker aria-label="Day" type="date" min="2024-01-01" />` inside a panel.
It is a native browser input styled for glass. It supports `date`, `time`, and `datetime-local`,
form validation, locale-aware display, native `onChange` and string `onValueChange`.
The browser supplies the calendar and wheel where available. See Apple's [picker guidance](https://developer.apple.com/design/human-interface-guidelines/pickers).

```tsx
<GlassNotificationStack items={[
  { id: "saved", title: "Changes saved", action: { label: "Undo", onClick: undo } },
  { id: "draft", title: "Draft", children: fileName, onDismiss: dismissDraft },
]} />
```

Pass items newest first. The first is visible until the reader expands the list.
The parent owns dismissal and timing. Use `expanded` and `onExpandedChange` to control it,
or render one `GlassNotification` directly. Only the message is a live status.
These are in-app messages and never request operating system notification access.

Tab and segmented control drags commit the visible column under the release point immediately. Overshooting
the ends lands on the outer tab. A diagonal drag that starts on the tab bar stays with
the bar. A tap can drift slightly without interrupting the traveling lens. Drag release
lowers the lens immediately, while taps keep their lift animation. These are web gesture
rules. The Mac segmented control has no equivalent lifted tab lens.

### Tab accessory

Pass `accessory={inline => <Player compact={inline} />}` to GlassTabBar, with or without
search. The accessory sits above the bar and moves beside the selected tab when minimized,
following Apple's [tab bar guidance](https://developer.apple.com/design/human-interface-guidelines/tab-bars).
Search temporarily unmounts the accessory. Keep playback and other persistent state in the
parent. Allow extra scroll padding at the bottom for the accessory and keep its inline view short.

### Forms and status on glass

Place native controls inside a panel or sheet. Each forwards its input ref and native props.
Label text fields, progress indicators and gauges with a label or aria-label.

- `GlassTextField` accepts text, email, password, URL, tel and number types.
  `GlassComboBox options={names}` pairs an editable field with a native datalist.
  Both support `onValueChange`. Browser suggestion menus vary by platform.
- `GlassCheckbox` and `GlassRadio` wrap the input and label together. Use a shared
  `name` for a radio group. Both support `onCheckedChange`.
- `GlassToggleButton` is a glass action with `pressed`, `defaultPressed` and
  `onPressedChange`. Keep the label stable as the state changes.
- `GlassProgress` uses progress, and `GlassGauge` uses meter. Use
  `GlassActivityIndicator` for unknown durations. Its eight spokes follow the
  800 ms cycle recorded from AppKit. Reduced motion leaves the indicator still.

See the Controls sheet in the Motion Lab.

### Inspectors, split actions and level sliders

The [controls example](examples/controls/main.tsx) uses a nonmodal `GlassInspector` as a detail pane.
Give it a `title`, optional `footer` and an `onClose` callback for a dismiss button. The parent
owns visibility and restores focus. Place the inspector at the trailing edge using logical layout.
Short sidebars support dragging directly between button rows. Overflowing lists preserve touch scrolling.

Use `GlassSplitButton` for one default action and a menu of alternatives. The primary
button runs `onAction`. The adjacent button opens the menu with a click or Down Arrow.
Use `GlassLevelSlider` for a thick continuous fill, optionally with a decorative icon.
It uses a native range input, increases upward in vertical mode and follows text direction
horizontally. Use `--lg-level-color` and `--lg-level-height` to customize it.

```tsx
<GlassInspector title="Playback">
  <GlassLevelSlider aria-label="Volume" orientation="vertical" defaultValue={60} icon="♪" />
  <GlassSplitButton label="Play" menuLabel="Playback options" onAction={play}>
    <GlassMenuItem onSelect={shuffle}>Shuffle</GlassMenuItem>
  </GlassSplitButton>
</GlassInspector>
```

`GlassWheelPicker` is a single-column listbox for short choices. Pass `options` as unique
`{ value, label }` strings, an accessible name, a `value` or `defaultValue`, and `onValueChange`.
Use `name` for form submission. Scroll or drag to select, or use arrows, Page Up, Page Down,
Home and End. Native scrolling supplies touch momentum. Use separate labelled columns for
independent values. The control sits on a surface and does not add another glass layer.

Use `<GlassButton variant="prominent">` for the primary action, or `variant="plain"`
for standard glass. A custom `tint` overrides the prominent blue. Check label contrast
against your content. `GlassTooltip` takes one control that forwards `aria-describedby`
and a short `text` description. It shows on keyboard focus or mouse hover and closes
with Escape. Keep the control's own accessible label and any essential instructions
visible without hover. The default `delay` is 500 ms, a web default.
