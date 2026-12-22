import type { Shape } from "../protocol";
/** Farthest ambient light sample along a glass body's outward normal, in local CSS px. */
export declare const REFLECTION_REACH = 60;
/** Keep main-thread culling and worker backdrop preparation in agreement. */
export declare function backdropMargin(shape: Shape): number;
