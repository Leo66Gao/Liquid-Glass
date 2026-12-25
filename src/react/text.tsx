import { useRef, type ComponentPropsWithRef, type ElementType } from "react";
import { shape } from "../motion/shape";
import type { Appearance, MaterialKind, Outline } from "../protocol";
import { useGlassSurface, useIsomorphicLayoutEffect, useMergedRef } from "./hooks";

export interface GlassTextOwnProps {
  /** The element type to render. Default: "span". */
  as?: ElementType;
  /** What it says, in the element's own font. Best large and heavy, such as a clock. */
  children: string;
  /** Default: "clear". */
  material?: MaterialKind;
  /** CSS color laid over the glass; its alpha is the strength. */
  tint?: string | null;
  /** Light or dark glass whatever the scene's appearance. */
  appearance?: Appearance;
  /** Adapt to what is behind. Default: the scene's `adaptive`. */
  adaptive?: boolean;
}

export type GlassTextProps = GlassTextOwnProps & Omit<ComponentPropsWithRef<"span">, keyof GlassTextOwnProps>;

let made = 0;

/** The text of `element` as it is laid out, drawn as coverage. Null where it can't be measured. */
function trace(element: HTMLElement): Outline | null {
  const box = element.getBoundingClientRect();
  const scale = element.offsetWidth ? box.width / element.offsetWidth : 0;
  if (!scale) return null;
  const style = getComputedStyle(element);
  const size = Number.parseFloat(style.fontSize);
  const pad = Math.ceil(size * 0.12);
  // Two texels to a px are enough for the largest text, more help small.
  const detail = Math.min(3, Math.max(2, 240 / size));
  const width = element.offsetWidth + 2 * pad;
  const height = element.offsetHeight + 2 * pad;
  const columns = Math.min(2048, Math.ceil(width * detail));
  const rows = Math.min(2048, Math.ceil(height * detail));
  const canvas = document.createElement("canvas");
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.setTransform(columns / width, 0, 0, rows / height, 0, 0);
  context.font = `${style.fontStyle} ${style.fontWeight} ${size}px ${style.fontFamily}`;
  const ascent = context.measureText("0").fontBoundingBoxAscent;
  const range = document.createRange();
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    let at = 0;
    // One character at a time, where the page put it: spacing and kerning come with it.
    for (const letter of node.data) {
      range.setStart(node, at);
      at += letter.length;
      range.setEnd(node, at);
      const place = range.getBoundingClientRect();
      if (place.width && letter.trim())
        context.fillText(letter, (place.left - box.left) / scale + pad, (place.top - box.top) / scale + pad + ascent);
    }
  }
  const { data } = context.getImageData(0, 0, columns, rows);
  const alpha = new Uint8Array(columns * rows);
  for (let i = 0; i < alpha.length; i += 1) alpha[i] = data[i * 4 + 3]!;
  return { id: (made += 1), rect: { x: -pad, y: -pad, width, height }, columns, rows, alpha };
}

/** Text made of glass, like the clock on an iPhone's Lock Screen. It is still text to read, select and find. */
export function GlassText({ as: Tag = "span", material = "clear", tint, appearance, adaptive, ref, children, ...props }: GlassTextProps) {
  const node = useRef<HTMLElement>(null);
  const { ref: surfaceRef, surface } = useGlassSurface({
    material, tint, appearance, adaptive, radius: 0, body: true, overhang: undefined, lensHeight: undefined,
  });
  const merged = useMergedRef<HTMLElement>(surfaceRef, node, ref as React.Ref<HTMLElement>);
  useIsomorphicLayoutEffect(() => {
    const element = node.current;
    if (!surface || !element) return;
    let live = true;
    const draw = () => {
      const outline = live ? trace(element) : null;
      if (outline) surface.setShapes([{ ...shape("body", outline.rect, [0, 0, 0, 0]), outline }], "text");
    };
    draw();
    let first = true;
    const resized = new ResizeObserver(() => {
      if (!first) draw();
      first = false;
    });
    resized.observe(element);
    if (document.fonts?.status === "loading") void document.fonts.ready.then(draw);
    return () => {
      live = false;
      resized.disconnect();
    };
  }, [surface, children, props.style, props.className]);
  return <Tag {...props} ref={merged} data-lg-text="">{children}</Tag>;
}
