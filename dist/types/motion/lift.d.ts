export declare function createLensLift(small: boolean): {
    press(now: number): void;
    release(now: number): void;
    reset(raised: boolean): void;
    advance: (now: number) => void;
    save(): () => void;
    readonly raised: boolean;
    readonly expansion: number;
    readonly progress: number;
    readonly moving: boolean;
};
