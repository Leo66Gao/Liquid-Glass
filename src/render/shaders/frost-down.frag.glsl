#version 300 es
// Frost, step 1: average the backdrop over one cell (a few CSS px) per texel.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uSourceSize;
// source texels per cell
uniform float uCell;
// samples per axis
uniform int uTaps;

out vec4 outColor;

// Glass mixes colors in Display P3 (see glass.frag.glsl), so its frost is blurred there.
const mat3 TO_P3 = mat3(0.8224621, 0.0331941, 0.0170827, 0.1775380, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199);
vec3 toP3(vec3 v) {
  vec3 linear = TO_P3 * mix(v / 12.92, pow((v + 0.055) / 1.055, vec3(2.4)), step(0.04045, v));
  return mix(linear * 12.92, 1.055 * pow(linear, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, linear));
}

void main() {
  vec2 origin = (gl_FragCoord.xy - 0.5) * uCell;
  // The samples lie on a grid: each column's u and each row's v, worked out once.
  float columns[8];
  float rows[8];
  for (int i = 0; i < 8; i += 1) {
    if (i >= uTaps) break;
    vec2 uv = (origin + (vec2(float(i)) + 0.5) / float(uTaps) * uCell) / uSourceSize;
    columns[i] = uv.x;
    rows[i] = uv.y;
  }
  vec3 sum = vec3(0.0);
  for (int y = 0; y < 8; y += 1) {
    if (y >= uTaps) break;
    for (int x = 0; x < 8; x += 1) {
      if (x >= uTaps) break;
      vec4 texel = texture(uSource, vec2(columns[x], rows[y]));
      sum += texel.rgb;
    }
  }
  // Glass reads only the frost's color, so its alpha stays opaque.
  outColor = vec4(toP3(sum / float(uTaps * uTaps)), 1.0);
}
