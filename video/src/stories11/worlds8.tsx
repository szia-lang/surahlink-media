import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 11 worlds (same recipe: one huge literal image of the problem at frame 0, transforming line by line). Quiet batch:
// no sound effects, narration only (owner, Dec 10).
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));
// faceless figure (no features)
const Person: React.FC<{x: number; y: number; s?: number; c: string; head?: string; veil?: boolean}> = ({x, y, s = 1, c, head = '#c99a6e', veil}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={-30} width={24} height={34} rx={6} fill={c} />
    <circle cx={0} cy={-40} r={10} fill={veil ? c : head} />
    {veil && <rect x={-12} y={-44} width={24} height={20} rx={8} fill={c} />}
  </g>
);

// 30. WHEN YOU CAN'T SLEEP: a bed at night, a huge glowing clock (3:12) and a bright phone on the pillow, the blanket shifting
// left and right. Line 1 the phone goes dark, line 2 the window fills with stars, line 3 the clock fades and soft moonlight
// settles over a still blanket.
export const SleeplessWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const toss = step >= 3 ? 0 : (mode === 'hook' || mode === 'lean' ? Math.sin(t * 2.2) : Math.sin(t * 1.2) * (step >= 1 ? 0.4 : 0.8));
  const phoneOff = step >= 1 ? (step === 1 && mode === 'teach' ? ez(t, 0.2, 0.8, 0, 1) : 1) : 0;
  const stars = step >= 2 ? (step === 2 && mode === 'teach' ? ez(t, 0, 1.5, 0, 1) : 1) : 0;
  const settle = step >= 3 ? (mode === 'teach' ? ez(t, 0, 1.8, 0, 1) : 1) : 0;
  const mins = 12 + Math.floor(t / 6);
  return (
    <Stage cam={loopCam(mode, t, 260, 230)}>
      <Rf x={0} y={0} w={360} h={640} c="#1e2034" />
      <Rf x={30} y={70} w={130} h={170} c="#12142a" /><Rf x={36} y={76} w={118} h={158} c={stars > 0 ? '#1c2a5a' : '#161c3a'} />
      {stars > 0 && Array.from({length: 22}, (_, i) => <Rf key={i} x={40 + random('sx' + i) * 108} y={80 + random('sy' + i) * 148} w={2} h={2} c="#fff6d8" o={stars * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}
      <g shapeRendering="auto"><circle cx={120} cy={110} r={14} fill="#f4f0d8" opacity={0.4 + 0.6 * stars} /></g>
      <Rf x={93} y={76} w={4} h={158} c="#12142a" /><Rf x={36} y={153} w={118} h={4} c="#12142a" />
      {settle > 0 && <g shapeRendering="auto" opacity={settle}><polygon points="40,234 150,234 330,560 120,560" fill="#cfe0ff" opacity={0.14} /></g>}
      <g shapeRendering="auto" opacity={1 - settle * 0.75}>
        <rect x={196} y={150} width={140} height={78} rx={10} fill="#0c0e18" />
        <text x={266} y={207} textAnchor="middle" fontSize={48} fontWeight={900} fill="#ff4a3a" fontFamily="monospace">{`3:${mins}`}</text>
        <rect x={196} y={150} width={140} height={78} rx={10} fill="#ff4a3a" opacity={0.08 + 0.04 * Math.sin(t * 4)} />
      </g>
      <Rf x={0} y={400} w={360} h={240} c="#2a2840" />
      <Rf x={10} y={360} w={20} h={170} c="#5a3e2a" /><Rf x={330} y={380} w={20} h={150} c="#5a3e2a" />
      <Rf x={20} y={420} w={330} h={80} c="#dcd8e8" />
      <g shapeRendering="auto">
        <rect x={34} y={398} width={110} height={44} rx={18} fill="#f4f2fa" />
        <g transform={`translate(${toss * 8} 0)`}>
          <path d={`M60 470 Q ${150 + toss * 30} ${380 - Math.abs(toss) * 14} 250 440 Q 300 446 340 470 L340 520 L40 520 Z`} fill="#4a5a9a" />
          <path d={`M60 470 Q ${150 + toss * 30} ${380 - Math.abs(toss) * 14} 250 440`} fill="none" stroke="#6a7aba" strokeWidth={4} />
          <circle cx={92 + toss * 10} cy={418} r={20} fill="#3a2a20" />
        </g>
        <g transform="translate(118 404) rotate(-10)">
          <rect x={0} y={0} width={30} height={20} rx={3} fill="#22222c" />
          <rect x={2} y={2} width={26} height={16} fill={phoneOff > 0.99 ? '#111' : '#bfe0ff'} opacity={1 - phoneOff * 0.9} />
          {phoneOff < 1 && <circle cx={15} cy={10} r={40} fill="#bfe0ff" opacity={0.18 * (1 - phoneOff)} />}
        </g>
      </g>
      {(mode === 'hook' || mode === 'lean') && <g shapeRendering="auto">{[0, 1, 2].map((i) => { const p = (t * 0.8 + i / 3) % 1; return <path key={i} d={`M${200 + i * 18} ${380 - p * 70} q8 -8 0 -16 q-8 -8 0 -16`} stroke="#9aa8d8" strokeWidth={3} fill="none" opacity={1 - p} />; })}</g>}
      {settle > 0 && Array.from({length: 3}, (_, i) => { const p = (t * 0.3 + i / 3) % 1; return <g key={'z' + i} shapeRendering="auto"><text x={120 + p * 30} y={390 - p * 80} fontSize={14 + i * 3} fontWeight={900} fill="#cfe0ff" opacity={(1 - p) * settle} fontFamily="sans-serif">z</text></g>; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 31. AFTER A CONVERSATION YOU REGRET: a cafe table of faceless friends under a storm of dark speech bubbles ("did you hear",
// "lol", "#@!"). Line 1 the bubbles drain to grey, line 2 they burst into gold specks, line 3 the air is clear and Amir stands up.
const Bubble: React.FC<{x: number; y: number; s: number; text: string; c: string; tail: number}> = ({x, y, s, text, c, tail}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-44} y={-20} width={88} height={40} rx={14} fill={c} />
    <polygon points={`${tail * 14},16 ${tail * 30},34 ${tail * 30 - 10},16`} fill={c} />
    <text x={0} y={6} textAnchor="middle" fontSize={15} fontWeight={900} fill="#ffffff" fontFamily="sans-serif">{text}</text>
  </g>
);
export const MajlisWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const grey = step >= 1 ? (step === 1 && mode === 'teach' ? ez(t, 0, 1.2, 0, 1) : 1) : 0;
  const burst = step >= 2 ? (step === 2 && mode === 'teach' ? ez(t, 0.2, 1.4, 0, 1) : 1) : 0;
  const clear = step >= 3;
  const texts = ['did you hear?', 'lol', '#@!', 'no way', 'she said...', 'ha ha', 'he always...', 'shh'];
  const cols = ['#c0392b', '#8e2d6a', '#a8401e', '#7a2a4a'];
  const mix = (c: string) => (grey > 0 ? '#6a6a78' : c);
  return (
    <Stage cam={loopCam(mode, t, 180, 250)}>
      <Bands c={clear ? ['#f2dcb8', '#f4e2c4', '#f6e8d0', '#f8eedc', '#faf4e8'] : ['#3a2c34', '#40303a', '#463440', '#4c3846', '#523c4c']} />
      {[50, 150, 250].map((x, i) => <g key={i} shapeRendering="auto"><rect x={x} y={60} width={60} height={110} rx={30} fill={clear ? '#fff1c0' : '#2a1e26'} /><rect x={x + 4} y={64} width={52} height={102} rx={26} fill={clear ? '#fff6d8' : '#5a4a6a'} opacity={0.8} /></g>)}
      {[0, 1, 2].map((i) => <g key={'l' + i} shapeRendering="auto"><rect x={78 + i * 100} y={170} width={4} height={40} fill="#2a1e26" /><circle cx={80 + i * 100} cy={216} r={10} fill={clear ? '#ffe08a' : '#c8a060'} opacity={0.9} /></g>)}
      <Rf x={0} y={470} w={360} h={170} c={clear ? '#9a7a5a' : '#3a2e2a'} />
      {burst < 1 && <g shapeRendering="auto" opacity={1 - burst}>
        {texts.map((tx, i) => {
          const a = t * (mode === 'hook' ? 0.9 : 0.4) + (i / texts.length) * Math.PI * 2;
          const r = 120 + (i % 2) * 30;
          const wob = mode === 'hook' ? Math.sin(t * 8 + i) * 3 : 0;
          return <Bubble key={i} x={180 + Math.cos(a) * r + wob} y={290 + Math.sin(a) * 90} s={1 + (i % 3) * 0.12} text={tx} c={mix(cols[i % 4])} tail={i % 2 ? 1 : -1} />;
        })}
      </g>}
      {burst > 0 && burst < 1 && Array.from({length: 30}, (_, i) => { const a = (i / 30) * Math.PI * 2; return <Rf key={'g' + i} x={180 + Math.cos(a) * (80 + burst * 160)} y={290 + Math.sin(a) * (60 + burst * 120)} w={4} h={4} c="#f9d77a" o={1 - burst} />; })}
      {clear && Array.from({length: 12}, (_, i) => { const life = (t * 0.3 + random('cg' + i)) % 1; return <Rf key={'c' + i} x={40 + random('cx' + i) * 280} y={460 - life * 300} w={3} h={3} c="#f9d77a" o={1 - life} />; })}
      <g shapeRendering="auto"><ellipse cx={180} cy={470} rx={150} ry={30} fill="#6e4a32" /><rect x={170} y={470} width={20} height={70} fill="#5a3e2a" />
        <rect x={110} y={452} width={14} height={18} rx={3} fill="#f4f0e4" /><rect x={236} y={452} width={14} height={18} rx={3} fill="#f4f0e4" /><rect x={160} y={456} width={40} height={6} rx={3} fill="#e8d8b0" /></g>
      <Person x={52} y={482} s={2} c="#3a5a8a" />
      <Person x={308} y={482} s={2} c="#8a4a3a" />
      <Person x={250} y={500} s={2.2} c="#4a6a4a" veil />
      {mode !== 'snap' && amir(clear ? (mode === 'apply' ? 'idle' : 'dua') : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 96, clear ? 440 : 452)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 32. WHEN A THOUGHT ABOUT YOUR FAITH SCARES YOU: a dark room crowded by huge glowing question marks and fog, Amir small in the
// middle (react). Line 1 a warm light rises around Amir and the question marks crumble to embers, line 2 the fog clears to a
// starry window and the room is still.
const QMark: React.FC<{x: number; y: number; s: number; r: number; o: number}> = ({x, y, s, r, o}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-18 -26 Q-18 -48 0 -48 Q20 -48 20 -28 Q20 -14 6 -8 Q0 -4 0 8" fill="none" stroke="#b8a8ff" strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={26} r={6} fill="#b8a8ff" />
    <path d="M-18 -26 Q-18 -48 0 -48 Q20 -48 20 -28 Q20 -14 6 -8 Q0 -4 0 8" fill="none" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
  </g>
);
export const DoubtWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const crumble = step >= 1 ? (step === 1 && mode === 'teach' ? ez(t, 0.2, 1.6, 0, 1) : 1) : 0;
  const clear = step >= 2 ? (step === 2 && mode === 'teach' ? ez(t, 0, 1.6, 0, 1) : 1) : 0;
  const qs = [[90, 230, 1.9, -14], [270, 210, 2.3, 12], [180, 140, 1.6, 4], [60, 380, 1.3, -20], [300, 370, 1.5, 18], [190, 300, 1.1, -6], [130, 90, 1.0, 22], [250, 60, 1.2, -10]];
  return (
    <Stage cam={loopCam(mode, t, 200, 220)}>
      <Bands c={clear > 0.5 ? ['#1c2a5a', '#22305e', '#283662', '#2e3c66', '#34426a'] : ['#141222', '#181628', '#1c1a2e', '#201e34', '#24223a']} />
      <Rf x={120} y={80} w={120} h={150} c="#0e0c18" /><Rf x={126} y={86} w={108} h={138} c={clear > 0.5 ? '#22306a' : '#1a1830'} />
      {clear > 0 && Array.from({length: 18}, (_, i) => <Rf key={i} x={130 + random('ds' + i) * 98} y={90 + random('dy' + i) * 128} w={2} h={2} c="#fff6d8" o={clear * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}
      <Rf x={178} y={86} w={4} h={138} c="#0e0c18" />
      <Rf x={0} y={500} w={360} h={140} c="#2a2636" />
      {clear < 1 && Array.from({length: 6}, (_, i) => <g key={'f' + i} shapeRendering="auto"><ellipse cx={(i * 80 + t * 10 * (i % 2 ? 1 : -1)) % 440 - 40} cy={430 + (i % 3) * 30} rx={90} ry={26} fill="#4a4660" opacity={0.35 * (1 - clear)} /></g>)}
      {crumble < 1 && <g shapeRendering="auto">{qs.map(([x, y, s, r], i) => {
        const lunge = mode === 'hook' ? Math.sin(t * 6 + i) * 4 : Math.sin(t * 1.5 + i) * 3;
        return <QMark key={i} x={x + lunge} y={y + crumble * 60} s={s * (1 - crumble * 0.4)} r={r + Math.sin(t + i) * 4} o={1 - crumble} />;
      })}</g>}
      {crumble > 0 && crumble < 1 && Array.from({length: 26}, (_, i) => <Rf key={'e' + i} x={40 + random('ex' + i) * 280} y={60 + random('ey' + i) * 360 + crumble * 120} w={3} h={3} c={i % 2 ? '#ff9a3a' : '#b8a8ff'} o={1 - crumble} />)}
      {step >= 1 && <g shapeRendering="auto"><circle cx={180} cy={480} r={70 + Math.sin(t * 2.5) * 5} fill="#fff1c0" opacity={0.2 + 0.1 * clear} /><circle cx={180} cy={480} r={130} fill="#fff1c0" opacity={0.08} /></g>}
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 156, 450)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
