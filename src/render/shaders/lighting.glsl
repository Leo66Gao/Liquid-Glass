const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

vec3 sharpAt(vec2 local) {
  return textureLod(uBackdrop, local * uLocalToBackdrop.xy + uLocalToBackdrop.zw, 0.0).rgb;
}

// The light comes from straight above (y is down); specular glass turns the same highlights to
// `uLight`, so they slide around the rim toward the pointer and stay exactly as subtle.
const vec2 LIGHT_AXIS = vec2(0.0, -1.0);
const float BEVEL = 1.2;
const float SHADE_DEPTH = 18.0;
const float SHEEN_DEPTH = 6.0;
const float SHADE = 0.019;
const float HAIRLINE_WIDTH = 0.85;

const float EDGE_DEPTH = 12.0;

// Light from straight above and below, fixed to the screen: a sharp edge one point deep and a
// soft glow that fades over eight. The glow keeps to edges that face the light more squarely.
vec3 edgeLight(vec3 seen, vec2 n, float d, float gain, vec2 light) {
  float within = max(-d, 0.0);
  if (within >= 8.0) return seen;
  float facing = abs(dot(n, uLight.xy));
  float narrow = clamp((facing - 0.616) / 0.384, 0.0, 1.0);
  float fade = 1.0 - within * 0.125;
  float edge = 0.84 * clamp(1.2 - within, 0.0, 1.0) * clamp((facing - 0.174) / 0.826, 0.0, 1.0);
  float glow = 0.26 * fade * fade * sqrt(fade) * narrow / (1.0 + 3.0 * (1.0 - narrow));
  vec3 soft = vec3(glow);
  // On an iPhone's clear glass the glow can only take up what is left to white: it fades out over bright glass.
  if (uTouch > 0.5 && uLighting.w >= 0.0) soft *= min(vec3(1.0), (1.0 - seen) / 0.39);
  return min(seen + gain * (edge + soft) * (light.x + light.y * seen), vec3(1.0));
}

// The dark line in the half point outside the edge, strongest on the flanks. It darkens what is
// there in proportion, so it never turns solid over black.
float edgeLine(vec2 p, vec2 n, float d) {
  float band = coverage(d - 0.5) - coverage(d);
  if (band <= 0.0) return 0.0;
  float lobe;
  float luma = dot(sharpAt(p), LUMA);
  float strength = min(uLighting.z * (3.0 - 2.0 * luma), 0.58);
  if (uTouch > 0.5) {
    // An iPhone draws it darker, and further around the corners. (Measured on iOS 27.3.)
    bool dark = uLighting.w < 0.0 && uLighting.w > -5.0;
    strength = dark ? 0.605 : min(0.305 * (3.0 - 2.0 * luma), 0.605);
  }
  if (uLighting.w < 0.0 && uTouch > 0.5) {
    lobe = mix(uLighting.w > -5.0 ? 0.0 : 0.31, 1.0, pow(abs(n.x), 2.5));
  } else if (uLighting.w < 0.0) {
    // Regular glass: faint around the curve, deepening only where the edge stands upright. From
    // 3 on dark glass to 8 on light, whose line also keeps a third of itself at the top.
    lobe = mix(0.064 * clamp(-uLighting.w - 3.0, 0.0, 5.0), 1.0, pow(abs(n.x), -uLighting.w));
  } else {
    lobe = clamp((abs(n.x) - uLighting.w) / (1.0 - uLighting.w), 0.0, 1.0);
    lobe /= 1.0 + 0.5 * (1.0 - lobe);
  }
  return band * lobe * strength;
}

// The lighting on a thumb: a faint shade inside the lit edge and along the flanks, a sheen
// screen-blended just inside the top and bottom, and two thin specular rims on the bevel.
vec3 finish(vec3 seen, vec2 n, float d) {
  if (d > -SHADE_DEPTH) {
    float within = max(-d, 0.0);
    float facing = dot(n, uLight.xy);
    float alignment = abs(facing);
    // Only one of the opposing lights contributes at a time.
    float shine = alignment * alignment * alignment;
    float flank = 1.0 - alignment;
    float bump = smoothstep(0.0, 7.0, within) * (1.0 - smoothstep(7.0, SHADE_DEPTH, within));
    float flankBand = 1.0 - smoothstep(5.0, 17.0, within);
    seen *= 1.0 - (SHADE * max(facing, 0.0) * bump + SHADE * flank * flankBand);
    // The caller multiplies by face coverage. Keep the highlight's weight relative to
    // the covered part of the pixel. 0.85 gives the same area as the old cos^3 bevel.
    float bevel = rimCoverage(-d, 0.85 * BEVEL) / max(coverage(d), 1e-4);
    float gleam = mix(0.198, 0.275, uOptics.x) * shine * bevel;
    float carried = 1.0 - clamp(within / SHEEN_DEPTH, 0.0, 1.0);
    float sheen = mix(0.099, 0.0825, uOptics.x) * shine * carried;
    seen += (1.0 - seen) * sheen;
    seen = min(seen + gleam, vec3(1.0));
  }
  return seen;
}

// Darken only the part of the pixel occupied by the outer hairline. Bound the opacity
// before weighting it, so shades near black cannot turn a sliver into a solid dot.
float hairline(vec2 p, vec2 n, float d) {
  float band = rimCoverage(d, HAIRLINE_WIDTH);
  float dark = 0.0;
  if (band > 0.0) {
    float flank = 1.0 - abs(dot(n, LIGHT_AXIS));
    float strength = mix(0.38, 0.46, uOptics.x) * mix(mix(0.3, 0.0, uOptics.x), 1.0, flank);
    float luma = dot(sharpAt(p), LUMA);
    dark = band * min(strength / max(luma, 0.35), 0.9);
  }
  return dark;
}

float thumbHairline(vec2 p, vec2 n, float d) {
  return min((1.45 + 0.6 * abs(n.y)) * hairline(p, n, d), 0.95);
}

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH) || defined(GLASS_EXTENDED) || defined(GLASS_BAR)
// The lifted thumbs of sliders and switches, as AppKit draws them held.

// `drop` is the distance to the thumb's outline moved 8 px down.
float thumbShadow(float drop, float sigma, bool toggle) {
  float ring = gaussianEdge((drop + 4.0) / sigma) - gaussianEdge(drop / sigma);
  return ring * (toggle ? 0.105 : mix(0.15, 0.4, uOptics.x));
}

// A dark line one point wide just outside the edge. It takes the same amount of light away
// whatever is behind it, so it reads on white and on color alike.
float thumbOutline(vec2 p, vec2 n, float d) {
  float band = coverage(d - 1.0) - coverage(d);
  if (band <= 0.0) return 0.0;
  float strength = mix(0.31, 0.2, abs(n.y));
  vec3 under = sharpAt(p);
  float bright = 0.5 * (dot(under, LUMA) + max(under.r, max(under.g, under.b)));
  return band * min(strength / max(bright, 0.25), 0.9);
}

// A slider's thumb is faintly milky, a switch's is perfectly clear.
vec3 thumbGlass(vec3 seen, bool toggle) {
  return toggle ? seen : mix(seen, vec3(1.0), 0.1);
}

// Light caught along the top and bottom edges.
vec3 thumbLight(vec3 seen, vec2 n, float within, float lift, bool toggle) {
  float facing = n.y * n.y;
  float edge = clamp(1.2 - within, 0.0, 1.0);
  float glow = exp(-within / 1.1);
  vec3 light = toggle ? vec3(0.055 * edge + 0.06 * glow) : edge * (0.045 + 0.1 * seen) + 0.02 * glow;
  return min(seen + light * facing * lift, vec3(1.0));
}
#endif

#if defined(GLASS_TAB_DISPERSION)
// On a thumb the whole face catches light. Keep saturated fills vivid through
// the glass, with a soft band of shade under the lit shoulder and at the ends.
vec3 thumbFace(vec3 seen, vec2 n, float depth, bool toggle) {
  float facing = dot(n, uLight);
  float flank = 1.0 - abs(facing);
  float shoulder = smoothstep(0.0, 0.5, depth) * (1.0 - smoothstep(0.5, 0.94, depth));
  float shade = max(facing, 0.0) * shoulder;
  float ends = flank * (1.0 - smoothstep(0.16, 0.56, depth));
  vec3 chroma = seen - dot(seen, LUMA);
  seen = mix(seen, vec3(1.0), 0.1) + 0.1 * chroma;
  float shoulderShade = toggle ? 0.16 : 0.05;
  if (toggle) {
    // Let dark backdrops keep their reflected light between the rail and rim.
    shade *= smoothstep(0.08, 0.26, dot(seen, LUMA));
    ends *= 1.35;
  }
  seen = min(seen, vec3(1.0)) * (1.0 - shoulderShade * shade - mix(0.07, 0.145, uOptics.x) * ends);
  return max(seen - 0.032 * shade, vec3(0.0));
}

vec3 finishThumb(vec3 seen, vec2 n, float d, bool toggle) {
  seen = finish(seen, n, d);
  float rim = rimCoverage(-d, uPixel * 0.9) / max(coverage(d), 1e-4);
  return seen * (1.0 - rim * mix(0.16, (toggle ? 0.4 : 0.07) * (1.0 - abs(n.y)), uOptics.x));
}

#endif
