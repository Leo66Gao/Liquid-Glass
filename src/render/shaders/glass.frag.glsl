#version 300 es
// The base image of one glass surface. Lifted tabs disperse this image in a second pass.
//
// Coordinates: "local" is the surface's own untransformed CSS px (0, 0 at the border box's top
// left, y down), where shapes live. The backdrop is a viewport-sized texture in screen CSS px;
// local maps to screen by the surface's current transform (a scale and an offset).
//
// Shapes come in three groups, in this order in the arrays:
//   body   [0, uBodyEnd)          glass melted together with smooth-min: bodies and buttons
//   lenses [uBodyEnd, uLensEnd)   glass above the bodies that refracts them (tab lens, thumbs)
//   pills  [uLensEnd, uPillEnd)   flat ink laid on the body under its labels (selection pill)
//
// Variants compiled from this source via #define (selected per surface by shape composition):
//   GLASS_SINGLE   1 body, 0 lenses, 0 pills (surfaces, buttons, dialogs, settled menus/selects)
//   GLASS_PILLS    1 body, 0 lenses, >=1 pills (resting tab bar / segmented)
//   GLASS_SLIDER   0 bodies, 1 slider thumb, 0 pills
//   GLASS_SWITCH   0 bodies, 1 switch toggle thumb, 0 pills
//   GLASS_BAR      1 body, 1 non-thumb lens, >=0 pills (lifted tab bar / segmented)
//   GLASS_MULTI    0 or >1 bodies, 0 lenses, 0 pills (groups, split toolbars, morphing menus)
//   GLASS_EXTENDED general fallback
//   GLASS_OUTLINE  1 body in any outline (letters), read from a distance field in uLabels
//
// Functions keep a single return and set every out parameter up front. With early returns in
// `cornerDistance`, D3D11's compiler (FXC) emits bytecode its own validator rejects (X8000), and
// ANGLE then compiles the variant up to three times and keeps an unoptimized one. Textures have
// no mips, so textureLod reads what texture would, without gradients inside the branches.
//
// Output is premultiplied. Inside glass it is opaque; outside, shadows and the outline are
// black with the alpha that darkens whatever is behind by the right amount, so the canvas can
// sit over the live page.
precision highp float;
precision highp int;

// Glass the browser shows the page through (see `SurfaceFrame.through`): drawn over an even gray,
// which is then taken out again together with the share of what is behind that the glass lets by.
#define GLASS_THROUGH
const float GROUND = 0.5;
float letsBy = 0.0;

#ifdef GLASS_OUTLINE
#define GLASS_SINGLE
#endif
#ifdef GLASS_COMPACT_BAR
#define GLASS_PILLS
float lensSelection = 0.0;
vec2 lensLabelAt;
#endif

out vec4 outColor;

uniform vec4 uFragToLocal;
// local to the backdrop's uv and to the frost's uv: uv = local * xy + zw
uniform vec4 uLocalToBackdrop;
uniform vec4 uLocalToFrost;
// local CSS px per output pixel, the width of the anti-aliasing ramp
uniform float uPixel;

uniform sampler2D uBackdrop;
uniform sampler2D uFrost;
uniform int uFrosted;
// 1 / the gamma the frost was averaged in

uniform sampler2D uLabels;
uniform int uLabeled; // 0 none, 1 native colors, 2 moving selection accent, -1 selection without labels
uniform vec4 uSelectionColor;
uniform vec4 uLabelMap;

const int MAX_SHAPES = 8;
uniform int uBodyEnd;
uniform int uLensEnd;
uniform int uLensKind; // 0 other lens, 1 slider, 2 switch, 3 tab
uniform float uLensExpansion;
uniform int uPillEnd;
// center, half size
uniform vec4 uBox[MAX_SHAPES];
// clockwise from the top left
uniform vec4 uRadii[MAX_SHAPES];
// precomputed axis split coordinates per shape: (splitLeft, splitRight, splitTop, splitBottom)
uniform vec4 uSplits[MAX_SHAPES];
// lift, magnify, alpha, merge radius with the shapes before it in its group
uniform vec4 uShape[MAX_SHAPES];
// straight RGBA, alpha 0 for none
uniform vec4 uShapeTint[MAX_SHAPES];
uniform float uShapeLight[MAX_SHAPES];
// Light around a mouse press: where, and how strong
uniform vec3 uShapeGlow[MAX_SHAPES];
// 0 for circular corners, 1 for continuous ones
uniform float uSmoothing[MAX_SHAPES];

// 1 for dark glass, then the rim's bend: depth it runs (CSS px), inward pull at the edge as a
// share of the corner radius, and the falloff's power
uniform vec4 uOptics;
// 1 for iPhone glass, which takes tints in its own way
uniform float uTouch;
// The color spilling onto the rim from outside, the dimming layer between the backdrop and the glass (0..1, clear
// glass over bright content), and the shadow's alpha
uniform vec4 uParams;
// The face's tone on luma: lift, gain, highlight compression, saturation
uniform vec4 uFace;
// Edge light: added, multiplied; the outer line: strength, cosine where it ends
uniform vec4 uLighting;
// The refracted image's sharp share, then the unrefracted veil over it: lighten (above 0) or
// darken (below 0), and cover, then how far apart the veil reads the frost
uniform vec4 uSharp;
// The light: its axis on screen (y down) and the strength of specular glass's highlight (0: none)
uniform vec2 uLight;
uniform vec4 uTint;
// How far a sheet has turned from glass into a solid page: white, or near black on dark glass
uniform float uSolid;
// x, y, sigma, spread
uniform vec4 uShadow;
uniform float uOpacity;
// How much light the glass lets by, when it is drawn without what is behind it (0: with it).
uniform float uThrough;

struct Field {
  float d;
  vec2 n;
  vec2 c;
  vec2 h;
  // the corner radius where the point is
  float r;
  float alpha;
  float lift;
  float magnify;
  float light;
  float glow;
  vec4 tint;
  // how far from the point it looks through the glass
  vec2 look;
};

#include "corners.glsl"

Corner shapeCorner(int i, vec2 p) {
  return cornerOf(p, uBox[i], uRadii[i], uSplits[i], uSmoothing[i]);
}

// The tip of an iPhone's popover: a square standing on its corner, rounded by the negative of its
// radii. Its box is as wide and tall as the square before rounding.
bool pointed(int i) {
  return uRadii[i].x < 0.0;
}
float tipDistance(int i, vec2 p, out vec2 n) {
  vec2 q = p - uBox[i].xy;
  vec2 way = vec2(q.x < 0.0 ? -1.0 : 1.0, q.y < 0.0 ? -1.0 : 1.0);
  q = abs(q);
  float r = -uRadii[i].x;
  float a = max(uBox[i].z - r * 1.41421356, 1e-3);
  float t = clamp((q.y - q.x + a) / (2.0 * a), 0.0, 1.0);
  vec2 off = q - vec2(a * (1.0 - t), a * t);
  float past = q.x + q.y - a;
  float far = length(off);
  n = way * (far > 1e-3 && past > 0.0 ? off / far : vec2(0.70710678));
  // Its sides are lit and outlined as if they stood steeper than they do.
  n = normalize(n * vec2(2.0, 1.0));
  return (past > 0.0 ? far : -far) - r;
}

#ifdef GLASS_OUTLINE
vec3 outlineAt(vec2 p) {
  return textureLod(uLabels, 0.5 + 0.5 * (p - uBox[0].xy) / uBox[0].zw, 0.0).xyz;
}
#endif

// The same distance as cornerDistance, without the normal.
float shapeDistanceOnly(int i, vec2 p) {
#ifdef GLASS_OUTLINE
  return outlineAt(p).x;
#else
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  vec2 n;
  if (pointed(i)) return tipDistance(i, p, n);
#endif
  Corner c = shapeCorner(i, p);
  float d = c.edge;
  if (inCurve(c)) {
    if (circular(c)) {
      d = max(c.span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      d = max((c.span - curve.x) * inversesqrt(1.0 + curve.y * curve.y), c.edge);
    }
  }
  return d;
#endif
}

float glowAt(int i, vec2 p) {
  vec3 glow = uShapeGlow[i];
  if (glow.z <= 0.0) return 0.0;
  vec2 from = (p - glow.xy) / 40.0;
  return glow.z * exp(-0.5 * dot(from, from));
}

Field shapeField(int i, vec2 p) {
  Field f;
  f.look = vec2(0.0);
#ifdef GLASS_OUTLINE
  vec3 edge = outlineAt(p);
  f.d = edge.x;
  f.n = edge.yz;
  f.r = uRadii[0].x;
#else
  Corner c = shapeCorner(i, p);
  f.d = cornerDistance(c, uOptics.y, f.n);
  f.r = c.quadrant;
#endif
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (pointed(i)) {
    // One outline with the panel: inside, the nearest edge is a side of the tip or the corner where
    // that side leaves the panel, so nothing shows where the two pieces meet.
    vec2 rel = uBox[i].xy - uBox[0].xy;
    bool upright = abs(rel.y) - uBox[0].w > abs(rel.x) - uBox[0].z;
    vec2 q = p - uBox[i].xy;
    float way = sign(upright ? rel.y : rel.x);
    float along = upright ? q.x : q.y;
    float side = along < 0.0 ? -1.0 : 1.0;
    vec2 at = vec2(abs(along), (upright ? q.y : q.x) * way);
    float rim = upright ? uBox[0].w - abs(rel.y) : uBox[0].z - abs(rel.x);
    vec2 corner = at - vec2(max(uBox[i].z - abs(rim), 0.0), rim);
    float middle = upright ? uBox[0].w : uBox[0].z;
    f.d = tipDistance(i, p, f.n);
    vec2 n = upright ? f.n : f.n.yx;
    if (at.y < rim - middle) {
      // Past the panel's middle its other edge is nearer, and past that nothing is glass.
    } else if (corner.y < 0.0 && corner.x > 0.0) {
      f.d = max(f.d, corner.x);
    } else if (corner.x <= 0.0 && corner.y < corner.x) {
      f.d = -min(length(corner), middle);
      n = f.d < -1e-3 ? corner / f.d * vec2(side, way) : vec2(0.0, way);
    } else if (at.y < 0.0) {
      // Its square's other half lies inside the panel: only the two outer sides are edges.
      f.d = (at.x + at.y - uBox[i].z) * 0.70710678;
      n = normalize(vec2(2.0 * side, way));
    }
    // Deeper in, its two halves look the same way as the panel's edge does.
    n = normalize(vec2(n.x * (1.0 - smoothstep(1.0, 7.0, -f.d)), n.y));
    f.n = upright ? n : n.yx;
    f.r = shapeCorner(0, p).quadrant;
  }
#endif
#ifdef GLASS_OUTLINE
  // A stroke is as deep as it is wide, wherever it runs.
  f.c = p;
  f.h = vec2(f.r);
#else
  int own = i;
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (pointed(i)) own = 0;
#endif
  f.c = uBox[own].xy;
  f.h = uBox[own].zw;
#endif
  f.lift = uShape[i].x;
  f.magnify = uShape[i].y;
  f.alpha = uShape[i].z;
  f.light = uShapeLight[i];
  f.glow = glowAt(i, p);
  f.tint = uShapeTint[i];
  return f;
}

#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Polynomial smooth-min. Every attribute blends with the same share, so the refraction of
// the melted shape stays continuous where two shapes meet.
float shareOf(float a, float b, float k) {
  return k > 1e-3 ? clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0) : (a <= b ? 1.0 : 0.0);
}

// A group is never empty (to > from). Keeping a single shapeField call site avoids duplicating
// the corner SDF twice in HLSL/FXC, which halves shader compile time.
Field groupField(int from, int to, vec2 p) {
  Field a;
  a.d = 1e6;
  a.n = vec2(0.0, -1.0);
  a.c = vec2(0.0);
  a.h = vec2(1.0);
  a.r = 0.0;
  a.alpha = 0.0;
  a.lift = 0.0;
  a.magnify = 1.0;
  a.light = 0.0;
  a.glow = 0.0;
  a.tint = vec4(0.0);
  a.look = vec2(0.0);
  for (int i = from; i < to; i += 1) {
    Field b = shapeField(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a.d, b.d, k);
      a.d = mix(b.d, a.d, s) - k * s * (1.0 - s);
      a.n = mix(b.n, a.n, s);
      a.c = mix(b.c, a.c, s);
      a.h = mix(b.h, a.h, s);
      a.r = mix(b.r, a.r, s);
      a.alpha = mix(b.alpha, a.alpha, s);
      a.lift = mix(b.lift, a.lift, s);
      a.magnify = mix(b.magnify, a.magnify, s);
      a.light = mix(b.light, a.light, s);
      a.glow = mix(b.glow, a.glow, s);
      a.tint = mix(b.tint, a.tint, s);
      a.look = mix(b.look, a.look, s);
    }
  }
  float length2 = dot(a.n, a.n);
  a.n = length2 > 1e-8 ? a.n * inversesqrt(length2) : vec2(0.0, -1.0);
  return a;
}

float groupDistance(int from, int to, vec2 p) {
  float a = 1e6;
  for (int i = from; i < to; i += 1) {
    float b = shapeDistanceOnly(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a, b, k);
      a = mix(b, a, s) - k * s * (1.0 - s);
    }
  }
  return a;
}
#endif

float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float e = 1.0 - 1.0 / (t * t * t * t);
  return 0.5 * (1.0 + sign(x) * e);
}

#include "lighting.glsl"

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
// Apple mixes the glass in Display P3, so a pure sRGB color keeps some of its other channels:
// green glass over (0, 255, 63) reads (73, 255, 87). Grays are the same in both.
const mat3 TO_P3 = mat3(0.8224621, 0.0331941, 0.0170827, 0.1775380, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199);
const mat3 FROM_P3 = mat3(1.2249401, -0.0420569, -0.0196376, -0.2249404, 1.0420571, -0.0786361, 0.0, 0.0, 1.0982735);
const vec3 LUMA_P3 = vec3(0.2290, 0.6917, 0.0793);
vec3 linearOf(vec3 v) {
  return mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(0.04045, v));
}
vec3 gammaOf(vec3 v) {
  return mix(v * 12.92, 1.055 * pow(v, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, v));
}

vec3 toP3(vec3 v) {
  return gammaOf(clamp(TO_P3 * linearOf(clamp(v, 0.0, 1.0)), 0.0, 1.0));
}
// Pure colors land below zero in sRGB. Light laid on them has to start from there.
vec3 pastSrgb(vec3 v) {
  vec3 c = FROM_P3 * linearOf(max(v, 0.0));
  return sign(c) * gammaOf(abs(c));
}
vec3 fromP3(vec3 v) {
  return gammaOf(clamp(FROM_P3 * linearOf(max(v, 0.0)), 0.0, 1.0));
}

// The frost is kept in P3: colors have to be mixed there too, or orange blurred into teal loses
// its red. (Measured over stripes at five positions of the system's slider.)
vec3 frostAt(vec2 local) {
  if (uThrough > 0.0) return vec3(GROUND);
  return textureLod(uFrost, local * uLocalToFrost.xy + uLocalToFrost.zw, 0.0).rgb;
}

// The backdrop with the slight softness sharp glass has: half a point.
vec3 softAt(vec2 local) {
  // An edge fades over two pixels of a Retina display, a quarter and then three. (Measured on macOS 27.3.)
  return 0.25 * (sharpAt(local + vec2(0.25, 0.25)) + sharpAt(local + vec2(-0.25, 0.25))
               + sharpAt(local + vec2(-0.25, -0.25)) + sharpAt(local + vec2(0.25, -0.25)));
}

vec3 behindAt(vec2 local) {
  if (uFrosted == 1) return fromP3(frostAt(local));
  return softAt(local);
}

// A haze too narrow for the frost's cells: a Gaussian of 2.25 px, from samples along a spiral. Too few
// of them show as separate copies of the text behind: 16 did, under a tab bar's selection.
vec3 hazeAt(vec2 local, float r, int count) {
  vec3 sum = vec3(0.0);
  vec2 way = vec2(1.0, 0.0);
  for (int i = 0; i < 64; i += 1) {
    if (i >= count) break;
    float far = 2.25 * r * sqrt(-2.0 * log(1.0 - 0.97 * (float(i) + 0.5) / float(count)));
    sum += sharpAt(local + way * far);
    way = vec2(-0.737369 * way.x - 0.675490 * way.y, 0.675490 * way.x - 0.737369 * way.y);
  }
  return sum / float(count);
}

// The veil's wider frost: four reads of the one frost, which spread it from 5 to about 11.
vec3 veilAt(vec2 local) {
  float r = uSharp.w;
  return 0.25 * (frostAt(local + vec2(r, 0.0)) + frostAt(local - vec2(r, 0.0))
               + frostAt(local + vec2(0.0, r)) + frostAt(local - vec2(0.0, r)));
}

// The direction the rim bends light in. Corners turn it earlier than the outline itself does,
// as a circle about half as large again would (measured on nine shapes). Capsules and circles already are that circle.
vec2 bendNormal(vec2 p, Field f) {
#ifdef GLASS_OUTLINE
  return f.n;
#endif
  float R = min(1.55 * f.r, min(f.h.x, f.h.y));
  vec2 rel = p - f.c;
  vec2 q = abs(rel) - f.h + R;
  if (min(q.x, q.y) <= 0.0) return f.n;
  return normalize(q) * vec2(rel.x < 0.0 ? -1.0 : 1.0, rel.y < 0.0 ? -1.0 : 1.0);
}

// How far the selected tab's pill covers this point: it hazes what the bar shows sharply.
float pillHaze = 0.0;

// What the glass transmits, in P3: the image bent to `at`, under a veil of unbent frost at `p`.
// Every step has one call site: shaders are inlined whole, and drivers take hundreds of
// milliseconds to build one that repeats its samples in every branch.
// `deep` is how far in `at` lies: 0 at the edge, 1 in the middle.
vec3 transmitted(vec2 at, vec2 p, float detail, float deep) {
  float share = max(uSharp.x, detail);
  // From sharp through haze to frost as glass grows. `haze` is its share of the sharp image.
  float haze = uSharp.z;
  float width = 1.0;
  float frost = 0.0;
  if (uFrosted == 1) {
    haze = share >= 1.0 ? pillHaze : clamp(2.0 - 2.0 * share, 0.0, 1.0);
    if (share >= 1.0) width = 0.92;
    frost = share > 0.5 ? 0.0 : share > 1e-3 ? 1.0 - 2.0 * share : 1.0;
  }
  // Clear glass is haziest in its middle. (Measured on five shapes on macOS 27.3.)
  // An iPhone's is evenly hazy, more so but over a narrower width.
  bool even = uTouch > 0.5 && uFrosted == 0;
  if (even) {
    haze = min(1.242 * haze, 1.0);
    width = 0.6475;
  } else if (uSharp.y == 0.0) {
    haze *= 0.573 + 0.427 * deep;
  }
  vec3 seen = vec3(0.0);
  if (frost < 1.0) {
    if (haze < 1.0) seen = softAt(at) * (1.0 - haze);
    // The selection's haze is all there is over sharp glass, so it is the smoothest.
    if (haze > 0.0) seen += hazeAt(at, width, uFrosted == 1 && share >= 1.0 ? 64 : 32) * haze;
    seen = toP3(seen);
  }
  if (uFrosted == 0) return seen;
  if (frost > 0.0) seen = mix(seen, frostAt(at), frost);
  vec3 veil = veilAt(p);
  vec3 kept = uSharp.y > 0.0 ? max(seen, veil) : min(seen, veil);
  return mix(mix(seen, kept, abs(uSharp.y)), veil, uSharp.z);
}

// The face's tone, from P3 to sRGB. Dark glass first holds bright content down, keeping its color.
vec3 face(vec3 seen) {
  float l = dot(seen, LUMA_P3);
  float gray = l;
  if (uFace.z > 0.0) {
    float c = clamp(1.0 - l * uFace.z, 0.0, 1.0);
    l *= c;
    // A light sidebar holds its brightness down but not its colors.
    if (uOptics.x > 0.5) {
      seen = c * mix(vec3(gray), seen, 1.0 + 0.3 * (1.0 - c));
      gray = l;
    }
  }
  seen = clamp(vec3(uFace.x + uFace.y * l) + (seen - gray) * uFace.w, 0.0, 1.0);
  // A Mac's large light glass stops just short of white.
  if (uSharp.y > 0.0 && uTouch < 0.5) seen = min(seen, vec3(1.0 - 0.01 * uParams.x));
  return fromP3(seen);
}

// Tinted glass is a richer version of the tint, in P3. Light glass darkens it by what is behind,
// dark glass lifts it. Fitted to ten tints of NSButton's glass over black, gray and white.
const mat3 TINT_LIGHT = mat3(1.363, -0.137, -0.085, -0.343, 1.149, -0.065, -0.029, -0.041, 1.143);
const mat3 TINT_DARK = mat3(1.277, -0.038, -0.008, -0.194, 1.12, -0.072, 0.018, 0.038, 1.198);
// The iPhone's, measured on ten tints of UIButton's glass on iOS 27.3: over white, light glass is the
// tint itself, and dark glass is over black.
vec3 touchTint(vec3 tint, float behind) {
  float hi = max(tint.r, max(tint.g, tint.b));
  float lo = min(tint.r, min(tint.g, tint.b));
  float luma = dot(tint, vec3(0.2126, 0.7152, 0.0722));
  if (uOptics.x > 0.5) {
    return tint * (1.0377 - 0.2535 * behind)
      + dot(vec4(luma, hi, lo, 1.0), vec4(-0.0118, -0.026, -0.0545, 0.0056) + vec4(-0.0009, 0.2406, 0.2589, -0.0339) * behind);
  }
  // Light glass darkens as what is behind it does. Reds and purples keep their richness as they darken, and
  // grays stay lighter than they were asked to be.
  float deep = (0.992 - behind) / 0.47;
  vec3 color = tint * (1.0 - 0.2085 * deep);
  float middle = 0.5 * (hi + lo) * (1.0 - 0.2085 * deep);
  color += deep * max(tint.r - tint.g, 0.0) * (0.2345 + 0.6257 * tint.b) * (color - middle);
  float gray = max(0.0, 1.0 - (hi - lo) / 0.3);
  return mix(color, vec3(luma + (1.0 - deep) * (1.0 - luma) * (0.06 + 0.47 * luma)), gray);
}
vec3 tintedP3(vec3 seen, vec4 tint) {
  float behind = dot(seen, LUMA_P3);
  if (uTouch > 0.5) return mix(seen, toP3(clamp(touchTint(tint.rgb, behind), 0.0, 1.0)), tint.a);
  vec3 base = toP3(tint.rgb);
  if (uOptics.x > 0.5) {
    base = TINT_DARK * base - 0.087;
    base += (1.0 - base) * 0.179 * behind;
  } else {
    base = TINT_LIGHT * base * (0.688 + 0.243 * behind) - 0.103 + 0.137 * behind;
  }
  // Pure tints run below zero, and the rim light starts from there, or it would gray them.
  return mix(seen, min(base, vec3(1.0)), tint.a);
}
vec3 tinted(vec3 seen, vec4 tint) {
  return fromP3(tintedP3(toP3(seen), tint));
}
#endif

// Circular cross section shared by the glass material and displacement maps.
float lensProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}

// A lifted slider thumb bends its rim inward like other clear glass. A switch's does the
// opposite: it shows everything a little smaller, and folds back over the last few points.
vec2 thumbRefraction(vec2 normal, float within, float size, float lift, bool toggle) {
  if (toggle) {
    float outward = 0.346 * max(0.5 * size - within, 0.0);
    return normal * lift * max(outward - 0.11 * size * lensProfile(within, 0.096 * size), -0.03 * size);
  }
  return normal * (-min(60.0, 0.3 * size) * lift * lensProfile(within, min(20.0, 0.18 * size) * lift));
}

// How far the rim pulls a point inward, at `within` px inside an edge of corner radius `radius`.
float rimPull(float within, float radius) {
  float band = clamp(uOptics.y, 1.0, radius);
  float depth = clamp(within / band, 0.0, 1.0);
  if (uOptics.w == 0.0) return radius * uOptics.z * lensProfile(within, band);
  // Past the band the pull is pow(0, falloff) = 0 (falloff >= 0.5): the whole interior.
  return depth < 1.0 ? radius * uOptics.z * pow(1.0 - depth, uOptics.w) : 0.0;
}

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
bool selectionBar() {
  return uLabeled == 2 || uLabeled == -1;
}

// Keep fine strokes visible as they pass from the track into the lens.
float detailShare(float light, float tabLift) {
  float detail = 0.08 * tabLift;
  if (selectionBar()) detail = max(detail, light * (0.10 + 0.02 * tabLift));
  return detail;
}

vec3 pressLight(vec3 faceColor, float light, float tabLift) {
  // SwiftUI regular glass, mouse down. Constant sRGB offset in both appearances.
  if (light < 0.0) {
    float offset = (uOptics.x > 0.5 ? 20.0 : -20.0) / 255.0;
    return clamp(faceColor - light * offset, 0.0, 1.0);
  }
  float dark = selectionBar() ? mix(0.14, 0.22, tabLift) : 0.18;
  return faceColor + (1.0 - faceColor) * light * (uOptics.x > 0.5 ? dark : 0.3);
}

// A finger on an iPhone's glass makes its color richer and lights it around the finger. `light` is
// how far the press is, `near` the share of it left here.
vec3 touchGlow(vec3 faceColor, float light, float near) {
  if (light <= 0.0) return faceColor;
  vec3 rich = mix(vec3(dot(faceColor, vec3(0.2126, 0.7152, 0.0722))), faceColor, 1.0 + 0.26 * light) + 0.041 * light;
  rich = clamp(rich, 0.0, 1.0);
  return rich + (1.0 - rich) * near * 0.375;
}

// The light around a mouse press, filmed on macOS 27.3 over grays from 30 to 225: the face
// (with its shade, if held) times a gain plus an offset, the same on regular and clear glass.
// Over color it also takes the color further from gray.
vec3 mouseGlow(vec3 faceColor, float glow) {
  if (glow <= 0.0) return faceColor;
  faceColor = mix(vec3(dot(faceColor, vec3(0.2126, 0.7152, 0.0722))), faceColor, 1.0 + 0.25 * glow);
  return uOptics.x > 0.5 ? faceColor * (1.0 + 0.288 * glow) + 0.041 * glow
                         : faceColor * (1.0 + 0.067 * glow) + 0.0325 * glow;
}

// Color beside a large panel tints it faintly, to about 30 px away and nearly as deep. (Measured on
// macOS 27.3 beside a blue block 4, 12, 24 and 40 px off, over white, gray and black.)
const float HAZE_DEPTH = 24.0;
vec3 colorHaze(vec3 lit, vec2 p, vec2 n, float within) {
  vec2 from = p + n * 0.5 * within;
  vec3 beside = fromP3(0.3 * frostAt(from + n * 12.0) + 0.7 * frostAt(from + n * 26.0));
  vec3 color = beside - min(beside.r, min(beside.g, beside.b));
  color -= 0.4 * dot(color, vec3(1.0 / 3.0));
  return clamp(lit + 0.07 * uParams.x * (1.0 - within / HAZE_DEPTH) * color, 0.0, 1.0);
}

vec3 solidified(vec3 color) {
  return mix(color, uOptics.x > 0.5 ? vec3(0.110, 0.110, 0.118) : vec3(1.0), uSolid);
}

// Regular glass is faintly shaded inside its edge, most under the top one: the soft outline of its
// own shape, moved down like its shadow. (Measured on macOS and iOS 27.3 over white, grays and black.)
float innerShade(vec2 p, Field f) {
#ifdef GLASS_OUTLINE
  return 0.0;
#endif
  vec2 q = abs(p - f.c - vec2(0.0, 7.0)) - f.h + f.r;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - f.r;
  return 0.02 * gaussianEdge((d + 8.5) * 0.25);
}

vec3 bodyColor(vec2 p, Field f, float tabLift) {
  float within = max(-f.d, 0.0);
  float halfMin = min(f.h.x, f.h.y);
  float radius = max(uOptics.w == 0.0 ? halfMin : min(f.r, halfMin), 1.0);
  float pull = rimPull(within, radius);
  vec2 at = f.c + (p - f.c) / max(f.magnify, 1e-3);
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  at += f.look;
#endif
  vec3 seen = transmitted(pull > 0.0 ? at - bendNormal(p, f) * pull : at, at, detailShare(f.light, tabLift), min((within + pull) / max(halfMin, 1.0), 1.0));
  // The outermost point of regular glass also shows what lies just outside it.
  if (uFrosted == 1 && within < 1.0) {
    float outer = max(16.0, halfMin * 0.5) * lensProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, frostAt(at + f.n * outer), 0.6 * (1.0 - within));
  }
  seen = face(seen * (1.0 - uParams.y));
  vec3 lit;
  if (max(uTint.a, f.tint.a) > 0.0) {
    // The light is added before the color is clipped, or it would gray the edge of a strong tint.
    seen = toP3(seen);
    if (uTint.a > 0.0) seen = tintedP3(seen, uTint);
    if (f.tint.a > 0.0) seen = tintedP3(seen, f.tint);
    if (uTouch < 0.5) seen = mouseGlow(pressLight(seen, f.light, tabLift), f.glow);
    // An iPhone's deepens the glass's own color, unless that is clear; a Mac's is whiter.
    bool touch = uTouch > 0.5;
    vec2 light = touch && uLighting.w < 0.0 ? (uOptics.x > 0.5 ? vec2(0.04, 0.232) : vec2(0.094, 0.226))
      : uLighting.w < 0.0 ? vec2(mix(0.132, 0.155, uOptics.x), 0.0) : uLighting.xy;
    lit = max(edgeLight(pastSrgb(seen), f.n, f.d, touch ? 1.0 : (uOptics.x > 0.5 ? 1.06 : 1.45), light, touch && uLighting.w < 0.0 ? 1.0 : uParams.w), 0.0);
    seen = fromP3(seen);
    if (touch) {
      vec3 held = touchGlow(seen, f.light, f.glow);
      lit += held - seen;
      seen = held;
    }
  } else {
    seen = uTouch > 0.5 ? touchGlow(seen, f.light, f.glow) : mouseGlow(pressLight(seen, f.light, tabLift), f.glow);
    if (uLighting.w < 0.0) seen *= 1.0 - innerShade(p, f);
    lit = edgeLight(seen, f.n, f.d, 1.0, uLighting.xy, uParams.w);
  }
  if (uSolid > 0.0) {
    seen = solidified(seen);
    lit = solidified(lit);
  }
  if (uParams.x > 0.0 && uFrosted == 1 && within < HAZE_DEPTH) lit = colorHaze(lit, p, f.n, within);
  // The lens compresses the bar's hairline into a much smaller footprint.
  return mix(lit, seen, 0.22 * tabLift);
}

#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
// The selected tab's pill deepens the bar under it, richer in color. Measured from UITabBar over
// eight flat colors: 1.13x - 0.195 on light glass, 0.87x - 0.069 on dark.
vec3 settledTab(vec3 body) {
  vec3 seen = toP3(body);
  float l = dot(seen, LUMA_P3);
  vec3 k = uOptics.x > 0.5 ? vec3(-0.069, 0.868, 1.33) : vec3(-0.195, 1.13, 1.151);
  return fromP3(clamp(k.x + k.y * l + (seen - l) * k.z, 0.0, 1.0));
}

vec4 pillsAt(vec2 p, out float selected, out float settled) {
  selected = 0.0;
  settled = 0.0;
  vec4 sum = vec4(0.0);
#if defined(GLASS_PILLS) && !defined(GLASS_COMPACT_BAR)
  const int firstPill = 1;
#else
  int firstPill = uLensEnd;
#endif
  for (int i = firstPill; i < uPillEnd; i += 1) {
    float mask = coverage(shapeDistanceOnly(i, p));
    float c = mask * uShape[i].z;
    if (c <= 0.0) continue;
    // A hover pill, when present, precedes the selection. Only the selection
    // changes the ink. Its mask remains solid during the glass handoff.
    if (i == uPillEnd - 1) selected = mask;
    vec4 tint = uShapeTint[i].a > 0.0 ? uShapeTint[i] : (uOptics.x > 0.5 ? vec4(1.0, 1.0, 1.0, 0.12) : vec4(0.0, 0.0, 0.0, 0.075));
    // The same whether the bar's labels are in the glass or on the page, which can change hands.
    if (i == uPillEnd - 1 && selectionBar() && uShapeTint[i].a == 0.0) {
      settled = c;
      continue;
    }
    // On light glass the pill is a touch lighter at the top, like a lit groove.
    float lift = uOptics.x > 0.5 ? 1.0 : 1.0 + 0.17 * clamp(-(p.y - uBox[i].y) / max(uBox[i].w, 1.0), -1.0, 1.0);
    vec4 ink = vec4(clamp(tint.rgb * lift, 0.0, 1.0) * tint.a, tint.a) * c;
    sum = ink + sum * (1.0 - ink.a);
  }
  return sum;
}
#endif

vec3 labelOver(vec3 body, vec4 label, float selected) {
  if (uLabeled == 2) {
    vec3 ink = uSelectionColor.rgb;
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    label.rgb = mix(label.rgb, ink * label.a, selected * uSelectionColor.a);
  }
  return label.rgb + body * (1.0 - label.a);
}

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED) || defined(GLASS_COMPACT_BAR)
// The glass and the selected content each sample a different pair of
// nested displacement maps. The 36pt backdrop is fixed to the page.
vec2 tabRay(vec2 p, vec2 n, float within, float size, float lift, out float spread) {
  float curve = lensProfile(within, min(0.1 * size, 20.0) * lift);
  float inner = min(60.0, 0.15 * size) * lift * curve;
  float below = 9.0 * uLensExpansion * lensProfile(within + inner, 36.0);
  spread = 0.05 + (0.15 + 0.75 * uPixel) * curve;
  return p + n * (below * lift - inner);
}

vec2 tabContent(vec2 p, vec2 n, float within, float size, float lift, vec2 center, float magnify) {
  float material = 0.2 * size * lift * lensProfile(within, 0.16 * size);
  float content = 17.5 * lift * lensProfile(within + material, 11.2);
  return center + (p - n * (material + content) - center) / max(magnify, 1e-3);
}

// Where the lens clears the track, the far edge catches a soft reflection
// opposite the light. Leave the track and the label out of this reflection.
vec3 lensBackdrop(vec2 p, vec2 n, float tabLift) {
  float light = mix(0.064, 0.054, uOptics.x) * tabLift * max(-dot(n, uLight), 0.0);
  return mix(sharpAt(p), vec3(1.0), light);
}
#endif

vec4 groundAt(vec2 p, bool includeLabels, float spread, float tabLift) {
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (uBodyEnd <= 0) return vec4(0.0);
#endif
  vec3 body = vec3(0.0);
  float cover = 0.0;
  float dark = 0.0;
  float selected = 0.0;
  float settled = 0.0;
  vec4 ink = vec4(0.0);
  Field f = Field(1e6, vec2(0.0, -1.0), vec2(0.0), vec2(1.0), 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, vec4(0.0), vec2(0.0));
  // A lone body's distance is never less than how far the point is outside its box.
  vec2 outBox = abs(p - uBox[0].xy) - uBox[0].zw;
#if (defined(GLASS_SINGLE) || defined(GLASS_PILLS)) && !defined(GLASS_OUTLINE)
  // Deep inside an opaque lone body (clear of all corner transitions, rim pull, shade depth, and
  // AA ramp): distance is strictly <= -safeD, so cover = 1, hairline = 0, shadow is occluded,
  // rimPull = 0, and finish is identity. Skip SDF, normal, hairline, shadow and finish.
  vec2 inBox = -outBox;
  float safeD = max(max(uParams.x > 0.0 ? HAZE_DEPTH : EDGE_DEPTH, uOptics.y), 0.8 * uPixel) + 0.0625;
  if (uShape[0].z >= 1.0 && min(inBox.x, inBox.y) > safeD) {
    float rMax = max(max(uRadii[0].x, uRadii[0].y), max(uRadii[0].z, uRadii[0].w));
    float reach = rMax * (1.0 + SQUIRCLE);
    if ((inBox.x > rMax && inBox.y > rMax) || inBox.x > reach || inBox.y > reach) {
      f.c = uBox[0].xy;
      f.h = uBox[0].zw;
      f.r = rMax;
      f.d = -min(inBox.x, inBox.y);
      f.alpha = 1.0;
      f.magnify = uShape[0].y;
      f.light = uShapeLight[0];
      f.glow = glowAt(0, p);
      f.tint = uShapeTint[0];
      cover = 1.0;
    }
  }
#endif
  if (cover <= 0.0) {
    // Beyond the hairline and the refracted footprint only the shadow remains.
    float reach = (uParams.w > 1.5 ? 1.5 : HAIRLINE_WIDTH) + 2.0 * uPixel + spread + 0.0625;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
    bool outsideLone = max(outBox.x, outBox.y) > reach;
#else
    bool outsideLone = uBodyEnd == 1 && max(outBox.x, outBox.y) > reach;
#endif
    if (outsideLone) {
      f.alpha = uShape[0].z;
    } else {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      f = shapeField(0, p);
#else
      f = groupField(0, uBodyEnd, p);
#endif
      // A refracted ray covers a wider footprint on the underlying bar. Fade
      // its silhouette across that footprint to avoid a hard RGB contour.
      float footprint = 0.55 * uPixel + spread;
      cover = (1.0 - smoothstep(-footprint, footprint, f.d)) * f.alpha;
    }
    float shade = 0.0;
    if (uParams.z > 0.0 && cover < 1.0) {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      float castDistance = shapeDistanceOnly(0, p - uShadow.xy) - uShadow.w;
#else
      float castDistance = groupDistance(0, uBodyEnd, p - uShadow.xy) - uShadow.w;
#endif
      shade = uParams.z * (uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance));
    }
    if (!outsideLone) {
      dark = edgeLine(p, f.n, f.d, uParams.w, (1.0 - uParams.y) * (1.0 - shade)) * f.alpha * (uPixel / (uPixel + spread));
      dark *= 1.0 - 0.8 * tabLift;
    }
    // The shadow fills the remaining area outside both the face and the hairline.
    dark += (1.0 - cover - dark) * shade * f.alpha;
  }
  // Light tinted glass ends in a darker line of its own color, all the way round.
  float tint = uOptics.x > 0.5 ? 0.0 : max(uTint.a, f.tint.a);
  float line = 0.0;
  if (tint > 0.0 && spread == 0.0) {
    // On an iPhone a slanted line is spread over more pixels, as they are wider across (see `edgeLine`).
    float outer = uTouch > 0.5 ? (f.d - 0.54) / (abs(f.n.x) + abs(f.n.y)) : f.d - 0.5;
    line = tint * (coverage(outer) - coverage(f.d)) * f.alpha;
  }
  if (max(cover, line) > 0.0) {
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    if (cover > 0.0) {
      ink = pillsAt(p, selected, settled);
      pillHaze = settled;
    }
#endif
    vec3 rim = vec3(0.0);
    // The line's color first, then the face: one call site for both.
    for (int part = line > 0.0 ? 0 : 1; part < (cover > 0.0 ? 2 : 1); part += 1) {
      Field g = f;
      if (part == 0) g.d = -EDGE_DEPTH;
      body = bodyColor(p, g, tabLift);
      if (part == 0 && uTouch > 0.5) {
        // Over black it is the same all the way round, over white it nearly goes at the top and bottom.
        float under = dot(sharpAt(p), LUMA);
        float dim = 0.118 + under * mix(0.091 - 0.142 * under, -0.044 - 0.056 * under, abs(f.n.y));
        vec3 take = vec3(dim);
        // On light glass colored blue, green or yellow it takes most from the strongest part of
        // the color, or a blue button gets a bluer line. (Five tints of UIButton's glass.)
        if (uTint.a > 0.0 && uOptics.x < 0.5)
          take *= 1.0 + 1.35 * smoothstep(0.25, 0.45, body.g) * (body - 0.5);
        rim = max(body - take, 0.0);
      } else if (part == 0) rim = (0.79 + 0.07 * abs(f.n.y)) * body;
    }
    if (line > 0.0) {
      if (cover <= 0.0) body = vec3(0.0);
      body = (body * cover + rim * line) / (cover + line);
      cover += line;
      dark *= 1.0 - tint;
    }
  }
  letsBy = cover;
  if (cover > 0.0) {
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    letsBy *= 1.0 - ink.a;
    if (settled > 0.0) body = mix(body, settledTab(body), settled);
    body = ink.rgb + body * (1.0 - ink.a);
#ifdef GLASS_COMPACT_BAR
    selected = max(selected, lensSelection);
#endif
#endif
    if (includeLabels && uLabeled > 0) {
#ifdef GLASS_COMPACT_BAR
      vec2 labelAt = lensLabelAt;
#else
      vec2 labelAt = p;
#endif
      vec4 label = textureLod(uLabels, labelAt * uLabelMap.xy + uLabelMap.zw, 0.0);
      body = labelOver(body, label, selected);
      letsBy *= 1.0 - label.a;
    }
  }
  return vec4(body * cover, cover + dark);
}
#endif

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
vec4 composeThumb(vec2 p) {
#ifdef GLASS_SWITCH
  const bool toggle = true;
#else
  const bool toggle = false;
#endif
  // An iPhone's segmented control lifts into a lens as clear as a switch's.
  bool clear = toggle || uLensKind == 4;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.glow = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  bool skipLoneResting = false;
  if (uShape[0].x <= 0.0) {
    vec2 outLens = abs(p - uBox[0].xy) - uBox[0].zw;
    skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
  }
  if (!skipLoneResting) {
    f = shapeField(0, p);
    // The hairline sits within the measured diameter.
    f.d += 0.5;
    cover = coverage(f.d) * f.alpha;
    halfMin = max(min(f.h.x, f.h.y), 1.0);
    lift = clamp(f.lift, 0.0, 1.0);
  }

  float ring = 0.0;
  if (lift > 0.0) {
    float sigma = mix(1.0, 3.0, lift);
    float drop = shapeDistanceOnly(0, p - vec2(0.0, 8.0));
    // The shadow is a ring, and the clear thumb shows the part of it that lies underneath.
    ring = thumbShadow(drop, sigma, clear) * lift * (clear && !toggle ? 0.3 : 1.0);
    shade = clamp(ring * f.alpha * (1.0 - cover), 0.0, 1.0);
    shade += thumbOutline(p, f.n, f.d) * lift * f.alpha * (1.0 - shade) * (clear && !toggle ? 0.6 : 1.0);
  }

  vec4 result = vec4(0.0, 0.0, 0.0, shade);
  if (cover <= 0.0) return result;

  float within = max(-f.d, 0.0);
  float size = 2.0 * halfMin;
  vec3 seen = vec3(0.0);
  if (f.tint.a < 1.0) {
    vec2 shift = thumbRefraction(f.n, within, size, lift, toggle);
    vec2 image = f.c + (p - f.c) / max(f.magnify, 1e-3);
    vec2 at = image + shift;
    seen = sharpAt(at);
    // Seven images side by side along the rim, red to blue, fading out over its outer third.
    float split = clear ? clamp(1.07 - within / (0.398 * halfMin), 0.0, 1.0) * lift : 0.0;
    if (split > 0.0) {
      vec2 stepAt = mat2(0.312, -0.523, -1.053, -0.158) * f.n * (size * lift / 39.0);
      vec3 sum = vec3(0.0, seen.g * 3.0, 0.0);
      for (int i = 1; i <= 3; ++i) {
        float k = float(i);
        // An image taken from past the rim is dimmer. That leaves the rim brown where blue is
        // lost and cyan where red is, by turns around the four corners.
        float past = 0.6 * k * dot(stepAt, f.n);
        vec3 warm = sharpAt(at + k * stepAt) * (1.0 - 0.37 * smoothstep(-0.4, 0.4, past - within));
        vec3 cool = sharpAt(at - k * stepAt) * (1.0 - 0.37 * smoothstep(-0.4, 0.4, -past - within));
        sum += vec3(k * warm.r, (3.0 - k) * (warm.g + cool.g), k * cool.b);
      }
      seen = mix(seen, sum / vec3(6.0, 9.0, 6.0), split);
    }
    seen = thumbGlass(seen, clear) * (1.0 - ring);
  }
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  seen = thumbLight(seen, f.n, within, lift, toggle);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED)
// The label sits above the bar. Integrate overlapping wavelength bands along
// the refracted footprint, carrying each sample's coverage with its color.
vec3 lensLabels(vec3 body, vec2 at, vec2 spread) {
  vec2 uv = at * uLabelMap.xy + uLabelMap.zw;
  vec3 center = labelOver(body, textureLod(uLabels, uv, 0.0), 1.0);
  if (dot(spread, spread) < 0.01 * uPixel * uPixel) return center;
  // Sample a finite aperture across the spectrum. Stagger the pairs so
  // strokes perpendicular to the dispersion soften at the rim too.
  vec2 stepUV = spread * uLabelMap.xy / 3.0;
  vec2 crossUV = vec2(-spread.y, spread.x) * uLabelMap.xy * 0.19;
  vec3 lo = labelOver(body, textureLod(uLabels, uv - stepUV - crossUV, 0.0), 1.0);
  vec3 hi = labelOver(body, textureLod(uLabels, uv + stepUV + crossUV, 0.0), 1.0);
  vec3 amber = labelOver(body, textureLod(uLabels, uv - 2.0 * stepUV + crossUV, 0.0), 1.0);
  vec3 cyan = labelOver(body, textureLod(uLabels, uv + 2.0 * stepUV - crossUV, 0.0), 1.0);
  vec3 red = labelOver(body, textureLod(uLabels, uv - 3.0 * stepUV, 0.0), 1.0);
  vec3 blue = labelOver(body, textureLod(uLabels, uv + 3.0 * stepUV, 0.0), 1.0);
  // Average light in approximate linear space. Each channel sums to one.
  vec3 energy = red * red * vec3(0.18, 0.0, 0.0) + amber * amber * vec3(0.36, 0.06, 0.0)
              + lo * lo * vec3(0.32, 0.25, 0.01) + center * center * vec3(0.13, 0.38, 0.09)
              + hi * hi * vec3(0.01, 0.25, 0.27) + cyan * cyan * vec3(0.0, 0.06, 0.39)
              + blue * blue * vec3(0.0, 0.0, 0.24);
  return sqrt(energy);
}

// Evaluates both the underlying ground and any lens above it using a single groundAt() call site
// so HLSL/FXC compiles one copy of groundAt instead of four, while skipping the unrefracted
// ground evaluation whenever a lens covers the pixel completely and skipping refracted ground
// taps whenever an opaque thumb tint covers them completely.
vec4 composeWithLens(vec2 p) {
#ifdef GLASS_BAR
  const bool hasLens = true;
  const bool thumb = false;
  const bool toggle = false;
#else
  bool hasLens = uLensEnd > uBodyEnd;
  bool thumb = uLensKind == 1 || uLensKind == 2;
  bool toggle = uLensKind == 2;
#endif
  bool tab = uLensKind == 3;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.glow = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  if (hasLens) {
    bool skipLoneResting = false;
#ifdef GLASS_BAR
    if (uShape[1].x <= 0.0) {
      vec2 outLens = abs(p - uBox[1].xy) - uBox[1].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#else
    if (uLensEnd - uBodyEnd == 1 && uShape[uBodyEnd].x <= 0.0) {
      vec2 outLens = abs(p - uBox[uBodyEnd].xy) - uBox[uBodyEnd].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#endif
    if (!skipLoneResting) {
#ifdef GLASS_BAR
      f = shapeField(1, p);
#else
      f = groupField(uBodyEnd, uLensEnd, p);
      // The hairline sits within the measured diameter.
      if (thumb) f.d += 0.5;
#endif
      cover = coverage(f.d) * f.alpha;
      halfMin = max(min(f.h.x, f.h.y), 1.0);
      lift = clamp(f.lift, 0.0, 1.0);
    }
  }

  // A lifted lens casts a soft ring of shadow just past its edge, and a hairline around it so
  // it floats clear of the bar on light and dark backdrops alike. At rest (no lift) or fully
  // covered, both weigh 0.
  float ring = 0.0;
  if (hasLens && lift > 0.0 && (thumb || cover < 1.0)) {
    float sigma = mix(1.0, 3.0, lift);
    vec2 shadowPos = p - vec2(0.0, 8.0);
#ifdef GLASS_BAR
    float drop = shapeDistanceOnly(1, shadowPos);
#else
    float drop = groupDistance(uBodyEnd, uLensEnd, shadowPos);
#endif
    if (thumb) ring = thumbShadow(drop, sigma, toggle) * lift;
    float thrown = thumb ? ring : 0.1 * lift * (gaussianEdge((drop + 4.0) / sigma) - gaussianEdge(drop / sigma));
    shade = clamp(thrown * f.alpha * (1.0 - cover), 0.0, 1.0);
    // The dispersion pass adds its own outer lip after sampling this hairline.
    float line = thumb ? thumbOutline(p, f.n, f.d) * lift
                       : min((tab ? (uTouch > 0.5 ? 0.18 : 0.3) : 1.35) * lift * hairline(p, f.n, f.d), 0.6);
    shade += line * f.alpha * (1.0 - shade);
  }

  float within = 0.0;
  float size = 2.0 * halfMin;
  vec2 image = p;
  vec2 at = p;
  float split = 0.0;
  float barEdge = 0.0;
  vec2 labelSpread = vec2(0.0);
  vec2 splitAxis = f.n;
  int taps = 0;
  if (cover > 0.0) {
    within = max(-f.d, 0.0);
    if (f.tint.a < 1.0) {
      vec2 lensShift = vec2(0.0);
      float dispersion = 0.0;
      if (!thumb && !tab) {
        // The image rolls over at the curved ends, but the flat top and
        // bottom need a shallower bend to avoid reflecting the text twice.
        float turn = smoothstep(0.0, 0.65, abs(f.n.x));
        float band = mix(0.19, 0.27, turn);
        float shoulder = max(1.0 - within / (size * band), 0.0);
        float roll = shoulder * shoulder;
        // The outermost rays curve back toward the optical centre instead
        // of continuing in a straight line along the capsule normal.
        vec2 radial = (p - f.c) / max(length(p - f.c), 1.0);
        vec2 ray = mix(f.n, radial, 0.54 * roll);
        lensShift = -ray * size * mix(0.061, 0.134, turn) * roll;
        // Fan out along the arc as well as across it. A stroke running
        // straight into the edge still splits as it wraps around the lens.
        vec2 tangent = vec2(f.n.y, -f.n.x);
        vec2 axis = tangent * (1.0 - 2.0 * smoothstep(0.1, 0.68, abs(f.n.y))) + 0.55 * f.n;
        float spread = mix(0.022, 0.044, turn) * shoulder * (0.25 + 0.75 * shoulder);
        labelSpread = axis * (size * spread * lift);
        barEdge = 1.0 - smoothstep(0.0, 0.235 * size, within);
        splitAxis = mix(f.n, tangent + f.n * dot(f.n, uLight), lift);
        dispersion = size * barEdge * (0.004 + mix(0.022, 0.032, uOptics.x) * turn);
      }
      vec2 shift = thumb ? thumbRefraction(f.n, within, size, lift, toggle) : lensShift * lift;
      split = dispersion * lift;
      image = f.c + (p - f.c) / max(f.magnify, 1e-3);
      at = image + shift;
      taps = !tab && !thumb && abs(split) > 0.10 * uPixel ? 3 : 1;
    }
  }

  // At the shoulder the background passes around the lens while the nearer
  // label curls inward.
  vec2 groundPos = at;
  float groundSpread = 0.0;
  if (tab && taps > 0) {
    at = tabContent(p, f.n, within, size, lift, f.c, f.magnify);
    groundPos = tabRay(p, f.n, within, size, lift, groundSpread);
    groundSpread *= lift;
  } else if (!thumb && taps > 0) {
    float bend = barEdge * (0.055 - 0.061 * barEdge);
    groundPos = mix(at, mix(image, p, barEdge) + f.n * (bend * size), lift);
    groundSpread = barEdge * size * 0.039 * lift;
  }
  vec4 under = vec4(0.0);
  vec3 seen = vec3(0.0);
  int firstStep = cover < 1.0 ? -1 : 0;
  for (int ch = firstStep; ch < taps; ch += 1) {
    float fringe = taps == 3 ? float(ch - 1) * split : 0.0;
    vec2 base = ch < 0 ? p : groundPos + splitAxis * fringe;
    vec4 ground = groundAt(base, ch < 0 || thumb, ch < 0 ? 0.0 : groundSpread, tab && ch >= 0 ? lift : 0.0);
    if (ch < 0) {
      under = ground;
    } else {
      vec3 g = ground.rgb;
      if (ground.a < 1.0) g += lensBackdrop(base, f.n, tab ? lift : 0.0) * (1.0 - ground.a);
      if (taps == 1) seen = g;
      else if (!thumb) {
        // Overlap the three existing rays so a bright detail beyond the
        // bar cannot break up into isolated red, green and blue pixels.
        vec3 weight = ch == 0 ? vec3(0.64, 0.18, 0.04)
                    : ch == 1 ? vec3(0.32, 0.64, 0.32) : vec3(0.04, 0.18, 0.64);
        seen += g * weight;
      } else if (ch == 0) seen.r = g.r;
      else if (ch == 1) seen.g = g.g;
      else seen.b = g.b;
    }
  }

  vec4 result = vec4(under.rgb * (1.0 - shade), under.a + shade * (1.0 - under.a));
  if (cover <= 0.0) return result;

  if (!thumb && uLabeled > 0 && taps > 0) seen = lensLabels(seen, at, labelSpread);

  if (thumb) seen = thumbGlass(seen, toggle) * (1.0 - ring);
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  if (tab) return vec4(seen * cover, cover) + result * (1.0 - cover);
#ifndef GLASS_BAR
  if (thumb) return vec4(thumbLight(seen, f.n, within, lift, toggle) * cover, cover) + result * (1.0 - cover);
#endif
  seen = finish(seen, f.n, f.d);
  // Shade the curved shoulder, leaving the flat centre and its labels clear.
  float rim = rimCoverage(-f.d, uPixel * 0.9) / max(coverage(f.d), 1e-4);
  seen *= 1.0 - barEdge * lift * mix(0.05, 0.075, uOptics.x);
  float shown = smoothstep(0.0, 0.35, lift);
  float catchLight = 0.55 + 0.45 * abs(dot(f.n, uLight.xy));
  float glint = clamp(rim * catchLight * shown, 0.0, 1.0);
  seen += (1.0 - seen) * glint * (uOptics.x > 0.5 ? 0.22 : 0.45);
  float inner = rimCoverage(-f.d - uPixel, uPixel * 0.9) / max(coverage(f.d), 1e-4);
  seen *= 1.0 - inner * shown * (uOptics.x > 0.5 ? 0.23 : 0.15);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

void main() {
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
#if defined(GLASS_COMPACT_BAR)
  // Keep a single ground evaluation and label read, even at the tab bevel.
  vec2 sampleAt = p;
  lensLabelAt = p;
  float spread = 0.0;
  float tabLift = 0.0;
  float cover = 0.0;
  float shade = 0.0;
  vec2 n = vec2(0.0, -1.0);
  float d = 1e6;
  if (uLensEnd == 2) {
    vec2 h = uBox[1].zw;
    float radius = min(h.x, h.y);
    d = cornerDistance(shapeCorner(1, p), uOptics.y, n);
    cover = coverage(d) * uShape[1].z;
    lensSelection = cover;
    float lift = uShape[1].x;
    float band = max(1.0, uBox[1].w * 0.45);
    float shoulder = 1.0 - smoothstep(0.0, band, -d);
    vec2 center = uBox[1].xy;
    vec2 image = center + (p - center) / max(uShape[1].y, 1e-3);
    sampleAt = mix(p, image - n * (shoulder * lift * band * 0.24), cover);
    lensLabelAt = sampleAt;
    if (uLensKind == 3 && cover > 0.0) {
      float size = max(2.0 * radius, 1.0);
      float within = max(-d, 0.0);
      vec2 ray = tabRay(p, n, within, size, lift, spread);
      lensLabelAt = mix(p, tabContent(p, n, within, size, lift, center, uShape[1].y), cover);
      tabLift = lift * cover;
      sampleAt = mix(p, ray, cover);
      spread *= tabLift;
    }
    shade = (1.0 - cover) * lift * uShape[1].z * 0.14 * (1.0 - smoothstep(0.0, band, d));
  }
  vec4 color = groundAt(sampleAt, true, spread, tabLift);
  color = vec4(color.rgb * (1.0 - shade), color.a + (1.0 - color.a) * shade);
  if (cover > 0.0) {
    vec3 seen = color.rgb;
    if (color.a < 1.0) seen += lensBackdrop(sampleAt, n, tabLift) * (1.0 - color.a);
    if (uLensKind != 3) {
      seen = finish(seen, n, d);
      seen += (1.0 - seen) * rimCoverage(-d, uPixel) * 0.36;
    }
    color = mix(color, vec4(seen, 1.0), cover);
  }
#elif defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
  vec4 color = composeThumb(p);
#elif defined(GLASS_BAR) || defined(GLASS_EXTENDED)
  vec4 color = composeWithLens(p);
#else
  vec4 color = groundAt(p, true, 0.0, 0.0);
#endif
  if (uThrough > 0.0) {
    float by = uThrough * letsBy;
    color = vec4(max(color.rgb - GROUND * by, 0.0), max(color.a - by, 0.0));
  }
  outColor = color * uOpacity;
}
