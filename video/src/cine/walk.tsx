import React from 'react';
import * as THREE from 'three';
import duas from '../data/duas.json';
import {Shot, Look} from './engine';
import {V, sm, std, mesh, rbox, group, limb, spot, dust, glowSprite, canvasTex, noiseTex, figure, car, signTex, lit, flagTex, lightSheet, op} from './kit';
import {CineConfig, Title, clockOf} from './video';

// lamp dropouts [from, to] in seconds, soft edges. Never more than 2 a second: fast full-screen strobing can trigger seizures.
const flick = (t: number, dips: number[][], low: number) => 1 - (1 - low) * Math.max(0, ...dips.map(([a, b]) => sm(t, a, a + 0.06) * (1 - sm(t, b, b + 0.08))));

// WALK: alone in a parking garage at night. The follower is only a dark, faceless outline far away. Each taught line lights that side in gold.
type GarageOpts = {view: 'hook' | 'empty' | 'steps' | 'snap' | 'apply'} | {view: 'teach'; n: number};
const garage = (o: GarageOpts) => (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#04060a'); scene.fog = new THREE.FogExp2('#14253a', o.view === 'teach' ? 0.05 : 0.06);
  const camera = new THREE.PerspectiveCamera(34, 9 / 16, 0.05, 60);
  const cn = noiseTex('gc', [6, 30, 120, 256], 4), wet = noiseTex('gw', [5, 12, 40], 2);
  const conc = std('#7d8790', 0.86, {bumpMap: cn, bumpScale: 1.4});
  const fl = mesh(new THREE.PlaneGeometry(14, 34), std('#5c646c', o.view === 'hook' ? 0.95 : 0.62, {roughnessMap: o.view === 'hook' ? null : wet, bumpMap: cn, bumpScale: 0.5, clearcoat: 0}), V(0, 0, -7), false); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  scene.add(mesh(new THREE.BoxGeometry(14, 0.2, 34), conc, V(0, 2.95, -7)));
  for (const x of [-6.2, 6.2]) scene.add(mesh(new THREE.BoxGeometry(0.2, 3, 34), conc, V(x, 1.5, -7), false));
  scene.add(mesh(new THREE.BoxGeometry(14, 3, 0.2), conc, V(0, 1.5, -20), false));
  const stripe = canvasTex(128, 128, (c) => { c.fillStyle = '#c99a24'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#15161a'; for (let i = -2; i < 4; i++) { c.beginPath(); c.moveTo(i * 64, 128); c.lineTo(i * 64 + 32, 128); c.lineTo(i * 64 + 96, 0); c.lineTo(i * 64 + 64, 0); c.fill(); } });
  const lineM = std('#c9c6b8', 0.8);
  for (let i = 0; i < 6; i++) { const z = 1.4 - i * 3.6; scene.add(mesh(new THREE.BoxGeometry(12.4, 0.28, 0.4), conc, V(0, 2.74, z)));
    for (const x of [-2.15, 2.15]) { scene.add(mesh(new THREE.BoxGeometry(0.5, 2.9, 0.5), conc, V(x, 1.45, z)), mesh(new THREE.BoxGeometry(0.515, 0.8, 0.515), std('#fff', 0.7, {map: stripe}), V(x, 0.5, z), false)); }
    for (const x of [-4.2, 4.2]) scene.add(mesh(new THREE.BoxGeometry(3.6, 0.004, 0.09), lineM, V(x, 0.003, z + 1.8), false)); }
  scene.add(new THREE.HemisphereLight('#7fa0d8', '#1a2230', 0.55));
  // lit stairwell at the far end: whoever is back there is only an outline
  scene.add(mesh(new THREE.PlaneGeometry(2.3, 2.35), new THREE.MeshBasicMaterial({color: new THREE.Color('#bcd6ff').multiplyScalar(0.72), fog: false}), V(1.1, 1.18, -13.2), false)); const well = glowSprite('#8fb8ff', 7, 0.34); well.position.set(1.1, 1.3, -12.6); scene.add(well); spot(scene, '#a9c8ff', o.view === 'steps' || o.view === 'empty' ? 30 : 4, V(1.1, 1.7, -13), V(0.2, 0, -2), 0.36, 3, 0.8, 1024);
  const p2 = signTex(256, 256, '#1c4f86', [['P2', 178, 150, '#ffffff']]); scene.add(lit(p2, 0.38, 0.38, 0.35, V(-2.15, 1.75, 1.66)));
  const ex = lit(signTex(420, 160, '#0a0d0c', [['EXIT', 122, 130, '#ff3a2a']]), 0.8, 0.3, 2.6, V(1.0, 2.38, -12.4)); scene.add(ex);
  scene.add(mesh(new THREE.PlaneGeometry(0.36, 0.19), std('#fff', 0.8, {map: flagTex()}), V(2.15, 1.72, 1.655), false)); // small US flag decal on a pillar
  for (const [x, z] of [[-5.4, 0.4], [5.4, -4.6], [-5.4, -8.2]]) spot(scene, '#8fb4ff', 30, V(x * 0.55, 2.6, z), V(x, 0, z - 0.8), 0.95, 4, 0.8, 1024);
  const c1 = car('#27466e', o.view === 'apply'); c1.position.set(o.view === 'apply' ? 0.75 : 4.15, 0, o.view === 'apply' ? -3.6 : -2.3); if (o.view === 'apply') c1.rotation.y = -Math.PI / 2 + 0.55; scene.add(c1);
  const c2 = car('#6e2620'); c2.position.set(-4.2, 0, -5.9); c2.rotation.y = Math.PI; scene.add(c2); const c3 = car('#8b9098'); c3.position.set(4.2, 0, -9.6); scene.add(c3);
  // ceiling tubes; tube 0 is the flickering one
  const tubes = [-0.6, -5.4].map((z, i) => { const m = new THREE.MeshStandardMaterial({color: '#dfe9ff', emissive: i === 0 ? '#cfe2ff' : '#bcd4ff', emissiveIntensity: 2.2}); scene.add(mesh(new THREE.BoxGeometry(0.12, 0.05, 1.3), m, V(0, 2.56, z), false), mesh(new THREE.BoxGeometry(0.22, 0.05, 1.42), std('#41474f', 0.5, {metalness: 0.5}), V(0, 2.6, z), false)); const l = spot(scene, '#b9d2ff', i === 0 ? 5.5 : 26, V(0, 2.5, z), V(0, 0, z + 0.01), 1.05, 3, 0.7, i === 0 ? 2048 : 1024); return {m, l, p: i === 0 ? 5.5 : 26}; });
  const warm = spot(scene, '#ffa257', 34, V(3.4, 1.5, 2.9), V(0, 1.1, -0.4), 0.42, 4, 0.8); const rim = spot(scene, '#7fb0ff', 40, V(-2.6, 2.4, -3.6), V(0, 1.1, -0.4), 0.42, 3, 0.7, 1024);
  const f = figure('#35556e', {kufi: true}); f.g.position.set(0, 0, -0.4); scene.add(f.g);
  const fob = group(rbox(0.035, 0.07, 0.014, 0.006, std('#111318', 0.3)), limb(V(0, -0.03, 0.01), V(0.01, -0.11, 0.01), 0.006, 0.005, std('#d7dbe2', 0.2, {metalness: 1}))); fob.position.set(0.045, -0.68, 0.1); f.arms[1].add(fob);
  const shade = figure('#0a0c10', {kufi: false, pants: '#08090c', skin: '#0a0c10'}); shade.g.position.set(1.02, 0, -8.6); scene.add(shade.g); // never lit from the front: an outline only
  const d = dust('gr', 160, [4, 2.6, 7], V(0, 1.4, -1), '#cfe0ff', 0.014); scene.add(d.p);
  // gold cover: one side at a time
  const gold = '#ffb648', at = V(0, 0, -0.4); const cover: {o: THREE.Object3D; line: number; max: number}[] = [];
  const sheet = (x: number, z: number, ry: number, line: number) => { const s = lightSheet(gold, line === 2 ? 1.7 : 1.5, 2.3); s.position.set(at.x + x, 1.15, at.z + z); s.rotation.y = ry; scene.add(s); cover.push({o: s, line, max: 0.5}); const b = new THREE.Mesh(new THREE.BoxGeometry(line === 2 ? 1.7 : 1.5, 0.02, 0.03), new THREE.MeshBasicMaterial({color: new THREE.Color(gold).multiplyScalar(2.2), transparent: true, opacity: 0, fog: false})); b.position.set(at.x + x, 0.012, at.z + z); b.rotation.y = ry; scene.add(b); cover.push({o: b, line, max: 1}); };
  const post = (x: number, z: number) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 2.3, 10), new THREE.MeshBasicMaterial({color: new THREE.Color(gold).multiplyScalar(1.8), transparent: true, opacity: 0, fog: false})); b.position.set(at.x + x, 1.15, at.z + z); scene.add(b); cover.push({o: b, line: 1, max: 0.85}); };
  if (o.view === 'teach' || o.view === 'snap') { [[-0.75, 0.85], [0.75, 0.85], [-0.75, -0.85], [0.75, -0.85]].forEach(([x, z]) => post(x, z)); sheet(0, 0.85, 0, 1); sheet(0, -0.85, 0, 1); sheet(0.75, 0, Math.PI / 2, 2); sheet(-0.75, 0, Math.PI / 2, 2);
    const cano = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.7), new THREE.MeshBasicMaterial({color: gold, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false})); cano.rotation.x = Math.PI / 2; cano.position.set(0, 2.3, -0.4); scene.add(cano); cover.push({o: cano, line: 3, max: 0.6});
    for (const [w, d, x, z] of [[1.5, 0.03, 0, 0.85], [1.5, 0.03, 0, -0.85], [0.03, 1.7, 0.75, 0], [0.03, 1.7, -0.75, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, d), new THREE.MeshBasicMaterial({color: new THREE.Color(gold).multiplyScalar(2.2), transparent: true, opacity: 0, fog: false})); b.position.set(x, 2.3, -0.4 + z); scene.add(b); cover.push({o: b, line: 3, max: 1}); }
    const disc = glowSprite(gold, 1, 0); const dm = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0), new THREE.MeshBasicMaterial({map: disc.material.map, color: gold, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false})); dm.rotation.x = -Math.PI / 2; dm.position.set(0, 0.01, -0.4); scene.add(dm); cover.push({o: dm, line: 4, max: 0.95});
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.012, 10, 90), new THREE.MeshBasicMaterial({color: new THREE.Color(gold).multiplyScalar(2.2), transparent: true, opacity: 0, fog: false})); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.015, -0.4); scene.add(ring); cover.push({o: ring, line: 4, max: 1}); }
  const gFront = spot(scene, gold, 0, V(0.5, 1.3, 2.4), V(0, 1, -0.4), 0.4, 4, 0.8, 1024), gSide = new THREE.PointLight(gold, 0, 5, 2), gTop = spot(scene, gold, 0, V(0, 2.7, -0.38), V(0, 0, -0.4), 0.5, 3, 0.8, 1024), gLow = new THREE.PointLight(gold, 0, 5, 2); gSide.position.set(1.1, 1.0, -0.1); gLow.position.set(0, 0.14, 0.15); scene.add(gSide, gLow);
  const update = (t: number) => {
    d.update(t); const n = o.view === 'teach' ? o.n : o.view === 'snap' ? 4 : 0;
    const calm = o.view === 'teach' || o.view === 'apply' || o.view === 'snap';
    const fk = calm ? 1 : flick(t, [[0.55, 0.72], [1.35, 1.75], [2.5, 2.66]], 0.18); tubes[0].m.emissiveIntensity = 2.2 * fk; tubes[0].l.intensity = tubes[0].p * fk * (calm ? 0.45 : 1);
    const vis = (line: number) => (o.view === 'snap' ? sm(t, 0.1 + line * 0.12, 0.7 + line * 0.12) * (0.75 + 0.1 * Math.sin(t * 3)) : line < n ? 1 : line === n ? sm(t, 0, 0.55) : 0);
    cover.forEach((c, i) => op(c.o, c.max * vis(c.line) * (0.94 + 0.06 * Math.sin(t * 2.6 + i)))); gFront.intensity = 13 * vis(1) * (n ? 1 : 0); gSide.intensity = 1.5 * vis(2) * (n ? 1 : 0); gTop.intensity = 3.2 * vis(3) * (n ? 1 : 0); gLow.intensity = 2.2 * vis(4) * (n ? 1 : 0);
    warm.intensity = n ? 9 : 26; rim.intensity = 34;
    if (o.view === 'hook') { f.g.position.z = -1.0 + t * 0.62; f.walk(t); shade.walk(t * 0.8 + 1); shade.g.position.z = -8.6 + t * 0.5; const k = sm(t, 0.2, 1.4); camera.position.set(-0.28 + t * 0.05, 1.2, f.g.position.z + 2.9 + k * 1.1); camera.lookAt(0.1, 1.5 + 0.1 * k, f.g.position.z); }
    else if (o.view === 'empty') { f.g.visible = shade.g.visible = false; camera.position.set(-0.6 + t * 0.15, 0.75, 3.6 - t * 0.7); camera.lookAt(0.2, 1.35, -6); }
    else if (o.view === 'steps') { f.g.visible = false; shade.g.position.set(0.62, 0, -5.0 + t * 0.8); shade.walk(t * 0.95); camera.position.set(-0.25, 0.28, 2.0); camera.lookAt(0.55, 1.0, -3.4); warm.intensity = 3; }
    else if (o.view === 'apply') { shade.g.visible = false; f.g.position.set(-0.75 + t * 0.1, 0, 0.1 - t * 0.35); f.g.rotation.y = Math.PI - 0.35; f.walk(t, 0.8); camera.position.set(-0.5 + t * 0.12, 1.7, 5.4); camera.lookAt(0.05, 0.75, -1.8); warm.intensity = 46; warm.position.set(0.5, 2.7, -2.0); warm.target.position.set(0.4, 0, -2.9); rim.target.position.set(0.5, 0.5, -2.4); rim.position.set(-2.4, 2.5, 1.2); warm.angle = 0.75; }
    else { shade.g.visible = false; f.walk(t, 0); f.head.rotation.x = 0.1; f.arms.forEach((a, i) => { a.rotation.x = -0.12; a.rotation.z = i ? 0.03 : -0.03; }); const v = o.view === 'teach' ? o.n : 0; const ang = [0.1, 0.4, -0.2, -0.4, 0.22][v] + t * 0.035; const y = [1.5, 1.75, 1.6, 0.85, 2.35][v]; const R = o.view === 'snap' ? 4.3 : 4.9; camera.position.set(Math.sin(ang) * R, y, -0.4 + Math.cos(ang) * R); camera.lookAt(0, o.view === 'snap' ? 1.15 : 1.62, -0.4); }
  };
  return {scene, camera, update};
};
// close on the tube that keeps cutting out
const tube = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#030508'); const camera = new THREE.PerspectiveCamera(36, 9 / 16, 0.05, 20);
  const cn = noiseTex('gc', [6, 30, 120, 256], 2); const ceil = mesh(new THREE.PlaneGeometry(8, 8), std('#6d7680', 0.88, {bumpMap: cn, bumpScale: 2}), V(0, 1, 0)); ceil.rotation.x = Math.PI / 2; scene.add(ceil);
  scene.add(limb(V(-0.75, 0.86, -3), V(-0.75, 0.86, 3), 0.07, 0.07, std('#7c3326', 0.45, {metalness: 0.5})), limb(V(-0.95, 0.9, -3), V(-0.95, 0.9, 3), 0.035, 0.035, std('#9aa2ab', 0.35, {metalness: 0.8})), mesh(new THREE.BoxGeometry(6, 0.3, 0.35), std('#6d7680', 0.88, {bumpMap: cn}), V(0, 0.9, -1.5)));
  const m = new THREE.MeshStandardMaterial({color: '#dfe9ff', emissive: '#cfe2ff', emissiveIntensity: 1.7}); scene.add(mesh(new THREE.BoxGeometry(0.36, 0.1, 1.7), std('#59616a', 0.4, {metalness: 0.6}), V(0.1, 0.9, 0))); for (const x of [0.02, 0.18]) scene.add(limb(V(x, 0.81, -0.74), V(x, 0.81, 0.74), 0.026, 0.026, m));
  const p = new THREE.PointLight('#c4dcff', 0.7, 6, 2); p.position.set(0.1, 0.6, 0); p.castShadow = true; p.shadow.mapSize.set(1024, 1024); p.shadow.bias = -0.002; scene.add(p); spot(scene, '#ff8a4a', 5, V(2, -1, 2), V(0, 1, 0), 0.6, 4, 1, 1024); const h = glowSprite('#a9caff', 2.2, 0.3); h.position.set(0.1, 0.75, 0); scene.add(h);
  const update = (t: number) => { const k = flick(t, [[0.28, 0.42], [0.86, 1.3]], 0.08); m.emissiveIntensity = 1.7 * k; p.intensity = 0.7 * k; op(h, 0.3 * k); camera.position.set(-0.5 + t * 0.06, -0.75, 1.9 - t * 0.12); camera.lookAt(0.05, 0.7, 0); };
  return {scene, camera, update};
};
// keys gripped in a fist
const keys = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#04060a'); scene.fog = new THREE.FogExp2('#0a121c', 0.2); const camera = new THREE.PerspectiveCamera(30, 9 / 16, 0.02, 20);
  const skin = std('#a9836a', 0.55, {bumpMap: noiseTex('sk', [120, 256], 2), bumpScale: 0.25}), cloth = std('#35556e', 0.88, {bumpMap: noiseTex('fn', [128, 256], 3), bumpScale: 0.8}), steel = std('#d9dde4', 0.2, {metalness: 1});
  const h = new THREE.Group(); const palm = mesh(new THREE.SphereGeometry(0.05, 36, 26), skin, V(0, 0, 0)); palm.scale.set(0.72, 1.0, 0.95); h.add(palm, limb(V(0, 0.045, 0), V(0, 0.11, -0.01), 0.032, 0.034, skin), limb(V(0, 0.1, -0.01), V(0.01, 0.42, -0.05), 0.047, 0.066, cloth));
  for (let i = 0; i < 4; i++) { const y = 0.026 - i * 0.021; h.add(limb(V(-0.028, y, 0.02), V(-0.022, y - 0.002, 0.056), 0.0125, 0.012, skin), limb(V(-0.022, y - 0.002, 0.056), V(0.022, y - 0.004, 0.052), 0.012, 0.011, skin)); } h.add(limb(V(0.03, 0.02, 0.02), V(0.004, 0.03, 0.064), 0.0125, 0.0115, skin));
  const ring = mesh(new THREE.TorusGeometry(0.024, 0.0025, 10, 40), steel, V(0.004, -0.074, 0.03)); h.add(ring); const hang: THREE.Group[] = [];
  const key = (a: number, m: THREE.Material) => { const k = group(mesh(new THREE.TorusGeometry(0.012, 0.004, 10, 28), m, V(0, -0.014, 0)), rbox(0.006, 0.05, 0.003, 0.001, m, V(0, -0.05, 0)), rbox(0.007, 0.006, 0.003, 0.001, m, V(0.005, -0.062, 0)), rbox(0.007, 0.005, 0.003, 0.001, m, V(0.005, -0.071, 0))); k.position.set(0.004 + a * 0.02, -0.096, 0.03); k.rotation.z = a; h.add(k); hang.push(k); }; key(-0.45, steel); key(0.12, std('#d0a24a', 0.25, {metalness: 1}));
  const fob = group(rbox(0.034, 0.066, 0.014, 0.007, std('#121419', 0.35, {clearcoat: 0.6})), rbox(0.014, 0.01, 0.003, 0.001, std('#3b4048', 0.5), V(0, 0.012, 0.008)), rbox(0.014, 0.01, 0.003, 0.001, std('#b03026', 0.5), V(0, -0.008, 0.008))); fob.position.set(0.04, -0.128, 0.032); fob.rotation.z = 0.45; h.add(fob); hang.push(fob); scene.add(h);
  const c = car('#27466e'); c.position.set(0.9, -1.2, -3.2); c.rotation.y = 0.5; scene.add(c); scene.add(mesh(new THREE.PlaneGeometry(12, 8), std('#56606b', 0.9, {bumpMap: noiseTex('gc', [6, 30, 120, 256], 4)}), V(0, 0, -5), false));
  spot(scene, '#bcd4ff', 3.4, V(-0.7, 1.0, 0.5), V(0, -0.02, 0), 0.4, 3, 0.6); spot(scene, '#ffa257', 2.1, V(0.9, 0.15, 0.8), V(0, -0.04, 0), 0.35, 4, 0.8); spot(scene, '#8fb4ff', 2.6, V(0.35, 0.5, -0.8), V(0, 0, 0), 0.4, 3, 0.8, 1024); spot(scene, '#9fc0ff', 40, V(-1, 3, -1.2), V(0.6, -1, -4), 0.6, 3, 0.8, 1024);
  const update = (t: number) => { const s = Math.sin(t * 19) * 0.012 + Math.sin(t * 27) * 0.008; h.rotation.set(0.1, -0.32 + t * 0.05, 0.08 + s); hang.forEach((k, i) => { k.rotation.x = Math.sin(t * 11 + i * 2) * 0.14; }); camera.position.set(0, -0.06, 1.0 - t * 0.04); camera.lookAt(0, -0.105, 0); };
  return {scene, camera, update};
};
// a front window: morning sun or evening dusk, dua book and mug on the sill
export const sill = (evening: boolean) => (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#06070b'); const camera = new THREE.PerspectiveCamera(34, 9 / 16, 0.05, 30);
  const sky = canvasTex(64, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512); (evening ? [[0, '#0e1a3a'], [0.5, '#3b2f5e'], [0.8, '#c7603e'], [1, '#ffae5a']] : [[0, '#6fa3d8'], [0.55, '#f3c892'], [0.8, '#ffdf9e'], [1, '#fff0c4']]).forEach(([a, b]) => g.addColorStop(Number(a), String(b))); c.fillStyle = g; c.fillRect(0, 0, 64, 512); });
  scene.add(mesh(new THREE.PlaneGeometry(12, 8), new THREE.MeshBasicMaterial({map: sky, color: new THREE.Color(evening ? 0.75 : 1.0, evening ? 0.75 : 1.0, evening ? 0.75 : 1.0)}), V(0, 2.1, -7), false));
  const hill = (x: number, y: number, s: number, c: string) => { const m = mesh(new THREE.SphereGeometry(s, 40, 20), new THREE.MeshBasicMaterial({color: c}), V(x, y, -6), false); m.scale.y = 0.35; scene.add(m); }; hill(-1.6, 0.2, 2.2, evening ? '#141826' : '#7b8a6a'); hill(1.6, 0.1, 2.4, evening ? '#10131f' : '#66785a');
  const sun = glowSprite(evening ? '#ff8a3c' : '#ffe6a8', evening ? 1.8 : 2.6, 0.9); sun.position.set(0.35, evening ? 1.15 : 1.75, -5.5); scene.add(sun);
  const frame = std('#e2dccf', 0.6), wall = std('#8b8578', 0.92, {bumpMap: noiseTex('pl', [8, 40, 180], 3), bumpScale: 1}); const W = 1.3, H = 2.0;
  scene.add(mesh(new THREE.BoxGeometry(3, 4, 0.2), wall, V(-W / 2 - 1.5, 1.6, 0)), mesh(new THREE.BoxGeometry(3, 4, 0.2), wall, V(W / 2 + 1.5, 1.6, 0)), mesh(new THREE.BoxGeometry(W, 1.0, 0.2), wall, V(0, 0.2, 0)), mesh(new THREE.BoxGeometry(W, 2, 0.2), wall, V(0, 0.7 + H + 1, 0)));
  for (const [w, h, x, y] of [[0.06, H, -W / 2, 0.7 + H / 2], [0.06, H, W / 2, 0.7 + H / 2], [W, 0.06, 0, 0.7 + H], [0.035, H, 0, 0.7 + H / 2], [W, 0.035, 0, 0.7 + H / 2]]) scene.add(rbox(w, h, 0.1, 0.01, frame, V(x, y, 0)));
  scene.add(rbox(W + 0.3, 0.05, 0.5, 0.015, frame, V(0, 0.7, 0.2)));
  const mug = group(mesh(new THREE.CylinderGeometry(0.06, 0.054, 0.13, 40), std('#2f6b52', 0.25, {clearcoat: 1}), V(0, 0.065, 0)), mesh(new THREE.TorusGeometry(0.036, 0.01, 12, 28), std('#2f6b52', 0.25, {clearcoat: 1}), V(0.07, 0.07, 0))); mug.position.set(0.32, 0.725, 0.26); const book = group(rbox(0.3, 0.05, 0.21, 0.008, std('#1f4c3c', 0.5)), rbox(0.285, 0.034, 0.2, 0.004, std('#efe6d0', 0.9), V(0.012, 0, 0.006)), rbox(0.1, 0.004, 0.07, 0.001, std('#d4a73a', 0.3, {metalness: 1}), V(0, 0.026, 0))); book.position.set(-0.2, 0.75, 0.28); book.rotation.y = 0.35; scene.add(mug, book);
  spot(scene, evening ? '#ff8a45' : '#ffd08a', evening ? 60 : 150, V(0.9, 2.9, -3.4), V(-0.1, 0.8, 0.5), 0.4, 3, 0.5); const fill = new THREE.PointLight(evening ? '#6a86d8' : '#9fb8e8', evening ? 1.2 : 1.8, 6, 2); fill.position.set(-0.8, 1.6, 2); scene.add(fill);
  if (evening) { const l = new THREE.PointLight('#ffa04a', 1.4, 4, 2); l.position.set(-0.9, 1.6, 1); scene.add(l); }
  const d = dust('sl', 90, [1.4, 1.8, 1], V(0, 1.4, 0.6), '#ffe2b0', 0.01); scene.add(d.p);
  const update = (t: number) => { d.update(t); camera.position.set(-0.35 + t * 0.12, 1.35, 3.3 - t * 0.14); camera.lookAt(0, 1.3, 0); };
  return {scene, camera, update};
};

const k = clockOf('walk'); const L: Look = {exposure: 1.1, bloom: 0.28, contrast: 0.42}, G: Look = {exposure: 1.1, bloom: 0.38, contrast: 0.42};
export const walk: CineConfig = {
  audio: 'audio/dua-walk.mp3', duration: k.e(18) + 0.35, ready: true, hookEnd: k.s(2),
  title: <Title a="WALKING TO YOUR" b="CAR ALONE?" size={104} sub="SAY THIS DUA" />,
  shots: [
    [0, garage({view: 'hook'}), L], [k.s(2), garage({view: 'empty'}), L], [k.s(3), tube, L], [k.s(4), garage({view: 'steps'}), L], [k.s(5), keys, L], [k.s(6), garage({view: 'snap'}), G],
    [k.s(9), garage({view: 'teach', n: 0}), G], [k.s(10), garage({view: 'teach', n: 1}), G], [k.s(11), garage({view: 'teach', n: 2}), G], [k.s(12), garage({view: 'teach', n: 3}), G], [k.s(13), garage({view: 'teach', n: 4}), G],
    [k.s(14), sill(false), {exposure: 1, bloom: 0.25, contrast: 0.35}], [k.s(15), sill(true), {exposure: 1.05, bloom: 0.3, contrast: 0.4}], [k.s(16), garage({view: 'apply'}), L],
  ],
  words: [[k.s(2), k.s(3), 'EMPTY'], [k.s(3), k.s(4), 'FLICKERING'], [k.s(4), k.s(5), 'FOOTSTEPS'], [k.s(5), k.s(6), 'KEYS OUT'], [k.s(6), k.s(7), 'EVERY SIDE OF YOU', 'gold'], [k.s(9), k.s(10), 'LINE BY LINE', 'gold'], [k.s(14), k.s(15), 'EVERY MORNING', 'tick'], [k.s(15), k.s(16), 'EVERY EVENING', 'tick'], [k.s(16), k.s(17), 'PARK UNDER A LIGHT', 'tick']],
  proof: {at: k.s(7), end: k.s(9), source: 'IBN UMAR · ABU DAWUD 5074', text: 'The Prophet ﷺ never left these words, morning or evening', gold: 'morning or evening', size: 56},
  lines: [
    {ar: duas.walk[0], tr: 'Allāhumma-ḥfaẓnī min bayni yadayya wa min khalfī', en: 'O Allah, protect me from in front of me and from behind me', at: k.s(10)},
    {ar: duas.walk[1], tr: 'wa ʿan yamīnī wa ʿan shimālī', en: 'From my right and from my left', at: k.s(11)},
    {ar: duas.walk[2], tr: 'wa min fawqī', en: 'And from above me', at: k.s(12)},
    {ar: duas.walk[3], tr: 'wa aʿūdhu bi ʿaẓamatika an ughtāla min taḥtī', en: 'And I seek refuge in Your greatness from being taken from beneath me', at: k.s(13)},
  ],
  linesEnd: k.s(14), cta: k.s(17), endCard: k.mid(17, 0.62), loop: k.s(18),
  phone: {refKey: '13:11', range: [7, 10], tr: 'who protect him by the decree of Allah', label: "SURAH AR-RA'D · 13:11"},
};
