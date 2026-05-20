/** GLSL vertex shader for the cinematic particle field */
export const PARTICLE_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3  aColor;

  uniform float uTime;
  uniform float uScroll;
  uniform float uMouseX;
  uniform float uMouseY;
  uniform float uPixelRatio;

  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Organic per-particle drift
    pos.x += sin(uTime * 0.35 + aPhase * 6.28 + pos.y * 0.25) * 0.13;
    pos.y += cos(uTime * 0.28 + aPhase * 3.14 + pos.x * 0.20) * 0.11;
    pos.z += sin(uTime * 0.42 + aPhase * 2.00               ) * 0.09;

    // Scroll: particles stream toward / past camera
    pos.z += uScroll * 4.5;
    // Wrap so the field feels infinite
    float wrap = 13.0;
    pos.z = mod(pos.z + wrap, wrap * 2.0) - wrap;

    // Subtle mouse-field attraction
    float mdist = length(vec2(pos.x - uMouseX * 9.0, pos.y - uMouseY * 7.0));
    float mfx   = smoothstep(6.0, 0.0, mdist) * 0.25;
    pos.x      += uMouseX * mfx;
    pos.y      += uMouseY * mfx;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);

    // Depth-attenuated size
    gl_PointSize = (aSize * uPixelRatio * 160.0) / (-mv.z);
    gl_PointSize = clamp(gl_PointSize, 0.6, 7.5);

    // Depth alpha: fade near clip planes
    float farFade  = 1.0 - smoothstep(5.0, 13.0, -mv.z);
    float nearFade = smoothstep(0.0,  1.2, -mv.z);
    vAlpha = farFade * nearFade * 0.88;

    vColor      = aColor;
    gl_Position = projectionMatrix * mv;
  }
`;

/** GLSL fragment shader for soft glowing particles */
export const PARTICLE_FRAGMENT = /* glsl */ `
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float dist = length(uv);

    if (dist > 0.5) discard;

    // Soft-edged disc with bright inner core
    float disc = 1.0 - smoothstep(0.15, 0.5, dist);
    float core = 1.0 - smoothstep(0.00, 0.2, dist);

    vec3  col   = vColor + core * vColor * 0.6;
    float alpha = disc * vAlpha;

    gl_FragColor = vec4(col, alpha);
  }
`;
