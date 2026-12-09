import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 9 worlds (same recipe as the debt/exam winners): one huge literal image of the problem at frame 0 (hook punch close-up),
// transforming line by line.
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));

// thought icons for the wandering-mind bubbles
const Thought: React.FC<{kind: number; x: number; y: number; s: number}> = ({kind, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={36} fill="#ffffff" stroke="#c8c8d8" strokeWidth={3} />
    {kind === 0 && <g><rect x={-11} y={-19} width={22} height={38} rx={4} fill="#22222c" /><rect x={-8} y={-14} width={16} height={26} fill="#6ab0ff" /><circle cx={9} cy={-17} r={6} fill="#ff4a3a" /></g>}
    {kind === 1 && <g><rect x={-13} y={-18} width={26} height={34} fill="#fffaf0" stroke="#888" strokeWidth={1.5} /><text x={0} y={2} textAnchor="middle" fontSize={16} fontWeight={900} fill="#e0402a" fontFamily="sans-serif">$</text><rect x={-8} y={7} width={16} height={2} fill="#999" /><rect x={-8} y={11} width={12} height={2} fill="#999" /></g>}
    {kind === 2 && <g><circle r={17} fill="#fff6e0" stroke="#3a3a48" strokeWidth={3} /><rect x={-1.5} y={-12} width={3} height={13} fill="#3a3a48" /><rect x={-1.5} y={-1.5} width={10} height={3} fill="#3a3a48" /></g>}
    {kind === 3 && <g><rect x={-14} y={-17} width={28} height={34} fill="#fffaf0" stroke="#888" strokeWidth={1.5} />{[0, 1, 2].map((i) => <g key={i}><rect x={-10} y={-11 + i * 10} width={6} height={6} fill="none" stroke="#3a3a48" strokeWidth={1.5} /><rect x={-1} y={-9 + i * 10} width={11} height={2.5} fill="#999" /></g>)}</g>}
    {kind === 4 && <g><rect x={-18} y={-12} width={36} height={22} rx={2} fill="#3a3a48" /><rect x={-15} y={-9} width={30} height={16} fill="#9ad0a0" /><rect x={-22} y={10} width={44} height={4} fill="#22222c" /></g>}
  </g>
);

// 27. WHEN YOUR MIND WANDERS IN SALAH: Amir standing in prayer on his mat, a storm of thought bubbles (phone, bills, clock,
// to-do list, laptop) circling his head and embers at his left (Shaytan only as embers). Line 1 the bubbles pop and the
// embers are blown away to the left; line 2 the room goes still and a soft light falls on the mat.
export const PrayerWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const pop = step === 1 ? ez(t, 0.2, 1.3, 0, 1) : step >= 2 ? 1 : 0;
  const calm = step >= 2 ? (mode === 'teach' ? ez(t, 0, 1.5, 0, 1) : 1) : 0;
  const speed = mode === 'hook' ? 1.3 : 0.7;
  return (
    <Stage cam={loopCam(mode, t, 180, 385)}>
      <Rf x={0} y={0} w={360} h={500} c={calm > 0.5 ? '#4a4660' : '#2e2a40'} />
      {Array.from({length: 9}, (_, i) => <Rf key={i} x={i * 44 - 10} y={0} w={2} h={500} c="#26223a" o={0.6} />)}
      <Rf x={130} y={110} w={100} h={130} c="#1a1e34" /><Rf x={136} y={116} w={88} h={118} c={calm > 0.5 ? '#f8e2a8' : '#2a3460'} />
      <Rf x={178} y={116} w={4} h={118} c="#1a1e34" /><Rf x={136} y={172} w={88} h={4} c="#1a1e34" />
      {calm > 0 && <g shapeRendering="auto" opacity={calm}><polygon points="136,234 224,234 270,600 90,600" fill="#fff1c0" opacity={0.22} /><circle cx={180} cy={175} r={90} fill="#fff1c0" opacity={0.25} /></g>}
      <Rf x={0} y={500} w={360} h={140} c="#4e3e34" /><Rf x={0} y={500} w={360} h={4} c="#3a2e26" />
      <g shapeRendering="auto"><polygon points="130,508 230,508 252,610 108,610" fill="#2e7a4a" /><polygon points="138,514 222,514 240,602 120,602" fill="none" stroke="#f9d77a" strokeWidth={3} />
        <polygon points="170,520 190,520 194,544 166,544" fill="#f9d77a" opacity={0.8} /></g>
      {amir('back', 156, 450)}
      {pop < 1 && <g shapeRendering="auto">
        {[0, 1, 2].map((i) => <circle key={'tb' + i} cx={186 + i * 12} cy={444 - i * 18} r={4 + i * 3} fill="#ffffff" opacity={1 - pop} />)}
        {Array.from({length: 5}, (_, i) => {
          const a = t * speed + (i / 5) * Math.PI * 2;
          const wob = mode === 'hook' ? Math.sin(t * 9 + i) * 4 : 0;
          return <Thought key={i} kind={i} x={180 + Math.cos(a) * 112 + wob} y={320 + Math.sin(a) * 76} s={(1 - pop) * (i % 2 ? 0.9 : 1.05)} />;
        })}
      </g>}
      {pop > 0 && pop < 1 && Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <Rf key={'pp' + i} x={180 + Math.cos(a) * (60 + pop * 120)} y={320 + Math.sin(a) * (40 + pop * 90)} w={4} h={4} c="#ffffff" o={1 - pop} />; })}
      {step < 2 && Array.from({length: 9}, (_, i) => {
        const life = (t * 0.6 + random('em' + i)) % 1;
        const blow = step === 1 ? ez(t, 0.2, 1.4, 0, 1) : 0;
        return <Rf key={'e' + i} x={118 + random('ex' + i) * 30 - blow * 200 - life * 6} y={470 - life * 70 + Math.sin(t * 4 + i) * 3} w={3} h={3} c={i % 2 ? '#ff7a2a' : '#ffb04a'} o={(1 - life) * (1 - blow) * 0.9} />;
      })}
      {calm > 0 && Array.from({length: 10}, (_, i) => { const life = (t * 0.25 + random('dm' + i)) % 1; return <Rf key={'d' + i} x={110 + random('dx' + i) * 140} y={250 + life * 300} w={2} h={2} c="#fff6d8" o={(1 - life) * calm * 0.8} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 28. WHEN YOUR BODY HURTS: a big close-up of a figure seen from behind (green thobe, white kufi, no face), red pain throbbing
// at the lower back and the head. Line 1 a hand is placed on the pain, line 2 the red shrinks and cools, line 3 it is gone
// and the night room turns to calm morning.
export const PainWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const hand = step >= 1 ? (step === 1 && mode === 'teach' ? ez(t, 0, 0.8, 0, 1) : 1) : 0;
  const heal = step >= 3 ? 1 : step === 2 ? ez(t, 0, 3, 0, 0.6) : 0;
  const pulse = (t * 1.4) % 1;
  const red = 1 - heal;
  const morning = step >= 3 ? (mode === 'teach' ? ez(t, 0, 2, 0, 1) : 1) : 0;
  const spot = (cx: number, cy: number, k: number) => (
    <g>
      <circle cx={cx} cy={cy} r={(30 + pulse * 46) * k} fill="none" stroke="#ff3a2a" strokeWidth={4} opacity={(1 - pulse) * red * 0.9} />
      <circle cx={cx} cy={cy} r={(24 + Math.sin(t * 9) * 4) * k} fill="#ff3a2a" opacity={0.55 * red} />
      <circle cx={cx} cy={cy} r={11 * k} fill="#ffd0b0" opacity={0.6 * red} />
      {(mode === 'hook' || mode === 'lean') && [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2 + 0.3; const r0 = 34 * k, r1 = (62 + (t * 30 % 10)) * k; return <polyline key={i} points={`${cx + Math.cos(a) * r0},${cy + Math.sin(a) * r0} ${cx + Math.cos(a + 0.15) * (r0 + r1) / 2},${cy + Math.sin(a + 0.15) * (r0 + r1) / 2} ${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1}`} fill="none" stroke="#ff6a4a" strokeWidth={3} />; })}
    </g>
  );
  return (
    <Stage cam={loopCam(mode, t, 200, 400)}>
      <Bands c={morning > 0.5 ? ['#bcd8ec', '#c8e0f0', '#d4e8f2', '#e0eef4', '#ecf4f6'] : step >= 2 ? ['#3a4a6a', '#3e4e70', '#445476', '#4a5a7c', '#506082'] : ['#2a2236', '#2e263c', '#322a42', '#362e48', '#3a324e']} />
      <Rf x={24} y={60} w={110} h={150} c="#1a1626" /><Rf x={30} y={66} w={98} h={138} c={morning > 0.5 ? '#fff1c0' : '#22305a'} />
      {morning < 0.5 && <g shapeRendering="auto"><circle cx={100} cy={100} r={12} fill="#f4f0d8" /><circle cx={94} cy={96} r={12} fill="#22305a" /></g>}
      <g shapeRendering="auto">
        <rect x={60} y={268} width={240} height={420} rx={70} fill="#2e7a4a" />
        <rect x={172} y={268} width={16} height={380} fill="#286a40" />
        <rect x={150} y={228} width={60} height={48} rx={10} fill="#c8946a" />
        <circle cx={180} cy={180} r={64} fill="#3a2a20" />
        <path d="M118 168 A62 62 0 0 1 242 168 L242 176 L118 176 Z" fill="#f4f0e4" />
        <rect x={118} y={170} width={124} height={8} fill="#e0dccc" />
        <ellipse cx={116} cy={196} rx={8} ry={14} fill="#c8946a" /><ellipse cx={244} cy={196} rx={8} ry={14} fill="#c8946a" />
        {red > 0.02 && spot(200, 470, 1)}
        {red > 0.02 && spot(222, 150, 0.7)}
        {hand > 0 && <g transform={`translate(${(1 - hand) * 160} ${(1 - hand) * 80})`}>
          <polygon points="372,600 372,520 262,452 232,484" fill="#256a3e" />
          <rect x={182} y={440} width={58} height={50} rx={16} fill="#c8946a" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={170 - i * 2} y={444 + i * 11} width={26} height={9} rx={4.5} fill="#c8946a" />)}
          <circle cx={208} cy={466} r={58 + Math.sin(t * 3) * 4} fill="#f9d77a" opacity={0.18 + 0.3 * heal} />
        </g>}
        {heal > 0 && <circle cx={180} cy={400} r={190} fill="#fff1c0" opacity={0.14 * heal} />}
      </g>
      {heal > 0.3 && Array.from({length: 12}, (_, i) => { const life = (t * 0.35 + random('hl' + i)) % 1; return <Rf key={i} x={80 + random('hx' + i) * 200} y={600 - life * 380} w={3} h={3} c="#fff1b0" o={(1 - life) * heal} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 29. WHEN YOU NEED A JOB: a towering pile of application letters stamped NO, more sheets raining down, an empty inbox on the
// laptop. Line 1 (beneficial knowledge) Amir opens a glowing book, line 2 (good provision) the pile parts on a warm open
// doorway, line 3 (accepted deeds) the sheets fold into paper birds and fly up into a morning sky.
const sheet = (x: number, y: number, r: number, k: number, gold: number) => (
  <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-17} y={-12} width={34} height={24} fill={gold > 0 ? '#fff4c8' : '#f6f2e8'} stroke="#b8b0a0" strokeWidth={1} />
    <rect x={-13} y={-8} width={18} height={2} fill="#a8a090" /><rect x={-13} y={-4} width={22} height={2} fill="#a8a090" />
    {gold === 0 && <rect x={-2} y={0} width={16} height={8} fill="none" stroke="#e0402a" strokeWidth={2} />}
    {gold === 0 && <rect x={1} y={3} width={10} height={2} fill="#e0402a" />}
  </g>
);
export const JobWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const split = step === 2 ? ez(t, 0, 1.8, 0, 1) : 0;
  const fly = step >= 3 ? (mode === 'teach' ? ez(t, 0, 2, 0, 1) : 1) : 0;
  const morning = step >= 3;
  const sheets = Array.from({length: 120}, (_, i) => {
    const row = Math.floor(i / 12), col = i % 12;
    const w = 300 - row * 26;
    const x = 180 - w / 2 + (col + 0.5) * (w / 12) + (random('jx' + i) - 0.5) * 14;
    const y = 490 - row * 34 + (random('jy' + i) - 0.5) * 10;
    return {x, y, r: (random('jr' + i) - 0.5) * 40, side: x < 180 ? -1 : 1, i};
  });
  return (
    <Stage cam={loopCam(mode, t, 180, 290)}>
      <Bands c={morning ? ['#f6c890', '#f8d4a4', '#fae0b8', '#fcecd0', '#fef6e6'] : ['#2c3248', '#30364e', '#343a54', '#383e5a', '#3c4260']} />
      {split > 0 && <g shapeRendering="auto"><rect x={180 - 30 * split} y={250} width={60 * split} height={270} fill="#ffd88a" /><rect x={180 - 24 * split} y={256} width={48 * split} height={264} fill="#fff1c0" /><circle cx={180} cy={380} r={70 + split * 40} fill="#fff1c0" opacity={0.3} /></g>}
      {fly < 1 && <g shapeRendering="auto" opacity={1 - fly}>
        {sheets.map((s) => sheet(s.x + s.side * split * 70 * (1 - s.y / 600) * 1.6, s.y - fly * 300, s.r, s.i, step === 1 && s.y < 260 ? 1 : 0))}
      </g>}
      {fly > 0 && Array.from({length: 18}, (_, i) => {
        const p = (fly + random('bp' + i) * 0.4 + t * 0.05) % 1.2;
        const x = 40 + random('bx' + i) * 280 + Math.sin(t * 2 + i) * 10, y = 480 - p * 460;
        const flap = Math.sin(t * 10 + i) * 5;
        return <g key={'b' + i} shapeRendering="auto"><polyline points={`${x - 9},${y - flap} ${x},${y + 4} ${x + 9},${y - flap}`} fill="none" stroke="#ffffff" strokeWidth={3} /></g>;
      })}
      {(mode === 'hook' || mode === 'lean') && Array.from({length: 10}, (_, i) => { const p = (t * 0.45 + i / 10) % 1; return sheet(30 + random('fx' + i) * 300 + Math.sin(t * 2 + i) * 16, -20 + p * 520, Math.sin(t * 3 + i) * 40, 500 + i, 0); })}
      <Rf x={0} y={520} w={360} h={120} c={morning ? '#8a7a64' : '#3a3440'} />
      <Rf x={238} y={470} w={110} h={8} c="#6e4a32" /><Rf x={246} y={478} w={8} h={44} c="#5a3e2a" /><Rf x={332} y={478} w={8} h={44} c="#5a3e2a" />
      <Rf x={262} y={432} w={60} h={38} c="#3a3a48" /><Rf x={266} y={436} w={52} h={30} c={morning ? '#b8e0c0' : '#9aa8c8'} /><Rf x={254} y={468} w={76} h={4} c="#22222c" />
      <g shapeRendering="auto"><text x={292} y={456} textAnchor="middle" fontSize={11} fontWeight={900} fill={morning ? '#1f7a4a' : '#3a3a48'} fontFamily="sans-serif">{morning ? 'SENT ✓' : 'INBOX 0'}</text></g>
      {mode !== 'snap' && amir(step >= 3 ? 'back' : step >= 1 ? 'read' : mode === 'lean' ? 'react' : 'idle', 96, 470)}
      {step === 1 && <g shapeRendering="auto"><circle cx={120} cy={500} r={34 + Math.sin(t * 3) * 3} fill="#f9d77a" opacity={0.3} /></g>}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
