import type { Appearance, BoxShadow, Material, MaterialKind, Rgba } from "../protocol";

/**
 * The glass materials, set to match what NSGlassEffectView shows on macOS 27.3;
 * test/apple-tone.test.ts holds the grays that were measured.
 *
 * How the worker reads these numbers (render/shaders/glass.frag.glsl):
 * - The rim bends what is behind it inward along a circular lens profile (`bezel`, `pull`).
 * - That bent image is sharp on small glass and frosted on large (`sharp`, `frost`).
 * - Regular glass lays a veil of unbent frost over it (`lighten`, `fill`).
 * - The face sets the tone (`lift`, `gain`, `curve`, `saturation`).
 * - Light falls from straight above and below and stays put (`shine`, `sheen`), with a dark line
 *   just outside the edge, strongest on the flanks (`hairline`). Large glass also picks up color
 *   from its surroundings (`bleed`).
 */
export interface MaterialOptions {
  readonly kind: MaterialKind;
  readonly appearance: Appearance;
  /** Border box size, CSS px. */
  readonly width: number;
  readonly height: number;
  readonly tint: Rgba | null;
  /** iPhone glass: it takes a tint differently than a Mac's. */
  readonly touch?: boolean;
  /** 0..1: how dark the page behind a modal panel is, which its glass shows. */
  readonly dim?: number;
  /** 0..1: how far the glass has turned into a solid page, as a tall sheet does. */
  readonly solid?: number;
  /**
   * Glass that floats above the content (menus, dialogs) casts the deeper shadow those cast;
   * "popover" is the closer one of a popover with a tip. "sidebar" is the softer, thicker
   * glass of a sidebar, which casts none. "banner" is a notification: on a Mac a panel's
   * glass however short the bar is, on an iPhone a control's.
   */
  readonly floating?: Floating;
  /** How tinted regular glass is (see `TintAmount`). Default: "default", 0.5. */
  readonly tintAmount?: TintAmount;
  /**
   * 0..1: how far the shadow has moved from resting glass's towards floating glass's, as a
   * button's does while it opens into a menu panel.
   */
  readonly shadowLift?: number;
}

/** Glass above the content, and which shadow it casts. */
export type Floating = boolean | "popover" | "sidebar" | "banner" | "alert";

/**
 * How tinted regular glass is: from 0, "clear" (more of what is behind shows through), to 1,
 * "tinted" (a stronger veil and a flatter face). "default" is 0.5, like the system's own slider.
 * Clear glass only gets hazier with it.
 */
export type TintAmount = number | "clear" | "default" | "tinted";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** A `TintAmount` as a number in 0..1. */
export function tintAmountOf(amount: TintAmount | undefined): number {
  if (amount === "clear") return 0;
  if (amount === "tinted") return 1;
  if (amount === undefined || amount === "default" || !Number.isFinite(amount)) return 0.5;
  return clamp01(amount);
}

/** Frost (Gaussian sigma, CSS px) of clear glass on floating panels, which carry text. */
export const CLEAR_PANEL_FROST = 3;

/** 0 at a control's size (64 px and under), 1 at a panel's (160 px and over). */
export function panelAmount(size: number): number {
  return clamp01((size - 64) / 96);
}

/**
 * The bend at the rim: how deep it runs and how far the very edge looks inward. Clear glass's is
 * measured over ramps, for 12 sizes from 24 to 160: the edge looks 0.648 of the size inward, up
 * to 60.1, over the outer 0.356 of it, up to 20.
 */
function rim(shorter: number, clear: boolean) {
  return {
    bezel: Math.min(20, shorter * (clear ? 0.356 : 0.25)),
    pull: Math.min(clear ? 1.296 : 1, 120.2 / shorter),
    falloff: 0,
  };
}

/**
 * One frost serves every regular surface, whatever its size, so the worker blurs the page once.
 * Small glass uses it only as the veil; large glass refracts it too.
 */
export const FROST = 5;

/** How far apart the veil reads that frost, CSS px. Its four reads make a haze of about 11. */
export const VEIL_SPREAD = 14;

/** Regular glass's edge light: `shine + sheen * face`, so it is brightest on the darkest glass. */
const EDGE = { shine: 0.22, sheen: -0.128 };

/** How far large-glass traits have come in between a control's size and a panel's. */
const ramp = (size: number, from: number, to: number) => clamp01((size - from) / (to - from));

/**
 * The numbers below are measured from NSGlassEffectView on macOS 27.3.
 */
export function resolveMaterial(options: MaterialOptions): Material {
  const { kind, appearance, tint } = options;
  const dark = appearance === "dark";
  const shorter = Math.max(1, Math.min(options.width, options.height));
  const amount = tintAmountOf(options.tintAmount);
  // The slider has two halves that meet at the default.
  const low = clamp01(amount * 2);
  const high = clamp01(amount * 2 - 1);
  const common = { kind, appearance, tint, touch: !!options.touch, dim: clamp01(options.dim ?? 0), solid: clamp01(options.solid ?? 0), crisp: options.touch ? 0.8 : 1 } as const;

  if (kind === "clear") {
    // Up to the default, a narrow haze over the sharp image. Past it a wide one takes over, until
    // fully tinted clear glass shows only the colors behind it.
    const hazy = high > 0;
    return {
      ...common,
      frost: hazy ? FROST : options.floating ? CLEAR_PANEL_FROST : 0,
      ...rim(shorter, true),
      bleed: 0,
      sharp: options.floating ? 0 : hazy ? 0.69 : 1,
      lighten: 0,
      fill: hazy ? 0.93 * (1 - (1 - high) ** 1.5) : 0.62 * low,
      lift: 0.12,
      gain: 0.967,
      curve: 0,
      saturation: 1.06,
      shine: 0.3,
      sheen: 0.43,
      hairline: 0.25,
      hairlineCap: 0.26,
      shadow: null,
    };
  }

  const size = options.floating === "banner" && !options.touch ? Math.max(160, shorter) : shorter;
  const panel = panelAmount(size);
  const lifted = clamp01(options.shadowLift ?? 0);
  // An iPhone's banner is a control's glass, faint shadow included. A Mac's is a panel's.
  const banner = options.floating === "banner";
  const shadow = options.floating && !(banner && options.touch)
    ? floatingShadow(dark, options.floating, !!options.touch)
    : lifted > 0
      ? mixShadow(restingShadow(panel, dark), floatingShadow(dark, true), lifted)
      : restingShadow(panel, dark);
  // A flat fill thickens the face as it is tinted: white on light glass, near black on dark.
  const mac = !options.touch;
  const flat = dark ? 0.5 * high : (mac ? lerp(0.195, 0.21, panel) : 0.2) * low + 0.3 * high;
  // On a Mac's large light glass that white takes less of the color than of the tone.
  const washed = mac && !dark ? lerp(flat, 0.145 * low + 0.355 * high, panel) : flat;
  const black = dark ? (banner ? 0.12 : options.floating ? 0.1251 : lerp(0.1251, 0.116, panel)) : mac ? lerp(0.407, 0.411, panel) : 0.407;
  const white = dark ? 1.121 : lerp(0.995, 1.05, panel);
  if (options.floating === "sidebar") {
    // Measured from UISplitViewController's sidebar on screen, over three grays and four patterns.
    const [base, slope, bend, color] = dark
      ? [0.098, 0.4, 0, 0.566]
      : [0.53, 0.546, 0.268, 0.904];
    return {
      ...common,
      frost: dark ? 10 : 8,
      ...rim(shorter, false),
      bleed: 0,
      sharp: 0,
      lighten: 0,
      fill: 0,
      lift: base * (1 - flat) + (dark ? base : 1) * flat,
      gain: slope * (1 - flat),
      curve: bend,
      saturation: color * (1 - flat),
      ...EDGE,
      hairline: dark ? 0.11 : 0.233,
      hairlineCap: dark ? -3 : -8,
      shadow: null,
    };
  }
  // Dark glass holds bright pages back, large glass more: measured over five grays at 12 sizes.
  const ceiling = lerp(0.603, lerp(0.45, 0.357, low), ramp(size, 63, 104));
  return {
    ...common,
    frost: FROST,
    ...(banner && !options.touch ? { bezel: 20, pull: 60 / (shorter / 2), falloff: 0 } : rim(shorter, false)),
    bleed: clamp01(2 * panel),
    sharp: 1 - ramp(size, 64, 136),
    lighten: lerp(0.675, 0.92, low) * (dark ? -1 : 1),
    fill: 0.5 * low + 0.5 * high,
    lift: black * (1 - flat) + (dark ? black : 1) * flat,
    gain: (white - black) * (1 - flat),
    curve: dark ? 1 - ceiling : 0,
    saturation: (dark ? 1.28 : 1.17) * (1 - washed),
    ...EDGE,
    hairline: dark ? (banner ? 0.22 : lerp(0.11, 0.325, clamp01(2 * panel))) : banner ? 0.27 : lerp(0.233, 0.26, clamp01(2 * panel)),
    hairlineCap: dark ? -3 : -8,
    shadow,
    ...(options.floating === "popover" && { crisp: options.touch ? 1 : 2 }),
    ...(options.touch && (options.floating === true || options.floating === "alert") && { crisp: 1 }),
    ...(!options.touch && options.floating === true && { crisp: 0.75 }),
    // An iPhone's menu blurs wider, in slightly quieter colors. (Measured on iOS 27.3.)
    ...(options.touch && options.floating === true && !common.dim && !common.solid
      ? {
          frost: 9,
          spread: 21,
          saturation: (dark ? 1.2 : 1) * (1 - flat),
          ...(!dark && {
            lift: black * (1 - flat) + flat + 0.01,
            gain: (white - black) * (1 - flat) - 0.022,
          }),
        }
      : null),
    // An iPhone's sheet and alert, over a dimmed page. (Measured on iOS 27.3 over five grays.)
    ...(options.touch && common.dim > 0 && options.floating !== "popover"
      ? dark
        ? options.floating === "alert" && { lift: 0.1255, gain: 0.878 * (1 - flat), curve: 0.504 }
        : options.floating === "alert"
          ? { lift: 0.417 * (1 - flat) + flat, gain: 0.739 * (1 - flat), curve: 0.179 }
          : { lift: 0.402 * (1 - flat) + flat, gain: 0.649 * (1 - flat), curve: 0.05 }
      : null),
  };
}

/** Controls cast a faint, tight shadow; larger glass a softer, wider one. */
function restingShadow(panel: number, dark: boolean): BoxShadow {
  const sigma = lerp(2.2, 15, panel);
  return {
    x: 0,
    y: lerp(7, 8, panel),
    blur: sigma * 2,
    spread: 0,
    color: [0, 0, 0, lerp(0.012, dark ? 0.18 : 0.12, panel)],
  };
}

function mixShadow(a: BoxShadow, b: BoxShadow, t: number): BoxShadow {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    blur: lerp(a.blur, b.blur, t),
    spread: lerp(a.spread, b.spread, t),
    color: [0, 0, 0, lerp(a.color[3], b.color[3], t)],
  };
}

/** An open menu's shadow, a popover's (closer and tighter) or a notification's (lighter). */
function floatingShadow(dark: boolean, floating: Floating, touch = false): BoxShadow {
  if (floating === "banner") return { x: 0, y: 10, blur: 34, spread: 0, color: [0, 0, 0, dark ? 0.185 : 0.135] };
  // An iPhone's shadows are fainter, and the same over any background. (Measured on iOS 27.3.)
  if (touch)
    return floating === "popover"
      ? { x: 0, y: 6, blur: 26, spread: 0, color: [0, 0, 0, dark ? 0.145 : 0.098] }
      : { x: 0, y: 10.5, blur: 34, spread: 0, color: [0, 0, 0, dark ? 0.17 : 0.113] };
  return floating === "popover"
    ? { x: 0, y: 4.5, blur: 16, spread: 0, color: [0, 0, 0, dark ? 0.3 : 0.25] }
    : { x: 0, y: 10.5, blur: 34, spread: 0, color: [0, 0, 0, dark ? 0.245 : 0.215] };
}

/**
 * How far a surface's drawing reaches past its border box: its shadow, and the ring a lifted
 * lens casts. Use it (rounded up) as the surface's bleed so nothing is cut off.
 */
export function materialReach(material: Material, lensHeight = 0): number {
  let reach = 2;
  const shadow = material.shadow;
  if (shadow && shadow.color[3] > 0) {
    const sigma = shadow.blur / 2;
    reach = Math.max(
      reach,
      2.5 * sigma + Math.max(Math.abs(shadow.x), Math.abs(shadow.y)) + Math.max(0, shadow.spread),
    );
  }
  if (lensHeight > 0) {
    const fit = Math.min(1.5, Math.max(0.25, lensHeight / 2 / 42));
    reach = Math.max(reach, 2.5 * 9 * fit + 6 * fit);
  }
  return Math.ceil(reach);
}
