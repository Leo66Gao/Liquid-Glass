/** UiUi response periods are in seconds. Distances use CSS pixels. */
export const press = { pullLimit: 32, actionLimit: 4 } as const;

export const lens = {
  settle: { dampingRatio: 0.85, response: 0.4 },
  /** Seconds in which a dragged lens closes most of its distance to the pointer. */
  catchUp: 0.03,
  /** The fastest a release may throw the lens, px/s. */
  maxSpeed: 1800,
  /** The furthest it is thrown past where a drag can take it, px. */
  overshoot: 2,
  size: { dampingRatio: 1, response: 0.25 },
  releaseDistance: 8,
  /** How far a pull must go to count as one, px. */
  intent: 10,
} as const;

/** A faint pill on the segment under a hovering pointer, sliding between segments. */
export const lensHover = {
  fade: { dampingRatio: 1, response: 0.16 },
  slide: { dampingRatio: 0.9, response: 0.15 },
  /** The hover pill's opacity, as a share of the selected pill's. */
  ink: 0.48,
} as const;

/** A pill that follows the row under a pointer in lists and menus. */
export const highlight = {
  fade: { dampingRatio: 1, response: 0.28 },
  slide: { dampingRatio: 0.9, response: 0.15 },
  leadSeconds: 0.012,
  maxLead: 0.18,
} as const;

export const slider = {
  follow: { dampingRatio: 1, response: 0.4 },
  seek: { dampingRatio: 0.8, response: 0.4 },
  // NSSlider, macOS 27.3: a click on the track glides the solid knob there.
  mouseSeek: { dampingRatio: 1, response: 0.3 },
  /** Seconds in which a drag out of that glide closes most of the distance to the pointer. */
  catchUp: 0.03,
  pullLimit: 12,
  // UISlider, iOS 27.3, filmed just past its end: the line went from 6 to 5.59 pt thick, its near
  // end moved 0.72 pt and its far one 0.36. However hard the pull, it goes no further than that.
  trackSqueeze: 0.068,
  stretch: 0.03,
  drift: 0.045,
  projection: 0.099,
  minimumProjection: 10,
} as const;

export const thumb = {
  // NSSwitch, macOS 27.3, extra large, 2x. Held midpoint crossings.
  // Response is in seconds. Excludes capture/presentation delay.
  pointerOn: { dampingRatio: 0.70, response: 0.495 },
  pointerOff: { dampingRatio: 0.76, response: 0.445 },
  travel: { dampingRatio: 1, response: 0.3 },
  wellOn: { dampingRatio: 1, response: 0.68 },
  wellOff: { dampingRatio: 1, response: 0.4 },
  // The same film: the track's color crosses at one speed both ways.
  pointerWell: { dampingRatio: 1, response: 0.3 },
  pullLimit: 12,
  tapSlop: 6,
  dragCommit: 25,
} as const;
