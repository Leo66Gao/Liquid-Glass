import type { RadiusSpec } from "../core/geometry";
import { TONE_FADE_S } from "../core/tone";

/**
 * The library's only CSS, injected once per document, first in <head>.
 *
 * Two parts:
 * - Machinery (unlayered): canvas placement, isolation and the invisible iOS helpers. Apps have
 *   no reason to restyle these, and an app rule that did (a layered `canvas { position: ... }`
 *   reset) would break drawing, so they stay out of any layer.
 * - Everything else, in `@layer liquid-glass`. A page that declares that layer itself (for
 *   example `@layer reset, liquid-glass, app;`, so its reset sits below the library's defaults)
 *   keeps the place it chose. Otherwise the sheet goes first in the document, so the layer is
 *   declared before any app layer and has the lowest priority: every app rule wins over it,
 *   whatever its specificity. The look can also be tuned with the `--lg-*` custom properties
 *   read below, set anywhere up the tree.
 *
 * Glass whose tone flipped against the app's appearance (small regular glass over light content
 * in dark mode, clear glass over a photo in light mode) gives its own text the tone's color
 * (`--lg-label-light`, `--lg-label-dark`). The color was chosen for the app's appearance and no longer reads, so it is
 * `!important` (a `button { color: inherit }` reset would otherwise keep it); descendants with a
 * color of their own keep it, and the variables, `adaptive: false` or `[data-lg-tone]` rules
 * are the ways to change it.
 *
 * The tab bar owns its tabs' measure: their icons are drawn at `--lg-tab-icon-size` and the
 * selected tab takes `--lg-tab-selected-color` (system blue by default), `!important` too, so an app's `.icon { width }`
 * or `button { color: inherit }` can't shrink or bleach them; the variables are the way to change
 * them.
 *
 * Hidden labels (`[data-lg-labels]`, where the worker draws the text in the glass) must win over
 * any app `color`, so they are `!important` inside the layer. Important declarations reverse the
 * layer order: important rules in the first-declared layer beat important rules in later layers
 * and unlayered ones, and any important rule beats normal ones, so only an inline `!important`
 * style can show those labels again. Unlayered, an app's layered `!important` would beat them.
 */

export const boostClass = "lg-boost";
export const boostMarkClass = "lg-boost-mark";
export const padClass = "lg-pad";
export const padScrollerClass = "lg-pad-scroller";

/** These scrollers only supply input. They never move a page anchor. */
export function internalScroll(event: Event): boolean {
  const target = event.target;
  return target instanceof Element && target.classList.contains(padScrollerClass);
}
export const tripwireClass = "lg-tripwire";
export const freshClass = "lg-fresh";

const css = `
[data-lg-canvas]{position:absolute;display:block;z-index:-1;pointer-events:none;margin:0;padding:0;border:0;max-width:none;max-height:none;background:none}
[data-lg-surface]{isolation:isolate}
/* Keep layout and focus intact while the worker draws. Visibility:hidden
   would exclude the surface from capture. Override animated inline opacity. */
[data-lg-surface]:is([data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup],[data-lg-callout]):not([data-lg-entered],[data-lg-fallback]){
  opacity:0!important;pointer-events:none!important
}
.${boostClass}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none}
.${boostMarkClass}{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;background:color-mix(in srgb,currentColor 1%,transparent);animation:lg-rate 1s linear infinite}
@keyframes lg-rate{to{transform:translateX(1px)}}
.${freshClass}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none;animation:lg-scroll-fresh linear both;animation-timeline:scroll(root)}
@keyframes lg-scroll-fresh{from,to{outline-color:transparent}}
.${tripwireClass}{position:absolute;left:0;width:1px;pointer-events:none;opacity:0;contain:strict}
.${padClass}{position:absolute;inset:0;z-index:1;overflow:hidden;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.${padScrollerClass}{position:absolute;top:0;left:0;transform-origin:0 0;overflow:scroll;overscroll-behavior:contain;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.${padScrollerClass}[data-lg-pans]{overflow-y:hidden;overscroll-behavior:contain auto}
.${padScrollerClass}::-webkit-scrollbar{display:none}
.${padScrollerClass}>*{visibility:hidden}
@layer liquid-glass{
/* Before the components' own corners, which win. */
:where([data-lg-fallback]){border-radius:var(--_lg-fallback-radius,0)}
[data-lg-labels],[data-lg-labels] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}
[data-lg-labels] svg,[data-lg-labels] svg *{fill:transparent!important;stroke:transparent!important}
[data-lg-labels] :is(img,picture,video){opacity:0!important}
:where([data-lg-button]){position:relative;-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-button-gap,4px);box-sizing:border-box;min-height:var(--lg-button-height,28px);padding:0 var(--lg-button-padding,10px);margin:0;border:0;border-radius:var(--lg-button-radius,999px);background:none;color:inherit;font:inherit;line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
/* Base text follows the resolved material even in a host with a different color scheme. After the
   button's own rule, whose inherited color would otherwise win. */
:where([data-lg-surface],[data-lg-fallback]):where([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone])){color:var(--lg-label-dark,#fff);color-scheme:dark}
:where([data-lg-surface],[data-lg-fallback]):where([data-lg-tone=light],[data-lg-appearance=light]:not([data-lg-tone])){color:var(--lg-label-light,#000);color-scheme:light}
[data-lg-prominent]{--lg-prominent-tint:var(--lg-accent,#007aff);--lg-label-light:white;--lg-label-dark:white}
[data-lg-tip-anchor]{display:inline-flex;max-width:100%}
:where([data-lg-button-face]){display:inline-flex;align-items:inherit;justify-content:inherit;gap:inherit;min-width:0}
/* Keep the DOM thumb visible while there is no lens to replace it. */
:where(:not([data-lg-entered],[data-lg-thumb-stage][data-lg-entered]+*)>[data-lg-thumb-face]){opacity:1!important}
:where([data-lg-button]):disabled{cursor:default;opacity:var(--lg-disabled-opacity,.45)}
@keyframes lg-enter{from{opacity:0;transform:translateY(-12px) scale(.93)}}
@media (prefers-reduced-motion:no-preference){
 :where([data-lg-scene] [data-lg-enter]:not([data-lg-entered],[data-lg-fallback])){opacity:.001}
 :where([data-lg-enter]:is([data-lg-entered],[data-lg-fallback])){animation:lg-enter 360ms cubic-bezier(.2,.8,.2,1)}
}
:where([data-lg-field],[data-lg-notice]){display:flex;align-items:center;gap:8px;box-sizing:border-box;min-width:0;min-height:46px;padding:5px 6px 5px 16px;border-radius:999px}
:where([data-lg-field]>svg){opacity:.7;flex:none}
:where([data-lg-expand]){padding-inline-start:5px}
:where([data-lg-search-tabs]){
  --lg-dock-size:calc(var(--lg-segment-height,54px) + 2 * var(--lg-segmented-padding,4px));
  --lg-dock-gap:8px;
  position:relative;display:flex;align-items:center;min-height:var(--lg-dock-size);
  width:calc(var(--lg-tab-count) * var(--lg-tab-width,var(--_lg-tab-step,86px)) + var(--_lg-tab-ends,16px) + var(--lg-dock-size) + var(--lg-dock-gap));max-width:100%
}
[data-lg-search-tabs][data-no-search]{width:calc(var(--lg-tab-count) * var(--lg-tab-width,var(--_lg-tab-step,86px)) + var(--_lg-tab-ends,16px))}
[data-lg-search-tabs][data-no-search]>[data-lg-tabbar]{width:100%}
:where([data-lg-tab-accessory]){
  position:absolute;bottom:calc(100% + var(--lg-dock-gap));inset-inline:0;box-sizing:border-box;
  min-height:44px;padding-inline:16px;display:flex;align-items:center;gap:8px;border-radius:999px;
  --lg-button-height:44px
}
[data-lg-search-tabs][data-inline]>[data-lg-tab-accessory]{
  bottom:auto;inset-inline:calc(var(--lg-dock-size) + var(--lg-dock-gap));height:var(--lg-dock-size)
}
[data-lg-search-tabs][data-inline][data-no-search]>[data-lg-tab-accessory]{inset-inline-end:0}
:where([data-lg-search-tabs])>[data-lg-tabbar]{width:calc(100% - var(--lg-dock-size) - var(--lg-dock-gap))}
:where([data-lg-search-tabs])>[data-lg-field]{
  position:absolute;inset-inline-end:0;width:calc(100% - var(--lg-dock-size) - var(--lg-dock-gap));
  height:var(--lg-dock-size);padding:0;gap:0;z-index:1
}
:where([data-lg-expand-end])>button:first-of-type{order:1}
:where([data-lg-expand-end])>input{padding-inline-start:16px}
:where([data-lg-search-tabs])>[data-lg-field]>button{min-width:44px;min-height:44px}
:where([data-lg-search-tabs])>[data-lg-field]>button:first-of-type{width:var(--lg-dock-size);height:100%}
:where([data-lg-search-tabs])>[data-lg-expand=false][data-lg-fallback]{clip-path:circle(calc(var(--lg-dock-size) / 2) at calc(100% - var(--lg-dock-size) / 2) 50%)}
:where([data-lg-search-tabs]:dir(rtl))>[data-lg-expand=false][data-lg-fallback]{clip-path:circle(calc(var(--lg-dock-size) / 2) at calc(var(--lg-dock-size) / 2) 50%)}

:where([data-lg-expand=false]){pointer-events:none}
:where([data-lg-expand=false])>button{pointer-events:auto}
:where([data-lg-expand=false])>input{opacity:0}
:where([data-lg-expand=false][data-lg-fallback]){clip-path:circle(23px at 23px 50%)}
:where([data-lg-expand=false][data-lg-fallback]:dir(rtl),[data-lg-expand-end][data-lg-expand=false][data-lg-fallback]:dir(ltr)){clip-path:circle(23px at calc(100% - 23px) 50%)}
:where([data-lg-expand-end][data-lg-expand=false][data-lg-fallback]:dir(rtl)){clip-path:circle(23px at 23px 50%)}
:where([data-lg-field=search]){position:relative}
:where([data-lg-search-ring]){
  position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;
  stroke:#007aff;opacity:0
}
:where([data-lg-search-ring])>path:first-child{filter:blur(1.25px)}
:where([data-lg-search-ring])>path:nth-child(2){filter:blur(.65px)}
:where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]{opacity:1}
/* Without the renderer the field is a circular CSS capsule. */
:where([data-lg-fallback])>[data-lg-search-ring]{
  border-radius:inherit;outline:2px solid #007aff;box-shadow:0 0 3px 3px rgb(0 122 255 / .4)
}
:where([data-lg-fallback])>[data-lg-search-ring]>path{display:none}
/* Keep native outlines for custom focus styles and high contrast. */
:where([data-lg-field]:has(>[data-lg-search-ring]):has(>input:focus-visible)){outline:var(--lg-focus-ring,none)}
@container style(--lg-focus-ring){
  :where([data-lg-search-ring]){display:none}
}
@media (forced-colors:active){
  :where([data-lg-search-ring]){display:none}
  :where([data-lg-field=search]:has(>input:focus-visible)){outline:2px solid Highlight}
}
@media (prefers-reduced-motion:no-preference){
 :where([data-lg-expand=true])>input{transition:opacity 140ms ease-out 90ms}
 :where([data-lg-search-ring]){transition:opacity 140ms ease-out}
 :where([data-lg-search-ring])>path:first-child{opacity:0;transition:opacity 140ms ease-out}
 :where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]{transition:opacity 180ms ease-out}
 :where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]>path:first-child{opacity:.32;transition:opacity 200ms ease-out 40ms}
}
:where([data-lg-field]>input){appearance:none;min-width:0;flex:1;background:transparent;border:0;padding:0;outline:none;color:inherit;font:inherit;font-size:16px;line-height:1.4}
:where([data-lg-field]>input)::placeholder{color:currentColor;opacity:.65}
:where([data-lg-field]>input)::-webkit-search-cancel-button{appearance:none}
:where([data-lg-field=composer]:has(input:focus-visible),[data-lg-field]>button:focus-visible,[data-lg-notice]>button:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-field],[data-lg-notice])>button{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:36px;min-height:36px;border:none;border-radius:999px;padding:0 6px;color:inherit;font:inherit;font-weight:600;background:none;cursor:pointer;touch-action:manipulation}
:where([data-lg-field])>button[data-lg-send]{background:var(--lg-send,var(--lg-accent,#007aff));color:white}
:where([data-lg-field],[data-lg-notice])>button:disabled{opacity:.45;cursor:default}
:where([data-lg-field],[data-lg-notice])>button:active:not(:disabled){opacity:.7}
:where([data-lg-notice]){border-radius:22px;font-size:14px}
:where([data-lg-notice])>output{flex:1;overflow-wrap:anywhere}
:where([data-lg-button-ring]){position:absolute;inset:0;border-radius:inherit;pointer-events:none}
:where([data-lg-button]):focus-visible{outline:none}
:where([data-lg-button]):focus-visible>[data-lg-button-ring]{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-segmented]){--_lg-selection:var(--_lg-colorless,var(--lg-segment-selected-color,var(--lg-accent,#0091ff)));display:inline-flex;align-items:stretch;box-sizing:border-box;padding:var(--lg-segmented-padding,2px);border-radius:var(--lg-segmented-radius,999px);-webkit-tap-highlight-color:transparent;touch-action:none}
:where([data-lg-segment]){display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-segment-gap,6px);flex:1 1 0;min-width:0;min-height:var(--lg-segment-height,28px);box-sizing:border-box;padding:0 var(--lg-segment-padding,9px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline-offset:-3px}
:where([data-lg-segment]):disabled{cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-segmented]):active [data-lg-segment]:focus,[data-lg-segment]:focus:not(:focus-visible){outline:none}
@media(hover:hover) and (pointer:fine){
  /* A Mac draws the label of a held button a little heavier, without moving a letter. */
  :where([data-lg-button][data-lg-press=held]>[data-lg-button-face]){-webkit-text-stroke:.3px}
}
@media(hover:hover) and (pointer:fine){
  :where([data-lg-fallback] [data-lg-segment]){transition:background-color 160ms ease-out}
  :where([data-lg-fallback] [data-lg-segment]:hover:not(:disabled,[data-selected])){background-color:rgb(0 0 0 / .05)}
  :where([data-lg-fallback][data-lg-appearance=dark] [data-lg-segment]:hover:not(:disabled,[data-selected])){background-color:rgb(255 255 255 / .08)}
}
/* Android colors a tapped control in blue without this. Links and text of the page keep theirs. */
:where([data-lg-stepper],[data-lg-sidebar],[data-lg-field],[data-lg-notice],[data-lg-notification],[data-lg-inspector-heading],[data-lg-date-picker],[data-lg-date-panel],[data-lg-edit-item],[data-lg-grabber],[data-lg-context-trigger],[data-lg-popover],[data-lg-sheet],[data-lg-dialog]){-webkit-tap-highlight-color:transparent}
:where([data-lg-switch]){
  appearance:none;position:relative;display:inline-block;flex:none;box-sizing:border-box;
  width:var(--lg-switch-width,63px);height:var(--lg-switch-height,28px);padding:0;margin:0;border:0;border-radius:999px;
  background:none;cursor:pointer;vertical-align:middle;
  -webkit-tap-highlight-color:transparent
}
/* Over a page's own rule for every button: without it the browser takes the drag to scroll, even
   one that only starts a little up or down, and the thumb springs back. */
[data-lg-switch]{touch-action:none!important}
/* Those the page scrolls take only the drags that are theirs (see shareTouches). */
[data-lg-pans],[data-lg-pans] [data-lg-slider-thumb]{touch-action:pan-y!important}
:where([data-lg-switch]:has(>[data-lg-appearance=dark])){color-scheme:dark}
:where([data-lg-switch]:has(>[data-lg-appearance=light])){color-scheme:light}
:where([data-lg-switch-track]){
  position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:var(--lg-switch-off,light-dark(rgb(0 0 0 / .114),rgb(255 255 255 / .1)));
  --_lg-r:min(31.25%,calc(var(--lg-switch-height,28px) / 2))
}
:where([data-lg-switch-track=on]){background:var(--lg-switch-on,var(--lg-accent,light-dark(#34c759,#30d158)))}
:where([data-lg-switch]:not([data-lg-on])>[data-lg-switch-track=on]){opacity:0}
:where([data-lg-switch]):disabled{opacity:var(--lg-disabled-opacity,.5);cursor:default}
:where([data-lg-switch]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
/* The iOS canvas stays put. The accessible knob moves independently above it. */
:where([data-lg-thumb-stage]){position:absolute;inset:0;pointer-events:none}
:where([data-lg-switch]>[data-lg-thumb-stage]){inset:var(--lg-switch-inset,2px)}
:where([data-lg-switch-thumb]){
  position:absolute;top:50%;transform:translateY(-50%);inset-inline-start:var(--lg-switch-inset,2px);
  width:var(--lg-switch-thumb-width,37px);height:calc(100% - 2 * var(--lg-switch-inset,2px));
  border-radius:999px;pointer-events:none
}
:where([data-lg-thumb-face]){position:absolute;inset:0;border-radius:inherit;background:#fff;box-shadow:var(--lg-thumb-shadow,0 1px 2px rgb(0 0 0 / .1),0 3px 12px rgb(0 0 0 / .1));pointer-events:none}
:where([data-lg-thumb-stage]+[data-lg-switch-thumb]){top:var(--lg-switch-inset,2px);transform:none}
:where([data-lg-switch-thumb]>[data-lg-thumb-face]){background:none;box-shadow:var(--lg-thumb-shadow,0 1px 4px rgb(0 0 0 / .1))}
:where([data-lg-switch-thumb]>[data-lg-thumb-face])::before{
  content:"";position:absolute;inset:0;border-radius:inherit;background:var(--lg-switch-thumb,#fff);
  opacity:var(--_lg-band,1);--_lg-r:31.25%
}
/* A real element, since glass above can't see ::before. At rest it fills the knob for that. */
:where([data-lg-switch-thumb]>[data-lg-thumb-face]>span){
  position:absolute;inset:9%;border-radius:999px;background:var(--lg-switch-thumb,#fff)
}
:where([data-lg-switch-thumb]>[data-lg-thumb-face]:not([data-lg-ignore])>span){inset:.75px}
@supports (clip-path:shape(from 0 0,hline to 100%,vline to 100%,close)){
  :where([data-lg-switch-thumb]>[data-lg-thumb-face])::before{border-radius:0}
}
/* A circular end eases into a longer, continuous shoulder over 1.6 radii.
   Clip the paint only, leaving the raised lens, shadow and hit area intact. */
:where([data-lg-switch-track]),:where([data-lg-switch-thumb]>[data-lg-thumb-face])::before,:where([data-lg-segment-face]),
:where([data-lg-platform=ios] [data-lg-slider-thumb]>[data-lg-thumb-face]>span),
:where([data-lg-platform=ios] :is([data-lg-dialog-popup]:not([data-lg-sheet],[data-lg-action-sheet]),[data-lg-popover][data-lg-action-sheet])) :where([data-lg-dialog-action]:not(:focus-visible)){
  --_lg-a:calc(.105 * var(--_lg-r));--_lg-b:calc(.293 * var(--_lg-r));
  --_lg-c:calc(.544 * var(--_lg-r));--_lg-d:calc(.75 * var(--_lg-r));--_lg-e:calc(1.6 * var(--_lg-r));
  clip-path:shape(from 0 50%,
    curve to var(--_lg-b) 14.65% with 0 36.74% / var(--_lg-a) 24%,
    curve to var(--_lg-e) 0 with var(--_lg-c) 2.1% / var(--_lg-d) 0,
    hline to calc(100% - var(--_lg-e)),
    curve to calc(100% - var(--_lg-b)) 14.65% with calc(100% - var(--_lg-d)) 0 / calc(100% - var(--_lg-c)) 2.1%,
    curve to 100% 50% with calc(100% - var(--_lg-a)) 24% / 100% 36.74%,
    curve to calc(100% - var(--_lg-b)) 85.35% with 100% 63.26% / calc(100% - var(--_lg-a)) 76%,
    curve to calc(100% - var(--_lg-e)) 100% with calc(100% - var(--_lg-c)) 97.9% / calc(100% - var(--_lg-d)) 100%,
    hline to var(--_lg-e),
    curve to var(--_lg-b) 85.35% with var(--_lg-d) 100% / var(--_lg-c) 97.9%,
    curve to 0 50% with var(--_lg-a) 76% / 0 63.26%, close)
}
:where([data-lg-slider]){
  --_lg-half:calc(var(--lg-slider-thumb-width,37px) / 2);
  --_lg-progress:var(--_lg-position,var(--lg-slider-fraction));
  --_lg-pull:0px;
  position:relative;display:block;box-sizing:border-box;min-width:80px;height:var(--lg-slider-height,44px);
  -webkit-tap-highlight-color:transparent;touch-action:pan-y;-webkit-user-select:none;user-select:none
}
:where([data-lg-slider]:has([data-lg-slider-rail]>[data-lg-appearance=dark])){color-scheme:dark}
:where([data-lg-slider]:has([data-lg-slider-rail]>[data-lg-appearance=light])){color-scheme:light}
:where([data-lg-slider][data-disabled]){opacity:var(--lg-disabled-opacity,.5)}
:where([data-lg-slider-track]){
  position:absolute;inset:0;
  height:var(--lg-slider-track-height,6px);margin-block:auto;border-radius:999px;
  background:var(--lg-slider-track,light-dark(#00000019,#ffffff19));overflow:hidden;pointer-events:none
}
:where([data-lg-slider-fill]){
  /* Follow the centre of the thumb, easing into a completely empty or full track at the ends. */
  --_lg-end:calc(var(--_lg-half) * min(1,var(--_lg-progress) * 50,(1 - var(--_lg-progress)) * 50));
  width:calc(var(--_lg-end) + (100% - 2 * var(--_lg-end)) * var(--_lg-progress));
  height:100%;background:var(--lg-slider-fill,var(--_lg-colorless,var(--lg-accent,light-dark(#0088ff,#0091ff))));border-radius:inherit
}
:where([data-lg-slider-thumb]){touch-action:none}
/* A finger may start a little beside the thumb. */
/* Bars and switches can be grabbed a little above and below, too. */
:where([data-lg-segmented],[data-lg-switch])::before{content:"";position:absolute;inset:-8px 0}
@media (pointer:coarse){
  :where([data-lg-slider-thumb])::after{content:"";position:absolute;inset:-12px}
  :where([data-lg-switch],[data-lg-solid])::before{content:"";position:absolute;inset:min(-8px,(100% - 44px) / 2) 0}
}
:where([data-lg-slider-rail]){position:absolute;top:0;bottom:0;inset-inline:var(--_lg-half);pointer-events:none}
:where([data-lg-slider-thumb]){
  position:absolute;top:0;bottom:0;inset-inline-start:calc(100% * var(--_lg-progress) + .06 * var(--_lg-pull));
  width:var(--lg-slider-thumb-width,37px);height:var(--lg-slider-thumb-height,24px);margin-block:auto;
  margin-inline-start:calc(-1 * var(--_lg-half));border-radius:999px;pointer-events:auto
}
:where([data-lg-slider-rail]>[data-lg-thumb-stage]){inset-inline:calc(-1 * var(--_lg-half));height:var(--lg-slider-thumb-height,24px);margin-block:auto}
:where([data-lg-thumb-stage]+[data-lg-slider-thumb]){inset-inline-start:0}
:where([data-lg-slider]:has([data-lg-thumb-stage]) [data-lg-slider-fill]){width:100%;transform-origin:left}
:where([data-lg-slider-fill]:dir(rtl)){transform-origin:right}
:where([data-lg-slider-thumb]>[data-lg-thumb-face]){
  background:var(--lg-slider-thumb,#fff);
  box-shadow:var(--lg-thumb-shadow,0 1px 10px rgb(0 0 0 / .15))
}
:where([data-lg-platform=ios] [data-lg-slider-thumb]>[data-lg-thumb-face]){background:none}
:where([data-lg-platform=ios] [data-lg-slider-thumb]>[data-lg-thumb-face]>span){position:absolute;inset:0;border-radius:inherit;background:var(--lg-slider-thumb,#fff);--_lg-r:31.25%}
:where([data-lg-slider-ticks]){position:absolute;inset-inline:calc(var(--_lg-half) - 1px);top:calc(50% + 7px);display:flex;justify-content:space-between;pointer-events:none}
:where([data-lg-slider-ticks]>span){width:2px;height:2px;border-radius:50%;background:currentColor;opacity:.5}
:where([data-lg-slider-thumb]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-toolbar]){display:inline-flex;align-items:center;gap:var(--lg-toolbar-gap,4px);box-sizing:border-box;padding:var(--lg-toolbar-padding,3px);border-radius:999px;--icon-size:14px}
:where([data-lg-toolbar][data-orientation=vertical]){flex-direction:column}
:where([data-lg-toolbar-item]){-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;min-width:var(--lg-toolbar-item-size,22px);height:var(--lg-toolbar-item-size,22px);padding:0 var(--lg-toolbar-item-padding,0px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;outline-offset:-2px}
:where([data-lg-toolbar-item][aria-pressed=true]){background:color-mix(in srgb,currentColor 12%,transparent)}
:where([data-lg-toolbar-item]>svg){width:14px;height:14px}
:where([data-lg-platform=ios]) :where([data-lg-toolbar]){--lg-toolbar-item-size:44px;--lg-toolbar-padding:2px;--lg-toolbar-gap:12px;--icon-size:24px}
:where([data-lg-platform=ios]) :where([data-lg-toolbar-item]>svg){width:24px;height:24px}
:where([data-lg-platform=ios] [data-lg-toolbar]:not([data-orientation=vertical]))>:where([data-lg-toolbar-item]+[data-lg-toolbar-item]:not(:has(+[data-lg-toolbar-item]))){margin-inline-end:0;padding-inline-end:2px;min-width:46px}
:where([data-lg-platform=ios] [data-lg-toolbar]:not([data-orientation=vertical]))>:where([data-lg-toolbar-item]:has(+[data-lg-toolbar-item]):not([data-lg-toolbar-item]+[data-lg-toolbar-item])){padding-inline-start:2px;min-width:46px}
:where([data-lg-toolbar-item]):disabled{cursor:default;opacity:var(--lg-disabled-opacity,.45)}
/* Safari leaves a flex basis out of the bar's own width, so the spacer has a least size too. */
:where([data-lg-toolbar-spacer]){flex:1 0 var(--lg-toolbar-space,8px);min-width:var(--lg-toolbar-space,8px);align-self:stretch;pointer-events:none}
:where([data-lg-toolbar][data-orientation=vertical])>:where([data-lg-toolbar-spacer]){min-width:0;min-height:var(--lg-toolbar-space,8px)}
:where([data-lg-toolbar-spacer][data-sizing=fixed]){flex-grow:0}
:where([data-lg-toolbar-separator]){flex:none;align-self:stretch;width:1px;margin:5px 2px;background:currentColor;opacity:.14}
:where([data-lg-morph]){position:relative;display:inline-flex;align-items:center;justify-content:center;isolation:isolate}
:where([data-lg-piece]){display:flex;flex:none;position:relative}
:where([data-lg-piece]:first-of-type){z-index:1}
:where([data-lg-button][data-lg-press],[data-lg-piece]:has([data-lg-press])){z-index:2}
:where([data-lg-button][data-lg-press=held],[data-lg-piece]:has([data-lg-press=held])){z-index:3}
:where([data-lg-pages]){display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:8px 14px;box-sizing:border-box;border-radius:999px;cursor:pointer;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}
@media (pointer:coarse){
  :where([data-lg-segmented]:not([data-lg-tabbar])){--lg-segment-height:40px}
  :where([data-lg-pages]){min-height:44px}
}

:where([data-lg-pages][aria-disabled=true]){opacity:var(--lg-disabled-opacity,.45);cursor:default}
:where([data-lg-pages]:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:3px}
:where([data-lg-dots]){display:flex;align-items:center;pointer-events:none}
:where([data-lg-dot]){display:grid;place-items:center;width:var(--lg-page-pitch,15.5px);height:16px}
:where([data-lg-dot])::after{content:"";width:7.5px;height:7.5px;background:currentColor;border-radius:50%;opacity:.32}
:where([data-lg-dot][data-edge])::after{transform:scale(.62)}
:where([data-lg-dot][data-selected])::after{opacity:1;transform:scale(1.12);background:var(--lg-page-active,currentColor)}
@media(prefers-reduced-motion:no-preference){
 :where([data-lg-dot])::after{transition:transform 180ms ease-out,opacity 150ms ease-out}
 :where([data-lg-dot][data-selected])::after{transition-duration:150ms,15.625ms}
 :where([data-lg-pages][data-lg-scrubbing] [data-lg-dots]){transform:scale(1.05)}
 :where([data-lg-dots]){transition:transform 250ms linear(0,0.0401,0.1313,0.2431,0.3577,0.4656,0.562,0.6452,0.7154,0.7736,0.821,0.8594,0.89,0.9144,0.9336,0.9487,0.9605,0.9696,0.9767,0.9822,1)}
 /* Only the CSS fallback resizes during motion. The renderer folds the glass and icons together. */
 :where([data-lg-tabbar][data-lg-fallback][data-minimizable]){transition:width 320ms cubic-bezier(.2,.82,.22,1)}
 @keyframes lg-tab-reveal{0%,10%{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}
 :where([data-lg-tabbar][data-expanding] :is([data-lg-tab-label],[data-lg-tab]:not([data-selected])>[data-lg-tab-icon])){animation:lg-tab-reveal 160ms ease-out}
 :where([data-lg-tabbar][data-lg-fallback][data-minimizable] [data-selected]>[data-lg-tab-icon]){transition:transform 180ms cubic-bezier(.2,.82,.22,1)}
 :where([data-lg-tabbar][data-lg-fallback][data-minimized] [data-lg-tab-label]){transition:opacity 90ms ease-out}
}
:where([data-lg-tabbar][data-minimized] [data-lg-tab-label]){opacity:0}
:where([data-lg-tabbar][data-minimized] [data-lg-tab-icon]){transform:translateY(calc((12px + var(--lg-tab-gap,1px))/2))}
:where([data-lg-tabbar][data-lg-ink] [data-lg-tab-icon]){transform:translateX(var(--_lg-tab-start,0px));will-change:transform}
/* UITabBar sets four tabs or more closer together, under a pill that keeps its width. */
:where([data-lg-many]){--_lg-tab-step:78px;--_lg-tab-ends:24px}
:where([data-lg-platform=ios] [data-lg-many]){--_lg-tab-step:78.7px;--_lg-tab-ends:21.2px}
:where([data-lg-tabbar]){touch-action:none;--_lg-selection:var(--_lg-colorless,var(--lg-tab-selected-color,var(--lg-accent,#0091ff)));--lg-segmented-padding:4px;padding-inline:calc(var(--_lg-tab-ends,16px) / 2);--lg-segment-height:54px;--lg-segment-padding:2px;--lg-segment-gap:0px;width:calc(var(--lg-tab-count,5) * var(--lg-tab-width,var(--_lg-tab-step,86px)) + var(--_lg-tab-ends,16px));max-width:100%;font-size:10px;font-weight:600;letter-spacing:.01em}
:where([data-lg-tab]){flex:1 1 0;min-width:0;flex-direction:column;gap:var(--lg-tab-gap,1px);padding-top:1px}
[data-lg-segmented]:is([data-lg-native-labels],[data-lg-fallback],[data-lg-ink]) [data-lg-segment][data-selected]{color:var(--_lg-selection)!important}
:where([data-lg-segmented][data-lg-fallback] [data-lg-segment][data-selected]){background:rgb(0 0 0 / .075)}
:where([data-lg-segmented][data-lg-fallback][data-lg-appearance=dark] [data-lg-segment][data-selected]){background:rgb(0 0 0 / .34)}
:where([data-lg-tab-icon]){display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--lg-tab-icon-size,28px);height:var(--lg-tab-icon-size,28px);--icon-size:var(--lg-tab-icon-size,28px)}
[data-lg-tab-icon]>:is(svg,img){width:100%!important;height:100%!important;max-width:none!important}
:where([data-lg-tab-icon]>img){border-radius:50%;object-fit:cover}
:where([data-lg-tab-label]){max-width:100%;overflow:hidden;text-overflow:ellipsis;line-height:12px;white-space:nowrap}
/* Reserve the compact icon's column as the other tabs grow out beside it. */
:where([data-lg-tabbar][data-expanding] [data-lg-tab]){padding-inline:0}
:where([data-lg-tabbar][data-expanding] [data-lg-tab][data-selected]){min-width:min(40px,100%)}
:where([data-lg-tabbar][data-expanding] [data-lg-tab-label]){transform-origin:center top;max-width:max(100%,40px);text-overflow:clip}
:where([data-lg-tabbar][data-expanding] [data-lg-tab-icon]){transform-origin:center bottom}
:where([data-lg-menu-popup]){
  display:flex;flex-direction:column;box-sizing:border-box;width:var(--lg-menu-width,256px);max-width:calc(100vw - 16px);
  outline:none;font:var(--lg-menu-font,400 17px/22px -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif);
  -webkit-font-smoothing:antialiased;transform-origin:top center;
  -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none
}
:where([data-lg-menu-clip]){position:relative;z-index:1;display:flex;flex-direction:column;min-height:0;border-radius:inherit;opacity:var(--lg-menu-content,1)}
:where([data-lg-menu-content]){
  position:relative;box-sizing:border-box;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;
  padding:var(--lg-menu-padding,6px);border-radius:inherit;
  /* Rows at the panel's top and bottom edge round concentric with it: its radius less its inset. */
  --_lg-edge:max(var(--lg-menu-row-radius,13px),calc(var(--lg-menu-radius,32px) - var(--lg-menu-padding,6px)))
}
:where([data-lg-menu-content])::-webkit-scrollbar{display:none}
:where([data-lg-menu-content]:has(>[data-lg-menu-heading]:first-child)){padding-block-start:14px}
:where([data-lg-menu-active]){background:var(--lg-row-tint,color-mix(in srgb,currentColor 8%,transparent))}
:where([data-lg-menu-item][data-lg-menu-current]){background:color-mix(in srgb,currentColor 8%,transparent)}
:where([data-lg-menu-popup][data-lg-menu-covered]){scale:.96875}
:where([data-lg-menu-covered]>[data-lg-menu-clip]){opacity:.5}
:where([data-lg-stack-source]){opacity:0}
:where([data-lg-menu-face]){display:inline-flex;align-items:center;justify-content:center;gap:inherit;opacity:var(--lg-menu-icon,1);transform:var(--lg-menu-icon-transform,none)}
:where([data-lg-button][data-lg-hidden][data-lg-face-proxied]){opacity:0}
:where([data-lg-face-proxied]>[data-lg-button-face]){visibility:hidden}
:where([data-lg-menu-face-proxy]){position:absolute;z-index:0;box-sizing:border-box;display:inline-flex;align-items:center;white-space:nowrap;pointer-events:none;transform-origin:center}
:where([data-lg-menu-face-proxy]>[data-lg-menu-face]){opacity:1;transform:none}
:where([data-lg-menu-item]){
  display:flex;position:relative;align-items:center;gap:14px;min-height:var(--lg-menu-row,44px);
  box-sizing:border-box;padding:5px 16px;padding-inline-start:38px;border-radius:var(--lg-menu-row-radius,13px);
  color:inherit;text-decoration:none;cursor:default;outline:none;touch-action:manipulation
}
:where([data-lg-menu-content]>[data-lg-menu-item]:first-child,[data-lg-menu-content]>[data-lg-menu-submenu]:first-child>[data-lg-menu-item]){border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-item]:last-child,[data-lg-menu-content]>[data-lg-menu-submenu]:last-child>[data-lg-menu-item]){border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child>[data-lg-menu-item]:first-child){border-start-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child>[data-lg-menu-item]:last-child){border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child>[data-lg-menu-item]:first-child){border-end-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child>[data-lg-menu-item]:last-child){border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:first-child>[data-lg-menu-item]:first-child){border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:last-child>[data-lg-menu-item]:last-child){border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-item][aria-disabled=true]){opacity:var(--lg-disabled-opacity,.32)}
:where([data-lg-menu-popup]:not([data-lg-pointer])>[data-lg-menu-clip]>[data-lg-menu-content] [data-lg-menu-item]:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:-3px}
:where([data-lg-menu-popup][data-lg-pointer] [data-lg-menu-item]:focus){outline:none}
:where([data-lg-menu-item]:active:not([aria-disabled=true])){background:color-mix(in srgb,currentColor 10%,transparent)}
:where([data-lg-menu-destructive]){color:var(--lg-menu-destructive,light-dark(#bd1525,#ff9098))}
:where([data-lg-menu-icon]){display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;flex:none}
:where([data-lg-menu-icon]>svg){width:100%;height:100%}
:where([data-lg-menu-label]){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where([data-lg-menu-subtitle]){display:block;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:18px;opacity:.76}
:where([data-lg-menu-item]:has([data-lg-menu-subtitle])){min-height:61px}
:where([data-lg-menu-detail]){flex:none;text-align:end;font-size:14px;opacity:.72}
:where([data-lg-menu-check],[data-lg-menu-chevron]){flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-menu-check]){position:absolute;inset-inline-start:12px}
:where([data-lg-menu-chevron]){width:16px;height:16px}
:where([data-lg-menu-subtrigger]:dir(rtl) [data-lg-menu-chevron]){transform:scaleX(-1)}
:where([data-lg-menu-heading]){padding:9px 38px 11px;font-size:13px;line-height:18px;font-weight:500;opacity:.73}
:where([data-lg-menu-separator]){height:1px;margin:10px 18px;background:currentColor;opacity:.12;transform:scaleY(.75)}
:where([data-lg-menu-actions]){display:flex;align-items:stretch}
:where([data-lg-menu-actions]>[data-lg-menu-item]){flex:1;min-width:0;flex-direction:column;justify-content:center;gap:5px;min-height:58px;padding:4px 1px;font-size:12px;font-weight:550;line-height:16px}
/* A choice in the strip is marked by the tile it sits on: there is no room beside it for a check. */
:where([data-lg-menu-actions]>[data-lg-menu-item][aria-checked=true]){background:color-mix(in srgb,currentColor 7%,transparent)}
:where([data-lg-menu-actions] [data-lg-menu-check]){display:none}
:where([data-lg-menu-actions] [data-lg-menu-label]){flex:none;max-width:100%}
:where([data-lg-menu-actions] [data-lg-menu-icon]){width:24px;height:24px}
:where([data-lg-menu-back]){padding-inline-start:24px;font-weight:550;min-height:50px}
:where([data-lg-menu-stacked] [data-lg-menu-chevron]){animation:lg-turn .28s cubic-bezier(.2,.8,.2,1)}
@keyframes lg-turn{from{transform:rotate(-90deg)}}
@media (prefers-reduced-motion:no-preference){
  :where([data-lg-menu-item]){transition:background-color .1s ease-out}
  :where([data-lg-menu-active]){transition-duration:45ms}
}
@media (prefers-reduced-motion:reduce){:where([data-lg-menu-stacked] [data-lg-menu-chevron]){animation:none}}
:where([data-lg-select-trigger]){justify-content:flex-start;min-width:var(--lg-select-width,180px);min-height:var(--lg-select-height,36px);padding-inline:14px 10px;text-align:start}
:where([data-lg-select-trigger]:not([data-lg-menu-face-proxy])){position:relative}
:where([data-lg-select-ring]){transition:box-shadow 140ms ease}
:where([data-lg-select-trigger][data-size=sm]){min-height:var(--lg-select-height-sm,30px);padding-inline:11px 8px;font-size:13px}
:where([data-lg-select-trigger][data-invalid]>[data-lg-select-ring],[data-lg-menu-face-proxy][data-lg-select-trigger][data-invalid]){box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*100%),transparent),0 0 0 3px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*18%),transparent)}
:where([data-lg-select-trigger][data-invalid]):focus-visible>[data-lg-button-ring]{outline-color:var(--lg-invalid,light-dark(#ff3b30,#ff453a))}
:where([data-lg-select-trigger][data-invalid] [data-lg-select-chevron]){color:var(--lg-invalid,light-dark(#ff3b30,#ff453a));opacity:.92}
:where([data-lg-select-trigger]>[data-lg-button-face]){flex:1}
:where([data-lg-select-trigger] [data-lg-menu-face]){flex:1;min-width:0;justify-content:space-between;gap:10px}
:where([data-lg-select-value]){display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1}
:where([data-lg-select-text]){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where([data-lg-select-icon]){display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;opacity:.88}
:where([data-lg-select-trigger][data-size=sm] [data-lg-select-icon]){width:14px;height:14px}
:where([data-lg-select-icon]>svg,[data-lg-select-value]>svg){width:100%;height:100%;flex:none}
:where([data-lg-select-value]>svg){width:16px;height:16px}
:where([data-lg-select-trigger][data-placeholder] [data-lg-select-value]){opacity:var(--lg-select-placeholder-opacity,.62)}
:where([data-lg-select-chevron],[data-lg-select-check]){flex:none;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-select-chevron]){width:14px;height:14px;stroke-width:2.4;opacity:.72}
:where([data-lg-select-trigger][data-size=sm] [data-lg-select-chevron]){width:13px;height:13px}
:where([data-lg-select-popup]){width:max-content;min-width:var(--lg-anchor-width,0px);font-size:15px;line-height:20px}
:where([data-lg-select-popup] [data-lg-menu-content]:has(>[data-lg-select-group]:first-child>[data-lg-select-label]:first-child)){padding-block-start:8px}
:where([data-lg-select-label]){padding:6px 14px 4px;font-size:12px;line-height:16px}
:where([data-lg-select-option]){gap:10px;min-height:var(--lg-select-row,36px);padding-block:4px;padding-inline:14px 12px}
:where([data-lg-select-option]>[data-lg-menu-icon]){width:16px;height:16px;opacity:.88}
:where([data-lg-select-option]>[data-lg-menu-label]){display:flex;flex-direction:column;gap:1px}
:where([data-lg-select-option-title]){display:inline-flex;align-items:center;gap:8px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where([data-lg-select-option-title]>svg){width:16px;height:16px;flex:none}
:where([data-lg-select-option]:has([data-lg-menu-subtitle])){min-height:54px;padding-block:7px}
:where([data-lg-select-check]){width:16px;height:16px;stroke-width:2.4}
:where([data-lg-select-popup] [data-lg-menu-separator]){margin:6px 14px}
:where([data-lg-menu-content][data-scroll-top]:not([data-scroll-bottom])){mask-image:linear-gradient(to bottom,transparent,black 24px);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px)}
:where([data-lg-menu-content][data-scroll-bottom]:not([data-scroll-top])){mask-image:linear-gradient(to top,transparent,black 24px);-webkit-mask-image:linear-gradient(to top,transparent,black 24px)}
:where([data-lg-menu-content][data-scroll-top][data-scroll-bottom]){mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent)}
:where([data-lg-scroll-cue]){position:absolute;inset-inline:0;z-index:2;height:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.62;transition:opacity 120ms ease}
:where([data-lg-scroll-cue=up]){top:2px}
:where([data-lg-scroll-cue=down]){bottom:2px}
:where([data-lg-scroll-cue]:hover){opacity:1}
:where([data-lg-scroll-cue]>svg){width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-dialog-overlay]){position:fixed;inset:0;z-index:45;display:grid;place-items:center;padding:16px;box-sizing:border-box}
:where([data-lg-popover]){max-width:calc(100vw - 16px);outline:none;box-sizing:border-box;font:var(--lg-popover-font,400 16px/1.35 -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif)}
:where([data-lg-popover-clip]){border-radius:inherit}
:where([data-lg-popover-scroll]){overflow:auto;overscroll-behavior:contain;border-radius:inherit}
:where([data-lg-popover-content]){overflow:clip;padding:var(--lg-popover-padding,18px);display:flex;flex-direction:column;gap:12px}
:where([data-lg-popover-source]){pointer-events:none;opacity:var(--_lg-source-opacity,0)}
:where([data-lg-popover]){--_lg-dialog-sec:rgb(128 128 128 / .18);--_lg-dialog-sec-hover:rgb(128 128 128 / .25);--_lg-dialog-sec-active:rgb(128 128 128 / .32)}
:where([data-lg-dialog-overlay][data-placement=bottom]){align-items:end;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);padding-bottom:max(16px,env(safe-area-inset-bottom));overflow:hidden}
:where([data-lg-dialog-overlay][data-contained]){position:absolute}
:where([data-lg-dialog-backdrop]){position:absolute;inset:0;z-index:0}
:where([data-lg-dialog-backdrop][data-dim]){background:var(--lg-dialog-backdrop,light-dark(rgb(0 0 0 / .2),rgb(0 0 0 / .48)))}
:where([data-lg-dialog-popup]){
  position:relative;z-index:1;box-sizing:border-box;
  width:min(var(--lg-dialog-width,300px),calc(100% - 8px));max-width:100%;
  outline:none;text-align:start;
  font:var(--lg-dialog-font,400 14.5px/20px -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter Variable",system-ui,sans-serif);
  letter-spacing:-.014em;-webkit-font-smoothing:antialiased;
  --_lg-dialog-sec:rgb(0 0 0 / .09);--_lg-dialog-sec-hover:rgb(0 0 0 / .135);--_lg-dialog-sec-active:rgb(0 0 0 / .17)
}
:where([data-lg-dialog-popup]:is([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone]))){
  --_lg-dialog-sec:rgb(255 255 255 / .14);--_lg-dialog-sec-hover:rgb(255 255 255 / .2);--_lg-dialog-sec-active:rgb(255 255 255 / .24)
}
:where([data-lg-dialog-content]){
  position:relative;z-index:1;box-sizing:border-box;display:flex;flex-direction:column;
  padding:var(--lg-dialog-padding,20px 14px 14px);border-radius:inherit
}
:where([data-lg-scene]){--lg-nav-scheme:light dark}
:where([data-lg-scheme=dark]){--lg-nav-scheme:dark}
:where([data-lg-scheme=light]){--lg-nav-scheme:light}
:where([data-lg-navigation],[data-lg-large-title]){
  color-scheme:var(--lg-nav-scheme,light dark);color:var(--lg-nav-color,CanvasText);box-sizing:border-box;margin:0
}
:where([data-lg-navigation]){
  position:sticky;top:0;z-index:2;display:grid;align-items:center;
  grid-template-columns:minmax(max-content,1fr) minmax(0,auto) minmax(max-content,1fr);
  min-height:calc(52px + env(safe-area-inset-top));padding:env(safe-area-inset-top) 12px 0;
  --lg-collapse:0;--lg-edge-color:var(--lg-nav-background,Canvas)
}
:where([data-lg-navigation])::before{
  content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;
  background:linear-gradient(to bottom,var(--lg-edge-color),var(--lg-edge-color) 50%,transparent);
  opacity:var(--lg-collapse)
}
:where([data-lg-edge=hard])::before{
  /* AppKit 52 pt toolbar over 12 pt bars, at 2x. Match the mean and contrast range. */
  background:var(--lg-hard-edge,light-dark(rgb(220 220 220 / .825),rgb(61 61 61 / .813)));
  border-bottom:1px solid color-mix(in srgb,currentColor 16%,transparent)
}
:where([data-lg-edge=none])::before{display:none}
:where([data-lg-navigation]>h1,[data-lg-inline-title]){
  text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0;
  font:600 17px/1.3 -apple-system,system-ui,sans-serif
}
:where([data-lg-inline-title]){opacity:max(0,calc(2 * var(--lg-collapse) - 1))}
:where([data-lg-nav-leading],[data-lg-nav-trailing]){display:flex;align-items:center;gap:8px;--lg-button-height:44px}
:where([data-lg-nav-trailing]){justify-content:flex-end}
:where([data-lg-large-title]){padding:0 16px 10px;overflow-wrap:anywhere;font:700 34px/1.25 -apple-system,system-ui,sans-serif;letter-spacing:-.03em}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more),(forced-colors:active){
  [data-lg-navigation]:not([data-lg-edge=none])::before{background:Canvas;opacity:1}
}
:where([data-lg-notification]>button):focus-visible{outline:2px solid Highlight;outline-offset:1px}
:where([data-lg-notification]){
  display:flex;align-items:center;gap:8px;box-sizing:border-box;padding:8px 10px 8px 16px;
  min-height:60px;border-radius:20px;font:400 15px/1.35 -apple-system,system-ui,sans-serif
}
[data-lg-notification][data-lg-slides]{animation:none}
[data-lg-notification]>:not([data-lg-canvas]){filter:var(--_lg-soft)}
/* The size of a macOS notification, measured on 27.3. */
@media (hover:hover) and (pointer:fine){
  :where([data-lg-notification]){gap:13.5px;min-height:58px;padding:7px 10px 7px 13.5px;font-size:13px;line-height:17px}
  :where([data-lg-notification])>button{min-width:32px;min-height:32px;border-radius:16px}
}
/* An iPhone's banner and search field, measured on iOS 27.3. */
[data-lg-platform=ios] :where([data-lg-notification])>button{margin-block:-8px}
[data-lg-platform=ios] :where([data-lg-notification]){gap:12px;min-height:66px;padding:8px 14px;font-size:15px;line-height:18px}
[data-lg-platform=ios] :where([data-lg-notification])>span[aria-hidden]{flex:none;width:38px;height:38px;display:grid;place-items:center}
[data-lg-platform=ios] :where([data-lg-notification])>[role=status]{opacity:1;padding-block-end:2px}
[data-lg-platform=ios] :where([data-lg-field=search]){gap:7.5px;padding-inline-start:13px}
[data-lg-platform=ios] :where([data-lg-field=search])>svg{opacity:1}
[data-lg-platform=ios] :where([data-lg-field=search])>input{font-size:17px}
[data-lg-platform=ios] :where([data-lg-field=search])>svg{stroke-width:2.3}
[data-lg-platform=ios][data-lg-scheme=dark] :where([data-lg-field=search])>input::placeholder{opacity:.5}
[data-lg-platform=ios] :where([data-lg-notification])>time{margin-inline-end:3px}
/* Apple's time takes light away from what is behind it, or adds it, so it keeps its color. */
@supports (mix-blend-mode:plus-darker){
  [data-lg-platform=ios] :where([data-lg-notification]:not([data-lg-fallback]))>time{opacity:1;color:#9e9e9e;mix-blend-mode:plus-darker}
  [data-lg-platform=ios] :where([data-lg-notification][data-lg-appearance=dark]:not([data-lg-fallback]))>time{color:#646464;mix-blend-mode:plus-lighter}
}
[data-lg-platform=ios] :where([data-lg-notification]) strong{font-weight:600}
:where([data-lg-notification])>time{align-self:flex-start;margin-block-start:4px;font-size:13px;line-height:16px;opacity:.6;white-space:nowrap}
:where([data-lg-notification])>[role=status]{flex:1;opacity:.85;min-width:0;overflow-wrap:anywhere}
:where([data-lg-notification]) strong{display:block;font-weight:650}
:where([data-lg-notification])>button{
  min-width:44px;min-height:44px;padding:4px;max-width:35%;border:0;border-radius:22px;
  color:inherit;background:none;font:inherit;font-weight:600;cursor:pointer;overflow-wrap:anywhere
}
:where([data-lg-notification])>button:is(:focus-visible,:active){background:color-mix(in srgb,currentColor 14%,transparent)}
@media(hover:hover){
  :where([data-lg-notification])>button:hover{background:color-mix(in srgb,currentColor 12%,transparent)}
}
:where([data-lg-notifications],[data-lg-notifications]>div){display:grid;gap:10px;--lg-button-height:44px}
:where([data-lg-notifications]>div){position:relative}
:where([data-lg-notifications] [data-lg-out]){pointer-events:none}
:where([data-lg-notifications]>div>[data-lg-out]){inset-inline:0}
:where([data-lg-notifications])>[data-lg-button]{justify-self:center}
@media (prefers-contrast:more),(prefers-reduced-transparency:reduce),(forced-colors:active){
  [data-lg-notification]{background:Canvas;color:CanvasText;outline:1px solid CanvasText}
  [data-lg-notification]>[data-lg-canvas]{visibility:hidden}
}
[data-lg-sheet] > [data-lg-dialog-content]{height:100%;padding:0;overflow:hidden;color-scheme:light}
[data-lg-sheet]:is([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone]))>[data-lg-dialog-content]{color-scheme:dark}
/* The overlay's own padding stops at the sheet, which keeps its distance from the edges itself. */
:where([data-lg-dialog-overlay]:has(>[data-lg-sheet])){padding:env(safe-area-inset-top) 0 0}
:where([data-lg-sheet]){box-sizing:border-box;max-width:calc(100% - 2 * var(--lg-sheet-inset,8px));margin-bottom:calc(var(--lg-sheet-inset,8px) - var(--lg-sheet-under,0px))}
[data-lg-sheet-body]:first-child{padding-top:20px}
[data-lg-sheet-body]{overflow:auto;overscroll-behavior:contain;min-height:0;flex:1;padding:0 20px calc(max(20px,env(safe-area-inset-bottom)) + var(--lg-sheet-under,0px))}
[data-lg-grabber]{display:grid;place-items:center;flex:none;height:44px;cursor:ns-resize;touch-action:none;user-select:none;outline-offset:-5px}
[data-lg-grabber]::before{content:"";width:36px;height:5px;border-radius:4px;background:currentColor;opacity:.4}
[data-lg-grabber]:is(:focus-visible,:hover,:active)::before{opacity:1}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){
  [data-lg-sheet]>[data-lg-dialog-content]{background:Canvas;color:CanvasText;outline:1px solid CanvasText}
}
[data-lg-inspector]{box-sizing:border-box;display:flex;flex-direction:column;max-width:100%;min-height:0;padding:16px;gap:12px;border-radius:24px}
[data-lg-inspector][hidden]{display:none}
[data-lg-inspector-body]:last-child{margin-bottom:-16px;padding-bottom:16px}
[data-lg-inspector-heading]{display:flex;align-items:center;justify-content:space-between;gap:8px}
[data-lg-inspector-heading]>h2{font:inherit;font-weight:650;margin:0;overflow-wrap:anywhere}
[data-lg-inspector-heading]>button{border:none;border-radius:50%;background:color-mix(in srgb,currentColor 10%,transparent);color:inherit;font-size:22px;width:36px;height:36px;cursor:pointer}
/* The scroller reaches the panel's edges, so it does not cut a lifted thumb. */
[data-lg-inspector-body]{min-height:0;margin:-12px -16px 0;padding:12px 16px 0;overflow:auto;overscroll-behavior:contain}
[data-lg-split]{width:fit-content;--lg-toolbar-item-size:36px;--lg-toolbar-gap:1px}
[data-lg-split]>:not([data-lg-canvas]){transition:opacity .15s}
[data-lg-split][data-lg-hidden]>:not([data-lg-canvas]){opacity:0}
[data-lg-split]>button:first-of-type{padding-inline:14px 10px}
@media(pointer:coarse){[data-lg-split]{--lg-toolbar-item-size:44px}}
@media(prefers-contrast:more),(prefers-reduced-transparency:reduce),(forced-colors:active){
 [data-lg-inspector]{background:Canvas!important;color:CanvasText!important;outline:1px solid CanvasText}
 [data-lg-inspector]>[data-lg-canvas]{visibility:hidden}
}
[data-lg-sidebar]{border-radius:24px;display:flex;flex-direction:column;box-sizing:border-box;max-width:100%;padding:10px;gap:8px}
[data-lg-sidebar-list]{overflow:auto;overscroll-behavior:contain}
[data-lg-stepper]{border-radius:999px;position:relative;display:inline-flex;align-items:center;vertical-align:middle}
[data-lg-stepper]::after{content:"";position:absolute;inset-inline-start:50%;height:40%;border-inline-start:1px solid currentColor;opacity:.3;pointer-events:none}
:is([data-lg-stepper],[data-lg-sidebar-list])>:is(button,a){
  position:relative;display:flex;align-items:center;box-sizing:border-box;min-width:44px;min-height:44px;
  padding:0;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;touch-action:manipulation;
  user-select:none;text-decoration:none;outline-offset:-3px
}
[data-lg-sidebar-list]>:is(button,a){gap:10px;text-align:start;width:100%;padding:8px 12px;border-radius:14px;overflow-wrap:anywhere}
[data-lg-stepper]>button{justify-content:center;font:500 24px/1 system-ui}
:is([data-lg-stepper],[data-lg-sidebar-list])>button:disabled{opacity:.45;cursor:default}
@media (hover:hover){
  :is([data-lg-stepper],[data-lg-sidebar-list])>:is(button:enabled,a):hover{background:color-mix(in srgb,currentColor 8%,transparent)}
}
[data-lg-sidebar-list]>button[data-lg-preview]{background:color-mix(in srgb,currentColor 22%,transparent)}
@media(prefers-reduced-motion:no-preference){
  [data-lg-sidebar-list]>button{transition:background-color .12s ease-out}
}
[data-lg-sidebar-list]>[aria-current=page]{background:color-mix(in srgb,currentColor 14%,transparent);font-weight:650}
:is([data-lg-stepper],[data-lg-sidebar-list])>:is(button:enabled,a):active{background:color-mix(in srgb,currentColor 24%,transparent)}
/* A pressed half is shaded to its own edges, like UIStepper's (iOS 27.3). */
[data-lg-stepper]>button{border-radius:0}
[data-lg-stepper]>button:first-of-type{border-start-start-radius:999px;border-end-start-radius:999px}
[data-lg-stepper]>button:last-of-type{border-start-end-radius:999px;border-end-end-radius:999px}
[data-lg-stepper]>button:enabled:active{background:color-mix(in srgb,currentColor 8%,transparent)}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more),(forced-colors:active){
  :is([data-lg-stepper],[data-lg-sidebar])>[data-lg-canvas]{visibility:hidden}
  :is([data-lg-stepper],[data-lg-sidebar]){background:Canvas!important;color:CanvasText!important;outline:1px solid CanvasText}
  [data-lg-sidebar-list]>[aria-current=page]{outline:2px solid currentColor}
}
/* An iPhone's plain controls. (Measured on iOS 27.3.) */
[data-lg-scheme=dark] :is([data-lg-stepper=flat],[data-lg-pages=flat],[data-lg-date-picker]){color-scheme:dark}
[data-lg-scheme=light] :is([data-lg-stepper=flat],[data-lg-pages=flat],[data-lg-date-picker]){color-scheme:light}
:where([data-lg-stepper=flat],[data-lg-pages=flat],[data-lg-date-picker]){color:light-dark(#000,#fff)}
[data-lg-stepper=flat]{height:32px;padding-inline-end:1px;background:light-dark(rgb(58 58 66 / .086),rgb(235 235 255 / .078))}
[data-lg-stepper=flat]>button{position:relative;width:46.5px;min-width:46.5px;height:100%;min-height:0}
[data-lg-stepper=flat]>button::before{content:"";position:absolute;inset:-6px 0}
[data-lg-stepper=flat]::after{height:23px;inset-inline-start:46px;border-color:light-dark(rgb(60 60 67 / .29),rgb(235 235 245 / .3));opacity:1}
[data-lg-pages=flat]{min-height:26px;padding:0 10.3px;--lg-page-pitch:17.5px;--lg-page-active:#fff;background:light-dark(rgb(240 240 240 / .59),rgb(49 49 49 / .63));-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}
[data-lg-pages=flat]::before{content:"";position:absolute;inset:-9px 0}
[data-lg-pages=flat]{position:relative}
[data-lg-pages=flat] [data-lg-dot]::after{opacity:.25}
[data-lg-pages=flat] [data-lg-dot][data-selected]::after{opacity:1;transform:none}
[data-lg-raised]{opacity:0!important}
/* Holding it opens the menu, so the hold must not select text. */
:where([data-lg-platform=ios]) :where([data-lg-context-trigger]){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
[data-lg-lift]+[data-lg-menu-popup]{--lg-menu-destructive:light-dark(#e12328,#ff898d)}
[data-lg-date-picker]{display:inline-flex;gap:5.3px;font:400 17px/22px -apple-system,BlinkMacSystemFont,system-ui,sans-serif}
[data-lg-date-picker]>button{
  appearance:none;box-sizing:border-box;height:36px;padding:0 13px;border:0;border-radius:999px;color:inherit;font:inherit;cursor:pointer;
  background:light-dark(rgb(118 118 128 / .12),rgb(118 118 128 / .24));font-variant-numeric:tabular-nums;white-space:nowrap;touch-action:manipulation
}
[data-lg-date-picker]>button[aria-expanded=true]{color:var(--lg-accent,light-dark(#08f,#0091ff))}
[data-lg-date-picker]>button:disabled{opacity:var(--lg-disabled-opacity,.45);cursor:default}
[data-lg-date-panel]{--lg-popover-padding:0;user-select:none;-webkit-user-select:none}
[data-lg-date-panel] [data-lg-popover-content]{gap:0;height:331.5px;box-sizing:border-box}
[data-lg-date-panel=time] [data-lg-popover-content]{height:204px}
[data-lg-date-panel] button{appearance:none;border:0;padding:0;background:none;color:inherit;font:inherit;cursor:pointer;touch-action:manipulation;border-radius:999px}
[data-lg-calendar-head]{flex:none;display:flex;align-items:center;height:64px;padding:6px 0 0;box-sizing:border-box}
[data-lg-calendar-head]>button{display:grid;place-items:center;width:45px;height:44px}
[data-lg-calendar-head]>button:last-child{margin-inline-end:0}
[data-lg-calendar-head] svg{stroke-width:3}
[data-lg-calendar-head]>[data-lg-calendar-title]{display:flex;gap:2px;width:auto;margin-inline-end:auto;padding-inline-start:21.7px;font-weight:600}
[data-lg-calendar-title]>svg{color:var(--lg-accent,light-dark(#08f,#0091ff));stroke-width:3}
[data-lg-calendar-title][aria-expanded=true]{color:var(--lg-accent,light-dark(#08f,#0091ff))}
[dir=rtl] [data-lg-calendar-head] svg{scale:-1 1}
[data-lg-calendar]{
  display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:22px repeat(5,45.7px);place-items:center;height:250.5px;
  padding:0 10.7px;font-size:20px;line-height:24px;font-variant-numeric:tabular-nums
}
[data-lg-calendar][data-weeks="6"]{grid-template-rows:22px repeat(6,38.08px)}
[data-lg-calendar]>abbr{font-size:13px;line-height:18px;font-weight:600;text-transform:uppercase;text-decoration:none;opacity:.45;align-self:end;margin-bottom:-1px}
[data-lg-calendar]>button{width:min(100%,42.6px);aspect-ratio:1;max-height:100%}
[data-lg-calendar]>button[aria-current]{color:var(--lg-accent,light-dark(#08f,#0091ff))}
[data-lg-calendar]>button[aria-pressed=true]{background:var(--lg-accent,light-dark(#08f,#0091ff));color:#fff;font-weight:600}
[data-lg-calendar]>button:disabled{opacity:.3;cursor:default}
[data-lg-date-panel] :is(button,[data-lg-wheel]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:-2px}
[data-lg-wheels]{position:relative;display:flex;justify-content:center;align-items:center;flex:1;margin:0 16px}
[data-lg-wheels]::before{content:"";position:absolute;inset:calc(50% - 17px) 0 auto;height:34px;border-radius:999px;background:light-dark(rgb(118 118 128 / .18),rgb(118 118 128 / .3))}
[data-lg-calendar-head]+[data-lg-wheels]{padding-bottom:10px;box-sizing:border-box}
[data-lg-calendar-head]+[data-lg-wheels]::before{top:calc(50% - 22px)}
[data-lg-wheel]{position:relative;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none;text-align:center;font-size:23.4px;font-variant-numeric:tabular-nums;border-radius:12px;box-sizing:border-box}
[data-lg-wheel]::-webkit-scrollbar{display:none}
[data-lg-wheel-row]{position:absolute;inset-inline:0;white-space:nowrap;cursor:pointer}
[data-lg-edit-menu]{display:inline-flex;align-items:center;height:44px;padding:0 4.2px;box-sizing:border-box;width:max-content;max-width:calc(100vw - 32px);font:400 15px/20px -apple-system,BlinkMacSystemFont,system-ui,sans-serif}
[data-lg-edit-item]{appearance:none;position:relative;height:100%;padding:0 16.3px;border:0;background:none;color:inherit;font:inherit;cursor:pointer;white-space:nowrap;touch-action:manipulation}
[data-lg-edit-item]+[data-lg-edit-item]::before{content:"";position:absolute;inset-inline-start:0;top:13px;height:18px;border-inline-start:1px solid currentColor;opacity:.12}
[data-lg-edit-item]:active{opacity:.4}
[data-lg-edit-item]:disabled{opacity:.3;cursor:default}
@media(prefers-reduced-motion:no-preference){[data-lg-edit-menu]{animation:lg-edit-in .2s ease-out}@keyframes lg-edit-in{from{opacity:0}}}
:where([data-lg-dialog-title]){
  margin:0;padding-inline:8px;font-size:17px;line-height:22px;font-weight:680;letter-spacing:-.022em;text-wrap:balance
}
:where([data-lg-dialog-description]){
  margin:8px 0 0;padding-inline:8px;font-size:14.5px;line-height:20px;font-weight:400;opacity:.84;text-wrap:pretty
}
:where([data-lg-dialog-actions]){
  display:flex;align-items:stretch;gap:10px;margin-top:20px
}
:where([data-lg-dialog-actions][data-direction=vertical]){flex-direction:column;gap:8px}
:where([data-lg-dialog-action]){
  -webkit-appearance:none;appearance:none;flex:1 1 0;min-width:0;min-height:var(--lg-dialog-action-height,42px);
  padding:0 16px;margin:0;border:0;border-radius:999px;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  font-family:inherit;font-size:16px;line-height:20px;font-weight:550;letter-spacing:-.018em;white-space:nowrap;cursor:pointer;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;
  background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec));color:inherit;
  transition:background-color 140ms ease,filter 140ms ease
}
:where([data-lg-dialog-action=primary]){
  background:var(--lg-dialog-action-bg,var(--lg-dialog-primary,#0088ff));color:#fff;font-weight:580
}
:where([data-lg-dialog-action=destructive]){
  background:var(--lg-dialog-action-bg,var(--lg-dialog-destructive,light-dark(#ff3b30,#ff453a)));color:#fff;font-weight:580
}
:where([data-lg-action-sheet]){max-height:100%;display:flex;flex-direction:column;--lg-dialog-padding:10px;--lg-dialog-action-height:48px}
:where([data-lg-action-sheet]>[data-lg-dialog-content]){overflow:auto;overscroll-behavior:contain;gap:7px;text-align:center}
:where([data-lg-action-sheet] [data-lg-dialog-title]){margin:8px 0 4px;font-size:15px}
:where([data-lg-action-sheet] [data-lg-dialog-description]){margin:0 0 8px}
:where([data-lg-sheet-action]){flex:none;white-space:normal;padding-block:10px}
:where([data-lg-sheet-action=destructive]){color:var(--lg-dialog-destructive,light-dark(#d82321,#ff6961));background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec))}
:where([data-lg-sheet-action=cancel]){margin-top:7px;font-weight:680}
@media (hover:hover) and (pointer:fine){
  :where([data-lg-dialog-action=secondary]:hover:not(:disabled)){background:var(--_lg-dialog-sec-hover)}
  :where([data-lg-dialog-action=primary]:hover:not(:disabled),[data-lg-dialog-action=destructive]:hover:not(:disabled)){filter:brightness(1.06)}
}
:where([data-lg-flex],[data-lg-menu-item],[data-lg-dialog-action],[data-lg-toolbar-item],[data-lg-field]>button,[data-lg-notice]>button){--_lg-action-transform:none;transform:var(--_lg-action-transform,none)}
:where([data-lg-dialog-action]:active:not(:disabled)){transition-duration:80ms}
:where([data-lg-dialog-action=secondary]:active:not(:disabled)){background:var(--_lg-dialog-sec-active)}
:where([data-lg-dialog-action]:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-dialog-action]:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
@media (prefers-reduced-motion:reduce){:where([data-lg-dialog-action]){transition:none}}
@media (prefers-contrast:more),(prefers-reduced-transparency:reduce){
  [data-lg-menu-clip],[data-lg-dialog-content]{background:light-dark(white,#171719);color:light-dark(black,white)}
  [data-lg-menu-heading],[data-lg-menu-subtitle],[data-lg-menu-detail],[data-lg-select-value],[data-lg-select-chevron],[data-lg-dialog-description]{opacity:1}
  [data-lg-menu-active]{outline:2px solid currentColor;outline-offset:-2px}
}
@media (forced-colors:active){
  :is([data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup])>[data-lg-canvas]{visibility:hidden}
  [data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup],[data-lg-dialog-action]{background:Canvas;color:CanvasText;border:1px solid CanvasText}
  [data-lg-dialog-action=primary]{background:Highlight;color:HighlightText}
  [data-lg-button][data-lg-hidden]{opacity:0}
  [data-lg-menu-item]:focus{forced-color-adjust:none;background:Highlight;color:HighlightText;outline:none}
  [data-lg-menu-item][aria-disabled=true]{color:GrayText;opacity:1}
  [data-lg-select-value],[data-lg-select-chevron]{opacity:1}
}
:where([data-lg-color-picker]){position:relative;display:inline-block;width:var(--lg-color-wheel-size,240px);height:var(--lg-color-wheel-size,240px);-webkit-tap-highlight-color:transparent}
:where([data-lg-color-picker][data-disabled]){opacity:var(--lg-disabled-opacity,.45);pointer-events:none}
:where([data-lg-color-wheel-colors],[data-lg-color-wheel]){position:absolute;inset:0;border-radius:50%}
:where([data-lg-color-wheel-colors]){background:radial-gradient(closest-side,#fff,rgb(255 255 255 / 0)),conic-gradient(from 90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);box-shadow:0 10px 34px rgb(0 0 0 / .1)}
:where([data-lg-color-wheel]){cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;outline:none}
:where([data-lg-color-wheel]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:4px}
:where([data-lg-color-knob],[data-lg-color-point]){position:absolute;translate:-50% -50%;border-radius:50%;pointer-events:none}
:where([data-lg-color-knob]){width:14px;height:14px;background:var(--lg-color);box-shadow:0 0 0 2px #fff,0 1px 4px rgb(0 0 0 / .3)}
:where([data-lg-color-point]){width:6px;height:6px;background:var(--lg-color);box-shadow:0 0 0 1.5px rgb(255 255 255 / .95),0 0 0 2.5px rgb(0 0 0 / .16)}
/* An iPhone's sizes and colors, measured on iOS 27.3. */
[data-lg-platform=ios][data-lg-behind]{--_lg-colorless:light-dark(#888,#929292)}
[data-lg-platform=ios] :is([data-lg-dialog-popup],[data-lg-popover]){--_lg-colorless:initial}
/* Dark labels turn gray while their button is held. */
[data-lg-platform=ios] [data-lg-button][data-lg-press=held][data-lg-appearance=light]:not([data-lg-prominent])>[data-lg-button-face]{opacity:.6}
[data-lg-platform=ios] [data-lg-tabbar]{--_lg-selection:var(--_lg-colorless,var(--lg-tab-selected-color,var(--lg-accent,#0071e2)))}
[data-lg-platform=ios] [data-lg-tabbar][data-lg-appearance=dark]{--_lg-selection:var(--_lg-colorless,var(--lg-tab-selected-color,var(--lg-accent,#0091ff)))}
[data-lg-platform=ios] [data-lg-veiled]{--_lg-clear-main:rgb(85 85 87 / .129)}
[data-lg-platform=ios] [data-lg-veiled][data-lg-appearance=dark]{--_lg-clear-main:rgb(82 82 88 / .255)}
[data-lg-platform=ios] [data-lg-prominent]{--lg-prominent-tint:var(--lg-accent,#0088ff)}
[data-lg-platform=ios] [data-lg-prominent][data-lg-appearance=dark]{--lg-prominent-tint:var(--lg-accent,#0091ff)}
/* Behind an alert, a sheet or a popover the page loses its accent color, and buttons their contrast. */
:where([data-lg-platform=ios]) :where([data-lg-button][data-lg-colorless]>[data-lg-button-face]){opacity:.26}
:where([data-lg-platform=ios]) :where([data-lg-button][data-lg-colorless=tint]>[data-lg-button-face]){opacity:.35}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup],[data-lg-dialog-popup],[data-lg-dialog-title],[data-lg-dialog-action]){letter-spacing:normal}
@media (prefers-reduced-motion:no-preference){:where([data-lg-platform=ios]) :where([data-lg-button]>[data-lg-button-face]){transition:opacity .2s}}
/* Glass text: the letters themselves show until their glass does, or for good without it. */
:where([data-lg-text]){display:inline-block}
[data-lg-text][data-lg-entered]:not([data-lg-fallback]){-webkit-text-fill-color:transparent}
[data-lg-text][data-lg-fallback]{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
/* A Mac's menu, measured on macOS 27.3: 13 pt text on 24 pt rows, the check before it. */
:where([data-lg-platform=mac]) :where([data-lg-menu-popup]){
  font:var(--lg-menu-font,400 13px/16px -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif);
  --lg-menu-padding:5px;--lg-menu-row:24px;--lg-select-row:24px;--lg-menu-row-radius:8px
}
:where([data-lg-platform=mac]) :where([data-lg-menu-item]){gap:7px;padding:4px 11px 4px 12px}
:where([data-lg-platform=mac] [data-lg-menu-content]:has([aria-checked=true],[data-lg-select-check]))>:where([data-lg-menu-item],[data-lg-select-group]>[data-lg-menu-item],[data-lg-menu-submenu]>[data-lg-menu-item]){padding-inline-start:26px}
:where([data-lg-platform=mac] [data-lg-select-group])>:where([data-lg-menu-item]){padding-inline-start:26px}
:where([data-lg-platform=mac]) :where([data-lg-menu-check],[data-lg-select-check]){position:absolute;inset-inline-start:7px;width:12px;height:12px;stroke-width:3.5}
:where([data-lg-platform=mac]) :where([data-lg-menu-icon]){width:16px;height:16px}
:where([data-lg-platform=mac]) :where([data-lg-menu-chevron]){width:12px;height:12px}
:where([data-lg-platform=mac]) :where([data-lg-menu-subtitle],[data-lg-menu-heading],[data-lg-select-label]){font-size:11px;line-height:14px}
:where([data-lg-platform=mac]) :where([data-lg-menu-item]:has([data-lg-menu-subtitle])){min-height:38px}
:where([data-lg-platform=mac]) :where([data-lg-menu-heading],[data-lg-select-label]){padding:5px 12px 4px}
:where([data-lg-platform=mac]) :where([data-lg-menu-detail]){font-size:13px}
:where([data-lg-platform=mac]) :where([data-lg-menu-separator]){margin:5px 12px}
:where([data-lg-platform=mac]) :where([data-lg-menu-back]){min-height:24px}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup]:not([data-lg-select-popup])){--lg-menu-padding:10px;--lg-menu-row:42px;--lg-menu-row-radius:21px;--lg-menu-destructive:light-dark(#f83337,#ff898d)}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup]:not([data-lg-select-popup]) [data-lg-menu-item]){padding-inline:18px 12px}
:where([data-lg-platform=ios]) :where([data-lg-menu-content]:has([data-lg-menu-check],[aria-checked])>[data-lg-menu-item]){padding-inline-start:35px;gap:13px}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup]:not([data-lg-select-popup]) [data-lg-menu-check]){width:15.5px;height:15.5px;inset-inline-start:10.4px}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup]:not([data-lg-select-popup]) [data-lg-menu-separator]){margin-inline:14px}
:where([data-lg-platform=ios]) :where([data-lg-menu-active]){background:var(--lg-row-tint,color-mix(in srgb,currentColor 11%,transparent))}
:where([data-lg-platform=ios]) :where([data-lg-menu-back]){min-height:42px}
:where([data-lg-platform=ios]) :where([data-lg-menu-back]+[data-lg-menu-separator]){margin-block-end:9px}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup] [data-lg-menu-actions]>[data-lg-menu-item]){padding-inline:1px;gap:3.4px;min-height:56.4px}
:where([data-lg-platform=ios]) :where([data-lg-menu-popup]:not([data-lg-select-popup]) [data-lg-menu-subtitle]){opacity:.46}
:where([data-lg-platform=ios][data-lg-scheme=dark]) :where([data-lg-menu-popup]:not([data-lg-select-popup]) [data-lg-menu-subtitle]){opacity:.6}
[data-lg-menu-content][data-lg-upward]{display:flex;flex-direction:column-reverse}
[data-lg-menu-content][data-lg-upward]>*{flex:none}
:where([data-lg-platform=ios]) :where([data-lg-dialog-overlay]:not([data-placement=bottom])){padding-block:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-bottom))}
:where([data-lg-platform=ios]) :where([data-lg-dialog-popup]:not([data-lg-sheet],[data-lg-action-sheet])){--lg-dialog-width:320px;--lg-dialog-padding:22px 16px 16px;--lg-dialog-action-height:48px}
:where([data-lg-platform=ios]) :where([data-lg-dialog-title],[data-lg-dialog-description]){padding-inline:14px}
[data-lg-platform=ios] :where([data-lg-dialog-popup]:not([data-lg-sheet],[data-lg-action-sheet],[data-lg-appearance=dark]),[data-lg-popover][data-lg-action-sheet]:not([data-lg-appearance=dark])) [data-lg-dialog-action]{--_lg-dialog-sec:light-dark(rgb(0 0 0 / .14),rgb(255 255 255 / .14))}
:where([data-lg-platform=ios]) :where([data-lg-dialog-title]){font-weight:600}
:where([data-lg-platform=ios]) :where([data-lg-dialog-description]){margin-top:5px;font-size:15px;opacity:.49}
:where([data-lg-platform=ios] [data-lg-dialog-popup][data-lg-appearance=dark]) :where([data-lg-dialog-description]){opacity:.42}
:where([data-lg-platform=ios]) :where([data-lg-dialog-actions]){gap:8px;margin-top:19px}
:where([data-lg-platform=ios]) :where([data-lg-dialog-action]){--_lg-r:calc(var(--lg-dialog-action-height,48px) / 2);font-size:17px;font-weight:500}
:where([data-lg-platform=ios]) :where([data-lg-dialog-action=destructive]){color:var(--lg-dialog-destructive,light-dark(#d91d1f,#ff898d));background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec))}
:where([data-lg-popover][data-lg-action-sheet]){--lg-popover-padding:22px 16px 16px}
[data-lg-popover][data-lg-action-sheet][data-lg-appearance=dark]{--_lg-dialog-sec:rgb(255 255 255 / .2);--_lg-dialog-sec-hover:rgb(255 255 255 / .25);--_lg-dialog-sec-active:rgb(255 255 255 / .3)}
:where([data-lg-popover][data-lg-action-sheet]) :where([data-lg-popover-content]){gap:8px;text-align:center}
:where([data-lg-popover][data-lg-action-sheet]) :where([data-lg-dialog-title],[data-lg-dialog-description]){margin:0;text-align:start}
:where([data-lg-popover][data-lg-action-sheet]) :where([data-lg-dialog-title]){font-size:17px;margin-bottom:-3px}
:where([data-lg-popover][data-lg-action-sheet]) :where([data-lg-dialog-title],[data-lg-dialog-description])+:where([data-lg-sheet-action]){margin-top:11px}
:where([data-lg-popover][data-lg-action-sheet]) :where([data-lg-sheet-action]){padding-block:0;min-height:48px;--lg-dialog-action-height:48px}
:where([data-lg-popover][data-lg-action-sheet]) :where([data-lg-sheet-action=cancel]){display:none}
:where([data-lg-platform=ios]) :where([data-lg-sheet]){--_lg-sheet-extra:calc(14px + env(safe-area-inset-top) / 2)}
[data-lg-platform=ios] [data-lg-grabber]{height:28px;place-items:start center;padding-top:5.5px;box-sizing:border-box}
[data-lg-platform=ios] [data-lg-grabber]::before{width:57px;height:4px}
:where([data-lg-platform=ios]) :where([data-lg-switch-track]:not([data-lg-switch-track=on])){background:var(--lg-switch-off,light-dark(rgb(60 60 67 / .3),rgb(235 235 245 / .3)))}
/* Holding a control must not bring up iOS's text magnifier, its Copy menu or a link's preview. */
:where([data-lg-button],[data-lg-segmented],[data-lg-switch],[data-lg-slider],[data-lg-menu-popup],[data-lg-grabber],[data-lg-dialog-action],[data-lg-dialog-title],[data-lg-toolbar],[data-lg-stepper]),:where([data-lg-button],[data-lg-segmented],[data-lg-switch],[data-lg-slider],[data-lg-menu-popup],[data-lg-dialog-action],[data-lg-toolbar],[data-lg-stepper]) :where(:not(input,textarea,[contenteditable],[contenteditable] *)){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
/* An iPhone's segmented control: a solid pill on a plain track, glass only while touched. */
:where([data-lg-segmented][data-lg-solid]){position:relative;isolation:isolate;gap:5px;letter-spacing:-.016em;--lg-segment-height:32px;background:var(--lg-segmented-track,light-dark(rgb(118 118 128 / .12),rgb(118 118 128 / .24)))}
:where([data-lg-solid]:has(>[data-lg-appearance=dark])){color-scheme:dark}
:where([data-lg-solid]:has(>[data-lg-appearance=light])){color-scheme:light}
:where([data-lg-solid]>[data-lg-segment]){position:relative;font:var(--lg-segment-font,500 13px/18px -apple-system,system-ui,sans-serif);color:light-dark(#000,#fff)}
:where([data-lg-solid]>[data-lg-segment][data-selected]){font-weight:600}
:where([data-lg-solid]:has(>[data-lg-held])>[data-lg-segment][data-selected]:not([data-lg-held])){font-weight:500}
:where([data-lg-solid]>[data-lg-held]){font-weight:600}
:where([data-lg-segment-face]){position:absolute;left:0;top:0;border-radius:999px;opacity:0;pointer-events:none;--_lg-r:16px;background:var(--lg-segmented-pill,light-dark(#fff,rgb(235 235 245 / .3)))}
/* After control resets so background:none on buttons cannot erase the fallback. */
:where([data-lg-fallback],[data-lg-group]:not([data-lg-entered]) [data-lg-button]){
  background-color:var(--_lg-fallback-tint,var(--lg-fallback-light,rgb(253 253 253 / .82)));
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4),0 0 0 .5px rgb(0 0 0 / .13),0 7px 5px rgb(0 0 0 / .012);
  -webkit-backdrop-filter:blur(8px) saturate(1.3);backdrop-filter:blur(8px) saturate(1.3)
}
:where([data-lg-fallback][inert]:is([data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup])){
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4)
}
:where([data-lg-fallback]:is([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone])),[data-lg-group][data-lg-appearance=dark]:not([data-lg-entered]) [data-lg-button]){
  background-color:var(--_lg-fallback-tint,var(--lg-fallback-dark,rgb(38 38 38 / .82)));
  box-shadow:inset 0 .5px .5px rgb(255 255 255 / .2),inset 0 -.5px .5px rgb(255 255 255 / .2),0 0 0 .5px rgb(0 0 0 / .25),0 7px 5px rgb(0 0 0 / .012)
}
/* While the page scrolls under it the browser shows the page through it (see "ride" in scene.ts). */
[data-lg-riding]{
  border-radius:var(--_lg-ride-radius)!important;
  -webkit-backdrop-filter:blur(var(--_lg-ride-blur)) saturate(var(--_lg-ride-color))!important;backdrop-filter:blur(var(--_lg-ride-blur)) saturate(var(--_lg-ride-color))!important
}
[data-lg-surface][data-lg-appearance=dark][data-lg-tone=light]:not([data-lg-labels]){color:var(--lg-label-light,#000)!important}
[data-lg-surface][data-lg-appearance=light][data-lg-tone=dark]:not([data-lg-labels]){color:var(--lg-label-dark,#fff)!important}
[data-lg-surface][data-lg-fading]:not([data-lg-labels],[data-lg-lifted]){transition:color ${TONE_FADE_S}s cubic-bezier(.45,0,.55,1)!important}
}
`;

/** Gives the CSS look before the engine draws a surface its corners and color ("initial": none). */
export function dressFallback(
  element: HTMLElement,
  look: { readonly radius?: RadiusSpec | null; readonly tint?: string | null },
): void {
  const { radius, tint } = look;
  const corners =
    radius === "capsule"
      ? "999px"
      : typeof radius === "number"
        ? `${radius}px`
        : radius
          ? radius.map((r) => `${r}px`).join(" ")
          : "initial";
  element.style.setProperty("--_lg-fallback-radius", corners);
  element.style.setProperty("--_lg-fallback-tint", tint || "initial");
}

const injected = new WeakSet<Document>();

export function injectStyles(
  doc: Document | undefined = typeof document === "undefined" ? undefined : document,
): void {
  if (!doc || injected.has(doc)) return;
  const host = doc.head ?? doc.documentElement;
  if (!host) return;
  injected.add(doc);
  // A page made on a server can bring them along, to look right before this code arrives.
  if (host.querySelector?.("style[data-lg-styles]")?.textContent === css) return;
  const style = doc.createElement("style");
  style.setAttribute("data-lg-styles", "");
  style.textContent = css;
  // A layer's priority is fixed where it is first declared. If the page already placed
  // `liquid-glass`, appending keeps that place; otherwise going first makes it the lowest layer.
  if (declaresLayer(doc, "liquid-glass")) host.append(style);
  else host.prepend(style);
}

/** Whether any stylesheet the page can read already declares the named cascade layer. */
function declaresLayer(doc: Document, name: string): boolean {
  const hasStatement = typeof CSSLayerStatementRule !== "undefined";
  const hasBlock = typeof CSSLayerBlockRule !== "undefined";
  if (!hasStatement && !hasBlock) return false;
  const visit = (rules: CSSRuleList): boolean => {
    for (const rule of rules) {
      if (hasStatement && rule instanceof CSSLayerStatementRule && rule.nameList.includes(name))
        return true;
      if (hasBlock && rule instanceof CSSLayerBlockRule && rule.name === name) return true;
    }
    return false;
  };
  for (const sheet of doc.styleSheets) {
    try {
      if (visit(sheet.cssRules)) return true;
    } catch {
      // A cross-origin sheet's rules can't be read; it can't be the page's declaration we need.
    }
  }
  return false;
}
