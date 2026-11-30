import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL, SHADOW, villager} from '../alfil/sprites';
import {sujood} from '../musa/Musa';
import {Kaaba} from '../alfil/scenery';
import {Stage, Rf, cam, ez, useT, Light, Flames} from '../fx/fx';
import {Bands, Stars, NIGHT_SKY, DUSK_SKY, DAWN_SKY} from '../fx/scenes';

// Scenes for the Dec 1 curiosity batch. Prophets only as light; people faceless.
const C = ['g', 'b', 'c', 'n', 'M', 'r', 'P', 'e', 'o'];
const Moon: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 22}) => <g shapeRendering="auto"><circle cx={x} cy={y} r={r * 1.8} fill="#f6efdc" opacity={0.12} /><circle cx={x} cy={y} r={r} fill="#f6efdc" /></g>;

// ---------- Musa and the fire ----------
export const DesertNight: React.FC<{fire?: boolean; walk?: boolean; hook?: boolean}> = ({fire = true, walk, hook}) => {
  const t = useT();
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.35, 1.1) : ez(t, 0, 4, 1.05, 1.2), 180, 430)}>
      <Bands c={NIGHT_SKY} /><Stars t={t} n={90} h={380} />
      <g shapeRendering="auto"><path d="M120 520 L240 250 L300 300 L380 520 Z" fill="#2a2234" /></g>
      {fire && <><g shapeRendering="auto"><circle cx={245} cy={250} r={40 + 6 * Math.sin(t * 5)} fill="#f9a23a" opacity={0.25} /></g><Flames x={232} y={258} w={26} h={30} t={t} n={30} /></>}
      <Rf x={0} y={500} w={360} h={140} c="#3a3040" />
      {Array.from({length: 30}, (_, i) => { const x = ((random('sn' + i) * 400 - t * 40) % 400 + 400) % 400 - 20; return <Rf key={i} x={x} y={300 + random('sy' + i) * 300} w={10} h={1} c="#cfd8e8" o={0.4} />; })}
      <Light x={70 + (walk ? t * 20 : 0)} y={480} r={9} t={t} />
      {!walk && [30, 48].map((x, i) => <PixG key={i} rows={villager(i ? 'n' : 'P', 0)} palette={PAL} x={x} y={470 + i * 4} s={4} smooth />)}
    </Stage>
  );
};
export const Bush: React.FC<{sandals?: boolean; snake?: number}> = ({sandals, snake = 0}) => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.15, 1.35), 180, 440, snake > 0 && t < 0.5 ? Math.sin(t * 60) * 3 : 0)}>
      <Bands c={['#1a1030', '#2a1838', '#3e1f3a', '#5a2a3a', '#7a3a3a']} /><Stars t={t} n={40} h={260} />
      <g shapeRendering="auto"><circle cx={240} cy={420} r={130} fill="#fff1c0" opacity={0.12 + 0.04 * Math.sin(t * 3)} /></g>
      <Rf x={0} y={500} w={360} h={140} c="#4a3a3a" />
      <g shapeRendering="auto">{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={220 + (i % 4) * 14} cy={470 - Math.floor(i / 4) * 16} rx={14} ry={11} fill="#3a7a32" />)}</g>
      <Flames x={212} y={470} w={60} h={70} t={t} n={60} />
      <Light x={110} y={470} r={11} t={t} />
      {sandals && <><Rf x={80} y={500} w={14} h={5} c="#6e4a2a" /><Rf x={98} y={502} w={14} h={5} c="#6e4a2a" /></>}
      {snake > 0 ? <g>{Array.from({length: 16}, (_, i) => { const p = ez(t, 0.2, 1, 0, 1); return <Rf key={i} x={130 + i * 6} y={500 + Math.sin(i * 0.9 + t * 10) * 5 * p} w={7} h={7} c={p > 0.5 ? '#5a7a2a' : '#6e4a2a'} />; })}<Rf x={226} y={496 + Math.sin(t * 10 + 14) * 5} w={10} h={9} c="#4a6a22" /></g> : null}
    </Stage>
  );
};

// ---------- Yusuf's dream ----------
export const Dream: React.FC<{bow?: number; hook?: boolean}> = ({bow = 0, hook}) => {
  const t = useT();
  const p = ez(t, 0.3, 2.5, 0, 1) * bow;
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3.5, 1.3, 1.05) : ez(t, 0, 4, 1.05, 1.2), 180, 380)}>
      <Bands c={['#06081a', '#0b1024', '#111833', '#18213f', '#1e2a4a']} /><Stars t={t} n={60} h={600} />
      {Array.from({length: 11}, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; const r = 150 - p * 60; const x = 180 + Math.cos(a) * r; const y = 300 + Math.sin(a) * r * 0.9 + p * 60; return <g key={i} shapeRendering="auto"><circle cx={x} cy={y} r={7} fill="#fff6d0" opacity={0.25} /><polygon points={`${x},${y - 6} ${x + 2},${y - 2} ${x + 6},${y} ${x + 2},${y + 2} ${x},${y + 6} ${x - 2},${y + 2} ${x - 6},${y} ${x - 2},${y - 2}`} fill="#fffbe0" /></g>; })}
      <g shapeRendering="auto"><circle cx={70 + p * 50} cy={150 + p * 160} r={24} fill="#ffcc6a" /><circle cx={290 - p * 50} cy={150 + p * 160} r={18} fill="#e8ecf6" /></g>
      <Light x={180} y={470} r={9} t={t} />
      <Rf x={0} y={520} w={360} h={120} c="#141022" />
    </Stage>
  );
};
export const Trials: React.FC<{stage: 'well' | 'prison'}> = ({stage}) => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 3, 1.2, 1.4), 180, 420)}>
      <Rf x={0} y={0} w={360} h={640} c="#0a0808" />
      {stage === 'well' ? <g shapeRendering="auto"><ellipse cx={180} cy={150} rx={120} ry={30} fill="#3a4a6a" /><rect x={60} y={150} width={240} height={420} fill="#1a1414" /><rect x={60} y={150} width={14} height={420} fill="#2a2220" /><rect x={286} y={150} width={14} height={420} fill="#2a2220" /><ellipse cx={180} cy={560} rx={100} ry={14} fill="#1a2a3a" /></g>
        : <g><Rf x={40} y={160} w={280} h={360} c="#2a2420" />{Array.from({length: 8}, (_, i) => <Rf key={i} x={60 + i * 34} y={160} w={8} h={360} c="#5a5a62" />)}<Rf x={40} y={150} w={280} h={14} c="#5a5a62" /></g>}
      <Light x={180} y={stage === 'well' ? 530 : 450} r={9} t={t} />
    </Stage>
  );
};
export const Throne: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 4, 1.05, 1.2), 180, 420)}>
      <Bands c={DAWN_SKY} />
      <Rf x={40} y={220} w={280} h={300} c="#e8d4a0" />{[60, 120, 230, 290].map((x, i) => <Rf key={i} x={x} y={240} w={18} h={280} c="#c8b080" />)}
      <Rf x={140} y={320} w={80} h={120} c="#d4a73a" /><Rf x={130} y={300} w={100} h={26} c="#d4a73a" />
      <Light x={180} y={380} r={13} t={t} />
      <Rf x={0} y={500} w={360} h={140} c="#c8a070" />
      {Array.from({length: 7}, (_, i) => <PixG key={i} rows={sujood} palette={{...PAL, P: ['#7e2f22', '#1f5f5c', '#6b3fa0', '#a8432f', '#24503a', '#5a3a22', '#2a4a8a'][i]}} x={20 + i * 46} y={530 + (i % 2) * 14} s={2.4} smooth />)}
      {Array.from({length: 11}, (_, i) => <Rf key={'s' + i} x={30 + i * 30} y={120 + Math.sin(t * 2 + i) * 6} w={4} h={4} c="#fff6d0" o={0.8} />)}
    </Stage>
  );
};

// ---------- The owners of the garden ----------
export const Garden: React.FC<{state: 'lush' | 'plot' | 'burn' | 'ash'; hook?: boolean}> = ({state, hook}) => {
  const t = useT();
  const night = state === 'plot' || state === 'burn';
  const black = state === 'ash' ? 1 : state === 'burn' ? ez(t, 0.4, 3, 0, 1) : 0;
  const tree = (x: number, i: number) => {
    const leaf = black > 0 ? `rgb(${Math.round(58 - 30 * black)},${Math.round(122 - 100 * black)},${Math.round(50 - 30 * black)})` : '#3a7a32';
    return <g key={i}><Rf x={x - 4} y={380} w={8} h={120} c={black > 0.6 ? '#1a1410' : '#6e4a2a'} /><g shapeRendering="auto"><circle cx={x} cy={370} r={34} fill={leaf} /></g>{black < 0.4 && Array.from({length: 5}, (_, k) => <g key={k} shapeRendering="auto"><circle cx={x - 18 + k * 9} cy={362 + (k % 2) * 14} r={4} fill="#c8402a" /></g>)}</g>;
  };
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.3, 1.1) : ez(t, 0, 4, 1.05, 1.2), 180, 430, state === 'burn' ? Math.sin(t * 30) * 1.5 : 0)}>
      <Bands c={night ? NIGHT_SKY : state === 'ash' ? ['#8a8a90', '#9a9aa0', '#aaaaae', '#bababa', '#c8c4be'] : DAWN_SKY} />
      {night && <Stars t={t} n={50} h={300} />}
      <Rf x={0} y={500} w={360} h={140} c={black > 0.5 ? '#2a2420' : '#6a8a3a'} />
      {[50, 130, 210, 290].map(tree)}
      {state === 'burn' && Array.from({length: 40}, (_, i) => { const life = (t * 1.2 + random('ab' + i)) % 1; return <Rf key={i} x={20 + random('ax' + i) * 320} y={400 - life * 200} w={3} h={3} c={i % 3 ? '#ef6a2a' : '#3a3030'} o={1 - life} />; })}
      {(state === 'plot' || state === 'ash') && Array.from({length: 3}, (_, i) => <PixG key={i} rows={villager(['R', 'o', 'M'][i], 0)} palette={night ? SHADOW : PAL} x={110 + i * 40} y={520} s={5} smooth />)}
      {state === 'lush' && Array.from({length: 4}, (_, i) => <PixG key={i} rows={villager(['e', 'c', 'e', 'c'][i], 0)} palette={PAL} x={20 + i * 30} y={530} s={4} smooth />)}
    </Stage>
  );
};

// ---------- The Night Journey ----------
export const Journey: React.FC<{phase: 'makkah' | 'flight' | 'aqsa' | 'ascend'; hook?: boolean}> = ({phase, hook}) => {
  const t = useT();
  const fx = ez(t, 0.2, 3, 40, 320);
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.3, 1.05) : ez(t, 0, 4, 1.05, 1.2), 180, phase === 'ascend' ? 320 - t * 20 : 430)}>
      <Bands c={phase === 'ascend' ? ['#02030a', '#060a1a', '#0b1024', '#111833', '#18213f'] : NIGHT_SKY} /><Stars t={t} n={phase === 'ascend' ? 160 : 90} h={phase === 'ascend' ? 640 : 420} />
      {phase !== 'ascend' && <Moon x={290} y={110} r={18} />}
      {phase === 'makkah' && <><Rf x={0} y={500} w={360} h={140} c="#2a2236" /><Kaaba x={124} y={404} s={4} /><Light x={180} y={360} r={10} t={t} /></>}
      {phase === 'flight' && <><Rf x={0} y={540} w={360} h={100} c="#1e1a2a" />{Array.from({length: 18}, (_, i) => <Rf key={i} x={fx - 10 - i * 10} y={300 - Math.sin((fx - i * 10) / 100) * 40} w={6} h={3} c="#fff6d0" o={1 - i / 18} />)}<Light x={fx} y={300 - Math.sin(fx / 100) * 40} r={10} t={t} /><g shapeRendering="auto"><path d="M-20 560 Q60 520 140 560 Q240 510 380 560 L380 640 L-20 640 Z" fill="#14101e" /></g></>}
      {phase === 'aqsa' && <><Rf x={0} y={500} w={360} h={140} c="#2a2236" /><Rf x={80} y={360} w={200} h={140} c="#4a4458" /><g shapeRendering="auto"><path d="M130 360 Q180 280 230 360 Z" fill="#8a8494" /></g>{Array.from({length: 12}, (_, i) => <g key={i} opacity={0.75}><Light x={60 + (i % 6) * 48} y={540 + Math.floor(i / 6) * 34} r={5} t={t + i} /></g>)}<Light x={180} y={480} r={11} t={t} /></>}
      {phase === 'ascend' && <>{Array.from({length: 7}, (_, i) => { const y = 560 - i * 90 + t * 60; return <g key={i} shapeRendering="auto" opacity={0.5}><ellipse cx={180} cy={y} rx={170} ry={18} fill="none" stroke="#fff6d0" strokeWidth={2} /></g>; })}<Light x={180} y={360} r={12} t={t} /><text x={180} y={200} fontSize={90} textAnchor="middle" fill="#f9d77a" fontFamily="sans-serif" fontWeight={900}>{Math.min(7, 1 + Math.floor(t * 2))}</text></>}
    </Stage>
  );
};
export const FivePrayers: React.FC = () => {
  const t = useT();
  const skies = [['#7fb6e0', '#f6d6a2'], ['#6fa8dc', '#d8e8f0'], ['#e8b070', '#f6dcb0'], ['#7a4448', '#c86a3a'], ['#0b1024', '#1e2a4a']];
  return (
    <Stage cam={cam(1.05, 180, 400)}>
      <Rf x={0} y={0} w={360} h={640} c="#0f2a20" />
      {skies.map(([a, b], i) => { const on = t > 0.3 + i * 0.4; return <g key={i} opacity={on ? 1 : 0.15}><Rf x={30} y={140 + i * 80} w={300} h={64} c={a} /><Rf x={30} y={172 + i * 80} w={300} h={32} c={b} /><PixG rows={sujood} palette={{...PAL, P: '#2f6b4a'}} x={160} y={160 + i * 80} s={1.8} smooth /></g>; })}
    </Stage>
  );
};

// ---------- The moon splitting ----------
export const MoonSplit: React.FC<{split?: number; crowd?: boolean; hook?: boolean}> = ({split = 0, crowd, hook}) => {
  const t = useT();
  const p = split === 2 ? 1 : split > 0 ? ez(t, 0.3, 1.8, 0, 1) : 0;
  return (
    <Stage cam={cam(hook ? ez(t, 0, 3, 1.25, 1.05) : ez(t, 0, 4, 1.05, 1.2), 180, 380, split === 1 && t > 0.3 && t < 0.9 ? Math.sin(t * 60) * 3 : 0)}>
      <Bands c={NIGHT_SKY} /><Stars t={t} n={100} h={420} />
      <g shapeRendering="auto">
        <circle cx={180} cy={240 - p * 70} r={70} fill="#f6efdc" opacity={0.08} />
        <path d={`M${180 - 44} ${240 - p * 80} A44 44 0 0 1 ${180 + 44} ${240 - p * 80} Z`} fill="#f6efdc" />
        <path d={`M${180 - 44} ${244 + p * 150} A44 44 0 0 0 ${180 + 44} ${244 + p * 150} Z`} fill="#f6efdc" />
      </g>
      <g shapeRendering="auto"><path d="M60 520 L180 330 L300 520 Z" fill="#241c2e" /></g>
      <Rf x={0} y={500} w={360} h={140} c="#1e1826" />
      {crowd && Array.from({length: 9}, (_, i) => <PixG key={i} rows={villager(C[i], 0)} palette={SHADOW} x={10 + i * 38} y={540 + (i % 2) * 12} s={5} smooth />)}
      {crowd && <Light x={60} y={520} r={9} t={t} />}
    </Stage>
  );
};
