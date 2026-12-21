/**
 * Hero background shader (WebGL2).
 * A domain-warped height field is shaded like folded silk: soft body colour,
 * bright rim light on the folds and fine contour lines. All colours are tints
 * of the EVOLV deep blue #001E8C (with a very small violet/cyan shift).
 */
export const HERO_VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const HERO_FRAG = `#version 300 es
precision highp float;
// Integers default to mediump (16-bit on many phones); the hash needs 32 bits.
precision highp int;
out vec4 outColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uMobile;

float hash(vec2 p) {
  // Phones: integer hash. The float hash below can lose precision on mobile GPUs
  // and leave hard seams between noise cells.
  if (uMobile > 0.5) {
    uvec2 q = uvec2(ivec2(p) + 1024) * uvec2(1597334673u, 3812015801u);
    uint n = (q.x ^ q.y) * 1597334673u;
    return float(n >> 8) * (1.0 / 16777216.0);
  }
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 3; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
float field(vec2 p, float t) {
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.5)), fbm(p + vec2(5.2, 1.3) - t * 0.35));
  vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 0.2),
                fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * 0.15));
  return fbm(p + 2.6 * r);
}
vec3 ramp(float x) {
  vec3 c0 = vec3(0.004, 0.012, 0.060);
  vec3 c1 = vec3(0.000, 0.118, 0.549);
  vec3 c2 = vec3(0.145, 0.290, 0.900);
  vec3 c3 = vec3(0.560, 0.650, 1.000);
  vec3 c4 = vec3(0.900, 0.930, 1.000);
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(c0, c1, smoothstep(0.0, 0.35, x));
  c = mix(c, c2, smoothstep(0.30, 0.65, x));
  c = mix(c, c3, smoothstep(0.60, 0.90, x));
  return mix(c, c4, smoothstep(0.88, 1.0, x));
}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.07;
  vec2 p;
  float mask;
  if (uMobile > 0.5) {
    p = vec2(uv.x * 1.6 + 0.9, uv.y * 1.3) * 1.35;
    mask = smoothstep(0.02, -0.50, uv.y + 0.03 * sin(uv.x * 5.0 + t * 3.0));
    mask = max(mask, smoothstep(0.35, 0.65, uv.x + 0.55) * smoothstep(0.30, -0.15, uv.y) * 0.7);
  } else {
    float side = uv.x < 0.0 ? 1.9 : 0.0;
    p = vec2(abs(uv.x) * 1.1 + side, uv.y * 1.2) * 1.15 + vec2(0.7, 0.2);
    vec2 d = uv * vec2(0.62, 1.0);
    mask = smoothstep(0.24, 0.80, length(d) - 0.06 * sin(uv.y * 4.0 + t * 4.0));
    mask *= 0.55 + 0.45 * smoothstep(0.35, -0.55, uv.y);
    mask *= smoothstep(0.08, 0.32, abs(uv.x));
  }
  float h = field(p, t);
  float gx, gy;
  if (uMobile > 0.5) {
    // Per-pixel differences: dFdx/dFdy work on 2x2 blocks, which show up as
    // jagged edges once the canvas is stretched on a high-density screen.
    float px = 1.0 / uRes.y;
    gx = field(p + vec2(2.16 * px, 0.0), t) - h;
    gy = field(p + vec2(0.0, 1.755 * px), t) - h;
  } else {
    gx = dFdx(h);
    gy = dFdy(h);
  }
  float g = length(vec2(gx, gy)) * uRes.y * 0.55;
  vec3 n = normalize(vec3(-gx * uRes.y * 0.5, -gy * uRes.y * 0.5, 1.0));
  float light = clamp(dot(n, normalize(vec3(-0.5, 0.6, 0.65))), 0.0, 1.0);
  float body = smoothstep(0.22, 0.62, h);
  float rim = pow(clamp(g, 0.0, 1.0), 0.85);
    float cl = exp(-pow((h - 0.50) / 0.020, 2.0)) + 0.7 * exp(-pow((h - 0.60) / 0.022, 2.0)) + 0.5 * exp(-pow((h - 0.42) / 0.02, 2.0));
  float spec = pow(light, 4.0);
  float lines = 0.5 + 0.5 * sin(h * 140.0 + p.x * 3.0);
  float v = body * (0.14 + 0.36 * light) + spec * 0.40 * body + cl * 0.80 * (0.4 + 0.6 * light) + rim * 0.12;
  v += lines * body * 0.04;
  v *= mask * 1.15;
  v = 1.0 - exp(-v * 1.5);
  vec3 col = ramp(v);
  col += vec3(0.07, 0.02, 0.17) * rim * mask * smoothstep(0.4, 0.9, h);
  col += vec3(0.00, 0.06, 0.12) * pow(rim, 2.0) * mask;
  float vig = smoothstep(1.35, 0.35, length(uv * vec2(0.85, 1.0)));
  col *= 0.55 + 0.45 * vig;
    col = max(col, vec3(0.0)) + vec3(0.003, 0.004, 0.009);
  outColor = vec4(col, 1.0);
}
`;
