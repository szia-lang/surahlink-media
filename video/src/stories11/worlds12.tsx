import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 14 worlds. Two US-framed (docs/western-audience-playbook.md) + one regular. Quiet batch (no sfx).
// hookCam opens at zoom 2.4 (~150 stage px wide): each frame-0 topic object fits that width and sits below the title.
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));
const fadeIn = (mode: WorldProps['mode'], step: number, k: number, t: number) => (step >= k ? (step === k && mode === 'teach' ? ez(t, 0, 1.2, 0, 1) : 1) : 0);
const T: React.FC<{x: number; y: number; s: number; c: string; w?: number; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s, c, w = 900, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={w} fill={c} fontFamily="'Nunito', 'Helvetica Neue', Arial, sans-serif">{children}</text>
);
const Flag: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-2} y={0} width={3} height={60} fill="#c8c8c8" />
    <g transform={`skewY(${Math.sin(t * 2) * 3})`}>
      {Array.from({length: 7}, (_, i) => <rect key={i} x={1} y={2 + i * 4} width={36} height={4} fill={i % 2 ? '#f4f4f4' : '#c0392b'} />)}
      <rect x={1} y={2} width={15} height={14} fill="#2a3a7a" />
    </g>
  </g>
);
// faceless figure (no facial features, ever)
const Person: React.FC<{x: number; y: number; s?: number; c: string; head?: string; veil?: boolean}> = ({x, y, s = 1, c, head = '#c99a6e', veil}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-30} width={24} height={34} rx={6} fill={c} />
    <circle cx={0} cy={-40} r={10} fill={veil ? c : head} />
    {veil && <rect x={-12} y={-44} width={24} height={20} rx={8} fill={c} />}
  </g>
);

// 42. COWORKER COVERED YOUR SHIFT: a break room (flag outside the window), a huge sticky note on a monitor at frame 0 ("Covered
// your Sat shift! - Sam") next to the weekly schedule. Line 1 a gold glow surrounds the coworker, line 2 gold sparkles rise and the
// schedule's SAT slot turns gold; apply Amir hands over a coffee.
export const ThanksWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t);
  const g2 = fadeIn(mode, step, 2, t);
  const flap = Math.sin(t * (mode === 'hook' ? 6 : 1.5)) * (mode === 'hook' ? 4 : 1.5);
  return (
    <Stage cam={loopCam(mode, t, 180, 290)}>
      <Rf x={0} y={0} w={360} h={640} c="#e4e0d8" />
      <g shapeRendering="auto">
        <rect x={236} y={40} width={110} height={110} fill="#8a96a8" /><rect x={242} y={46} width={98} height={98} fill="#a8c8e4" />
        {[250, 284, 312].map((x, i) => <rect key={i} x={x} y={90 - i * 10} width={22} height={54 + i * 10} fill="#7a8aa0" />)}
      </g>
      <Flag x={316} y={56} s={0.5} t={t} />
      {/* weekly schedule board */}
      <g shapeRendering="auto">
        <rect x={16} y={50} width={130} height={110} rx={4} fill="#fbfbf8" stroke="#a8a8b0" strokeWidth={3} />
        <T x={81} y={68} s={10} c="#3a3a48">SCHEDULE</T>
        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d, i) => <g key={d}>
          <T x={26} y={86 + i * 12} s={8} c="#6a6a78" a="start">{d}</T>
          <rect x={56} y={79 + i * 12} width={80} height={8} rx={2} fill={d === 'SAT' ? (g2 > 0 ? '#f9d77a' : '#ff9a8a') : '#c8d4e4'} />
          {d === 'SAT' && <T x={96} y={86 + i * 12} s={7} c="#3a2a1a">{g2 > 0 ? 'COVERED ✓' : 'YOU'}</T>}
        </g>)}
      </g>
      <Rf x={0} y={440} w={360} h={200} c="#a89a88" />
      <g shapeRendering="auto">
        <rect x={40} y={410} width={280} height={14} fill="#8a6a4a" /><rect x={50} y={424} width={10} height={90} fill="#6a5a4a" /><rect x={300} y={424} width={10} height={90} fill="#6a5a4a" />
        {/* monitor + the sticky note (frame-0 topic object) */}
        <rect x={110} y={250} width={140} height={110} rx={6} fill="#2a2a34" /><rect x={118} y={258} width={124} height={92} fill="#b8d0e8" />
        <rect x={170} y={360} width={20} height={30} fill="#2a2a34" /><rect x={150} y={388} width={60} height={8} rx={2} fill="#2a2a34" />
        <g transform={`translate(180 300) rotate(${-5 + flap * 0.4})`}>
          {g1 > 0 && <circle cx={0} cy={0} r={70} fill="#fff1c0" opacity={0.25 * g1} />}
          <path d={`M-58 -48 h116 v${96 + flap} l-14 ${4 - flap} h-102 z`} fill="#ffe36a" />
          <rect x={-58} y={-48} width={116} height={14} fill="#f4d040" />
          <T x={0} y={-6} s={14} c="#3a2a10">Covered your</T>
          <T x={0} y={14} s={14} c="#3a2a10">Sat shift!</T>
          <T x={26} y={38} s={11} c="#6a4a10" w={800}>- Sam</T>
        </g>
        <rect x={256} y={380} width={20} height={28} rx={3} fill="#f4f4f4" /><rect x={256} y={380} width={20} height={6} fill="#c0392b" />
      </g>
      {/* the coworker (faceless) */}
      <g>{g1 > 0 && <circle cx={286} cy={470} r={46} fill="#fff1c0" opacity={0.3 * g1} />}<Person x={286} y={500} s={1.2} c="#4a7a6a" /></g>
      {g2 > 0 && Array.from({length: 14}, (_, i) => { const life = (t * 0.3 + random('tk' + i)) % 1; return <Rf key={i} x={250 + random('tx' + i) * 80} y={500 - life * 140} w={3} h={3} c="#fff1b0" o={(1 - life) * g2} />; })}
      {mode === 'apply' && <g shapeRendering="auto" transform={`translate(${150 + ez(t, 0.2, 1.2, 0, 70)} 470)`}><rect x={0} y={0} width={14} height={16} rx={2} fill="#f4f4f4" /><rect x={0} y={0} width={14} height={4} fill="#8a5a3a" /></g>}
      {mode !== 'snap' && amir(mode === 'apply' ? 'point' : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 110, 480)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 43. HOSPITAL VISIT: a hospital room (flag outside the window), a big heart monitor beeping at frame 0 with a VISITOR badge
// clipped below. Line 1 a warm glow settles over the bed, line 2 the window turns to sunrise and the monitor line evens out.
// Amir at the bedside in dua; the patient is a faceless figure under the blanket.
export const VisitWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const warm = fadeIn(mode, step, 1, t);
  const rise = fadeIn(mode, step, 2, t);
  const beat = (x: number) => { const p = ((x / 120 + t * 0.8) % 1); return p > 0.42 && p < 0.5 ? (rise > 0.5 ? -10 : -22) * Math.sin(((p - 0.42) / 0.08) * Math.PI) : 0; };
  const pts = Array.from({length: 61}, (_, i) => `${-60 + i * 2},${beat(i * 2)}`).join(' ');
  return (
    <Stage cam={loopCam(mode, t, 180, 236)}>
      <Rf x={0} y={0} w={360} h={640} c="#dfe8ea" />
      <g shapeRendering="auto">
        <rect x={232} y={60} width={110} height={120} fill="#8a9aa4" />
        <rect x={238} y={66} width={98} height={108} fill={rise > 0 ? '#f8d0a0' : '#a8c4dc'} />
        {[248, 280, 308].map((x, i) => <rect key={i} x={x} y={120 - i * 12} width={22} height={54 + i * 12} fill={rise > 0 ? '#d0a880' : '#7a8ea4'} />)}
      </g>
      <Flag x={312} y={76} s={0.5} t={t} />
      <Rf x={0} y={440} w={360} h={200} c="#b8c4c8" />
      {/* IV stand */}
      <g shapeRendering="auto"><rect x={40} y={170} width={4} height={290} fill="#9aa4ac" /><rect x={30} y={170} width={24} height={4} fill="#9aa4ac" /><rect x={44} y={176} width={16} height={26} rx={4} fill="#e8f4f8" stroke="#9aa4ac" strokeWidth={1.5} /></g>
      {/* bed + patient */}
      <g shapeRendering="auto">
        <rect x={90} y={400} width={230} height={40} rx={6} fill="#c8d0d4" /><rect x={300} y={360} width={14} height={90} rx={4} fill="#9aa4ac" />
        <rect x={100} y={440} width={8} height={50} fill="#8a949c" /><rect x={300} y={440} width={8} height={50} fill="#8a949c" />
        <rect x={250} y={380} width={50} height={22} rx={8} fill="#f4f8fa" /><circle cx={272} cy={378} r={11} fill="#6a4a32" />
        <path d="M110 402 q60 -24 150 -6 v14 h-150 z" fill="#8ab0d0" /><rect x={100} y={400} width={170} height={22} rx={4} fill="#7aa0c4" />
      </g>
      {warm > 0 && <ellipse cx={200} cy={400} rx={140} ry={60} fill="#fff1c0" opacity={0.25 * warm + 0.1 * rise} />}
      {/* heart monitor (frame-0 topic object) + VISITOR badge */}
      <g shapeRendering="auto" transform="translate(180 262)">
        <rect x={-70} y={-50} width={140} height={100} rx={8} fill="#2a2e38" />
        <rect x={-62} y={-42} width={124} height={70} rx={4} fill="#0e1a1a" />
        <polyline points={pts} transform="translate(0 -6)" fill="none" stroke="#5ae08a" strokeWidth={2.5} />
        <T x={56} y={-26} s={12} c="#5ae08a" a="end">{rise > 0.5 ? '72' : '96'}</T>
        <T x={-56} y={-28} s={7} c="#5ae08a" a="start" w={700}>HR</T>
        <circle cx={-50} cy={40} r={4} fill={Math.floor(t * 2) % 2 ? '#ff5a4a' : '#5a2a2a'} />
        <rect x={-30} y={36} width={60} height={6} rx={3} fill="#4a5060" />
      </g>
      <g shapeRendering="auto" transform={`translate(132 346) rotate(${-8 + Math.sin(t * 2) * 2})`}>
        <rect x={-2} y={-14} width={4} height={12} fill="#9aa4ac" />
        <rect x={-30} y={-2} width={60} height={34} rx={4} fill="#ffffff" stroke="#c0392b" strokeWidth={2} />
        <rect x={-30} y={-2} width={60} height={11} rx={4} fill="#c0392b" />
        <T x={0} y={7} s={8} c="#ffffff">VISITOR</T>
        <T x={0} y={24} s={9} c="#3a3a48" w={800}>ROOM 214</T>
      </g>
      {mode !== 'snap' && amir(mode === 'apply' ? 'point' : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 150, 490)}
      {rise > 0 && Array.from({length: 10}, (_, i) => { const life = (t * 0.3 + random('vs' + i)) % 1; return <Rf key={i} x={110 + random('vx' + i) * 200} y={420 - life * 200} w={3} h={3} c="#fff1b0" o={(1 - life) * rise} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 44. AFTER WUDU (regular): a wudu area at dawn, a big tap with water dripping at frame 0. Teaching: eight arched gates appear on
// the wall above in gold, four on line 1, all eight on line 2, and on line 3 their doors open with light pouring out.
export const WuduWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t);
  const g2 = fadeIn(mode, step, 2, t);
  const open = fadeIn(mode, step, 3, t);
  const gateO = (i: number) => (i < 4 ? g1 : g2);
  return (
    <Stage cam={loopCam(mode, t, 180, 250)}>
      <Bands c={['#2a3a5a', '#3a4a6a', '#5a6a8a', '#8a8aa0', '#c8a890']} />
      {/* masjid wall with the eight gates */}
      <Rf x={0} y={150} w={360} h={330} c="#e8dcc4" />
      <Rf x={0} y={150} w={360} h={8} c="#cbbd9e" />
      {Array.from({length: 8}, (_, i) => { const x = 14 + i * 42; const o = gateO(i); return <g key={i} shapeRendering="auto">
        <path d={`M${x} 250 v-50 a17 17 0 0 1 34 0 v50 z`} fill={o > 0 ? '#3a2a10' : '#cbbd9e'} opacity={0.35 + 0.65 * Math.max(o, 0.3)} />
        {o > 0 && <path d={`M${x} 250 v-50 a17 17 0 0 1 34 0 v50 z`} fill="none" stroke="#f9d77a" strokeWidth={3} opacity={o} />}
        {open > 0 && <path d={`M${x + 3} 248 v-46 a14 14 0 0 1 28 0 v46 z`} fill="#fff1c0" opacity={open * 0.9} />}
        {o > 0 && open < 1 && <g opacity={o * (1 - open)}><rect x={x + 3} y={204} width={14 - 10 * open} height={44} fill="#8a5a2a" /><rect x={x + 17 + 10 * open} y={204} width={14 - 10 * open} height={44} fill="#7a4a22" /></g>}
      </g>; })}
      {open > 0 && <rect x={0} y={150} width={360} height={120} fill="#fff1c0" opacity={0.15 * open} />}
      {/* wudu taps */}
      <Rf x={0} y={330} w={360} h={10} c="#9aa4ac" />
      {[60, 300].map((x, i) => <g key={i} shapeRendering="auto"><rect x={x - 4} y={300} width={8} height={30} fill="#a8b0b8" /><rect x={x - 4} y={300} width={22} height={8} rx={3} fill="#a8b0b8" /></g>)}
      {/* the big tap (frame-0 topic object) */}
      <g shapeRendering="auto" transform="translate(180 270)">
        <rect x={-40} y={-20} width={20} height={70} rx={4} fill="#b8c0c8" />
        <rect x={-40} y={-20} width={80} height={20} rx={8} fill="#c8d0d8" />
        <rect x={30} y={-20} width={14} height={34} rx={5} fill="#c8d0d8" />
        <rect x={-34} y={-36} width={30} height={10} rx={4} fill="#9aa4ac" /><rect x={-24} y={-30} width={8} height={12} fill="#9aa4ac" />
        {Array.from({length: 4}, (_, i) => { const p = (t * 1.3 + i / 4) % 1; return <ellipse key={i} cx={37} cy={18 + p * 70} rx={3} ry={5} fill="#8ac8f0" opacity={1 - p * 0.6} />; })}
      </g>
      <Rf x={0} y={340} w={360} h={140} c="#d8ccb4" />
      {Array.from({length: 6}, (_, i) => <Rf key={'t' + i} x={0} y={360 + i * 20} w={360} h={2} c="#c8bca4" />)}
      <Rf x={0} y={480} w={360} h={160} c="#b8a890" />
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 150, 500)}
      {open > 0 && Array.from({length: 14}, (_, i) => { const life = (t * 0.3 + random('wu' + i)) % 1; return <Rf key={i} x={random('wux' + i) * 360} y={260 - life * 120} w={3} h={3} c="#fff1b0" o={(1 - life) * open} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
