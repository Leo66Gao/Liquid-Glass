# LiquidUI

![The showcase: glass controls and two clear drops over a photo of a pier at sunset](showcase/preview.jpg)

Liquid Glass for the web, matched to macOS and iOS: it bends and frosts what is really behind it,
with Apple's edge light and springs. As React components, or plain JavaScript.

**[Try every component at liquidui.pages.dev](https://liquidui.pages.dev)**

## What's in it

- **Controls:** buttons, toggles, switches, sliders, steppers, segments, selects, search fields, color
  and date pickers
- **Bars:** tab bars, toolbars, navigation bars, sidebars, page dots
- **Pop-ups:** menus, context menus, popovers, alerts, action sheets, sheets, edit menus, notifications
- **Glass itself:** any panel or shape, and pieces that melt together

The Mac's look under a mouse and the iPhone's on touch screens, light and dark, with keyboard and
screen reader support.

## Install

```sh
npm install github:Leo66Gao/Liquid-Glass
```

This installs it as `liquidui`. It isn't on the npm registry. The built files are in the repository, so nothing is compiled on
install, and no bundler setup is needed. The React components need React 19.

## Use it

```tsx
import { GlassButton, GlassScene, GlassSurface } from "liquidui/react";

export function App() {
  return (
    <GlassScene>
      <main>Your page, background included</main>
      <GlassSurface radius="capsule" floating style={{ position: "fixed", bottom: 24, left: 24, padding: 6 }}>
        <GlassButton onClick={() => console.log("saved")}>Save</GlassButton>
      </GlassSurface>
    </GlassScene>
  );
}
```

One rule matters most: glass can only show what is **inside** its `GlassScene`. Put the scene around
the whole app, background included.

## Using a coding agent?

Paste this to it:

> Install `github:Leo66Gao/Liquid-Glass`, read `node_modules/liquidui/AGENTS.md`, and use its
> components for the interface.

[AGENTS.md](AGENTS.md) has the rules, a working example of every component and the usual mistakes.

## Android

[android](android) has the same components for Jetpack Compose, written in Kotlin: real refraction on
Android 13 and later, blurred panels on 12, plain ones before that. Copy its `glass` module into your
project and read [android/AGENTS.md](android/AGENTS.md).

## Guides

- [Components](docs/components.md): every component, sizes and colors, text and icons
- [How the glass behaves](docs/glass.md): materials, readability, corners, what can be under glass
- [Advanced](docs/advanced.md): plain JavaScript, preloading, telemetry, 120 Hz on iOS

## Browsers

Chrome and Edge 111+, Safari 17+ (macOS, iOS, iPadOS), Firefox 117+, and Electron. Where WebGL2 isn't
available the same components show a translucent CSS background.

## How close to Apple's

There are two versions, as Apple has: the Mac's under a mouse and the iPhone's on touch screens. Both
are measured from Apple's own controls, on macOS 27.3 and on iOS 27.3 in the simulator. Set
`platform` on the scene to pick one yourself.

## Change the glass

```sh
git clone https://github.com/Leo66Gao/Liquid-Glass.git
cd Liquid-Glass
npm install
npm run dev
```

`npm run dev` opens the showcase and `npm run docs` the docs, with a live demo of every component. Run
`npm test`, `npm run typecheck` and `npm run build` after changing `src`, and commit `dist` with it.

MIT licensed. A fork of [unzoid/liquid-glass](https://github.com/unzoid/liquid-glass), see
[CREDITS.md](CREDITS.md). Not made or endorsed by Apple.
