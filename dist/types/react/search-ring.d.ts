export declare function searchRingPath(width: number, height: number): string;
export declare function fitSearchRing(svg: SVGSVGElement, width: number, height: number): void;
export interface RingSample {
    frame: number;
    at: number;
    width: number;
    height: number;
    x: number;
}
/** Follow the worker's presented frame, including a reversal with frames still in flight. */
export declare function presentedRing(samples: RingSample[], shown: number, now: number): RingSample;
