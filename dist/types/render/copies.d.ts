/**
 * Image files of the glass on screen (see `copy` in worker.ts), put up in place of the canvases
 * while the browser has taken the graphics away: canvases are empty then, images are not.
 */
export declare class Copies {
    private readonly bySurface;
    private shown;
    private hiding;
    add(surface: number, canvas: HTMLCanvasElement): void;
    keep(surface: number, file: Blob): void;
    show(): void;
    hide(): void;
    remove(surface: number): void;
    clear(): void;
    private uncover;
}
