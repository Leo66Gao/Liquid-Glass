import { useEffect, useId, useRef, useState, type ReactNode, type ComponentPropsWithRef, type RefObject } from "react";
import { GlassSurface, type GlassSurfaceProps } from "./surface";
import { ActionButton } from "./button";
import { GlassButton } from "./button";
import { macLike, glideStyle, prefersReducedMotion, runMotion, useControllable, useGlassScene, useIsomorphicLayoutEffect, useMergedRef } from "./hooks";
import { useGlassTransition } from "./transition";

/** A macOS notification's slide, filmed on macOS 27.3: place, fade and blur share one spring. */
const SLIDE = { openResponse: 0.317, openDamping: 1, closeResponse: 0.29, closeDamping: 1 };
/** How far past its own width it starts, and how soft it is there, CSS px. */
const PAST = 16;
const SOFT = 4;
/**
 * An iPhone's banner, filmed on iOS 27.3: it drops from above the screen's top edge a little too far
 * and back, and widens from a sixth of its width on a slower spring.
 */
const DROP = { openResponse: 0.562, openDamping: 0.63, closeResponse: 0.372, closeDamping: 0.8 };
const WIDEN = { openResponse: 0.865, openDamping: 0.74, closeResponse: 0.372, closeDamping: 0.8 };
const NARROW = 0.17;
/** How far above the screen it starts, and the longest way down for one placed lower, CSS px. */
const ABOVE = 17;
const LONGEST = 160;

export interface GlassNotificationProps extends Omit<GlassSurfaceProps, "title" | "as"> {
  title: ReactNode;
  icon?: ReactNode;
  /** When it came, such as "now". Shown small at the end of the title's line. */
  time?: ReactNode;
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
  dismissLabel?: string;
}

/** Persistent in-app status. The parent owns removal. Only the message is announced. */
export function GlassNotification({
  title, icon, time, action, onDismiss, dismissLabel = "Dismiss", children, ref, ...props
}: GlassNotificationProps) {
  const scene = useGlassScene();
  const node = useRef<HTMLDivElement>(null);
  const merged = useMergedRef<HTMLDivElement>(node, ref as React.Ref<HTMLDivElement>);
  const [leaving, leave] = useState(false);
  const mac = macLike(scene);
  const drop = useRef({ shown: 0, way: 0 });
  // On an iPhone only the first card drops in like a banner. Those a stack unfolds keep a short fall.
  const slides = () => mac || !node.current?.previousElementSibling;
  useIsomorphicLayoutEffect(() => {
    node.current?.toggleAttribute("data-lg-slides", slides());
  }, [mac]);
  useGlassTransition(!leaving, false, (v) => {
    const el = node.current;
    if (!mac && el) {
      // Measured before the first frame moves it, and again when it leaves.
      if (v === 0 || v === 1) drop.current.way = Math.min(LONGEST, el.getBoundingClientRect().bottom + ABOVE);
      drop.current.shown = v;
    }
  }, { ...(mac ? SLIDE : DROP), waitForGlass: node, movesLayout: false });
  useGlassTransition(!leaving, false, (v) => {
    const el = node.current;
    if (!el || !slides()) return;
    const away = 1 - v;
    let soft: number;
    if (mac) {
      glideStyle(scene, el, {
        transform: v === 1 ? "" : `translate3d(${(away * (el.offsetWidth + PAST)).toFixed(2)}px,0,0)`,
        opacity: v === 1 ? "" : String(Math.min(1, Math.max(0, v))),
      });
      soft = away * SOFT;
    } else {
      const { shown, way } = drop.current;
      const wide = NARROW + (1 - NARROW) * Math.max(0, v);
      const rest = v === 1 && shown === 1;
      glideStyle(scene, el, {
        transform: rest ? "" : `translate3d(0,${(Math.max(-1, shown - 1) * way).toFixed(2)}px,0) scale(${wide.toFixed(4)},1)`,
        opacity: rest ? "" : String(Math.min(1, Math.max(0, v * 12))),
      });
      soft = SOFT * Math.max(0, 1 - v / 0.6);
    }
    soft = Math.round(soft * 2) / 2;
    if (soft > 0) el.style.setProperty("--_lg-soft", `blur(${soft}px)`);
    else el.style.removeProperty("--_lg-soft");
  }, { ...(mac ? SLIDE : WIDEN), waitForGlass: node, onRest: () => { if (leaving) onDismiss?.(); } });
  return <GlassSurface floating="banner" enter adaptive={false} radius={mac ? 20 : 23} {...props} ref={merged} data-lg-notification="">
    {icon && <span aria-hidden="true">{icon}</span>}
    <div role="status" aria-atomic="true">
      <strong>{title}</strong>
      {children}
    </div>
    {time && <time>{time}</time>}
    {action && <ActionButton type="button" onClick={action.onClick}>{action.label}</ActionButton>}
    {onDismiss && <ActionButton type="button" aria-label={dismissLabel} onClick={() => leave(true)}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
        <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </ActionButton>}
  </GlassSurface>;
}

/** Whatever stays in the stack glides to its new place when others come, go or fold away. */
function useRestack(cards: RefObject<HTMLDivElement | null>, items: readonly unknown[], all: boolean) {
  const scene = useGlassScene();
  const places = useRef(new Map<HTMLElement, number>());
  /** What is still on its way: how far it has to go and how fast it moves, px and px/s. */
  const moving = useRef(new Map<HTMLElement, { away: number; speed: number }>());
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => {
    stop.current?.();
    stop.current = null;
  }, []);
  useIsomorphicLayoutEffect(() => {
    const list = cards.current;
    const more = list?.nextElementSibling;
    const rows = [...(list?.children ?? []), ...(more ? [more] : [])] as HTMLElement[];
    const before = places.current;
    places.current = new Map(rows.map((row) => [row, row.offsetTop]));
    for (const row of moving.current.keys()) if (!places.current.has(row)) moving.current.delete(row);
    if (prefersReducedMotion()) return;
    for (const [row, top] of places.current) {
      const from = before.get(row);
      if (from === undefined || from === top) continue;
      const motion = moving.current.get(row) ?? { away: 0, speed: 0 };
      motion.away += from - top;
      moving.current.set(row, motion);
      row.style.translate = `0 ${motion.away}px`;
    }
    if (!moving.current.size || stop.current) return;
    let last = 0;
    const rate = (2 * Math.PI) / SLIDE.closeResponse;
    stop.current = runMotion(scene, (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 120;
      last = now;
      const fade = Math.exp(-rate * dt);
      for (const [row, motion] of moving.current) {
        // A critically damped spring, stepped exactly.
        const push = motion.speed + rate * motion.away;
        motion.away = (motion.away + push * dt) * fade;
        motion.speed = push * fade - rate * motion.away;
        if (Math.abs(motion.away) < 0.1 && Math.abs(motion.speed) < 5) {
          moving.current.delete(row);
          row.style.translate = "";
        } else row.style.translate = `0 ${motion.away.toFixed(2)}px`;
      }
      if (!moving.current.size) stop.current = null;
      return moving.current.size > 0;
    }, true);
  }, [items, all]);
}

export interface GlassNotificationStackProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  /** Newest first. Give each item a stable ID for focus and removal. */
  items: readonly (GlassNotificationProps & { id: string })[];
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  moreLabel?: (count: number) => string;
  lessLabel?: string;
}

export function GlassNotificationStack({
  items, expanded, defaultExpanded = false, onExpandedChange,
  moreLabel = count => "Show " + count + " more", lessLabel = "Show less", ...props
}: GlassNotificationStackProps) {
  const [all, show] = useControllable(expanded, defaultExpanded, onExpandedChange);
  const list = useId();
  const cards = useRef<HTMLDivElement>(null);
  useRestack(cards, items, all);
  if (!items.length) return null;
  return <div {...props} data-lg-notifications="">
    <div id={list} ref={cards}>
      {(all ? items : items.slice(0, 1)).map(item =>
        <GlassNotification key={item.id} {...item} />
      )}
    </div>
    {items.length > 1 && <GlassButton type="button" aria-expanded={all} aria-controls={list}
      onClick={() => show(!all)}>{all ? lessLabel : moreLabel(items.length - 1)}</GlassButton>}
  </div>;
}
