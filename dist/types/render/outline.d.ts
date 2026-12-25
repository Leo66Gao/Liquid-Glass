import type { Outline } from "../protocol";
/** Where an outline's edge is: for every texel how far, which way, and how thick its strokes are. */
export interface OutlineField {
    /** RGBA per texel: distance (negative inside, CSS px), the outward normal's x and y, 0. */
    readonly texels: Float32Array;
    /** Half the usual width of a stroke, CSS px. */
    readonly stem: number;
}
export declare function outlineField({ rect, columns, rows, alpha }: Outline): OutlineField;
