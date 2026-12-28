// Cinematic post-processing pipeline for Korea Street Walk.
// Order: SSR beauty -> half-res depth AO -> temporal AA -> velocity motion blur ->
// subtle bloom -> aerial perspective + AO + grade -> ACES output.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { SSRPass } from 'three/addons/postprocessing/SSRPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function passMaterial(fragmentShader, uniforms, defines = {}) {
  return new THREE.ShaderMaterial({
    defines,
    uniforms,
    vertexShader: FULLSCREEN_VERT,
    fragmentShader,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });
}

function makeQuad(material) {
  return new FullScreenQuad(material);
}

function renderQuad(renderer, quad, target) {
  renderer.setRenderTarget(target);
  quad.render(renderer);
}

function halton(index, base) {
  let result = 0;
  let f = 1 / base;
  let i = index;
  while (i > 0) {
    result += f * (i % base);
    i = Math.floor(i / base);
    f /= base;
  }
  return result;
}

const AO_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tDepth;
  uniform mat4 uInvProj;
  uniform mat4 uProj;
  uniform vec2 uFullRes;
  uniform float uNear;
  uniform float uFar;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec3 viewPos(vec2 uv, float d) {
    vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 v = uInvProj * clip;
    return v.xyz / v.w;
  }
  void main() {
    float d = texture2D(tDepth, vUv).x;
    // Compute derivatives before any early return so they are valid for every pixel.
    vec3 pos = viewPos(vUv, d);
    vec3 n = cross(dFdx(pos), dFdy(pos));
    float nLen = length(n);
    if (nLen > 1e-6) n /= nLen;
    else n = vec3(0.0, 0.0, 1.0);
    float posLen = length(pos);
    if (posLen > 1e-6 && dot(n, -pos / posLen) < 0.0) n = -n;
    if (d >= 0.9999) {
      gl_FragColor = vec4(1.0);
      return;
    }
    float projScale = uProj[1][1] * uFullRes.y * 0.5;
    float radiusPx = clamp(projScale * 1.9 / max(-pos.z, 1.0), 2.0, 34.0);
    float ang = hash12(gl_FragCoord.xy) * 6.2831853;
    float occ = 0.0;
    const int N = 12;
    for (int i = 0; i < N; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / float(N)) * radiusPx;
      float th = fi * 2.3999632 + ang;
      vec2 off = vec2(cos(th), sin(th)) * r / uFullRes;
      vec2 suv = clamp(vUv + off, vec2(0.0), vec2(1.0));
      float sd = texture2D(tDepth, suv).x;
      if (sd >= 0.9999) continue;
      vec3 sp = viewPos(suv, sd);
      vec3 diff = sp - pos;
      float dist = length(diff);
      float dz = abs(sp.z - pos.z);
      if (dz > 0.05 * max(abs(pos.z), 1e-3) || dz > 3.0) continue;
      if (dist < 0.04 || dist > 2.0) continue;
      float nd = max(dot(n, diff / dist), 0.0);
      float fall = 1.0 - smoothstep(0.8, 2.0, dist);
      occ += nd * fall;
    }
    float ao = 1.0 - clamp((occ / float(N)) * 2.95, 0.0, 0.95);
    gl_FragColor = vec4(vec3(ao), 1.0);
  }
`;

const AO_BLUR_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  void main() {
    float c = texture2D(tDiffuse, vUv).r * 0.25;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(1.4, 0.0)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.4, 0.0)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.0, 1.4)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.0, -1.4)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).r * 0.0625;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).r * 0.0625;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).r * 0.0625;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).r * 0.0625;
    gl_FragColor = vec4(vec3(c), 1.0);
  }
`;

class AoPass extends Pass {
  constructor(camera, width, height) {
    super();
    this.camera = camera;
    this.needsSwap = false;
    this.renderToScreen = false;
    this.scale = 0.5;
    this.depthTexture = null;
    const w = Math.max(2, Math.round(width * this.scale));
    const h = Math.max(2, Math.round(height * this.scale));
    const rtOpts = { type: THREE.UnsignedByteType, depthBuffer: false, stencilBuffer: false };
    this.rtA = new THREE.WebGLRenderTarget(w, h, rtOpts);
    this.rtB = new THREE.WebGLRenderTarget(w, h, rtOpts);
    this.material = passMaterial(AO_FRAG, {
      tDepth: { value: null },
      uInvProj: { value: new THREE.Matrix4() },
      uProj: { value: new THREE.Matrix4() },
      uFullRes: { value: new THREE.Vector2(width, height) },
      uNear: { value: 0.3 },
      uFar: { value: 2000 },
    });
    this.blurMaterial = passMaterial(AO_BLUR_FRAG, {
      tDiffuse: { value: null },
      uTexel: { value: new THREE.Vector2(1 / w, 1 / h) },
    });
    this.quad = makeQuad(this.material);
    this.blurQuad = makeQuad(this.blurMaterial);
    this.texture = this.rtB.texture;
  }
  setSize(width, height) {
    const w = Math.max(2, Math.round(width * this.scale));
    const h = Math.max(2, Math.round(height * this.scale));
    this.rtA.setSize(w, h);
    this.rtB.setSize(w, h);
    this.material.uniforms.uFullRes.value.set(width, height);
    this.blurMaterial.uniforms.uTexel.value.set(1 / w, 1 / h);
  }
  render(renderer) {
    if (!this.depthTexture) return;
    this.material.uniforms.tDepth.value = this.depthTexture;
    renderQuad(renderer, this.quad, this.rtA);
    this.blurMaterial.uniforms.tDiffuse.value = this.rtA.texture;
    renderQuad(renderer, this.blurQuad, this.rtB);
  }
  dispose() {
    this.rtA.dispose();
    this.rtB.dispose();
    this.material.dispose();
    this.blurMaterial.dispose();
    this.quad.dispose();
    this.blurQuad.dispose();
  }
}

const TAA_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform sampler2D tPrev;
  uniform vec2 uResolution;
  uniform mat4 uCurrInvViewProj;
  uniform mat4 uPrevViewProj;
  uniform mat4 uCurrViewProjUnjittered;
  uniform mat4 uPrevViewProjUnjittered;
  uniform float uSkipHistory;
  uniform float uBaseWeight;

  // Single HDR bound for current color, neighborhood samples, history and
  // output, keeping temporal accumulation consistent without relying on
  // device-specific float range.
  const float TAA_MAX_HDR = 64.0;

  vec3 sanitizeColor(vec3 c) {
    c.r = (isnan(c.r) || isinf(c.r)) ? 0.0 : c.r;
    c.g = (isnan(c.g) || isinf(c.g)) ? 0.0 : c.g;
    c.b = (isnan(c.b) || isinf(c.b)) ? 0.0 : c.b;
    return clamp(c, vec3(0.0), vec3(TAA_MAX_HDR));
  }
  vec3 worldFromDepth(vec2 uv, float d) {
    vec4 w = uCurrInvViewProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    return w.xyz / w.w;
  }
  void main() {
    vec3 cur = sanitizeColor(texture2D(tDiffuse, vUv).rgb);
    if (uSkipHistory > 0.5) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    float d = texture2D(tDepth, vUv).x;
    bool farPixel = d >= 0.9999;
    // Far/sky pixels still blend history so jitter accumulates and sky dome/
    // edges do not shimmer. Their depth maps to the far plane, so unprojecting
    // it gives a distant world point whose reprojection follows camera
    // rotation (and negligible translation parallax at the far plane).
    // Depth was rasterized with this frame's jittered projection, so reconstruct
    // the world position through the jittered inverse current VP.
    vec3 world = worldFromDepth(vUv, d);
    // History was rasterized with the previous frame's jittered projection, so
    // project with the previous frame's jittered VP to match its texel grid.
    vec4 prevHistClip = uPrevViewProj * vec4(world, 1.0);
    vec2 prevUv = vUv;
    bool histValid = false;
    if (prevHistClip.w > 0.0) {
      vec2 uv = prevHistClip.xy / prevHistClip.w * 0.5 + 0.5;
      if (uv.x >= 0.001 && uv.x <= 0.999 && uv.y >= 0.001 && uv.y <= 0.999) {
        prevUv = uv;
        histValid = true;
      }
    }
    // Motion vectors use unjittered matrices on both frames so sub-pixel jitter
    // is not mistaken for camera motion.
    vec4 currMotionClip = uCurrViewProjUnjittered * vec4(world, 1.0);
    vec4 prevMotionClip = uPrevViewProjUnjittered * vec4(world, 1.0);
    bool motionValid = currMotionClip.w > 0.0 && prevMotionClip.w > 0.0;
    float motionPx = 0.0;
    if (motionValid) {
      vec2 currUv = currMotionClip.xy / currMotionClip.w * 0.5 + 0.5;
      vec2 prevMotionUv = prevMotionClip.xy / prevMotionClip.w * 0.5 + 0.5;
      motionPx = length((currUv - prevMotionUv) * uResolution);
    }
    if (!farPixel && (!histValid || !motionValid)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    if (!histValid) {
      // Degenerate sky reprojection: fall back to same-pixel history, still
      // clamped against the neighborhood below.
      prevUv = clamp(vUv, vec2(0.001), vec2(0.999));
      motionPx = 0.0;
    }
    vec3 hist = sanitizeColor(texture2D(tPrev, prevUv).rgb);

    // Variance clip against the current 3x3 neighborhood prevents ghosting.
    vec2 texel = 1.0 / uResolution;
    vec3 mn = cur;
    vec3 mx = cur;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        if (x == 0 && y == 0) continue;
        vec3 c = sanitizeColor(texture2D(tDiffuse, vUv + vec2(float(x), float(y)) * texel).rgb);
        mn = min(mn, c);
        mx = max(mx, c);
      }
    }
    hist = clamp(hist, mn, mx);
    // Far pixels use a slightly larger minimum current weight so silhouette
    // disocclusions against the sky recover quickly instead of ghosting.
    float baseWeight = farPixel ? max(uBaseWeight, 0.16) : uBaseWeight;
    float currentWeight = mix(baseWeight, 0.9, smoothstep(1.0, 22.0, motionPx));
    vec3 col = sanitizeColor(mix(hist, cur, currentWeight));
    gl_FragColor = vec4(col, 1.0);
  }
`;

class TaaPass extends Pass {
  constructor(width, height, targetType = THREE.HalfFloatType) {
    super();
    this.needsSwap = true;
    this.historyValid = false;
    this.rtHistory = new THREE.WebGLRenderTarget(width, height, {
      type: targetType,
      depthBuffer: false,
      stencilBuffer: false,
    });
    this.material = passMaterial(TAA_FRAG, {
      tDiffuse: { value: null },
      tDepth: { value: null },
      tPrev: { value: null },
      uResolution: { value: new THREE.Vector2(width, height) },
      uCurrInvViewProj: { value: new THREE.Matrix4() },
      uPrevViewProj: { value: new THREE.Matrix4() },
      uCurrViewProjUnjittered: { value: new THREE.Matrix4() },
      uPrevViewProjUnjittered: { value: new THREE.Matrix4() },
      uSkipHistory: { value: 1 },
      uBaseWeight: { value: 0.1 },
    });
    this.copyMaterial = passMaterial(
      /* glsl */ `
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        void main() { gl_FragColor = texture2D(tDiffuse, vUv); }
      `,
      { tDiffuse: { value: null } },
    );
    this.quad = makeQuad(this.material);
    this.copyQuad = makeQuad(this.copyMaterial);
  }
  reset() {
    this.historyValid = false;
  }
  setSize(width, height) {
    const w = Math.max(2, Math.round(width));
    const h = Math.max(2, Math.round(height));
    if (this.rtHistory.width === w && this.rtHistory.height === h) return;
    this.rtHistory.setSize(w, h);
    this.material.uniforms.uResolution.value.set(w, h);
    this.historyValid = false;
  }
  render(renderer, writeBuffer, readBuffer) {
    const u = this.material.uniforms;
    u.tDiffuse.value = readBuffer.texture;
    u.tPrev.value = this.rtHistory.texture;
    u.uSkipHistory.value = this.historyValid ? 0 : 1;
    if (this.renderToScreen) {
      // Render into writeBuffer first so history can be updated even when the
      // pass is the final screen output (the history buffer is never the screen).
      renderQuad(renderer, this.quad, writeBuffer);
      this.copyMaterial.uniforms.tDiffuse.value = writeBuffer.texture;
      renderQuad(renderer, this.copyQuad, this.rtHistory);
      this.historyValid = true;
      renderQuad(renderer, this.copyQuad, null);
      return;
    }
    renderQuad(renderer, this.quad, writeBuffer);
    this.copyMaterial.uniforms.tDiffuse.value = writeBuffer.texture;
    renderQuad(renderer, this.copyQuad, this.rtHistory);
    this.historyValid = true;
  }
  dispose() {
    this.rtHistory.dispose();
    this.material.dispose();
    this.copyMaterial.dispose();
    this.quad.dispose();
    this.copyQuad.dispose();
  }
}

const MOTION_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform vec2 uResolution;
  uniform mat4 uCurrInvViewProj;
  uniform mat4 uCurrViewProj;
  uniform mat4 uPrevViewProj;
  uniform float uNear;
  uniform float uFar;
  uniform float uStrength;

  float linearDepth(float d) {
    return (uNear * uFar) / max(uFar - d * (uFar - uNear), 1e-4);
  }
  float maxStepsToEdge(vec2 uv, vec2 dir) {
    vec2 room = vec2(
      dir.x >= 0.0 ? 0.999 - uv.x : uv.x - 0.001,
      dir.y >= 0.0 ? 0.999 - uv.y : uv.y - 0.001
    );
    vec2 steps = vec2(
      abs(dir.x) > 1e-6 ? room.x / abs(dir.x) : 1e6,
      abs(dir.y) > 1e-6 ? room.y / abs(dir.y) : 1e6
    );
    return max(min(steps.x, steps.y), 0.0);
  }

  void main() {
    vec3 cur = texture2D(tDiffuse, vUv).rgb;
    float d = texture2D(tDepth, vUv).x;
    if (d >= 0.9999) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec4 w = uCurrInvViewProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec3 world = w.xyz / w.w;
    vec4 cc = uCurrViewProj * vec4(world, 1.0);
    if (!(cc.w > 0.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 currUv = cc.xy / cc.w * 0.5 + 0.5;
    vec4 pc = uPrevViewProj * vec4(world, 1.0);
    if (!(pc.w > 0.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 prevUv = pc.xy / pc.w * 0.5 + 0.5;
    if (!(abs(currUv.x) < 10.0 && abs(currUv.y) < 10.0 && abs(prevUv.x) < 10.0 && abs(prevUv.y) < 10.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 vel = (currUv - prevUv) * uResolution;
    float speed = length(vel);
    if (speed < 1.0) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 dir = vel / max(speed, 1e-4);
    vec2 dirUv = dir / uResolution;
    float blurPx = min(speed * uStrength, 34.0);
    float edgeLimit = min(maxStepsToEdge(vUv, dirUv), maxStepsToEdge(vUv, -dirUv));
    blurPx = min(blurPx, edgeLimit);
    if (blurPx <= 0.0) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    float centerDepth = linearDepth(d);
    vec3 acc = cur;
    float wsum = 1.0;
    const int TAPS = 5;
    for (int i = 1; i <= TAPS; i++) {
      float t = float(i) / float(TAPS);
      vec2 off = dirUv * blurPx * t;
      vec2 uvA = vUv + off;
      vec2 uvB = vUv - off;
      float wgt = 1.0 - t * 0.45;
      float dA = texture2D(tDepth, uvA).x;
      if (dA < 0.9999 && abs(linearDepth(dA) - centerDepth) <= 0.05 * max(centerDepth, 0.05)) {
        acc += texture2D(tDiffuse, uvA).rgb * wgt;
        wsum += wgt;
      }
      float dB = texture2D(tDepth, uvB).x;
      if (dB < 0.9999 && abs(linearDepth(dB) - centerDepth) <= 0.05 * max(centerDepth, 0.05)) {
        acc += texture2D(tDiffuse, uvB).rgb * wgt;
        wsum += wgt;
      }
    }
    gl_FragColor = vec4(acc / wsum, 1.0);
  }
`;

class MotionBlurPass extends Pass {
  constructor(width, height) {
    super();
    this.needsSwap = true;
    this.material = passMaterial(MOTION_FRAG, {
      tDiffuse: { value: null },
      tDepth: { value: null },
      uResolution: { value: new THREE.Vector2(width, height) },
      uCurrInvViewProj: { value: new THREE.Matrix4() },
      uCurrViewProj: { value: new THREE.Matrix4() },
      uPrevViewProj: { value: new THREE.Matrix4() },
      uNear: { value: 0.5 },
      uFar: { value: 2600 },
      uStrength: { value: 0.55 },
    });
    this.quad = makeQuad(this.material);
  }
  render(renderer, writeBuffer, readBuffer) {
    this.material.uniforms.tDiffuse.value = readBuffer.texture;
    const target = this.renderToScreen ? null : writeBuffer;
    renderQuad(renderer, this.quad, target);
  }
  setSize(width, height) {
    this.material.uniforms.uResolution.value.set(width, height);
  }
  dispose() {
    this.material.dispose();
    this.quad.dispose();
  }
}

const GRADE_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform sampler2D tAO;
  uniform mat4 uInvProj;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uNear;
  uniform float uFar;
  uniform float uAerialDensity;
  uniform float uAOStrength;
  uniform vec3 uHazeColor;
  uniform vec3 uHazeWarm;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec3 viewPos(vec2 uv, float d) {
    vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 v = uInvProj * clip;
    return v.xyz / v.w;
  }
  void main() {
    vec3 color = texture2D(tDiffuse, vUv).rgb;

    // Ambient occlusion / contact darkening.
    float ao = texture2D(tAO, vUv).r;
    color *= mix(1.0, ao, uAOStrength);

    // Atmospheric perspective using true view depth.
    float d = texture2D(tDepth, vUv).x;
    if (d < 0.9999) {
      float dist = max(-viewPos(vUv, d).z, 0.0);
      float haze = 1.0 - exp(-uAerialDensity * max(dist - 35.0, 0.0));
      haze = clamp(haze, 0.0, 0.48);
      float horizon = clamp(1.0 - vUv.y * 1.25, 0.0, 1.0);
      vec3 hazeColor = mix(uHazeColor, uHazeWarm, horizon * 0.55);
      // Light scattering lifts shadows toward the horizon colour.
      color = mix(color, hazeColor, haze);
    }

    // Gentle linear-space cinematic grade: cool lifted shadows, warm highlights.
    color = max(color, vec3(0.0));
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(vec3(luma), color, 1.11);
    color = color * vec3(1.045, 1.02, 0.975);
    color += vec3(0.004, 0.006, 0.011) * (1.0 - clamp(luma, 0.0, 1.0));
    color = max(color * 1.03 - 0.006, vec3(0.0));

    // Subtle vignette and fine film grain.
    vec2 p = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float vig = 1.0 - smoothstep(0.28, 1.12, length(p) * 1.15);
    color *= mix(1.0, vig, 0.22);
    float grain = hash12(vUv * uResolution + vec2(fract(uTime * 17.0), fract(uTime * 13.0)) * 91.0) - 0.5;
    color += grain * 0.011 * (0.85 - 0.35 * clamp(luma, 0.0, 1.0));

    gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  }
`;

class GradePass extends Pass {
  constructor(width, height) {
    super();
    this.needsSwap = true;
    this.material = passMaterial(GRADE_FRAG, {
      tDiffuse: { value: null },
      tDepth: { value: null },
      tAO: { value: null },
      uInvProj: { value: new THREE.Matrix4() },
      uResolution: { value: new THREE.Vector2(width, height) },
      uTime: { value: 0 },
      uNear: { value: 0.3 },
      uFar: { value: 2000 },
      uAerialDensity: { value: 0.00027 },
      uAOStrength: { value: 1.0 },
      uHazeColor: { value: new THREE.Color(0.33, 0.46, 0.63) },
      uHazeWarm: { value: new THREE.Color(0.78, 0.71, 0.60) },
    });
    this.quad = makeQuad(this.material);
  }
  render(renderer, writeBuffer, readBuffer) {
    this.material.uniforms.tDiffuse.value = readBuffer.texture;
    const target = this.renderToScreen ? null : writeBuffer;
    renderQuad(renderer, this.quad, target);
  }
  setSize(width, height) {
    this.material.uniforms.uResolution.value.set(width, height);
  }
  dispose() {
    this.material.dispose();
    this.quad.dispose();
  }
}

function supportsHdrRenderTargets(renderer) {
  try {
    const extensions = renderer.extensions;
    if (extensions && typeof extensions.has === 'function') {
      return (
        extensions.has('EXT_color_buffer_float') ||
        extensions.has('EXT_color_buffer_half_float')
      );
    }
  } catch {
    // Detection failures should degrade to LDR targets rather than throw.
  }
  return false;
}

export function createPostPipeline({ renderer, scene, camera, width, height, mobile = false }) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const floatTargetsSupported = supportsHdrRenderTargets(renderer);
  const hdrTargetType = floatTargetsSupported ? THREE.HalfFloatType : THREE.UnsignedByteType;

  // Post-processing targets only receive full-screen quads, so they never need
  // depth or stencil attachments.
  const composerTarget = new THREE.WebGLRenderTarget(width, height, {
    type: hdrTargetType,
    depthBuffer: false,
    stencilBuffer: false,
  });
  composerTarget.texture.name = 'EffectComposer.rt1';
  const composer = new EffectComposer(renderer, composerTarget);
  composer.renderTarget2.depthBuffer = false;
  composer.renderTarget2.stencilBuffer = false;
  composer.setPixelRatio(1);

  const ssrOptions = {
    renderer,
    scene,
    camera,
    width,
    height,
    selects: [],
  };
  const ssrPass = new SSRPass(ssrOptions);
  ssrPass.output = SSRPass.OUTPUT.Default;
  ssrPass.opacity = 0.48;
  ssrPass.maxDistance = 130;
  ssrPass.thickness = 0.022;
  ssrPass.blur = true;
  ssrPass.resolutionScale = mobile ? 0.5 : 0.75;
  ssrPass.needsSwap = true;

  // SSR's quad-only targets do not need depth/stencil. Keep the beauty target's
  // depth buffer (AO/TAA/SSR all sample it) and the normal/metalness depth
  // buffers (scene override renders rely on depth testing).
  for (const rt of [
    ssrPass.ssrRenderTarget,
    ssrPass.blurRenderTarget,
    ssrPass.blurRenderTarget2,
    ssrPass.prevRenderTarget,
  ]) {
    if (!rt) continue;
    rt.depthBuffer = false;
    rt.stencilBuffer = false;
  }

  // Preserve HDR reflection color on SSR result/blur targets when renderable
  // half-float color buffers are available. On the LDR fallback these stay
  // UnsignedByteType: 8-bit intermediates necessarily clip linear HDR values,
  // which is unavoidable without float render target support.
  const ssrResultType = hdrTargetType === THREE.HalfFloatType ? THREE.HalfFloatType : THREE.UnsignedByteType;
  const ssrResultTargets = [
    ssrPass.ssrRenderTarget,
    ssrPass.blurRenderTarget,
    ssrPass.blurRenderTarget2,
  ];
  // prevRenderTarget is only written/read when bouncing is enabled.
  if (ssrPass.bouncing && ssrPass.prevRenderTarget) {
    ssrResultTargets.push(ssrPass.prevRenderTarget);
  }
  for (const rt of ssrResultTargets) {
    if (rt?.texture) rt.texture.type = ssrResultType;
  }

  // SSR renders at a reduced resolution and its final composite samples these
  // textures at full resolution. Nearest filtering there produces blocky
  // upsampled reflections, so use linear filtering on the low-res SSR/blur
  // targets (the full-res beauty/normal/metalness targets stay nearest so
  // depth-correlated lookups remain exact).
  for (const rt of ssrResultTargets) {
    const tex = rt?.texture;
    if (!tex) continue;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
  }

  if (hdrTargetType !== THREE.HalfFloatType) {
    ssrPass.beautyRenderTarget.texture.type = hdrTargetType;
    ssrPass.normalRenderTarget.texture.type = hdrTargetType;
    ssrPass.metalnessRenderTarget.texture.type = hdrTargetType;
  } else if (mobile) {
    // Normals are packed into [0,1] and metalness is a 0/1 mask, so 8-bit
    // precision is sufficient on mobile and cuts target memory/bandwidth.
    ssrPass.normalRenderTarget.texture.type = THREE.UnsignedByteType;
    ssrPass.metalnessRenderTarget.texture.type = THREE.UnsignedByteType;
  }

  // Guard SSR blur against zero alpha and make the SSR shader write a defined
  // value for non-hit pixels so stale clears cannot leak across frames. If an
  // upstream shader layout changes and a patch cannot be applied, fail safe
  // instead of compiling/sampling a shader with undefined behavior.
  let ssrBlurPatchOk = true;
  for (const mat of [ssrPass.blurMaterial, ssrPass.blurMaterial2]) {
    if (!mat || typeof mat.fragmentShader !== 'string') continue;
    const patched = mat.fragmentShader.replace(/\/\s*a\s*;/g, '/ max(a, 1e-4);');
    if (patched === mat.fragmentShader) {
      console.warn('postfx: SSR blur shader alpha guard pattern not found; disabling SSR blur');
      ssrBlurPatchOk = false;
    } else {
      mat.fragmentShader = patched;
      mat.needsUpdate = true;
    }
  }
  if (!ssrBlurPatchOk) ssrPass.blur = false;

  if (ssrPass.ssrMaterial && typeof ssrPass.ssrMaterial.fragmentShader === 'string') {
    const patched = ssrPass.ssrMaterial.fragmentShader.replace(
      'void main(){',
      'void main(){ gl_FragColor = vec4(0.0);',
    );
    if (patched === ssrPass.ssrMaterial.fragmentShader) {
      // Keep the pass enabled (it renders the scene beauty target) but drop the
      // reflection contribution so unguarded output cannot corrupt the frame.
      console.warn('postfx: SSR shader main guard pattern not found; disabling SSR reflections');
      ssrPass.opacity = 0;
    } else {
      ssrPass.ssrMaterial.fragmentShader = patched;
      ssrPass.ssrMaterial.needsUpdate = true;
    }
  }

  // Upgrade SSR's beauty depth from 16-bit to 24-bit so AO and reprojection stay stable.
  const oldDepth = ssrPass.beautyRenderTarget.depthTexture;
  if (oldDepth) oldDepth.dispose();
  const depthTexture = new THREE.DepthTexture(width, height);
  depthTexture.type = THREE.UnsignedIntType;
  depthTexture.minFilter = THREE.NearestFilter;
  depthTexture.magFilter = THREE.NearestFilter;
  ssrPass.beautyRenderTarget.depthTexture = depthTexture;
  ssrPass.ssrMaterial.uniforms.tDepth.value = depthTexture;
  if (ssrPass.depthRenderMaterial) {
    ssrPass.depthRenderMaterial.uniforms.tDepth.value = depthTexture;
  }

  composer.addPass(ssrPass);

  const aoPass = new AoPass(camera, width, height);
  aoPass.depthTexture = depthTexture;
  composer.addPass(aoPass);

  const taaPass = new TaaPass(width, height, hdrTargetType);
  taaPass.material.uniforms.tDepth.value = depthTexture;
  composer.addPass(taaPass);

  const motionBlurPass = new MotionBlurPass(width, height);
  motionBlurPass.material.uniforms.tDepth.value = depthTexture;
  // Motion blur costs a full-resolution directional blur plus depth taps; skip
  // it on mobile while keeping the pass in the chain so ordering is unchanged.
  motionBlurPass.enabled = !mobile;
  composer.addPass(motionBlurPass);

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), mobile ? 0.055 : 0.07, 0.46, 0.86);
  for (const rt of [
    bloomPass.renderTargetBright,
    ...bloomPass.renderTargetsHorizontal,
    ...bloomPass.renderTargetsVertical,
  ]) {
    if (!rt) continue;
    rt.depthBuffer = false;
    rt.stencilBuffer = false;
    if (hdrTargetType !== THREE.HalfFloatType && rt.texture) rt.texture.type = hdrTargetType;
  }
  composer.addPass(bloomPass);

  const gradePass = new GradePass(width, height);
  gradePass.material.uniforms.tDepth.value = depthTexture;
  gradePass.material.uniforms.tAO.value = aoPass.texture;
  composer.addPass(gradePass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  let disposed = false;
  let jitterIndex = 0;
  let firstFrame = true;
  let hasSized = false;
  let renderWidth = Math.max(2, Math.round(width));
  let renderHeight = Math.max(2, Math.round(height));
  const prevVP = new THREE.Matrix4();
  const currVP = new THREE.Matrix4();
  const invCurrVP = new THREE.Matrix4();
  const currUnjitteredVP = new THREE.Matrix4();
  const prevUnjitteredVP = new THREE.Matrix4();
  const prevClearColor = new THREE.Color();
  const MOBILE_SSR_NORMAL_SCALE = 0.5;

  // Stationary-camera detection: TAA sub-pixel jitter must stop once the view
  // is still, otherwise the persistent Halton offset keeps the whole image
  // oscillating instead of converging to a rock-solid frame.
  const prevCameraInverse = new THREE.Matrix4();
  const prevCameraProjection = new THREE.Matrix4();
  let stationaryFrames = 0;
  let cameraPoseSeeded = false;

  function matricesNearlyEqual(a, b) {
    const ae = a.elements;
    const be = b.elements;
    for (let i = 0; i < 16; i++) {
      const diff = Math.abs(ae[i] - be[i]);
      const mag = Math.max(1, Math.abs(ae[i]), Math.abs(be[i]));
      if (diff > 1e-6 * mag) return false;
    }
    return true;
  }

  function applySSRMobileTargetScale(w, h) {
    if (!mobile) return;
    const nw = Math.max(2, Math.round(w * MOBILE_SSR_NORMAL_SCALE));
    const nh = Math.max(2, Math.round(h * MOBILE_SSR_NORMAL_SCALE));
    for (const rt of [ssrPass.normalRenderTarget, ssrPass.metalnessRenderTarget]) {
      if (!rt) continue;
      if (rt.width !== nw || rt.height !== nh) rt.setSize(nw, nh);
    }
  }

  applySSRMobileTargetScale(width, height);

  function resize(w, h) {
    if (disposed) return;
    const nextW = Math.max(2, Math.round(w));
    const nextH = Math.max(2, Math.round(h));
    if (hasSized && nextW === renderWidth && nextH === renderHeight) return;
    const changed = nextW !== renderWidth || nextH !== renderHeight;
    renderWidth = nextW;
    renderHeight = nextH;
    // EffectComposer.setSize resizes every pass (including AO, TAA, SSR and blur).
    composer.setSize(renderWidth, renderHeight);
    // SSRPass.setSize restores full-res normal/metalness targets; shrink them
    // again on mobile where SSR itself already runs at reduced resolution.
    applySSRMobileTargetScale(renderWidth, renderHeight);
    // Keep SSR projection in sync after resizing.
    ssrPass.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(camera.projectionMatrix);
    ssrPass.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(camera.projectionMatrixInverse);
    if (changed || !hasSized) {
      firstFrame = true;
      taaPass.reset();
    }
    hasSized = true;
  }

  function setSSRSelects(selects) {
    const next = Array.isArray(selects) ? selects : [];
    // SSRPass's public setter always recompiles on assignment; only toggle the
    // SELECTIVE define when the selective state actually changes and otherwise
    // just swap the target list.
    if (ssrPass.selective && Array.isArray(ssrPass._selects)) {
      ssrPass._selects = next;
    } else {
      ssrPass.selects = next;
    }
  }

  function reset() {
    firstFrame = true;
    jitterIndex = 0;
    prevVP.identity();
    currVP.identity();
    invCurrVP.identity();
    currUnjitteredVP.identity();
    prevUnjitteredVP.identity();
    stationaryFrames = 0;
    cameraPoseSeeded = false;
    prevCameraInverse.identity();
    prevCameraProjection.identity();
    taaPass.reset();
    aoPass.depthTexture = depthTexture;
  }

  function render(dt = 0.016, elapsed = 0) {
    if (disposed) return;
    camera.updateMatrixWorld(true);
    const W = renderWidth;
    const H = renderHeight;
    const proj = camera.projectionMatrix;

    // Detect a still camera before applying jitter. Compare the unjittered
    // projection and the view matrix against last frame's copies.
    const poseUnchanged =
      cameraPoseSeeded &&
      matricesNearlyEqual(camera.matrixWorldInverse, prevCameraInverse) &&
      matricesNearlyEqual(proj, prevCameraProjection);
    if (!poseUnchanged) {
      stationaryFrames = 0;
    } else {
      stationaryFrames++;
    }
    const stationary = poseUnchanged && stationaryFrames >= 2;
    prevCameraInverse.copy(camera.matrixWorldInverse);
    prevCameraProjection.copy(proj);
    cameraPoseSeeded = true;

    // Unjittered current view-projection: used for motion vectors so sub-pixel
    // jitter does not show up as camera motion.
    currUnjitteredVP.multiplyMatrices(proj, camera.matrixWorldInverse);
    const prevUnjitteredForPass = firstFrame ? currUnjitteredVP : prevUnjitteredVP;

    let jx = 0;
    let jy = 0;
    if (!stationary) {
      jx = halton(jitterIndex + 1, 2) - 0.5;
      jy = halton(jitterIndex + 1, 3) - 0.5;
      jitterIndex = (jitterIndex + 1) % 8;
    }

    const ex = (2 * jx) / W;
    const ey = (2 * jy) / H;
    proj.elements[8] -= ex;
    proj.elements[9] -= ey;
    camera.projectionMatrixInverse.copy(proj).invert();

    currVP.multiplyMatrices(proj, camera.matrixWorldInverse);
    invCurrVP.copy(currVP).invert();
    const prevJitteredForPass = firstFrame ? currVP : prevVP;

    ssrPass.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(proj);
    ssrPass.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(camera.projectionMatrixInverse);
    ssrPass.ssrMaterial.uniforms.cameraNear.value = camera.near;
    ssrPass.ssrMaterial.uniforms.cameraFar.value = camera.far;
    if (ssrPass.depthRenderMaterial) {
      ssrPass.depthRenderMaterial.uniforms.cameraNear.value = camera.near;
      ssrPass.depthRenderMaterial.uniforms.cameraFar.value = camera.far;
    }

    aoPass.material.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
    aoPass.material.uniforms.uProj.value.copy(proj);
    aoPass.material.uniforms.uNear.value = camera.near;
    aoPass.material.uniforms.uFar.value = camera.far;
    aoPass.depthTexture = depthTexture;

    const taaU = taaPass.material.uniforms;
    taaU.tDepth.value = depthTexture;
    taaU.uCurrInvViewProj.value.copy(invCurrVP);
    taaU.uPrevViewProj.value.copy(prevJitteredForPass);
    taaU.uCurrViewProjUnjittered.value.copy(currUnjitteredVP);
    taaU.uPrevViewProjUnjittered.value.copy(prevUnjitteredForPass);
    taaU.uBaseWeight.value = mobile ? 0.13 : 0.1;

    gradePass.material.uniforms.tDepth.value = depthTexture;
    gradePass.material.uniforms.tAO.value = aoPass.texture;
    gradePass.material.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
    gradePass.material.uniforms.uNear.value = camera.near;
    gradePass.material.uniforms.uFar.value = camera.far;
    gradePass.material.uniforms.uTime.value = elapsed / 1000;

    const mbU = motionBlurPass.material.uniforms;
    mbU.tDepth.value = depthTexture;
    mbU.uCurrInvViewProj.value.copy(invCurrVP);
    mbU.uCurrViewProj.value.copy(currUnjitteredVP);
    mbU.uPrevViewProj.value.copy(prevUnjitteredForPass);
    mbU.uNear.value = camera.near;
    mbU.uFar.value = camera.far;
    mbU.uStrength.value = mobile ? 0.45 : 0.55;

    // SSD/depth texture references can be updated by SSRPass.setSize; restore ours.
    ssrPass.ssrMaterial.uniforms.tDepth.value = depthTexture;

    // SSR writes only hit/metalness pixels and never clears its own target;
    // clear it every frame so stale reflections cannot accumulate.
    renderer.getClearColor(prevClearColor);
    const prevClearAlpha = renderer.getClearAlpha();
    const prevRenderTarget = renderer.getRenderTarget();
    renderer.setRenderTarget(ssrPass.ssrRenderTarget);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.setClearColor(prevClearColor, prevClearAlpha);
    renderer.setRenderTarget(prevRenderTarget);

    try {
      composer.render(dt);
    } finally {
      proj.elements[8] += ex;
      proj.elements[9] += ey;
      camera.projectionMatrixInverse.copy(proj).invert();
    }
    prevVP.copy(currVP);
    prevUnjitteredVP.copy(currUnjitteredVP);
    firstFrame = false;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (ssrPass.beautyRenderTarget) ssrPass.beautyRenderTarget.depthTexture = null;
    composer.dispose();
    ssrPass.ssrMaterial?.dispose?.();
    ssrPass.dispose?.();
    aoPass.dispose();
    taaPass.dispose();
    bloomPass.dispose();
    gradePass.dispose();
    motionBlurPass.dispose();
    outputPass.dispose?.();
    depthTexture.dispose();
  }

  return {
    composer,
    ssrPass,
    aoPass,
    taaPass,
    bloomPass,
    gradePass,
    motionBlurPass,
    outputPass,
    resize,
    setSSRSelects,
    reset,
    render,
    dispose,
    get depthTexture() {
      return depthTexture;
    },
  };
}
