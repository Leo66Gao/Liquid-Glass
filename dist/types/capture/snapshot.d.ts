export declare const penVersion: () => number;
/** Draw snapshots in memory from now on. False if they already were. */
export declare function keepInMemory(): boolean;
/** The context to draw a snapshot with. */
export declare const penOf: (canvas: OffscreenCanvas) => OffscreenCanvasRenderingContext2D | null;
export declare function snapshot(canvas: OffscreenCanvas): ImageBitmap;
export declare function isSnapshot(image: ImageBitmap): boolean;
