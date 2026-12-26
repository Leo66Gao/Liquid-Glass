/**
 * Everything the page and the render worker say to each other. The page owns the DOM: it
 * captures what is drawn into a display list, measures glass surfaces and drives motion. The
 * worker owns the GPU: it repaints the display list, frosts it and draws glass over it into each
 * surface's canvas. Nothing else crosses the boundary.
 *
 * Units: CSS pixels unless a name says otherwise. Colors are straight (not premultiplied) RGBA
 * in 0..1. All positions are in viewport coordinates of the scene root at the moment they were
 * captured or measured.
 */

export type Rgba = readonly [r: number, g: number, b: number, a: number];

/**
 * Corner radii, clockwise from the top left. Glass draws them as continuous corners (`Shape`'s
 * `smoothing`); display list items, which redraw CSS boxes, as circular ones.
 */
export type Radii = readonly [
  topLeft: number,
  topRight: number,
  bottomRight: number,
  bottomLeft: number,
];

export interface Rect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

// ---------------------------------------------------------------------------------------------
// Display list
// ---------------------------------------------------------------------------------------------

/**
 * A scroll container whose content moves under glass without a recapture. Id 0 is the viewport
 * itself. Items record which scroller they scroll with; every frame says how far each scroller
 * has moved since capture, and the worker shifts its items (and clips) by that much.
 */
export interface Scroller {
  readonly id: number;
  /** The scroller this one scrolls with (0 for the viewport). */
  readonly parent: number;
}

/** A rectangle, optionally rounded, that clips the items referring to it. */
export interface Clip {
  readonly id: number;
  /** The clip this one is nested in (0 for none). */
  readonly parent: number;
  readonly scroller: number;
  readonly rect: Rect;
  readonly radii: Radii;
}

export interface BoxShadow {
  readonly x: number;
  readonly y: number;
  readonly blur: number;
  readonly spread: number;
  readonly color: Rgba;
}

interface ItemBase {
  /** Stable while the node it came from lives; a recapture replaces items by key. */
  readonly key: number;
  /**
   * The glass surface this item is drawn on (0 for the page). An item owned by a surface is
   * painted after that surface's glass, so glass above it refracts both.
   */
  readonly owner: number;
  /** Paint order within the whole page, ascending. */
  readonly order: number;
  readonly scroller: number;
  readonly clip: number;
  /** Product of every ancestor's opacity. */
  readonly opacity: number;
}

/** A filled, bordered, shadowed, rounded rectangle: every CSS box background. */
export interface BoxItem extends ItemBase {
  readonly kind: "box";
  readonly rect: Rect;
  readonly radii: Radii;
  readonly fill: Rgba;
  /** Border widths, clockwise from the top. All zero for none. */
  readonly border: readonly [top: number, right: number, bottom: number, left: number];
  readonly borderColor: Rgba;
  readonly shadows: readonly BoxShadow[];
}

/**
 * A bitmap placed on the page: a text run rasterised with its color, an image, an icon, a
 * gradient, a video or canvas frame. `bitmap` names an entry sent in `BitmapUpload`.
 */
export interface BitmapItem extends ItemBase {
  readonly kind: "bitmap";
  readonly rect: Rect;
  readonly radii: Radii;
  readonly bitmap: number;
  /** The part of the bitmap to draw, in bitmap pixels. */
  readonly source: Rect;
}

export type Item = BoxItem | BitmapItem;

export interface BitmapUpload {
  readonly id: number;
  readonly image: ImageBitmap;
  /** Taken from a 2D canvas: some engines upload these with straight alpha. */
  readonly snapshot: boolean;
}

/**
 * A change to the display list. The first capture sends everything with `reset`; after that
 * only what changed. Removing an item frees nothing by itself; bitmaps are freed with
 * `releaseBitmaps` once no item uses them.
 */
export interface DisplayListPatch {
  readonly reset: boolean;
  readonly scrollers: readonly Scroller[];
  readonly clips: readonly Clip[];
  readonly upsert: readonly Item[];
  readonly remove: readonly number[];
  readonly bitmaps: readonly BitmapUpload[];
  readonly releaseBitmaps: readonly number[];
  /** Color drawn where the page is transparent (an app over a see-through window). */
  readonly backdrop: Rgba;
}

// ---------------------------------------------------------------------------------------------
// Glass
// ---------------------------------------------------------------------------------------------

export type MaterialKind = "regular" | "clear";

export type Appearance = "light" | "dark";

/**
 * How a surface's glass looks. The page resolves every option to numbers before sending, so the
 * worker never guesses. `core/material.ts` turns a kind, an appearance and a size into these.
 */
export interface Material {
  readonly kind: MaterialKind;
  readonly appearance: Appearance;
  /** Gaussian sigma of the frost, CSS px. 0 for sharp (clear) glass. */
  readonly frost: number;
  /** How deep the rim's bend runs, CSS px. */
  readonly bezel: number;
  /**
   * How far the very rim looks inward, as a share of the corner radius: a point on the edge
   * shows what is `pull × radius` further in, falling off as (1 − depth / bezel)^falloff.
   * A zero exponent selects a circular lens with pull relative to half the short side.
   */
  readonly pull: number;
  readonly falloff: number;
  /** How much color from just outside the edge spills onto the rim, 0..1. Large glass only. */
  readonly bleed: number;
  /** How much of the refracted image is the sharp backdrop, the rest its frost. 1 on small glass. */
  readonly sharp: number;
  /**
   * The veil: an unrefracted frost laid over the refracted image. `lighten` (light glass, above
   * 0) or darken (dark glass, below 0) keeps whichever is lighter or darker, `fill` covers.
   */
  readonly lighten: number;
  readonly fill: number;
  /** How far apart the veil reads the frost, CSS px: its width is √(frost² + spread² / 2). */
  readonly spread?: number;
  /**
   * The face's tone on luma: lift + gain x luma, with `saturation` around it. `curve` holds
   * bright content down first (dark glass): luma x (1 - curve x luma).
   */
  readonly lift: number;
  readonly gain: number;
  readonly curve: number;
  readonly saturation: number;
  /** Light on the top and bottom edges: added in full, and as a multiple of what is there. */
  readonly shine: number;
  readonly sheen: number;
  /** The dark line just outside the edge: its strength, and the cosine its fade ends at.
   * Regular glass gives a negative one instead: how suddenly the line deepens at the flanks. */
  readonly hairline: number;
  readonly hairlineCap: number;
  /** Strength of the sharp part of the edge light, 1 by default. 2: a Mac popover's rim, a thin
   * dark line and a thin light one all the way round. */
  readonly crisp?: number;
  /** Optional color laid over the body, alpha is its strength. */
  readonly tint: Rgba | null;
  /** 0..1: how far the glass has turned into a solid page, as a tall sheet does. */
  readonly solid?: number;
  /**
   * A black layer between the backdrop and the glass, 0..1: how much of what is behind is
   * dimmed before the glass draws it. Clear glass over bright content needs it;
   * `core/adapt.ts` sets it from what the worker measures behind the surface.
   */
  readonly dim: number;
  /** Colored the way iPhone glass is rather than a Mac's (see `tintedP3` in the shader). */
  readonly touch?: boolean;
  readonly shadow: BoxShadow | null;
  /**
   * Specular glass: the axis its two moving highlights lie on, radians on screen (y down,
   * following the pointer or the device's tilt). Null: the fixed light from above.
   */
  readonly lightAngle?: number | null;
}

/** Whose glass: a Mac's, or an iPhone's and iPad's. */
export type Platform = "mac" | "ios";

export type ShapeRole = "body" | "lens" | "pill" | "thumb" | "slider";

/**
 * One rounded rectangle of glass inside a surface, in the surface's own (untransformed) CSS px.
 * Shapes of one surface melt into each other as they near (`merge` is the largest blend radius).
 */
export interface Shape {
  readonly role: ShapeRole;
  readonly rect: Rect;
  /** Negative ones make a square rect stand on its corner, rounded by as much: a popover's tip. */
  readonly radii: Radii;
  /**
   * How the corners curve: 0 for circular arcs, 1 for continuous corners, which
   * leave the edges gradually (a radius-r corner starts 1.3 r from the corner). A corner with no
   * room for that (a capsule's ends) is drawn rounder, down to a circle. Default: the surface's
   * `smoothing`, which defaults to 1; the scene fills it in before a frame is sent.
   */
  readonly smoothing?: number;
  /** 0..1: a lifted lens magnifies and casts a stronger shadow. */
  readonly lift: number;
  /** Geometry spring for lens displacement, including overshoot. Defaults to lift. */
  readonly expansion?: number;
  /** Center magnification, 1 for none. */
  readonly magnify: number;
  readonly alpha: number;
  readonly merge: number;
  /** Desktop glass container spacing in CSS pixels. */
  readonly containerSpacing?: number;
  /** Gradually narrow the glass joining two moving morph pieces. */
  readonly taperMerge?: boolean;
  readonly tint: Rgba | null;
  /** Tint of labels seen through this bar's selection pill and moving lens. */
  readonly selectionColor?: Rgba;
  /** Lifted selections share refraction and dispersion, with distinct surface lighting. */
  readonly selectionLens?: "tab" | "segment";
  /** Remap captured labels with a deforming button body. */
  readonly stretchLabels?: boolean;
  /** Touch brightness 0..1, or -1 for the shade of a button held down with a mouse. */
  readonly light: number;
  /** A lone body in this outline instead of its rounded rect. */
  readonly outline?: Outline;
  /** Light around a mouse press: where it is, in the surface's px, and how strong, 0..1. */
  readonly glow?: { readonly x: number; readonly y: number; readonly strength: number };
}

/** Any outline as glass, such as letters: how much of each texel it covers. */
export interface Outline {
  /** Never used twice, so equal ids mean the same outline. */
  readonly id: number;
  /** Where the texels lie, in the surface's px. */
  readonly rect: Rect;
  readonly columns: number;
  readonly rows: number;
  /** 0..255, row by row from the top. */
  readonly alpha: Uint8Array;
}

/** A glass surface for one frame. */
export interface SurfaceFrame {
  readonly id: number;
  /** Stacking rank, ascending: a higher rank sees every lower surface in its backdrop. */
  readonly rank: number;
  /** Where the surface's border box is on screen now (after CSS transforms). */
  readonly screen: Rect;
  /** The surface's border box size before transforms; shapes are in these units. */
  readonly size: { readonly width: number; readonly height: number };
  readonly shapes: readonly Shape[];
  readonly material: Material;
  readonly opacity: number;
  /**
   * How far the canvas reaches outside the border box on each side (top, right, bottom, left),
   * for shadows and shapes that overhang. A side can be trimmed so the canvas never makes the
   * page scroll further.
   */
  readonly bleed: readonly [top: number, right: number, bottom: number, left: number];
  /** Whether items owned by this surface are drawn by the worker on top of the glass. */
  readonly labelsInGlass: boolean;
}

// ---------------------------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------------------------

export interface FrameMessage {
  readonly type: "frame";
  /** Request IDs of the surfaces actually redrawn, only during a frame trace. */
  readonly trace?: boolean;
  readonly sequence: number;
  /** performance.now() on the page when the frame's inputs were read. */
  readonly time: number;
  /**
   * When to show the frame, ms since the epoch: it is drawn at once and then waits for this, so
   * that it makes the same refresh whether drawing it took one ms or six. Left out where the
   * browser shows frames in step with the display by itself.
   */
  readonly due?: number;
  readonly viewport: { readonly width: number; readonly height: number; readonly dpr: number };
  /** Flat [scrollerId, dx, dy, ...]: how far each scroller has moved since capture. */
  readonly scroll: Float32Array;
  /** The surfaces that can show or read something inside the viewport. */
  readonly surfaces: readonly SurfaceFrame[];
  /** Where the other visible surfaces are, so items captured for them are anchored on time. */
  readonly offscreen: readonly SurfacePlace[];
}

/** Where a surface is, without what it shows. */
export type SurfacePlace = Pick<SurfaceFrame, "id" | "screen" | "size">;

/**
 * A surface as the page posts it: `material` and `shapes` are left out while they are the ones
 * last posted for that surface since it was attached. The worker fills them in from what it kept.
 */
export type SurfaceUpdate = Omit<SurfaceFrame, "material" | "shapes"> & {
  readonly material?: Material;
  readonly shapes?: readonly Shape[];
};

/** A frame as the page posts it (see `SurfaceUpdate`). */
export interface FrameUpdate extends Omit<FrameMessage, "type" | "surfaces"> {
  readonly type: "frame";
  readonly surfaces: readonly SurfaceUpdate[];
}

/**
 * Motion a scene's surfaces can show beyond what they show at rest, so the worker links the
 * shaders for it before anyone touches them: "thumb", a switch's or slider's lifted thumb (a
 * lens without a body); "lens", a tab bar's or segmented control's lens over its body.
 */
export type PreparedMotion = "thumb" | "lens";

export type PageMessage =
  | {
      readonly type: "start";
      /** True on iOS and iPadOS: present frames without waiting for the page's rendering update. */
      readonly desynchronized: boolean;
      readonly telemetry: boolean;
      readonly epoch?: number;
    }
  /** Without a `canvas` its pictures are sent back, and the page shows them (see `Picture`). */
  | { readonly type: "attach"; readonly surface: number; readonly canvas?: OffscreenCanvas }
  | { readonly type: "detach"; readonly surface: number }
  | { readonly type: "display"; readonly patch: DisplayListPatch }
  | FrameUpdate
  /** Whether anyone reads the worker's counters; it counts nothing while nobody does. */
  | { readonly type: "telemetry"; readonly enabled: boolean }
  /** What the scene's surfaces can show (replaces what was said before). */
  | { readonly type: "prepare"; readonly motion: readonly PreparedMotion[] }
  /** Clear scene state so a pooled worker can serve a new scene without recompiling shaders. */
  | { readonly type: "reset"; readonly epoch: number }
  | { readonly type: "dispose" };

/**
 * What is behind a surface, measured by the worker on the backdrop it reads, over the body's
 * box. All 0..1, on luma (Rec. 709 weights of the sRGB-encoded color). Sent when a surface is
 * redrawn and its reading moved; the page decides what to do with it (core/adapt.ts).
 */
export interface BackdropReading {
  readonly id: number;
  /** Mean luma. */
  readonly luma: number;
  /** Twice the standard deviation of luma: 0 over a flat color, near 1 over black text on white. */
  readonly contrast: number;
  /** Share of the area brighter than 0.6 luma. */
  readonly bright: number;
  /**
   * Fine detail: the mean luma step between points 1.5 px apart, doubled. Near 0 over flat
   * color and soft photos, higher over running text.
   */
  readonly detail: number;
}

/**
 * What a surface shows from this frame on. A canvas the worker draws into reaches the screen on
 * its own time, a frame before or after what the page moved for it. A group's labels move apart,
 * each on its own glass, so the page shows its picture itself, together with them.
 */
export interface Picture {
  readonly surface: number;
  readonly image: ImageBitmap;
}

export type WorkerMessage =
  | { readonly type: "lost"; readonly story: string; readonly epoch?: number }
  | {
      /** Glass at rest as image files, shown while the browser has taken the graphics away. */
      readonly type: "copies";
      readonly copies: readonly { readonly surface: number; readonly file: Blob }[];
      readonly epoch?: number;
    }
  | { readonly type: "ready"; readonly epoch?: number }
  | {
      readonly type: "backdrop";
      readonly readings: readonly BackdropReading[];
      readonly epoch?: number;
    }
  | {
      readonly type: "presented";
      readonly sequence: number;
      readonly at: number;
      readonly redrawn?: readonly number[];
      readonly pictures?: readonly Picture[];
      readonly epoch?: number;
    }
  | { readonly type: "telemetry"; readonly counters: TelemetryCounters; readonly epoch?: number }
  | { readonly type: "error"; readonly message: string; readonly epoch?: number };

/** Counts and summed milliseconds since the last report, keyed by counter name. */
export type TelemetryCounters = Readonly<
  Record<string, { readonly count: number; readonly ms: number }>
>;
