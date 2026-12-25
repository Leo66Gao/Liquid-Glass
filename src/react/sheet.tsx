import { useGlassHaptic } from "./haptics";
import { useRef, useState } from "react";
import { createSpring, springSet, springTo, stepSpring } from "../core/spring";
import { GlassDialogPopup, SHEET, useDialog, type GlassDialogPopupProps } from "./dialog";
import { captureDrag, macLike, prefersReducedMotion, runMotion, useControllable, useGlassScene, useIsomorphicLayoutEffect } from "./hooks";

export { GlassDialog as GlassSheet, GlassDialogTrigger as GlassSheetTrigger,
  GlassDialogTitle as GlassSheetTitle, GlassDialogClose as GlassSheetClose } from "./dialog";

export interface GlassSheetPopupProps extends Omit<GlassDialogPopupProps, "placement"> {
  /** Fractions of available height, from smallest to largest. */
  detents?: readonly number[];
  /** The height it is at, one of `detents`, if you keep it yourself. */
  detent?: number;
  /** The height it opens at, one of `detents`. */
  defaultDetent?: number;
  /** Called with the height it was dragged to. */
  onDetentChange?: (height: number) => void;
  /** What a screen reader calls the handle. Default: "Sheet height". */
  resizeLabel?: string;
}

const defaults = [0.5, 1];
export function sheetStops(values: readonly number[]) {
  const valid = [...new Set(values.filter(x => x > 0 && x <= 1))].sort((a,b) => a-b);
  return valid.length ? valid : defaults;
}
export function nearestStop(stops: readonly number[], value: number) {
  return stops.reduce((a,b) => Math.abs(b-value) < Math.abs(a-value) ? b : a);
}

/** A resizable modal. Only the handle captures a drag, leaving its contents scrollable. */
export function GlassSheetPopup({
  detents = defaults, detent, defaultDetent, onDetentChange, resizeLabel = "Sheet height",
  width = 540, radius: ownRadius, lowerRadius: ownLower, children, style, ...props
}: GlassSheetPopupProps) {
  const dialog = useDialog("GlassSheetPopup");
  const scene = useGlassScene();
  // An iPhone's follows the corners of its screen at the bottom.
  const ios = !macLike(scene);
  const radius = ownRadius ?? (ios ? 37 : 30);
  const lowerRadius = ownLower ?? (ios && ownRadius === undefined ? 53 : radius);
  const stops = sheetStops(detents);
  const feedback = useGlassHaptic();
  const [value, choose] = useControllable(detent, defaultDetent ?? stops[0], next => {
    onDetentChange?.(next);
    feedback?.("detent");
  });
  const selected = nearestStop(stops, value);
  const [height, setHeight] = useState(selected);
  const [held, setHeld] = useState(false);
  const motion = useRef(createSpring(selected));
  const grab = useRef<{ id: number; y: number; start: number; available: number } | null>(null);
  useIsomorphicLayoutEffect(() => {
    const state = motion.current;
    if (dialog.open && held) return;
    if (!dialog.open || prefersReducedMotion()) {
      grab.current = null;
      setHeld(false);
      springSet(state, selected);
      setHeight(selected);
      return;
    }
    if (state.value === selected) return;
    springTo(state, selected, SHEET);
    let last = performance.now();
    return runMotion(scene, now => {
      const moving = stepSpring(state, Math.max(0, now-last)/1000);
      last = now;
      setHeight(Math.min(stops[stops.length-1], Math.max(stops[0], state.value)));
      return moving;
    }, true);
  }, [selected, held, dialog.open, scene, stops[0], stops[stops.length-1]]);
  const position = (y: number) => {
    const g = grab.current!;
    return Math.max(stops[0], Math.min(stops[stops.length-1], g.start + (g.y-y)/g.available));
  };
  const cancel = (e: React.PointerEvent) => {
    if (grab.current?.id !== e.pointerId) return;
    grab.current = null;
    setHeld(false);
  };
  // Eight points from the edges at the smallest stop, closing up evenly until a full sheet meets them.
  const full = stops[stops.length-1] === 1 && stops.length > 1
    ? Math.max(0, Math.min(1, (height-stops[0])/(1-stops[0]))) : 0;
  return <GlassDialogPopup {...props} placement="bottom" width={width} radius={radius} lowerRadius={lowerRadius}
    data-lg-sheet="" style={{ ...style, "--lg-sheet-inset": 8*(1-full)+"px",
      // A full sheet runs its lower corners off the edge.
      "--lg-sheet-under": lowerRadius*full+"px", height: `calc(${height*100}% + var(--lg-sheet-under) + ${1-full} * var(--_lg-sheet-extra,0px))`, } as React.CSSProperties} solid={Math.max(0, 2 * height - 1)}>
    {stops.length > 1 && <div role="slider" aria-label={resizeLabel} tabIndex={0}
      aria-orientation="vertical" aria-valuemin={stops[0]*100} aria-valuemax={stops[stops.length-1]*100}
      aria-valuenow={height*100} aria-valuetext={Math.round(height*100)+"%"} data-lg-grabber=""
      onKeyDown={e => {
        const i = stops.indexOf(selected);
        const next: Record<string,number> = { ArrowUp:i+1, ArrowDown:i-1, Home:0, End:stops.length-1 };
        if (!Object.hasOwn(next,e.key)) return;
        e.preventDefault();
        choose(stops[next[e.key]] ?? selected);
      }}
      onPointerDown={e => {
        if (e.button !== 0 || !e.isPrimary || grab.current) return;
        const panel = e.currentTarget.closest<HTMLElement>("[data-lg-sheet]");
        if (!panel?.offsetHeight) return;
        captureDrag(e.currentTarget,e.pointerId);
        grab.current = { id:e.pointerId, y:e.clientY, start:height, available:panel.parentElement!.clientHeight };
        springSet(motion.current,height);
        setHeld(true);
      }}
      onPointerMove={e => {
        if (grab.current?.id !== e.pointerId) return;
        const next = position(e.clientY);
        springSet(motion.current,next);
        setHeight(next);
      }}
      onPointerUp={e => {
        if (grab.current?.id !== e.pointerId) return;
        choose(nearestStop(stops,position(e.clientY)));
        cancel(e);
      }}
      onPointerCancel={cancel} onLostPointerCapture={cancel}
    />}
    <div data-lg-sheet-body="">{children}</div>
  </GlassDialogPopup>;
}
