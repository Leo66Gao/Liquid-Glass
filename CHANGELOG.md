# Changelog

## Unreleased

- Browsers inside some apps take the graphics away again and again, and canvases go empty with them. Glass
  now starts over behind an image of itself, so nothing shows. It falls back to its plain look only if that
  takes over 2.5 seconds.
- Glass comes back after an app or phone kept its page in the background, after a browser refused graphics at
  the start, and where a browser never returns the graphics it took. Each of these turned it off for good.
- Labels in tab bars and segmented controls no longer vanish after scrolling far away and back.
- Scrolling a long page no longer stalls for a frame every 170 px or so. Each time more of the page came
  near, the labels of every glass bar were read again, though nothing in them had changed.

## 0.4.0

**Renamed from mizu-glass to LiquidUI.** Import from `liquidui/react` or `liquidui`. Component names are
the same.

### New

- **Liquid Glass for Android:** the same components in Kotlin for Jetpack Compose, in `android`.
- `GlassText`, text made of glass, such as a Lock Screen clock.
- The [docs site](https://liquidui.pages.dev) lists every component live, with a choice of backgrounds,
  Mac or iPhone, light or dark, and Apple's clear-to-tinted slider. Every prop is explained.

### Faster

- Scrolling a page full of photos and glass went from 19 to 55 frames a second on an Android phone, with a
  glass button on every photo. Glass no longer freezes for over 100 ms during a scroll.
- The first glass a browser ever draws appears after 406 ms instead of 528 (Chrome on an M5).
- Opening a menu on a phone draws about a quarter of the pixels. On a phone whose GPU falls behind, moving
  glass is drawn at 2x and is sharp again once it rests.
- A long list under glass costs the browser's graphics process about 46% less, and a sticky sidebar or
  header no longer makes all glass redraw.
- Without a graphics chip, components take their CSS look instead of slowing the page down.

### Closer to Apple's

- Shadows, edge light, corners, clear glass and dark glass measured again on macOS and iOS 27.3, over white,
  grays, black and strong colors.
- iPhone glass measured part by part: tinted glass, alerts, sheets, menu outlines and the text behind a
  tab bar's selected tab.
- Mac menus and selects have macOS's own size: 13 px text, 24 px rows and the check before the label.
- A slider reaches its end, and its line keeps its thickness when pulled past it.
- An iPhone popover's tip and panel are one piece of glass.
- Overlapping pieces of a `GlassGroup` join in a straight line, and their labels stay on them as they move.

### Easier to use

- Drags on tab bars, segmented controls and switches land where they were heading, even when short or
  quick. This is easier than Apple's on purpose.
- These controls can be grabbed 8 px above and below their edge.
- A vertical swipe that starts on a control scrolls the page and changes nothing.
- Deleting a notification closes the gap at once, and folding a stack is animated.

### Fixed

- Glass that changes size never shows an older picture squeezed into its new box, and `GlassMorph` in
  Safari no longer waits up to 41 frames.
- A tab bar's bubble no longer flies out of the bar or turns long and flat after a fast swipe.
- A menu's button no longer jumps from frosted to clear as the menu closes into it.
- Switching between light and dark keeps the photos behind glass in Safari.
- Tab bars and segmented controls go back when the app doesn't take a change.
- Plain glass beside a tinted button keeps its own label color.
- An iPhone popover or action sheet that opens upwards no longer shows a colored block across from its tip.
- A slider whose maximum isn't a whole number of steps away reaches it.

## 0.3.0

- Much less work for the GPU on Android phones: only what changed is redrawn, controls beside each other
  no longer count as stacked glass, and the drawing buffer shrinks at once. In Android Chrome on an
  emulator, dragging a tab bar went from 17 to 56 frames a second.
- A drag that starts a little up or down is no longer taken by the page's scrolling, which made
  switches and iPhone segments spring back. Small controls can be touched a little beside their edge.
- Android no longer flashes a blue box over a tapped stepper, date picker, sidebar row or field button.
- A pressed stepper shades its half, like Apple's, and colored iPhone buttons have Apple's edge line.
- On an iPhone, press a menu's button, slide to a row and let go to choose it. Selects, split buttons and
  held context menus do the same. Timed on iOS 27.3.
- iPhone menus: the row under the finger sits on a full capsule, submenus have Apple's height and place,
  and a pressed menu lines up with its swollen button.
- A docs site in `site`, with a live demo, its code and every prop of each component. Run `npm run docs`.
- On a Mac a slider's track no longer stretches and thins past its ends, as Apple's doesn't.
- A popover's tip stays on its trigger while it opens.
- An inspector no longer cuts off a slider's lens, and a glass stepper's signs are centered.
- A split button can be centered in a grid.
- The table of sizes and colors in `docs/components.md` is back.

## 0.2.0

### New

- **An iPhone version of the glass**, measured on iOS 27.3, for touch screens. `platform` on the scene
  picks `"mac"` or `"ios"`.
- `GlassDatePicker` (calendar, time and month wheels) and `GlassEditMenu` (Cut, Copy, Paste).
- `--lg-accent`, one theme color for every control macOS colors.
- `AGENTS.md`, a guide for coding agents with a tested example of every component.
- Works in Next.js: the React entry is marked `"use client"`.
- Notifications can show a `time`. Sheets and dialogs take a `lowerRadius`.

### Closer to Apple's

- On an iPhone: action sheets open from their button, a held context menu lifts what it belongs to off
  the page, toolbars have the touch size, steppers and page dots are plain unless given a `material`.
- With a mouse: presses, pop-up positions, alerts and context menus follow macOS 27.3.
- Glass blends in Display P3 with a wider haze, along the whole clear-to-tinted slider.
- Pieces of glass melt together on an iPhone as Apple's do.
- Glass no longer turns light or dark by itself on touch screens. `toneFlips={true}` brings that back.

### Smoother

- Dragged knobs and bubbles move on every frame, even when the mouse reports less often than the screen
  draws. A slider glides between fine steps, and only its value is rounded.
- Shaders are smaller and ready sooner, and large photos are decoded off the page's thread.
- Scrolling and dragging redraw only the glass that shows what moved.

### Fixed

- In Safari, the last piece of a split toolbar was cut off.
- Melted glass was cut off where it swelled past its pieces.
- A split button's menu covers the whole button on touch.
- Holding a control or a context menu on an iPhone no longer selects text.

## 0.1.0

The first version of LiquidUI, forked from
[unzoid/liquid-glass](https://github.com/unzoid/liquid-glass) (see [CREDITS.md](CREDITS.md)).

- Regular, clear and tinted glass match captures of Apple's on macOS 27.3: tone, blur, bending at
  the rim, edge light, outline and shadow.
- Sliders, switches, tab bars, segments, sheets, popovers, context menus and notifications follow
  recordings of Apple's own under a mouse.
- New components: sheets with detents, a sidebar, a navigation bar, a stepper, a wheel picker, an
  inspector, a split button, toggle buttons and notifications.
- A tab bar can hold search and an accessory, and drags land where the pointer lets go.
- One renderer program draws the first frame, and one frost serves every regular surface, so glass
  appears sooner and costs less.
