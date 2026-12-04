import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars} from '../fx/scenes';
import {WorldProps, Bubble, bubbleState, Beam} from './playbook';

// Dec 4 playbook worlds (a fresh setting every video).
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;

// 6. Morning street outside the front door; the bubble forms around Amir as he steps out.
export const DoorWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const b = bubbleState(mode, n, total, t);
  const rush = mode === 'lean';
  const ax = mode === 'apply' ? 170 + ez(t, 0, 3, 0, 50) : rush ? 170 + ez(t, 0, 4, 0, 90) : 170;
  const open = mode !== 'lean';
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.15), 180, 450, rush ? Math.sin(t * 20) * 0.8 : 0)}>
      <Bands c={['#7fb6e8', '#98c6ee', '#b2d6f2', '#cce4f6', '#e4f0fa']} />
      <g shapeRendering="auto"><circle cx={300} cy={120} r={26} fill="#fff4c8" /></g>
      {[150, 200, 250, 300, 340].map((x, i) => <g key={i}><Rf x={x} y={250 + (i % 3) * 30} w={44} h={270} c="#9fb0c8" />{Array.from({length: 6}, (_, k) => <Rf key={k} x={x + 8 + (k % 2) * 18} y={266 + (i % 3) * 30 + Math.floor(k / 2) * 40} w={8} h={12} c="#c8d6e6" />)}</g>)}
      <Rf x={0} y={240} w={140} h={280} c="#d8c6a8" /><Rf x={0} y={228} w={150} h={14} c="#8a5a3a" />
      <Rf x={18} y={290} w={36} h={40} c="#f9e7a0" o={0.85} /><Rf x={86} y={290} w={36} h={40} c="#f9e7a0" o={0.85} />
      <Rf x={46} y={384} w={64} h={136} c="#5a3a22" />
      {open ? <><Rf x={50} y={388} w={56} h={132} c="#2a1c14" /><Rf x={50} y={388} w={12} h={132} c="#8a4a2a" /></> : <Rf x={50} y={388} w={56} h={132} c="#8a4a2a" />}
      <Rf x={96} y={452} w={5} h={5} c="#f9d77a" o={open ? 0 : 1} />
      <Rf x={0} y={520} w={360} h={22} c="#b8b0a4" /><Rf x={0} y={542} w={360} h={98} c="#3a3a42" />
      {Array.from({length: 8}, (_, i) => <Rf key={i} x={((i * 60 - t * (rush ? 420 : 50)) % 480 + 480) % 480 - 60} y={590} w={30} h={4} c="#e8e0c0" />)}
      {Array.from({length: 3}, (_, i) => { const x = ((i * 170 + t * (rush ? 320 : 70)) % 540) - 90; const y = 552 + (i % 2) * 44; const col = ['#c9473a', '#3a6ac9', '#e8c040'][i];
        return <g key={i}><Rf x={x} y={y} w={64} h={18} c={col} /><Rf x={x + 12} y={y - 12} w={38} h={14} c={col} /><Rf x={x + 16} y={y - 9} w={14} h={9} c="#cfe6ff" /><Rf x={x + 33} y={y - 9} w={14} h={9} c="#cfe6ff" /><Rf x={x + 8} y={y + 16} w={10} h={8} c="#111" /><Rf x={x + 46} y={y + 16} w={10} h={8} c="#111" /></g>; })}
      {mode !== 'snap' && amir('idle', ax - 24, 448)}
      <Bubble cx={ax} cy={520} r={66} level={rush ? 0 : b.level} pieces={b.pieces} total={total} t={t} />
      {mode === 'snap' && <Beam t={t} x={170} />}
    </Stage>
  );
};

// 7. A mountain of unpaid bills at dusk; more pile on in the lean, each taught line melts it down.
export const MountainWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const scale = mode === 'teach' ? 1 - (n / total) * 0.8 : mode === 'apply' ? 0.12 : mode === 'lean' ? 0.85 + ez(t, 0.3, 4, 0, 0.15) : 1;
  const warm = mode === 'apply' ? 1 : mode === 'teach' ? n / total * 0.7 : 0;
  const rows = Math.max(2, Math.round(24 * scale));
  return (
    <Stage cam={cam(mode === 'hook' ? 1.12 : ez(t, 0, 4, 1.04, 1.14), 190, 430, mode === 'lean' ? Math.sin(t * 14) * 0.8 : 0)}>
      <Bands c={warm > 0.5 ? ['#f3b27a', '#f6c890', '#f9dcaa', '#fbe8c4', '#fdf1da'] : ['#2a2238', '#3a2a44', '#56344a', '#74404c', '#92524e']} />
      <g shapeRendering="auto"><circle cx={70} cy={300} r={30} fill="#fff1c0" opacity={0.25 + warm * 0.75} /></g>
      {[0, 50, 110, 170, 240, 300].map((x, i) => <Rf key={i} x={x} y={380 + (i % 3) * 25} w={46} h={160} c={warm > 0.5 ? '#c89a7a' : '#241c2c'} />)}
      <Rf x={0} y={520} w={360} h={120} c="#2c2430" />
      {Array.from({length: rows}, (_, r) => {
        const rowW = 290 - r * (290 / 26); const cnt = Math.max(1, Math.floor(rowW / 15)); const x0 = 210 - rowW / 2 + (r % 2) * 7;
        return Array.from({length: cnt}, (_, k) => <g key={r + '-' + k}><Rf x={x0 + k * 15} y={511 - r * 9} w={14} h={9} c={random('p' + r + k) > 0.5 ? '#f2efe6' : '#e2dccd'} /><Rf x={x0 + k * 15 + 2} y={514 - r * 9} w={8} h={2} c={random('d' + r + k) > 0.6 ? '#c9473a' : '#9a9486'} /></g>);
      })}
      {mode === 'lean' && Array.from({length: 22}, (_, i) => { const y = ((t * 180 + random('f' + i) * 400) % 400) + 40; return <Rf key={i} x={90 + random('fx' + i) * 240 + Math.sin(t * 4 + i) * 8} y={y} w={14} h={9} c="#f2efe6" />; })}
      {(mode === 'teach' || mode === 'apply') && Array.from({length: 18}, (_, i) => { const life = (t * 0.6 + random('l' + i)) % 1; return <Rf key={i} x={110 + random('lx' + i) * 200} y={500 - life * 320} w={3} h={3} c="#fff6d0" o={(1 - life) * 0.9} />; })}
      {mode !== 'snap' && amir(mode === 'apply' || mode === 'teach' ? 'dua' : 'idle', 14, 448)}
      {mode === 'snap' && <Beam t={t} x={210} />}
    </Stage>
  );
};

// 8. A valley at night under a heavy, low cloud ceiling; each taught line lifts it until the stars and dawn show.
export const CeilingWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const ceil = mode === 'teach' ? 300 - (n / total) * 320 : mode === 'apply' ? -40 : mode === 'lean' ? 300 + ez(t, 0.3, 4, 0, 90) : mode === 'snap' ? 330 - ez(t, 0.2, 2, 0, 40) : 290;
  const dawn = mode === 'apply' ? 1 : mode === 'teach' ? (n / total) * 0.6 : 0;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.16), 180, 440, mode === 'lean' ? Math.sin(t * 11) * 0.8 : 0)}>
      <Bands c={['#070912', '#0b0f1e', '#10162a', '#161e36', '#1c2642']} /><Stars t={t} n={40} h={420} />
      <g shapeRendering="auto"><ellipse cx={180} cy={520} rx={260} ry={70} fill="#f6b27a" opacity={0.35 * dawn} /></g>
      <g shapeRendering="auto"><path d="M-20 640 L-20 480 Q60 440 140 470 Q220 500 300 455 Q350 440 380 460 L380 640 Z" fill="#1a1c26" /><path d="M-20 640 L-20 520 Q90 495 180 515 Q270 535 380 505 L380 640 Z" fill="#242634" /></g>
      {Array.from({length: 12}, (_, i) => <g key={i} shapeRendering="auto"><ellipse cx={i * 34 - 10 + Math.sin(t * 0.6 + i) * 6} cy={ceil - 40 + (i % 3) * 14} rx={48} ry={34} fill={i % 2 ? '#3a3e4c' : '#2e3240'} /></g>)}
      <Rf x={0} y={-400} w={360} h={Math.max(0, ceil - 40 + 400)} c="#2e3240" />
      {mode === 'lean' && Math.floor(t * 2.5) % 5 === 0 && <Rf x={0} y={0} w={360} h={640} c="#cfd8ff" o={0.12} />}
      {mode !== 'snap' && amir('dua', 156, 438)}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
