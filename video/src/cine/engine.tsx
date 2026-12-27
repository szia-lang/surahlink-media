import React, {useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, cancelRender, continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

// CINE engine: real 3D sets with real lights. Every shot is a build function that returns an update(t).
// Pipeline: HDR render (MSAA) -> bloom -> ACES exposure -> film grade (contrast curve, teal shadows / warm highlights, vignette, grain).
export type Shot = {scene: THREE.Scene; camera: THREE.PerspectiveCamera; update: (t: number) => void};
export type Look = {exposure?: number; bloom?: number; bloomRadius?: number; threshold?: number; contrast?: number; vignette?: number; env?: number; grain?: number; lift?: number};
// clock the avatars read for their small idle motion (breathing, weight shift): set before every update, so frames stay deterministic
export const clock = {t: 0};

const Grade = {
  uniforms: {tDiffuse: {value: null}, uT: {value: 0}, uContrast: {value: 0.35}, uVig: {value: 0.42}, uGrain: {value: 0.052}, uLift: {value: 0.1}},
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uT, uContrast, uVig, uGrain, uLift; varying vec2 vUv;
    float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    void main(){
      vec2 d = vUv - 0.5; float r = dot(d, d);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv - d * r * 0.006).r; c.g = texture2D(tDiffuse, vUv).g; c.b = texture2D(tDiffuse, vUv + d * r * 0.006).b;
      c = pow(max(c, 0.0), vec3(1.0 - uLift)); // brighter midtones, black and white stay put
      vec3 s = c * c * (3.0 - 2.0 * c); c = mix(c, s, uContrast);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.16);
      c += vec3(-0.012, 0.004, 0.022) * (1.0 - smoothstep(0.0, 0.4, l));
      c += vec3(0.030, 0.010, -0.022) * smoothstep(0.45, 1.0, l);
      c *= 1.0 - uVig * smoothstep(0.10, 0.62, r * 1.35);
      // film grain: soft ~1.6 px clumps plus a fine layer, strongest in the midtones, gone in pure white
      vec2 gp = gl_FragCoord.xy / 1.6, gi = floor(gp), gf = fract(gp); gf = gf * gf * (3.0 - 2.0 * gf); float gs = floor(fract(uT) * 97.0 + 0.5) * 9.7;
      float g1 = mix(mix(hash(gi + gs), hash(gi + vec2(1.0, 0.0) + gs), gf.x), mix(hash(gi + vec2(0.0, 1.0) + gs), hash(gi + vec2(1.0, 1.0) + gs), gf.x), gf.y);
      float gr = (g1 - 0.5) * 1.5 + (hash(gl_FragCoord.xy + gs * 3.0) - 0.5) * 0.5; float gl = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += gr * uGrain * (0.35 + 1.1 * smoothstep(0.0, 0.3, gl)) * (1.0 - 0.75 * smoothstep(0.65, 1.0, gl));
      gl_FragColor = vec4(c, 1.0);
    }`,
};

// a one-pixel metal glint can be hundreds of times too bright; bloom turns it into a white blob for a single frame. Cap it (and NaN) first.
const Clamp = {
  uniforms: {tDiffuse: {value: null}},
  vertexShader: Grade.vertexShader,
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float m = max(c.r, max(c.g, c.b)); if (!(m >= 0.0)) c.rgb = vec3(0.0); else if (m > 8.0) c.rgb = min(c.rgb, vec3(65000.0)) * (8.0 / min(m, 65000.0)); gl_FragColor = c; }`,
};

export const Shot3D: React.FC<{build: () => Shot; look?: Look}> = ({build, look = {}}) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const [handle] = useState(() => delayRender('building 3D shot', {timeoutInMilliseconds: 180000}));
  const [rig, setRig] = useState<{shot: Shot; composer: EffectComposer; grade: ShaderPass} | null>(null);

  useLayoutEffect(() => {
    let dead = false;
    let cleanup = () => {};
    const go = async () => {
      await Promise.all(['900 40px Nunito', '800 40px Nunito'].map((f) => document.fonts.load(f)));
      if (dead || !canvas.current) return;
      const r = new THREE.WebGLRenderer({canvas: canvas.current, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
      r.setPixelRatio(1); r.setSize(width, height, false);
      r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
      r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = look.exposure ?? 1;
      const shot = build();
      const pm = new THREE.PMREMGenerator(r);
      shot.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      shot.scene.environmentIntensity = look.env ?? 0.1;
      shot.camera.aspect = width / height; shot.camera.updateProjectionMatrix();
      const target = new THREE.WebGLRenderTarget(width, height, {type: THREE.HalfFloatType, samples: 4});
      const composer = new EffectComposer(r, target);
      composer.addPass(new RenderPass(shot.scene, shot.camera));
      composer.addPass(new ShaderPass(Clamp));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(width / 2, height / 2), look.bloom ?? 0.45, look.bloomRadius ?? 0.7, look.threshold ?? 1));
      composer.addPass(new OutputPass());
      const grade = new ShaderPass(Grade);
      grade.uniforms.uContrast.value = look.contrast ?? 0.35; grade.uniforms.uVig.value = look.vignette ?? 0.42;
      grade.uniforms.uGrain.value = look.grain ?? 0.052; grade.uniforms.uLift.value = look.lift ?? 0.1;
      composer.addPass(grade);
      cleanup = () => { composer.dispose(); pm.dispose(); r.dispose(); r.forceContextLoss(); };
      setRig({shot, composer, grade});
    };
    go().catch((e) => cancelRender(e));
    return () => { dead = true; cleanup(); continueRender(handle); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!rig) return;
    const t = frame / fps;
    clock.t = t; rig.shot.update(t);
    rig.grade.uniforms.uT.value = (frame % 97) / 97;
    rig.composer.render();
    continueRender(handle);
  }, [rig, frame, fps, handle]);

  return <AbsoluteFill style={{background: '#000'}}><canvas ref={canvas} style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
};
