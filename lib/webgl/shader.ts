// Fullscreen-triangle background: slow domain-warped noise in the accent
// palette over the page background, with a vignette, a luminance cap that
// keeps text above WCAG AA, and dithering against banding.

export const VERTEX_SHADER = /* glsl */ `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER = /* glsl */ `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform float u_velocity;
uniform vec3 u_bg;
uniform vec3 u_start;
uniform vec3 u_end;
uniform float u_intensity;
uniform float u_interact;
uniform float u_calm;

// Limit bright areas behind cream text in Espresso.
const float LUMA_CAP = 0.15;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotate = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = rotate * p;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 mouse = (u_mouse - 0.5) * vec2(aspect, 1.0);

  float speed = mix(1.0, 0.3, u_calm);
  float t = u_time * 0.035 * speed;
  float drift = u_scroll * 0.12 + u_velocity * 0.08;

  vec2 toMouse = p - mouse;
  float mouseFalloff = exp(-dot(toMouse, toMouse) * 5.0) * u_interact;

  vec2 q = vec2(
    fbm(p * 1.3 + vec2(0.0, t + drift)),
    fbm(p * 1.3 + vec2(5.2, 1.3) - t)
  );
  q += mouseFalloff * 0.35 * normalize(toMouse + 0.0001);

  vec2 r = vec2(
    fbm(p * 1.5 + 3.5 * q + vec2(1.7, 9.2) + t * 0.6),
    fbm(p * 1.5 + 3.5 * q + vec2(8.3, 2.8) - t * 0.4)
  );

  float field = fbm(p * 1.2 + 3.5 * r);
  vec3 tint = mix(u_start, u_end, clamp(r.x * 1.3 - 0.15, 0.0, 1.0));

  float glow = smoothstep(0.3, 0.95, field) + mouseFalloff * 0.35;
  float vignette = smoothstep(1.2, 0.2, length(p * vec2(0.85, 1.1)));
  float amount = clamp(glow * vignette * u_intensity * mix(1.0, 0.6, u_calm), 0.0, 1.0);

  vec3 color = mix(u_bg, tint, amount * 0.6);

  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  if (u_bg.r < 0.5) color *= min(1.0, LUMA_CAP / max(luma, 0.0001));

  color += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 255.0;

  gl_FragColor = vec4(color, 1.0);
}
`;
