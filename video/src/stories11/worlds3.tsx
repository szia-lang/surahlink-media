import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT, Light} from '../fx/fx';
import {Bands, Stars, Rain} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';

// Dec 6 playbook worlds. Owner (Dec 5): the hook visual must BE the dua's topic, big, on frame 0, and keep transforming
// with every taught line (the debt mountain / bedroom / cloud-ceiling videos won because of this).
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const calmOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n / total : mode === 'apply' ? 1 : 0);

// 9. ANGER: a giant kettle boiling over on the stove; each line turns the flame down until the water is still.
export const KettleWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const calm = calmOf(mode, n, total);
  const heat = mode === 'lean' ? 1 + ez(t, 0.3, 3, 0, 0.6) : mode === 'snap' ? 1.2 : 1 - calm;
  const shake = heat > 0.2 ? Math.sin(t * 40) * heat * 1.6 : 0;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.12 : ez(t, 0, 4, 1.04, 1.14), 180, 420, mode === 'lean' ? Math.sin(t * 25) * 1.2 : 0)}>
      <Rf x={0} y={0} w={360} h={640} c={heat > 1 ? '#3a1c1a' : '#22262e'} />
      {Array.from({length: 10}, (_, i) => <Rf key={i} x={i * 38} y={0} w={2} h={470} c="#2c3038" />)}
      <Rf x={0} y={470} w={360} h={170} c="#4a4048" /><Rf x={0} y={466} w={360} h={8} c="#6a6068" />
      <Rf x={70} y={452} w={220} h={18} c="#1a1a1e" />
      {heat > 0.05 && Array.from({length: 9}, (_, i) => { const h = (10 + random('fl' + i) * 14) * Math.min(1.6, heat) * (0.8 + 0.3 * Math.sin(t * 18 + i)); return <g key={i} shapeRendering="auto"><polygon points={`${110 + i * 16},452 ${118 + i * 16},${452 - h} ${126 + i * 16},452`} fill={i % 2 ? '#ff7a2a' : '#3a8aff'} opacity={0.9} /></g>; })}
      <g transform={`translate(${shake} 0)`} shapeRendering="auto">
        <ellipse cx={180} cy={380} rx={95} ry={78} fill="#b8bcc6" /><ellipse cx={162} cy={360} rx={40} ry={34} fill="#d8dce4" opacity={0.6} />
        <rect x={130} y={292} width={100} height={14} rx={6} fill="#9aa0aa" transform={heat > 0.6 ? `rotate(${Math.sin(t * 30) * 4 * heat} 180 299)` : undefined} />
        <rect x={168} y={278} width={24} height={14} rx={4} fill="#3a3a42" />
        <path d="M268 360 Q310 330 318 300" stroke="#9aa0aa" strokeWidth={16} fill="none" />
        <path d="M100 340 Q60 360 96 420" stroke="#3a3a42" strokeWidth={10} fill="none" />
        {heat > 1.1 && Array.from({length: 6}, (_, i) => { const life = (t * 1.2 + i / 6) % 1; return <rect key={i} x={110 + i * 26} y={300 + life * 150} width={5} height={8} fill="#cfe6ff" opacity={1 - life} />; })}
      </g>
      {heat > 0.05 && Array.from({length: Math.round(24 * Math.min(1.5, heat))}, (_, i) => { const life = (t * (0.9 + heat * 0.6) + random('s' + i)) % 1; const x = 318 + (random('sx' + i) - 0.3) * 40 + life * 30; return <g key={i} shapeRendering="auto"><circle cx={x} cy={296 - life * 260} r={6 + life * 22} fill="#e8eef6" opacity={(1 - life) * 0.55} /></g>; })}
      {heat > 1 && <Rf x={0} y={0} w={360} h={640} c="#ff3a1a" o={0.08 + 0.05 * Math.sin(t * 12)} />}
      {calm > 0 && <g shapeRendering="auto"><circle cx={180} cy={360} r={160} fill="#fff6d0" opacity={0.07 * calm} /></g>}
      {mode !== 'snap' && amir(calm > 0.5 ? 'dua' : 'idle', 12, 398)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 10. RAIN: a huge storm over the city; each line turns the downpour gentle and grows green, then the sun breaks.
export const StormWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const calm = calmOf(mode, n, total);
  const storm = mode === 'lean' ? 1 + ez(t, 0.3, 3, 0, 0.5) : mode === 'snap' ? 0.9 : 1 - calm * 0.8;
  const flash = storm > 0.8 && Math.floor(t * 2.2) % 5 === 0;
  const green = calm;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.12 : ez(t, 0, 4, 1.04, 1.14), 180, 420)}>
      <Bands c={calm > 0.6 ? ['#8ab0d0', '#a2c2dc', '#bad2e6', '#d2e2ee', '#e8f0f6'] : ['#1a1e2a', '#22283a', '#2a3246', '#323c52', '#3a465e']} />
      {calm > 0.9 && <g shapeRendering="auto">{['#e85a5a', '#f0b040', '#f0e050', '#60c060', '#5090e0'].map((c, i) => <path key={i} d={`M20 ${400 + i * 8} Q180 ${150 + i * 8} 340 ${400 + i * 8}`} stroke={c} strokeWidth={7} fill="none" opacity={0.55} />)}<circle cx={300} cy={110} r={26} fill="#fff4c8" /></g>}
      {Array.from({length: 11}, (_, i) => <g key={i} shapeRendering="auto"><ellipse cx={i * 36 - 10 + Math.sin(t * 0.5 + i) * 5} cy={70 + (i % 3) * 22} rx={58} ry={40} fill={calm > 0.6 ? '#e6ecf2' : i % 2 ? '#2a2e3a' : '#343a48'} opacity={1 - calm * 0.5} /></g>)}
      {[0, 46, 96, 150, 206, 262, 316].map((x, i) => <g key={i}><Rf x={x} y={300 + (i % 3) * 36} w={42} h={260} c={calm > 0.6 ? '#7a8aa0' : '#161a24'} />{Array.from({length: 8}, (_, k) => <Rf key={k} x={x + 6 + (k % 2) * 18} y={316 + (i % 3) * 36 + Math.floor(k / 2) * 44} w={10} h={14} c="#f9d77a" o={random('w' + i + k) > 0.45 ? 0.75 - calm * 0.5 : 0.08} />)}</g>)}
      <Rf x={0} y={540} w={360} h={100} c={green > 0.3 ? '#3a7a3a' : '#20242c'} />
      {green > 0 && Array.from({length: 26}, (_, i) => { const h = green * (8 + random('g' + i) * 22); return <g key={i}><Rf x={6 + i * 14} y={540 - h} w={3} h={h} c="#4aa04a" /><Rf x={4 + i * 14} y={540 - h} w={7} h={5} c={i % 4 ? '#6ac06a' : '#f0d050'} /></g>; })}
      <Rain t={t} n={Math.round(40 + 150 * Math.min(1.4, storm))} o={0.25 + 0.3 * Math.min(1, storm)} />
      {flash && <Rf x={0} y={0} w={360} h={640} c="#d8e4ff" o={0.3} />}
      {mode !== 'snap' && amir(calm > 0.4 ? 'dua' : 'idle', 156, 468)}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};

// 11. HASBUNALLAH: a towering fire; Ibrahim ﷺ is never drawn, only a soft light inside it. Each line cools the flames
// (orange -> blue-white) until it is a garden: "O fire, be coolness and safety upon Abraham" (21:69).
export const FireWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const cool = calmOf(mode, n, total);
  const size = mode === 'lean' ? 1 + ez(t, 0.3, 3, 0, 0.35) : mode === 'snap' ? 1.25 : 1 - cool * 0.55;
  const hot = ['#ff3a1a', '#ff7a2a', '#ffb03a', '#ffe08a'], cold = ['#5a9aff', '#8ac0ff', '#c0e0ff', '#f2f8ff'];
  const col = (i: number) => (cool > 0.5 ? cold[i] : hot[i]);
  return (
    <Stage cam={cam(mode === 'hook' ? 1.1 : ez(t, 0, 4, 1.03, 1.12), 180, 400, mode === 'lean' ? Math.sin(t * 20) * 1 : 0)}>
      <Bands c={cool > 0.5 ? ['#0e1a2a', '#132236', '#182a42', '#1e324e', '#243a5a'] : ['#1a0806', '#2a0e08', '#3a140a', '#4a1c0c', '#5a240e']} /><Stars t={t} n={cool > 0.5 ? 40 : 10} h={260} />
      <Rf x={0} y={520} w={360} h={120} c={cool > 0.8 ? '#2a5a2a' : '#2a1a14'} />
      {Array.from({length: 4}, (_, layer) => Array.from({length: 13}, (_, i) => {
        const base = 30 + i * 25; const h = (330 - layer * 70) * size * (0.55 + 0.45 * random('h' + layer + i)) * (0.85 + 0.15 * Math.sin(t * (6 + layer) + i * 1.7));
        return <g key={layer + '-' + i} shapeRendering="auto"><polygon points={`${base - 22 + layer * 4},525 ${base + Math.sin(t * 5 + i) * 6},${525 - h} ${base + 22 - layer * 4},525`} fill={col(layer)} opacity={0.92} /></g>;
      }))}
      {Array.from({length: 30}, (_, i) => { const life = (t * 0.7 + random('e' + i)) % 1; return <Rf key={i} x={30 + random('ex' + i) * 300 + Math.sin(t * 3 + i) * 10} y={500 - life * 460 * size} w={3} h={3} c={cool > 0.5 ? '#e0f0ff' : '#ffd36a'} o={1 - life} />; })}
      {cool > 0.75 && Array.from({length: 22}, (_, i) => <g key={'f' + i}><Rf x={14 + i * 15} y={510 - (i % 3) * 6} w={3} h={14 + (i % 3) * 6} c="#4aa04a" /><Rf x={11 + i * 15} y={506 - (i % 3) * 6} w={9} h={7} c={['#f0e8ff', '#ffd0e0', '#fff0a0'][i % 3]} /></g>)}
      <Light x={180} y={430} r={16} t={t} />
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};

// 12. SICK: a hospital room at night, monitor beeping; each line brings warm light in; morning through the window at the end.
// The patient is a faceless shape under a blanket. No promise of a cure (guardrail in the config).
export const HospitalWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const warm = calmOf(mode, n, total);
  const beat = (t * (mode === 'lean' ? 2.2 : 1.2)) % 1;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.12 : ez(t, 0, 4, 1.04, 1.14), 180, 420, mode === 'lean' ? Math.sin(t * 8) : 0)}>
      <Rf x={0} y={0} w={360} h={640} c="#1a2430" />
      <Rf x={210} y={110} w={120} h={150} c={warm > 0.8 ? '#f6c890' : '#0a1220'} /><Rf x={266} y={110} w={6} h={150} c="#3a4656" /><Rf x={210} y={182} w={120} h={6} c="#3a4656" />
      {warm < 0.8 && <Stars t={t} n={8} h={120} />}
      <Rf x={0} y={520} w={360} h={120} c="#2a3440" />{Array.from({length: 8}, (_, i) => <Rf key={i} x={i * 48} y={520} w={2} h={120} c="#24303c" />)}
      <Rf x={40} y={330} w={22} h={40} c="#4a5666" /><Rf x={52} y={250} w={3} h={270} c="#8a96a6" /><Rf x={40} y={250} w={26} h={4} c="#8a96a6" /><Rf x={44} y={256} w={16} h={26} c="#cfe6ff" o={0.7} />
      <Rf x={60} y={430} w={250} h={20} c="#d8dce4" /><Rf x={60} y={450} w={250} h={14} c="#8a96a6" /><Rf x={66} y={464} w={8} h={56} c="#6a7686" /><Rf x={296} y={464} w={8} h={56} c="#6a7686" />
      <Rf x={70} y={412} w={46} h={22} c="#f2f2f2" />
      <g shapeRendering="auto"><path d="M110 432 Q150 396 200 404 Q250 410 300 426 L300 434 L110 434 Z" fill="#7aa0c8" /></g>
      <Rf x={260} y={290} w={70} h={56} c="#0e1418" /><Rf x={264} y={294} w={62} h={48} c="#0a2a1a" />
      <g shapeRendering="auto"><polyline points={Array.from({length: 31}, (_, i) => { const x = 266 + i * 2; const p = ((i / 30) - beat + 1) % 1; const spike = p > 0.45 && p < 0.55 ? (p < 0.5 ? -16 : 10) : 0; return `${x},${318 + spike}`; }).join(' ')} fill="none" stroke={mode === 'lean' ? '#ff5a4a' : '#5aff8a'} strokeWidth={2} /></g>
      <Rf x={292} y={346} w={4} h={174} c="#3a4656" />
      {mode !== 'snap' && amir('dua', 4, 440)}
      {warm > 0 && <g shapeRendering="auto"><circle cx={190} cy={420} r={170} fill="#fff1c0" opacity={0.12 * warm} /><polygon points="210,260 330,260 300,520 120,520" fill="#ffe0a0" opacity={0.1 * warm} /></g>}
      {mode === 'snap' && <Beam t={t} x={190} />}
    </Stage>
  );
};

// 13. CAR: a night highway from behind the car; each line switches on the next stretch of road lights; dawn at the end.
export const HighwayWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const lit = mode === 'teach' ? n / total : mode === 'apply' ? 1 : mode === 'hook' ? 0.35 : 0;
  const speed = mode === 'lean' ? 2.4 : 1;
  const dawn = mode === 'apply' ? 1 : 0;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.1 : ez(t, 0, 4, 1.03, 1.12), 180, 420, mode === 'lean' ? Math.sin(t * 22) * 0.8 : 0)}>
      <Bands c={dawn ? ['#f3b27a', '#f6c890', '#f9dcaa', '#fbe8c4', '#fdf1da'] : ['#05070e', '#090c18', '#0e1222', '#13182c', '#181e36']} />{!dawn && <Stars t={t} n={40} h={240} />}
      <g shapeRendering="auto"><path d="M-20 300 L60 270 L120 285 L200 260 L280 280 L380 262 L380 300 Z" fill={dawn ? '#c89a7a' : '#0c1018'} /></g>
      <Rf x={0} y={300} w={360} h={340} c={dawn ? '#6a5a50' : '#101418'} />
      <g shapeRendering="auto"><polygon points="170,300 190,300 360,640 0,640" fill={dawn ? '#4a4a52' : '#22262e'} /></g>
      {Array.from({length: 10}, (_, i) => { const p = ((i / 10 + t * 0.35 * speed) % 1); const y = 300 + p * p * 340; const w = 2 + p * 10; return <Rf key={i} x={180 - w / 2} y={y} w={w} h={4 + p * 26} c="#e8e0c0" o={0.85} />; })}
      {Array.from({length: 7}, (_, i) => { const p = (i + 1) / 8; const on = p <= lit + 0.02; const y = 300 + p * p * 340; const xl = 180 - (10 + p * 180) - 6, xr = 180 + (10 + p * 180) + 2; const h = 8 + p * 70;
        return <g key={i}>{[xl, xr].map((x, k) => <g key={k}><Rf x={x} y={y - h} w={2 + p * 3} h={h} c="#4a5060" /><Rf x={x - 2} y={y - h} w={6 + p * 6} h={3 + p * 3} c={on ? '#ffe9a0' : '#3a3e48'} />{on && <g shapeRendering="auto"><circle cx={x + 2} cy={y - h + 6} r={10 + p * 26} fill="#ffe9a0" opacity={0.16} /></g>}</g>)}</g>; })}
      {Array.from({length: 3}, (_, i) => { const p = ((i / 3 + t * 0.12 * speed) % 1); const y = 300 + p * p * 300; return <g key={'o' + i}><Rf x={180 - 40 - p * 90} y={y} w={3 + p * 6} h={2 + p * 4} c="#ff3a2a" /><Rf x={180 - 30 - p * 80} y={y} w={3 + p * 6} h={2 + p * 4} c="#ff3a2a" /></g>; })}
      <g>
        <Rf x={110} y={470} w={140} h={60} c="#c9473a" /><Rf x={124} y={432} w={112} h={42} c="#a83a30" /><Rf x={132} y={438} w={96} h={32} c={mode === 'lean' ? '#3a6a9a' : '#1a2a3a'} />
        {mode === 'lean' && <Rf x={170} y={452} w={14} h={10} c="#9fd8ff" o={0.9} />}
        <Rf x={116} y={488} w={30} h={12} c="#ff4a3a" /><Rf x={214} y={488} w={30} h={12} c="#ff4a3a" /><Rf x={160} y={500} w={40} h={14} c="#e8e0c0" />
        <Rf x={116} y={526} w={30} h={20} c="#111" /><Rf x={214} y={526} w={30} h={20} c="#111" />
        <g shapeRendering="auto"><polygon points="130,470 150,470 175,320 160,320" fill="#fff6d0" opacity={0.06} /><polygon points="210,470 230,470 200,320 185,320" fill="#fff6d0" opacity={0.06} /></g>
      </g>
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
