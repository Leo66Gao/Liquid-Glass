export declare function createDeform(): {
    advance: (dt: number, x: number, w: number, h: number) => void;
    reset: () => void;
    save(): () => void;
    readonly sx: number;
    readonly sy: number;
    readonly offset: number;
    readonly moving: boolean;
};
