import * as THREE from 'three';
import {random} from 'remotion';
import {V, std, mesh, rbox, group, limb, glowSprite, canvasTex, noiseTex, headPiece, phone} from './kit';

// Shared pieces for CINE sets (added Dec 24): sky, live phone screen, LED clock, seated figure, speech bubble, steam, pines.
type C2 = CanvasRenderingContext2D;
export const F = 'Nunito, sans-serif';

// sky dome: gradient, sun or moon, moving clouds, stars. Change u.* in update(). Colours are linear.
export const skyDome = (scene: THREE.Scene, o: {top: string; mid: string; low: string; sun: THREE.Vector3; sunCol: string; sunPow?: number; clouds?: number; stars?: number}) => {
  const c = (s: string) => ({value: new THREE.Color(s)});
  const u = {uTop: c(o.top), uMid: c(o.mid), uLow: c(o.low), uSunC: c(o.sunCol), uSun: {value: o.sun.clone().normalize()}, uPow: {value: o.sunPow ?? 1}, uCloud: {value: o.clouds ?? 0.6}, uStars: {value: o.stars ?? 0}, uT: {value: 0}};
  const m = new THREE.Mesh(new THREE.SphereGeometry(140, 40, 30), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uTop, uMid, uLow, uSunC, uSun; uniform float uPow, uCloud, uStars, uT; varying vec3 vD;
      float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + vec2(1., 1.)), f.x), f.y); } float fb(vec2 p){ float a = 0.5, s = 0.; for (int i = 0; i < 5; i++) { s += a * n2(p); p *= 2.1; a *= 0.5; } return s; }
      void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.); vec3 c = mix(uLow, mix(uMid, uTop, smoothstep(0.16, 0.62, y)), smoothstep(0., 0.24, y));
        float s = max(dot(d, uSun), 0.); float cl = smoothstep(0.44, 0.8, fb(vec2(d.x / (y + 0.16), 1.0 / (y + 0.16)) * 1.2 + uT * 0.02)) * uCloud;
        c += uSunC * uPow * (pow(s, 90.) * 0.30 + pow(s, 12.) * 0.09); c = mix(c, c * 0.5 + uSunC * uPow * (0.03 + 0.32 * pow(s, 10.)), cl); c += uSunC * uPow * smoothstep(0.9988, 0.9992, s) * 1.6 * (1. - cl * 0.6);
        vec2 g = vec2(atan(d.x, -d.z), asin(d.y)) * 90.; vec2 id = floor(g); float r = h2(id); float st = step(0.965, r) * smoothstep(0.32, 0.0, length(fract(g) - 0.5)) * (0.5 + 0.5 * sin(uT * 2. + r * 400.)); c += vec3(0.85, 0.93, 1.1) * st * 1.5 * uStars * (1. - cl) * smoothstep(0.03, 0.2, y); gl_FragColor = vec4(c, 1.0); }`}));
  m.frustumCulled = false; scene.add(m); return {m, u};
};
// a phone whose screen is redrawn every frame
export const livePhone = (draw: (c: C2, t: number) => void, glow = 1) => {
  const p = phone(() => {}, glow); const m = (p.children[1] as THREE.Mesh).material as THREE.MeshStandardMaterial; const tex = m.emissiveMap!; const c = (tex.image as HTMLCanvasElement).getContext('2d')!;
  return {p, show: (t: number) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left'; draw(c, t); c.restore(); tex.needsUpdate = true; }};
};
export const pill = (c: C2, x: number, y: number, w: number, h: number, r: number, col: string) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
export const say = (c: C2, s: string, x: number, y: number, size: number, col: string, align: CanvasTextAlign = 'left', weight = 900) => { c.fillStyle = col; c.font = `${weight} ${size}px ${F}`; c.textAlign = align; c.fillText(s, x, y); };
// seven-segment LED clock
const SEG: Record<string, string> = {0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg'};
export const ledClock = (col = '#ff3b22', power = 2.4) => {
  const tex = canvasTex(640, 280, () => {}); const c = (tex.image as HTMLCanvasElement).getContext('2d')!; let last = '';
  const show = (s: string) => { if (s === last) return; last = s; c.fillStyle = '#0a0202'; c.fillRect(0, 0, 640, 280);
    const digit = (x: number, d: string) => { const w = 110, h = 200, y = 40, q = 24; const on = SEG[d] ?? ''; const B: Record<string, [number, number, number, number]> = {a: [x + q * 0.6, y, w - q * 1.2, q], g: [x + q * 0.6, y + h / 2 - q / 2, w - q * 1.2, q], d: [x + q * 0.6, y + h - q, w - q * 1.2, q], f: [x, y + q * 0.6, q, h / 2 - q * 0.9], b: [x + w - q, y + q * 0.6, q, h / 2 - q * 0.9], e: [x, y + h / 2 + q * 0.3, q, h / 2 - q * 0.9], c: [x + w - q, y + h / 2 + q * 0.3, q, h / 2 - q * 0.9]}; for (const k of 'abcdefg') pill(c, ...B[k], 9, on.includes(k) ? col : '#1c0705'); };
    const [hh, mm] = s.split(':'); digit(105, hh); pill(c, 262, 104, 24, 24, 7, col); pill(c, 262, 172, 24, 24, 7, col); digit(330, mm[0]); digit(478, mm[1]); tex.needsUpdate = true; };
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.175), new THREE.MeshStandardMaterial({color: '#000', emissive: '#fff', emissiveMap: tex, emissiveIntensity: power, roughness: 0.25})); face.position.set(0, 0.125, 0.0815);
  const l = new THREE.PointLight(col, 0.35, 1.6, 2); l.position.set(0, 0.12, 0.25);
  return {g: group(rbox(0.46, 0.23, 0.16, 0.025, std('#14161b', 0.35, {clearcoat: 0.6}), V(0, 0.125, 0)), face, l), show, l};
};
// faceless figure sitting on the edge of a seat, facing +z, hips at y = seat. hands: raised in dua or resting on the knees
export const seated = (top: string, o: {seat?: number; dua?: boolean; kufi?: boolean; pants?: string} = {}) => {
  const fine = noiseTex('fn', [128, 256], 3); const cloth = std(top, 0.88, {bumpMap: fine, bumpScale: 0.7, sheen: 0.3, sheenColor: new THREE.Color(top).lerp(new THREE.Color('#fff'), 0.3), sheenRoughness: 0.45}), pants = std(o.pants ?? '#2a2e3a', 0.9, {bumpMap: fine, bumpScale: 0.6}), skin = std('#a9836a', 0.55);
  const y = o.seat ?? 0.55; const g = new THREE.Group(); const torso = limb(V(0, y + 0.1, 0), V(0, y + 0.43, 0.03), 0.165, 0.18, cloth); torso.scale.set(1.16, 1, 0.84);
  const col = mesh(new THREE.TorusGeometry(0.085, 0.036, 16, 36), cloth, V(0, y + 0.585, 0.025)); col.rotation.x = 1.45; const head = group(headPiece(undefined, o.kufi ?? true)); head.children[0].scale.setScalar(0.86); head.position.set(0, y + 0.765, 0.055); g.add(torso, col, head, limb(V(0, y + 0.55, 0.03), V(0, y + 0.69, 0.045), 0.06, 0.055, skin));
  for (const s of [-1, 1]) { const sh = V(0.19 * s, y + 0.46, 0.02), el = o.dua ? V(0.235 * s, y + 0.2, 0.16) : V(0.25 * s, y + 0.2, 0.08), ha = o.dua ? V(0.085 * s, y + 0.39, 0.345) : V(0.13 * s, y + 0.12, 0.36);
    g.add(limb(V(0.05 * s, y + 0.53, 0.02), sh, 0.076, 0.08, cloth), limb(sh, el, 0.08, 0.057, cloth), limb(el, el.clone().lerp(ha, 0.85), 0.056, 0.044, cloth), limb(el.clone().lerp(ha, 0.88), ha, 0.034, 0.033, skin));
    if (o.dua) { const palm = mesh(new THREE.SphereGeometry(0.045, 24, 18), skin, ha.clone().add(V(-0.012 * s, 0.035, 0.02))); palm.scale.set(0.85, 1.25, 0.42); palm.rotation.x = -0.7; g.add(palm); for (let f = 0; f < 4; f++) g.add(limb(ha.clone().add(V((0.018 - f * 0.018) * s, 0.07, 0.045)), ha.clone().add(V((0.016 - f * 0.018) * s, 0.125, 0.075)), 0.0105, 0.009, skin)); }
    const hip = V(0.1 * s, y + 0.06, 0.02), kn = V(0.13 * s, y + 0.04, 0.44), an = V(0.13 * s, 0.1, 0.42); g.add(limb(hip, kn, 0.105, 0.082, pants), limb(kn, an, 0.08, 0.056, pants), limb(V(0.13 * s, 0.045, 0.38), V(0.145 * s, 0.04, 0.56), 0.048, 0.044, std('#d9d4cb', 0.8))); }
  return {g, head};
};
// speech bubble that always reads clearly
export const bubble = (lines: string[], w: number, o: {bg?: string; col?: string; tail?: number} = {}) => {
  const H = 130 + lines.length * 104, W = 760; const tex = canvasTex(W, H + 70, (c) => { c.clearRect(0, 0, W, H + 70); pill(c, 10, 10, W - 20, H - 10, 70, o.bg ?? '#fdf8ec'); c.beginPath(); const x = (o.tail ?? 0.3) * W; c.moveTo(x - 40, H - 6); c.lineTo(x - 10, H + 62); c.lineTo(x + 50, H - 6); c.fill(); lines.forEach((s, i) => say(c, s, W / 2, 124 + i * 104, 88, o.col ?? '#1c2230', 'center')); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, (w * (H + 70)) / W), new THREE.MeshBasicMaterial({map: tex, transparent: true, color: new THREE.Color(0.9, 0.9, 0.9), fog: false, depthTest: false})); m.renderOrder = 9; return m;
};
export const steam = (seed: string, n: number, at: THREE.Vector3, spread: number, rise: number, size: number, op = 0.1) => {
  const S = Array.from({length: n}, () => glowSprite('#ffe9cf', size, 0)); const g = group(...S); g.position.copy(at);
  return {g, update: (t: number) => S.forEach((s, i) => { const q = (t * 0.35 + i / n) % 1; s.position.set((random(seed + i) - 0.5) * spread + Math.sin(t * 1.4 + i * 2 + q * 4) * 0.04, q * rise, (random(seed + 'z' + i) - 0.5) * spread); s.scale.setScalar(size * (0.5 + q)); s.material.opacity = op * Math.sin(q * Math.PI); })};
};
// pines as instances: [x, y, z, scale]
export const pines = (list: number[][], col = '#2c4a34') => {
  const g = new THREE.Group(); const leaf = std(col, 0.95, {bumpMap: noiseTex('lf', [40, 120], 2), bumpScale: 4}), bark = std('#3b281a', 0.95); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, dy: number) => { const im = new THREE.InstancedMesh(geo, m, list.length); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; list.forEach(([x, y, z, s], i) => im.setMatrixAt(i, m4.compose(V(x, y + dy * s, z), q, V(s, s, s)))); g.add(im); };
  add(new THREE.CylinderGeometry(0.1, 0.14, 0.7, 8), bark, 0.3); [[0.95, 1.5, 1.1], [0.75, 1.4, 1.85], [0.52, 1.25, 2.6]].forEach(([r, h, y]) => add(new THREE.ConeGeometry(r, h, 12, 3), leaf, y)); return g;
};
// poseable faceless avatar, ~1.8 tall, facing +z. Give it hip, body rotation, two hand targets and two foot targets; elbows and knees are solved.
const bone = (L: number, ra: number, rb: number, m: THREE.Material) => limb(V(0, 0, 0), V(0, L, 0), ra, rb, m);
const UP = V(0, 1, 0); const aim = (o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => { o.position.copy(a); o.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); };
const joint = (a: THREE.Vector3, b: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3) => { const d = b.clone().sub(a); let L = d.length(); const max = (l1 + l2) * 0.995; const end = L > max ? a.clone().add(d.clone().multiplyScalar(max / L)) : b.clone(); L = Math.max(0.05, Math.min(L, max)); d.normalize(); const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); const q = pole.clone().sub(d.clone().multiplyScalar(pole.dot(d))).normalize(); return {mid: a.clone().add(d.clone().multiplyScalar(x)).add(q.multiplyScalar(h)), end}; };
export type Pose = {hip: THREE.Vector3; rot?: [number, number, number]; hands: [THREE.Vector3, THREE.Vector3]; feet: [THREE.Vector3, THREE.Vector3]; head?: [number, number, number]; toe?: [number, number]};
export const avatar = (top: string, o: {kufi?: boolean; pants?: string} = {}) => {
  const fine = noiseTex('fn', [128, 256], 3); const cloth = std(top, 0.88, {bumpMap: fine, bumpScale: 0.7, sheen: 0.3, sheenColor: new THREE.Color(top).lerp(new THREE.Color('#fff'), 0.3), sheenRoughness: 0.45}), pants = std(o.pants ?? '#2a2e3a', 0.9, {bumpMap: fine, bumpScale: 0.6}), skin = std('#a9836a', 0.55), shoe = std('#d9d4cb', 0.8);
  const g = new THREE.Group(), tor = new THREE.Group(); const body = limb(V(0, 0.1, 0), V(0, 0.42, 0), 0.158, 0.176, cloth); body.scale.set(1.16, 1, 0.82); const hem = mesh(new THREE.TorusGeometry(0.176, 0.02, 14, 40), cloth, V(0, -0.06, 0)); hem.rotation.x = Math.PI / 2; hem.scale.set(1.16, 0.98, 1); const skirt = mesh(new THREE.CylinderGeometry(0.158, 0.178, 0.2, 40), cloth, V(0, 0.03, 0)); skirt.scale.set(1.16, 1, 0.98);
  const col = mesh(new THREE.TorusGeometry(0.083, 0.036, 16, 36), cloth, V(0, 0.565, -0.008)); col.rotation.x = 1.42; const head = group(headPiece(undefined, o.kufi ?? true)); head.children[0].scale.setScalar(0.87); head.position.set(0, 0.745, 0.015); tor.add(body, hem, skirt, col, head, limb(V(0, 0.53, 0), V(0, 0.67, 0.006), 0.059, 0.055, skin)); for (const s of [-1, 1]) tor.add(limb(V(0.05 * s, 0.515, 0), V(0.182 * s, 0.45, 0), 0.076, 0.08, cloth)); g.add(tor);
  const AU = 0.29, AL = 0.3, LU = 0.43, LL = 0.42; const arms = [0, 1].map(() => { const u = bone(AU, 0.079, 0.058, cloth), l = bone(AL * 0.84, 0.057, 0.043, cloth), w = bone(AL * 0.3, 0.035, 0.032, skin); const hand = new THREE.Group(); const palm = mesh(new THREE.SphereGeometry(0.044, 24, 18), skin, V(0, 0.035, 0)); palm.scale.set(0.86, 1.15, 0.5); hand.add(palm); for (let f = 0; f < 4; f++) hand.add(limb(V(0.027 - f * 0.018, 0.06, 0), V(0.032 - f * 0.021, 0.122 - Math.abs(f - 1.4) * 0.008, 0.012), 0.0115, 0.0095, skin)); hand.add(limb(V(0.03, 0.02, 0.004), V(0.062, 0.062, 0.016), 0.012, 0.0095, skin)); g.add(u, l, w, hand); return {u, l, w, hand}; });
  const legs = [0, 1].map(() => { const u = bone(LU, 0.084, 0.074, pants), l = bone(LL * 0.94, 0.076, 0.056, pants), f = limb(V(0, 0, -0.05), V(0, -0.008, 0.13), 0.049, 0.044, shoe); g.add(u, l, f); return {u, l, f: (() => { const k = group(f); g.add(k); return k; })()}; });
  const pose = (p: Pose) => { const e = new THREE.Euler(...(p.rot ?? [0, 0, 0])); tor.position.copy(p.hip); tor.rotation.copy(e); head.rotation.set(...(p.head ?? [0, 0, 0])); const at = (x: number, y: number, z: number) => V(x, y, z).applyEuler(e).add(p.hip);
    arms.forEach((a, i) => { const s = i ? 1 : -1, sh = at(0.185 * s, 0.445, 0), {mid, end} = joint(sh, p.hands[i], AU, AL, V(0.38 * s, -1, -0.6)); aim(a.u, sh, mid); aim(a.l, mid, end); const dir = end.clone().sub(mid).normalize(); aim(a.w, end.clone().sub(dir.clone().multiplyScalar(AL * 0.2)), end); aim(a.hand, end.clone().add(dir.clone().multiplyScalar(0.015)), end.clone().add(dir)); a.hand.scale.x = -s; });
    legs.forEach((l, i) => { const s = i ? 1 : -1, hp = at(0.082 * s, 0.0, 0), {mid, end} = joint(hp, p.feet[i], LU, LL, V(0.12 * s, 0.25, 1)); aim(l.u, hp, mid); aim(l.l, mid, end); l.f.position.copy(end).add(V(0, -0.045, 0)); l.f.rotation.x = p.toe?.[i] ?? 0; }); };
  return {g, tor, head, pose};
};
// running on the spot: phase in radians
export const runPose = (ph: number, amt = 1): Pose => { const foot = (q: number, s: number) => V(0.09 * s, 0.09 + 0.42 * amt * Math.max(0, Math.cos(q)) ** 1.3, 0.4 * amt * Math.sin(q) - 0.05); const hand = (q: number, s: number) => V(0.23 * s, 1.12 + 0.12 * Math.sin(q), 0.1 + 0.34 * amt * Math.sin(q)); return {hip: V(0, 0.84 + 0.06 * Math.abs(Math.sin(ph)), 0), rot: [0.24 * amt, 0.16 * Math.sin(ph), 0], hands: [hand(ph + Math.PI, -1), hand(ph, 1)], feet: [foot(ph, -1), foot(ph + Math.PI, 1)], toe: [Math.cos(ph) > 0 ? 0.7 : -0.15, Math.cos(ph) < 0 ? 0.7 : -0.15], head: [-0.12, 0.2 * Math.sin(ph * 0.5), 0]}; };
