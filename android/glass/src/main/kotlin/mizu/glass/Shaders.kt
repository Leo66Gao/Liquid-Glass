package mizu.glass

/**
 * The glass itself, in AGSL. Everything is measured from iOS 27.3. Lengths are dp.
 *
 * `content` is one picture made of two: the page behind the glass at full size, and under it the same
 * page blurred, at one pixel per dp. (For a lens the second picture is the selected labels.)
 */
internal object Shaders {
    private const val COMMON = """
uniform shader content;
uniform float2 uOrigin;     // the picture's corner, dp from the glass's own
uniform float2 uSize;       // the full-size picture, px
uniform float uDensity;
uniform float4 uSeen;       // the page's edges in the glass's dp
const float3 LUMA = float3(0.2126, 0.7152, 0.0722);

float3 sharpAt(float2 p) {
  float2 at = (clamp(p, uSeen.xy, uSeen.zw) - uOrigin) * uDensity;
  return content.eval(clamp(at, float2(0.5), uSize - 0.5)).rgb;
}
float coverage(float d) {
  float w = 0.55 / uDensity;
  return 1.0 - smoothstep(-w, w, d);
}
float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float e = 1.0 - 1.0 / (t * t * t * t);
  return 0.5 * (1.0 + sign(x) * e);
}

// Apple's continuous corner: an arc that eases into its edges over 1.72 radii.
float2 transition(float s, float psi) {
  float pa = 1.5707963 - 0.7853982 * s;
  if (s < 0.001 || psi <= pa) return float2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - pa;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float s2 = s * s;
  float k1 = s2 * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s2 * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - pa) / span, 0.0, 1.0);
  float u2 = u * u;
  float v = 1.0 - u;
  float bump = u2 * v * v;
  float dBump = 2.0 * u * v * v - 2.0 * u2 * v;
  float value = 1.0 + u2 * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * dBump + k2 * (dBump * u + bump);
  return float2(value, slope / span);
}

// Signed distance and outward normal of a rounded box: `box` is its center and half size, `radii` its
// top and bottom corners' radius. `bezel` is how far in the normal starts to turn between edges.
float roundBox(float2 p, float4 box, float2 radii, float bezel, out float2 n) {
  float2 rel = p - box.xy;
  float2 h = box.zw;
  float split = radii.x + radii.y > 0.0 ? h.y * (radii.x - radii.y) / (radii.x + radii.y) : 0.0;
  bool top = rel.y < split;
  float room = top ? split + h.y : h.y - split;
  float r = min(top ? radii.x : radii.y, min(h.x, room));
  float2 side = float2(rel.x < 0.0 ? -1.0 : 1.0, top ? -1.0 : 1.0);
  float2 q = rel * side - (h - r);
  float d = max(q.x, q.y) - r;
  float sx = r > 0.001 ? clamp(h.x / r - 1.0, 0.0, 0.72) : 0.0;
  float sy = r > 0.001 ? clamp(room / r - 1.0, 0.0, 0.72) : 0.0;
  float len = length(q);
  if (r > 0.001 && len > 0.0001 && q.y >= -sy * q.x && q.x >= -sx * q.y) {
    float2 u = q / len;
    float phi = atan(q.y, q.x);
    bool even = phi > 0.7853982;
    float2 c = transition(even ? sx : sy, even ? phi : 1.5707963 - phi);
    float slope = (even ? c.y : -c.y) / c.x;
    float k = 1.0 / sqrt(1.0 + slope * slope);
    n = (u - slope * float2(-u.y, u.x)) * k * side;
    return max((len - r * c.x) * k, d);
  }
  if (max(q.x, q.y) > 0.0) {
    n = (q.x > q.y ? float2(1.0, 0.0) : float2(0.0, 1.0)) * side;
  } else {
    float2 w = exp((q - max(q.x, q.y)) / max(bezel * 0.35, 1.0));
    n = normalize(w * side);
  }
  return d;
}
float lensProfile(float within, float band) {
  float t = clamp(within / max(band, 0.0001), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
"""

    /** A surface of up to `shapes` pieces that melt together. */
    fun body(shapes: Int) = COMMON + """
uniform float4 uBox[$shapes];
uniform float4 uForm[$shapes];   // top and bottom radius, how far it melts into those before it, alpha
uniform float4 uTip;             // a popover's: x, y of its point, 1 down or -1 up, 0 for none
uniform float2 uFrostAt;         // the blurred picture's corner in the glass's dp
uniform float2 uFrostSize;
uniform float uDark;
uniform float3 uOptics;          // bezel, pull, crispness
uniform float4 uFace;            // lift, gain, bend, color
uniform float4 uLighting;        // shine, sheen, hairline, where it ends
uniform float4 uMix;             // sharp share, lighten or darken, veil, how far the veil spreads
uniform float4 uParams;          // color from beside it, dimming, shadow, solid
uniform float2 uShadow;          // down, softness
uniform float4 uTint;
uniform float4 uGlow;            // x, y, light
uniform float4 uPill;
uniform float uPillAlpha;

const float3x3 TO_P3 = float3x3(0.8224621, 0.0331941, 0.0170827, 0.1775380, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199);
const float3x3 FROM_P3 = float3x3(1.2249401, -0.0420569, -0.0196376, -0.2249404, 1.0420571, -0.0786361, 0.0, 0.0, 1.0982735);
const float3 LUMA_P3 = float3(0.2290, 0.6917, 0.0793);
float3 linearOf(float3 v) { return mix(v / 12.92, pow((v + 0.055) / 1.055, float3(2.4)), step(float3(0.04045), v)); }
float3 gammaOf(float3 v) { return mix(v * 12.92, 1.055 * pow(max(v, float3(0.0000001)), float3(1.0 / 2.4)) - 0.055, step(float3(0.0031308), v)); }
float3 toP3(float3 v) { return gammaOf(clamp(TO_P3 * linearOf(clamp(v, 0.0, 1.0)), 0.0, 1.0)); }
float3 fromP3(float3 v) { return gammaOf(clamp(FROM_P3 * linearOf(max(v, float3(0.0))), 0.0, 1.0)); }
float3 pastSrgb(float3 v) { float3 c = FROM_P3 * linearOf(max(v, float3(0.0))); return sign(c) * gammaOf(abs(c)); }

float3 blurredAt(float2 p) {
  float2 at = clamp(clamp(p, uSeen.xy, uSeen.zw) - uFrostAt, float2(1.0), uFrostSize - 1.0);
  return content.eval(at + float2(0.0, uSize.y + 2.0)).rgb;
}
float3 frostAt(float2 p) { return toP3(blurredAt(p)); }
float3 veilAt(float2 p) {
  float r = uMix.w;
  return toP3(0.25 * (blurredAt(p + float2(r, 0.0)) + blurredAt(p - float2(r, 0.0)) + blurredAt(p + float2(0.0, r)) + blurredAt(p - float2(0.0, r))));
}
float3 softAt(float2 p) {
  return 0.25 * (sharpAt(p + float2(0.25, 0.25)) + sharpAt(p + float2(-0.25, 0.25)) + sharpAt(p - float2(0.25, 0.25)) + sharpAt(p + float2(0.25, -0.25)));
}
// Samples along a spiral. Too few of them show as separate copies of the text behind.
float3 hazeAt(float2 p, float r, int count) {
  float3 sum = float3(0.0);
  float2 way = float2(1.0, 0.0);
  for (int i = 0; i < 64; i++) {
    if (i >= count) break;
    float far = 2.25 * r * sqrt(-2.0 * log(1.0 - 0.97 * (float(i) + 0.5) / float(count)));
    sum += sharpAt(p + way * far);
    way = float2(-0.737369 * way.x - 0.675490 * way.y, 0.675490 * way.x - 0.737369 * way.y);
  }
  return sum / float(count);
}
float3 transmitted(float2 at, float2 p, float deep, float pill) {
  bool regular = uMix.y != 0.0;
  bool frosted = regular || uFrostSize.x > 2.0;
  float share = uMix.x;
  float haze = uMix.z;
  float wide = 1.0;
  float frost = 0.0;
  if (regular) {
    haze = share >= 1.0 ? pill : clamp(2.0 - 2.0 * share, 0.0, 1.0);
    frost = share > 0.5 ? 0.0 : 1.0 - 2.0 * share;
    if (share >= 1.0) wide = 0.92;
  } else {
    // Evenly hazy, over a narrow width.
    if (!frosted) { haze = min(1.242 * haze, 1.0); wide = 0.6475; } else haze *= 0.573 + 0.427 * deep;
    if (share <= 0.0 && frosted) frost = 1.0;
  }
  float3 seen = float3(0.0);
  if (frost < 1.0) {
    if (haze < 1.0) seen = softAt(at) * (1.0 - haze);
    if (haze > 0.0) seen += hazeAt(at, wide, regular && share >= 1.0 ? 64 : 32) * haze;
    seen = toP3(seen);
  }
  if (frost > 0.0) seen = mix(seen, frostAt(at), frost);
  if (!regular) return seen;
  float3 veil = veilAt(p);
  float3 kept = uMix.y > 0.0 ? max(seen, veil) : min(seen, veil);
  return mix(mix(seen, kept, abs(uMix.y)), veil, uMix.z);
}
float3 face(float3 seen) {
  float l = dot(seen, LUMA_P3);
  float gray = l;
  if (uFace.z > 0.0) {
    float c = clamp(1.0 - l * uFace.z, 0.0, 1.0);
    l *= c;
    if (uDark > 0.5) { seen = c * mix(float3(gray), seen, 1.0 + 0.3 * (1.0 - c)); gray = l; }
  }
  return fromP3(clamp(float3(uFace.x + uFace.y * l) + (seen - gray) * uFace.w, 0.0, 1.0));
}
float3 tintedP3(float3 seen, float4 tint) {
  float behind = dot(seen, LUMA_P3);
  float hi = max(tint.r, max(tint.g, tint.b));
  float lo = min(tint.r, min(tint.g, tint.b));
  float luma = dot(tint.rgb, LUMA);
  float3 c;
  if (uDark > 0.5) {
    c = tint.rgb * (1.0377 - 0.2535 * behind)
      + dot(float4(luma, hi, lo, 1.0), float4(-0.0118, -0.026, -0.0545, 0.0056) + float4(-0.0009, 0.2406, 0.2589, -0.0339) * behind);
  } else {
    // Light glass darkens as what is behind it does. Reds and purples keep their richness as they darken,
    // and grays stay lighter than they were asked to be.
    float deep = (0.992 - behind) / 0.47;
    c = tint.rgb * (1.0 - 0.2085 * deep);
    float middle = 0.5 * (hi + lo) * (1.0 - 0.2085 * deep);
    c += deep * max(tint.r - tint.g, 0.0) * (0.2345 + 0.6257 * tint.b) * (c - middle);
    float gray = max(0.0, 1.0 - (hi - lo) / 0.3);
    c = mix(c, float3(luma + (1.0 - deep) * (1.0 - luma) * (0.06 + 0.47 * luma)), gray);
  }
  return mix(seen, toP3(clamp(c, 0.0, 1.0)), tint.a);
}
float3 edgeLight(float3 seen, float2 n, float d, float2 light, float crisp) {
  float within = max(-d, 0.0);
  if (within >= 8.0) return seen;
  float facing = abs(n.y);
  float narrow = clamp((facing - 0.616) / 0.384, 0.0, 1.0);
  float fade = 1.0 - within * 0.125;
  float edge = 0.84 * clamp(1.2 - within, 0.0, 1.0) * clamp((facing - 0.174) / 0.826, 0.0, 1.0);
  edge *= (0.7 + 0.3 * smoothstep(0.92, 1.0, facing)) * crisp;
  float3 soft = float3(0.26 * fade * fade * sqrt(fade) * narrow / (1.0 + 3.0 * (1.0 - narrow)));
  if (uLighting.w >= 0.0) soft *= min(float3(1.0), (1.0 - seen) / 0.39);
  return min(seen + (edge + soft) * (light.x + light.y * seen), float3(1.0));
}
// `left` is what the dimming and the glass's own shadow leave of the page's light there.
float edgeLine(float2 p, float2 n, float d, float left) {
  float soft = 1.0 / (abs(n.x) + abs(n.y));
  float band = coverage((d - 0.5) * soft) - coverage(d * soft);
  if (band <= 0.0) return 0.0;
  float luma = dot(sharpAt(p), LUMA) * left;
  bool dark = uLighting.w < 0.0 && uDark > 0.5;
  // Darker still on dark panels.
  float panel = clamp((uLighting.z - 0.11) / 0.215, 0.0, 1.0);
  float strength = dark ? mix(0.605, 0.67 + 0.35 * abs(luma - 0.47), panel) : 0.305 * (3.0 - 2.0 * luma);
  float lobe;
  if (uLighting.w < 0.0) lobe = mix(dark ? 0.0 : 0.31, 1.0, pow(abs(n.x), 2.5));
  else {
    lobe = clamp((abs(n.x) - uLighting.w) / (1.0 - uLighting.w), 0.0, 1.0);
    lobe /= 1.0 + 0.5 * (1.0 - lobe);
  }
  return band * lobe * strength;
}
float3 touchGlow(float3 c, float light, float near) {
  if (light <= 0.0) return c;
  float3 rich = clamp(mix(float3(dot(c, LUMA)), c, 1.0 + 0.26 * light) + 0.041 * light, 0.0, 1.0);
  return rich + (1.0 - rich) * near * 0.375;
}
float3 settled(float3 body) {
  float3 seen = toP3(body);
  float l = dot(seen, LUMA_P3);
  float3 k = uDark > 0.5 ? float3(-0.069, 0.868, 1.33) : float3(-0.195, 1.13, 1.151);
  return fromP3(clamp(k.x + k.y * l + (seen - l) * k.z, 0.0, 1.0));
}

// The tip of a popover: a square on its corner, rounded, joined to its panel.
float tipDistance(float2 p, out float2 n) {
  float2 q = p - uTip.xy;
  float2 way = float2(q.x < 0.0 ? -1.0 : 1.0, q.y < 0.0 ? -1.0 : 1.0);
  q = abs(q);
  float r = 4.0;
  float a = max(uTip.w - r * 1.41421356, 0.001);
  float t = clamp((q.y - q.x + a) / (2.0 * a), 0.0, 1.0);
  float2 off = q - float2(a * (1.0 - t), a * t);
  float past = q.x + q.y - a;
  float far = length(off);
  n = normalize(way * (far > 0.001 && past > 0.0 ? off / far : float2(0.70710678)) * float2(2.0, 1.0));
  return (past > 0.0 ? far : -far) - r;
}

struct Field { float d; float2 n; float2 c; float2 h; float r; float alpha; };
Field fieldAt(float2 p) {
  Field a;
  a.d = roundBox(p, uBox[0], uForm[0].xy, uOptics.x, a.n);
  a.c = uBox[0].xy; a.h = uBox[0].zw; a.alpha = uForm[0].w;
  a.r = min(p.y < a.c.y ? uForm[0].x : uForm[0].y, min(a.h.x, a.h.y));
""" + (if (shapes > 1) """
  for (int i = 1; i < $shapes; i++) {
    float2 bn;
    if (uForm[i].w <= 0.0) continue;
    float bd = roundBox(p, uBox[i], uForm[i].xy, uOptics.x, bn);
    float k = uForm[i].z;
    float s = k > 0.001 ? clamp(0.5 + 0.5 * (bd - a.d) / k, 0.0, 1.0) : (a.d <= bd ? 1.0 : 0.0);
    a.d = mix(bd, a.d, s) - k * s * (1.0 - s);
    a.n = mix(bn, a.n, s);
    a.c = mix(uBox[i].xy, a.c, s);
    a.h = mix(uBox[i].zw, a.h, s);
    a.r = mix(min(uForm[i].x, min(uBox[i].z, uBox[i].w)), a.r, s);
    a.alpha = mix(uForm[i].w, a.alpha, s);
  }
  a.n = dot(a.n, a.n) > 0.0000001 ? normalize(a.n) : float2(0.0, -1.0);
""" else "") + """
  return a;
}
float outline(float2 p) {
  float2 n;
  float d = roundBox(p, uBox[0], uForm[0].xy, 1.0, n);
""" + (if (shapes > 1) """
  for (int i = 1; i < $shapes; i++) {
    if (uForm[i].w <= 0.0) continue;
    float b = roundBox(p, uBox[i], uForm[i].xy, 1.0, n);
    float k = uForm[i].z;
    float s = k > 0.001 ? clamp(0.5 + 0.5 * (b - d) / k, 0.0, 1.0) : (d <= b ? 1.0 : 0.0);
    d = mix(b, d, s) - k * s * (1.0 - s);
  }
""" else "") + """
  return d;
}

float3 bodyColor(float2 p, Field f, float pill, float2 look, out float3 lit) {
  float within = max(-f.d, 0.0);
  float halfMin = max(min(f.h.x, f.h.y), 1.0);
  float band = clamp(uOptics.x, 1.0, halfMin);
  float pull = halfMin * uOptics.y * lensProfile(within, band);
  float2 at = p + look;
  if (pull > 0.0) {
    float R = min(1.55 * f.r, halfMin);
    float2 rel = p - f.c;
    float2 q = abs(rel) - f.h + R;
    float2 way = min(q.x, q.y) <= 0.0 ? f.n : normalize(q) * float2(rel.x < 0.0 ? -1.0 : 1.0, rel.y < 0.0 ? -1.0 : 1.0);
    at -= way * pull;
  }
  float3 seen = transmitted(at, p + look, min((within + pull) / halfMin, 1.0), pill);
  if (uMix.y != 0.0 && within < 1.0) {
    float outer = max(16.0, halfMin * 0.5) * lensProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, frostAt(p + f.n * outer), 0.6 * (1.0 - within));
  }
  seen = face(seen * (1.0 - uParams.y));
  float near = 0.0;
  if (uGlow.z > 0.0) { float2 from = (p - uGlow.xy) / 40.0; near = uGlow.z * exp(-0.5 * dot(from, from)); }
  if (uTint.a > 0.0) {
    float3 deep = tintedP3(toP3(seen), uTint);
    float2 light = uLighting.w < 0.0 ? (uDark > 0.5 ? float2(0.04, 0.232) : float2(0.094, 0.226)) : uLighting.xy;
    lit = max(edgeLight(pastSrgb(deep), f.n, f.d, light, uLighting.w < 0.0 ? 1.0 : uOptics.z), float3(0.0));
    seen = fromP3(deep);
    float3 held = touchGlow(seen, uGlow.z, near);
    lit += held - seen;
    seen = held;
  } else {
    seen = touchGlow(seen, uGlow.z, near);
    if (uLighting.w < 0.0) {
      float2 q = abs(p - f.c - float2(0.0, 7.0)) - f.h + f.r;
      float d = length(max(q, float2(0.0))) + min(max(q.x, q.y), 0.0) - f.r;
      seen *= 1.0 - 0.02 * gaussianEdge((d + 8.5) * 0.25);
    }
    lit = edgeLight(seen, f.n, f.d, uLighting.xy, uOptics.z);
  }
  if (uParams.w > 0.0) lit = mix(lit, uDark > 0.5 ? float3(0.110, 0.110, 0.118) : float3(1.0), uParams.w);
  if (uParams.x > 0.0 && uMix.y != 0.0 && within < 24.0) {
    float2 from = p + f.n * 0.5 * within;
    float3 beside = 0.3 * blurredAt(from + f.n * 12.0) + 0.7 * blurredAt(from + f.n * 26.0);
    float3 color = beside - min(beside.r, min(beside.g, beside.b));
    color -= 0.4 * dot(color, float3(1.0 / 3.0));
    lit = clamp(lit + 0.07 * uParams.x * (1.0 - within / 24.0) * color, 0.0, 1.0);
  }
  return seen;
}

half4 main(float2 coord) {
  if (coord.y >= uSize.y || coord.x >= uSize.x) return half4(0.0);
  float2 p = coord / uDensity + uOrigin;
  Field f = fieldAt(p);
  float2 look = float2(0.0);
  if (uTip.z != 0.0) {
    float2 n;
    float d = tipDistance(p, n);
    // Away from its sides the tip is as deep as its panel, and shows what lies behind the panel's edge.
    d -= 24.0 * smoothstep(1.5, 7.0, -d);
    float s = clamp(0.5 + 0.5 * (d - f.d) / 4.0, 0.0, 1.0);
    f.d = mix(d, f.d, s) - 4.0 * s * (1.0 - s);
    f.n = normalize(mix(n, f.n, s) + float2(0.0, 0.0001));
    look = float2(0.0, -uTip.z * max(abs(p.y - uBox[0].y) - uBox[0].w + 12.0, 0.0) * (1.0 - s));
  }
  float cover = coverage(f.d) * f.alpha;
  float shade = uParams.z > 0.0 && cover < 1.0 ? uParams.z * (1.0 - gaussianEdge(outline(p - float2(0.0, uShadow.x)) / uShadow.y)) : 0.0;
  float dark = edgeLine(p, f.n, f.d, (1.0 - uParams.y) * (1.0 - shade)) * f.alpha;
  dark += (1.0 - cover - dark) * shade * f.alpha;
  float tint = uDark > 0.5 ? 0.0 : uTint.a;
  float line = tint > 0.0 ? tint * (coverage((f.d - 0.54) / (abs(f.n.x) + abs(f.n.y))) - coverage(f.d)) * f.alpha : 0.0;
  if (cover + line <= 0.0) return half4(0.0, 0.0, 0.0, dark);
  float pill = 0.0;
  if (uPillAlpha > 0.0) {
    float2 n;
    pill = coverage(roundBox(p, uPill, float2(uPill.w), 1.0, n)) * uPillAlpha;
  }
  Field g = f;
  if (cover <= 0.0) g.d = -12.0;
  float3 lit;
  float3 even = bodyColor(p, g, pill, look, lit);
  float3 body = lit;
  if (pill > 0.0) body = mix(body, settled(body), pill);
  if (line > 0.0) {
    // Colored light glass ends in a darker line of its own color.
    float under = dot(sharpAt(p), LUMA);
    float3 take = float3(0.118 + under * mix(0.091 - 0.142 * under, -0.044 - 0.056 * under, abs(f.n.y)));
    take *= 1.0 + 1.35 * smoothstep(0.25, 0.45, even.g) * (even - 0.5);
    body = (body * cover + max(even - take, float3(0.0)) * line) / (cover + line);
    cover += line;
    dark *= 1.0 - tint;
  }
  return half4(half3(body * cover), cover + dark);
}
"""

    /**
     * The same surface over a page that stands still. It reads finished pictures of the page and of its
     * blur, and draws straight onto the screen. Here `uOrigin` is the page's corner.
     */
    fun still(shapes: Int): String {
        fun String.with(old: String, new: String) = also { check(old in it) }.replace(old, new)
        return body(shapes)
            .with("uniform shader content;", "uniform shader content;\nuniform shader frosted;")
            .with("return content.eval(clamp(at, float2(0.5), uSize - 0.5)).rgb;", "return content.eval(at).rgb;")
            .with("content.eval(at + float2(0.0, uSize.y + 2.0))", "frosted.eval(at)")
            .with("if (coord.y >= uSize.y || coord.x >= uSize.x) return half4(0.0);", "")
            .with("coord / uDensity + uOrigin", "coord / uDensity")
    }

    /** The lens a switch's or a slider's knob, or a segmented control's selection, turns into. */
    const val THUMB = COMMON + """
uniform float4 uBox0;
uniform float uLift;
uniform float uAlpha;
uniform float uKind;   // 0 slider, 1 switch, 2 segmented
uniform float uDark;
uniform float uMagnify;
half4 main(float2 coord) {
  if (coord.y >= uSize.y || coord.x >= uSize.x) return half4(0.0);
  float2 p = coord / uDensity + uOrigin;
  bool toggle = uKind > 0.5 && uKind < 1.5;
  bool clear = uKind > 0.5;
  float r = min(uBox0.z, uBox0.w);
  float2 n;
  float d = roundBox(p, uBox0, float2(r), 20.0, n) + 0.5;
  float cover = coverage(d) * uAlpha;
  float2 no;
  float drop = roundBox(p - float2(0.0, 8.0), uBox0, float2(r), 1.0, no);
  float sigma = mix(1.0, 3.0, uLift);
  float ring = (gaussianEdge((drop + 4.0) / sigma) - gaussianEdge(drop / sigma)) * (clear ? 0.105 : mix(0.15, 0.4, uDark)) * uLift * (clear && !toggle ? 0.3 : 1.0);
  float shade = clamp(ring * uAlpha * (1.0 - cover), 0.0, 1.0);
  float band = coverage(d - 1.0) - coverage(d);
  if (band > 0.0) {
    float3 under = sharpAt(p);
    float bright = 0.5 * (dot(under, LUMA) + max(under.r, max(under.g, under.b)));
    shade += band * min(mix(0.31, 0.2, abs(n.y)) / max(bright, 0.25), 0.9) * uLift * uAlpha * (1.0 - shade) * (clear && !toggle ? 0.6 : 1.0);
  }
  if (cover <= 0.0) return half4(0.0, 0.0, 0.0, shade);
  float within = max(-d, 0.0);
  float size = 2.0 * r;
  float2 shift;
  if (toggle) shift = n * uLift * max(0.346 * max(0.5 * size - within, 0.0) - 0.11 * size * lensProfile(within, 0.096 * size), -0.03 * size);
  else shift = n * (-min(60.0, 0.3 * size) * uLift * lensProfile(within, min(20.0, 0.18 * size) * uLift));
  float2 at = uBox0.xy + (p - uBox0.xy) / uMagnify + shift;
  float3 seen = sharpAt(at);
  float split = clear ? clamp(1.07 - within / (0.398 * r), 0.0, 1.0) * uLift : 0.0;
  if (split > 0.0) {
    // Seven images side by side along the rim, red to blue.
    float2 stepAt = float2(0.312 * n.x - 1.053 * n.y, -0.523 * n.x - 0.158 * n.y) * (size * uLift / 39.0);
    float3 sum = float3(0.0, seen.g * 3.0, 0.0);
    for (int i = 1; i <= 3; i++) {
      float k = float(i);
      float past = 0.6 * k * dot(stepAt, n);
      float3 warm = sharpAt(at + k * stepAt) * (1.0 - 0.37 * smoothstep(-0.4, 0.4, past - within));
      float3 cool = sharpAt(at - k * stepAt) * (1.0 - 0.37 * smoothstep(-0.4, 0.4, -past - within));
      sum += float3(k * warm.r, (3.0 - k) * (warm.g + cool.g), k * cool.b);
    }
    seen = mix(seen, sum / float3(6.0, 9.0, 6.0), split);
  }
  if (!clear) seen = mix(seen, float3(1.0), 0.1);
  seen *= 1.0 - ring;
  float edge = clamp(1.2 - within, 0.0, 1.0);
  float glow = exp(-within / 1.1);
  float3 light = clear ? float3(0.055 * edge + 0.06 * glow) : edge * (0.045 + 0.1 * seen) + 0.02 * glow;
  seen = min(seen + light * n.y * n.y * uLift, float3(1.0));
  return half4(half3(seen * cover), cover + shade * (1.0 - cover));
}
"""

    /** The bubble of a tab bar: it bends the bar and the page around it, and magnifies the labels. */
    const val BUBBLE = COMMON + """
uniform float4 uBox0;
uniform float uLift;
uniform float uExpansion;
uniform float uAlpha;
uniform float uMagnify;
uniform float uDark;
float4 inkAt(float2 p) {
  float2 at = clamp((p - uOrigin) * uDensity, float2(0.5), uSize - 0.5);
  return content.eval(at + float2(0.0, uSize.y + 2.0));
}
half4 main(float2 coord) {
  if (coord.y >= uSize.y || coord.x >= uSize.x) return half4(0.0);
  float2 p = coord / uDensity + uOrigin;
  float r = min(uBox0.z, uBox0.w);
  float2 n;
  float d = roundBox(p, uBox0, float2(r), 20.0, n);
  float cover = coverage(d) * uAlpha;
  float2 no;
  float drop = roundBox(p - float2(0.0, 8.0), uBox0, float2(r), 1.0, no);
  float ring = (gaussianEdge((drop + 4.0) / 3.0) - gaussianEdge(drop / 3.0)) * 0.105 * uLift;
  float shade = clamp(ring * uAlpha * (1.0 - cover), 0.0, 1.0);
  float band = coverage(d - 1.0) - coverage(d);
  if (band > 0.0) {
    float3 under = sharpAt(p);
    float bright = 0.5 * (dot(under, LUMA) + max(under.r, max(under.g, under.b)));
    shade += band * min(mix(0.31, 0.2, abs(n.y)) / max(bright, 0.25), 0.9) * uLift * uAlpha * (1.0 - shade) * 0.6;
  }
  if (cover <= 0.0) return half4(0.0, 0.0, 0.0, shade);
  float within = max(-d, 0.0);
  float size = 2.0 * r;
  // The page and the bar are bent by one pair of maps, the labels by another.
  float curve = lensProfile(within, max(min(0.1 * size, 20.0) * uLift, 0.0001));
  float inner = min(60.0, 0.15 * size) * uLift * curve;
  float below = 9.0 * uExpansion * lensProfile(within + inner, 36.0);
  float2 ground = p + n * (below * uLift - inner);
  float material = 0.2 * size * uLift * lensProfile(within, 0.16 * size);
  float2 label = uBox0.xy + (p - n * (material + 17.5 * uLift * lensProfile(within + material, 11.2)) - uBox0.xy) / uMagnify;
  float rim = clamp(1.07 - within / (0.398 * r), 0.0, 1.0) * uLift;
  float2 fan = float2(0.312 * n.x - 1.053 * n.y, -0.523 * n.x - 0.158 * n.y) * (size * uLift / 39.0) * rim;
  float3 seen = sharpAt(ground);
  // Each color is covered where its own image of the label is, or shifted ones would leave only green.
  float4 ink = inkAt(label);
  float3 over = float3(ink.a);
  if (rim > 0.0) {
    float3 sum = float3(0.0, seen.g * 3.0, 0.0);
    float3 inks = float3(0.0, ink.g * 3.0, 0.0);
    float3 covers = float3(0.0, ink.a * 3.0, 0.0);
    for (int i = 1; i <= 3; i++) {
      float k = float(i);
      float3 warm = sharpAt(ground + k * fan);
      float3 cool = sharpAt(ground - k * fan);
      sum += float3(k * warm.r, (3.0 - k) * (warm.g + cool.g), k * cool.b);
      float4 a = inkAt(label + k * fan);
      float4 b = inkAt(label - k * fan);
      inks += float3(k * a.r, (3.0 - k) * (a.g + b.g), k * b.b);
      covers += float3(k * a.a, (3.0 - k) * (a.a + b.a), k * b.a);
    }
    seen = sum / float3(6.0, 9.0, 6.0);
    ink.rgb = inks / float3(6.0, 9.0, 6.0);
    over = covers / float3(6.0, 9.0, 6.0);
  }
  seen = seen * (1.0 - over) + ink.rgb;
  float edge = clamp(1.2 - within, 0.0, 1.0);
  seen = min(seen + (0.055 * edge + 0.06 * exp(-within / 1.1)) * n.y * n.y * uLift, float3(1.0));
  return half4(half3(seen * cover), cover + shade * (1.0 - cover));
}
"""
}
