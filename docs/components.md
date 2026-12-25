# Components

Everything here comes from `liquidui/react` and goes inside a `<GlassScene>`. For a first use, start
with the [README](../README.md) or [AGENTS.md](../AGENTS.md), which has short examples.

## Overview

| Component | What it is |
| --- | --- |
| `GlassScene` | The root. Everything goes inside it |
| `GlassSurface` | Any panel, card or bar of glass |
| `GlassText` | Letters and numbers made of glass |
| `GlassGroup`, `GlassMorph` | Pieces of glass that melt together, or split apart |
| `GlassButton`, `GlassToggleButton`, `GlassSplitButton` | A button, one that stays on, one with a menu |
| `GlassSwitch`, `GlassSlider`, `GlassStepper` | On or off, a value on a line, plus and minus |
| `GlassSegmented`, `GlassSelect` | Pick one of a few, or of many |
| `GlassDatePicker`, `GlassColorPicker` | Pick a date, a time or a color |
| `GlassSearchField`, `GlassComposer` | A search field and a message box |
| `GlassTabBar`, `GlassToolbar`, `GlassNavigationBar` | The bars of an app |
| `GlassSidebar`, `GlassInspector`, `GlassPageControl` | Navigation, details, page dots |
| `GlassMenu`, `GlassContextMenu`, `GlassEditMenu` | Actions on a press, a right-click or selected text |
| `GlassPopover`, `GlassActionSheet`, `GlassDialog`, `GlassSheet` | A small panel, a few choices, a question, a large panel |
| `GlassNotificationStack`, `GlassNotification`, `GlassNotice` | Messages in the app |
| `GlassHighlight`, `GlassCallout` | Parts for building your own: a moving pill, a panel with a tip |

[The docs site](https://liquidui.pages.dev) shows them live, with their code and every prop. The
rest of this guide is what the props alone don't say.

## The scene, panels and text

**`GlassScene`**

The root. Props: `material` (`"regular"`, `"clear"`), `appearance` (`"light"`, `"dark"`, `"auto"`),
`tintAmount` (`"clear"`, `"default"`, `"tinted"` or 0..1, see [Materials](glass.md)), `backdrop` (CSS color shown
where the page is transparent), `platform` (`"auto"`, `"mac"` or `"ios"`: whose version of the glass, see
[glass.md](glass.md)), `adaptive` (default true, see [Readability](glass.md)), `specular` (default false),
`telemetry`.

**`GlassSurface`**

Glass behind its children. `as` or `render` makes any element glass. Props: `material`, `appearance`,
`tint`, `radius` (`"capsule"`, a number or four), `smoothing` (see [Corners](glass.md#corners)), `floating` (menus, popovers,
dialogs: panel look, deeper shadow), `labelsInGlass`, `bleed`, `adaptive`, `specular`.

**`GlassText`**

Text made of glass, in the element's own font, like the clock on a Lock Screen. Takes one string. `as`
picks the element. Props: `material` (`"clear"` by default), `tint`, `appearance`, `adaptive`. Best large
and heavy.

## Buttons, switches and sliders

**`GlassButton`**

A real `<button>` that is glass: a mouse press grows it 3 px and lights it around the pointer, whatever
its material or tint, as on macOS. Touch presses stretch and rebound. Set `pressScale` for custom growth.

**`GlassSwitch`**

A switch whose thumb lifts into a lens while held. `tint` colors the track while on.

**`GlassSlider`**

A slider whose thumb lifts into a lens while dragged, continuous or in `step`s with `ticks`. It glides
between fine steps while only the value is rounded, and snaps to coarse steps and ticks. `tint` colors the
fill. `weight` sets drag feel from 0 (direct) to 2 (heaviest). The default is 0 for direct touch and
pointer tracking.

**`GlassColorPicker`**

A hue and saturation wheel whose knob lifts into a clear lens while dragged.

**`GlassDatePicker`**

A date, a time or both (`mode`: `"date"`, `"time"`, `"date-time"`): a field for each opens a calendar,
with month and year wheels behind its title, or a time wheel. `value` or `defaultValue` is a `Date`;
`min`, `max`, `locale` (names, order, first weekday, 12 or 24 hours), `disabled`, `name` for forms. Arrow
keys move between days and turn the wheels. It has the iPhone's look on a Mac too.

## Segments, tabs, tools and page dots

**`GlassSegmented`, `GlassSegmentedItem`**

Tabs or a choice: the selected segment sits on a pill concentric with the bar; pressing lifts a lens a
third of its height past each end, which follows the pointer and glides to a tapped segment; a hovering
mouse shows a faint pill. Keyboard: arrows, Home, End.

**`GlassTabBar`, `GlassTab`**

A floating tab bar of tabs (`icon` over `label`), whose selection lifts into a lens that follows a drag
and stretches the bar at its ends.

**`GlassToolbar`, `GlassToolbarButton`, `GlassToolbarSeparator`, `GlassToolbarSpacer`**

A row of tools on one piece of glass, with a pill under the tool being pointed at. A spacer
(`sizing="fixed"` or `"flexible"`) splits the bar into separate pieces of glass. Arrow keys, Home and End
move between tools.

**`GlassPageControl`**

Pass `count` and a zero-based `value` or `defaultValue`. `onValueChange` follows taps, dragging and
keyboard navigation. `maxVisible` defaults to ten dots. Scrubbing starts immediately and samples the
release point. On an iPhone it is plain, as Apple's, unless given a `material` or `tint`.

Pass `minimizeOnScroll` to `GlassTabBar` to minimize on downward scroll and expand on upward scroll.
By default it watches the window. Set `scrollTarget` to a scrollable element to watch it instead.
Use `defaultMinimized` for the initial state or `minimized` and `onMinimizedChange` to control it.
Activating the compact bar requests expansion and preserves the selected tab.

## Menus and selects

**`GlassMenu`, `GlassMenuTrigger`, `GlassMenuPopup`, `GlassMenuItem`, `GlassMenuSeparator`, `GlassMenuHeading`, `GlassMenuSubmenu`, `GlassMenuSubmenuTrigger`, `GlassMenuSubmenuPopup`**

With a mouse, the menu drops below its button at once and fades away, placed as on a Mac. On touch the
trigger morphs into it, centred on a button in the middle of the screen, else lined up with the button's
outer edge, 27 px from the sides. Opening upwards there, the order turns round as on an iPhone, so the
first item stays by the finger. Set `width`, `maxHeight`, `radius`, `material` and `tint` on
`GlassMenuPopup`. A submenu flies out beside its row with a mouse and expands over it on touch;
`presentation` (`"side"` or `"stack"`) picks one. Items support `subtitle`, `destructive`, `checked` with
`role="menuitemradio"` or `role="menuitemcheckbox"`, links via `render`, and `closeOnSelect={false}`. On
touch, press the button, slide to a row and let go to choose it. Navigate with arrows, Home, End or
typeahead. Escape closes one level.

**`GlassMenuActions`**

Groups related menu items into a row of icons and labels. Left and Right cycle through the actions.

**`GlassContextMenu`, `GlassContextMenuTrigger`**

The same menu for a region: right-clicking, long-pressing or the menu key opens it at the pointer, growing
out of that point (under a mouse it is there at once and fades away, as on a Mac). On an iPhone a copy of
the region lifts off the darkened page with the menu below it; live glass, canvases and video inside the
region are not drawn in that copy. `ignore` leaves matching descendants to handle right-clicks and long
presses.

**`GlassEditMenu`, `GlassEditMenuItem`**

An iPhone's bar of text actions. Controlled: pass `open`, `onOpenChange` and `at`, a point or a
selection's `getBoundingClientRect()`. It opens above, or below where there is no room. Items take
`onSelect` and close it.

**`GlassSelect`, `GlassSelectTrigger`, `GlassSelectPopup`, `GlassSelectOption`, `GlassSelectGroup`, `GlassSelectLabel`, `GlassSelectSeparator`**

A select on the menu's glass: the trigger shows the chosen option (with its `icon`, or `placeholder`) and
chevron, supports `size="sm"`, `invalid` (`aria-invalid`), `disabled`, `required` and `name` for forms.
`GlassSelectPopup` supports `alignItemWithTrigger` (default true; false opens beside the trigger),
scrollable long lists with edge cues, option `description`s, disabled options, groups, labels and
separators. Arrows, Home, End, typeahead, Enter or Space to choose, Escape or a click outside to close.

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

## Popovers, action sheets and dialogs

**`GlassPopover`, `GlassPopoverTrigger`, `GlassPopoverPopup`, `GlassPopoverTitle`, `GlassPopoverClose`**

A nonmodal panel for arbitrary controls. Set `side`, `align`, `offset` and `arrow` on the popup.
`replaceTrigger` grows over the button. Give the panel a title or an accessible label.

**`GlassActionSheet`, `GlassActionSheetTrigger`, `GlassActionSheetPopup`, `GlassActionSheetTitle`, `GlassActionSheetDescription`, `GlassActionSheetAction`**

Stacked actions. On an iPhone they open in a popover from the trigger, where `variant="cancel"` is left
out because a tap outside cancels; elsewhere, or without a trigger, in a modal along the bottom. Use
`variant="destructive"` for removal and put `variant="cancel"` last. Actions close the sheet unless
prevented.

**`GlassDialog`, `GlassDialogTrigger`, `GlassDialogPopup`, `GlassDialogTitle`, `GlassDialogDescription`, `GlassDialogActions`, `GlassDialogAction`, `GlassDialogClose`**

A floating Liquid Glass dialog/alert with continuous corners concentric with its bottom capsule action
buttons (`variant="secondary"`, `"primary"`, or `"destructive"`, in a row or stacked). Spring entrance and
exit locked to the WebGL scene clock, modal focus trap, automatic `aria-labelledby`/`aria-describedby`,
Escape and backdrop dismissal (`dismissible`).

## Groups and your own parts

**`GlassGroup`**

Draws the glass inside it as one piece, with container `spacing` (default 7.33 px). Round neighbours join
at about half that gap, as on macOS and iOS.

**`GlassMorph`**

Toggle `expanded` to spread glass children out or merge them into the first child. The expanded layout
stays reserved. Use `orientation="vertical"` for a column. Set `gap` above `spacing` to keep pieces
separate at rest.

**`GlassHighlight`**

Inside a surface: a pill that follows a target element (the hovered row), concentric with the surface's
corners near them.

**`GlassCallout`**

A floating panel of glass with a tip that points at `pointAt` (a popover's trigger), from whichever edge
faces it, kept clear of the corners. The tip is the same glass as the panel, so the rim runs on around it
and it follows the panel as it moves and scales in. Put a scroller inside it rather than scrolling the
callout itself. Props: `radius` (default 22), `material`, `appearance`.

## For every component

Glass components take `material`, `tint`, `appearance` and `specular`. A `tint` is any CSS color,
including `var(--accent)`: variables are resolved on the surface element every frame, so tints
follow theme changes.

Hooks: `useGlassScene`, `useGlassSurface` (make your own element glass), `useGlassSurfaceContext`,
`useGlassTone` (the resolved tone of the enclosing surface), `useGlassTelemetry`.

## Resizable sheets

Inside a GlassScene, import these components from `liquidui/react`.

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
The spring is fitted to a recording of UIKit on macOS. On touch its glass and
motion are compared with iOS 27.3.

## Sidebar and stepper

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

## Navigation bar

Place `<GlassNavigationBar title="Library" trailing={<GlassButton>Add</GlassButton>} />`
first inside the scrolling element. Set `largeTitle={false}` for a single compact heading.
The leading and trailing slots accept buttons or toolbars. The nearest vertical scroller
drives collapse directly. Pass `scrollTarget` to select it explicitly.
Following Apple's [scroll view guidance](https://developer.apple.com/design/human-interface-guidelines/scroll-views),
`scrollEdge` accepts `"soft"` (default fade), `"hard"` (tinted divider), or `"none"`.
Set `--lg-nav-background` and `--lg-nav-color` for custom page colors.
The fade approximates occlusion. It does not reproduce AppKit's spatial blur.

## Search in the tab bar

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
The field looks like the iPhone's on touch. The tab fold keeps its own spring.

## Dragging tabs and switches

Tab and segmented control drags commit the visible column under the release point immediately. Overshooting
the ends lands on the outer tab. A diagonal drag that starts on the tab bar stays with
the bar. A tap can drift slightly without interrupting the traveling lens. Drag release
lowers the lens immediately, while taps keep their lift animation. These are web gesture
rules. The Mac segmented control has no equivalent lifted tab lens.

On a mouse or trackpad, the lifted switch stays at a stop until the pointer crosses
the midpoint from the thumb side. The two travel curves were fitted separately to
AppKit NSSwitch on macOS 27.3. Reversing preserves velocity. Touch retains continuous
travel, compared with films of iOS 27.3.

## Optional haptics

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

## In-app notifications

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

Under a mouse it looks and moves like a macOS notification, filmed on 27.3: it slides in from
the right, fading and sharpening on one spring, and `onDismiss` is called once it has slid off
again. Place it in a `position: fixed` corner so the slide adds no scrolling. On touch
the first one is an iPhone's banner, filmed on iOS 27.3: it drops from above the screen, widening, and
leaves the same way. `time` puts a small time such as "now" at the end of the title's line.

## Tab accessory

Pass `accessory={inline => <Player compact={inline} />}` to GlassTabBar, with or without
search. The accessory sits above the bar and moves beside the selected tab when minimized,
following Apple's [tab bar guidance](https://developer.apple.com/design/human-interface-guidelines/tab-bars).
Search temporarily unmounts the accessory. Keep playback and other persistent state in the
parent. Allow extra scroll padding at the bottom for the accessory and keep its inline view short.

## Toggle buttons

`GlassToggleButton` is a glass action with `pressed`, `defaultPressed` and
`onPressedChange`. Keep the label stable as the state changes.

## Inspectors and split actions

`GlassInspector` is a nonmodal detail pane.
Give it a `title`, optional `footer` and an `onClose` callback for a dismiss button. The parent
owns visibility and restores focus. Place the inspector at the trailing edge using logical layout.
Short sidebars support dragging directly between button rows. Overflowing lists preserve touch scrolling.

Use `GlassSplitButton` for one default action and a menu of alternatives. The primary
button runs `onAction`. The adjacent button opens the menu with a click or Down Arrow.

```tsx
<GlassInspector title="Playback">
  <GlassSplitButton label="Play" menuLabel="Playback options" onAction={play}>
    <GlassMenuItem onSelect={shuffle}>Shuffle</GlassMenuItem>
  </GlassSplitButton>
</GlassInspector>
```

Use `<GlassButton variant="prominent">` for the primary action, or `variant="plain"`
for standard glass. A custom `tint` overrides the prominent blue. Check label contrast
against your content.

## Styling

The library injects one small stylesheet. Its component defaults live in
`@layer liquid-glass`, declared first, so any app style wins, layered or not. Sizes and colors
are custom properties:

| Property | Default |
| --- | --- |
| `--lg-button-height`, `--lg-button-padding`, `--lg-button-gap`, `--lg-button-radius` | 28px, 10px, 4px, 999px |
| `--lg-toolbar-padding`, `--lg-toolbar-gap`, `--lg-toolbar-item-size`, `--lg-toolbar-space` | 3px, 4px, 22px, 8px |
| `--lg-segmented-padding`, `--lg-segmented-radius` | 2px, 999px |
| `--lg-segment-height`, `--lg-segment-padding`, `--lg-segment-gap` | 28px, 9px, 6px |
| `--lg-accent` | one theme color for prominent and toggled buttons, selections, sliders and switches; plain glass ignores it, as on macOS |
| `--lg-segment-selected-color` | #0091ff |
| `--lg-tab-width`, `--lg-tab-icon-size`, `--lg-tab-selected-color` | 86px (78px from 4 tabs), 28px, #0091ff |
| `--lg-menu-width`, `--lg-menu-padding`, `--lg-menu-row`, `--lg-menu-row-radius` | 256px, 6px, 44px, 13px (Mac: 256px, 5px, 24px, 8px) |
| `--lg-select-width`, `--lg-select-height`, `--lg-select-height-sm`, `--lg-select-row` | 180px, 36px, 30px, 36px (Mac: rows 24px) |
| `--lg-dialog-width`, `--lg-dialog-padding`, `--lg-dialog-action-height` | 300px, 20px 14px 14px, 42px |
| `--lg-dialog-primary`, `--lg-dialog-destructive`, `--lg-dialog-backdrop` | #0088ff, #ff3b30/#ff453a, 20%/48% black |
| `--lg-switch-width`, `--lg-switch-height` | 63px, 28px |
| `--lg-switch-on`, `--lg-switch-off` | #34c759, 11% black (dark #30d158, 10% white) |
| `--lg-slider-height`, `--lg-slider-thumb-width`, `--lg-slider-thumb-height` | 44px, 37px, 24px |
| `--lg-slider-track-height`, `--lg-slider-thumb` | 6px, #fff |
| `--lg-slider-track` | 10% black (light), 10% white (dark) |
| `--lg-slider-fill` | #0088ff (light), #0091ff (dark) |
| `--lg-disabled-opacity`, `--lg-focus-ring` | .45 (.5 for sliders), 2px solid Highlight |
| `--lg-label-light`, `--lg-label-dark` | #000, #fff: text on glass whose tone flipped |

Give glass elements a transparent background: the glass is drawn behind the element's content,
above its own background.

## Text and icons

`GlassTabBar` and `GlassSegmented` draw their text and icons in the glass by default, so the
lifted lens magnifies them and splits their colors at its rim. Set `labelsInGlass={false}` to
keep them in the DOM, which keeps small labels sharpest at fractional zoom; the glass, pill and
lens still render on the canvas. `GlassGroup` leaves labels in the DOM unless its
`labelsInGlass` is set.

## Search, compose and show feedback

Import `GlassSearchField`, `GlassComposer` and `GlassNotice` from
`liquidui/react` and render them inside a `GlassScene`.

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

## Entrance motion and portals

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
