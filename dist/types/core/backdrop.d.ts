import type { Shape } from "../protocol";
/** Farthest ambient light sample along a glass body's outward normal, in local CSS px. */
export declare const REFLECTION_REACH = 60;
/**
 * How far past `shape` its glass reads. Without `reflections`, leaving out the faint light its
 * rim takes from farther away. Keeps main-thread culling and worker preparation in agreement.
 */
export declare function backdropMargin(shape: Shape, reflections?: boolean): number;
