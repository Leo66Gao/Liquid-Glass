# How the glass behaves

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
