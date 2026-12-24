# mizu-glass for Android

Apple's Liquid Glass for Jetpack Compose. Real glass that bends what is behind it, on Android 13 and
later. Android 12 gets blurred panels, and older phones (from Android 8) plain ones, in the same places.

`glass` is the library, `demo` an app that shows every component.

## Use it

Copy `glass` next to your app module, add `include(":glass")` to `settings.gradle.kts` and
`implementation(project(":glass"))` to your app.

```kotlin
setContent {
    GlassScene(
        background = { Image(painterResource(R.drawable.photo), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop) },
        bars = {
            var tab by remember { mutableIntStateOf(0) }
            GlassTabBar(
                listOf(GlassTab("Home", GlassIcon.Home), GlassTab("You", GlassIcon.Person)),
                tab, { tab = it }, Modifier.align(Alignment.BottomCenter).padding(21.dp),
            )
        },
    ) {
        GlassButton("Today", {}, Modifier.align(Alignment.Center), prominent = true)
    }
}
```

## Rules

1. One `GlassScene` for the whole screen. Glass shows only what is inside it.
2. `background` is what glass in `content` bends. `bars` floats above both, so its glass also shows the
   page scrolling by. Put tab bars, title bars and notifications there.
3. Glass in the same slot doesn't show through other glass in it, as on iPhone.
4. Use glass for controls and floating panels, not for rows and cards that repeat.
5. Icon-only controls take a `label`, which is read aloud.
6. Call `preloadGlass()` in `onCreate`, so the first glass and the first menu open without a pause.
7. Don't add your own press or open animations. They are built in.
8. Set `backgroundMoves = true` on the scene when the background is a video or an endless animation.

## Components

| Need | Use |
| --- | --- |
| Any panel | `GlassSurface(radius = 24.dp)`, or `Modifier.glass(24.dp)` |
| Buttons | `GlassButton` (`prominent`, `tint`), `GlassIconButton`, `GlassToggleButton`, `GlassSplitButton` |
| Values | `GlassSwitch`, `GlassSlider` (`steps`), `GlassStepper` |
| Pick one | `GlassSegmented`, `GlassSelect`, `GlassWheel` |
| Date, time, color | `GlassDatePicker`, `GlassTimePicker`, `GlassColorPicker` |
| Navigation | `GlassTabBar`, `GlassNavigationBar`, `GlassSidebar`, `GlassPageControl` |
| Tools | `GlassToolbar`, one per group of tools |
| Menus | `GlassMenuButton`, `GlassContextMenu` (hold), `GlassEditMenu` |
| Small panel by a button | `GlassPopover`, `GlassActionSheet` |
| Question, panel from below | `GlassAlert`, `GlassSheet` (`stops`) |
| Messages | `GlassNotifications`, `GlassNotice` |
| Text | `GlassSearchField`, `GlassComposer`, `GlassText` |
| Details pane | `GlassInspector` |
| Glass that melts together | `GlassGroup`, `GlassMorph` |

Pop-ups need to know what they grow out of:

```kotlin
val menu = rememberGlassPopup()
GlassButton("Options", { menu.show() }, Modifier.glassAnchor(menu))
GlassMenu(menu) {
    Item("Rename", { })
    Separator()
    Item("Delete", { }, GlassIcon.Trash, destructive = true)
}
```

## Look

- `material`: `GlassMaterial.Regular` (readable) or `Clear` (over photos), on the scene or one component.
- `dark`, `accent` and `tintAmount` (0 clear, 1 tinted) on the scene.
- `GlassSettings.simple = true` before the first glass uses the plain look, for very slow phones.
- Your own icons: `GlassIcon.Custom { tint, size -> Icon(...) }`.

## Keep it fast

Glass over something that stands still copies from a finished picture, which is nearly free. Glass over
something that changes is drawn in full, three to five times as much work.

- Keep the background still. Scrolling the page under glass bars is fine.
- Don't animate the page while a pop-up is open.
- Many phones run apps at 60 frames a second unless they ask for more: see `MainActivity.kt` in `demo`.
- The demo has a speed test on its Look page. Under 8.3 ms leaves room for 120 frames a second.

As on an iPhone, `GlassStepper`, `GlassSegmented`, `GlassPageControl` and the date and time buttons are flat
plates, not glass. What they open is glass.

## Work on it

`./gradlew :glass:testDebugUnitTest` tests the motion, `./gradlew :demo:assembleRelease` builds the demo.
Judge speed on a release build on a real phone. Numbers come from captures of Apple's controls: don't
tune them by eye. Look numbers are in `Material.kt`, shaders in `Shaders.kt`, springs in `motion/`.
