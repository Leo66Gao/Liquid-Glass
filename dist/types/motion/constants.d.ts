/** UiUi response periods are in seconds. Distances use CSS pixels. */
export declare const press: {
    readonly pullLimit: 32;
    readonly actionLimit: 4;
};
export declare const lens: {
    readonly settle: {
        readonly dampingRatio: 0.85;
        readonly response: 0.4;
    };
    /** Seconds in which a dragged lens closes most of its distance to the pointer. */
    readonly catchUp: 0.03;
    /** The fastest a release may throw the lens, px/s. */
    readonly maxSpeed: 1800;
    /** The furthest it is thrown past where a drag can take it, px. */
    readonly overshoot: 2;
    readonly size: {
        readonly dampingRatio: 1;
        readonly response: 0.25;
    };
    readonly releaseDistance: 8;
    /** How far a pull must go to count as one, px. */
    readonly intent: 10;
};
/** A faint pill on the segment under a hovering pointer, sliding between segments. */
export declare const lensHover: {
    readonly fade: {
        readonly dampingRatio: 1;
        readonly response: 0.16;
    };
    readonly slide: {
        readonly dampingRatio: 0.9;
        readonly response: 0.15;
    };
    /** The hover pill's opacity, as a share of the selected pill's. */
    readonly ink: 0.48;
};
/** A pill that follows the row under a pointer in lists and menus. */
export declare const highlight: {
    readonly fade: {
        readonly dampingRatio: 1;
        readonly response: 0.28;
    };
    readonly slide: {
        readonly dampingRatio: 0.9;
        readonly response: 0.15;
    };
    readonly leadSeconds: 0.012;
    readonly maxLead: 0.18;
};
export declare const slider: {
    readonly follow: {
        readonly dampingRatio: 1;
        readonly response: 0.4;
    };
    readonly seek: {
        readonly dampingRatio: 0.8;
        readonly response: 0.4;
    };
    readonly mouseSeek: {
        readonly dampingRatio: 1;
        readonly response: 0.3;
    };
    /** Seconds in which a drag out of that glide closes most of the distance to the pointer. */
    readonly catchUp: 0.03;
    readonly pullLimit: 12;
    readonly trackSqueeze: 0.068;
    readonly stretch: 0.03;
    readonly drift: 0.045;
    readonly projection: 0.099;
    readonly minimumProjection: 10;
};
export declare const thumb: {
    readonly pointerOn: {
        readonly dampingRatio: 0.7;
        readonly response: 0.495;
    };
    readonly pointerOff: {
        readonly dampingRatio: 0.76;
        readonly response: 0.445;
    };
    readonly travel: {
        readonly dampingRatio: 1;
        readonly response: 0.3;
    };
    readonly wellOn: {
        readonly dampingRatio: 1;
        readonly response: 0.68;
    };
    readonly wellOff: {
        readonly dampingRatio: 1;
        readonly response: 0.4;
    };
    readonly pointerWell: {
        readonly dampingRatio: 1;
        readonly response: 0.3;
    };
    readonly pullLimit: 12;
    readonly tapSlop: 6;
    readonly dragCommit: 25;
};
