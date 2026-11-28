import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL, SHADOW, villager, bird, raster} from '../alfil/sprites';
import {Stage, Rf, cam, ez, useT, Light} from '../fx/fx';
import {Bands, Stars, NIGHT_SKY, DUSK_SKY, DAWN_SKY, STORM_SKY} from '../fx/scenes';

// Scenes for the Nov 28 curiosity batch. Prophets only as light; people faceless; no violence shown.
const shake = (t: number, a: number, b: number, amp: number) => (t > a && t < b ? Math.sin(t * 70) * amp : 0);
const C = ['g', 'b', 'c', 'n', 'M', 'r', 'P', 'e', 'o'];

// ---------- Thamud and the she-camel ----------
const camel = raster(26, 22, (set, H) => {
  H.ellipse(12, 10, 8, 4.5, 'C'); H.ellipse(12, 6, 3.5, 3, 'C');
  H.rect(19, 2, 3, 8, 'C'); H.ellipse(22, 2, 3, 2, 'C');
  for (const x of [6, 9, 15, 18]) H.rect(x, 13, 2, 9, 'C');
  H.rect(3, 9, 2, 4, 'C');
});
const RockCity: React.FC<{t: number; red?: boolean}> = ({t, red}) => (
  <>
    <Bands c={red ? ['#2a0a0a', '#4a1414', '#7a2218', '#a83a1e', '#c85a28'] : ['#d89a6a', '#e8b07a', '#f0c890', '#f6dcb0', '#f6e6c8']} />
    <g shapeRendering="auto"><path d="M-20 520 L40 220 L120 260 L180 170 L250 240 L320 200 L380 520 Z" fill={red ? '#5a2a20' : '#b0704a'} /></g>
    {[[60, 380], [130, 330], [200, 300], [270, 350], [100, 440], [230, 430]].map(([x, y], i) => <g key={i}><Rf x={x} y={y} w={26} h={40} c="#3a1e14" /><Rf x={x - 4} y={y - 6} w={34} h={6} c={red ? '#6a3424' : '#c8885a'} /></g>)}
    <Rf x={0} y={500} w={360} h={140} c={red ? '#4a2418' : '#c89060'} />
  </>
);
export const Thamud: React.FC<{camelOut?: number; crowd?: boolean; gone?: boolean; quake?: boolean; hook?: boolean}> = ({camelOut = 0, crowd, gone, quake, hook}) => {
  const t = useT();
  const p = camelOut === 2 ? 1 : camelOut > 0 ? ez(t, 0.2, 2.2, 0, 1) : 0;
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.4, 1.15) : ez(t, 0, 4, 1.05, 1.2), 180, 440, (quake ? Math.sin(t * 60) * 5 : 0) + shake(t, 0.2, 0.9, camelOut > 0 && camelOut < 1.5 ? 3 : 0))}>
      <RockCity t={t} red={quake} />
      {camelOut > 0 && <g shapeRendering="auto"><path d={`M${170 - 30 * p} 300 L180 ${260 - 20 * p} L${190 + 30 * p} 300 L${185 + 20 * p} 500 L${175 - 20 * p} 500 Z`} fill="#1a0c08" /></g>}
      {camelOut > 0 && <g opacity={Math.min(1, p * 2)}><PixG rows={camel} palette={PAL} x={140} y={420 + (1 - p) * 40} s={3.4} smooth /><g shapeRendering="auto"><circle cx={185} cy={460} r={80 * p} fill="#fff6d0" opacity={0.15} /></g></g>}
      {(camelOut > 0 || gone) && <Light x={300} y={470} r={9} t={t} />}
      {crowd && Array.from({length: 9}, (_, i) => <PixG key={i} rows={villager(C[i], Math.floor(t * 6 + i) % 2)} palette={quake ? SHADOW : PAL} x={10 + i * 38} y={540 + (i % 2) * 12} s={5} smooth />)}
      {quake && Array.from({length: 26}, (_, i) => { const life = (t * 1.2 + random('rk' + i)) % 1; return <Rf key={i} x={random('rx' + i) * 360} y={180 + life * 400} w={7} h={7} c="#3a1e14" o={1 - life * 0.5} />; })}
      {quake && <Rf x={0} y={500} w={360} h={4} c="#0a0404" />}
    </Stage>
  );
};
export const DayCounter: React.FC<{n: number}> = ({n}) => {
  const t = useT();
  const night = t % 1 < 0.5;
  return (
    <Stage cam={cam(1.05, 180, 420)}>
      <Bands c={night ? NIGHT_SKY : DUSK_SKY} />{night && <Stars t={t * 3} n={50} h={340} />}
      <g shapeRendering="auto"><circle cx={-20 + ((t % 1) * 400)} cy={200} r={22} fill={night ? '#e8ecf6' : '#ffb06a'} /></g>
      <g shapeRendering="auto"><path d="M-20 520 L40 220 L120 260 L180 170 L250 240 L320 200 L380 520 Z" fill="#3a1e18" /></g>
      <Rf x={0} y={500} w={360} h={140} c="#2a140e" />
      <text x={180} y={420} fontSize={110} textAnchor="middle" fill="#f9d77a" fontFamily="sans-serif" fontWeight={900}>{Math.min(n, 1 + Math.floor(t * 1.2))}</text>
    </Stage>
  );
};

// ---------- 'Ad and the wind ----------
const palm = (x: number, y: number, fallen: boolean, k: string | number) => fallen ? <g key={k}><Rf x={x} y={y - 8} w={80} h={10} c="#6e4a2a" /><Rf x={x} y={y - 8} w={80} h={3} c="#8a6a42" /><Rf x={x + 2} y={y - 6} w={6} h={6} c="#2a1a0e" /></g> : <g key={k}><Rf x={x} y={y - 120} w={8} h={120} c="#6e4a2a" />{[-1, 1].map((d) => <Rf key={d} x={d < 0 ? x - 30 : x + 8} y={y - 124} w={30} h={6} c="#3a6a2a" />)}<Rf x={x - 10} y={y - 132} w={28} h={8} c="#4a7a32" /></g>;
export const AdCity: React.FC<{giants?: boolean; wind?: number; fallen?: boolean; hook?: boolean}> = ({giants, wind = 0, fallen, hook}) => {
  const t = useT();
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.35, 1.1) : ez(t, 0, 4, 1.05, 1.2), 180, 440, wind ? Math.sin(t * 45) * 3 * wind : 0)}>
      <Bands c={wind ? ['#3a2a1a', '#5a3a1e', '#7a5028', '#9a6a32', '#b0803e'] : DAWN_SKY} />
      {[20, 110, 250].map((x, i) => <g key={i}><Rf x={x} y={180 + i * 20} w={70} h={330} c={wind ? '#4a3220' : '#c8a070'} />{Array.from({length: 5}, (_, k) => <Rf key={k} x={x + 12 + (k % 2) * 26} y={220 + i * 20 + k * 55} w={18} h={28} c="#3a2618" />)}</g>)}
      <Rf x={0} y={500} w={360} h={140} c={wind ? '#6a4a2a' : '#d8b47a'} />
      {fallen ? [30, 140, 230].map((x, i) => palm(x, 540 + i * 20, true, i)) : [60, 300].map((x, i) => palm(x, 510, false, i))}
      {giants && !fallen && [90, 170, 250].map((x, i) => <PixG key={i} rows={villager(['R', 'o', 'e'][i], 0)} palette={wind ? SHADOW : PAL} x={x - 24 + (wind ? Math.sin(t * 20 + i) * 3 : 0)} y={360} s={12} smooth />)}
      {wind > 0 && Array.from({length: 70}, (_, i) => { const x = ((random('wx' + i) * 460 + t * 700) % 460) - 60; return <Rf key={i} x={x} y={random('wy' + i) * 640} w={30 + random('wl' + i) * 40} h={2} c="#e8c890" o={0.35 * wind} />; })}
    </Stage>
  );
};

// ---------- The man who died 100 years ----------
const donkey = raster(22, 16, (set, H) => { H.ellipse(10, 7, 7, 3.5, 'e'); H.rect(16, 2, 3, 6, 'e'); H.ellipse(19, 3, 2.5, 2, 'e'); H.rect(17, 0, 1, 2, 'e'); H.rect(19, 0, 1, 2, 'e'); for (const x of [5, 8, 13, 15]) H.rect(x, 10, 2, 6, 'e'); H.rect(2, 6, 2, 3, 'E'); });
export const Ruins: React.FC<{sleeper?: boolean; years?: boolean; wake?: boolean}> = ({sleeper, years, wake}) => {
  const t = useT();
  const season = years ? Math.floor(t * 3) % 4 : 1;
  const sky = years ? [DAWN_SKY, DUSK_SKY, NIGHT_SKY, ['#b8c8d8', '#c8d4e0', '#d8e0e8', '#e0e6ea', '#e8eaec']][season] : DUSK_SKY;
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.05, 1.2), 180, 450)}>
      <Bands c={sky} />
      {[[20, 340, 60, 160], [100, 380, 40, 120], [230, 320, 70, 180], [310, 400, 40, 100]].map(([x, y, w, h], i) => <g key={i}><Rf x={x} y={y} w={w} h={h} c="#7a6a5a" />{Array.from({length: 3}, (_, k) => <Rf key={k} x={x + random('cr' + i + k) * w} y={y - 6} w={10} h={8} c="#7a6a5a" />)}</g>)}
      <Rf x={0} y={500} w={360} h={140} c={season === 3 ? '#e0e6ea' : '#8a7a5a'} />
      <Rf x={260} y={380} w={10} h={120} c="#4a3220" /><g shapeRendering="auto"><circle cx={265} cy={370} r={40} fill={season === 3 ? '#c8d0d8' : season === 1 ? '#a85a2a' : '#4a7a32'} /></g>
      {sleeper && <g transform={wake ? '' : 'translate(210 500) rotate(-90) translate(-210 -500)'}><PixG rows={villager('c', 0)} palette={PAL} x={wake ? 200 : 196} y={wake ? 458 : 470} s={6} smooth /></g>}
      {years && <text x={180} y={300} fontSize={70} textAnchor="middle" fill="#f9d77a" fontFamily="sans-serif" fontWeight={900}>{Math.min(100, Math.floor(t * 22))} YEARS</text>}
    </Stage>
  );
};
export const Food: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 3, 1.4, 1.6), 180, 470)}>
      <Rf x={0} y={0} w={360} h={640} c="#3a2e26" /><Rf x={0} y={500} w={360} h={140} c="#6e5232" />
      <g shapeRendering="auto"><ellipse cx={180} cy={500} rx={60} ry={14} fill="#a8804a" />{[[160, 488], [178, 484], [196, 488], [170, 478], [188, 478]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill={i % 2 ? '#6a2a4a' : '#7a3a5a'} />)}<rect x={220} y={460} width={20} height={36} fill="#8aa0b0" /></g>
      {Array.from({length: 12}, (_, i) => <Rf key={i} x={150 + random('fs' + i) * 90} y={450 + random('ft' + i) * 50} w={3} h={3} c="#fff6d0" o={(Math.sin(t * 6 + i) + 1) / 2} />)}
    </Stage>
  );
};
// Bones gather, then flesh covers them.
export const Bones: React.FC = () => {
  const t = useT();
  const gather = ez(t, 0.2, 2.2, 0, 1);
  const flesh = ez(t, 2.4, 3.6, 0, 1);
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.3, 1.5), 180, 470)}>
      <Bands c={DUSK_SKY} /><Rf x={0} y={500} w={360} h={140} c="#8a7a5a" />
      {Array.from({length: 18}, (_, i) => { const tx = 140 + (i % 6) * 13; const ty = 440 + Math.floor(i / 6) * 18; const sx = 20 + random('bx' + i) * 320; const sy = 520 + random('by' + i) * 60; return <Rf key={i} x={sx + (tx - sx) * gather} y={sy + (ty - sy) * gather} w={i % 3 ? 12 : 4} h={i % 3 ? 3 : 14} c="#efe6d0" o={1 - flesh} />; })}
      <g opacity={flesh}><PixG rows={donkey} palette={PAL} x={130} y={432} s={4} smooth /></g>
      {gather > 0.95 && flesh < 1 && <g shapeRendering="auto"><circle cx={180} cy={465} r={70} fill="#fff6d0" opacity={0.15} /></g>}
    </Stage>
  );
};

// ---------- Ibrahim and the four birds ----------
const BIRD_COLORS = ['#c8402a', '#2a6ac8', '#e0a030', '#3a9a5a'];
export const FourHills: React.FC<{come?: boolean; hook?: boolean}> = ({come, hook}) => {
  const t = useT();
  const hills = [[40, 360], [320, 360], [70, 470], [290, 470]];
  const p = come ? ez(t, 0.6, 2.6, 0, 1) : 0;
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.3, 1.1) : ez(t, 0, 4, 1.05, 1.15), 180, 430)}>
      <Bands c={come ? DAWN_SKY : DUSK_SKY} />
      {hills.map(([x, y], i) => <g key={i} shapeRendering="auto"><path d={`M${x - 70} ${y + 140} Q${x} ${y - 30} ${x + 70} ${y + 140} Z`} fill={['#7a5c40', '#8a6a4a', '#6e5236', '#806046'][i]} /></g>)}
      <Rf x={0} y={540} w={360} h={100} c="#8a7050" />
      <Light x={180} y={500} r={12} t={t} />
      {hills.map(([x, y], i) => { const bx = x + (180 - x) * p; const by = y - 10 + (470 - y) * p - Math.sin(p * Math.PI) * 60; return <PixG key={'b' + i} rows={bird(Math.floor(t * 8 + i) % 2 === 0)} palette={{...PAL, B: BIRD_COLORS[i]}} x={bx - 12 + (p > 0.98 ? (i - 1.5) * 20 : 0)} y={by} s={3} />; })}
      {come && p > 0.95 && Array.from({length: 16}, (_, i) => { const life = (t * 0.8 + random('fh' + i)) % 1; const a = random('fa' + i) * Math.PI * 2; return <Rf key={i} x={180 + Math.cos(a) * 90 * life} y={470 + Math.sin(a) * 90 * life} w={3} h={3} c="#fff6d0" o={1 - life} />; })}
    </Stage>
  );
};

// ---------- Dawud: the mountains and the iron ----------
export const Echo: React.FC<{birds?: boolean; hook?: boolean}> = ({birds, hook}) => {
  const t = useT();
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3.5, 1.3, 1.05) : ez(t, 0, 4, 1.05, 1.2), 180, 420)}>
      <Bands c={DAWN_SKY} />
      <g shapeRendering="auto"><path d="M-30 520 L60 250 L130 360 L200 200 L280 330 L330 240 L400 520 Z" fill="#6a7a8a" /><path d="M-30 520 L40 380 L120 450 L210 360 L300 440 L400 520 Z" fill="#4a5a6a" /></g>
      {Array.from({length: 5}, (_, i) => { const r = ((t * 70 + i * 50) % 250); return <g key={i} shapeRendering="auto"><circle cx={180} cy={470} r={r} fill="none" stroke="#fff6d0" strokeWidth={2} opacity={(1 - r / 250) * 0.6} /></g>; })}
      <Rf x={0} y={500} w={360} h={140} c="#8a7050" />
      <Light x={180} y={470} r={12} t={t} />
      {birds && Array.from({length: 10}, (_, i) => { const a = t * 0.9 + (i / 10) * Math.PI * 2; return <PixG key={i} rows={bird(Math.floor(t * 8 + i) % 2 === 0)} palette={PAL} x={180 + Math.cos(a) * 120 - 12} y={330 + Math.sin(a) * 50} s={3} />; })}
    </Stage>
  );
};
export const Forge: React.FC<{armor?: boolean}> = ({armor}) => {
  const t = useT();
  const glow = 0.7 + 0.3 * Math.sin(t * 6);
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.15, 1.4), 180, 460)}>
      <Rf x={0} y={0} w={360} h={640} c="#1e1612" />
      <g shapeRendering="auto"><circle cx={180} cy={470} r={140} fill="#ef6a2a" opacity={0.12 * glow} /></g>
      <Rf x={0} y={520} w={360} h={120} c="#3a2a22" /><Rf x={110} y={500} w={140} h={24} c="#4a4a52" />
      {armor
        ? <g>{Array.from({length: 7}, (_, r) => Array.from({length: 7}, (_, c) => { const on = r * 7 + c < t * 18; return <g key={r + '-' + c} shapeRendering="auto" opacity={on ? 1 : 0.15}><circle cx={140 + c * 13 + (r % 2) * 6} cy={330 + r * 13} r={6} fill="none" stroke="#c8ccd2" strokeWidth={3} /></g>; }))}</g>
        : <g><Rf x={130 + Math.sin(t * 2) * 4} y={480} w={100} h={16} c={`rgb(${200 + 55 * glow},${90 + 60 * glow},40)`} />{Array.from({length: 14}, (_, i) => { const life = (t * 2 + random('fg' + i)) % 1; return <Rf key={i} x={180 + (random('fx' + i) - 0.5) * 80 * life} y={480 - life * 90} w={3} h={3} c="#f9c440" o={1 - life} />; })}</g>}
      <Light x={300} y={480} r={9} t={t} />
    </Stage>
  );
};
