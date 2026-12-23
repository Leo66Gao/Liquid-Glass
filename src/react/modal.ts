import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { GlassScene } from "../scene/scene";
import { SceneContext } from "./hooks";

/**
 * While an alert, sheet or popover is up, an iPhone takes the color out of the page behind it: main
 * buttons turn into plain glass, sliders and selections gray. Counted per scene, as they nest.
 */
const open = new WeakMap<GlassScene, number>();
const listeners = new Set<() => void>();

/** Whether this is inside such a panel, whose own controls keep their color. */
export const InsideModal = createContext(false);

export function useModal(shown: boolean) {
  const scene = useContext(SceneContext)?.scene ?? null;
  useEffect(() => {
    if (!shown || !scene || scene.platform !== "ios") return;
    const change = (by: number) => {
      const count = (open.get(scene) ?? 0) + by;
      open.set(scene, count);
      scene.root.toggleAttribute("data-lg-behind", count > 0);
      for (const listener of listeners) listener();
    };
    change(1);
    return () => change(-1);
  }, [shown, scene]);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Whether what this renders is on the page behind an open panel, on an iPhone. */
export function useBehindModal(): boolean {
  const scene = useContext(SceneContext)?.scene ?? null;
  const inside = useContext(InsideModal);
  const behind = useSyncExternalStore(
    subscribe,
    () => !!scene && (open.get(scene) ?? 0) > 0,
    () => false,
  );
  return behind && !inside;
}
