import * as THREE from 'three';
import {Shot} from './engine';
import {V, std, mesh, spot, dust, canvasTex, noiseTex, glowSprite, group, lightSheet, op} from './kit';

// Proof beat: an EMPTY masjid hall at night. Arches, carpet rows, hanging lanterns, one shaft of light. Nobody in frame, ever.
export const masjid = (): Shot => {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#05070c'); scene.fog = new THREE.FogExp2('#0b1220', 0.055);
  const camera = new THREE.PerspectiveCamera(38, 9 / 16, 0.05, 60);
  const pl = noiseTex('mj', [10, 60, 200], 2); const stone = std('#a99a80', 0.85, {bumpMap: pl, bumpScale: 1.2});
  const rug = canvasTex(512, 512, (c) => { c.fillStyle = '#5a1a20'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#b8863a'; c.lineWidth = 10; c.strokeRect(26, 26, 460, 460); c.fillStyle = '#74262b'; c.beginPath(); c.moveTo(120, 470); c.lineTo(120, 220); c.quadraticCurveTo(130, 120, 256, 70); c.quadraticCurveTo(382, 120, 392, 220); c.lineTo(392, 470); c.fill(); c.lineWidth = 6; c.stroke(); });
  rug.wrapS = rug.wrapT = THREE.RepeatWrapping; rug.repeat.set(9, 11);
  const fl = mesh(new THREE.PlaneGeometry(9, 14), std('#fff', 0.96, {map: rug, bumpMap: noiseTex('rg', [256], 8), bumpScale: 1.4}), V(0, 0, -3), false); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const arch = (w: number, h: number) => { // wall bay with a pointed arch opening
    const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
    const o = new THREE.Path(), a = w * 0.36, y = h * 0.52; o.moveTo(-a, 0); o.lineTo(-a, y); o.bezierCurveTo(-a, y + a * 0.9, -a * 0.45, y + a * 1.25, 0, y + a * 1.6); o.bezierCurveTo(a * 0.45, y + a * 1.25, a, y + a * 0.9, a, y); o.lineTo(a, 0); o.closePath(); s.holes.push(o);
    return new THREE.ExtrudeGeometry(s, {depth: 0.34, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 24});
  };
  for (let i = 0; i < 5; i++) for (const x of [-1.95, 1.95]) { const a = mesh(arch(2.1, 4.2), stone, V(x, 0, 0.6 - i * 2.1)); a.rotation.y = Math.PI / 2; a.position.x += x > 0 ? 0 : -0.34; scene.add(a); }
  const back = mesh(arch(3.9, 4.2), stone, V(0, 0, -8.6)); scene.add(back, mesh(new THREE.PlaneGeometry(9, 6), std('#33485e', 0.9, {bumpMap: pl}), V(0, 2, -9.3), false));
  scene.add(mesh(new THREE.BoxGeometry(9, 0.2, 16), stone, V(0, 4.3, -3)));
  const brass = std('#c99a48', 0.28, {metalness: 1});
  const lamps = [0, 1, 2].map((i) => { const z = -1.2 - i * 2.3; const g = group(mesh(new THREE.SphereGeometry(0.15, 28, 18), new THREE.MeshStandardMaterial({color: '#ffdca0', emissive: '#ffa040', emissiveIntensity: 2.4}), V(0, 0, 0), false), mesh(new THREE.TorusGeometry(0.165, 0.016, 10, 40), brass, V(0, 0.02, 0)), mesh(new THREE.ConeGeometry(0.11, 0.16, 28), brass, V(0, 0.2, 0)), mesh(new THREE.CylinderGeometry(0.006, 0.006, 2), brass, V(0, 1.28, 0))); g.children[1].rotation.x = Math.PI / 2; g.position.set([-0.62, 0.62, 0][i], [2.05, 2.0, 1.95][i], z); const h = glowSprite('#ff9a45', 1.5, 0.22); g.add(h); const p = new THREE.PointLight('#ff9b4a', 3.4, 7, 2); g.add(p); scene.add(g); return g; });
  spot(scene, '#86aaff', 170, V(5.2, 4.6, -1.0), V(-0.6, 0, -3.6), 0.42, 3, 0.35); spot(scene, '#86aaff', 90, V(5.2, 4.2, -5), V(-0.5, 0, -7), 0.4, 3, 0.35, 1024);
  const shafts = [0, 1].map((i) => { const m = lightSheet('#7fa4ff', 1.3, 5.4); m.position.set(0.7, 1.9, -2.4 - i * 2.4); m.rotation.z = Math.PI - 0.95; op(m, 0.09); scene.add(m); return m; });
  const d = dust('mj', 220, [3.4, 3, 6], V(0, 1.6, -1.5), '#ffe2b0', 0.02); scene.add(d.p);
  const update = (t: number) => { d.update(t); lamps.forEach((l, i) => { l.rotation.z = Math.sin(t * 0.8 + i) * 0.02; }); shafts.forEach((m, i) => op(m, 0.09 + Math.sin(t + i) * 0.012)); camera.position.set(Math.sin(t * 0.18) * 0.22, 1.25, 4.6 - t * 0.28); camera.lookAt(0, 1.95, -5); };
  return {scene, camera, update};
};
