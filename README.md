# LiquidUI

![A clock and controls made of glass, over a photo of a mountain at sunset](docs/preview.jpg)

Liquid Glass for the web and Android, matched to macOS and iOS. It bends and frosts what is really behind
it, with Apple's edge light and springs. Use it as React components, plain JavaScript or Jetpack Compose.

**[Try every component at liquidui.pages.dev](https://liquidui.pages.dev)**

## Install

```sh
npm install github:Leo66Gao/Liquid-Glass
```

It installs as `liquidui`, straight from GitHub: it isn't on the npm registry. It comes built, with
types, and needs React 19. There is no stylesheet to import and nothing to set up in your bundler.

## Use it

A whole app. Paste it and run it:

```tsx
import { GlassButton, GlassScene } from "liquidui/react";

export function App() {
  return (
    <GlassScene style={{ minHeight: "100dvh", fontFamily: "system-ui, sans-serif" }}>
      <main style={{ minHeight: "100dvh", padding: 40, background: "linear-gradient(120deg, #ff7ab8, #7a5cff, #20b8ff)" }}>
        <GlassButton onClick={() => alert("Hello!")}>Hello</GlassButton>
      </main>
    </GlassScene>
  );
}
```

Two things matter most:

1. **Put the whole app inside one `GlassScene`, background included.** Glass can only show what is in
   its scene.
2. **Give the glass something to sit on.** On plain white it nearly disappears, as Apple's does.

## What's in it

- **Controls:** buttons, switches, sliders, steppers, segments, selects, search and message fields,
  date and color pickers
- **Bars:** tab bars, toolbars, navigation bars, sidebars, inspectors, page dots
- **Pop-ups:** menus, context menus, popovers, alerts, action sheets, sheets, edit menus, notifications
- **Glass itself:** any panel or shape, text made of glass, and pieces that melt together

Touch screens get the iPhone's version and a mouse gets the Mac's, both in light and dark, with
keyboard and screen reader support. They are measured from Apple's own controls on macOS 27.3 and iOS 27.3.

## Guides

| | |
| --- | --- |
| [The docs site](https://liquidui.pages.dev) | Every component live, with its code and props |
| [Components](docs/components.md) | All components, sizes and colors |
| [How the glass behaves](docs/glass.md) | Materials, readability, corners, what can be under glass |
| [Advanced](docs/advanced.md) | Plain JavaScript, faster first load, 120 Hz on iOS |
| [Android](android/README.md) | The same components in Kotlin, for Jetpack Compose |
| [Changelog](CHANGELOG.md) | What changed in each version |

## Using a coding agent?

Paste this to it:

> Install `github:Leo66Gao/Liquid-Glass`, read `node_modules/liquidui/AGENTS.md`, and use its
> components for the interface.

[AGENTS.md](AGENTS.md) has the rules, an example of each kind of component and the usual mistakes.

## Browsers

Chrome and Edge 111+, Safari 17+ (macOS, iOS, iPadOS), Firefox 117+, and Electron. Without WebGL2 the
same components show a see-through CSS background.

## Work on it

```sh
git clone https://github.com/Leo66Gao/Liquid-Glass.git
cd Liquid-Glass
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Opens the docs site |
| `npm run showcase` | Opens the scene in the picture above |
| `npm run photos` | Opens the scrolling test: 240 photos under glass |
| `npm test`, `npm run typecheck` | Checks the code |
| `npm run build` | Builds `dist`. Commit it with every change to `src`: installs use it |
| `npm run site:build` | Builds the whole website into `site/dist` |

`src` is the library, `site` the docs site, `examples` the two demos and `android` the Kotlin version.

MIT licensed. A fork of [unzoid/liquid-glass](https://github.com/unzoid/liquid-glass), see
[CREDITS.md](CREDITS.md). Not made or endorsed by Apple.
