/** Logical events, not assumptions about a device's available actuators. */
export type GlassHaptic = "selection" | "toggle" | "boundary" | "detent" | "longPress";
export type GlassHapticHandler = (kind: GlassHaptic) => void;
export declare const HapticContext: import("react").Context<GlassHapticHandler | undefined>;
export declare const useGlassHaptic: () => GlassHapticHandler | undefined;
/** An opt-in web adapter. Hosts supply durations, or a native handler instead. */
export declare function vibrationFeedback(durations: Partial<Record<GlassHaptic, number>>): GlassHapticHandler;
