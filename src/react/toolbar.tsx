import { ActionButton } from "./button";
import { useRef, useState } from "react";
import type { ComponentPropsWithRef, KeyboardEvent, PointerEvent } from "react";
import type { Appearance, MaterialKind, Radii, Rect, Shape } from "../protocol";
import type { PressMachine } from "../motion/press";
import type { RadiusSpec } from "../core/geometry";
import { GlassHighlight } from "./highlight";
import {
  SurfaceContext,
  chain,
  pointIn,
  prefersReducedMotion,
  rectIn,
  useGlassEngine,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useSurfaceMotion,
} from "./hooks";

export interface GlassToolbarProps extends ComponentPropsWithRef<"div"> {
  /**
   * Highlights along the rim that follow the pointer, or the device's tilt where the browser
   * reports it. Default: the scene's.
   */
  specular?: boolean;
  /** Default: the scene's material. */
  material?: MaterialKind;
  /** A CSS color laid over the glass. Its alpha is the strength. */
  tint?: string | null;
  /** Default: "capsule". */
  radius?: RadiusSpec;
  /** The toolbar floats over content (a window's toolbar over a scrolling page). */
  floating?: boolean;
  /** Light or dark whatever the scene is. Default: the scene's. */
  appearance?: Appearance;
  /** Default: "horizontal". */
  orientation?: "horizontal" | "vertical";
}

const itemSelector = "[data-lg-toolbar-item]";
type Point = { readonly x: number; readonly y: number };
const ends = ["pointerup", "pointercancel", "blur"] as const;
const holds = (r: Rect, p: Point) =>
  p.x >= r.x && p.x <= r.x + r.width && p.y >= r.y && p.y <= r.y + r.height;
const unsplit: { shapes: Shape[]; moving: boolean } = { shapes: [], moving: false };
const partSelector = "[data-lg-toolbar-item],[data-lg-toolbar-separator],[data-lg-toolbar-spacer]";

/** The bar's own tools, separators and spacers, in order (not those of a menu or a nested bar). */
function partsOf(bar: HTMLElement): HTMLElement[] {
  return [...bar.querySelectorAll<HTMLElement>(partSelector)].filter(
    (part) => part.closest("[data-lg-toolbar]") === bar && !part.closest("[data-lg-menu-popup]"),
  );
}

/**
 * The toolbar's pieces of glass: one per run of tools between spacers, each as tall as the bar
 * and reaching its padding past the first and last tool of the run.
 */
function clusterRects(bar: HTMLElement, parts: readonly HTMLElement[], vertical: boolean): Rect[] {
  const style = getComputedStyle(bar);
  const start = Number.parseFloat(vertical ? style.paddingTop : style.paddingLeft) || 0;
  const end = Number.parseFloat(vertical ? style.paddingBottom : style.paddingRight) || 0;
  const rects: Rect[] = [];
  let run: Rect[] = [];
  const flush = () => {
    if (run.length === 0) return;
    const from = Math.min(...run.map((r) => (vertical ? r.y : r.x))) - start;
    const to = Math.max(...run.map((r) => (vertical ? r.y + r.height : r.x + r.width))) + end;
    rects.push(
      vertical
        ? { x: 0, y: from, width: bar.offsetWidth, height: to - from }
        : { x: from, y: 0, width: to - from, height: bar.offsetHeight },
    );
    run = [];
  };
  for (const part of parts) {
    if (part.hasAttribute("data-lg-toolbar-spacer")) flush();
    else run.push(rectIn(part, bar));
  }
  flush();
  return rects;
}

function radiiOf(radius: RadiusSpec, rect: Rect): Radii {
  const half = Math.min(rect.width, rect.height) / 2;
  if (radius === "capsule") return [half, half, half, half];
  if (typeof radius === "number") {
    const r = Math.min(radius, half);
    return [r, r, r, r];
  }
  return [
    Math.min(radius[0], half),
    Math.min(radius[1], half),
    Math.min(radius[2], half),
    Math.min(radius[3], half),
  ];
}

/**
 * A row of tools on one piece of glass. A glass pill rests under the tool the pointer is over
 * or pressing, sliding from tool to tool, and concentric with the bar near its ends. Arrow
 * keys, Home and End move focus between the tools.
 */
export function GlassToolbar({
  specular,
  material,
  tint,
  radius = "capsule",
  floating,
  appearance,
  orientation = "horizontal",
  ref,
  children,
  onKeyDown,
  onPointerDown,
  onPointerOver,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: GlassToolbarProps) {
  const {
    ref: surfaceRef,
    surface,
    element,
  } = useGlassSurface({
    specular,
    radius,
    material,
    tint,
    floating,
    appearance,
    body: true,
    labelsInGlass: undefined,
    bleed: undefined,
    overhang: undefined,
    lensHeight: undefined,
  });
  const mergedRef = useMergedRef<HTMLDivElement>(surfaceRef, ref);
  const engine = useGlassEngine();
  /** A mouse press on one of the bar's pieces, and where it began. */
  const press = useRef<{ machine: PressMachine; at: Point } | null>(null);
  const vertical = orientation === "vertical";
  // The bar's own parts when a spacer splits it, else null (one piece): found again only when
  // its tools change, not every frame.
  const split = useRef<HTMLElement[] | null>(null);
  // Spacers split the bar into separate pieces of glass, re-measured whenever the layout may
  // have moved them.
  const wake = useSurfaceMotion(
    surface,
    "clusters",
    (_now, dt, s) => {
      const parts = split.current;
      const held = press.current;
      if (!parts && !held) return unsplit;
      const { width, height } = s.size;
      const rects = parts ? clusterRects(s.element, parts, vertical) : [{ x: 0, y: 0, width, height }];
      const shapes: Shape[] = rects.map((rect) => ({
        role: "body",
        rect,
        radii: parts ? radiiOf(radius, rect) : s.radii,
        lift: 0,
        magnify: 1,
        alpha: 1,
        merge: 0,
        tint: null,
        light: 0,
      }));
      // The whole piece under the pointer swells and lights up; its tools keep their size.
      const index = held ? rects.findIndex((r) => holds(r, held.at)) : -1;
      const piece = rects[index];
      const rest = shapes[index];
      if (!held || !engine || !piece || !rest) return { shapes, moving: false };
      held.machine.size(piece.width, piece.height);
      const frame = held.machine.advance(dt);
      const [body] = engine.pressShapes(frame, rest.radii);
      if (body)
        shapes[index] = {
          ...body,
          stretchLabels: false,
          rect: { ...body.rect, x: body.rect.x + piece.x, y: body.rect.y + piece.y },
          glow: body.glow && { ...body.glow, x: body.glow.x + piece.x, y: body.glow.y + piece.y },
        };
      if (!frame.moving && !held.machine.pressed) press.current = null;
      return { shapes: press.current || parts ? shapes : [], moving: frame.moving };
    },
    "layout",
  );
  useIsomorphicLayoutEffect(() => {
    if (!element) return;
    // A tool that changes size (a label that changes) moves the runs after it.
    const resized = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => wake()) : null;
    const find = () => {
      const all = partsOf(element);
      split.current = all.some((part) => part.hasAttribute("data-lg-toolbar-spacer")) ? all : null;
      if (!resized) return;
      resized.disconnect();
      for (const part of split.current ?? []) resized.observe(part);
    };
    find();
    const changed = new MutationObserver(() => {
      find();
      wake();
    });
    changed.observe(element, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "data-lg-toolbar",
        "data-lg-toolbar-item",
        "data-lg-toolbar-separator",
        "data-lg-toolbar-spacer",
        "data-lg-menu-popup",
      ],
    });
    wake();
    return () => {
      changed.disconnect();
      resized?.disconnect();
      split.current = null;
    };
  }, [element, wake]);
  const [hovered, setHovered] = useState<HTMLElement | null>(null);
  const [focused, setFocused] = useState<HTMLElement | null>(null);

  const itemOf = (target: EventTarget | null): HTMLElement | null => {
    if (!(target instanceof Element) || !element) return null;
    const item = target.closest<HTMLElement>(itemSelector);
    return item && element.contains(item) && !item.matches(":disabled") ? item : null;
  };

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.defaultPrevented) return;
    if (!engine || !element || !itemOf(event.target)) return;
    const at = pointIn(event, element);
    const parts = split.current;
    const { offsetWidth: width, offsetHeight: height } = element;
    const piece = parts
      ? clusterRects(element, parts, vertical).find((rect) => holds(rect, at))
      : { x: 0, y: 0, width, height };
    if (!piece) return;
    const within = (point: Point) => ({ x: point.x - piece.x, y: point.y - piece.y });
    const machine = engine.createPressMachine({ reducedMotion: prefersReducedMotion });
    machine.size(piece.width, piece.height);
    machine.press(within(at), true, false);
    press.current = { machine, at };
    const view = element.ownerDocument.defaultView;
    const move = (e: globalThis.PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      machine.move(within(pointIn(e, element)));
      wake();
    };
    const up = (e: Event) => {
      if (e.type !== "blur" && (e as globalThis.PointerEvent).pointerId !== event.pointerId) return;
      view?.removeEventListener("pointermove", move, true);
      for (const type of ends) view?.removeEventListener(type, up, true);
      machine.release();
      wake();
    };
    view?.addEventListener("pointermove", move, true);
    for (const type of ends) view?.addEventListener(type, up, true);
    wake();
  };

  const keyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || !element) return;
    const items = [...element.querySelectorAll<HTMLElement>(itemSelector)].filter(
      (item) => !item.matches(":disabled"),
    );
    const current = items.findIndex((item) => item === document.activeElement);
    if (current < 0) return;
    const forward = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    const back = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const rtl = orientation === "horizontal" && getComputedStyle(element).direction === "rtl";
    let next: number;
    if (event.key === forward) next = current + (rtl ? -1 : 1);
    else if (event.key === back) next = current + (rtl ? 1 : -1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    items[(next + items.length) % items.length]?.focus();
  };

  return (
    <div
      role="toolbar"
      aria-orientation={orientation}
      data-lg-toolbar=""
      data-orientation={orientation}
      {...props}
      ref={mergedRef}
      onKeyDown={chain(keyDown, onKeyDown)}
      onPointerDown={chain(pointerDown, onPointerDown)}
      onPointerOver={chain((event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen")
          setHovered(itemOf(event.target));
      }, onPointerOver)}
      onPointerLeave={chain(() => setHovered(null), onPointerLeave)}
      onFocus={chain((event: { target: EventTarget }) => {
        const item = itemOf(event.target);
        setFocused(item && item.matches(":focus-visible") ? item : null);
      }, onFocus)}
      onBlur={chain(() => setFocused(null), onBlur)}
    >
      <SurfaceContext value={surface}>
        <GlassHighlight target={hovered ?? focused} />
        {children}
      </SurfaceContext>
    </div>
  );
}

export interface GlassToolbarButtonProps extends ComponentPropsWithRef<"button"> {}

/** One tool: a real button, usually holding an icon (give it an `aria-label`). */
export function GlassToolbarButton({ type = "button", ...props }: GlassToolbarButtonProps) {
  return <ActionButton type={type} data-lg-toolbar-item="" {...props} />;
}

/** A thin rule between groups of tools. */
export function GlassToolbarSeparator(props: ComponentPropsWithRef<"span">) {
  return <span role="separator" data-lg-toolbar-separator="" {...props} />;
}

export interface GlassToolbarSpacerProps extends Omit<ComponentPropsWithRef<"span">, "children"> {
  /**
   * "flexible" fills the room the bar has (give the bar a width); "fixed" keeps a standard gap.
   * Either way the tools on each side become separate pieces of glass. Default: "flexible".
   */
  sizing?: "fixed" | "flexible";
}

/** Splits the toolbar into separate pieces of glass, with space between them. */
export function GlassToolbarSpacer({ sizing = "flexible", ...props }: GlassToolbarSpacerProps) {
  return <span aria-hidden="true" data-lg-toolbar-spacer="" data-sizing={sizing} {...props} />;
}
