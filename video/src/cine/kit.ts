import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {random} from 'remotion';

// Props, materials and lights for CINE sets. No faces on anyone, ever.
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const sm = (t: number, a: number, b: number, from = 0, to = 1) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return from + (to - from) * k * k * (3 - 2 * k); };
const FONT = 'Nunito, sans-serif';

export const canvasTex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, color = true) => {
  const el = document.createElement('canvas'); el.width = w; el.height = h;
  draw(el.getContext('2d')!);
  const t = new THREE.CanvasTexture(el); t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
// soft value noise used for plaster / fabric / roughness bump
export const noiseTex = (seed: string, cells: number[], repeat = 1, size = 512) => {
  const t = canvasTex(size, size, (c) => {
    c.fillStyle = '#808080'; c.fillRect(0, 0, size, size);
    cells.forEach((n, k) => {
      const s = document.createElement('canvas'); s.width = n; s.height = n; const g = s.getContext('2d')!; const im = g.createImageData(n, n);
      for (let i = 0; i < n * n; i++) { const v = random(`${seed}${k}-${i}`) * 255; im.data.set([v, v, v, 255], i * 4); }
      g.putImageData(im, 0, 0); c.globalAlpha = 1 / (k + 1.4); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(s, 0, 0, size, size);
    });
  }, false);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  return t;
};
export const woodTex = (seed: string, base: [number, number, number], planks: number, repeat = 1) => {
  const t = canvasTex(1024, 1024, (c) => {
    const h = 1024 / planks;
    for (let p = 0; p < planks; p++) {
      const k = 0.78 + random(seed + p) * 0.4;
      c.fillStyle = `rgb(${base.map((b) => Math.round(b * k)).join(',')})`; c.fillRect(0, p * h, 1024, h);
      for (let i = 0; i < 46; i++) {
        const y = p * h + random(`${seed}g${p}-${i}`) * h; const a = 2 + random(`${seed}a${p}-${i}`) * 5;
        c.strokeStyle = random(`${seed}c${p}-${i}`) > 0.4 ? 'rgba(20,8,2,.20)' : 'rgba(255,210,160,.08)'; c.lineWidth = 1 + random(`${seed}w${p}-${i}`) * 3;
        c.beginPath(); for (let x = 0; x <= 1024; x += 64) c.lineTo(x, Math.min(p * h + h - 2, Math.max(p * h + 2, y + Math.sin(x * 0.006 + i) * a))); c.stroke();
      }
      if (planks > 1) { c.fillStyle = 'rgba(0,0,0,.75)'; c.fillRect(0, p * h, 1024, 4); c.fillRect(random(seed + 'j' + p) * 1000, p * h, 4, h); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  return t;
};
export const std = (color: string | number, rough = 0.7, extra: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({color, roughness: rough, ...extra});
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, p?: THREE.Vector3, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; if (p) o.position.copy(p); return o; };
export const rbox = (w: number, h: number, d: number, r: number, m: THREE.Material, p?: THREE.Vector3) => mesh(new RoundedBoxGeometry(w, h, d, 5, r), m, p);
export const group = (...o: THREE.Object3D[]) => { const g = new THREE.Group(); g.add(...o); return g; };

// tapered rounded limb between two joints
export const limb = (a: THREE.Vector3, b: THREE.Vector3, ra: number, rb: number, m: THREE.Material) => {
  const L = a.distanceTo(b); const pts: THREE.Vector2[] = []; const N = 10;
  for (let i = 0; i <= N; i++) { const q = -Math.PI / 2 + (i / N) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(q) * ra), Math.sin(q) * ra)); }
  for (let i = 0; i <= N; i++) { const q = (i / N) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.0001, Math.cos(q) * rb), L + Math.sin(q) * rb)); }
  const o = mesh(new THREE.LatheGeometry(pts, 32), m, a);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return o;
};

export const spot = (scene: THREE.Scene, color: string, power: number, pos: THREE.Vector3, at: THREE.Vector3, angle: number, soft = 5, penumbra = 0.6, size = 2048) => {
  const l = new THREE.SpotLight(color, power, 0, angle, penumbra, 2);
  l.position.copy(pos); l.target.position.copy(at); l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.radius = soft; l.shadow.bias = -0.0004; l.shadow.normalBias = 0.012;
  l.shadow.camera.near = 0.2; l.shadow.camera.far = 14;
  scene.add(l, l.target); return l;
};
export const glowSprite = (color: string, size: number, opacity: number) => {
  const map = canvasTex(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false})); s.scale.setScalar(size); return s;
};
export const dust = (seed: string, n: number, box: [number, number, number], at: THREE.Vector3, color: string, size = 0.012) => {
  const g = new THREE.BufferGeometry(); const base = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) base[i * 3 + k] = (random(`${seed}${i}${k}`) - 0.5) * box[k];
  g.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3));
  const map = canvasTex(64, 64, (c) => { const q = c.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, 64, 64); });
  const p = new THREE.Points(g, new THREE.PointsMaterial({map, color, size, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false})); p.position.copy(at);
  const update = (t: number) => { const a = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < n; i++) { a.setXYZ(i, base[i * 3] + Math.sin(t * 0.5 + i) * 0.05, base[i * 3 + 1] + Math.sin(t * 0.35 + i * 2.1) * 0.06, base[i * 3 + 2] + Math.cos(t * 0.4 + i) * 0.05); } a.needsUpdate = true; };
  return {p, update};
};

// ---------- props ----------
export const billTex = (kind: number) => canvasTex(600, 800, (c) => {
  c.fillStyle = '#f3ecdc'; c.fillRect(0, 0, 600, 800);
  const head = ['ELECTRIC', 'RENT', 'CREDIT CARD', 'MEDICAL'][kind % 4], amt = ['$312.40', '$1,850.00', '$2,406.17', '$940.00'][kind % 4];
  c.fillStyle = ['#23406e', '#3a3a3a', '#7a2230', '#1f5a52'][kind % 4]; c.fillRect(0, 0, 600, 120);
  c.fillStyle = '#fff'; c.font = `900 60px ${FONT}`; c.fillText(head, 40, 82);
  c.fillStyle = '#a9a294'; for (let i = 0; i < 7; i++) { c.fillRect(40, 190 + i * 46, 220 + random(`b${kind}${i}`) * 130, 13); c.fillRect(460, 190 + i * 46, 100, 13); }
  c.fillStyle = '#26221c'; c.font = `900 38px ${FONT}`; c.fillText('AMOUNT DUE', 40, 610); c.font = `900 92px ${FONT}`; c.fillText(amt, 40, 710);
});
export const paper = (tex: THREE.Texture, w: number, h: number, bend: number) => {
  const g = new THREE.PlaneGeometry(w, h, 16, 20); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / w, y = p.getY(i) / h; p.setZ(i, bend * w * (Math.sin(x * 3 + y * 2) * 0.35 + x * x * 0.9 + y * y * y * 1.2)); }
  g.computeVertexNormals();
  const front = mesh(g, new THREE.MeshPhysicalMaterial({map: tex, roughness: 0.75, shadowSide: THREE.DoubleSide}));
  const back = mesh(g, new THREE.MeshPhysicalMaterial({color: '#cfc6b2', roughness: 0.85, side: THREE.BackSide}), undefined, false);
  return group(front, back);
};
export const house = () => {
  const wall = std('#d9c3a0', 0.8), roof = std('#a63a26', 0.65), win = new THREE.MeshStandardMaterial({color: '#ffcf80', emissive: '#ff9a35', emissiveIntensity: 1.5});
  const g = new THREE.Group();
  g.add(rbox(0.26, 0.17, 0.2, 0.008, wall, V(0, 0.085, 0)));
  const sh = new THREE.Shape([new THREE.Vector2(-0.17, 0), new THREE.Vector2(0.17, 0), new THREE.Vector2(0, 0.14)]);
  g.add(mesh(new THREE.ExtrudeGeometry(sh, {depth: 0.24, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3}), roof, V(0, 0.17, -0.12)));
  g.add(rbox(0.04, 0.1, 0.04, 0.004, std('#7a4a3a', 0.9), V(0.08, 0.27, 0)));
  [[-0.075, 0.1], [0.075, 0.1]].forEach(([x, y]) => g.add(mesh(new THREE.BoxGeometry(0.05, 0.055, 0.006), win, V(x, y, 0.101), false), mesh(new THREE.BoxGeometry(0.05, 0.055, 0.006), win, V(x, y, -0.101), false)));
  g.add(rbox(0.05, 0.1, 0.012, 0.003, std('#4a2a18', 0.6), V(0, 0.05, 0.101)));
  return g;
};
export const briefcase = () => {
  const hide = std('#4a2412', 0.42, {clearcoat: 0.3, clearcoatRoughness: 0.5}), brass = std('#e0aa4a', 0.25, {metalness: 1});
  const h = mesh(new THREE.TorusGeometry(0.05, 0.011, 12, 28, Math.PI), hide, V(0, 0.115, 0));
  return group(rbox(0.36, 0.24, 0.1, 0.022, hide), rbox(0.364, 0.012, 0.104, 0.004, std('#2a1208', 0.6), V(0, 0.045, 0)), rbox(0.03, 0.036, 0.012, 0.004, brass, V(-0.1, 0.045, 0.053)), rbox(0.03, 0.036, 0.012, 0.004, brass, V(0.1, 0.045, 0.053)), h);
};
export const clock = () => {
  const red = std('#b3261c', 0.28, {clearcoat: 1, clearcoatRoughness: 0.15}), steel = std('#dfe3ea', 0.2, {metalness: 1});
  const face = canvasTex(512, 512, (c) => { c.fillStyle = '#f7f1e2'; c.fillRect(0, 0, 512, 512); c.translate(256, 256); c.strokeStyle = '#1c1c22'; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { c.lineWidth = i % 3 ? 8 : 18; c.beginPath(); c.moveTo(0, -210); c.lineTo(0, i % 3 ? -186 : -170); c.stroke(); c.rotate(Math.PI / 6); } c.lineWidth = 22; c.beginPath(); c.moveTo(0, 0); c.lineTo(80, 60); c.stroke(); c.lineWidth = 14; c.beginPath(); c.moveTo(0, 0); c.lineTo(-20, -150); c.stroke(); });
  const body = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 48), red); body.rotation.x = Math.PI / 2;
  const f = mesh(new THREE.CircleGeometry(0.086, 48), std('#fff', 0.5, {map: face}), V(0, 0, 0.0312), false);
  const bell = (x: number) => { const b = mesh(new THREE.SphereGeometry(0.036, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), steel, V(x, 0.1, 0)); b.rotation.z = -x * 9; return b; };
  return group(body, f, mesh(new THREE.TorusGeometry(0.093, 0.009, 12, 48), steel, V(0, 0, 0.031)), bell(-0.06), bell(0.06), limb(V(-0.05, -0.08, 0), V(-0.08, -0.125, 0), 0.01, 0.008, steel), limb(V(0.05, -0.08, 0), V(0.08, -0.125, 0), 0.01, 0.008, steel));
};
export const phone = (draw: (c: CanvasRenderingContext2D) => void, glow = 1.6) => {
  const scr = canvasTex(540, 1130, draw);
  const m = new THREE.MeshStandardMaterial({color: '#000', emissive: '#ffffff', emissiveMap: scr, emissiveIntensity: glow, roughness: 0.4});
  const g = new THREE.PlaneGeometry(0.142, 0.297);
  return group(rbox(0.156, 0.312, 0.018, 0.009, std('#16171c', 0.25, {metalness: 0.8})), mesh(g, m, V(0, 0, 0.0095), false));
};
export const callScreen = (c: CanvasRenderingContext2D) => {
  const g = c.createLinearGradient(0, 0, 0, 1130); g.addColorStop(0, '#2b4c7e'); g.addColorStop(1, '#101c33'); c.fillStyle = g; c.fillRect(0, 0, 540, 1130);
  c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.font = `900 118px ${FONT}`; c.fillText('Mom', 270, 300); c.fillStyle = '#c4d6f2'; c.font = `800 46px ${FONT}`; c.fillText('incoming call', 270, 372);
  c.fillStyle = '#ff5a4a'; c.font = `900 42px ${FONT}`; c.fillText('6 missed calls', 270, 560);
  [[140, '#e8392c', 2.35], [400, '#2fc55e', 0]].forEach(([x, col, rot]) => { c.fillStyle = String(col); c.beginPath(); c.arc(Number(x), 930, 82, 0, 7); c.fill(); c.save(); c.translate(Number(x), 930); c.rotate(Number(rot) - 0.75); c.strokeStyle = '#fff'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.arc(0, -26, 40, 0.5, Math.PI - 0.5); c.stroke(); c.lineWidth = 32; c.beginPath(); c.moveTo(-34, -4); c.lineTo(-30, -8); c.moveTo(34, -4); c.lineTo(30, -8); c.stroke(); c.restore(); });
};
