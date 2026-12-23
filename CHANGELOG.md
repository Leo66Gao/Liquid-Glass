# Changelog

## Unreleased

- An iPhone version of the glass, measured on iOS 27.3, for touch screens: colors of tinted glass,
  edge light, the light around a finger, the segmented control, menus, popovers with their tip,
  alerts, sheets, search fields and notifications. `platform` on the scene picks `"mac"` or `"ios"`.
- Glass no longer turns light or dark, or dims, by itself on touch screens. `toneFlips={true}` brings
  that back.
- On an iPhone, popovers, sheets, alert buttons, the slider's knob and the selected tab have Apple's exact
  corners, and notifications are as see-through as Apple's. Sheets and dialogs take a `lowerRadius`.
- Notifications can show a `time`.
- New: `GlassDatePicker` (calendar, time and month wheels) and `GlassEditMenu` (Cut, Copy, Paste over a
  selection), both measured on iOS 27.3.
- On an iPhone, action sheets open from their button, a held context menu lifts what it belongs to
  off the darkened page, toolbars have Apple's touch size, a clear main button stays clear, and
  steppers and page dots are plain unless given a `material` or `tint`, as Apple's are.
- iPhone shadows, menu blur in the dark and the light on clear glass match Apple's more closely.
- Faster on iPhones: shaders are ready sooner, nothing eases needlessly at the start, and dragging a
  control no longer redraws glass that doesn't show it. Pages scrolling under frosted glass no longer
  refresh in steps.
- Changing `platform` on a scene that is already up changes every component in it.
- Pop-ups show the switches, sliders and segments beneath them.
- Holding a control on an iPhone no longer brings up the text magnifier, and one-frame flashes of
  another control's glass are gone.

- A mouse press looks the same on every glass button, as filmed on macOS: 3 px of growth and light
  around the pointer on regular, clear, prominent and toggled glass. Toolbar pieces and clickable
  panels light up too.
- Glass blends colors in Display P3 with a wider haze, matching macOS along the whole
  clear-to-tinted slider. Clear glass now turns hazy toward "tinted".
- `--lg-accent` sets one theme color for every control that macOS colors.
- Smoother first use: shaders are smaller, start linking sooner and are only finished while nothing
  moves. Large same-origin photos are decoded off the page's thread.
- When a notification goes, the ones below it and the button under the stack glide up.
- Alerts under a mouse open and close as a Mac's do, filmed on macOS 27.3, and context menus fade at
  its pace. Touch keeps the iPhone's motion.
- With a mouse, pop-ups open where macOS 27.3 puts them: menus below their button, submenus beside
  their row, a select's chosen row on its button, and all of them at the window's edges. Touch keeps
  the iPhone's way of growing over the button.
- Scrolling redraws only the glass that shows what moved, so long panels scroll smoother in Safari.
- Glass that scrolls together with everything it shows, like cards on a scrolling page, keeps its
  picture instead of being redrawn on every frame.
- Dragging a slider no longer works out the stacking order of all glass on every frame.
- `AGENTS.md`, a guide for coding agents with a tested example of every component. The long README
  is now a short one and three guides in `docs`.
- The React entry is marked `"use client"`, so it works in Next.js.

## 0.1.0

The first version of mizu-glass, forked from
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
