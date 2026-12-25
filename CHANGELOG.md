# Changelog

## Unreleased

- Pieces of a `GlassGroup` that overlap join in a straight line instead of bulging at the joints.
- A `GlassGroup`'s labels stay exactly on their glass while the pieces move: the page now shows the group's picture and moves its labels in the same step.
- Controls that draw their labels in the glass no longer vanish for a frame as they appear.
- Opening a menu on a phone draws about a quarter of the pixels: large frosted panels are drawn at 2x while they move, and a panel that has arrived is no longer drawn again.
- **Renamed from mizu-glass to LiquidUI.** Import from `liquidui/react` or `liquidui`. On Android the
  package is `liquidui.glass`. Component names are the same.
- The edge light fades around corners more gradually, fitted to a circle of Apple's glass on black.
- The bend of clear glass and the tone of dark glass use values measured at 12 sizes.
- A vertical swipe that starts on a tab bar, segmented control, switch, slider or page control scrolls the page and
  changes nothing. It did nothing, or moved the control. Slanted and held drags are still the control's, and bars
  fixed to the window keep every touch.
- A slider pulled past its end keeps its line almost as it was, as Apple's does: 5.6 px thick instead of 2.9. It also
  no longer jumps by whole pixels or breaks at the edge of the lens. On the web and Android.
- Fast scrolling through many images under glass: they are all decoded off the page's thread and further ahead, the
  faster it goes, and glass far off screen is no longer measured on every frame. A library of 240 photos with glass on
  each one went from 40 to 53 frames a second on a phone slowed four times.
- Glass that stays in place while the page scrolls fast under it no longer trails behind or moves in steps: the browser
  shows the page through it, lit as the glass has it, and the picture on top holds only the glass's tone, light, edges and labels.
  Once the page rests, the refraction fades back in.
- Glass far off screen no longer takes a layer of its own in the browser: 800 layers became 300 in a library with glass
  on every photo.
- Glass over photos shows the right ones in a fast scroll even where decoding is slow: a tiny version of every picture
  is made early and drawn until the whole one is ready, the nearest are decoded first, and those gone by are skipped.
- Glass that scrolls along with what is behind it is no longer drawn again in every frame on screens with a density like
  2.625, as many Android phones have: 7 drawings a frame instead of 25 in a library with glass on every photo.
- Glass that scrolls into view is made ready on the way, so its plain CSS look no longer flashes up.
- Changing the scene's `backdrop`, as between light and dark, keeps the images behind glass. In Safari glass over a photo
  went blank for two frames.
- Without a graphics chip (a virtual machine, or a browser with hardware acceleration off) components take their CSS
  look. Glass drawn by the processor made the docs scroll at 17 frames a second, now 60.
- A slider dragged with a mouse from beside its knob keeps up with the pointer. It trailed by about 0.1 s.
- On an iPhone, sliders and other dragged controls follow the touch itself where the browser doesn't scroll their pad.
- An iPhone popover or action sheet that opens upwards no longer shows a colored block across from its tip.
- A tab bar's bubble no longer flies out of the bar after a fast swipe. It went up to 39 px past the end, now about as
  far as in a held pull. On the web and Android.
- A menu's or select's glass turns into its button's as it closes into it. The button jumped from frosted to clear at the
  end, and on a Mac its label from thin to bold.
- New: `GlassText`, text made of glass, such as a Lock Screen clock. On the web.
- Menus and selects on a Mac are the size of macOS's own: 13 px text without tightened spacing, 24 px rows, 13 px corners
  and the check before the label. `--lg-menu-font`, `--lg-menu-row`, `--lg-select-row` and `radius` still change them.
- Deleting a notification closes the gap at once, and "Show less" moves with it. They waited until the card was gone.
  Folding a stack is animated too.
- An iPhone popover's tip and panel are one piece of glass: a faint diamond showed where they met.
- A tab bar's bubble dragged fast, far or on a phone that drops frames no longer turns long and flat. It stretches
  much the same at every frame rate, and less at most. On the web and Android.
- A sticky sidebar or header no longer makes all glass on the page redraw while it scrolls. On the docs' front page
  that is about 60% less work for the glass and the graphics process.
- The glass of a `GlassGroup` stays with its labels while they move apart. On a computer it trailed the last one by
  11 px on average and 16 at most; now by 3 and 6. The group's canvas no longer changes size on every frame.
- The docs show their page before any code has loaded, and each photo is about half the download. The code of the
  other pages loads once the first is there.

- Tab bars, segmented controls and, on Android, switches and sliders go back when the app doesn't take a change.
- Android fixes. A slider whose range has no length no longer breaks the page. Menus open at their button when the
  scene doesn't begin at the window's corner. A second tap on a closing menu or alert does nothing. Long alerts
  scroll and keep their buttons. A sheet that stops halfway scrolls to its last line. Notifications follow the
  finger exactly. Tab bars and segmented controls work right to left. A gathered `GlassGroup` keeps its size and
  only its first piece can be touched. The color picker keeps its color through black. Wheels follow the app's value.
  A stepper's last step reaches the end of its range.
- Android: a tab bar's bubble splits a blue icon into cyan and purple at its edge, as Apple's does, not dark green.
- Text behind a tab bar's selected tab is softly blurred, as Apple's is. It showed as a grainy smear.
- Sliders reach their end. On Android the color stopped under the middle of the knob, leaving a gap; it now
  hurries to the end as the knob nears it, as Apple's does. A maximum that isn't a whole number of steps away
  no longer stops the knob short of the edge, and a range of 0 to 1 is continuous unless it is given a `step`.
- The first glass appears sooner when a browser has never drawn it before: 406 ms instead of 528 (Chrome on
  an M5). Only the shaders the first frame needs are built first, and glass with nothing to draw needs none.
- Shaders ship without their comments and spacing: 5% less to download.
- iPhone glass, on the web and Android, measured part by part against iOS 27.3: clear glass has Apple's
  softness, tinted glass its colors over dark pages and its brighter edge light, and the outline of menus,
  sheets and alerts goes by the light that is really behind it.
- On Android the glass is compiled as the app is installed (a baseline profile), and menus have Apple's corners.
- Liquid Glass for Android: the same components in Kotlin for Jetpack Compose, in `android`.
- An iPhone's alert and sheet have Apple's exact brightness over any gray, and the alert's message its strength.
- Clear glass is as sharp as Apple's over fine lines, and its haze grows from the edge to the middle as Apple's does.
- Large light glass on a Mac keeps more of the color behind it.
- The sidebar's glass has Apple's colors over strong colors.
- Plain glass beside a tinted button keeps its own label color. It took the tinted button's, so a light page could show white labels on white.
- The docs site has a background picker under each demo: photos, a grid, stripes, white, black or your own picture.
- The docs site has Apple's clear-to-tinted slider under each demo.
- Shadows and edges measured again on macOS and iOS 27.3, over white, grays and black. Shadows keep their
  strength on light pages, regular glass has Apple's soft shade inside its edge, edge light is brightest on
  dark glass, and dark glass on a Mac has its full outline on bright pages.
- Mac corners turn along the same curve as an iPhone's, and the outline runs around them as Apple's does.
- A Mac popover has its thin dark and light rim all the way round. Mac menus cast a slightly lighter shadow.
- Color beside a large panel tints it as far as Apple's glass does, not farther.
- The plain CSS look before the engine loads no longer has a heavy gray shadow, square panels or
  gray main buttons.
- Scrolling a long page under glass costs the browser's graphics process about 46% less (a list of 60
  rows at 3x, Chrome on a Mac): text on several textures is drawn in one call instead of dozens, and
  margins that the next frame would throw away are no longer painted.
- On an Android phone whose GPU falls behind, glass that moves is drawn at 2x instead of 3x, less than
  half the pixels, and sharp again once it rests.
- Drags on tab bars, segmented controls and switches land where they were heading. A short or quick pull
  moves the selection instead of falling back, a drag past the end picks the last one, and one the system
  interrupts still counts. Apple's go by the exact point of release; this is easier on purpose.
- These controls can be grabbed 8 px above and below their edge, with a mouse too.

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
