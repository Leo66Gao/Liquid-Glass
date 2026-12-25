import { flushSync } from "react-dom";

/** Ms the pages take to fade into each other, and how long the new one may take to get ready. */
const FADE = 220;
const PATIENCE = 900;
/** The same between light and dark, and how long glass takes to be drawn in the other one. */
const LIGHT_FADE = 300;
const RELIGHT = 140;

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** Whether the glass in view is drawn: until then it has a plain look, which it loses at once. */
const glassReady = (page: HTMLElement) =>
  [...page.querySelectorAll("[data-lg-fallback]")].every((glass) => {
    const { top, bottom, width } = glass.getBoundingClientRect();
    return !width || bottom < 0 || top > innerHeight;
  });

/** Resolves once the menu a page was picked from has closed: the old page's picture would hide it. */
async function menuClosed(): Promise<void> {
  const until = performance.now() + PATIENCE;
  while (document.querySelector("header [data-lg-menu-popup], [data-lg-menu-popup][aria-label=Pages]") && performance.now() < until) await frame();
}

let latest = 0;

/**
 * Change the page. A picture of the old one stays in front until the new one's glass and photo are
 * drawn, then fades away. Only `main` takes part: the list of pages beside it is there throughout.
 */
export async function turn(change: () => void): Promise<void> {
  const mine = (latest += 1);
  await menuClosed();
  // Another page was asked for meanwhile.
  if (mine === latest) fadeOver("page", change, FADE, 0);
}

/** Change between light and dark: the same, with all there is, as every color changes at once. */
export const relight = (change: () => void): void => fadeOver("all", change, LIGHT_FADE, RELIGHT);

function fadeOver(what: "page" | "all", change: () => void, duration: number, least: number): void {
  const root = document.documentElement;
  const page = document.querySelector<HTMLElement>("main");
  if (!page || !document.startViewTransition) {
    change();
    return;
  }
  // Read as the pictures are taken (see style.css).
  root.dataset.turn = what;
  const transition = document.startViewTransition(() => {
    const before = page.getBoundingClientRect().top;
    flushSync(change);
    // A new page starts at its top: the old one's picture stays where the reader had it.
    const moved = what === "page" ? before - page.getBoundingClientRect().top : 0;
    root.style.setProperty("--turn-from", `${moved}px`);
  });
  const fade = async () => {
    const started = performance.now();
    const photo = page.querySelector<HTMLImageElement>("img.ground");
    let decoded = !photo;
    photo?.decode().then(() => (decoded = true), () => (decoded = true));
    // New glass takes its plain look in its first frame.
    await frame();
    let spent: number;
    do {
      await frame();
      spent = performance.now() - started;
    } while (spent < least || (!(decoded && glassReady(page)) && spent < PATIENCE));
    await frame();
    const away = root.animate(
      { opacity: [1, 0] },
      { pseudoElement: "::view-transition-old(page)", duration, easing: "ease-in-out", fill: "forwards" },
    );
    // Left in place it would hide the next picture from the start.
    void transition.finished.finally(() => away.cancel());
    await away.finished;
    transition.skipTransition();
  };
  // Asked for the next change already, or in a hidden tab: there is nothing to fade.
  transition.ready.then(fade).catch(() => {});
  transition.finished.catch(() => {});
}
