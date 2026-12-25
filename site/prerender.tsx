import { renderToString } from "react-dom/server";
import { PHOTOS } from "../examples/shared/photos";
import { injectStyles } from "../src/scene/styles";
import { App } from "./app";
import { PAGES } from "./pages";
import { photoSources } from "./photo";

/**
 * The overview as HTML, so there is a page to read while the code loads. It is only looked at: the
 * app takes its place once it runs. The photo is left to `still.js`, which knows which one to load.
 */
export const page = (): string =>
  renderToString(<App route="" look={{ platform: "mac", appearance: "light", material: "regular" }} />)
    .replace(/<link rel="preload"[^>]*>/g, "")
    .replace(/<picture>.*?<\/picture>/, "");

/** The components' own CSS, which the browser otherwise gets from their code. */
export function componentStyles(): string {
  let css = "";
  const style = {
    setAttribute() {},
    set textContent(text: string) {
      css = text;
    },
  };
  injectStyles({ head: { prepend() {} }, createElement: () => style, styleSheets: [] } as unknown as Document);
  return css;
}

export const photos = Object.fromEntries(
  PHOTOS.map(({ id, label, src }) => [id, { label, src, sources: photoSources(id) }]),
);

/** Each page's photo, and the words of those the overview doesn't list. */
export const pages: Record<string, { photo?: string; title?: string; about?: string }> = {
  start: { title: "Getting started", about: "One install, one wrapper. There is no stylesheet to import and nothing to set up in your bundler." },
  android: { title: "Android", about: "The same components in Kotlin, for Jetpack Compose. Not a web view: the glass is drawn by Android itself." },
  all: { title: "All components", about: "Every component, live, on one page." },
  ...Object.fromEntries(PAGES.map(({ id, photo }) => [id, { photo }])),
};
