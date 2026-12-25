import { useCallback, useContext, useMemo, useRef } from "react";
import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind, Radii, Rect, Shape } from "../protocol";
import type { GlassSurfaceHandle, SurfaceOptions } from "../scene/scene";
import type { GroupJoin } from "./hooks";
import {
  GroupContext,
  SceneContext,
  SurfaceContext,
  rectIn,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useSurfaceMotion,
} from "./hooks";

export interface GlassGroupProps extends ComponentPropsWithRef<"div"> {
  /** Default: the scene's material. */
  material?: MaterialKind;
  /** A CSS color laid over the glass. Its alpha is the strength. */
  tint?: string | null;
  /** Light or dark whatever the scene is. Default: the scene's. */
  appearance?: Appearance;
  /** The glass floats above content (a tab bar over a scrolling page). */
  floating?: boolean;
  /**
   * Container spacing in CSS px. Circular neighbours join at about
   * half this distance. Default 7.33.
   */
  spacing?: number;
  /** Draw all members' labels in the glass instead of using native text and icons. Default: false. */
  labelsInGlass?: boolean;
  /** The group's shadow will lift to a floating one (a menu): keep room for it from the start. */
  liftable?: boolean;
  /** Adapt to what is behind this group. Default: the scene's. */
  adaptive?: boolean;
}

/** The merge radius for a spacing: 24 px at the default 7.33. */
const MERGE_PER_SPACING = 24 / 7.33;

/** Fraction of the merge radius remaining as the satellite pieces fold in. */
export const morphScale = new WeakMap<HTMLElement, number>();

// A composited piece is displayed a little behind its spring. The worker needs
// the spring's pose this tick, even when the displayed piece still has scale 0.
export const morphPose = new WeakMap<HTMLElement, { x: number; y: number; scale: number }>();

export function morphRect(element: HTMLElement, host: HTMLElement): Rect {
  const piece = element.closest<HTMLElement>("[data-lg-piece]");
  const pose = piece && morphPose.get(piece);
  if (!piece || !pose || piece.parentElement !== host) return rectIn(element, host);
  const { x, y, scale } = pose;
  const local =
    element.offsetParent === piece
      ? {
          x: element.offsetLeft,
          y: element.offsetTop,
          width: element.offsetWidth,
          height: element.offsetHeight,
        }
      : rectIn(element, piece);
  return {
    x: piece.offsetLeft + x + (piece.offsetWidth * (1 - scale)) / 2 + local.x * scale,
    y: piece.offsetTop + y + (piece.offsetHeight * (1 - scale)) / 2 + local.y * scale,
    width: local.width * scale,
    height: local.height * scale,
  };
}

interface Member {
  readonly id: number;
  readonly element: HTMLElement;
  options: SurfaceOptions;
  readonly layers: Map<string, readonly Shape[]>;
  /** The element's size as last read, replaced only when it changes. */
  size: { readonly width: number; readonly height: number };
  /** Live computed style so ancestor/theme/media-query corner changes are always noticed. */
  style: CSSStyleDeclaration | null;
  radiiKey: string;
  radii: Radii | null;
  /** How far it is held from its own place, to stay on its glass (see `follow`), px. */
  held: Point;
  /** The `translate` that holds it. */
  heldAs: string;
}

/** A member's size now: the same object while it doesn't change. */
function sizeOf(member: Member): Member["size"] {
  const width = member.element.offsetWidth;
  const height = member.element.offsetHeight;
  if (width !== member.size.width || height !== member.size.height) {
    member.size = { width, height };
    member.radii = null;
  }
  return member.size;
}

type Point = { readonly x: number; readonly y: number };

/** Where the group was in its page in a frame, and each member's middle in the group, px. */
interface Places {
  readonly frame: number;
  readonly host: Point;
  readonly at: ReadonlyMap<number, { readonly x: number; readonly y: number }>;
}

/** A member's box in the group where the page puts it, without what holds it to its glass. */
function ownRect(member: Member, host: HTMLElement): Rect {
  const rect = rectIn(member.element, host);
  const { x, y } = member.held;
  return x || y ? { ...rect, x: rect.x - x, y: rect.y - y } : rect;
}

/** Whether two frames have the same members in the same places. */
export const samePlaces = (a: Places["at"], b: Places["at"]): boolean =>
  a.size === b.size &&
  [...a].every(([id, { x, y }]) => {
    const other = b.get(id);
    return other !== undefined && other.x === x && other.y === y;
  });

let nextMember = 0;

/**
 * A group of glass that melts together. Put glass components inside it (a `GlassTabBar` and a
 * round `GlassButton` beside it, a row of buttons): they are drawn as one piece of glass whose
 * parts bridge when they come within `spacing` of each other, as when a pressed button grows
 * towards its neighbour. Lay the members out with CSS; the group is a plain `div`.
 */
export function GlassGroup({
  material,
  tint,
  appearance,
  floating,
  spacing = 7.33,
  labelsInGlass = false,
  liftable,
  adaptive,
  ref,
  children,
  ...props
}: GlassGroupProps) {
  const context = useContext(SceneContext);
  const engine = context?.engine ?? null;
  const scene = context?.scene ?? null;
  const members = useRef(new Map<number, Member>());
  const group = useRef<{ surface: GlassSurfaceHandle | null; element: HTMLElement | null }>({
    surface: null,
    element: null,
  });
  /** How far shapes reached past the group's box last time, rounded up: the canvas's room. */
  const extent = useRef(0);
  /** Where the members are, and were in the frames since the one on screen. */
  const places = useRef(new Map<number, { x: number; y: number }>());
  const trail = useRef<Places[]>([]);
  const container = !("data-lg-morph" in props);
  const reach = () => {
    let overhang = 0;
    let lensHeight = 0;
    for (const member of members.current.values()) {
      overhang = Math.max(overhang, member.options.overhang ?? 0);
      lensHeight = Math.max(lensHeight, member.options.lensHeight ?? 0);
    }
    return { overhang: Math.max(overhang + 2, extent.current), lensHeight };
  };
  /**
   * The look: the group's own, else the first member's that sets one, so a group made by a
   * component (a menu) takes the look its parts were given.
   */
  const look = () => {
    const first = <K extends "material" | "tint" | "appearance" | "specular">(key: K) => {
      for (const member of members.current.values())
        if (member.options[key] !== undefined && member.options[key] !== null)
          return member.options[key];
      return undefined;
    };
    return {
      material: material ?? first("material"),
      tint: tint ?? first("tint") ?? null,
      appearance: appearance ?? first("appearance"),
      specular: first("specular"),
    };
  };
  const {
    ref: surfaceRef,
    surface,
    element,
  } = useGlassSurface({
    body: false,
    ...look(),
    floating,
    liftable,
    adaptive,
    labelsInGlass,
    roomy: container,
    ...reach(),
    radius: undefined,
    smoothing: undefined,
    bleed: undefined,
  });
  group.current = { surface, element };
  const mergedRef = useMergedRef<HTMLDivElement>(surfaceRef, ref);

  const radiiOf = useCallback(
    (member: Member): Radii => {
      const size = sizeOf(member);
      if (!engine) return [0, 0, 0, 0];
      if (member.options.radius !== undefined && member.options.radius !== null) {
        member.radii ??= engine.resolveRadii(member.options.radius, size);
        return member.radii;
      }
      const style = (member.style ??= getComputedStyle(member.element));
      const key = `${style.borderTopLeftRadius}|${style.borderTopRightRadius}|${style.borderBottomRightRadius}|${style.borderBottomLeftRadius}`;
      if (!member.radii || member.radiiKey !== key) {
        member.radiiKey = key;
        member.radii = engine.computedRadii(style, size.width, size.height);
      }
      return member.radii;
    },
    [engine],
  );

  /** Every member's shapes, in the group's px; bodies carry the merge radius. */
  const compose = useCallback((): Shape[] => {
    const host = group.current.element;
    if (!host) return [];
    // A full smooth-min radius inflates the last body even when the other
    // shapes are nearly points. Taper it before those shapes disappear.
    const merge = Math.max(0, spacing) * MERGE_PER_SPACING * (morphScale.get(host) ?? 1);
    const shapes: Shape[] = [];
    const morph = host.hasAttribute("data-lg-morph");
    const container = !morph;
    places.current = new Map();
    for (const member of members.current.values()) {
      // A member another part draws for a while (a menu's button while it morphs) is skipped.
      if (!member.element.isConnected || member.element.hasAttribute("data-lg-hidden")) continue;
      const at = morph ? morphRect(member.element, host) : ownRect(member, host);
      // Morph pieces scale around their centers. Their local press shapes and radii
      // need the same transform as the DOM labels, in the group's coordinate space.
      const scale = morph ? at.width / (member.element.offsetWidth || 1) : 1;
      if (scale <= 0.001) continue;
      places.current.set(member.id, { x: at.x + at.width / 2, y: at.y + at.height / 2 });
      const own = [...member.layers.values()].flat();
      const groupedBody = !member.element.hasAttribute("data-lg-group-shaped");
      if ((member.options.body ?? true) && groupedBody && !own.some((s) => s.role === "body"))
        own.unshift({
          role: "body",
          rect: { x: 0, y: 0, width: at.width / scale, height: at.height / scale },
          radii: radiiOf(member),
          lift: 0,
          magnify: 1,
          alpha: 1,
          merge: 0,
          tint: null,
          light: 0,
        });
      for (const s of own)
        shapes.push({
          ...s,
          // The texture belongs to the whole group, never one pressed member.
          stretchLabels: false,
          containerSpacing: container && groupedBody && s.role === "body" ? Math.max(0, spacing) : undefined,
          taperMerge: morph && groupedBody && s.role === "body",
          ...(s.glow && {
            glow: { ...s.glow, x: s.glow.x * scale + at.x, y: s.glow.y * scale + at.y },
          }),
          rect: {
            x: s.rect.x * scale + at.x,
            y: s.rect.y * scale + at.y,
            width: s.rect.width * scale,
            height: s.rect.height * scale,
          },
          radii:
            scale === 1
              ? s.radii
              : [s.radii[0] * scale, s.radii[1] * scale, s.radii[2] * scale, s.radii[3] * scale],
          // A member that shapes itself (a menu's morph) sets its own melt.
          merge: s.role === "body" && groupedBody ? merge : s.merge,
        });
    }
    // Keep room on the canvas for everything drawn, in steps so it rarely resizes. A member that
    // draws its own shapes (a menu panel) gets room for its whole box, a third more for its
    // overshoot, from its first frame, so the canvas is sized once rather than as it grows.
    let past = 0;
    const w = host.offsetWidth;
    const h = host.offsetHeight;
    for (const member of members.current.values()) {
      if (!member.element.hasAttribute("data-lg-group-shaped")) continue;
      const r = ownRect(member, host);
      const grow = Math.max(r.width, r.height) / 3;
      past = Math.max(
        past,
        -r.x + grow,
        -r.y + grow,
        r.x + r.width - w + grow,
        r.y + r.height - h + grow,
      );
    }
    for (const s of shapes)
      past = Math.max(
        past,
        -s.rect.x,
        -s.rect.y,
        s.rect.x + s.rect.width - w,
        s.rect.y + s.rect.height - h,
      );
    // Melted pieces swell a little past their own boxes.
    const swell = shapes.length > 1 ? merge / 4 : 0;
    const needed = Math.ceil((past + swell + 4) / 32) * 32;
    if (needed > extent.current) {
      extent.current = needed;
      group.current.surface?.update(reach());
    }
    return shapes;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [radiiOf, spacing]);

  /** Keep the picture by its members until the one drawn for them shows. False once it does. */
  const follow = useCallback((): boolean => {
    const host = group.current.element;
    const canvas = host?.firstElementChild;
    // Morph pieces move by their own spring, and iOS times its frames itself.
    if (!scene || scene.controllers || !(canvas instanceof HTMLCanvasElement)) return false;
    if (host!.hasAttribute("data-lg-morph")) return false;
    const { next, shown } = scene.frameOf(host!);
    const here = { x: host!.offsetLeft, y: host!.offsetTop };
    const frames = trail.current;
    if (frames.at(-1)?.frame === next) frames.pop();
    frames.push({ frame: next, host: here, at: places.current });
    while (frames[1] && frames[1].frame <= shown) frames.shift();
    // Only while the picture keeps its size (see `keepRoom`): a canvas that waits for another size
    // is held in place by the scene.
    const seen = shown < 0 || canvas.style.objectFit !== "cover" ? null : frames[0]!;
    // The picture shows the group as it was a frame or two ago. Hold the group and every label to
    // that moment too, so each label stays on its own glass however far apart they move.
    const dpr = devicePixelRatio || 1;
    const whole = (value: number) => Math.round(value * dpr) / dpr;
    const back = seen ? { x: seen.host.x - here.x, y: seen.host.y - here.y } : { x: 0, y: 0 };
    const shift = whole(back.x) || whole(back.y) ? `${whole(back.x)}px ${whole(back.y)}px` : "";
    if (canvas.style.translate !== shift) canvas.style.translate = shift;
    for (const [id, now] of places.current) {
      const was = seen?.at.get(id);
      const x = was ? back.x + was.x - now.x : 0;
      const y = was ? back.y + was.y - now.y : 0;
      const member = members.current.get(id);
      if (!member) continue;
      const placed = `${whole(x)}px ${whole(y)}px`;
      const translate = whole(x) || whole(y) ? placed : "";
      // A `translate` of the app's own is left alone.
      if (member.element.style.translate !== member.heldAs) continue;
      if (translate !== member.heldAs) {
        member.element.style.translate = translate;
        // As the browser writes it, to know it again.
        member.heldAs = member.element.style.translate;
      }
      member.held = { x: whole(x), y: whole(y) };
    }
    // At rest once the picture on screen has the members where they are: then no more frames.
    return shown >= 0 && !(samePlaces(places.current, frames[0]!.at) && !back.x && !back.y);
  }, [scene]);

  // Re-measure members when layout moves or a member updates its own shapes, sleeping when only
  // unrelated shape-only glass elsewhere on the page animates.
  const wake = useSurfaceMotion(
    surface,
    "members",
    () => ({ shapes: compose(), moving: follow() }),
    "layout",
  );

  useIsomorphicLayoutEffect(
    () => (container ? scene?.onShown(() => void (trail.current.length && follow())) : undefined),
    [scene, container, follow],
  );

  const push = useCallback(() => {
    group.current.surface?.setShapes(compose(), "members");
    wake();
  }, [compose, wake]);

  const join = useMemo<GroupJoin>(
    () => ({
      join(memberElement, options) {
        const member: Member = {
          id: (nextMember += 1),
          element: memberElement,
          options,
          layers: new Map(),
          size: { width: 0, height: 0 },
          style: null,
          radiiKey: "",
          radii: null,
          held: { x: 0, y: 0 },
          heldAs: "",
        };
        members.current.set(member.id, member);
        const handle: GlassSurfaceHandle = {
          id: -member.id,
          element: memberElement,
          get size() {
            return sizeOf(member);
          },
          get radii() {
            return radiiOf(member);
          },
          get smoothing() {
            return group.current.surface?.smoothing ?? 1;
          },
          get tone() {
            return group.current.surface?.tone ?? options.appearance ?? "light";
          },
          onTone(listener) {
            return group.current.surface?.onTone(listener) ?? (() => {});
          },
          setShapes(shapes, layer = "default") {
            member.layers.set(layer, shapes);
            push();
          },
          update(next) {
            member.options = { ...member.options, ...next };
            member.radii = null;
            group.current.surface?.update({ ...reach(), ...look() });
            push();
          },
          remove() {
            members.current.delete(member.id);
            if (member.heldAs && member.element.style.translate === member.heldAs)
              member.element.style.translate = "";
            push();
          },
        };
        return handle;
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [push, radiiOf],
  );

  return (
    <div data-lg-group="" {...props} ref={mergedRef}>
      <SurfaceContext value={surface}>
        <GroupContext value={join}>{children}</GroupContext>
      </SurfaceContext>
    </div>
  );
}
