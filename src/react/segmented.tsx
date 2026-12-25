import { useGlassHaptic } from "./haptics";
import { useCallback, useContext, useMemo, useRef, useState } from "react";
import type {
  ComponentPropsWithRef,
  MouseEvent,
  PointerEvent,
  RefObject,
} from "react";
import type { Appearance, MaterialKind, Rect, Rgba } from "../protocol";
import type { RadiusSpec } from "../core/geometry";
import type { LensLayout, LensMachine } from "../motion/lens";
import { tabAt } from "../motion/selection";
import type { BarFold } from "./tabbar-fold";
import { SegmentedContext, moveSegmentFocus, segmentSelector, type SegmentedState } from "./segmented-context";
import { TouchSegmented } from "./segmented-touch";
import {
  SurfaceContext,
  captureDrag,
  chain,
  macLike,
  pointIn,
  prefersReducedMotion,
  rectIn,
  useClickGuard,
  useControllable,
  useDragPad,
  useGlassEngine,
  useGlassScene,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useRecheck,
  useSurfaceMotion,
} from "./hooks";


export interface GlassSegmentedProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue" | "role"
> {
  /** The selected segment, if you keep it yourself. */
  value?: string | null;
  /** The segment selected at first. */
  defaultValue?: string | null;
  /** Called with the segment that was picked. */
  onValueChange?: (value: string) => void;
  /** Tabs (`tablist`/`tab`) or a choice (`radiogroup`/`radio`). Default: "tabs". */
  kind?: "tabs" | "radio";
  /** Dims it and ignores input. Default: false. */
  disabled?: boolean;
  /**
   * Highlights along the rim that follow the pointer, or the device's tilt where the browser
   * reports it. Default: the scene's.
   */
  specular?: boolean;
  /** Default: the scene's material. */
  material?: MaterialKind;
  /** A CSS color laid over the glass. Its alpha is the strength. */
  tint?: string | null;
  /** The bar's corners. Default: "capsule". */
  radius?: RadiusSpec;
  /** The pill's corners. Default: the bar's less the pill's inset, concentric with the bar. */
  segmentRadius?: RadiusSpec;
  /**
   * Draw labels in the glass instead of using native text and icons, so the lifted lens
   * magnifies and bends them at its rim. Default: true.
   */
  labelsInGlass?: boolean;
  /** How far the glass may draw outside the element, in pixels. Default: room for its shadow. */
  bleed?: number;
  /**
   * The bar casts a floating shadow and uses the tab bar's lens motion. Default: false.
   */
  floating?: boolean;
  /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
  appearance?: Appearance;
  /** With `kind="radio"`, submit the value in forms under this name. */
  name?: string;
}

// Here rather than from core/, which the React entry loads only with the engine.
const contains = (r: Rect, x: number, y: number): boolean =>
  x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height;

/**
 * A segmented control or tab bar. The selected segment sits on a glass pill; pressing lifts it
 * into a magnifying lens that can be dragged between segments, stretching the bar at its ends,
 * and settles on the nearest segment. Keyboard: arrows, Home and End move and select.
 *
 * On an iPhone it is Apple's there: a solid pill on a plain track, glass only while touched. Give
 * it a material, tint or radius, or make it floating, for a bar of glass.
 */
export function GlassSegmented({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  ...props
}: GlassSegmentedProps) {
  const scene = useGlassScene();
  // Held here, so it outlives a change of platform.
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, (next) => {
    if (next !== null) onValueChange?.(next);
  });
  const solid =
    scene !== null &&
    !macLike(scene) &&
    !props.floating &&
    [props.material, props.tint, props.radius, props.segmentRadius].every((v) => v == null);
  const Control = solid ? TouchSegmented : SegmentedBar;
  return <Control {...props} value={value} onValueChange={setValue} />;
}

/** @internal The bar of glass, which tab bars are made of too. */
export function SegmentedBar({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  kind = "tabs",
  disabled = false,
  specular,
  material,
  tint,
  radius = "capsule",
  segmentRadius,
  labelsInGlass = true,
  bleed,
  floating = false,
  appearance,
  name,
  ref,
  children,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onKeyDown,
  fold,
  ...props
}: GlassSegmentedProps & {
  /** @internal The tab bar's minimize motion, which reshapes the glass while it is set. */
  fold?: RefObject<BarFold | null>;
}) {
  const scene = useGlassScene();
  const tabBar = "data-lg-tabbar" in props;
  const engine = useGlassEngine();
  const feedback = useGlassHaptic();
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, (next) => {
    if (next !== null) {
      onValueChange?.(next);
      feedback?.("selection");
    }
  });
  const [lensHeight, setLensHeight] = useState(0);
  const [overhang, setOverhang] = useState(0);
  // A regular tab bar has a panel's shadow, but follows nearby controls as the page scrolls.
  const floatingControl = floating && (material ?? scene?.material) === "regular";
  const {
    ref: surfaceRef,
    surface,
    element: bar,
  } = useGlassSurface({
    specular,
    radius,
    material,
    tint,
    labelsInGlass,
    bleed,
    lensHeight,
    overhang,
    body: true,
    floating: floating && !floatingControl,
    appearance,
    steady: !!fold,
  });
  const mergedRef = useMergedRef<HTMLDivElement>(surfaceRef, ref);
  const selectionColor = useRef<Rgba | undefined>(undefined);
  const profileRef = useRef(floating);
  const machineRef = useRef<LensMachine | null>(null);
  const layoutRef = useRef<{ layout: LensLayout; values: string[] } | null>(null);
  /** Each segment's resting pill, as the lens has them. */
  const slots = useRef<readonly Rect[]>([]);
  const fallbackIndex = useRef<number | null>(null);
  const pointer = useRef<number | null>(null);
  const hovered = useRef<number | null>(null);
  const clickGuard = useClickGuard();
  const valueRef = useRef(value);
  useIsomorphicLayoutEffect(() => {
    valueRef.current = value;
  }, [value]);

  // Still, the lens sleeps until input, a new layout or new props wake it.
  const wake = useSurfaceMotion(
    surface,
    "lens",
    (now, dt) => {
      const machine = machineRef.current;
      const layout = layoutRef.current?.layout;
      if (!machine || !layout || !engine) return { shapes: [], moving: false };
      const frame = machine.advance(dt, now);
      const shapes = engine.lensShapes(frame, {
        bar: radius,
        segment: segmentRadius ?? null,
        restBar: layout.bar,
        tabBar,
        selectionColor: selectionColor.current,
      });
      const folded = fold?.current?.(shapes, layout.bar, slots.current, now, dt);
      return folded
        ? { shapes: folded.shapes, moving: folded.moving || frame.moving }
        : { shapes, moving: frame.moving };
    },
    "still",
  );

  const measure = useCallback((): { layout: LensLayout; values: string[] } | null => {
    if (!bar) return null;
    const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)].filter(
      (item) => item.closest("[data-lg-segmented]") === bar,
    );
    const measured = {
      layout: {
        bar: { x: 0, y: 0, width: bar.offsetWidth, height: bar.offsetHeight },
        segments: items.map((item) => rectIn(item, bar)),
        disabled: items.map((item) => item.disabled),
        dpr: window.devicePixelRatio || 1,
      },
      values: items.map((item) => item.dataset.value ?? ""),
    };
    layoutRef.current = measured;
    return measured;
  }, [bar]);

  /** Re-measure and hand the machine its layout, creating it once the engine has loaded. */
  const relayout = useCallback(() => {
    const measured = measure();
    if (!measured || !engine || !bar) return null;
    const index = Math.max(0, measured.values.indexOf(valueRef.current ?? ""));
    selectionColor.current = engine.resolveColor("var(--_lg-selection, #0091ff)", bar) ?? undefined;
    // The pill reaches past its column, up to four points from the bar's end. Hit testing
    // splits the overlap.
    const over = tabBar
      ? Math.max(4, (Number.parseFloat(getComputedStyle(bar).paddingInlineStart) || 8) - 4)
      : 0;
    const layout = tabBar
      ? {
          ...measured.layout,
          segments: measured.layout.segments.map((r) => ({
            ...r,
            x: r.x - over,
            width: r.width + over * 2,
          })),
        }
      : measured.layout;
    const changedColumns =
      tabBar && (slots.current.length === 1) !== (layout.segments.length === 1);
    slots.current = layout.segments;
    if (!machineRef.current || profileRef.current !== floating) {
      profileRef.current = floating;
      machineRef.current = engine.createLensMachine(layout, index, {
        reducedMotion: prefersReducedMotion,
        profile: floating ? "tabBar" : "segmented",
      });
    } else {
      machineRef.current.layout(layout);
      // Changing between one and many columns remaps the same selection. Discard
      // any unfinished travel in the old coordinate space, even for the first tab.
      if (changedColumns) machineRef.current.select(index, false);
      else if (valueRef.current !== null && index !== machineRef.current.selected)
        machineRef.current.select(index, !fold?.current);
    }
    const room = engine.lensRoom(layout, floating ? "tabBar" : "segmented");
    setLensHeight(room.lensHeight);
    setOverhang(room.overhang);
    wake();
    return machineRef.current;
  }, [bar, measure, wake, engine, floating, fold, tabBar]);

  // Layout: on mount, on resize of the bar or any segment, and when segments come and go.
  useIsomorphicLayoutEffect(() => {
    if (!bar) return;
    relayout();
    const resize =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => relayout()) : null;
    const observeAll = () => {
      if (!resize) return;
      resize.disconnect();
      resize.observe(bar);
      for (const item of bar.querySelectorAll(segmentSelector)) resize.observe(item);
    };
    observeAll();
    const mutations = new MutationObserver(() => {
      observeAll();
      relayout();
    });
    mutations.observe(bar, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled", "data-value"],
    });
    const colors = new MutationObserver(() => {
      if (!engine) return;
      const next = engine.resolveColor("var(--_lg-selection, #0091ff)", bar) ?? undefined;
      if (String(next) === String(selectionColor.current)) return;
      selectionColor.current = next;
      wake();
    });
    colors.observe(bar, { attributes: true, attributeFilter: ["style", "class", "data-lg-tone"] });
    // The color is often set further up, on the scene or the page.
    for (let up = bar.parentElement; up; up = up.parentElement)
      colors.observe(up, { attributes: true, attributeFilter: ["style", "class", "data-lg-behind"] });
    return () => {
      colors.disconnect();
      resize?.disconnect();
      mutations.disconnect();
    };
  }, [bar, relayout, engine, wake]);

  // The selection from outside (a click, the keyboard, a controlled value).
  useIsomorphicLayoutEffect(() => {
    const machine = machineRef.current;
    const values = layoutRef.current?.values;
    if (!machine || !values) return;
    const index = values.indexOf(value ?? "");
    if (index >= 0 && index !== machine.selected) {
      machine.select(index);
      wake();
    }
  }, [value, wake]);

  const recheck = useRecheck(() => {
    const machine = machineRef.current;
    const index = layoutRef.current?.values.indexOf(value ?? "") ?? -1;
    if (!machine || machine.touching || index < 0 || index === machine.selected) return;
    machine.select(index);
    wake();
  });
  const commitIndex = (index: number) => {
    const next = layoutRef.current?.values[index];
    if (next === undefined) return;
    setValue(next);
    recheck();
  };

  /** The segment whose column of the bar holds a point, or -1. */
  const segmentUnder = (point: { x: number; y: number }): number => {
    const layout = layoutRef.current?.layout;
    if (!layout) return -1;
    return layout.segments.findIndex((r) =>
      contains({ ...r, y: 0, height: layout.bar.height }, point.x, point.y),
    );
  };

  /** The segment under a point, or the nearest one along the bar; null for a disabled one. */
  const segmentAt = (point: { x: number; y: number }): number | null => {
    const layout = layoutRef.current?.layout;
    if (!layout || layout.segments.length === 0) return null;
    let index = segmentUnder(point);
    if (index < 0) {
      let best = Infinity;
      layout.segments.forEach((r, i) => {
        const d = Math.abs(r.x + r.width / 2 - point.x);
        if (d < best) {
          best = d;
          index = i;
        }
      });
    }
    return layout.disabled?.[index] ? null : index;
  };

  const press = (point: { x: number; y: number }): boolean => {
    if (disabled) return false;
    const machine = relayout();
    const index = machine && tabBar ? tabAt(slots.current, point.x) : segmentAt(point);
    if (index === null || index < 0 || layoutRef.current?.layout.disabled?.[index]) return false;
    // Keep capture usable while the renderer loads or glass is unavailable.
    if (!machine) {
      fallbackIndex.current = index;
      return true;
    }
    machine.press(index, point);
    wake();
    return true;
  };
  /** The faint pill under a hovering mouse: only on the segment actually under it. */
  const hover = (index: number | null) => {
    if (hovered.current === index) return;
    hovered.current = index;
    machineRef.current?.hover(index);
    wake();
  };
  const move = (point: { x: number; y: number }) => {
    if (fallbackIndex.current !== null) {
      fallbackIndex.current = segmentAt(point) ?? -1;
      return;
    }
    machineRef.current?.move(point);
    wake();
  };
  const release = (commit: boolean) => {
    const machine = machineRef.current;
    const index = fallbackIndex.current ?? machine?.release(commit);
    fallbackIndex.current = null;
    if (index === undefined) return;
    if (commit) {
      commitIndex(index);
      clickGuard.mark();
    }
    wake();
  };

  useIsomorphicLayoutEffect(() => {
    const machine = machineRef.current;
    if (!disabled) return;
    fallbackIndex.current = null;
    pointer.current = null;
    if (!machine?.touching) return;
    machine.release(false);
    wake();
  }, [disabled, wake]);

  const padded = useDragPad(scene, bar, {
    down: press, move,
    up(commit, point) {
      if (commit && point) move(point);
      release(commit);
    },
  }, !disabled);

  const select = useCallback((next: string) => setValue(next), [setValue]);
  const context = useMemo<SegmentedState>(
    () => ({ value, kind, disabled, select, consumeClick: clickGuard.consume }),
    [value, kind, disabled, select, clickGuard],
  );

  // Roving focus: with no segment selected, the first enabled one takes the tab stop.
  useIsomorphicLayoutEffect(() => {
    if (!bar) return;
    const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)];
    if (items.some((item) => item.tabIndex === 0)) return;
    const first = items.find((item) => !item.disabled);
    if (first) first.tabIndex = 0;
  });

  return (
    <>
      <div
        {...props}
        ref={mergedRef}
        role={kind === "radio" ? "radiogroup" : "tablist"}
        aria-orientation="horizontal"
        aria-disabled={disabled || undefined}
        data-lg-segmented=""
        data-lg-native-labels={!labelsInGlass || undefined}
        onKeyDown={chain((event) => moveSegmentFocus(event, bar, setValue), onKeyDown)}
        onPointerDown={chain((event: PointerEvent<HTMLDivElement>) => {
          // Touches on iOS go to the 120 Hz pad laid over the bar.
          if (event.defaultPrevented || event.isPrimary === false || event.button !== 0 || !bar) return;
          // The same pointer pressing again means its release was lost.
          if (pointer.current !== null && pointer.current !== event.pointerId) return;
          if (padded && event.pointerType === "touch") return;
          hover(null);
          if (!press(pointIn(event, bar))) return;
          pointer.current = event.pointerId;
          captureDrag(bar, event.pointerId);
        }, onPointerDown)}
        onPointerMove={chain((event: PointerEvent<HTMLDivElement>) => {
          if (!bar) return;
          if (event.pointerId === pointer.current) move(pointIn(event, bar));
          else if (
            !floating &&
            event.pointerType === "mouse" &&
            pointer.current === null &&
            !disabled
          ) {
            const index = segmentUnder(pointIn(event, bar));
            hover(index < 0 ? null : index);
          }
        }, onPointerMove)}
        onPointerLeave={chain(() => hover(null), onPointerLeave)}
        onPointerUp={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.pointerId !== pointer.current) return;
          if (bar) move(pointIn(event, bar));
          pointer.current = null;
          release(true);
        }, onPointerUp)}
        onPointerCancel={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.pointerId !== pointer.current) return;
          pointer.current = null;
          if (!event.isTrusted) clickGuard.mark();
          // The system took the pointer: what was dragged so far still counts.
          release(event.isTrusted && !!machineRef.current?.dragging);
        }, onPointerCancel)}
        onLostPointerCapture={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.pointerId !== pointer.current) return;
          pointer.current = null;
          release(event.isTrusted && !!machineRef.current?.dragging);
        }, onLostPointerCapture)}
      >
        <SurfaceContext value={surface}>
          <SegmentedContext value={context}>{children}</SegmentedContext>
        </SurfaceContext>
      </div>
      {kind === "radio" && name !== undefined && (
        <input type="hidden" name={name} value={value ?? ""} />
      )}
    </>
  );
}

export interface GlassSegmentedItemProps extends Omit<
  ComponentPropsWithRef<"button">,
  "value" | "role"
> {
  /** What `onValueChange` is called with. */
  value: string;
}

/** One segment: a real button, a `tab` or a `radio` by the control's kind. */
export function GlassSegmentedItem({
  value,
  disabled,
  onClick,
  children,
  ...props
}: GlassSegmentedItemProps) {
  const context = useContext(SegmentedContext);
  if (!context) throw new Error("GlassSegmentedItem must be inside a GlassSegmented.");
  const selected = context.value === value;
  const off = disabled || context.disabled;
  return (
    <button
      {...props}
      type="button"
      role={context.kind === "radio" ? "radio" : "tab"}
      aria-selected={context.kind === "tabs" ? selected : undefined}
      aria-checked={context.kind === "radio" ? selected : undefined}
      tabIndex={selected ? 0 : -1}
      disabled={off}
      data-lg-segment=""
      data-value={value}
      data-selected={selected || undefined}
      onClick={chain((event: MouseEvent<HTMLButtonElement>) => {
        // A pointer press already chose through the lens; keyboard and assistive clicks land here.
        if (context.consumeClick()) return;
        if (!event.defaultPrevented) context.select(value);
      }, onClick)}
    >
      {children}
    </button>
  );
}
