/**
 * What the browser shows through glass while the page scrolls under it (see `ride` in scene.ts):
 * the page behind, blurred and lit as the glass's own picture has it.
 */

import { VEIL_SPREAD } from "../core/material";
import type { Material } from "../protocol";

const SVG = "http://www.w3.org/2000/svg";

/** Only Chromium runs an SVG filter over a live backdrop; the others say they do and show nothing. */
const filters = (): boolean => {
  const { userAgentData } = navigator as { userAgentData?: { brands?: readonly { brand: string }[] } };
  return !!userAgentData?.brands?.some(({ brand }) => brand === "Chromium");
};

const known = new WeakMap<Document, { readonly defs: Element; readonly ids: Map<string, string> }>();

const round = (value: number) => Math.round(value * 100) / 100;

/** How far the image itself is blurred, before any veil (see `transmitted` in glass.frag). */
function hazeOf({ frost, sharp, fill, touch }: Material): number {
  if (frost > 0) return sharp >= 1 ? 0.35 : sharp > 0.5 ? 2.25 * (2 - 2 * sharp) : frost;
  return Math.max(0.35, touch ? 1.46 * Math.min(1, 1.242 * fill) : 1.8 * fill);
}

export function liveBackdrop(doc: Document, material: Material): string {
  const { frost, lighten, fill, gain, saturation } = material;
  const haze = round(hazeOf(material));
  // The picture on top takes the light down by `gain`, color and all.
  const color = `saturate(${round(gain > 0 ? saturation / gain : 1)})`;
  if (frost <= 0 || (lighten === 0 && fill === 0)) return `blur(${haze}px) ${color}`;
  // Light glass keeps what is brighter than its veil, dark glass what is darker.
  if (!filters()) return `blur(${Math.max(haze, 0.7)}px) ${color} brightness(${round(1 + 0.06 * lighten)})`;
  const veil = round(Math.sqrt(frost ** 2 + (material.spread ?? VEIL_SPREAD) ** 2 / 2));
  return `url(#${filterFor(doc, haze, veil, round(lighten), round(fill))}) ${color}`;
}

function filterFor(doc: Document, haze: number, veil: number, lighten: number, fill: number): string {
  let made = known.get(doc);
  if (!made || !made.defs.isConnected) {
    const defs = doc.createElementNS(SVG, "svg");
    defs.setAttribute("data-lg-ignore", "");
    defs.setAttribute("aria-hidden", "true");
    defs.setAttribute("width", "0");
    defs.setAttribute("height", "0");
    defs.style.cssText = "position:absolute;pointer-events:none";
    doc.body.append(defs);
    known.set(doc, (made = { defs, ids: new Map() }));
  }
  const key = [haze, veil, lighten, fill].join("|");
  const had = made.ids.get(key);
  if (had) return had;
  const id = `lg-live-${made.ids.size + 1}`;
  const add = (parent: Element, name: string, attributes: Record<string, string | number>) => {
    const node = doc.createElementNS(SVG, name);
    for (const [attribute, value] of Object.entries(attributes)) node.setAttribute(attribute, String(value));
    parent.append(node);
    return node;
  };
  const filter = add(made.defs, "filter", {
    id,
    x: 0,
    y: 0,
    width: 1,
    height: 1,
    "color-interpolation-filters": "sRGB",
  });
  const mix = (over: string, under: string, share: number, result: string) =>
    add(filter, "feComposite", {
      in: over,
      in2: under,
      operator: "arithmetic",
      k1: 0,
      k2: share,
      k3: round(1 - share),
      k4: 0,
      result,
    });
  add(filter, "feGaussianBlur", { in: "SourceGraphic", stdDeviation: haze, result: "seen" });
  add(filter, "feGaussianBlur", { in: "SourceGraphic", stdDeviation: veil, result: "veil" });
  add(filter, "feBlend", { in: "veil", in2: "seen", mode: lighten > 0 ? "lighten" : "darken", result: "kept" });
  mix("kept", "seen", Math.min(1, Math.abs(lighten)), "lit");
  if (fill > 0) mix("veil", "lit", Math.min(1, fill), "filled");
  made.ids.set(key, id);
  return id;
}
