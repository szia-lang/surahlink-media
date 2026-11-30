import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL, SHADOW, villager, rider} from '../alfil/sprites';
import {Stage, Rf, cam, ez, useT, Light} from '../fx/fx';
import {Bands, Stars, NIGHT_SKY, DUSK_SKY, DAWN_SKY} from '../fx/scenes';

// Scenes for the Nov 30 curiosity batch. Prophets (including baby Isa) only as light; Maryam veiled from behind;
// companions faceless; no violence shown.
const C = ['g', 'b', 'c', 'n', 'M', 'r', 'P', 'e', 'o'];
const maryamBack = ['.nnnn.', 'nnnnnn', 'nnnnnn', 'nnnnnn', 'nnnnnn', 'nnnnnn', 'nnnnnn', 'nnnnnn', 'nnnnnn', 'nnnnnn', '.nnnn.'];

// ---------- Baby Isa speaks from the cradle ----------
export const Cradle: React.FC<{accuse?: boolean; point?: boolean; speak?: boolean; hook?: boolean}> = ({accuse, point, speak, hook}) => {
  const t = useT();
  const glow = speak ? ez(t, 0.2, 1, 0.3, 1) : 0.3;
  return (
    <Stage cam={cam(hook || speak ? ez(t, 0, 3, 1.4, 1.2) : ez(t, 0, 4, 1.05, 1.2), 180, 450, accuse ? Math.sin(t * 18) : 0)}>
      <Bands c={speak ? DAWN_SKY : DUSK_SKY} />
      {[20, 260].map((x, i) => <Rf key={i} x={x} y={300} w={80} h={200} c="#8a6a4a" />)}
      <Rf x={0} y={500} w={360} h={140} c="#b89a70" />
      <PixG rows={maryamBack} palette={PAL} x={156} y={420} s={7} smooth />
      <g shapeRendering="auto"><circle cx={178} cy={448} r={30 + 40 * glow} fill="#fff6d0" opacity={0.2 * glow} /></g>
      <Light x={178} y={448} r={5 + 6 * glow} t={t} />
      {point && <Rf x={196} y={452} w={22} h={4} c="#1f5f5c" />}
      {speak && Array.from({length: 4}, (_, i) => { const r = ((t * 60 + i * 30) % 120); return <g key={i} shapeRendering="auto"><circle cx={178} cy={448} r={r} fill="none" stroke="#fff6d0" strokeWidth={2} opacity={1 - r / 120} /></g>; })}
      {(accuse || point || speak) && Array.from({length: 8}, (_, i) => { const x = 10 + i * 44; const back = speak ? ez(t, 0.4, 1.4, 0, 1) * (x < 180 ? -14 : 14) : 0; return <PixG key={i} rows={villager(C[i], 0)} palette={PAL} x={x + back} y={540 + (i % 2) * 12 - (accuse ? Math.abs(Math.sin(t * 10 + i)) * 4 : 0)} s={5} smooth />; })}
    </Stage>
  );
};

// ---------- Ayyub's patience ----------
export const Patience: React.FC<{lost?: boolean; years?: boolean; spring?: boolean; family?: boolean}> = ({lost, years, spring, family}) => {
  const t = useT();
  const season = years ? Math.floor(t * 2.5) % 3 : 0;
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.05, 1.25), 180, 450, spring ? (t > 0.2 && t < 0.8 ? Math.sin(t * 60) * 4 : 0) : 0)}>
      <Bands c={spring || family ? DAWN_SKY : [DUSK_SKY, NIGHT_SKY, ['#5a5a6a', '#6a6a78', '#7a7a84', '#8a8a90', '#9a9a9a']][season]} />
      {years && season === 1 && <Stars t={t} n={50} h={300} />}
      <Rf x={0} y={500} w={360} h={140} c={spring || family ? '#9aaa6a' : '#7a6a5a'} />
      {lost ? <>{[30, 260].map((x, i) => <g key={i}><Rf x={x} y={420} w={70} h={80} c="#5a4a3a" /><Rf x={x + 10} y={400} w={20} h={20} c="#5a4a3a" /></g>)}{Array.from({length: 6}, (_, i) => <Rf key={'f' + i} x={110 + i * 22} y={490} w={3} h={10} c="#4a3a2a" />)}</>
        : <>{[30, 260].map((x, i) => <Rf key={i} x={x} y={380} w={70} h={120} c="#b89a70" />)}</>}
      <Light x={180} y={470} r={spring || family ? 13 : 7} t={t} />
      {spring && <g>{Array.from({length: 46}, (_, i) => { const life = (t * 1.4 + random('ay' + i)) % 1; const a = -Math.PI / 2 + (random('aa' + i) - 0.5) * 1.1; const p = ez(t, 0.3, 1, 0, 1); return <Rf key={i} x={210 + Math.cos(a) * 90 * life * p} y={500 + Math.sin(a) * 140 * life * p + life * life * 100} w={3} h={4} c="#8fd3f0" o={(1 - life) * p} />; })}<g shapeRendering="auto"><ellipse cx={210} cy={506} rx={40 * ez(t, 0.3, 1.5, 0, 1)} ry={9} fill="#3f86c4" opacity={0.8} /></g></g>}
      {family && Array.from({length: 7}, (_, i) => <PixG key={i} rows={villager(C[i], Math.floor(t * 4 + i) % 2)} palette={PAL} x={ez(t, 0, 2, i < 4 ? -60 : 400, i < 4 ? 20 + i * 38 : 220 + (i - 4) * 38)} y={500} s={5} smooth />)}
    </Stage>
  );
};

// ---------- Badr ----------
export const Armies: React.FC<{hook?: boolean; dawn?: boolean}> = ({hook, dawn}) => {
  const t = useT();
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.3, 1.05) : ez(t, 0, 4, 1.05, 1.2), 180, 460, hook && t < 0.4 ? Math.sin(t * 60) * 3 : 0)}>
      <Bands c={dawn ? DAWN_SKY : DUSK_SKY} />
      <Rf x={0} y={460} w={360} h={180} c="#c9a466" />
      <Rf x={178} y={460} w={4} h={180} c="#a8844a" o={0.6} />
      {Array.from({length: 9}, (_, i) => <PixG key={i} rows={villager(['g', 'c', 'n'][i % 3], 0)} palette={PAL} x={20 + (i % 3) * 30} y={480 + Math.floor(i / 3) * 40} s={4} smooth />)}
      {Array.from({length: 30}, (_, i) => <PixG key={'e' + i} rows={i % 5 === 0 ? rider(Math.floor(t * 4 + i) % 2) : villager('R', 0)} palette={SHADOW} x={200 + (i % 6) * 26} y={470 + Math.floor(i / 6) * 30} s={i % 5 === 0 ? 1.8 : 3.4} smooth />)}
      {dawn && Light && <Light x={70} y={450} r={9} t={t} />}
    </Stage>
  );
};
export const NightDua: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.1, 1.35), 180, 440)}>
      <Bands c={NIGHT_SKY} /><Stars t={t} n={100} h={460} />
      <Rf x={0} y={500} w={360} h={140} c="#2a2236" />
      <Rf x={120} y={440} w={120} h={60} c="#3a3048" />
      <Light x={180} y={470} r={12} t={t} />
      {Array.from({length: 12}, (_, i) => { const life = (t * 0.5 + i / 12) % 1; return <Rf key={i} x={170 + random('nd' + i) * 20} y={460 - life * 400} w={2} h={8} c="#fff6d0" o={(1 - life) * 0.8} />; })}
    </Stage>
  );
};
export const Reinforce: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.05, 1.2), 180, 420)}>
      <Bands c={['#1a2a4a', '#2a3a5a', '#4a5a7a', '#8a8aa0', '#c8b8a0']} />
      <Rf x={0} y={460} w={360} h={180} c="#c9a466" />
      {Array.from({length: 40}, (_, i) => { const col = i % 10; const row = Math.floor(i / 10); const y = ((t * 220 + row * 160 + col * 13) % 700) - 120; return <g key={i} shapeRendering="auto"><rect x={20 + col * 34} y={y} width={3} height={50} fill="#fff6d0" opacity={0.55} /><circle cx={21.5 + col * 34} cy={y + 50} r={4} fill="#fffdf2" /></g>; })}
      {Array.from({length: 9}, (_, i) => <PixG key={i} rows={villager(['g', 'c', 'n'][i % 3], 0)} palette={PAL} x={40 + (i % 3) * 30} y={480 + Math.floor(i / 3) * 40} s={4} smooth />)}
    </Stage>
  );
};

// ---------- Bilal ----------
export const Boulder: React.FC<{hook?: boolean}> = ({hook}) => {
  const t = useT();
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.5, 1.25) : ez(t, 0, 4, 1.15, 1.35), 180, 470)}>
      <Bands c={['#f6c070', '#f6d08a', '#f6dca0', '#f6e4b8', '#f6eccc']} />
      <g shapeRendering="auto"><circle cx={180} cy={150} r={60} fill="#fff1a0" /><circle cx={180} cy={150} r={90} fill="#fff1a0" opacity={0.3 + 0.1 * Math.sin(t * 4)} /></g>
      {Array.from({length: 10}, (_, i) => <Rf key={i} x={0} y={380 + i * 12} w={360} h={2} c="#fff6d0" o={0.2 + 0.1 * Math.sin(t * 8 + i)} />)}
      <Rf x={0} y={500} w={360} h={140} c="#e0b878" />
      <g transform="translate(96 504) rotate(-90)"><PixG rows={villager('c', 0)} palette={{...PAL, s: '#5a3a24'}} x={0} y={0} s={7} smooth /></g>
      <g shapeRendering="auto"><ellipse cx={128 + Math.sin(t * 3) * 0.6} cy={474} rx={24} ry={17} fill="#7a6a5a" /><ellipse cx={122} cy={468} rx={9} ry={5} fill="#8a7a6a" /></g>
    </Stage>
  );
};
export const Adhan: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.05, 1.3), 180, 330)}>
      <Bands c={DAWN_SKY} />
      {[20, 70, 260, 310].map((x, i) => <Rf key={i} x={x} y={380 + (i % 2) * 30} w={44} h={130} c="#d8c0a0" />)}
      <Rf x={150} y={200} w={60} h={310} c="#e8d8b8" /><Rf x={140} y={190} w={80} h={14} c="#d4a73a" />
      <PixG rows={villager('c', 0)} palette={{...PAL, s: '#5a3a24'}} x={168} y={146} s={6} smooth />
      {Array.from({length: 5}, (_, i) => { const r = ((t * 60 + i * 40) % 220); return <g key={i} shapeRendering="auto"><circle cx={180} cy={170} r={r} fill="none" stroke="#fff6d0" strokeWidth={2} opacity={(1 - r / 220) * 0.7} /></g>; })}
      <Rf x={0} y={500} w={360} h={140} c="#c9a466" />
    </Stage>
  );
};

// ---------- The cave of Thawr ----------
export const Thawr: React.FC<{feet?: boolean; leave?: boolean; calm?: boolean; hook?: boolean}> = ({feet, leave, calm, hook}) => {
  const t = useT();
  const fx = leave ? ez(t, 0.3, 2.5, 0, 260) : 0;
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.4, 1.15) : ez(t, 0, 4, 1.05, 1.2), 180, 250, feet && !leave ? Math.sin(t * 9) * 0.6 : 0)}>
      <Rf x={0} y={0} w={360} h={640} c="#140e10" />
      <g shapeRendering="auto"><path d="M60 0 L300 0 L330 160 Q180 130 30 160 Z" fill="#1e1a24" /><path d="M110 0 L250 0 L260 120 Q180 100 100 120 Z" fill={calm ? '#3a4a6a' : '#2a3048'} /></g>
      {feet && [0, 1, 2].map((i) => <g key={i} transform={`translate(${120 + i * 50 + fx} ${40 + Math.abs(Math.sin(t * 3 + i)) * 2})`}><Rf x={0} y={0} w={10} h={60} c="#050305" /><Rf x={16} y={0} w={10} h={60} c="#050305" /><Rf x={-4} y={58} w={16} h={6} c="#050305" /><Rf x={14} y={58} w={16} h={6} c="#050305" /></g>)}
      <Rf x={0} y={440} w={360} h={200} c="#2a2228" />
      <Light x={150} y={420} r={calm ? 13 : 10} t={t} />
      <PixG rows={villager('c', 0)} palette={PAL} x={196} y={392} s={6} smooth />
      {calm && <g shapeRendering="auto"><ellipse cx={170} cy={410} rx={110} ry={70} fill="#fff6d0" opacity={0.1 + 0.04 * Math.sin(t * 2)} /></g>}
    </Stage>
  );
};
