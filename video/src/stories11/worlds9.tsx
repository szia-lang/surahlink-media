import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 12 worlds. Two US-framed (docs/western-audience-playbook.md: US settings, US UI, a subtle flag in the background) + one
// regular. Quiet batch (no sfx).
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));
const T: React.FC<{x: number; y: number; s: number; c: string; w?: number; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> = ({x, y, s, c, w = 900, a = 'middle', children}) => (
  <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={w} fill={c} fontFamily="'Nunito', 'Helvetica Neue', Arial, sans-serif">{children}</text>
);
// small background US flag (kept subtle, never the focus)
const Flag: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-2} y={0} width={3} height={60} fill="#c8c8c8" />
    <g transform={`skewY(${Math.sin(t * 2) * 3})`}>
      {Array.from({length: 7}, (_, i) => <rect key={i} x={1} y={2 + i * 4} width={36} height={4} fill={i % 2 ? '#f4f4f4' : '#c0392b'} />)}
      <rect x={1} y={2} width={15} height={14} fill="#2a3a7a" />
    </g>
  </g>
);

// 33. GREEN CARD APPROVED: a suburban front yard, a mailbox with a huge approval letter + card at frame 0 (porch flag in the
// background). Line 1 Amir in dua with gold light on the letter, line 2 golden evening, the letter glows; apply Amir on his
// phone (share the news after).
export const GreenCardWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const gold = step >= 1 ? (step === 1 && mode === 'teach' ? ez(t, 0, 1.2, 0, 1) : 1) : 0;
  const eve = step >= 2;
  const shake = mode === 'hook' ? Math.sin(t * 30) * Math.max(0, 1 - t) * 3 : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 300)}>
      <Bands c={eve ? ['#f6b878', '#f8c890', '#fad8a8', '#fce6c0', '#fef2d8'] : ['#8ec4ec', '#9ccdf0', '#aad6f2', '#b8def4', '#c6e6f6']} />
      <g shapeRendering="auto">
        <polygon points="40,250 170,170 300,250" fill="#5a4a5a" />
        <rect x={60} y={250} width={220} height={150} fill="#e8e0d0" />
        <rect x={150} y={320} width={40} height={80} fill="#7a4a32" />
        <rect x={80} y={280} width={44} height={36} fill={eve ? '#ffd88a' : '#a8c8e0'} /><rect x={216} y={280} width={44} height={36} fill={eve ? '#ffd88a' : '#a8c8e0'} />
        <rect x={56} y={396} width={228} height={8} fill="#c8c0b0" />
      </g>
      <Flag x={264} y={214} s={0.8} t={t} />
      <Rf x={0} y={404} w={360} h={236} c={eve ? '#7a9a52' : '#6aa04a'} />
      <g shapeRendering="auto"><polygon points="150,404 190,404 230,640 110,640" fill="#d8d0c0" /></g>
      {[20, 300].map((x, i) => <g key={i} shapeRendering="auto"><circle cx={x + 20} cy={380} r={30} fill="#4a8a3a" /><circle cx={x + 40} cy={390} r={24} fill="#5a9a46" /></g>)}
      <g shapeRendering="auto">
        <rect x={248} y={430} width={8} height={110} fill="#5a3e2a" />
        <path d="M222 400 h56 v40 h-56 z" fill="#3a4a6a" /><path d="M222 400 a28 22 0 0 1 56 0" fill="#3a4a6a" />
        <rect x={270} y={396} width={4} height={22} fill="#c0392b" /><rect x={270} y={396} width={14} height={8} fill="#c0392b" />
      </g>
      <g shapeRendering="auto" transform={`translate(${180 + shake} 300) rotate(${-6 + Math.sin(t * 1.5) * 1.5})`}>
        {gold > 0 && <circle cx={0} cy={0} r={120} fill="#fff1c0" opacity={0.35 * gold} />}
        <rect x={-84} y={-70} width={168} height={140} rx={4} fill="#fbf8f0" stroke="#c8c0b0" strokeWidth={2} />
        <T x={-70} y={-48} s={10} c="#3a3a48" a="start">NOTICE OF ACTION</T>
        <rect x={-70} y={-40} width={110} height={3} fill="#b0a898" /><rect x={-70} y={-33} width={90} height={3} fill="#b0a898" />
        <g transform="translate(-40 12)"><rect x={-34} y={-22} width={68} height={44} rx={5} fill="#bfe3c4" stroke="#6aa070" strokeWidth={2} />
          <circle cx={-18} cy={-4} r={7} fill="#8aa08e" /><rect x={-26} y={4} width={16} height={12} rx={4} fill="#8aa08e" />
          <rect x={-4} y={-10} width={30} height={3} fill="#6a8a70" /><rect x={-4} y={-3} width={24} height={3} fill="#6a8a70" /><rect x={-4} y={4} width={28} height={3} fill="#6a8a70" /></g>
        <g transform="translate(40 30) rotate(-14)"><rect x={-42} y={-15} width={84} height={30} rx={4} fill="none" stroke="#1f8a4a" strokeWidth={4} /><T x={0} y={7} s={16} c="#1f8a4a">APPROVED</T></g>
      </g>
      {mode !== 'snap' && amir(step >= 2 ? (mode === 'apply' ? 'phone' : 'dua') : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 86, 470)}
      {eve && Array.from({length: 12}, (_, i) => { const life = (t * 0.35 + random('gc' + i)) % 1; return <Rf key={i} x={60 + random('gx' + i) * 240} y={420 - life * 260} w={3} h={3} c="#fff1b0" o={1 - life} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 34. LAID OFF TODAY: an open-plan office, a huge laptop at frame 0 with the email "Your role has been eliminated", a badge
// reader blinking red, a cardboard box with a plant (flag on a pole outside the window). Line 1 Amir in dua, a warm light;
// line 2 the window turns to sunrise; apply the laptop shows a resume being updated.
export const LayoffWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const calm = step >= 1;
  const rise = step >= 2;
  const blink = Math.floor(t * 2) % 2 === 0;
  const resume = mode === 'apply';
  return (
    <Stage cam={loopCam(mode, t, 180, 260)}>
      <Rf x={0} y={0} w={360} h={640} c="#d8dce2" />
      <Rf x={20} y={40} w={320} h={130} c="#8a96a8" /><Rf x={26} y={46} w={308} h={118} c={rise ? '#f8d4a4' : '#a8c0d8'} />
      {[40, 90, 150, 230, 290].map((x, i) => <Rf key={i} x={x} y={90 - (i % 2) * 20} w={40} h={74 + (i % 2) * 20} c={rise ? '#c8a888' : '#7a8aa0'} />)}
      <Flag x={300} y={60} s={0.7} t={t} />
      {[116, 176, 236].map((x, i) => <Rf key={'m' + i} x={x} y={46} w={4} h={118} c="#8a96a8" />)}
      <Rf x={0} y={430} w={360} h={210} c="#9aa0aa" />
      {[0, 1, 2, 3].map((i) => <Rf key={'c' + i} x={i * 96 - 20} y={300} w={70} h={8} c="#e8e8ec" />)}
      <g shapeRendering="auto">
        <rect x={40} y={380} width={280} height={14} fill="#c8b8a0" /><rect x={50} y={394} width={10} height={110} fill="#8a8a92" /><rect x={300} y={394} width={10} height={110} fill="#8a8a92" />
        <rect x={70} y={226} width={220} height={150} rx={8} fill="#2a2a34" />
        <rect x={80} y={236} width={200} height={130} fill={resume ? '#ffffff' : '#f4f6fa'} />
        {!resume && <g>
          <rect x={80} y={236} width={200} height={18} fill="#3a6ac8" /><T x={88} y={249} s={10} c="#ffffff" a="start">Inbox (1)</T>
          <T x={88} y={272} s={9} c="#6a6a78" w={700} a="start">From: HR Team</T>
          <T x={88} y={292} s={12.5} c="#1a1a24" a="start">Your role has been</T>
          <T x={88} y={308} s={12.5} c="#c0392b" a="start">eliminated</T>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={88} y={320 + i * 10} width={150 - i * 22} height={4} fill="#c8ccd4" />)}
        </g>}
        {resume && <g><T x={88} y={256} s={13} c="#1a1a24" a="start">Resume_2026.docx</T>
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={88} y={270 + i * 14} width={(170 - i * 14) * Math.min(1, ez(t, 0.1 * i, 0.1 * i + 0.6, 0, 1))} height={5} fill="#3a6ac8" opacity={0.7} />)}</g>}
        <rect x={60} y={372} width={240} height={10} rx={3} fill="#3a3a44" />
        <rect x={318} y={250} width={26} height={44} rx={4} fill="#2a2a34" /><circle cx={331} cy={266} r={7} fill={calm ? '#4aa86a' : blink ? '#ff3a2a' : '#6a2a2a'} />
        <rect x={322} y={280} width={18} height={8} rx={2} fill="#6a6a78" />
        <rect x={232} y={410} width={78} height={56} fill="#b8946a" /><rect x={232} y={410} width={78} height={10} fill="#a07a52" />
        <rect x={252} y={380} width={10} height={32} fill="#5a8a3a" /><ellipse cx={257} cy={378} rx={16} ry={10} fill="#6aa04a" />
      </g>
      {calm && <g shapeRendering="auto"><circle cx={120} cy={510} r={60 + Math.sin(t * 2.5) * 4} fill="#fff1c0" opacity={0.3} /></g>}
      {mode !== 'snap' && amir(resume ? 'point' : calm ? 'dua' : mode === 'lean' ? 'react' : 'idle', 96, 470)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 35. WHEN YOU PUT ON SOMETHING NEW: a bedroom with a brand-new jacket on a hanger (price tag swinging), a shopping bag and a
// shoe box at frame 0. Line 1 gold light falls on the jacket, line 2 gold sparkles rise from it (its good), line 3 a soft
// shield of light closes around it (refuge from its harm); Amir stands by the mirror.
export const ClothesWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = step >= 1 ? (step === 1 && mode === 'teach' ? ez(t, 0, 1.2, 0, 1) : 1) : 0;
  const sh = step >= 3 ? (step === 3 && mode === 'teach' ? ez(t, 0, 1.4, 0, 1) : 1) : 0;
  const swing = Math.sin(t * (mode === 'hook' ? 5 : 2)) * (mode === 'hook' ? 8 : 3);
  return (
    <Stage cam={loopCam(mode, t, 200, 280)}>
      <Rf x={0} y={0} w={360} h={640} c={step >= 2 ? '#f2e6d4' : '#e4dccc'} />
      {Array.from({length: 8}, (_, i) => <Rf key={i} x={i * 48} y={0} w={2} h={470} c="#d6cebe" />)}
      <Rf x={0} y={470} w={360} h={170} c="#a8805a" />
      <g shapeRendering="auto">
        <rect x={20} y={200} width={70} height={260} rx={6} fill="#8a6a4a" /><rect x={28} y={208} width={54} height={244} rx={4} fill={step >= 1 ? '#d8eaf4' : '#c4d8e4'} />
        <rect x={120} y={140} width={180} height={6} rx={3} fill="#8a8a92" />
        <g transform={`translate(210 146) rotate(${swing * 0.3})`}>
          <path d="M0 0 v14 M-44 34 L0 14 L44 34" stroke="#5a5a62" strokeWidth={4} fill="none" />
          {g1 > 0 && <circle cx={0} cy={110} r={110} fill="#fff1c0" opacity={0.35 * g1} />}
          <path d="M-46 34 L-14 26 L0 40 L14 26 L46 34 L60 120 L40 126 L38 210 L-38 210 L-40 126 L-60 120 Z" fill="#2a5a8a" />
          <path d="M-14 26 L0 40 L14 26 L8 210 L-8 210 Z" fill="#244e78" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={-4} cy={70 + i * 34} r={3} fill="#d8c890" />)}
          <rect x={-30} y={150} width={18} height={4} fill="#1e4468" /><rect x={14} y={150} width={18} height={4} fill="#1e4468" />
          <g transform={`translate(40 70) rotate(${swing})`}><path d="M0 0 L4 22" stroke="#e8e0c8" strokeWidth={1.5} /><rect x={-6} y={22} width={20} height={28} rx={3} fill="#f4ecd4" stroke="#c8b890" strokeWidth={1} /><rect x={-2} y={30} width={12} height={3} fill="#c0392b" /><rect x={-2} y={37} width={9} height={3} fill="#a8a090" /></g>
          {sh > 0 && <ellipse cx={0} cy={118} rx={84 + sh * 6} ry={124} fill="none" stroke="#f9d77a" strokeWidth={4} opacity={sh * (0.7 + 0.2 * Math.sin(t * 3))} />}
        </g>
        <path d="M250 420 L330 420 L322 486 L258 486 Z" fill="#f4f0e4" /><path d="M270 420 q20 -30 40 0" stroke="#c8b890" strokeWidth={4} fill="none" /><rect x={262} y={440} width={56} height={8} fill="#c0392b" opacity={0.8} />
        <rect x={130} y={448} width={90} height={40} fill="#e8e4dc" /><rect x={126} y={440} width={98} height={12} fill="#d4cec2" /><rect x={160} y={440} width={30} height={12} fill="#c0392b" opacity={0.7} />
      </g>
      {step >= 2 && Array.from({length: 14}, (_, i) => { const life = (t * 0.4 + random('cs' + i)) % 1; return <Rf key={'s' + i} x={160 + random('csx' + i) * 100} y={340 - life * 240} w={3} h={3} c="#f9d77a" o={1 - life} />; })}
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'point' : 'idle', 40, 470)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
