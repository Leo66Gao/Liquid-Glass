import { useGlassHaptic } from "./haptics";
import { useMemo, useRef, useState } from "react";
import type { ComponentPropsWithRef, CSSProperties, KeyboardEvent } from "react";
import type { Appearance, MaterialKind } from "../protocol";
// Pure value math with no imports: the thumb and fill are placed before the engine loads.
import { defaultStep, lastStop, snapValue, valueAt, valueFraction } from "../motion/range";
import type { SliderRange } from "../motion/range";
import { forecast, lookAhead } from "../scene/ios/forecast";
import { placeThumb, sliderFill, thumbTransform, useThumbStage } from "./thumb-stage";
import {
  captureDrag,
  fitFace,
  seenAtRest,
  pointIn,
  prefersReducedMotion,
  rectIn,
  useControllable,
  useDragPad,
  useGlassEngine,
  macLike,
  useGlassScene,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
  useSurfaceMotion,
} from "./hooks";

export interface GlassSliderProps extends Omit<
  ComponentPropsWithRef<"div">,
  "onChange" | "defaultValue" | "role" | "children"
> {
  /** The value, if you keep it yourself. */
  value?: number;
  /** The value it starts at. */
  defaultValue?: number;
  /** Every change, while dragging too. */
  onValueChange?: (value: number) => void;
  /** Once a drag or key press is done. */
  onValueCommit?: (value: number) => void;
  /** Default: 0. */
  min?: number;
  /** Default: 100. Between two steps, the slider ends at the one before, as Apple's does. */
  max?: number;
  /** Default: 1, or 0 where the range is 1 or less. 0 for continuous. The thumb glides between fine steps and snaps to coarse ones or `ticks`. */
  step?: number;
  /** Drag weight from 0 (direct) to 2 (heaviest). Default: 0 for direct mouse and touch tracking. */
  weight?: number;
  /** Show a dot at every step (with a `step` above 0 and at most 40 of them). Default: false. */
  ticks?: boolean;
  /** Dims it and ignores input. Default: false. */
  disabled?: boolean;
  /** Submit in forms under this name. */
  name?: string;
  /** Text read out for a value instead of the number. */
  getValueText?: (value: number) => string;
  /** The thumb's lens material. Default: "clear". */
  material?: MaterialKind;
  /**
   * The filled part of the track, any CSS color. Default: system blue (`--lg-slider-fill`).
   * The thumb stays clear glass.
   */
  tint?: string | null;
  /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
  appearance?: Appearance;
  /** Highlights on the lens that follow the pointer (or device tilt). Default: the scene's. */
  specular?: boolean;
}

/**
 * A horizontal slider whose thumb follows the finger and lifts into a glass lens while held.
 * The thumb is the focusable `role="slider"`: arrows step, Page Up/Down step by a tenth of the
 * range, Home and End go to the ends.
 */
export function GlassSlider({
  value: valueProp,
  defaultValue,
  onValueChange,
  onValueCommit,
  min = 0,
  max: limit = 100,
  step = defaultStep(min, limit),
  weight = 0,
  ticks = false,
  disabled = false,
  name,
  getValueText,
  material = "clear",
  tint,
  appearance,
  specular,
  ref,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  ...props
}: GlassSliderProps) {
  const scene = useGlassScene();
  const engine = useGlassEngine();
  const max = lastStop({ min, max: limit, step });
  const range: SliderRange = useMemo(() => ({ min, max, step }), [min, max, step]);
  const feedback = useGlassHaptic();
  const [value, setValue] = useControllable(
    valueProp,
    snapValue(defaultValue ?? min, range),
    next => {
      onValueChange?.(next);
      if (next === min || next === max) feedback?.("boundary");
      else if (step > 0) feedback?.("detent");
    },
  );
  const shown = snapValue(value, range);
  const fraction = valueFraction(shown, range);

  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const rootRef = useMergedRef<HTMLDivElement>(setRoot, ref);
  const rail = useRef<HTMLDivElement | null>(null);
  const face = useRef<HTMLSpanElement | null>(null);
  const {
    fixed,
    knob,
    setKnob,
    size: thumbSize,
    setSize: setThumbSize,
  } = useThumbStage(scene, { width: 37, height: 24 });
  const direction = useRef(1);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const {
    ref: thumbRef,
    surface,
    element,
  } = useGlassSurface({
    radius: "capsule",
    material,
    tint: null,
    appearance,
    specular,
    body: false,
    lensHeight: Math.ceil(thumbSize.height * 1.7),
    overhang: Math.ceil(thumbSize.width * 0.62 + (fixed ? 14 : 0)),
    labelsInGlass: undefined,
    bleed: undefined,
    floating: undefined,
  });
  const thumb = fixed ? knob : element;
  // Null until the engine has loaded; the slider still works then, without the lens.
  const machine = useMemo(
    () => engine?.createSliderMachine({ reducedMotion: prefersReducedMotion }),
    [engine],
  );
  const pointer = useRef<number | null>(null);
  const grab = useRef<{
    /** The value to go back to when the page takes the touch. */
    from: number;
    x: number;
    fraction: number;
    width: number;
    lastX: number;
    time: number;
    speed: number | null;
    velocity: number;
  } | null>(null);
  const excess = useRef(0);
  /**
   * Where the thumb is held along the rail, 0 to 1. Between the values of a fine step it glides with
   * the pointer, as Apple's does, and only the value is rounded; null leaves it on the value.
   */
  const between = useRef<number | null>(null);
  const smooth = !ticks && step > 0 && step <= (max - min) / 50;
  // The value the thumb is at, ahead of React: set on every change, synced from props after.
  const latest = useRef(shown);
  useIsomorphicLayoutEffect(() => {
    latest.current = shown;
  }, [latest, shown]);
  const applied = useRef<{ face: number; position: number | null; pull: number }>({
    face: NaN,
    position: null,
    pull: 0,
  });
  // The rail's width, kept by a resize observer rather than read every frame.
  const railWidth = useRef(0);

  // At rest the thumb sleeps; input, layout and new props wake it.
  const wake = useSurfaceMotion(
    surface,
    "thumb",
    (now, dt, s) => {
      if (!machine || !engine || (fixed && !thumb)) return { shapes: [], moving: false };
      const width = railWidth.current || (fixed ? Math.max(0, s.size.width - thumbSize.width) : 0);
      const target = (between.current ?? valueFraction(latest.current, range)) * width;
      // NSSlider stops dead at its ends (macOS 27.3); only an iPhone's track stretches and thins.
      const pulled = macLike(scene) ? 0 : excess.current;
      const frame = machine.advance(dt, now, target, pulled, thumbSize, width);
      // The machine follows the finger while pressed and springs to the value on release.
      const position =
        width > 0 && (machine.pressed || frame.moving)
          ? Math.max(0, Math.min(1, frame.position / width))
          : null;
      const dir = direction.current;
      const length = width + thumbSize.width;
      // A transform, not a new box: a box snaps to whole pixels, and the line would jump beside
      // the lens, which shows it unsnapped.
      const trackTransform = (pull: number) => {
        const overflow = Math.abs(pull);
        const thickness = 1 - (overflow / engine.slider.pullLimit) * engine.slider.trackSqueeze;
        return pull
          ? `translate3d(${dir * pull * engine.slider.drift}px,0,0) scale(${1 + (overflow * engine.slider.stretch) / length},${thickness})`
          : "";
      };
      if (fixed && scene && thumb) {
        const progress = position ?? fraction;
        const half = thumbSize.width / 2;
        const stretch = Math.abs(frame.pull) * engine.slider.stretch;
        const travelAt = (at: number, pull: number) =>
          dir * (at * width + pull * (engine.slider.drift + engine.slider.stretch / 2));
        // Under the finger the lens has replaced the face, so there is nothing to look ahead for.
        const ahead =
          frame.moving && !machine.pressed && width > 0
            ? lookAhead(`${machine.revision}:${target}:${excess.current}:${width}`, () =>
                forecast(machine, (t, at) =>
                  machine.advance(t, now + at * 1000, target, pulled, thumbSize, width),
                ),
              )
            : undefined;
        if (track.current && (ahead || frame.pull !== applied.current.pull)) {
          scene.glide(
            track.current,
            { transform: trackTransform(frame.pull) },
            ahead?.plan((f) => ({ transform: trackTransform(f.pull) })),
          );
        }
        if (fill.current) {
          const filled = sliderFill(width + stretch, half, progress);
          // The fill is also the texture under the glass. An animation over it
          // would make capture sample a position from an earlier tick.
          fill.current.style.transform = `scaleX(${filled / (length + stretch)})`;
        }
        const opacity = 1 - frame.progress;
        if (face.current && (ahead || opacity !== applied.current.face))
          scene.glide(
            face.current,
            { opacity: String(opacity) },
            ahead?.plan((f) => ({ opacity: String(1 - f.progress) })),
          );
        applied.current = { position, face: opacity, pull: frame.pull };
        seenAtRest(scene, root, [thumb, face.current], !frame.moving && opacity === 1);
        const base = dir === 1 ? 0 : width;
        const travel = travelAt(progress, frame.pull);
        const shapes = engine.thumbShapes(thumbSize, frame, false, "slider");
        return {
          shapes: placeThumb(
            scene,
            thumb,
            thumbSize,
            shapes,
            base,
            travel,
            ahead?.plan((f) => ({
              transform: thumbTransform(
                thumbSize,
                engine.thumbShapes(thumbSize, f, false, "slider"),
                travelAt(Math.max(0, Math.min(1, f.position / width)), f.pull),
              ),
            })),
          ),
          moving: frame.moving,
        };
      }
      if (root && applied.current.position !== position) {
        applied.current.position = position;
        if (position === null) root.style.removeProperty("--_lg-position");
        else root.style.setProperty("--_lg-position", String(position));
      }
      if (root && applied.current.pull !== frame.pull) {
        applied.current.pull = frame.pull;
        root.style.setProperty("--_lg-pull", `${frame.pull}px`);
        if (track.current) track.current.style.transform = trackTransform(frame.pull);
      }
      const opacity = 1 - frame.progress;
      if (face.current && opacity !== applied.current.face) {
        applied.current.face = opacity;
        face.current.style.opacity = String(opacity);
      }
      // The scene measures the thumb (it is the surface): its size, without reading the layout.
      if (s.size.height !== thumbSize.height || s.size.width !== thumbSize.width)
        setThumbSize(s.size);
      const shapes = engine.thumbShapes(s.size, frame, false, "slider");
      fitFace(face.current, s.size, shapes, frame.clarity);
      seenAtRest(scene, root, [face.current], !frame.moving && opacity === 1);
      return { shapes, moving: frame.moving };
    },
    "still",
    { movesLayout: !fixed },
  );

  useIsomorphicLayoutEffect(() => {
    const node = rail.current;
    if (!node) return;
    if (fixed) direction.current = getComputedStyle(node).direction === "rtl" ? -1 : 1;
    railWidth.current = node.offsetWidth;
    if (typeof ResizeObserver === "undefined") return;
    const resize = new ResizeObserver(() => {
      if (node.offsetWidth === railWidth.current) return;
      railWidth.current = node.offsetWidth;
      wake();
    });
    resize.observe(node);
    return () => resize.disconnect();
  }, [wake, fixed, props.dir]);

  const change = (next: number) => {
    latest.current = next;
    setValue(next);
  };

  const press = (x: number, mouse = false): boolean => {
    if (disabled || !root || !rail.current || !thumb || grab.current) return false;
    const rect = rectIn(rail.current, root);
    if (rect.width <= 0) return false;
    const rtl = getComputedStyle(root).direction === "rtl";
    direction.current = rtl ? -1 : 1;
    const bounds = rectIn(face.current ?? thumb, root);
    const onThumb = Math.abs(x - bounds.x - bounds.width / 2) <= Math.max(24, bounds.width / 2);
    // Grabbing the edge of a thumb must not change its value. A press on
    // the bare track still seeks directly to the chosen value.
    const along = rtl ? rect.x + rect.width - x : x - rect.x;
    const trackLength = rect.width + thumbSize.width;
    const seek = Math.min(1, Math.max(0, weight <= 0 ? along / rect.width : (along + thumbSize.width / 2) / trackLength));
    const start = onThumb ? (applied.current.position ?? fraction) : seek;
    const width =
      weight !== undefined && Number.isFinite(weight) && weight <= 0 ? rect.width : trackLength;
    grab.current = {
      from: latest.current,
      x,
      fraction: start,
      width: rtl ? -width : width,
      time: performance.now(),
      lastX: x,
      speed: null,
      velocity: 0,
    };
    // A pointer press focuses the thumb without the keyboard's focus ring.
    thumb.focus({ preventScroll: true, focusVisible: false });
    machine?.press(performance.now(), rtl, false, weight, !onThumb, mouse);
    between.current = smooth ? start : null;
    if (!onThumb) change(valueAt(seek, 1, range));
    wake();
    return true;
  };
  const drag = (x: number) => {
    const start = grab.current;
    if (!start || disabled) return;
    const now = performance.now();
    const ms = now - start.time;
    if (ms > 0) {
      const speed = ms < 1 ? 0 : ((x - start.lastX) * 1000) / ms;
      start.velocity = start.speed === null ? speed : 0.2 * speed + 0.8 * start.speed;
      start.speed = speed;
      start.time = now;
      start.lastX = x;
    }
    const next = start.fraction + (x - start.x) / start.width;
    excess.current = (next - Math.max(0, Math.min(1, next))) * Math.abs(start.width);
    if (smooth) between.current = Math.max(0, Math.min(1, next));
    const value = valueAt(next, 1, range);
    if (value !== latest.current) change(value);
    wake();
  };
  const release = (commit: boolean, undo = false) => {
    if (!grab.current) return;
    const end = grab.current;
    const now = performance.now();
    if (commit && machine && end.speed !== null && now - end.time < 50) {
      const projected = machine.project(end.velocity, railWidth.current, Math.abs(end.width));
      if (projected !== null) change(valueAt(projected, 1, range));
    }
    pointer.current = null;
    grab.current = null;
    const settle = between.current !== null && excess.current === 0;
    excess.current = 0;
    between.current = null;
    machine?.release(now, settle);
    if (commit) onValueCommit?.(latest.current);
    // The page scrolls instead, or the drag was given up.
    else if (undo && latest.current !== end.from) change(end.from);
    wake();
  };
  // Disabling also removes the iOS drag pad, so no final pointer event is guaranteed.
  useIsomorphicLayoutEffect(() => {
    if (disabled) release(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled]);

  const padded = useDragPad(
    scene,
    root,
    { down: (point) => press(point.x), move: (point) => drag(point.x),
      up(commit, point) {
        if (commit && point && weight <= 0) drag(point.x);
        release(commit, true);
      },
    },
    !disabled,
  );

  const keyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled || event.defaultPrevented) return;
    const rtl = root ? getComputedStyle(root).direction === "rtl" : false;
    const unit = step > 0 ? step : (max - min) / 100;
    const page = Math.max(unit, (max - min) / 10);
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = shown + (rtl ? -unit : unit);
        break;
      case "ArrowLeft":
        next = shown + (rtl ? unit : -unit);
        break;
      case "ArrowUp":
        next = shown + unit;
        break;
      case "ArrowDown":
        next = shown - unit;
        break;
      case "PageUp":
        next = shown + page;
        break;
      case "PageDown":
        next = shown - page;
        break;
      case "Home":
        next = min;
        break;
      case "End":
        next = max;
        break;
      default:
        return;
    }
    event.preventDefault();
    const snapped = snapValue(next, range);
    change(snapped);
    onValueCommit?.(snapped);
  };

  return (
    <div
      {...props}
      ref={rootRef}
      style={
        {
          ...style,
          "--lg-slider-fraction": fixed ? undefined : fraction,
          ...(tint ? { "--lg-slider-fill": tint } : {}),
        } as CSSProperties
      }
      data-lg-slider=""
      data-disabled={disabled || undefined}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.defaultPrevented || event.isPrimary === false || event.button !== 0 || pointer.current !== null || !root)
          return;
        // Touches on iOS go to the 120 Hz pad laid over the slider.
        if (padded && event.pointerType === "touch") return;
        if (!press(pointIn(event, root).x, event.pointerType !== "touch")) return;
        pointer.current = event.pointerId;
        captureDrag(root, event.pointerId);
        // Keep focus on the thumb, and no text selection while dragging.
        event.preventDefault();
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.pointerId === pointer.current && root) drag(pointIn(event, root).x);
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        if (event.pointerId === pointer.current) {
          if (root && weight <= 0) drag(pointIn(event, root).x);
          release(true);
        }
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        if (event.pointerId === pointer.current) release(false, !event.isTrusted);
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event);
        if (event.pointerId === pointer.current) release(false);
      }}
    >
      <div ref={track} data-lg-slider-track="">
        <div ref={fill} data-lg-slider-fill="" />
      </div>
      {ticks && step > 0 && (max - min) / step <= 40 && (
        <div data-lg-slider-ticks="" aria-hidden="true">
          {Array.from({ length: Math.round((max - min) / step) + 1 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
      )}
      <div ref={rail} data-lg-slider-rail="">
        {fixed && <div ref={thumbRef} data-lg-thumb-stage="" aria-hidden="true" />}
        <div
          ref={fixed ? setKnob : thumbRef}
          data-lg-ignore={fixed ? "" : undefined}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={shown}
          aria-valuetext={getValueText?.(shown)}
          aria-orientation="horizontal"
          aria-disabled={disabled || undefined}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
          data-lg-slider-thumb=""
          onKeyDown={keyDown}
        >
          <span ref={face} data-lg-thumb-face="" data-lg-ignore=""><span /></span>
        </div>
      </div>
      {name !== undefined && <input type="hidden" name={name} value={shown} disabled={disabled} />}
    </div>
  );
}
