// The sea itself, computed per pixel: moving swells, sky reflection, sun glints, surf and foam,
// the name lying under the surface, and the disturbance left by the canoe.

export const vertexShader = /* glsl */ `
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uSize;        // CSS px
  uniform float uDpr;
  uniform float uAbove;      // px of canvas reaching up over the page
  uniform sampler2D uName;
  uniform vec4 uLetters[6];  // left, right, stir, unused
  uniform vec4 uRings[10];   // x, y, age, strength
  uniform vec4 uBoat;        // x, y, direction, length
  uniform float uScale;      // size of the canoe and its wake, 1 on a phone
  uniform float uNameScale;  // size of the name, 1 on a phone

  float hash(vec2 p) {
    p = fract(mod(p, 289.0) * vec2(0.3183099, 0.3678794));
    p += dot(p, p.yx + 19.19);
    return fract((p.x + p.y) * p.x);
  }

  // value noise with its slope
  vec3 noised(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
    float a = hash(i), b = hash(i + vec2(1, 0)), c = hash(i + vec2(0, 1)), d = hash(i + vec2(1, 1));
    float k = a - b - c + d;
    return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y,
                du * (vec2(b - a, c - a) + k * u.yx));
  }

  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noised(p).x;
      p = mat2(1.6, 1.2, -1.2, 1.6) * p;
      a *= 0.5;
    }
    return v;
  }

  // distance to nearest cell point: the lacework of sea foam
  float cells(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    float best = 1.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y));
        vec2 o = vec2(hash(i + g), hash(i + g + 17.0));
        o = 0.5 + 0.42 * sin(uTime * 0.7 + 6.2831 * o);
        best = min(best, length(g + o - f));
      }
    }
    return best;
  }

  // one set of rolling crests: direction, spacing and pace
  vec2 swell(vec2 p, vec2 dir, float len, float pace, float bendiness) {
    float warp = (noised(p / (len * 2.3) + dir * uTime * 0.05).x - 0.5) * bendiness;
    float a = dot(p, dir) * 6.2831 / len + warp * 6.2831 - uTime * pace;
    // sharpened crests, flat troughs
    float s = sin(a);
    return dir * cos(a) * (0.6 + 0.4 * s);
  }

  // slope of the water surface: long swells, crossing chop and fine ripple
  vec2 slope(vec2 p) {
    vec2 q = p * vec2(0.62, 1.0); // crests lie along the shore
    vec2 g = vec2(0.0);
    g += swell(p, normalize(vec2(0.18, -1.0)), 132.0, 1.25, 1.1) * 0.10;
    g += swell(p, normalize(vec2(-0.42, -1.0)), 71.0, 1.8, 1.5) * 0.065;
    g += swell(p, normalize(vec2(0.75, -0.66)), 43.0, 2.3, 1.9) * 0.04;
    g += noised(q / 34.0 + vec2(-uTime * 0.21, uTime * 0.42)).yz * 0.085;
    g += noised(mat2(0.8, 0.6, -0.6, 0.8) * q / 16.0 + vec2(uTime * 0.6, uTime * 0.5)).yz * 0.062;
    g += noised(q / 7.5 - vec2(uTime * 0.9, uTime * 0.35)).yz * 0.028;
    return g;
  }

  // how far up the beach the current wave has run, 0..1
  float runUp(float t) {
    float c = fract(t / 7.5);
    return c < 0.34 ? smoothstep(0.0, 1.0, c / 0.34) : 1.0 - smoothstep(0.0, 1.0, (c - 0.34) / 0.66);
  }

  void main() {
    vec2 p = vec2(gl_FragCoord.x / uDpr, uSize.y - gl_FragCoord.y / uDpr); // from top-left
    float t = uTime;

    // ---- shoreline ----
    float lag = noised(vec2(p.x / 420.0, 3.0)).x * 1.5;
    float run = runUp(t + lag);
    float low = uAbove + 26.0;
    float wobble = (fbm(vec2(p.x / 130.0, t * 0.12)) - 0.47) * 34.0 + (fbm(vec2(p.x / 29.0, t * 0.4)) - 0.47) * 11.0;
    float shore = max(3.0, mix(low, 9.0, run) + wobble);
    float d = p.y - shore;                      // > 0 is under water
    if (d < -70.0) { gl_FragColor = vec4(0.0); return; }

    // ---- surface ----
    vec2 g = slope(p);
    float boatFoam = 0.0;
    float k = uScale;
    vec2 calm = g;             // the sea before the canoe disturbs it

    for (int i = 0; i < 10; i++) {
      vec4 r = uRings[i];
      if (r.w <= 0.0) continue;
      vec2 q = p - r.xy;
      float dist = length(q) + 0.001;
      float front = dist - r.z * 70.0 * k;
      float env = exp(-front * front / (260.0 * k * k)) * r.w * exp(-r.z * 1.7);
      g += q / dist * sin(front * 0.42 / k) * env * 0.9;
      boatFoam += exp(-dist * dist / (130.0 * k * k)) * r.w * exp(-r.z * 5.0);
    }

    // wake: two arms spreading behind the stern, and churned water between
    float len = uBoat.w;
    vec2 rel = p - uBoat.xy;
    float behind = -rel.x * uBoat.z - len * 0.36;
    if (behind > 0.0 && behind < len * 3.6) {
      float fade = 1.0 - behind / (len * 3.6);
      float arm = abs(abs(rel.y) - (len * 0.09 + behind * 0.24));
      float crest = exp(-arm * arm / (60.0 * k * k + behind * k * 0.9)) * fade;
      g.y += sign(rel.y) * sin(behind * 0.11 / k - t * 6.0) * crest * 0.55;
      float churn = exp(-rel.y * rel.y / (len * len * 0.004 + behind * k * 2.0)) * fade * fade;
      boatFoam += (crest * 0.5 + churn * 0.8) * smoothstep(0.35, 0.8, fbm(p / (9.0 * k) + vec2(t * 0.4, 0.0)));
    }
    // water breaking round the hull
    float hull = length(rel / vec2(len * 0.53, len * 0.13));
    boatFoam += exp(-pow((hull - 1.0) * 7.0, 2.0)) * smoothstep(0.3, 0.75, fbm(p / (7.0 * k) - vec2(t * uBoat.z * 1.4, 0.0))) * 0.9;

    vec3 n = normalize(vec3(-g * 0.95, 1.0));

    // ---- colour: clear shallows over sand, deepening to a pale sky blue ----
    float depth = clamp(d / 240.0, 0.0, 1.0);
    vec3 sand = vec3(0.945, 0.928, 0.890);
    vec3 shallow = vec3(0.855, 0.918, 0.925);
    vec3 deep = vec3(0.790, 0.882, 0.945);
    vec3 col = mix(mix(sand, shallow, smoothstep(0.0, 0.45, depth)), deep, smoothstep(0.3, 1.0, depth));
    col = mix(col, vec3(0.855, 0.925, 0.972), smoothstep(240.0, 900.0, d));

    // the water mirrors a pale sky: each ripple shows its lit side and its shaded side
    float facing = dot(n.xy, normalize(vec2(-0.25, -0.97)));
    col = mix(col, vec3(0.975, 0.988, 1.0), smoothstep(0.015, 0.2, facing) * 0.82);
    col = mix(col, vec3(0.655, 0.785, 0.895), smoothstep(0.0, 0.24, -facing) * 0.6);

    // sunlight focused on the bed, only where it is shallow
    vec2 cq = p / 46.0 + g * 1.6;
    float web = pow(clamp(cells(cq), 0.0, 1.0), 3.0);
    col += web * 0.06 * (1.0 - smoothstep(20.0, 190.0, d)) * smoothstep(0.0, 14.0, d);

    // the name, seen through the moving surface
    // what bends the name: the ripples and the wake, enlarged along with everything else
    float m = uNameScale;
    vec2 bend = ((m > 1.001 ? slope(p / m) : calm) + (g - calm)) * 22.0 * m;
    for (int i = 0; i < 6; i++) {
      vec4 l = uLetters[i];
      float within = smoothstep(l.x - 14.0 * m, l.x + 6.0 * m, p.x) * (1.0 - smoothstep(l.y - 6.0 * m, l.y + 14.0 * m, p.x));
      if (within > 0.0 && l.z > 0.002) {
        bend += within * l.z * vec2(sin(p.y * 0.055 / m + t * 8.0) + noised(p / (26.0 * m) + t).y * 0.8, cos(p.x * 0.05 / m - t * 7.0)) * 17.0 * m;
      }
    }
    vec2 nameUv = (p + bend) / uSize;
    float ink = texture2D(uName, vec2(nameUv.x, 1.0 - nameUv.y)).a;
    float under = texture2D(uName, vec2(nameUv.x - 9.0 * m / uSize.x, 1.0 - nameUv.y + 14.0 * m / uSize.y)).a;
    col = mix(col, vec3(0.50, 0.66, 0.79), under * 0.13);
    col = mix(col, vec3(0.27, 0.47, 0.64), ink * 0.43);

    // glitter
    vec3 h = normalize(vec3(-0.22, -0.42, 0.88));
    float spec = pow(max(dot(n, h), 0.0), 220.0) * smoothstep(0.45, 0.8, noised(p / 5.0 + t * 1.3).x);
    col += spec * 0.75 * smoothstep(4.0, 40.0, d);

    // ---- surf ----
    float grain = fbm(p / 6.0 + vec2(0.0, -t * 0.6));
    vec2 fq = p / 9.0 + vec2(fbm(p / 34.0 + t * 0.15), fbm(p / 34.0 - t * 0.12)) * 3.4;
    float lace = smoothstep(0.38, 0.82, cells(fq)) * smoothstep(0.25, 0.7, fbm(p / 23.0 - t * 0.25));
    float lip = smoothstep(-1.0, 3.0, d) * (1.0 - smoothstep(5.0, 15.0 + grain * 22.0, d));
    float trail = (1.0 - smoothstep(10.0, 46.0 + run * 60.0, d)) * smoothstep(0.0, 6.0, d) * (lace + grain * 0.35);
    // the next wave rolling in from further out
    float c2 = fract((t + lag) / 7.5 + 0.55);
    float waveY = shore + mix(150.0, 14.0, c2) + wobble * 0.6;
    float roll = exp(-pow((p.y - waveY) / 9.0, 2.0)) * sin(3.14159 * c2);
    float rollShade = exp(-pow((p.y - waveY - 16.0) / 12.0, 2.0)) * sin(3.14159 * c2);
    col = mix(col, vec3(0.62, 0.76, 0.86), rollShade * 0.3);
    float foam = clamp(lip * (0.75 + grain * 0.6) + trail * 0.85 + roll * (0.3 + lace * 0.7) * smoothstep(0.25, 0.75, fbm(p / 55.0 + t * 0.1)) + boatFoam, 0.0, 1.0);
    // foam casts a soft shade on the water beneath it
    col = mix(col, vec3(0.58, 0.72, 0.82), exp(-pow((d - 20.0) / 9.0, 2.0)) * 0.22);
    col = mix(col, vec3(1.0), foam * (0.86 + grain * 0.25));

    float alpha = smoothstep(-1.2, 1.2, d) * mix(0.72, 1.0, smoothstep(0.0, 60.0, d));
    if (d < 1.2) {
      // wet sand left glistening where the last wave reached, and the shade under the foam edge
      float wet = smoothstep(9.0 - 6.0, 18.0, p.y) * smoothstep(-64.0, -6.0, d) * (1.0 - run * 0.75);
      float edge = smoothstep(-9.0, 0.0, d);
      vec3 sandWet = mix(vec3(0.74, 0.68, 0.58), vec3(0.52, 0.55, 0.57), edge);
      float sandA = max(wet * (0.22 + grain * 0.1), edge * 0.24);
      col = mix(sandWet, col, alpha);
      alpha = max(alpha, sandA);
    }
    col += (hash(p + fract(t)) - 0.5) * 0.016;
    gl_FragColor = vec4(col * alpha, alpha);
  }
`;
