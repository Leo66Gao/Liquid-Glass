import type { ComponentPropsWithRef, RefObject } from "react";
import type { Floating } from "../core/material";
import type { Appearance, MaterialKind, Radii, Rect, Shape } from "../protocol";
import {
  macLike,
  pressBodies,
  rectIn,
  SurfaceContext,
  useGlassScene,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useSurfaceMotion,
} from "./hooks";

export interface GlassCalloutProps extends ComponentPropsWithRef<"div"> {
  /**
   * The element the tip points at: the tip sits on whichever edge faces its centre, across from
   * it. Without one, or with its centre inside the callout, there is no tip.
   */
  pointAt?: Element | null;
  /** Corner radius, px. Default: 22. */
  radius?: number;
  /** Default: the scene's material. */
  material?: MaterialKind;
  /** CSS color mixed into the panel and its tip. */
  tint?: string | null;
  /** Light or dark glass whatever the scene's appearance. */
  appearance?: Appearance;
  /** Adapt to what is behind this callout. Default: the scene's. */
  adaptive?: boolean;
}

/** How far the tip stands off the edge, and how wide it is. */
const reach = 11;
const width = 10;

/** The tip's box in the callout's px, on the edge facing `target`, or null if none faces it. */
export function tipRect(size: { width: number; height: number }, radius: number, target: Rect) {
  const x = target.x + target.width / 2;
  const y = target.y + target.height / 2;
  // How far past each edge the centre is, outwards; the edge it is furthest past faces it.
  const past = [-y, x - size.width, y - size.height, -x];
  const most = Math.max(...past);
  if (most <= 0) return null;
  const side = past.indexOf(most);
  const along = side % 2 === 0 ? size.width : size.height;
  // Clear of the corners, where the tip would sit on the curve.
  const at = Math.min(Math.max(side % 2 === 0 ? x : y, radius), along - radius) - width / 2;
  if (side === 0) return { x: at, y: -reach, width, height: reach + 1 };
  if (side === 2) return { x: at, y: size.height - 1, width, height: reach + 1 };
  if (side === 1) return { x: size.width - 1, y: at, width: reach + 1, height: width };
  return { x: -reach, y: at, width: reach + 1, height: width };
}

/**
 * An iPhone's tip is a sharp one with straight sides: a square on its corner, centered on the
 * panel's edge. Half its diagonal, how round its point is and how softly it leaves the edge, px.
 * (Measured on iOS 27.3.)
 */
const POINT = { half: 13.7, round: 2.7, merge: 4 };

/** The iPhone's tip where `tipRect` put a Mac's. */
export function pointRect(size: { width: number; height: number }, tip: Rect): Rect {
  const { half } = POINT;
  const beside = tip.width > tip.height;
  const x = beside ? (tip.x < 0 ? 0 : size.width) : tip.x + tip.width / 2;
  const y = beside ? tip.y + tip.height / 2 : tip.y < 0 ? 0 : size.height;
  return { x: x - half, y: y - half, width: 2 * half, height: 2 * half };
}

/** The panel and its tip in one field, so the rim runs continuously around both. */
export function calloutShapes(
  size: { width: number; height: number },
  radii: Radii,
  tip: Rect | null,
  ios = false,
): Shape[] {
  const body: Shape = {
    role: "body",
    rect: { x: 0, y: 0, width: size.width, height: size.height },
    radii,
    lift: 0,
    magnify: 1,
    alpha: 1,
    merge: 18,
    tint: null,
    light: 0,
  };
  if (tip && ios) {
    const panel = { ...body, merge: POINT.merge };
    const r = -POINT.round;
    return [panel, { ...panel, rect: pointRect(size, tip), radii: [r, r, r, r] }];
  }
  return tip ? [body, { ...body, rect: tip, radii: [5, 5, 5, 5] }] : [body];
}

/**
 * A floating panel of glass with a tip that points at what it came from (a popover's trigger).
 * The tip is part of the same glass, so the rim runs on around it. Give it its own scroller
 * inside: glass that scrolls its content moves its canvas out of the panel.
 */
export function GlassCallout({
  pointAt,
  radius = 22,
  material,
  tint,
  appearance,
  adaptive,
  ref,
  children,
  ...rest
}: GlassCalloutProps) {
  const { merged, surface } = useCalloutSurface({
    pointAt,
    radius,
    material,
    tint,
    appearance,
    adaptive,
    ref,
  });
  return (
    <div {...rest} data-lg-callout="" ref={merged} style={{ borderRadius: radius, ...rest.style }}>
      <SurfaceContext value={surface}>{children}</SurfaceContext>
    </div>
  );
}

export function useCalloutSurface({
  pointAt,
  radius = 22,
  material,
  tint,
  appearance,
  adaptive,
  ref,
  held,
  floating = "popover",
}: GlassCalloutProps & {
  floating?: Floating;
  /** Shapes a popover draws while it opens or closes, in place of the resting ones. */
  held?: RefObject<Shape[] | null>;
}) {
  const {
    ref: surfaceRef,
    element,
    surface,
  } = useGlassSurface({
    radius,
    floating,
    appearance,
    material,
    tint,
    adaptive,
    overhang: reach + 3,
  });
  const merged = useMergedRef<HTMLDivElement>(surfaceRef, ref);
  const scene = useGlassScene();
  const ios = !macLike(scene);
  useIsomorphicLayoutEffect(() => scene?.requestFrame(), [scene, pointAt]);

  // The tip is placed again each frame the layout may have moved, so it follows the panel as it
  // moves, flips and scales in; otherwise it stays where it is.
  // Without a tip the default surface body suffices. A replacing popover
  // can then drive its own shapes without a second, stationary rectangle.
  useSurfaceMotion(
    pointAt ? surface : null,
    "callout",
    (_now, _dt, s) => {
      if (held?.current) return { shapes: held.current, moving: true };
      if (!pointAt?.isConnected || !element)
        return { shapes: calloutShapes(s.size, s.radii, null), moving: false };
      // In the panel's own px, whatever scale it opens at. The press is in the trigger's.
      const target = rectIn(pointAt, element);
      const pressed = pressBodies.get(pointAt);
      const by = pressed && (pointAt as HTMLElement).offsetWidth ? target.width / (pointAt as HTMLElement).offsetWidth : 1;
      const tip = tipRect(
        s.size,
        radius,
        pressed
          ? {
              x: target.x + pressed.x * by,
              y: target.y + pressed.y * by,
              width: pressed.width * by,
              height: pressed.height * by,
            }
          : target,
      );
      return { shapes: calloutShapes(s.size, s.radii, tip, ios), moving: false };
    },
    "layout",
    { anchor: pointAt },
  );

  return { merged, surface };
}
