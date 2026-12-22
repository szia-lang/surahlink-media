import React from 'react';
import * as THREE from 'three';
import duas from '../data/duas.json';
import {Shot, Look} from './engine';
import {V, sm, std, mesh, rbox, group, limb, spot, dust, glowSprite, canvasTex, noiseTex, woodTex, figure, house, phone, paper, signTex, lit, flagTex, lightSheet, op} from './kit';
import {CineConfig, Title, clockOf} from './video';

// ISTIKHARA: two glowing doors, two job offers. Line by line: the good one turns gold, the other closes, then a third light opens wherever it is.
const OK = '#7fb0ff', GO = '#ffb24a';
type DoorView = {view: 'hook' | 'stuck' | 'snap' | 'step'} | {view: 'teach'; n: number};
const doors = (o: DoorView) => (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#05070c'); scene.fog = new THREE.FogExp2('#121d30', 0.055);
  const camera = new THREE.PerspectiveCamera(36, 9 / 16, 0.05, 60);
  const pl = noiseTex('pl', [8, 40, 180], 3); const wt = woodTex('id', [96, 66, 46], 9, 2);
  const fl = mesh(new THREE.PlaneGeometry(16, 16), std('#fff', 0.42, {map: wt, bumpMap: wt, bumpScale: 0.6, clearcoat: 0.35, clearcoatRoughness: 0.4}), V(0, 0, 2), false); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const wall = std('#5a6880', 0.92, {bumpMap: pl, bumpScale: 1.3}); const X = 0.86, W = 0.98, H = 2.12;
  const sh = new THREE.Shape(); sh.moveTo(-7, 0); sh.lineTo(7, 0); sh.lineTo(7, 5); sh.lineTo(-7, 5); sh.closePath(); for (const x of [-X, X]) { const h = new THREE.Path(); h.moveTo(x - W / 2, 0); h.lineTo(x - W / 2, H); h.lineTo(x + W / 2, H); h.lineTo(x + W / 2, 0); h.closePath(); sh.holes.push(h); }
  scene.add(mesh(new THREE.ExtrudeGeometry(sh, {depth: 0.22, bevelEnabled: false}), wall, V(0, 0, -2.42)));
  const trim = std('#d8d2c4', 0.55), wood = std('#7a4a2a', 0.42, {clearcoat: 0.4}), brass = std('#d9a94a', 0.22, {metalness: 1});
  const mk = (x: number, s: number, t1: string, t2: string) => {
    for (const [w, h, dx, y] of [[0.09, H + 0.09, -W / 2 - 0.045, H / 2], [0.09, H + 0.09, W / 2 + 0.045, H / 2], [W + 0.18, 0.1, 0, H + 0.05]]) scene.add(rbox(w, h, 0.06, 0.012, trim, V(x + dx, y, -2.18)));
    const back = new THREE.MeshBasicMaterial({color: OK, fog: false}); scene.add(mesh(new THREE.PlaneGeometry(W + 0.5, H + 0.5), back, V(x, H / 2, -3.3), false));
    const leaf = new THREE.Group(); leaf.position.set(x + (W / 2) * s, 0, -2.3); leaf.add(rbox(W - 0.02, H - 0.02, 0.05, 0.01, wood, V((-W / 2) * s, H / 2, 0))); for (const y of [0.55, 1.45]) leaf.add(rbox(W * 0.62, 0.68, 0.062, 0.02, std('#6a3e22', 0.45, {clearcoat: 0.4}), V((-W / 2) * s, y, 0))); leaf.add(mesh(new THREE.SphereGeometry(0.035, 24, 18), brass, V((-W + 0.1) * s, 1.0, 0.06)), mesh(new THREE.SphereGeometry(0.035, 24, 18), brass, V((-W + 0.1) * s, 1.0, -0.06))); scene.add(leaf);
    const l = spot(scene, OK, 0, V(x, 1.75, -3.2), V(x * 0.55, 0, 1.2), 0.62, 4, 0.5); const g = glowSprite(OK, 3.0, 0.2); g.position.set(x, 1.15, -2.1); scene.add(g);
    const sign = lit(signTex(560, 230, '#0c1120', [[t1, 100, 88, '#ffffff'], [t2, 186, 56, '#ffd27a']]), 0.92, 0.38, 0.95, V(x, H + 0.42, -2.17)); scene.add(sign, rbox(0.98, 0.44, 0.03, 0.01, std('#1a2030', 0.5), V(x, H + 0.42, -2.195)));
    return {back, leaf, l, g, s, sign};
  };
  const A = mk(-X, -1, 'OFFER A', '+$15,000'), B = mk(X, 1, 'OFFER B', '5 MIN HOME');
  scene.add(mesh(new THREE.PlaneGeometry(0.3, 0.16), std('#fff', 0.8, {map: flagTex()}), V(1.86, 1.55, -2.19), false));
  const f = figure('#8a5a34', {pants: '#22252e'}); f.g.position.set(0, 0, 0.4); f.g.rotation.y = Math.PI; scene.add(f.g);
  const key = spot(scene, '#ffb06a', 12, V(2.6, 2.6, 2.6), V(0, 1.0, 0.2), 0.36, 4, 0.8), fill = new THREE.HemisphereLight('#7f9bd0', '#1a1a26', 0.4); scene.add(fill);
  // line 4: light from beyond the wall, wherever it is
  const beam = lightSheet(GO, 2.6, 5.2); beam.position.set(0, 2.6, -1.6); scene.add(beam); const sky = spot(scene, GO, 0, V(0, 5.6, -0.6), V(0, 0, 0.3), 0.36, 4, 0.8), halo = glowSprite(GO, 5, 0); halo.position.set(0, 1.4, -1.5); scene.add(halo);
  const d = dust('do', 170, [3.4, 3, 4], V(0, 1.5, 0), '#ffe2b8', 0.014); scene.add(d.p);
  const cA = new THREE.Color(), set = (D: typeof A, open: number, power: number, gold: number) => { D.leaf.rotation.y = -1.9 * open * D.s; cA.set(OK).lerp(new THREE.Color(GO), gold); D.back.color.copy(cA).multiplyScalar(0.95 * power); D.l.color.copy(cA); D.l.intensity = 95 * power * open; D.g.material.color.copy(cA); D.g.material.opacity = 0.24 * power * open; };
  const update = (t: number) => {
    d.update(t); const n = o.view === 'teach' ? o.n : -1; const br = 0.95 + 0.05 * Math.sin(t * 2.4);
    if (o.view === 'hook') { const w = Math.sin(t * 2.0); set(A, 0.72, 0.85 + 0.3 * w, 0); set(B, 0.72, 0.85 - 0.3 * w, 0.0); B.back.color.lerp(new THREE.Color('#c9a6ff'), 0.5); f.head.rotation.y = w * 0.65; }
    else if (o.view === 'stuck') { set(A, 0.55, 0.7, 0); set(B, 0.55, 0.7, 0); f.head.rotation.x = 0.35; f.arms[1].rotation.x = -2.3; f.arms[1].rotation.z = -0.35; }
    else if (o.view === 'snap') { set(A, 0.55, 0.45, 0); set(B, 0.55, 0.45, 0); op(beam, 0.5 * sm(t, 0.1, 1)); sky.intensity = 60 * sm(t, 0.1, 1); }
    else if (o.view === 'step') { set(A, 0, 0, 0); set(B, 0.95, 1.25 * br, 1); f.g.position.set(sm(t, 0, 2.2) * 0.75, 0, 0.4 - t * 0.72); f.g.rotation.y = Math.PI - 0.28; f.walk(t); }
    else { const g2 = n > 2 ? 1 : n === 2 ? sm(t, 0.1, 1.1) : 0, c3 = n > 3 ? 1 : n === 3 ? sm(t, 0.15, 1.3) : 0, l4 = n === 4 ? sm(t, 0.1, 1.2) : 0; const both = 0.6;
      set(B, 0.6 + 0.35 * g2, (both + 0.65 * g2) * br * (1 - 0.35 * l4), g2); set(A, 0.6 * (1 - c3), both * (1 - c3) * (1 - 0.35 * g2), 0); op(beam, 0.75 * l4 + (n === 1 ? 0.4 * sm(t, 0, 0.8) : 0)); sky.intensity = 90 * l4 + (n === 1 ? 40 * sm(t, 0, 0.8) : 0); halo.material.opacity = 0.2 * l4; }
    if (o.view === 'teach' || o.view === 'snap') { f.arms.forEach((a, i) => { a.rotation.x = -0.95; a.rotation.z = i ? -0.2 : 0.2; }); f.head.rotation.x = o.view === 'teach' && o.n === 4 ? -0.18 : 0.12; }
    const teach = o.view === 'teach'; const k = o.view === 'hook' ? sm(t, 0.1, 1.5) : 1; const z = (o.view === 'step' ? 6.0 : 5.0 + 0.9 * k) - t * 0.12; const ang = [0, 0.05, -0.12, 0.14, 0][Math.max(0, n)] + Math.sin(t * 0.5) * 0.02;
    camera.position.set(Math.sin(ang) * z, 1.55, Math.cos(ang) * z); camera.lookAt(0, teach ? 2.0 : 1.72, -1.2); key.intensity = 12;
  };
  return {scene, camera, update};
};
// a desk under one lamp; the prop on it changes with the phrase
const deskWith = (kind: 'pay' | 'home' | 'list' | 'ask') => (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#040507'); const camera = new THREE.PerspectiveCamera(34, 9 / 16, 0.05, 20);
  const wt = woodTex('dk', [116, 66, 36], 1, 1); const top = mesh(new THREE.PlaneGeometry(5, 5), std('#fff', 0.34, {map: wt, bumpMap: wt, bumpScale: 0.8, clearcoat: 0.3, clearcoatRoughness: 0.4}), undefined, false); top.rotation.x = -Math.PI / 2; scene.add(top);
  const warm = spot(scene, '#ffb96e', 7.5, V(-0.95, 1.25, -0.75), V(0.05, 0, 0.02), 0.52, 3, 0.7); spot(scene, '#5f8cff', 4.2, V(1.7, 0.9, -1.2), V(0, 0, 0), 0.6, 4, 1, 1024);
  const d = dust('dk', 80, [1.2, 0.8, 1.2], V(-0.1, 0.45, 0), '#ffd9a0', 0.008); scene.add(d.p); let anim = (_t: number) => {}; let pos = V(0.16, 1.45, 0.95), look = V(0, 0, 0.05);
  if (kind === 'pay') {
    const L = canvasTex(600, 800, (c) => { c.fillStyle = '#f5eddc'; c.fillRect(0, 0, 600, 800); c.fillStyle = '#1f3f6c'; c.fillRect(0, 0, 600, 120); c.fillStyle = '#fff'; c.font = '900 60px Nunito, sans-serif'; c.fillText('JOB OFFER A', 40, 82); c.fillStyle = '#aaa294'; [180, 222, 264, 600, 642].forEach((y, i) => c.fillRect(40, y, 480 - (i % 3) * 90, 13)); c.fillStyle = '#26221c'; c.font = '900 40px Nunito, sans-serif'; c.fillText('BASE SALARY', 40, 372); c.font = '900 118px Nunito, sans-serif'; c.fillStyle = '#1f7a4a'; c.fillText('$92,000', 40, 490); });
    const p = paper(L, 0.46, 0.61, 0.014); p.rotation.set(-Math.PI / 2, 0, 0.1); p.position.set(0, 0.012, 0.04); scene.add(p); scene.add(limb(V(0.3, 0.014, 0.12), V(0.2, 0.014, 0.36), 0.012, 0.007, std('#c9a24a', 0.2, {metalness: 1})));
    const gold = std('#e0aa3c', 0.24, {metalness: 1}); const coins = Array.from({length: 15}, (_, i) => { const c = mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.0105, 40), gold); scene.add(c); return c; });
    anim = (t) => coins.forEach((c, i) => { const s = i % 3, h = Math.floor(i / 3); const k = Math.min(1, Math.max(0, (t - 0.12 - i * 0.045) / 0.22)); c.visible = k > 0; c.position.set(-0.13 + s * 0.095, 0.022 + h * 0.0112 + (1 - k * k) * 0.5, 0.215 + (s % 2) * 0.03); c.rotation.set((1 - k) * 2, 0, (1 - k) * 1.4); });
  } else if (kind === 'home') {
    const h = house(); h.scale.setScalar(1.5); h.position.set(0, 0, -0.1); h.rotation.y = -0.3; scene.add(h); const hl = new THREE.PointLight('#ff9a3c', 0.25, 1.4, 2); hl.position.set(0, 0.16, 0.2); scene.add(hl);
    const road = mesh(new THREE.PlaneGeometry(0.15, 1.2), std('#22252c', 0.8), V(0.0, 0.004, 0.62), false); road.rotation.x = -Math.PI / 2; road.rotation.z = -0.1; scene.add(road); for (let i = 0; i < 7; i++) { const m = mesh(new THREE.PlaneGeometry(0.012, 0.07), std('#ffd27a', 0.6), V(-0.02 + i * 0.013 - 0.018, 0.006, 0.26 + i * 0.13), false); m.rotation.x = -Math.PI / 2; m.rotation.z = -0.1; scene.add(m); }
    const pin = group(mesh(new THREE.SphereGeometry(0.05, 32, 24), std('#d63a2c', 0.25, {clearcoat: 1}), V(0, 0.115, 0)), mesh(new THREE.ConeGeometry(0.043, 0.1, 32), std('#d63a2c', 0.25, {clearcoat: 1}), V(0, 0.05, 0)), mesh(new THREE.SphereGeometry(0.019, 20, 14), std('#fff', 0.4), V(0, 0.12, 0.042))); (pin.children[1] as THREE.Mesh).rotation.x = Math.PI; scene.add(pin);
    warm.target.position.set(0, 0.1, -0.05); anim = (t) => { const k = Math.min(1, t / 0.3); pin.position.set(0.0, 0.5 + (1 - k * k) * 0.4 + Math.abs(Math.sin(t * 3.4)) * 0.025, -0.1); }; pos = V(0.42, 0.72, 2.15); look = V(0, 0.2, 0);
  } else if (kind === 'list') {
    const tex = (n: number) => canvasTex(700, 900, (c) => { c.fillStyle = '#f7e9a8'; c.fillRect(0, 0, 700, 900); c.strokeStyle = 'rgba(60,110,180,.35)'; c.lineWidth = 3; for (let y = 210; y < 900; y += 82) { c.beginPath(); c.moveTo(0, y); c.lineTo(700, y); c.stroke(); } c.strokeStyle = 'rgba(200,60,50,.6)'; c.beginPath(); c.moveTo(350, 130); c.lineTo(350, 900); c.stroke(); c.fillStyle = '#20242e'; c.font = '900 84px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('A', 175, 112); c.fillText('B', 525, 112); c.font = '800 47px Nunito, sans-serif'; [['more pay', 'near home'], ['new title', 'good boss'], ['growth', 'time for kids'], ['long drive', 'less pay'], ['weekends?', 'no growth?']].forEach(([a, b], i) => { if (n > i * 2) { c.fillStyle = i > 2 ? '#a5281e' : '#1d5f3c'; c.fillText(a, 175, 275 + i * 123); } if (n > i * 2 + 1) { c.fillStyle = i > 2 ? '#a5281e' : '#1d5f3c'; c.fillText(b, 525, 275 + i * 123); } }); });
    const T = Array.from({length: 11}, (_, i) => tex(i)); const m = std('#fff', 0.8, {map: T[0]}); const pad = mesh(new THREE.BoxGeometry(0.5, 0.64, 0.02), [std('#d8c98a', 0.9), std('#d8c98a', 0.9), std('#d8c98a', 0.9), std('#d8c98a', 0.9), m, m] as unknown as THREE.Material, V(0, 0.011, 0.02)); pad.rotation.x = -Math.PI / 2; scene.add(pad);
    const pencil = group(limb(V(0, 0, 0), V(0.05, 0.3, 0.12), 0.004, 0.011, std('#e0952a', 0.4)), mesh(new THREE.SphereGeometry(0.0125, 16, 12), std('#c8746a', 0.7), V(0.052, 0.315, 0.126))); scene.add(pencil);
    anim = (t) => { const n = Math.min(10, Math.floor(1 + t * 9)); if (m.map !== T[n]) { m.map = T[n]; } const r = Math.min(4, Math.floor(Math.max(0, n - 1) / 2)), s = (n - 1) % 2; pencil.position.set(-0.06 + s * 0.24, 0.024 + Math.abs(Math.sin(t * 24)) * 0.006, -0.1 + r * 0.088 + 0.0); };
  } else {
    const scr = (n: number) => (c: CanvasRenderingContext2D) => { c.fillStyle = '#0e1524'; c.fillRect(0, 0, 540, 1130); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 44px Nunito, sans-serif'; c.fillText('Family', 270, 84); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(0, 116, 540, 2); const M: [string, string, string][] = [['Dad', 'Take A', '#2b4f86'], ['Sara', 'B, be near us', '#2b4f86'], ['Omar', 'A for sure', '#2b4f86'], ['Aunt', 'Definitely B', '#2b4f86'], ['Yusuf', 'why not both lol', '#2b4f86']]; M.slice(0, n).forEach(([w, s, col], i) => { const y = 160 + i * 180; c.textAlign = 'left'; c.fillStyle = '#9fb4d8'; c.font = '800 30px Nunito, sans-serif'; c.fillText(w, 40, y + 14); c.fillStyle = col; c.beginPath(); c.roundRect(30, y + 30, 480 - (i % 2) * 60, 104, 34); c.fill(); c.fillStyle = '#fff'; c.font = '900 48px Nunito, sans-serif'; c.fillText(s, 60, y + 99); }); };
    const ps = [1, 2, 3, 4, 5].map((n) => { const p = phone(scr(n), 0.9); p.scale.setScalar(2.1); p.rotation.set(-Math.PI / 2 + 0.12, 0, 0.1); p.position.set(0, 0.05, 0.02); scene.add(p); return p; }); const pg = new THREE.PointLight('#7fb0ff', 0.16, 1.5, 2); pg.position.set(0, 0.3, 0); scene.add(pg); warm.intensity = 5;
    anim = (t) => { const n = Math.min(4, Math.floor(t / 0.24)); ps.forEach((p, i) => { p.visible = i === n; const q = (t % 0.24) / 0.24; p.position.x = n < 4 || t < 1.2 ? Math.sin(t * 160) * 0.003 * (1 - q) : 0; }); };
  }
  const update = (t: number) => { d.update(t); anim(t); camera.position.set(pos.x - t * 0.06, pos.y - t * 0.08, pos.z - t * 0.03); camera.lookAt(look); };
  return {scene, camera, update};
};
// a prayer mat on the floor in window light, before dawn. Nobody on it.
const mat = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#04060b'); scene.fog = new THREE.FogExp2('#0c1626', 0.09); const camera = new THREE.PerspectiveCamera(36, 9 / 16, 0.05, 30);
  const wt = woodTex('mt', [104, 66, 40], 9, 2); const fl = mesh(new THREE.PlaneGeometry(9, 9), std('#fff', 0.4, {map: wt, bumpMap: wt, bumpScale: 0.7}), undefined, false); fl.rotation.x = -Math.PI / 2; scene.add(fl, mesh(new THREE.PlaneGeometry(9, 5), std('#5d6b84', 0.92, {bumpMap: noiseTex('pl', [8, 40, 180], 3), bumpScale: 1.2}), V(0, 2.5, -2.4), false), rbox(9, 0.16, 0.04, 0.01, std('#8c93a0', 0.6), V(0, 0.08, -2.38)));
  const rug = canvasTex(600, 1000, (c) => { c.fillStyle = '#17483a'; c.fillRect(0, 0, 600, 1000); c.strokeStyle = '#d2a448'; c.lineWidth = 12; c.strokeRect(34, 34, 532, 932); c.lineWidth = 4; c.strokeRect(60, 60, 480, 880); c.fillStyle = '#0f3428'; c.beginPath(); c.moveTo(130, 880); c.lineTo(130, 430); c.quadraticCurveTo(140, 240, 300, 150); c.quadraticCurveTo(460, 240, 470, 430); c.lineTo(470, 880); c.closePath(); c.fill(); c.lineWidth = 9; c.stroke(); c.fillStyle = '#d2a448'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(108 + i * 48, 918, 7, 0, 7); c.fill(); } });
  const g = new THREE.PlaneGeometry(0.86, 1.42, 40, 60), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.012 + 0.006 * Math.sin(p.getX(i) * 14 + p.getY(i) * 9) * Math.max(0, Math.abs(p.getY(i)) - 0.35)); g.computeVertexNormals();
  const m = mesh(g, std('#fff', 0.95, {map: rug, bumpMap: noiseTex('rg', [256], 6), bumpScale: 1.6}), V(0, 0.004, 0)); m.rotation.x = -Math.PI / 2; scene.add(m); const fr = std('#e6d6a8', 0.9); for (const z of [-0.73, 0.73]) for (let i = 0; i < 30; i++) scene.add(limb(V(-0.41 + i * 0.0283, 0.008, z), V(-0.41 + i * 0.0283 + Math.sin(i * 7) * 0.006, 0.006, z + Math.sign(z) * 0.05), 0.003, 0.002, fr));
  for (let i = 0; i < 33; i++) { const a = (i / 33) * Math.PI * 2, b = mesh(new THREE.SphereGeometry(0.013, 16, 12), std('#b5702c', 0.2, {clearcoat: 1}), V(0.62 + Math.cos(a) * 0.1, 0.013, 0.28 + Math.sin(a) * (0.13 + 0.02 * Math.sin(a * 3)))); scene.add(b); }
  const moon = spot(scene, '#86aaff', 300, V(-2.8, 3.3, 1.6), V(0.05, 0, -0.2), 0.36, 2.4, 0.25); const win = new THREE.Group(); win.position.copy(moon.position).lerp(moon.target.position, 0.4); win.lookAt(moon.position); scene.add(win); const bl = (w: number, h: number, x: number, y: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.012), new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: false})); b.position.set(x, y, 0); b.castShadow = true; win.add(b); }; bl(1, 3, -0.86, 0); bl(1, 3, 0.86, 0); bl(3, 1, 0, 1.06); bl(3, 1, 0, -1.06); bl(0.04, 1.2, 0, 0); bl(0.8, 0.04, 0, 0.18); bl(0.8, 0.04, 0, -0.18);
  spot(scene, '#ffa257', 30, V(2.1, 1.0, 0.9), V(0.1, 0, 0), 0.5, 4, 0.9); const d = dust('mt', 140, [2, 1.8, 2], V(-0.2, 0.9, 0.1), '#cfe0ff', 0.011); scene.add(d.p);
  const update = (t: number) => { d.update(t); const a = -0.32 + t * 0.09; camera.position.set(Math.sin(a) * 2.7, 1.55 - t * 0.05, 0.1 + Math.cos(a) * 2.7); camera.lookAt(0.05, 0.12, -0.12); };
  return {scene, camera, update};
};

const k = clockOf('istikhara'); const L: Look = {exposure: 1.08, bloom: 0.32, contrast: 0.42}, D: Look = {exposure: 1, bloom: 0.14, contrast: 0.42};
export const istikhara: CineConfig = {
  audio: 'audio/dua-istikhara.mp3', duration: k.e(21) + 0.35, ready: false, hookEnd: k.s(2),
  title: <Title a="TWO JOB OFFERS." b="CAN'T DECIDE?" size={104} />,
  shots: [
    [0, doors({view: 'hook'}), L], [k.s(2), deskWith('pay'), D], [k.s(3), deskWith('home'), D], [k.s(4), deskWith('list'), D], [k.s(5), deskWith('ask'), D], [k.s(6), doors({view: 'stuck'}), L], [k.s(7), doors({view: 'snap'}), L],
    [k.s(11), mat, L], [k.s(14), doors({view: 'teach', n: 1}), L], [k.s(15), doors({view: 'teach', n: 2}), L], [k.s(16), doors({view: 'teach', n: 3}), L], [k.s(17), doors({view: 'teach', n: 4}), L], [k.s(18), mat, L], [k.s(19), doors({view: 'step'}), L],
  ],
  words: [[k.s(2), k.s(3), 'ONE PAYS MORE'], [k.s(3), k.s(4), 'ONE IS CLOSER'], [k.s(4), k.s(5), 'MADE THE LIST'], [k.s(5), k.s(6), 'ASKED EVERYONE'], [k.s(6), k.s(7), 'STILL STUCK'], [k.mid(7, 0.45), k.s(8), 'ISTIKHARAH', 'gold'], [k.s(11), k.s(12), "PRAY 2 RAK'AHS", 'tick'], [k.s(12), k.s(14), 'THEN SAY THIS', 'gold'], [k.s(18), k.s(19), 'THE KEY LINES', 'gold'], [k.s(19), k.s(20), 'TAKE THE NEXT STEP', 'tick']],
  small: [[k.s(18), k.s(19), 'Full dua: Sahih al-Bukhari 6382']],
  proof: {at: k.s(8), end: k.s(11), source: 'JABIR · AL-BUKHARI 6382', text: 'The Prophet ﷺ used to teach us istikharah for every matter, as he taught us a surah of the Quran', gold: 'for every matter', size: 50},
  lines: [
    {ar: duas.istikhara[0], tr: 'Allāhumma innī astakhīruka bi ʿilmik', en: 'O Allah, I ask You to choose for me, by Your knowledge', at: k.s(14)},
    {ar: duas.istikhara[1], tr: 'faqdurhu lī wa yassirhu lī thumma bārik lī fīh', lead: 'If it is good for me:', en: 'decree it for me, make it easy, then bless it for me', at: k.s(15)},
    {ar: duas.istikhara[2], tr: 'faṣrifhu ʿannī waṣrifnī ʿanh', lead: 'If it is bad for me:', en: 'turn it away from me, and turn me away from it', at: k.s(16)},
    {ar: duas.istikhara[3], tr: 'waqdur liyal-khayra ḥaythu kāna thumma arḍinī bih', en: 'Decree what is good for me, wherever it is, then make me pleased with it', at: k.s(17)},
  ],
  linesEnd: k.s(18), cta: k.s(20), endCard: k.mid(20, 0.62), loop: k.s(21),
  phone: {refKey: '3:159', range: [21, 25], tr: 'And when you have decided, then rely upon Allah', label: 'SURAH ALI IMRAN · 3:159'},
};
