import { createContext, useContext } from "react";

/** Logical events, not assumptions about a device's available actuators. */
export type GlassHaptic = "selection" | "toggle" | "boundary" | "detent" | "longPress";
export type GlassHapticHandler = (kind: GlassHaptic) => void;

export const HapticContext = createContext<GlassHapticHandler | undefined>(undefined);
export const useGlassHaptic = () => useContext(HapticContext);

/** An opt-in web adapter. Hosts supply durations, or a native handler instead. */
export function vibrationFeedback(durations: Partial<Record<GlassHaptic, number>>): GlassHapticHandler {
  return kind => {
    const ms = durations[kind];
    if (!ms || !Number.isFinite(ms) || ms < 0 || typeof navigator === "undefined") return;
    if (typeof navigator.vibrate !== "function") return;
    try {
      navigator.vibrate(ms);
    } catch {
      // The host may block vibration even when it exposes the API.
    }
  };
}
