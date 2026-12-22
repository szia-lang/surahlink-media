import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, random} from 'remotion';
import * as THREE from 'three';
import {nunito} from '../fx/scenes';
import {Shot, Shot3D} from './engine';
import {V, sm, std, mesh, rbox, group, limb, spot, glowSprite, dust, canvasTex, noiseTex, woodTex, billTex, paper, house, briefcase, clock, phone, callScreen} from './kit';

// CINE look test (Dec 22): the first 5 seconds of DuaHayy rebuilt as lit 3D sets.

// 1. Night bedroom: a faceless figure on the edge of the bed, head in hands, their whole life whirling around them in the lamp light.
const bedroom = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#05070d'); scene.fog = new THREE.FogExp2('#0a1020', 0.05);
  const camera = new THREE.PerspectiveCamera(33, 9 / 16, 0.05, 40);
  const fine = noiseTex('fn', [128, 256], 3); const plaster = noiseTex('pl', [8, 40, 180], 3), weave = noiseTex('wv', [6, 14, 256], 2);
  // set
  scene.add(mesh(new THREE.PlaneGeometry(9, 6), std('#6d7688', 0.92, {bumpMap: plaster, bumpScale: 1.2}), V(0, 3, -1.45), false));
  const fl = woodTex('fl', [104, 64, 38], 8, 2); const floor = mesh(new THREE.PlaneGeometry(9, 9), std('#ffffff', 0.38, {map: fl, bumpMap: fl, bumpScale: 0.6}), V(0, 0, 2), false); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  scene.add(rbox(9, 0.16, 0.04, 0.012, std('#8c93a0', 0.6), V(0, 0.08, -1.43)));
  // bed
  scene.add(rbox(3.4, 0.24, 1.5, 0.03, std('#3b2215', 0.5), V(0, 0.18, -0.55)), rbox(3.3, 0.26, 1.46, 0.09, std('#c9c6c2', 0.9, {bumpMap: weave, bumpScale: 1}), V(0, 0.4, -0.55)));
  const bg = new THREE.PlaneGeometry(3.36, 1.72, 160, 90); const bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const x = bp.getX(i), y = bp.getY(i); const over = Math.max(0, -y - 0.72);
    const fold = Math.sin(x * 9 + Math.sin(y * 5) * 1.3) * 0.012 + Math.sin(x * 4.3 - y * 6) * 0.016 + Math.sin(x * 21 + y * 3) * 0.004;
    const dip = -0.028 * Math.exp(-((x * x) / 0.12 + ((y + 0.6) ** 2) / 0.1));
    bp.setXYZ(i, x, -0.55 + Math.min(0.77 + over * 0.12 + fold * (over > 0 ? 2 : 0), -y) , 0.57 + fold + dip - over * 0.95);
  }
  // plane is authored as x / depth / height: swap into world space
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), d = bp.getY(i), h = bp.getZ(i); bp.setXYZ(i, x, h, d); }
  bg.computeVertexNormals();
  scene.add(mesh(bg, std('#31486e', 0.95, {side: THREE.DoubleSide, bumpMap: weave, bumpScale: 1.4, sheen: 0.6, sheenColor: new THREE.Color('#7f9ed0'), sheenRoughness: 0.5})));
  const pil = mesh(new THREE.SphereGeometry(1, 40, 24), std('#d8d6d4', 0.95, {bumpMap: weave, bumpScale: 1}), V(-1.05, 0.66, -0.85)); pil.scale.set(0.36, 0.12, 0.24); pil.rotation.set(0.3, 0.2, 0.1); scene.add(pil);
  // nightstand + practical lamp
  const lampX = 0.86;
  const shadeMat = new THREE.MeshStandardMaterial({color: '#ffdca8', emissive: '#ff9d45', emissiveIntensity: 1.5, side: THREE.DoubleSide, roughness: 1});
  const shade = mesh(new THREE.CylinderGeometry(0.11, 0.19, 0.24, 48, 1, true), shadeMat, V(lampX, 1.18, -1.08), false);
  scene.add(shade, limb(V(lampX, 0.72, -1.08), V(lampX, 0.95, -1.08), 0.07, 0.028, std('#1f4c49', 0.2, {clearcoat: 1})), mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2), std('#c99a48', 0.3, {metalness: 1}), V(lampX, 1.03, -1.08)));
  const halo = glowSprite('#ff9a45', 1.4, 0.16); halo.position.set(lampX, 1.18, -0.95); scene.add(halo);
  const lampGlow = new THREE.PointLight('#ff9b4a', 1.5, 5, 2); lampGlow.position.set(lampX, 1.2, -1.0); scene.add(lampGlow);
  // framed picture (a plain crescent print)
  const print = canvasTex(400, 520, (c) => { c.fillStyle = '#17324a'; c.fillRect(0, 0, 400, 520); c.fillStyle = '#e8c877'; c.beginPath(); c.arc(200, 240, 90, 0, 7); c.fill(); c.fillStyle = '#17324a'; c.beginPath(); c.arc(236, 222, 78, 0, 7); c.fill(); });
  scene.add(rbox(0.42, 0.54, 0.03, 0.008, std('#2c1a10', 0.45), V(-0.72, 1.72, -1.43)), mesh(new THREE.PlaneGeometry(0.35, 0.47), std('#fff', 0.5, {map: print}), V(-0.72, 1.72, -1.412), false));

  // the figure
  const cloth = std('#2f7a55', 0.88, {bumpMap: fine, bumpScale: 0.7, sheen: 0.7, sheenColor: new THREE.Color('#8fe0b4'), sheenRoughness: 0.45});
  const pants = std('#23262f', 0.9, {bumpMap: fine, bumpScale: 0.6}), skin = std('#a9836a', 0.55, {sheen: 0.3, sheenColor: new THREE.Color('#ff9a70')}), cap = std('#efeae0', 0.85, {bumpMap: fine, bumpScale: 0.6});
  const man = new THREE.Group();
  const torso = limb(V(0, 0.68, 0.02), V(0, 1.0, 0.2), 0.205, 0.2, cloth); torso.scale.set(1.18, 1, 0.92);
  const hem = mesh(new THREE.TorusGeometry(0.19, 0.03, 14, 40), cloth, V(0, 0.61, 0.0)); hem.rotation.x = Math.PI / 2; hem.scale.set(1.18, 0.95, 1);
  const hood = mesh(new THREE.TorusGeometry(0.115, 0.05, 18, 40), cloth, V(0, 1.12, 0.2)); hood.rotation.x = 1.0; hood.scale.set(1.15, 1, 1);
  const headG = new THREE.Group(); headG.position.set(0, 1.225, 0.4); headG.rotation.x = 0.74;
  const head = mesh(new THREE.SphereGeometry(0.142, 48, 36), skin); head.scale.set(0.94, 1.1, 1);
  const hair = mesh(new THREE.SphereGeometry(0.15, 48, 30, 0, Math.PI * 2, 0, Math.PI * 0.6), std('#17120f', 0.75, {bumpMap: fine, bumpScale: 1.5}), V(0, 0.006, -0.012)); hair.rotation.x = -0.42; hair.scale.set(0.96, 1.08, 1);
  // kufi: short wall, soft shoulder, flat crown, stitched rows
  const prof = [[0.147, 0], [0.151, 0.012], [0.149, 0.055], [0.143, 0.078], [0.126, 0.092], [0.08, 0.101], [0.0001, 0.104]].map(([x, y]) => new THREE.Vector2(x, y));
  const kufi = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 64), cap, V(0, 0.072, -0.024));
  const band = new THREE.Group(); [0.014, 0.034, 0.054].forEach((y) => { const q = mesh(new THREE.TorusGeometry(0.1505 - y * 0.03, 0.0028, 8, 72), cap, V(0, 0.072 + y, -0.024)); q.rotation.x = Math.PI / 2; band.add(q); });
  kufi.scale.set(0.97, 1, 1);
  headG.add(head, hair, kufi, band);
  man.add(torso, hem, hood, headG, limb(V(0, 1.05, 0.22), V(0, 1.16, 0.33), 0.066, 0.06, skin));
  for (const s of [-1, 1]) {
    const sh = V(0.215 * s, 1.03, 0.2), el = V(0.225 * s, 0.735, 0.47), ha = V(0.165 * s, 1.1, 0.475);
    const hip = V(0.11 * s, 0.6, 0.06), kn = V(0.2 * s, 0.6, 0.5), an = V(0.19 * s, 0.13, 0.47);
    man.add(limb(sh, el, 0.084, 0.058, cloth), limb(el, el.clone().lerp(ha, 0.8), 0.058, 0.043, cloth), limb(el.clone().lerp(ha, 0.8), ha, 0.036, 0.038, skin));
    // fingers fan over the temples and into the hair
    const on = (az: number, elv: number, R: number) => V(0, 1.225, 0.4).add(V(Math.sin(az) * Math.cos(elv) * s, Math.sin(elv) * 1.04, Math.cos(az) * Math.cos(elv)).multiplyScalar(R));
    const palm = on(1.2, -0.3, 0.165); man.add(limb(ha, palm, 0.034, 0.036, skin));
    for (let f = 0; f < 4; f++) { const az = 0.62 + f * 0.27, mid = on(az + 0.12, 0.12, 0.172), tip = on(az, 0.5 - Math.abs(f - 1.2) * 0.05, 0.158); man.add(limb(on(1.0 + f * 0.13, -0.18, 0.166), mid, 0.0165, 0.0145, skin), limb(mid, tip, 0.0145, 0.0115, skin)); }
    man.add(limb(hip, kn, 0.118, 0.088, pants), limb(kn, an, 0.086, 0.06, pants), limb(V(0.19 * s, 0.05, 0.44), V(0.215 * s, 0.042, 0.62), 0.056, 0.05, std('#d9d4cb', 0.8)));
  }
  man.position.y = 0.0; scene.add(man);

  // the whirl
  type Item = {o: THREE.Object3D; a: number; r: number; y: number; s: number; w: [number, number, number]};
  const items: Item[] = [];
  const put = (o: THREE.Object3D, a: number, r: number, y: number, s = 1, w: [number, number, number] = [0.6, 1, 0.5]) => { o.scale.setScalar(s); scene.add(o); items.push({o, a, r, y, s, w}); };
  const hs = house(); const hl = new THREE.PointLight('#ff9a3c', 0.06, 1.4, 2); hl.position.set(0, 0.1, 0.2); hs.add(hl);
  put(hs, 2.55, 0.66, 1.42, 1.15, [0.18, 0.35, 0.2]);
  put(briefcase(), 0.62, 0.66, 1.0, 0.95, [0.3, 0.5, 0.35]);
  put(clock(), 5.6, 0.72, 1.5, 1.15, [0.3, 0.4, 0.4]);
  const ph = phone(callScreen, 0.9); const pl = new THREE.PointLight('#7fb0ff', 0.12, 1.4, 2); pl.position.set(0, -0.3, 0.12); ph.add(pl);
  put(ph, 1.75, 0.6, 0.62, 0.95, [0.25, 0.3, 0.3]);
  for (let i = 0; i < 8; i++) put(paper(billTex(i), 0.21, 0.28, 0.32), i * 0.82 + 0.25, 0.56 + random('br' + i) * 0.36, 0.72 + ((i * 0.37) % 1) * 1.1, 1, [1.1, 0.9, 1.3]);

  // light: warm lamp key from the right, moonlight through blinds from the left, cold rim from behind
  const key = spot(scene, '#ffa85a', 17, V(1.75, 1.05, 1.65), V(-0.12, 1.1, -0.1), 0.62, 4.5, 0.8);
  const moon = spot(scene, '#7aa4ff', 64, V(-3.0, 3.1, 1.9), V(0.2, 1.05, -1.0), 0.42, 2.2, 0.25);
  // window gobo: opening with a mullion and venetian blinds, so the moonlight lands as a real window shape
  const win = new THREE.Group(); win.position.copy(moon.position).lerp(moon.target.position, 0.36); win.lookAt(moon.position); scene.add(win);
  const block = (w: number, h: number, x: number, y: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.012), new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: false})); b.position.set(x, y, 0); b.castShadow = true; win.add(b); };
  block(1.2, 3, -0.92, 0); block(1.2, 3, 0.92, 0); block(3, 1.2, 0, 1.02); block(3, 1.2, 0, -1.02); block(0.035, 1, 0, 0);
  for (let i = 0; i < 16; i++) block(1, 0.024, 0, -0.42 + i * 0.056);
  const rim = spot(scene, '#8fb4ff', 15, V(-1.25, 2.35, -1.25), V(0, 1.05, 0.3), 0.55, 3, 0.7, 1024);
  const fill = new THREE.PointLight('#7f8fc0', 1.5, 6, 2); fill.position.set(-0.3, 1.2, 2.4); scene.add(fill);
  // visible shafts of moonlight
  const shaftTex = canvasTex(256, 256, (c) => { for (let y = 0; y < 256; y++) { const st = 0.35 + 0.65 * Math.max(0, Math.sin((y / 256) * Math.PI * 9)); const e = Math.sin((y / 255) * Math.PI); const g = c.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, `rgba(255,255,255,${0.9 * st * e})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, y, 256, 1); } });
  const shafts = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.5), new THREE.MeshBasicMaterial({map: shaftTex, color: '#6f98ff', transparent: true, opacity: 0.075, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide})); m.position.set(-0.75, 1.95, -0.5 + i * 0.45); m.rotation.z = -0.62; scene.add(m); return m; });
  const d = dust('bd', 170, [2.4, 2.4, 2], V(0, 1.4, 0.3), '#ffd9a8', 0.013); scene.add(d.p);

  const update = (t: number) => {
    const spin = t * 1.75 + 0.5 * sm(t, 0, 1);
    items.forEach(({o, a, r, y, w}, i) => {
      const q = a + spin * (1 + (i % 3) * 0.06);
      o.position.set(Math.cos(q) * r, y + Math.sin(t * 2.1 + i * 1.7) * 0.06 - (i > 3 ? 0.62 * Math.max(0, Math.sin(q)) * Math.max(0, Math.min(1, y - 0.6)) : 0), 0.22 + Math.sin(q) * r * 0.86);
      o.rotation.set(Math.sin(t * w[0] * 2 + i) * 0.5 * w[0] + (i > 3 ? t * w[0] : 0), (i > 3 ? q * w[1] : Math.sin(t * 1.3 + i) * 0.5), Math.sin(t * w[2] * 2.4 + i * 2) * 0.45);
    });
    headG.rotation.z = Math.sin(t * 2.2) * 0.035; man.rotation.x = Math.sin(t * 1.6) * 0.008;
    const fl2 = 1 + Math.sin(t * 23) * 0.02 + Math.sin(t * 7.3) * 0.025; key.intensity = 17 * fl2; shadeMat.emissiveIntensity = 1.5 * fl2;
    shafts.forEach((m, i) => { (m.material as THREE.MeshBasicMaterial).opacity = 0.075 + Math.sin(t * 0.9 + i) * 0.012; });
    d.update(t);
    const k = sm(t, 0.25, 1.15); const push = t * 0.055; const dist = 2.75 + (4.25 - 2.75) * k - push; const ang = -0.2 + t * 0.075;
    const look = V(0, 1.4 + 0.02 * k, 0.1);
    camera.position.set(Math.sin(ang) * dist, 1.42 + 0.12 * k + Math.sin(t * 1.1) * 0.01, 0.1 + Math.cos(ang) * dist);
    camera.lookAt(look);
  };
  return {scene, camera, update};
};

// 2. BILLS: envelopes and past-due notices land under one hard desk lamp.
const desk = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#040507');
  const camera = new THREE.PerspectiveCamera(34, 9 / 16, 0.05, 20);
  const wt = woodTex('dk', [116, 66, 36], 1, 1); const top = mesh(new THREE.PlaneGeometry(4, 4), std('#ffffff', 0.32, {map: wt, bumpMap: wt, bumpScale: 0.8, clearcoat: 0.35, clearcoatRoughness: 0.35}), undefined, false); top.rotation.x = -Math.PI / 2; scene.add(top);
  const past = canvasTex(600, 800, (c) => {
    c.fillStyle = '#f5eddc'; c.fillRect(0, 0, 600, 800); c.fillStyle = '#2a2622'; c.font = '900 58px Nunito, sans-serif'; c.fillText('FINAL NOTICE', 40, 92); c.fillRect(40, 118, 520, 6);
    c.fillStyle = '#aaa294'; for (let i = 0; i < 6; i++) c.fillRect(40, 170 + i * 44, 300 + random('pp' + i) * 200, 13);
    c.fillStyle = '#26221c'; c.font = '900 36px Nunito, sans-serif'; c.fillText('AMOUNT DUE', 40, 640); c.font = '900 100px Nunito, sans-serif'; c.fillText('$2,406.17', 40, 742);
    c.save(); c.translate(300, 480); c.rotate(-0.2); c.strokeStyle = c.fillStyle = 'rgba(196,28,22,.92)'; c.lineWidth = 13; c.strokeRect(-245, -72, 490, 144); c.font = '900 84px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('PAST DUE', 0, 30); c.restore();
  });
  const sheets = Array.from({length: 7}, (_, i) => { const p = paper(i === 6 ? past : billTex(i), 0.42, 0.56, i === 6 ? 0.012 : 0.016); scene.add(p); return p; });
  // mug, pen, calculator edges catching the light
  const mug = group(mesh(new THREE.CylinderGeometry(0.075, 0.068, 0.17, 48), std('#1d3b57', 0.2, {clearcoat: 1}), V(0, 0.085, 0)), mesh(new THREE.TorusGeometry(0.045, 0.012, 14, 32), std('#1d3b57', 0.2, {clearcoat: 1}), V(0.09, 0.09, 0)), mesh(new THREE.CircleGeometry(0.066, 40), std('#1a0c05', 0.1), V(0, 0.1705, 0), false)); mug.children[2].rotation.x = -Math.PI / 2; mug.position.set(0.32, 0, -0.42); scene.add(mug);
  const pen = limb(V(-0.36, 0.014, 0.28), V(-0.2, 0.014, 0.46), 0.012, 0.007, std('#c9a24a', 0.2, {metalness: 1})); scene.add(pen);
  spot(scene, '#ffb96e', 7.5, V(-0.95, 1.25, -0.75), V(0.05, 0, 0.02), 0.5, 3, 0.7);
  spot(scene, '#5f8cff', 3.5, V(1.7, 0.9, -1.2), V(0, 0, 0), 0.6, 4, 1, 1024);
  const d = dust('dk', 80, [1.2, 0.8, 1.2], V(-0.1, 0.45, 0), '#ffd9a0', 0.008); scene.add(d.p);
  const update = (t: number) => {
    sheets.forEach((p, i) => {
      const at = -0.28 + i * 0.075, k = Math.min(1, Math.max(0, (t - at) / 0.2)), e = 1 - k * k; const rz = i === 6 ? -0.1 : (random('rz' + i) - 0.5) * 1.5;
      p.visible = t > at; p.position.set((i === 6 ? 0 : (random('px' + i) - 0.5) * 0.42) + e * 0.25, 0.01 + i * 0.013 + e * 0.75, (i === 6 ? 0.03 : (random('pz' + i) - 0.5) * 0.5) - e * 0.1);
      p.rotation.set(-Math.PI / 2 + e * 0.9, e * 0.5, rz + e * 0.6);
    });
    d.update(t); const hit = Math.exp(-Math.max(0, t - 0.37) * 14) * (t > 0.37 ? 1 : 0) * Math.sin(t * 110) * 0.008;
    camera.position.set(0.18 - t * 0.09, 1.5 - t * 0.12 + hit, 0.98 - t * 0.06); camera.lookAt(0.0, 0.0, 0.06);
  };
  return {scene, camera, update};
};

// 3. FAMILY: the phone lights up the dark: Mom, again.
const call = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#04060b'); scene.fog = new THREE.FogExp2('#070c18', 0.22);
  const camera = new THREE.PerspectiveCamera(30, 9 / 16, 0.03, 20);
  const wt = woodTex('ns', [96, 54, 32], 1, 1); const top = mesh(new THREE.PlaneGeometry(3, 3), std('#ffffff', 0.5, {map: wt, bumpMap: wt, bumpScale: 0.6, clearcoat: 0.15, clearcoatRoughness: 0.5}), undefined, false); top.rotation.x = -Math.PI / 2; scene.add(top);
  scene.add(mesh(new THREE.PlaneGeometry(6, 4), std('#54607a', 0.95, {bumpMap: noiseTex('w2', [10, 60, 200], 3), bumpScale: 1}), V(0, 1, -0.75), false));
  const ph = phone(callScreen, 1.0); ph.rotation.x = -0.2; const holder = group(ph); holder.position.set(0, 0.185, 0); scene.add(holder);
  scene.add(rbox(0.13, 0.022, 0.13, 0.01, std('#20232b', 0.35, {metalness: 0.6}), V(0, 0.011, -0.01)), limb(V(0, 0.02, -0.055), V(0, 0.17, -0.045), 0.014, 0.014, std('#20232b', 0.35, {metalness: 0.6})));
  const hs = house(); hs.position.set(-0.17, 0, -0.34); hs.rotation.y = 0.45; hs.scale.setScalar(0.72); scene.add(hs);
  const ck = clock(); ck.position.set(0.21, 0.106, -0.3); ck.rotation.y = -0.4; ck.scale.setScalar(0.82); scene.add(ck);
  const scr = spot(scene, '#8fb8ff', 2.4, V(0, 0.27, 0.12), V(0, 0.0, 0.75), 1.15, 4, 1, 1024);
  const hg = new THREE.PointLight('#ff9a3c', 0.05, 1.2, 2); hg.position.set(-0.14, 0.1, -0.12); scene.add(hg);
  spot(scene, '#ffa257', 3.6, V(1.15, 0.75, 0.55), V(-0.05, 0.1, -0.2), 0.5, 4, 0.8);
  spot(scene, '#6b97ff', 9, V(-1.1, 1.35, -0.45), V(0, 0.15, -0.05), 0.5, 3, 0.6);
  const g = glowSprite('#6fa4ff', 0.75, 0.2); g.position.set(0, 0.2, -0.05); scene.add(g);
  const d = dust('cl', 60, [0.8, 0.6, 0.6], V(0, 0.3, 0.1), '#bcd2ff', 0.005); scene.add(d.p);
  const update = (t: number) => {
    const buzz = Math.sin(t * 9) > -0.3 ? 1 : 0; holder.rotation.z = Math.sin(t * 150) * 0.014 * buzz; holder.position.x = Math.sin(t * 170) * 0.0014 * buzz; scr.intensity = 2.4 + 0.7 * Math.sin(t * 9);
    d.update(t); camera.position.set(-0.2 + t * 0.09, 0.27, 1.2 - t * 0.1); camera.lookAt(0, 0.165, 0);
  };
  return {scene, camera, update};
};

// ---------- type: clean, soft shadows instead of hard black outlines ----------
const soft = '0 2px 3px rgba(0,0,0,.55), 0 10px 34px rgba(0,0,0,.75), 0 0 90px rgba(0,0,0,.55)';
const Title: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(rgba(2,4,10,.72), rgba(2,4,10,.35) 26%, rgba(2,4,10,0) 42%)'}} />
    <div style={{position: 'absolute', top: 190, left: 50, right: 50, textAlign: 'center', fontFamily: nunito, fontWeight: 900}}>
      <div style={{display: 'inline-block', fontSize: 44, letterSpacing: 8, color: '#1a1206', background: 'linear-gradient(#ffe7a6, #e9b24a)', padding: '6px 30px 6px 38px', borderRadius: 14, boxShadow: '0 12px 30px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.6)'}}>1 DUA</div>
      <div style={{fontSize: 106, lineHeight: 1.04, color: '#ffffff', marginTop: 22, textShadow: soft}}>LIFE FEELS</div>
      <div style={{fontSize: 106, lineHeight: 1.04, whiteSpace: 'nowrap', letterSpacing: -2, color: '#ffc95e', textShadow: soft + ', 0 0 60px rgba(255,160,50,.35)'}}>OUT OF CONTROL?</div>
    </div>
  </>
);
const Word: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = spring({frame: f, fps, config: {damping: 15, mass: 0.5, stiffness: 170}});
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(rgba(2,4,10,0) 62%, rgba(2,4,10,.75))'}} />
      <div style={{position: 'absolute', top: 1390, left: 0, right: 0, textAlign: 'center', fontFamily: nunito, fontWeight: 900, fontSize: 150, letterSpacing: 4, color: '#fff', textShadow: soft, opacity: Math.min(1, s * 1.6), transform: `translateY(${interpolate(s, [0, 1], [46, 0])}px)`}}>{text}</div>
    </>
  );
};

export const CINE_DUR = 5.25;
const F = (s: number) => Math.round(s * 60);
export const CinePreview: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('audio/dua-hayy.mp3')} />
    <Sequence durationInFrames={F(3.38)}><Shot3D build={bedroom} look={{exposure: 1.05, bloom: 0.26, contrast: 0.4}} /><Title /></Sequence>
    <Sequence from={F(3.38)} durationInFrames={F(4.34) - F(3.38)}><Shot3D build={desk} look={{exposure: 1.0, bloom: 0.12, contrast: 0.45}} /><Word text="BILLS" /></Sequence>
    <Sequence from={F(4.34)}><Shot3D build={call} look={{exposure: 1.05, bloom: 0.2, contrast: 0.45}} /><Word text="FAMILY" /></Sequence>
  </AbsoluteFill>
);
