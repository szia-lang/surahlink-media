import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars, Rain} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 7 worlds. Same hook punch as worlds4 (close-up on the topic object at frame 0 = loop frame, punch out with shake).
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const calmOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n / total : mode === 'apply' ? 1 : 0);
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));
// faceless figure (no features): rounded head + body block, from behind or side
const Person: React.FC<{x: number; y: number; s?: number; c: string; head?: string; veil?: boolean; old?: boolean}> = ({x, y, s = 1, c, head = '#c99a6e', veil, old}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-30} width={24} height={34} rx={6} fill={c} />
    <circle cx={0} cy={-40} r={10} fill={veil ? c : head} />
    {veil && <rect x={-12} y={-44} width={24} height={20} rx={8} fill={c} />}
    {old && !veil && <rect x={-10} y={-50} width={20} height={6} rx={3} fill="#d8d8d8" />}
    {old && <rect x={14} y={-22} width={3} height={26} fill="#6a4a2a" />}
  </g>
);

// 19. BEFORE AN EXAM / BIG TALK (20:25-28): a giant exam paper; line 1 glow around Amir, 2 ticks fill the paper,
// 3 the knot unties, 4 speech bubbles rise.
export const ExamWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const nerves = mode === 'hook' || mode === 'lean';
  const jit = nerves ? Math.sin(t * 40) * 1.5 : 0;
  return (
    <Stage cam={loopCam(mode, t, 200, 400)}>
      <Rf x={0} y={0} w={360} h={640} c="#2e3a4a" />
      <Rf x={30} y={120} w={300} h={110} c="#1e3a2e" /><Rf x={26} y={116} w={308} h={6} c="#8a6a4a" />
      {Array.from({length: 4}, (_, i) => <Rf key={i} x={50} y={140 + i * 20} w={120 + (i % 2) * 80} h={3} c="#d8e8d8" o={0.5} />)}
      <g shapeRendering="auto"><circle cx={300} cy={88} r={22} fill="#f6efdc" stroke="#3a3a42" strokeWidth={4} />
        <line x1={300} y1={88} x2={300 + Math.sin(t * (nerves ? 6 : 0.5)) * 14} y2={88 - Math.cos(t * (nerves ? 6 : 0.5)) * 14} stroke="#c9473a" strokeWidth={3} /></g>
      {step >= 1 && <g shapeRendering="auto"><circle cx={70} cy={430} r={40 + 20 * Math.min(1, step / 2) + 4 * Math.sin(t * 3)} fill="#ffd36a" opacity={0.45} /></g>}
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : nerves ? 'react' : 'idle', 46, 392)}
      {nerves && Array.from({length: 3}, (_, i) => { const p = (t * 0.8 + i / 3) % 1; return <Rf key={i} x={60 + i * 14} y={386 + p * 30} w={3} h={5} c="#9fd8ff" o={1 - p} />; })}
      {step >= 3 ? <g shapeRendering="auto"><path d="M100 380 q10 -8 20 0" stroke="#d8b878" strokeWidth={4} fill="none" /><path d="M128 372 q10 -8 20 0" stroke="#d8b878" strokeWidth={4} fill="none" /></g>
        : step >= 0 && mode !== 'apply' && <g shapeRendering="auto"><path d="M100 380 q14 -16 28 0 q-14 16 -28 0 M128 380 q14 -16 28 0" stroke="#d8b878" strokeWidth={4} fill="none" /><circle cx={128} cy={380} r={6} fill="#b8925a" /></g>}
      {step >= 4 && Array.from({length: 4}, (_, i) => { const p = (t * 0.5 + i / 4) % 1; return <g key={i} shapeRendering="auto" opacity={1 - p}><rect x={110 + i * 18} y={360 - p * 120} width={26} height={16} rx={6} fill="#ffffff" /><polygon points={`${116 + i * 18},${376 - p * 120} ${122 + i * 18},${376 - p * 120} ${114 + i * 18},${384 - p * 120}`} fill="#ffffff" /></g>; })}
      <Rf x={0} y={470} w={360} h={170} c="#6e4a2a" /><Rf x={0} y={462} w={360} h={12} c="#8a5e36" />
      <g transform={`translate(${jit} 0) rotate(-6 230 430)`} shapeRendering="auto">
        <rect x={150} y={300} width={160} height={200} fill="#fbf8ee" stroke="#c8c0a8" strokeWidth={2} />
        <rect x={166} y={314} width={90} height={12} fill="#2a2a3a" /><rect x={266} y={312} width={30} height={16} fill="none" stroke="#c9473a" strokeWidth={3} />
        {Array.from({length: 6}, (_, i) => <g key={i}><rect x={166} y={344 + i * 24} width={14} height={14} fill="none" stroke="#5a5a6a" strokeWidth={2} /><rect x={188} y={348 + i * 24} width={100 - (i % 3) * 18} height={4} fill="#9a9aa8" />
          {step >= 2 && i < 2 + step && <path d={`M168 ${351 + i * 24} l4 5 l8 -10`} stroke="#1f9a5a" strokeWidth={3} fill="none" />}</g>)}
        {step < 2 && <text x={270} y={470} fontSize={44} fontWeight={900} fill="#c9473a" fontFamily="sans-serif">?</text>}
      </g>
      <g transform={`rotate(${nerves ? -30 + Math.sin(t * 14) * 8 : -30} 300 470)`}><Rf x={296} y={380} w={8} h={90} c="#f0c040" /><Rf x={296} y={466} w={8} h={8} c="#3a3a42" /><Rf x={296} y={376} w={8} h={6} c="#e88a9a" /></g>
      {mode === 'hook' && t < 2.5 && Array.from({length: 6}, (_, i) => { const a = t * 2 + i; return <text key={i} x={200 + Math.cos(a) * 120} y={300 + Math.sin(a) * 90} fontSize={30} fontWeight={900} fill="#ffffff" opacity={0.7} fontFamily="sans-serif">?</text>; })}
      {mode === 'snap' && <Beam t={t} x={70} />}
    </Stage>
  );
};

// 20. FOR YOUR PARENTS (17:24): a big framed photo of a parent carrying a child (silhouettes); two elderly parents by the
// window, calendar pages flying (time); line 1 warm light fills the room, line 2 the photo glows and Amir sits with them.
export const ParentsWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const warm = calmOf(mode, n, total);
  const step = stepOf(mode, n, total);
  const time = mode === 'hook' || mode === 'lean';
  return (
    <Stage cam={loopCam(mode, t, 234, 400)}>
      <Rf x={0} y={0} w={360} h={640} c={warm > 0.4 ? '#6a4a3a' : '#3a3040'} />
      <Rf x={230} y={300} w={110} h={140} c={warm > 0.4 ? '#f6c890' : '#2a3a5a'} /><Rf x={226} y={296} w={118} h={6} c="#4a3222" /><Rf x={282} y={296} w={6} h={146} c="#4a3222" /><Rf x={226} y={438} w={118} h={6} c="#4a3222" />
      {warm > 0 && <g shapeRendering="auto"><circle cx={180} cy={420} r={220} fill="#ffd9a0" opacity={0.15 * warm} /></g>}
      <g shapeRendering="auto">
        <rect x={110} y={170} width={140} height={160} fill="#c9a050" /><rect x={120} y={180} width={120} height={140} fill={step >= 2 ? '#fff1c8' : '#e8dcc0'} />
        <circle cx={180} cy={238} r={14} fill="#3a3040" /><rect x={164} y={250} width={32} height={60} rx={8} fill="#3a3040" />
        <circle cx={180} cy={206} r={9} fill="#3a3040" /><rect x={170} y={212} width={20} height={18} rx={5} fill="#3a3040" />
        <rect x={160} y={226} width={8} height={14} fill="#3a3040" /><rect x={192} y={226} width={8} height={14} fill="#3a3040" />
        {step >= 2 && <circle cx={180} cy={250} r={90} fill="#fff1c0" opacity={0.2 + 0.08 * Math.sin(t * 3)} />}
      </g>
      {time && <g shapeRendering="auto"><circle cx={60} cy={200} r={22} fill="#f6efdc" stroke="#2a2a32" strokeWidth={4} /><line x1={60} y1={200} x2={60 + Math.sin(t * 9) * 15} y2={200 - Math.cos(t * 9) * 15} stroke="#1a1a1e" strokeWidth={3} /><line x1={60} y1={200} x2={60 + Math.sin(t * 1.5) * 10} y2={200 - Math.cos(t * 1.5) * 10} stroke="#1a1a1e" strokeWidth={4} /></g>}
      {time && Array.from({length: 6}, (_, i) => { const p = (t * 0.7 + i / 6) % 1; return <g key={i} shapeRendering="auto" transform={`rotate(${p * 200 + i * 30} ${280 + p * 90} ${140 - p * 60 + i * 8})`} opacity={1 - p}><rect x={262 + p * 90} y={124 - p * 60 + i * 8} width={36} height={32} fill="#fbf8ee" /><rect x={262 + p * 90} y={124 - p * 60 + i * 8} width={36} height={8} fill="#c9473a" /></g>; })}
      <Rf x={0} y={470} w={360} h={170} c="#5a3e2e" />
      <Rf x={150} y={430} w={170} h={14} c="#7a5232" /><Rf x={150} y={444} w={170} h={30} c="#8a6242" />
      <Person x={200} y={432} c="#5a6a8a" old /><Person x={268} y={432} c="#7a5a6a" veil old />
      {step >= 2 || mode === 'apply' ? amir('dua', 92, 410) : mode === 'lean' ? amir('phone', 30, 410) : mode === 'snap' ? null : amir('idle', 30, 410)}
      {mode === 'lean' && <g shapeRendering="auto"><circle cx={52} cy={430} r={26 + 4 * Math.sin(t * 10)} fill="#9fd8ff" opacity={0.2} /></g>}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 21. THUNDER: a huge lightning bolt over a night city; line 1 the bolts turn into gold tasbih ripples, line 2 the clouds
// part to stars and soft light.
export const ThunderWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const storm = step < 2;
  const cycle = mode === 'hook' ? (t + 0.05) % 1.4 : (t + 0.3) % 2.2;
  const strike = storm && step === 0 && cycle < 0.25;
  const bolt = (x: number, s: number, o: number) => <g shapeRendering="auto" opacity={o}><polygon points={`${x},0 ${x - 30 * s},${160 * s} ${x - 4 * s},${160 * s} ${x - 40 * s},${330 * s} ${x + 26 * s},${130 * s} ${x},${130 * s} ${x + 30 * s},0`} fill="#fffbe0" /><polygon points={`${x},0 ${x - 30 * s},${160 * s} ${x - 4 * s},${160 * s} ${x - 40 * s},${330 * s} ${x + 26 * s},${130 * s} ${x},${130 * s} ${x + 30 * s},0`} fill="none" stroke="#9fd8ff" strokeWidth={6} opacity={0.6} /></g>;
  return (
    <Stage cam={loopCam(mode, t, 190, 200)}>
      <Bands c={storm ? ['#14182a', '#1a2036', '#222a42', '#2a344e', '#323e5a'] : ['#0e1430', '#16204a', '#22305e', '#2e3e6e', '#3a4a7a']} />
      {!storm && <Stars t={t} n={60} h={300} />}
      {(mode === 'hook' || strike) && bolt(200, 1.2, mode === 'hook' ? (t < 0.6 ? 1 : strike ? 1 : 0.15) : 1)}
      {Array.from({length: 8}, (_, i) => { const off = storm ? 0 : (i % 2 ? 1 : -1) * 120 * ez(t, 0, 3, 0, 1); return <g key={i} shapeRendering="auto"><ellipse cx={i * 52 + off} cy={60 + (i % 3) * 22} rx={70} ry={36} fill={strike ? '#5a6488' : '#262c40'} opacity={storm ? 0.95 : 0.6} /></g>; })}
      {step >= 1 && Array.from({length: 4}, (_, i) => { const p = (t * 0.45 + i / 4) % 1; return <g key={i} shapeRendering="auto"><ellipse cx={180} cy={90} rx={40 + p * 220} ry={14 + p * 70} fill="none" stroke="#f9d77a" strokeWidth={4} opacity={(1 - p) * 0.8} /></g>; })}
      {!storm && <g shapeRendering="auto" opacity={0.25}><polygon points="150,60 210,60 300,600 60,600" fill="#fff6d0" /></g>}
      {[[10, 300, 60], [80, 340, 50], [140, 280, 70], [220, 320, 54], [282, 290, 70]].map(([x, y, w], i) => <g key={i}><Rf x={x} y={y} w={w} h={640 - y} c="#1e2232" />{Array.from({length: 8}, (_, k) => <Rf key={k} x={x + 8 + (k % 3) * 16} y={y + 14 + Math.floor(k / 3) * 26} w={8} h={10} c="#f9d77a" o={strike ? 0.2 : 0.8} />)}</g>)}
      <Rf x={0} y={500} w={360} h={140} c="#2a2e3a" /><Rf x={0} y={496} w={360} h={6} c="#4a4e5a" />
      {Array.from({length: 7}, (_, i) => <Rf key={i} x={i * 56} y={470} w={4} h={30} c="#4a4e5a" />)}<Rf x={0} y={470} w={360} h={4} c="#4a4e5a" />
      {storm && <Rain t={t} n={step === 1 ? 50 : 110} o={0.4} />}
      {mode !== 'snap' && <g transform={strike ? `translate(${Math.sin(t * 80) * 2} 0)` : undefined}>{amir(step >= 1 ? 'dua' : strike ? 'react' : 'idle', 156, 430)}</g>}
      {strike && <Rf x={0} y={0} w={360} h={640} c="#eef4ff" o={0.35 * (1 - cycle / 0.25)} />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};

// 22. THE MASJID DOOR (Muslim 713): giant carved double doors; line 1 they swing open on warm light (going in),
// line 2 the view out to a golden morning street (coming out).
export const MasjidDoorWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const open = step >= 1 ? Math.min(1, ez(t, 0, 1.2, mode === 'teach' && n === 1 ? 0 : 1, 1)) : 0;
  const out = step >= 2;
  const star = (cx: number, cy: number, r: number) => <g shapeRendering="auto"><rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="none" stroke="#e8c050" strokeWidth={3} /><rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="none" stroke="#e8c050" strokeWidth={3} transform={`rotate(45 ${cx} ${cy})`} /><circle cx={cx} cy={cy} r={r * 0.35} fill="#e8c050" /></g>;
  if (out) return (
    <Stage cam={cam(ez(t, 0, 4, 1.05, 1.15), 180, 420)}>
      <Bands c={['#f6c890', '#f8d8a0', '#fae6b8', '#fcf0d0', '#fef8e8']} />
      <g shapeRendering="auto"><circle cx={180} cy={300} r={40} fill="#fff1b0" /></g>
      {[[0, 330, 80], [70, 300, 70], [250, 310, 60], [300, 290, 80]].map(([x, y, w], i) => <g key={i}><Rf x={x} y={y} w={w} h={200} c={['#d8b890', '#c8a880', '#e0c098', '#c8a078'][i]} /><Rf x={x + 10} y={y + 20} w={14} h={18} c="#7a5a3a" o={0.5} /></g>)}
      {[60, 150, 240].map((x, i) => <g key={i} shapeRendering="auto"><rect x={x} y={440} width={60} height={50} fill="#8a5a3a" /><polygon points={`${x - 6},440 ${x + 30},420 ${x + 66},440`} fill={['#c9473a', '#3a8a5a', '#d8a040'][i]} /></g>)}
      <Rf x={0} y={490} w={360} h={150} c="#c8a878" />
      <Rf x={0} y={0} w={40} h={640} c="#6a3e22" /><Rf x={320} y={0} w={40} h={640} c="#6a3e22" /><Rf x={0} y={0} w={360} h={40} c="#6a3e22" />
      {amir('back', 156, 430)}
    </Stage>
  );
  const dw = 70 * (1 - open);
  return (
    <Stage cam={loopCam(mode, t, 180, 380)}>
      <Bands c={['#1a2a4a', '#24365a', '#30446a', '#3c527a', '#486088']} /><Stars t={t} n={30} h={200} />
      <Rf x={20} y={200} w={320} h={300} c="#e8dcc0" />
      <g shapeRendering="auto"><ellipse cx={180} cy={200} rx={90} ry={80} fill="#3a8a6a" /><rect x={176} y={100} width={8} height={30} fill="#e8c050" /><circle cx={180} cy={98} r={6} fill="#e8c050" /></g>
      <Rf x={10} y={160} w={24} h={340} c="#d8ccb0" /><Rf x={326} y={160} w={24} h={340} c="#d8ccb0" />
      <g shapeRendering="auto"><path d="M95 500 L95 330 Q180 230 265 330 L265 500 Z" fill={open > 0 ? '#fff1c0' : '#2a1a10'} /></g>
      {open > 0 && <g shapeRendering="auto" opacity={open}><polygon points="110,500 250,500 340,640 20,640" fill="#fff1c0" opacity={0.35} />{Array.from({length: 4}, (_, i) => <rect key={i} x={130 + i * 28} y={420} width={16} height={60} fill="#e8c890" opacity={0.6} />)}</g>}
      <g><rect x={110} y={320} width={dw} height={180} fill="#6a3e22" />{dw > 20 && star(110 + dw / 2, 380, Math.min(18, dw / 3))}{dw > 20 && star(110 + dw / 2, 450, Math.min(14, dw / 4))}</g>
      <g><rect x={250 - dw} y={320} width={dw} height={180} fill="#6a3e22" />{dw > 20 && star(250 - dw / 2, 380, Math.min(18, dw / 3))}{dw > 20 && star(250 - dw / 2, 450, Math.min(14, dw / 4))}</g>
      {open === 0 && <><Rf x={172} y={330} w={16} h={170} c="#4a2a14" /><g shapeRendering="auto"><circle cx={170} cy={420} r={6} fill="#e8c050" /><circle cx={190} cy={420} r={6} fill="#e8c050" /></g></>}
      {open === 0 && <g shapeRendering="auto" opacity={0.5 + 0.4 * Math.sin(t * 4)}><rect x={178} y={330} width={4} height={170} fill="#fff1c0" /></g>}
      {mode === 'hook' && Array.from({length: 4}, (_, i) => { const p = (t * 0.6 + i / 4) % 1; return <g key={i} shapeRendering="auto"><path d={`M${40 + p * 300} ${150 - i * 18 - p * 40} q6 -8 12 0 q6 -8 12 0`} stroke="#ffffff" strokeWidth={3} fill="none" /></g>; })}
      <Rf x={0} y={500} w={360} h={140} c="#b8a888" /><Rf x={60} y={500} w={240} h={10} c="#d8ccb0" />
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'phone' : 'back', 156, 432)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 23. SPOUSE & KIDS (25:74): a dollhouse at night, everyone alone in a room lit blue by a screen; line 1 rooms turn warm,
// line 2 everyone gathers at one table, line 3 the whole house glows gold.
export const HomeWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const together = step >= 2;
  const room = (x: number, y: number, w: number, h: number, i: number) => <g key={i}><Rf x={x} y={y} w={w} h={h} c={step >= 1 ? '#f2c890' : '#1e2436'} />{step >= 3 && <Rf x={x} y={y} w={w} h={h} c="#fff1c0" o={0.25 + 0.05 * Math.sin(t * 3 + i)} />}<Rf x={x} y={y + h - 6} w={w} h={6} c="#5a3e2e" /></g>;
  const glow = (x: number, y: number) => !together && step < 1 && <g shapeRendering="auto"><circle cx={x} cy={y} r={22 + 3 * Math.sin(t * 8 + x)} fill="#7ab8ff" opacity={0.35} /><rect x={x - 4} y={y - 6} width={8} height={12} fill="#cfe8ff" /></g>;
  return (
    <Stage cam={loopCam(mode, t, 252, 410, 400)}>
      <Bands c={['#0e1430', '#16204a', '#22305e', '#2e3e6e', '#3a4a7a']} /><Stars t={t} n={40} h={200} />
      {step >= 3 && <g shapeRendering="auto"><polygon points="160,120 200,120 260,0 100,0" fill="#fff1c0" opacity={0.25} /><circle cx={180} cy={330} r={210} fill="#ffe9a0" opacity={0.12} /></g>}
      <g shapeRendering="auto"><polygon points="30,250 180,140 330,250" fill="#6a3a2a" /></g>
      <Rf x={40} y={250} w={280} h={280} c="#4a3a3a" />
      {room(50, 260, 125, 120, 0)}{room(185, 260, 125, 120, 1)}{room(50, 390, 125, 130, 2)}{room(185, 390, 125, 130, 3)}
      {!together ? <>
        <Person x={100} y={374} c="#5a6a8a" /><g>{glow(118, 352)}</g>
        <Person x={250} y={374} s={0.75} c="#c9473a" /><g>{glow(264, 356)}</g>
        <Person x={252} y={514} c="#7a5a6a" veil /><g>{glow(270, 492)}</g>
        {mode === 'lean' && <g shapeRendering="auto" opacity={Math.floor(t * 3) % 2 ? 1 : 0.3}><path d="M150 300 l14 8 l-10 6 l14 8" stroke="#ff5a4a" strokeWidth={4} fill="none" /><path d="M200 470 l-14 8 l10 6 l-14 8" stroke="#ff5a4a" strokeWidth={4} fill="none" /></g>}
        {mode !== 'snap' && amir(step >= 1 ? 'dua' : 'phone', 76, 452, 2.4)}{glow(110, 480)}
      </> : <>
        <Rf x={224} y={480} w={66} h={10} c="#8a5a3a" /><Rf x={228} y={490} w={6} h={24} c="#6a4a2a" /><Rf x={280} y={490} w={6} h={24} c="#6a4a2a" />
        <g shapeRendering="auto"><ellipse cx={257} cy={478} rx={14} ry={5} fill="#f6f2ea" /></g>
        {amir('dua', 184, 466, 2)}<Person x={240} y={514} s={0.7} c="#c9473a" /><Person x={270} y={514} s={0.9} c="#5a6a8a" /><Person x={298} y={514} c="#7a5a6a" veil />
      </>}
      <Rf x={0} y={530} w={360} h={110} c="#2a3a2a" />
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
