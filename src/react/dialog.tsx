import {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ComponentPropsWithRef,
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactElement,
  ReactNode,
  Ref,
} from "react";
import { createPortal } from "react-dom";
import type { Appearance, MaterialKind, Rect, Shape } from "../protocol";
import { createSpring, springSet, springTo, stepSpring, type Spring } from "../core/spring";
import { holdControls } from "./panel-morph";
import { panelSampleHz, playTracks } from "../scene/ios/panel";
import { ActionButton, GlassButton } from "./button";
import type { GlassButtonProps } from "./button";
import { mergeProps } from "./surface";
import { InsideModal, useModal } from "./modal";
import {
  glideStyle,
  macLike,
  runMotion,
  GroupContext,
  SceneContext,
  SurfaceContext,
  chain,
  prefersReducedMotion,
  useControllable,
  useGlassScene,
  useGlassSurface,
  useIsomorphicLayoutEffect,
  useMergedRef,
} from "./hooks";

export type DialogRole = "dialog" | "alertdialog";
export type DialogActionVariant = "secondary" | "primary" | "destructive";
export type DialogActionsDirection = "horizontal" | "vertical";

// AlertController's critically damped spring reaches a residual of .001 at 404 ms.
// (1 + x) exp(-x) = .001, x = omega * duration.
const ALERT_DURATION = 0.404;
const ALERT = { dampingRatio: 1, response: (2 * Math.PI * ALERT_DURATION) / 9.233413476 };
/**
 * UISheetPresentationController, recorded frame by frame: opening, changing detent and closing
 * all follow this spring, within a point. The sheet only slides. It neither fades nor blurs.
 */
export const SHEET = { dampingRatio: 1, response: 0.34 };

/**
 * NSAlert under a mouse, filmed on macOS 27.3: it grows from 90%, passes full size by 2% and settles;
 * leaving, it shrinks toward 91% as it fades. The fade and the dimming run at a steady pace.
 */
const MAC_ALERT = {
  from: 0.9,
  to: 0.913,
  open: { dampingRatio: 0.63, response: 0.285 },
  close: { dampingRatio: 1, response: 0.475 },
  /** Seconds to fade in, to fade out, and to dim or clear the page. */
  fadeIn: 0.11,
  fadeOut: 0.22,
  scrim: 0.28,
} as const;

interface DialogMotion {
  /** Moves as a Mac's alert does. */
  readonly mac: boolean;
  readonly scale: Spring;
  readonly shift: Spring;
  readonly alpha: Spring;
  readonly scrim: Spring;
}

function createDialogMotion(shiftFrom = 0, mac = false): DialogMotion {
  return {
    mac,
    scale: createSpring(shiftFrom ? 1 : mac ? MAC_ALERT.from : 1.2),
    shift: createSpring(shiftFrom),
    alpha: createSpring(0),
    scrim: createSpring(0),
  };
}

/** The sheet has left the screen and the scrim has cleared. */
const gone = (motion: DialogMotion) =>
  motion.shift.target - motion.shift.value < 1 && motion.scrim.value <= 0.008;

function aimDialogMotion(motion: DialogMotion, opening: boolean, instant: boolean, shiftExit = 0) {
  const sheet = shiftExit !== 0;
  if (motion.mac)
    springTo(motion.scale, opening ? 1 : MAC_ALERT.to, opening ? MAC_ALERT.open : MAC_ALERT.close);
  else springTo(motion.scale, 1, ALERT);
  springTo(motion.shift, opening ? 0 : shiftExit, SHEET);
  if (sheet) springSet(motion.alpha, 1);
  else springTo(motion.alpha, Number(opening), ALERT);
  springTo(motion.scrim, Number(opening), sheet ? SHEET : ALERT);
  if (instant) landDialogMotion(motion);
}

function landDialogMotion({ scale, shift, alpha, scrim }: DialogMotion) {
  for (const spring of [scale, shift, alpha, scrim]) springSet(spring, spring.target);
}

/** Move at a steady pace that covers 0 to 1 in `seconds`. Returns whether it has further to go. */
function stepSteady(at: Spring, dt: number, seconds: number): boolean {
  const left = at.target - at.value;
  const step = dt / seconds;
  if (Math.abs(left) <= step) {
    springSet(at, at.target);
    return false;
  }
  at.value += Math.sign(left) * step;
  return true;
}

function stepDialogMotion(motion: DialogMotion, dt: number): boolean {
  let moving = stepSpring(motion.scale, dt);
  if (motion.mac) {
    const { fadeIn, fadeOut, scrim } = MAC_ALERT;
    const fading = stepSteady(motion.alpha, dt, motion.alpha.target ? fadeIn : fadeOut);
    const dimming = stepSteady(motion.scrim, dt, scrim);
    return fading || dimming || (moving && motion.alpha.target === 1);
  }
  moving = stepSpring(motion.shift, dt) || moving;
  moving = stepSpring(motion.alpha, dt) || moving;
  moving = stepSpring(motion.scrim, dt) || moving;
  return moving;
}

// Keep a sheet's slide and backdrop on the same timeline. Sample a copy so reversals can resume in place.
function sheetFrames(state: DialogMotion, opening: boolean) {
  const sample = {
    mac: state.mac,
    scale: { ...state.scale },
    shift: { ...state.shift },
    alpha: { ...state.alpha },
    scrim: { ...state.scrim },
  };
  const read = () => ({
    transform: `translate3d(0,${sample.shift.value}px,0)`,
    opacity: clamp01(sample.alpha.value),
    backdrop: clamp01(sample.scrim.value),
  });
  const frames = [read()];
  for (let i = 0; i < panelSampleHz; i++) {
    stepDialogMotion(sample, 1 / panelSampleHz);
    const settled = opening
      ? Math.abs(sample.shift.value) < 0.05 &&
        Math.abs(sample.shift.velocity) < 1 &&
        sample.scrim.value >= 0.998
      : gone(sample);
    if (settled || i === panelSampleHz - 1) {
      landDialogMotion(sample);
      frames.push(read());
      break;
    }
    frames.push(read());
  }
  return frames;
}

/** How far the page behind an alert or a sheet is darkened. Their glass shows it dark too. */
const SCRIM: Readonly<Record<Appearance, number>> = { light: 0.23, dark: 0.48 };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function dialogBody(rect: Rect, radius: number, alpha: number): Shape {
  const corner = Math.min(radius, rect.width / 2, rect.height / 2);
  return {
    role: "body",
    rect,
    radii: [corner, corner, corner, corner],
    lift: 0,
    magnify: 1,
    alpha,
    merge: 0,
    tint: null,
    light: 0,
  };
}

const FOCUSABLE =
  'button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])';

export function focusablesIn(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => !el.hasAttribute("inert") && el.getAttribute("aria-hidden") !== "true",
  );
}

const propsOf = (element: ReactElement) => element.props as Record<string, unknown>;
const refOf = <T,>(render: ReactElement | undefined): Ref<T> | undefined =>
  render && isValidElement(render) ? (propsOf(render).ref as Ref<T> | undefined) : undefined;
const asAny = (element: ReactElement) => element as ReactElement<Record<string, unknown>>;

interface DialogContext {
  readonly open: boolean;
  readonly setOpen: (open: boolean) => void;
  readonly role: DialogRole;
  readonly dismissible: boolean;
  readonly popupId: string;
  readonly titleId: string;
  readonly descriptionId: string;
  readonly hasTitle: boolean;
  readonly hasDescription: boolean;
  readonly registerTitle: () => () => void;
  readonly registerDescription: () => () => void;
  readonly trigger: React.RefObject<HTMLElement | null>;
  /** A replacing popover carries the button face on top of the moving glass. */
  readonly faceHost: HTMLDivElement | null;
  readonly setFaceHost: (host: HTMLDivElement | null) => void;
}

const Context = createContext<DialogContext | null>(null);
export const useDialog = (part: string) => {
  const context = useContext(Context);
  if (!context) throw new Error(`${part} must be inside a GlassDialog.`);
  return context;
};

export interface GlassDialogProps {
  /** Controlled visibility of the dialog. */
  open?: boolean;
  /** Initial visibility when uncontrolled. Default: false. */
  defaultOpen?: boolean;
  /** Called when the user requests to open or close the dialog. */
  onOpenChange?: (open: boolean) => void;
  /** Semantic dialog role. Use "alertdialog" for confirmations that require a response. Default: "dialog". */
  role?: DialogRole;
  /** Close on Escape or a click on the backdrop. Default: true. */
  dismissible?: boolean;
  /** A `GlassDialogTrigger` and a `GlassDialogPopup`. */
  children?: ReactNode;
}

/**
 * A Liquid Glass dialog: a floating frosted alert or confirmation panel with spring open/close
 * motion, modal focus management, and capsule action buttons.
 */
export function GlassDialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  role = "dialog",
  dismissible = true,
  children,
}: GlassDialogProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const id = useId();
  const trigger = useRef<HTMLElement | null>(null);
  const [faceHost, setFaceHost] = useState<HTMLDivElement | null>(null);
  const [titleCount, setTitleCount] = useState(0);
  const [descCount, setDescCount] = useState(0);

  const registerTitle = useCallback(() => {
    setTitleCount((n) => n + 1);
    return () => setTitleCount((n) => Math.max(0, n - 1));
  }, []);
  const registerDescription = useCallback(() => {
    setDescCount((n) => n + 1);
    return () => setDescCount((n) => Math.max(0, n - 1));
  }, []);

  const context = useMemo<DialogContext>(
    () => ({
      open,
      setOpen,
      role,
      dismissible,
      popupId: `${id}-dialog`,
      titleId: `${id}-title`,
      descriptionId: `${id}-desc`,
      hasTitle: titleCount > 0,
      hasDescription: descCount > 0,
      registerTitle,
      registerDescription,
      trigger,
      faceHost,
      setFaceHost,
    }),
    [
      open,
      setOpen,
      role,
      dismissible,
      id,
      titleCount,
      descCount,
      registerTitle,
      registerDescription,
      faceHost,
    ],
  );

  return <Context value={context}>{children}</Context>;
}

export interface GlassDialogTriggerProps extends Omit<GlassButtonProps, "specular"> {
  /** Render this element as the trigger instead of a `GlassButton`, with trigger props merged in. */
  render?: ReactElement;
}

/** The button that opens the dialog, or any element passed via `render`. */
export function GlassDialogTrigger({ render, ref, onClick, ...props }: GlassDialogTriggerProps) {
  const dialog = useDialog("GlassDialogTrigger");
  const mergedRef = useMergedRef<HTMLButtonElement>(
    dialog.trigger as React.RefObject<HTMLButtonElement | null>,
    ref,
    refOf(render),
  );
  const own = {
    "aria-haspopup": "dialog" as const,
    "aria-expanded": dialog.open,
    "aria-controls": dialog.open ? dialog.popupId : undefined,
    onClick: chain((event: MouseEvent<HTMLButtonElement>) => {
      if (event.defaultPrevented) return;
      dialog.setOpen(!dialog.open);
    }, onClick),
  };
  if (render && isValidElement(render)) {
    const { children, ...rest } = props;
    return cloneElement(
      asAny(render),
      { ...mergeProps(propsOf(render), { ...rest, ...own }), ref: mergedRef },
      children ?? (propsOf(render).children as ReactNode),
    );
  }
  return (
    <GlassButton
      {...props}
      {...own}
      ref={mergedRef}
      specular={false}
      data-lg-face-proxied={dialog.faceHost ? "" : undefined}
    >
      {props.children}
      {dialog.faceHost && createPortal(props.children, dialog.faceHost)}
    </GlassButton>
  );
}

export interface GlassDialogPopupProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
  /** Where the dialog renders. Default: the scene's root element, or document.body. */
  container?: HTMLElement | null;
  /** Glass material. Default: the scene's material. */
  material?: MaterialKind;
  /** CSS color mixed into the glass. */
  tint?: string | null;
  /** 0..1: how far the glass has turned into a solid page, as a tall sheet does. Default: 0. */
  solid?: number;
  /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
  appearance?: Appearance;
  /** Adapt to what is behind this dialog. Default: the scene's. */
  adaptive?: boolean;
  /** Corner radius in pixels. Default: 34. */
  radius?: number;
  /** Radius of the two lower corners, when it differs. */
  lowerRadius?: number;
  /** Place the dialog at the lower edge with a slide transition. Default: "center". */
  placement?: "center" | "bottom";
  /** Dialog width in pixels. Default: 300. */
  width?: number;
  /** Show a dimmed scrim behind the dialog. Default: true. */
  backdrop?: boolean;
  /**
   * Center inside the scene or `container` bounds (`position: absolute`) instead of covering the
   * whole viewport (`position: fixed`). Default: false.
   */
  contained?: boolean;
  /** Move keyboard focus into the dialog when it opens. Default: true. */
  autoFocus?: boolean;
}

/** The floating Liquid Glass dialog panel and backdrop. */
export function GlassDialogPopup({ container, ...props }: GlassDialogPopupProps) {
  const scene = useContext(SceneContext);
  const target =
    container ?? scene?.root ?? (typeof document === "undefined" ? null : document.body);
  if (!target) return null;
  return createPortal(
    <GroupContext value={null}>
      <DialogPanel {...props} />
    </GroupContext>,
    target,
  );
}

function DialogPanel({
  material,
  tint,
  solid = 0,
  appearance,
  adaptive,
  radius = 34,
  lowerRadius = radius,
  placement = "center",
  width,
  backdrop = true,
  contained = false,
  autoFocus = true,
  style,
  children,
  onKeyDown,
  ref,
  ...props
}: Omit<GlassDialogPopupProps, "container">) {
  const dialog = useDialog("GlassDialogPopup");
  const scene = useGlassScene();
  const ios = !macLike(scene);
  useModal(dialog.open);
  const [shown, setShown] = useState(dialog.open);
  const popup = useRef<HTMLDivElement | null>(null);
  const content = useRef<HTMLDivElement | null>(null);
  const scrim = useRef<HTMLDivElement | null>(null);
  const motionRef = useRef<DialogMotion | null>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);

  if (dialog.open && !shown) setShown(true);

  const corners = useMemo(
    () => (lowerRadius === radius ? radius : ([radius, radius, lowerRadius, lowerRadius] as const)),
    [radius, lowerRadius],
  );
  const { ref: surfaceRef, surface } = useGlassSurface({
    body: true,
    floating: ios && backdrop && placement === "center" ? "alert" : true,
    shadowLift: 1,
    specular: false,
    material,
    tint,
    solid,
    dim: ios && backdrop ? SCRIM[appearance ?? scene?.appearance ?? "light"] : 0,
    appearance,
    adaptive,
    radius: corners,
    overhang: 28,
    labelsInGlass: false,
  });
  const mergedRef = useMergedRef<HTMLDivElement>(popup, surfaceRef, ref);

  // Spring entrance and exit, locked to the scene's animation clock so glass and labels stay in step.
  useIsomorphicLayoutEffect(() => {
    if (!shown) return;
    const node = popup.current;
    const inner = content.current;
    if (!node || !inner) return;
    const opening = dialog.open;
    if (opening && scene?.controllers && !scene.error && !surface) return;
    const sheet = placement === "bottom";
    const travel = sheet ? node.offsetHeight + 40 : undefined;
    const state = (motionRef.current ??= createDialogMotion(
      travel,
      !sheet &&
        macLike(scene),
    ));
    const instant = prefersReducedMotion();
    const useGlassBody = Boolean(surface && scene && !scene.error);
    aimDialogMotion(state, opening, instant, travel);
    // On iOS the page paints at half the glass's rate, so only the glass of an alert moves: its
    // content fades in where it is laid out, always inside glass that starts out larger.
    const live = useGlassBody && !sheet && !instant && !!scene?.controllers;
    const release = live ? holdControls(scene, node) : () => {};

    const apply = () => {
      const s = sheet ? 1 : Math.max(0.01, state.scale.value);
      const dy = state.shift.value;
      const a = clamp01(state.alpha.value);
      const scrimAlpha = clamp01(state.scrim.value);

      if (scrim.current) glideStyle(scene, scrim.current, { opacity: String(scrimAlpha) });

      const still = opening && Math.abs(s - 1) < 0.0005 && Math.abs(dy) < 0.05 && a >= 0.998;

      if (useGlassBody && !sheet) {
        if (still) {
          surface?.setShapes([], "dialog");
        } else {
          const w = surface?.size.width || node.offsetWidth;
          const h = surface?.size.height || node.offsetHeight;
          const bw = w * s;
          const bh = h * s;
          const bx = (w - bw) / 2;
          const by = (h - bh) / 2 + dy;
          surface?.setShapes(
            [dialogBody({ x: bx, y: by, width: bw, height: bh }, radius * s, a)],
            "dialog",
          );
        }
        glideStyle(scene, node, null);
        if (node.style.transform) node.style.transform = "";
        if (node.style.opacity) node.style.opacity = "";
        // The content follows the body the worker draws.
        glideStyle(scene, inner, {
          transform:
            still || live ? "" : `translate3d(0,${dy.toFixed(2)}px,0) scale(${s.toFixed(4)})`,
          opacity: a >= 0.998 ? "" : String(a),
        });
      } else {
        // A sheet travels beyond the canvas, so move the whole surface as in CSS fallback.
        glideStyle(scene, node, {
          transform: still ? "" : `translate3d(0,${dy.toFixed(2)}px,0) scale(${s.toFixed(4)})`,
          opacity: a >= 0.998 ? "" : String(a),
        });
        glideStyle(scene, inner, null);
        if (inner.style.transform) inner.style.transform = "";
        if (inner.style.opacity) inner.style.opacity = "";
      }
    };

    const finish = () => {
      release();
      if (opening) {
        if (useGlassBody) surface?.setShapes([], "dialog");
        glideStyle(scene, node, null);
        if (scrim.current) glideStyle(scene, scrim.current, null);
        if (node.style.transform) node.style.transform = "";
        if (node.style.opacity) node.style.opacity = "";
        glideStyle(scene, inner, null);
        if (inner.style.transform) inner.style.transform = "";
        if (inner.style.opacity) inner.style.opacity = "";
        if (inner.style.filter) inner.style.filter = "";
        if (scrim.current) scrim.current.style.opacity = "1";
        return;
      }
      motionRef.current = null;
      setShown(false);
    };

    if (sheet && !instant && scene?.controllers && !scene.error && scrim.current) {
      const frames = sheetFrames(state, opening);
      const playback = playTracks(
        scene,
        [
          { element: node, frame: ({ transform, opacity }) => ({ transform, opacity }) },
          { element: scrim.current, frame: (frame) => ({ opacity: frame.backdrop }) },
        ],
        frames,
        {
          releaseOnFinish: opening,
          interrupt: (seconds) => stepDialogMotion(state, seconds),
          done: () => {
            landDialogMotion(state);
            finish();
          },
        },
      );
      if (playback) return playback.stop;
    }
    apply();
    if (instant) {
      finish();
      return;
    }

    const start = performance.now();
    let last = start;
    const tick = (now: number) => {
      const dt = Math.max(0, (now - last) / 1000);
      last = Math.max(now, last);
      const moving = stepDialogMotion(state, dt);
      if (!sheet && (now - start) / 1000 >= ALERT_DURATION) {
        landDialogMotion(state);
        apply();
        finish();
        return false;
      }
      apply();
      if (
        !moving ||
        (sheet && !opening && gone(state))
      ) {
        finish();
        return false;
      }
      return true;
    };

    const stop = runMotion(scene, tick, sheet);
    return () => {
      stop();
      release();
    };
  }, [dialog.open, shown, scene, surface, radius, placement]);

  // Focus entry and restore.
  useEffect(() => {
    if (dialog.open && !wasOpen.current) {
      wasOpen.current = true;
      const active = document.activeElement;
      returnFocusTo.current = active instanceof HTMLElement ? active : null;
      if (autoFocus && popup.current) {
        const node = popup.current;
        const explicit = node.querySelector<HTMLElement>("[autofocus]");
        const first = explicit ?? focusablesIn(node)[0] ?? node;
        first.focus({ preventScroll: true });
      }
    } else if (!dialog.open && wasOpen.current) {
      wasOpen.current = false;
      const node = popup.current;
      const active = document.activeElement;
      const inside = !node || (active instanceof Node && node.contains(active));
      const lost = active === document.body || active === null;
      if (inside || lost) {
        const target =
          (dialog.trigger.current?.isConnected ? dialog.trigger.current : null) ??
          (returnFocusTo.current?.isConnected ? returnFocusTo.current : null);
        target?.focus({ preventScroll: true });
      }
      returnFocusTo.current = null;
    }
  }, [dialog.open, dialog.trigger, autoFocus]);

  // Escape closes the dialog (bubbling listener, so an open nested Select or Menu handles Escape first).
  useEffect(() => {
    if (!dialog.open || !dialog.dismissible) return;
    const onDocKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== "Escape") return;
      event.preventDefault();
      dialog.setOpen(false);
    };
    document.addEventListener("keydown", onDocKeyDown);
    return () => document.removeEventListener("keydown", onDocKeyDown);
  }, [dialog]);

  if (!shown) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const node = popup.current;
    if (event.defaultPrevented || !node) return;
    if (event.key === "Tab") {
      const items = focusablesIn(node);
      if (items.length === 0) {
        event.preventDefault();
        node.focus({ preventScroll: true });
        return;
      }
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (event.shiftKey) {
        if (document.activeElement === first || !node.contains(document.activeElement)) {
          event.preventDefault();
          last.focus({ preventScroll: true });
        }
      } else if (document.activeElement === last || !node.contains(document.activeElement)) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
  };

  return (
    <div
      data-lg-dialog-overlay=""
      data-placement={placement}
      data-contained={contained ? "" : undefined}
      style={{ pointerEvents: dialog.open ? undefined : "none" }}
    >
      <div
        ref={scrim}
        data-lg-dialog-backdrop=""
        data-dim={backdrop ? "" : undefined}
        style={{ colorScheme: appearance ?? scene?.appearance }}
        data-lg-ignore=""
        aria-hidden="true"
        onClick={(event) => {
          if (dialog.open && dialog.dismissible && event.target === event.currentTarget) {
            dialog.setOpen(false);
          }
        }}
      />
      <div
        {...props}
        ref={mergedRef}
        id={dialog.popupId}
        role={dialog.role}
        aria-modal="true"
        aria-labelledby={
          props["aria-label"]
            ? undefined
            : (props["aria-labelledby"] ?? (dialog.hasTitle ? dialog.titleId : undefined))
        }
        aria-describedby={
          props["aria-describedby"] ?? (dialog.hasDescription ? dialog.descriptionId : undefined)
        }
        inert={!dialog.open}
        tabIndex={-1}
        data-lg-dialog-popup=""
        style={
          {
            width,
            borderRadius: `${radius}px ${radius}px ${lowerRadius}px ${lowerRadius}px`,
            "--lg-dialog-radius": `${radius}px`,
            ...style,
          } as CSSProperties
        }
        onKeyDown={chain(handleKeyDown, onKeyDown)}
      >
        <SurfaceContext value={surface}>
          <div ref={content} data-lg-dialog-content="" data-lg-ignore="">
            <InsideModal value={true}>{children}</InsideModal>
          </div>
        </SurfaceContext>
      </div>
    </div>
  );
}

export interface GlassDialogTitleProps extends ComponentPropsWithRef<"h2"> {}

/** The dialog's heading, wired automatically to `aria-labelledby`. */
export function GlassDialogTitle({ id, children, ...props }: GlassDialogTitleProps) {
  const dialog = useDialog("GlassDialogTitle");
  const register = dialog.registerTitle;
  useIsomorphicLayoutEffect(() => register(), [register]);
  return (
    <h2 {...props} id={id ?? dialog.titleId} data-lg-dialog-title="">
      {children}
    </h2>
  );
}

export interface GlassDialogDescriptionProps extends ComponentPropsWithRef<"p"> {}

/** Supporting copy beneath the title, wired automatically to `aria-describedby`. */
export function GlassDialogDescription({ id, ...props }: GlassDialogDescriptionProps) {
  const dialog = useDialog("GlassDialogDescription");
  const register = dialog.registerDescription;
  useIsomorphicLayoutEffect(() => register(), [register]);
  return <p {...props} id={id ?? dialog.descriptionId} data-lg-dialog-description="" />;
}

export interface GlassDialogActionsProps extends ComponentPropsWithRef<"div"> {
  /** Lay action pills in a row or stacked vertically. Default: "horizontal". */
  direction?: DialogActionsDirection;
}

/** Row or stack of capsule action pills at the bottom of the dialog. */
export function GlassDialogActions({
  direction = "horizontal",
  ...props
}: GlassDialogActionsProps) {
  return <div {...props} data-lg-dialog-actions="" data-direction={direction} />;
}

export interface GlassDialogActionProps extends ComponentPropsWithRef<"button"> {
  /** Visual prominence of the capsule button. Default: "secondary". */
  variant?: DialogActionVariant;
  /** Close the dialog after clicking unless `onClick` calls `preventDefault()`. Default: true. */
  closeOnClick?: boolean;
  /** Custom fill color for primary or destructive buttons. */
  tint?: string | null;
}

/** A capsule action button inside `GlassDialogActions`. */
export function GlassDialogAction({
  variant = "secondary",
  closeOnClick = true,
  tint,
  type = "button",
  onClick,
  style,
  ...props
}: GlassDialogActionProps) {
  const dialog = useDialog("GlassDialogAction");
  return (
    <ActionButton
      {...props}
      type={type}
      data-lg-dialog-action={variant}
      style={tint ? ({ "--lg-dialog-action-bg": tint, ...style } as CSSProperties) : style}
      onClick={(event) => {
        onClick?.(event);
        if (closeOnClick && !event.defaultPrevented) dialog.setOpen(false);
      }}
    />
  );
}

export interface GlassDialogCloseProps extends GlassDialogActionProps {}

/** A secondary button that closes the dialog. */
export function GlassDialogClose({
  variant = "secondary",
  closeOnClick = true,
  ...props
}: GlassDialogCloseProps) {
  return <GlassDialogAction {...props} variant={variant} closeOnClick={closeOnClick} />;
}
