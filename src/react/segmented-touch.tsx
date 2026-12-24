import { useCallback, useMemo, useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { LensLayout, LensMachine } from "../motion/lens";
import type { Rect } from "../protocol";
import { useGlassHaptic } from "./haptics";
import { seenAtRest,
  captureDrag,
  chain,
  pointIn,
  prefersReducedMotion,
  rectIn,
  useClickGuard,
  useDragPad,
  useGlassEngine,
  useGlassScene,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useRecheck,
  useSurfaceMotion,
} from "./hooks";
import {
  SegmentedContext,
  moveSegmentFocus,
  segmentSelector,
  type SegmentedState,
} from "./segmented-context";
import type { GlassSegmentedProps } from "./segmented";

/** Seconds in which the solid pill clears into the lens, and comes back. (Filmed on iOS 27.3.) */
const CLEAR = 0.065;
const RETURN = 0.085;

/**
 * The iPhone's segmented control: a solid pill on a plain track. Only while it is touched does the
 * pill turn into a clear lens, larger than the track, that the finger drags between segments.
 * (Filmed on iOS 27.3: the lens is 24 px longer and 16 px taller than the pill.)
 */
export function TouchSegmented({
  value,
  onValueChange,
  kind = "tabs",
  disabled = false,
  appearance,
  name,
  ref,
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onKeyDown,
  ...props
}: Omit<GlassSegmentedProps, "defaultValue"> & { value: string | null }) {
  const scene = useGlassScene();
  const engine = useGlassEngine();
  const feedback = useGlassHaptic();
  const [bar, setBar] = useState<HTMLDivElement | null>(null);
  const barRef = useMergedRef<HTMLDivElement>(setBar, ref);
  const face = useRef<HTMLSpanElement | null>(null);
  const [room, setRoom] = useState({ lensHeight: 48, overhang: 46 });
  const { ref: stageRef, surface } = useGlassSurface({
    radius: "capsule",
    material: "clear",
    tint: null,
    appearance,
    body: false,
    lensHeight: room.lensHeight,
    overhang: room.overhang,
  });
  const machineRef = useRef<LensMachine | null>(null);
  const layoutRef = useRef<{ layout: LensLayout; values: string[] } | null>(null);
  const pointer = useRef<number | null>(null);
  const clickGuard = useClickGuard();
  const drawn = useRef<Rect | null>(null);
  const solid = useRef(1);
  const held = useRef<HTMLElement | null>(null);
  const valueRef = useRef(value);
  useIsomorphicLayoutEffect(() => {
    valueRef.current = value;
  }, [value]);

  const choose = useCallback(
    (next: string) => {
      if (next === valueRef.current) return;
      onValueChange?.(next);
      feedback?.("selection");
    },
    [onValueChange, feedback],
  );

  const wake = useSurfaceMotion(
    surface,
    "lens",
    (now, dt) => {
      const machine = machineRef.current;
      if (!machine || !engine) return { shapes: [], moving: false };
      const frame = machine.advance(dt, now);
      // The page is a frame ahead of the glass, so the pill follows where that was.
      const lens = frame.moving && drawn.current ? drawn.current : frame.lens;
      drawn.current = frame.lens;
      const rest = frame.raised ? 0 : 1;
      if (prefersReducedMotion()) solid.current = rest;
      else solid.current += (rest - solid.current) * (1 - Math.exp(-dt / (rest ? RETURN : CLEAR)));
      if (Math.abs(rest - solid.current) < 0.004) solid.current = rest;
      // The label under the finger is the bold one.
      const under = machine.touching
        ? (bar?.querySelectorAll<HTMLElement>(segmentSelector)[frame.highlighted] ?? null)
        : null;
      if (held.current !== under) {
        held.current?.removeAttribute("data-lg-held");
        under?.setAttribute("data-lg-held", "");
        held.current = under;
      }
      const pill = face.current;
      if (pill) {
        pill.style.width = `${lens.width}px`;
        pill.style.height = `${lens.height}px`;
        pill.style.setProperty("--_lg-r", `${lens.height / 2}px`);
        pill.style.translate = `${lens.x}px ${lens.y}px`;
        pill.style.opacity = valueRef.current === null ? "0" : String(solid.current);
      }
      seenAtRest(scene, bar, [], !frame.moving && solid.current === 1 && lens.width > 0);
      return { shapes: engine.liftedShapes(frame), moving: frame.moving || solid.current !== rest };
    },
    "still",
  );

  const relayout = useCallback(() => {
    if (!bar || !engine) return null;
    const items = [...bar.querySelectorAll<HTMLButtonElement>(segmentSelector)].filter(
      (item) => item.closest("[data-lg-segmented]") === bar,
    );
    const layout: LensLayout = {
      bar: { x: 0, y: 0, width: bar.offsetWidth, height: bar.offsetHeight },
      segments: items.map((item) => rectIn(item, bar)),
      disabled: items.map((item) => item.disabled),
      dpr: window.devicePixelRatio || 1,
    };
    const values = items.map((item) => item.dataset.value ?? "");
    layoutRef.current = { layout, values };
    const index = Math.max(0, values.indexOf(valueRef.current ?? ""));
    if (!machineRef.current)
      machineRef.current = engine.createLensMachine(layout, index, {
        reducedMotion: prefersReducedMotion,
        profile: "segmented",
      });
    else machineRef.current.layout(layout);
    const next = engine.lensRoom(layout, "segmented");
    setRoom((was) =>
      was.lensHeight === next.lensHeight && was.overhang === next.overhang ? was : next,
    );
    wake();
    return machineRef.current;
  }, [bar, engine, wake]);

  useIsomorphicLayoutEffect(() => {
    if (!bar) return;
    relayout();
    if (typeof ResizeObserver === "undefined") return;
    const resize = new ResizeObserver(() => relayout());
    const observe = () => {
      resize.disconnect();
      resize.observe(bar);
      for (const item of bar.querySelectorAll(segmentSelector)) resize.observe(item);
    };
    observe();
    const mutations = new MutationObserver(() => {
      observe();
      relayout();
    });
    mutations.observe(bar, { childList: true, subtree: true, attributeFilter: ["disabled", "data-value"] });
    return () => {
      resize.disconnect();
      mutations.disconnect();
    };
  }, [bar, relayout]);

  // The selection from outside: a click, the keyboard, a controlled value.
  useIsomorphicLayoutEffect(() => {
    const machine = machineRef.current;
    const index = layoutRef.current?.values.indexOf(value ?? "") ?? -1;
    if (machine && index >= 0 && index !== machine.selected) machine.select(index);
    wake();
  }, [value, wake]);

  const recheck = useRecheck(() => {
    const machine = machineRef.current;
    const index = layoutRef.current?.values.indexOf(value ?? "") ?? -1;
    if (!machine || machine.touching || index < 0 || index === machine.selected) return;
    machine.select(index);
    wake();
  });
  const press = (point: { x: number; y: number }): boolean => {
    const machine = disabled ? null : relayout();
    const layout = layoutRef.current?.layout;
    if (!machine || !layout) return false;
    const index = nearest(layout, point.x);
    if (index < 0 || layout.disabled?.[index]) return false;
    machine.press(index, point);
    wake();
    return true;
  };
  const move = (point: { x: number; y: number }) => {
    machineRef.current?.move(point);
    wake();
  };
  const release = (commit: boolean) => {
    const machine = machineRef.current;
    if (!machine?.touching) return;
    const next = layoutRef.current?.values[machine.release(commit)];
    if (commit) {
      if (next !== undefined) {
        choose(next);
        recheck();
      }
      clickGuard.mark();
    }
    wake();
  };

  useIsomorphicLayoutEffect(() => {
    if (!disabled || !machineRef.current?.touching) return;
    pointer.current = null;
    machineRef.current.release(false);
    wake();
  }, [disabled, wake]);

  const padded = useDragPad(
    scene,
    bar,
    {
      down: press,
      move,
      up(commit, point) {
        if (commit && point) move(point);
        release(commit);
      },
    },
    !disabled,
  );

  const context = useMemo<SegmentedState>(
    () => ({ value, kind, disabled, select: choose, consumeClick: clickGuard.consume }),
    [value, kind, disabled, choose, clickGuard],
  );

  useIsomorphicLayoutEffect(() => {
    const items = [...(bar?.querySelectorAll<HTMLButtonElement>(segmentSelector) ?? [])];
    if (items.some((item) => item.tabIndex === 0)) return;
    const first = items.find((item) => !item.disabled);
    if (first) first.tabIndex = 0;
  });

  const end = (commit: boolean) => (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== pointer.current) return;
    if (commit && bar) move(pointIn(event, bar));
    pointer.current = null;
    // When the system takes the pointer, what was dragged so far still counts.
    release(commit || (event.isTrusted && !!machineRef.current?.dragging));
  };

  return (
    <>
      <div
        {...props}
        ref={barRef}
        role={kind === "radio" ? "radiogroup" : "tablist"}
        aria-orientation="horizontal"
        aria-disabled={disabled || undefined}
        data-lg-segmented=""
        data-lg-solid=""
        onKeyDown={chain((event) => moveSegmentFocus(event, bar, choose), onKeyDown)}
        onPointerDown={chain((event: PointerEvent<HTMLDivElement>) => {
          if (event.defaultPrevented || event.isPrimary === false || event.button !== 0) return;
          if (!bar || (pointer.current !== null && pointer.current !== event.pointerId) || (padded && event.pointerType === "touch")) return;
          if (!press(pointIn(event, bar))) return;
          pointer.current = event.pointerId;
          captureDrag(bar, event.pointerId);
        }, onPointerDown)}
        onPointerMove={chain((event: PointerEvent<HTMLDivElement>) => {
          if (bar && event.pointerId === pointer.current) move(pointIn(event, bar));
        }, onPointerMove)}
        onPointerUp={chain(end(true), onPointerUp)}
        onPointerCancel={chain(end(false), onPointerCancel)}
        onLostPointerCapture={chain(end(false), onLostPointerCapture)}
      >
        <span ref={face} aria-hidden="true" data-lg-segment-face="" />
        <SegmentedContext value={context}>{children}</SegmentedContext>
        <span ref={stageRef} aria-hidden="true" data-lg-thumb-stage="" />
      </div>
      {kind === "radio" && name !== undefined && (
        <input type="hidden" name={name} value={value ?? ""} />
      )}
    </>
  );
}

function nearest(layout: LensLayout, x: number): number {
  let best = -1;
  let gap = Infinity;
  layout.segments.forEach((r, i) => {
    const d = Math.abs(r.x + r.width / 2 - x);
    if (d < gap) [best, gap] = [i, d];
  });
  return best;
}
