import { useGlassHaptic } from "./haptics";
import { useRef, useState, type ComponentPropsWithRef, type PointerEvent } from "react";
import { GlassSurface, type GlassSurfaceOwnProps } from "./surface";
import {
  captureDrag,
  macLike,
  chain,
  rectIn,
  useControllable,
  useDragPad,
  useGlassScene,
  useIsomorphicLayoutEffect,
  useMergedRef,
} from "./hooks";

export interface GlassPageControlProps
  extends
    Omit<ComponentPropsWithRef<"div">, "role" | "defaultValue" | "onChange" | "children">,
    Pick<GlassSurfaceOwnProps, "appearance" | "material" | "tint" | "adaptive"> {
  /** Total number of pages. */
  count: number;
  /** Current page, starting at zero. */
  value?: number;
  /** Initial page, starting at zero. Default: 0. */
  defaultValue?: number;
  /** Receives the zero-based page index during scrubbing. */
  onValueChange?: (value: number) => void;
  /** Largest number of dots shown at once, with a minimum of three. Default: 10. */
  maxVisible?: number;
  /** Hide the control when there is only one page. Default: false. */
  hidesForSinglePage?: boolean;
  /** Dims it and ignores input. Default: false. */
  disabled?: boolean;
}

const integer = (n: number) => (Number.isFinite(n) ? Math.trunc(n) : 0);

export function GlassPageControl({
  count,
  value,
  defaultValue = 0,
  onValueChange,
  maxVisible = 10,
  hidesForSinglePage = false,
  disabled = false,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onKeyDown,
  ref,
  ...props
}: GlassPageControlProps) {
  const feedback = useGlassHaptic();
  const [raw, setPage] = useControllable(value, defaultValue, next => {
    onValueChange?.(next);
    feedback?.("selection");
  });
  const scene = useGlassScene();
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const mergedRef = useMergedRef<HTMLDivElement>(ref, setHost);
  // On an iPhone, as Apple's there, plain unless a material or a tint asks for glass.
  const flat = !macLike(scene) && props.material === undefined && props.tint === undefined;
  const drag = useRef<{
    /** The page to go back to when the page behind scrolls instead. */
    from: number;
    origin: number;
    id: number | null;
    start: number;
    first: number;
    pitch: number;
    rtl: boolean;
  } | null>(null);
  const total = Math.max(0, integer(count));
  const visible = Math.min(total, Math.max(3, integer(maxVisible)));
  const clamp = (i: number) => Math.max(0, Math.min(total - 1, integer(i)));
  const page = clamp(raw);
  const first = Math.min(total - visible, Math.max(0, page - Math.floor(visible / 2)));
  const scrub = (x: number, id: number | null, down = false) => {
    const d = drag.current;
    if (!d || disabled || id !== d.id) return;
    const offset = (x - d.start) * (d.rtl ? -1 : 1);
    const delta = Math.round(offset / d.pitch);
    // Tapping the end padding selects the nearest visible dot. A captured
    // drag may continue past either end to reach pages outside the window.
    const index = down || x === d.origin ? Math.min(visible - 1, Math.max(0, delta)) : delta;
    setPage(clamp(d.first + index));
  };
  const begin = (x: number, id: number | null) => {
    const dots = host?.querySelector("[data-lg-dots]");
    if (!host || !dots || disabled || drag.current || !visible) return false;
    // Pad positions are local CSS pixels, pointer positions are viewport pixels.
    const row = id === null ? rectIn(dots, host) : dots.getBoundingClientRect();
    const rtl = getComputedStyle(host).direction === "rtl";
    const pitch = row.width / visible || 15.5;
    const firstCenter = row.x + (rtl ? row.width - pitch / 2 : pitch / 2);
    drag.current = { id, from: page, origin: x, start: firstCenter, first, pitch, rtl };
    host.setAttribute("data-lg-scrubbing", "");
    scrub(x, id, true);
    return true;
  };
  const end = () => {
    host?.removeAttribute("data-lg-scrubbing");
    drag.current = null;
  };
  const padded = useDragPad(
    scene,
    host,
    {
      down: ({ x }) => begin(x, null),
      move: ({ x }) => scrub(x, null),
      up: (commit, point) => {
        if (commit && point) scrub(point.x, null);
        else if (!commit && drag.current) setPage(drag.current.from);
        end();
      },
    },
    !disabled,
  );
  useIsomorphicLayoutEffect(() => {
    return () => {
      host?.removeAttribute("data-lg-scrubbing");
      drag.current = null;
    };
  }, [host, disabled]);
  if (!total || (total === 1 && hidesForSinglePage)) return null;
  const finish = (e: PointerEvent<HTMLDivElement>, commit = false) => {
    if (drag.current?.id !== e.pointerId) return;
    if (commit) scrub(e.clientX, e.pointerId);
    else if (!e.isTrusted) setPage(drag.current.from);
    end();
  };
  const dots = (
    <span data-lg-dots="" aria-hidden="true">
      {Array.from({ length: visible }, (_, i) => {
        const index = first + i;
        const edge = (i === 0 && first > 0) || (i === visible - 1 && first + visible < total);
        return (
          <span
            key={index}
            data-lg-dot=""
            data-edge={edge || undefined}
            data-selected={page === index || undefined}
          />
        );
      })}
    </span>
  );
  const own = {
    ...props,
    role: "slider",
    "aria-label": props["aria-label"] ?? "Page",
    "aria-valuemin": 1,
    "aria-valuemax": total,
    "aria-valuenow": page + 1,
    "aria-valuetext": props["aria-valuetext"] ?? `${page + 1} of ${total}`,
    "aria-disabled": disabled || undefined,
    tabIndex: disabled ? -1 : (props.tabIndex ?? 0),
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e);
      if (disabled || e.defaultPrevented || e.button !== 0 || drag.current) return;
      if (padded && e.pointerType === "touch") return;
      if (begin(e.clientX, e.pointerId))
        captureDrag(e.currentTarget, e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (!e.defaultPrevented) scrub(e.clientX, e.pointerId);
    },
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => {
      onPointerUp?.(e);
      finish(e, true);
    },
    onPointerCancel: (e: PointerEvent<HTMLDivElement>) => {
      onPointerCancel?.(e);
      finish(e);
    },
    onLostPointerCapture: (e: PointerEvent<HTMLDivElement>) => {
      onLostPointerCapture?.(e);
      finish(e);
    },
    onKeyDown: chain((e: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled || e.defaultPrevented) return;
      const dir = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
      const keys: Record<string, number> = {
        ArrowLeft: page - dir,
        ArrowRight: page + dir,
        ArrowUp: page + 1,
        ArrowDown: page - 1,
        Home: 0,
        End: total - 1,
        PageUp: page + visible,
        PageDown: page - visible,
      };
      if (!Object.hasOwn(keys, e.key)) return;
      e.preventDefault();
      setPage(clamp(keys[e.key]!));
    }, onKeyDown),
  };
  if (flat) {
    const { material: _material, tint: _tint, appearance: _appearance, adaptive: _adaptive, ...rest } = own;
    return (
      <div {...rest} ref={mergedRef} data-lg-pages="flat">
        {dots}
      </div>
    );
  }
  return (
    <GlassSurface {...own} ref={mergedRef} radius="capsule" floating data-lg-pages="">
      {dots}
    </GlassSurface>
  );
}
