import type { Radii, Rect, Rgba, Shape, ShapeRole } from "../protocol";
/** A shape with everything but its role, rect and corners at rest. */
export declare const shape: (role: ShapeRole, rect: Rect, radii: Radii, extra?: {
    lift?: number;
    expansion?: number;
    magnify?: number;
    alpha?: number;
    merge?: number;
    tint?: Rgba | null;
    selectionColor?: Rgba;
    selectionLens?: Shape["selectionLens"];
    stretchLabels?: boolean;
    light?: number;
    glow?: Shape["glow"];
    smoothing?: number;
}) => Shape;
/** Shapes that differ by less than this are the same frame; nothing needs posting. */
export declare function sameShapes(a: readonly Shape[], b: readonly Shape[], epsilon?: number): boolean;
