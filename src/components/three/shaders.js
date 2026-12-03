export const pitchVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const pitchFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uMobile;
  uniform float uReducedMotion;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  float lineMask(float dist, float thickness) {
    return 1.0 - smoothstep(thickness * 0.5, thickness * 1.4, dist);
  }

  void main() {
    vec2 p = vWorldPos.xz;

    // Subtle turf mowing stripes
    float stripe = step(0.5, fract(p.x * 0.28));
    vec3 darkTurf = vec3(0.028, 0.042, 0.036);
    vec3 lightTurf = vec3(0.036, 0.056, 0.046);
    vec3 baseColor = mix(darkTurf, lightTurf, stripe);

    // Subtle pitch grid texture (skip fine shimmer on mobile)
    if (uMobile < 0.5) {
      float micro = sin(p.x * 6.0) * sin(p.y * 6.0) * 0.004;
      baseColor += micro;
    }

    // Center halfway line (x = 0)
    float halfLine = lineMask(abs(p.x), 0.045);

    // Center circle (radius = 3.2)
    float r = length(p);
    float centerCircle = lineMask(abs(r - 3.2), 0.045);
    float centerSpot = 1.0 - smoothstep(0.08, 0.14, r);

    // Outer touchline & penalty area markings
    float touchTop = lineMask(abs(p.y - 6.8), 0.045) * step(abs(p.x), 11.0);
    float touchBot = lineMask(abs(p.y + 6.8), 0.045) * step(abs(p.x), 11.0);
    float goalLineR = lineMask(abs(p.x - 10.5), 0.045) * step(abs(p.y), 6.8);
    float goalLineL = lineMask(abs(p.x + 10.5), 0.045) * step(abs(p.y), 6.8);
    float boxR = lineMask(abs(p.x - 7.2), 0.04) * step(abs(p.y), 3.6);
    float boxTop = lineMask(abs(p.y - 3.6), 0.04) * step(7.2, p.x) * step(p.x, 10.5);
    float boxBot = lineMask(abs(p.y + 3.6), 0.04) * step(7.2, p.x) * step(p.x, 10.5);

    float lines = clamp(
      halfLine + centerCircle + centerSpot + touchTop + touchBot + goalLineR + goalLineL + boxR + boxTop + boxBot,
      0.0,
      1.0
    );

    // Floodlight illumination pools + subtle animated sweep
    float sweep = uReducedMotion > 0.5 ? 0.0 : sin(uTime * 0.35) * 0.6;
    vec2 lightCenter = vec2(1.4 + uPointer.x * 1.1 + sweep * 0.3, -0.4 + uPointer.y * 0.7);
    float lightDist = length(p - lightCenter);
    float floodPool = exp(-lightDist * 0.22);

    vec3 chalkColor = vec3(0.78, 0.94, 0.45);
    vec3 color = baseColor + vec3(0.055, 0.082, 0.045) * floodPool;
    color = mix(color, chalkColor * (0.28 + 0.52 * floodPool), lines * 0.55);

    // Radial stadium edge fade into pitch-void #07090c
    float edgeFade = 1.0 - smoothstep(5.5, 13.5, length(p * vec2(0.75, 1.05)));
    vec3 voidColor = vec3(0.027, 0.035, 0.047);
    color = mix(voidColor, color, edgeFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const beamVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const beamFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  uniform float uReducedMotion;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    // Soft vertical fade from top floodlight to pitch
    float vertical = pow(vUv.y, 1.45) * (1.0 - smoothstep(0.88, 1.0, vUv.y));
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(abs(dot(vNormalView, viewDir)), 1.75);

    float pulse = uReducedMotion > 0.5 ? 1.0 : 0.92 + 0.08 * sin(uTime * 0.9 + vUv.x * 6.2831);
    float alpha = vertical * fresnel * uIntensity * pulse;

    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.35));
  }
`;

export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReducedMotion;

  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    if (uReducedMotion < 0.5) {
      pos.y += sin(uTime * 0.45 + aPhase) * 0.25;
      pos.x += cos(uTime * 0.32 + aPhase * 1.3) * 0.18;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.22 + 0.28 * sin(uTime * 0.8 + aPhase);
  }
`;

export const particleFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    float mask = 1.0 - smoothstep(0.15, 0.5, dist);
    if (mask < 0.01) discard;
    gl_FragColor = vec4(uColor, mask * clamp(vAlpha, 0.12, 0.55));
  }
`;
