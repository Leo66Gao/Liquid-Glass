# LiquidUI for coding agents

Liquid Glass components for the web. Import from `liquidui/react` (React 19), or from `liquidui`
without React. TypeScript types are included: `dist/types/react/*.d.ts` lists every prop.

```sh
npm install github:Leo66Gao/Liquid-Glass
```

Building an Android app? Use the Kotlin version instead: [android/AGENTS.md](https://github.com/Leo66Gao/Liquid-Glass/blob/main/android/AGENTS.md).

## Rules

1. **Wrap the whole app in one `<GlassScene>`, background included.** Glass shows only what is inside
   its scene. A background on `body` or outside the scene isn't bent, only its flat color is used.
2. **Give the glass something to sit on.** It looks best over photos, color or content. On plain white
   it is nearly invisible, as Apple's is.
3. **Don't add your own `backdrop-filter`, `background`, `border` or `box-shadow`** to glass elements.
   The library draws the face, edge and shadow.
4. **Set a font.** Labels use the page's: `font-family: -apple-system, system-ui, sans-serif` looks most
   like Apple's. Without one the browser falls back to Times.
5. **Don't write your own press, hover or open animations.** They are built in and measured.
6. **Icon-only controls need an `aria-label`.** So do sliders, switches, segments and tab bars.
7. **Use glass for controls and floating panels**, not for the content itself.
8. No stylesheet to import, no provider besides the scene, no bundler setup. Next.js works: the React
   entry is marked `"use client"`.

## Start here

```tsx
import { useState } from "react";
import { GlassButton, GlassScene, GlassSegmented, GlassSegmentedItem, GlassSwitch } from "liquidui/react";

export function App() {
  const [view, setView] = useState("day");
  const [on, setOn] = useState(true);
  return (
    <GlassScene appearance="auto" style={{ minHeight: "100dvh", fontFamily: "-apple-system, system-ui, sans-serif" }}>
      {/* The background: a photo in an <img> works the same way. */}
      <div style={{ position: "fixed", inset: 0, background: "linear-gradient(120deg, #ff7ab8, #7a5cff, #20b8ff)" }} />
      <main style={{ position: "relative", display: "grid", gap: 16, justifyItems: "start", padding: 24 }}>
        <GlassSegmented kind="radio" aria-label="View" value={view} onValueChange={setView}>
          <GlassSegmentedItem value="day">Day</GlassSegmentedItem>
          <GlassSegmentedItem value="week">Week</GlassSegmentedItem>
        </GlassSegmented>
        <GlassSwitch aria-label="Reminders" checked={on} onCheckedChange={setOn} />
        <GlassButton variant="prominent" onClick={() => setView("day")}>Today</GlassButton>
      </main>
    </GlassScene>
  );
}
```

## Which component

| Need | Use |
| --- | --- |
| Any panel, card or bar of glass | `GlassSurface` with `radius` (a number or `"capsule"`), and `floating` for overlays |
| Button, main button, on/off button | `GlassButton`, `GlassButton variant="prominent"`, `GlassToggleButton` |
| Button with a menu of alternatives | `GlassSplitButton` |
| Switch, slider, plus and minus | `GlassSwitch`, `GlassSlider`, `GlassStepper` |
| Pick one of a few | `GlassSegmented` |
| Pick one of many | `GlassSelect` |
| Pick a date or a time | `GlassDatePicker` |
| Main navigation | `GlassTabBar` (phone), `GlassSidebar` (desktop), `GlassNavigationBar` (title) |
| Row of tools | `GlassToolbar` |
| Actions on click, or on right-click | `GlassMenu`, `GlassContextMenu` |
| Small panel by a button | `GlassPopover` |
| Cut, Copy, Paste over selected text | `GlassEditMenu` |
| Question or warning | `GlassDialog role="alertdialog"` |
| A few choices about one thing, on a phone | `GlassActionSheet` |
| Resizable panel from the bottom | `GlassSheet` |
| Message in a corner, short message with undo | `GlassNotificationStack`, `GlassNotice` |
| Search, message box | `GlassSearchField`, `GlassComposer` |
| Page dots, color wheel, details pane | `GlassPageControl`, `GlassColorPicker`, `GlassInspector` |
| Large glass text, such as a clock | `GlassText` |
| Pieces of glass that melt together | `GlassGroup`, `GlassMorph` |

Inputs work like React's own: pass `value` with `onValueChange` (or `checked` with `onCheckedChange`), or
`defaultValue` to let the component keep it. Menus, popovers, dialogs and sheets open from their
trigger, or take `open` and `onOpenChange`.

## Examples

Put these inside the scene.

```tsx
<GlassSurface radius={24} style={{ padding: 20 }}>A glass card</GlassSurface>
<GlassSlider aria-label="Volume" defaultValue={60} min={0} max={100} />
<GlassStepper aria-label="Copies" min={1} max={9} defaultValue={1} />
<GlassDatePicker aria-label="Reminder" mode="date-time" onValueChange={(date) => console.log(date)} />
<GlassToggleButton defaultPressed>Bold</GlassToggleButton>
<GlassSearchField label="Search" placeholder="Search" />
```

```tsx
<GlassTabBar aria-label="Main" defaultValue="home">
  <GlassTab value="home" label="Home" icon={<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 11 12 4l8 7v9H4z" /></svg>} />
  <GlassTab value="you" label="You" icon={<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>} />
</GlassTabBar>
```

```tsx
<GlassMenu>
  <GlassMenuTrigger>Options</GlassMenuTrigger>
  <GlassMenuPopup width={220}>
    <GlassMenuItem onSelect={() => console.log("rename")}>Rename</GlassMenuItem>
    <GlassMenuSeparator />
    <GlassMenuItem destructive>Delete</GlassMenuItem>
  </GlassMenuPopup>
</GlassMenu>
```

```tsx
<GlassContextMenu>
  <GlassContextMenuTrigger>Right-click here</GlassContextMenuTrigger>
  <GlassMenuPopup width={200}>
    <GlassMenuItem>Copy</GlassMenuItem>
  </GlassMenuPopup>
</GlassContextMenu>
```

```tsx
<GlassPopover>
  <GlassPopoverTrigger>Brightness</GlassPopoverTrigger>
  <GlassPopoverPopup width={260}>
    <GlassPopoverTitle>Brightness</GlassPopoverTitle>
    <GlassSlider aria-label="Brightness" defaultValue={70} />
  </GlassPopoverPopup>
</GlassPopover>
```

```tsx
<GlassDialog role="alertdialog">
  <GlassDialogTrigger>Delete…</GlassDialogTrigger>
  <GlassDialogPopup>
    <GlassDialogTitle>Delete this photo?</GlassDialogTitle>
    <GlassDialogDescription>You can't undo this.</GlassDialogDescription>
    <GlassDialogActions>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogAction variant="destructive" onClick={() => console.log("deleted")}>Delete</GlassDialogAction>
    </GlassDialogActions>
  </GlassDialogPopup>
</GlassDialog>
```

```tsx
<GlassSheet>
  <GlassSheetTrigger>Details</GlassSheetTrigger>
  <GlassSheetPopup detents={[0.5, 1]}>
    <GlassSheetTitle>Details</GlassSheetTitle>
    <GlassSheetClose>Done</GlassSheetClose>
  </GlassSheetPopup>
</GlassSheet>
```

```tsx
<GlassSelect defaultValue="apple">
  <GlassSelectTrigger aria-label="Fruit" />
  <GlassSelectPopup>
    <GlassSelectOption value="apple">Apple</GlassSelectOption>
    <GlassSelectOption value="pear">Pear</GlassSelectOption>
  </GlassSelectPopup>
</GlassSelect>
```

```tsx
<div style={{ position: "fixed", top: 16, right: 16, width: 344 }}>
  <GlassNotificationStack items={[{ id: "saved", title: "Changes saved", children: "Just now" }]} />
</div>
```

## Look

- **Material:** `material="regular"` (default, readable) or `"clear"` (for glass over photos and video).
  Set it on the scene or on one component.
- **Mac or iPhone:** touch screens get the iPhone's version by themselves. `platform="mac"` or `"ios"`
  on the scene picks one.
- **Light or dark:** `appearance="light"`, `"dark"` or `"auto"` on the scene.
- **How see-through:** `tintAmount` on the scene, `0` (clear) to `1` (tinted), Apple's own slider.
- **Theme color:** `<GlassScene style={{ "--lg-accent": "#ff5a36" } as React.CSSProperties}>`. It colors
  main buttons, selections, sliders and switches. `tint` colors one piece of glass.
- **Size:** defaults are Mac sizes. Sliders, search fields and selects take the width you give them. For
  touch, make buttons bigger with `--lg-button-height: 44px` and `--lg-button-padding: 18px`. All sizes: [docs/components.md](docs/components.md).

## Keep it fast

Glass at rest costs next to nothing: only what changed is drawn again. What costs is glass over
something that changes.

- One `GlassScene` for the app, not one per component.
- No glass on rows or cards that repeat. Use it for bars, buttons, menus and panels.
- No video or endless animation behind glass, and no glass on glass except menus and pop-ups.
- Call `preloadGlassEngine()` as the app starts, so the first glass appears sooner.
- Measure a production build on a real phone. Development builds and emulators are much slower.

## If something looks wrong

| What you see | Why |
| --- | --- |
| Flat, gray or see-through glass with nothing bent | The background is outside the scene, or it's an iframe or an image from a site that refuses CORS |
| A `<canvas>` or `<video>` stays still under glass | Register it: `useGlassScene()?.addSource(element)` in an effect, and call what it returns to stop |
| A plain CSS look for a moment at first load | The engine is loading. Call `preloadGlassEngine()` as the app starts |
| It stays plain CSS | No WebGL2: check `useGlassScene()?.error` |
| Labels are hard to read over a busy photo | Use `material="regular"`, or `toneFlips={true}` on the scene to let glass and labels turn light or dark |
| CSS filters, blend modes or masks missing under glass | Not supported there. See [docs/glass.md](docs/glass.md) |

## Working on this repository

- `src/react` components, `src/scene` page side, `src/render` the WebGL2 worker and its shaders,
  `src/capture` reads the page, `src/motion` springs, `site` the docs site, `examples` the demos,
  `android` the Kotlin version, `test` the tests. A new component gets a page in `site/pages.ts` and a demo in `site/demos`.
- Run `npm run typecheck`, `npm test` and `npm run build`. `dist` is committed because installs come
  straight from GitHub, so commit it with every change to `src`.
- Tests can't compile shaders. After a shader change run `npm run dev` and look at every kind of glass.
- Numbers come from captures of Apple's controls. Don't tune them by eye.
