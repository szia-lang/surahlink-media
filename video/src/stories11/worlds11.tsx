import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 13 worlds. Two US-framed (docs/western-audience-playbook.md) + one regular. Quiet batch (no sfx).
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
const Bubble: React.FC<{x: number; y: number; w: number; text: string; o: number; tail?: 'l' | 'r'}> = ({x, y, w, text, o, tail = 'l'}) => (
  <g shapeRendering="auto" opacity={o} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * o})`}>
    <rect x={-w / 2} y={-16} width={w} height={30} rx={12} fill="#fff6d8" stroke="#e0b040" strokeWidth={2.5} />
    <polygon points={tail === 'l' ? `${-w / 2 + 14},12 ${-w / 2 + 6},26 ${-w / 2 + 26},13` : `${w / 2 - 14},12 ${w / 2 - 6},26 ${w / 2 - 26},13`} fill="#fff6d8" stroke="#e0b040" strokeWidth={2.5} />
    <T x={0} y={4} s={11} c="#5a3a10">{text}</T>
  </g>
);

// 39. GOING TO A WEDDING: a banquet hall with string lights and round tables, a huge wedding invitation at frame 0 ("YOU'RE
// INVITED · SATURDAY 6 PM · RSVP"). Line 1 gold light on the card, line 2 gold sparkles fall over the hall, line 3 two gold rings
// lock together above the couple's table (bring you together in goodness).
export const WeddingWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t);
  const g2 = fadeIn(mode, step, 2, t);
  const g3 = fadeIn(mode, step, 3, t);
  const cardY = mode === 'lean' ? 290 - ez(t, 0, 1.2, 0, 230) : mode === 'hook' || mode === 'snap' ? 290 : 60;
  const cardS = mode === 'hook' || mode === 'snap' || mode === 'lean' ? 1 : 0.7;
  return (
    <Stage cam={loopCam(mode, t, 180, 290)}>
      <Rf x={0} y={0} w={360} h={640} c="#3a2a3e" />
      <Rf x={0} y={0} w={360} h={440} c="#4a3448" />
      {/* drapes + string lights */}
      {Array.from({length: 7}, (_, i) => <Rf key={'d' + i} x={i * 56} y={0} w={22} h={440} c="#5a4058" />)}
      {[40, 80].map((y, r) => <g key={r} shapeRendering="auto"><path d={`M0 ${y} Q90 ${y + 30} 180 ${y} T360 ${y}`} stroke="#6a5a4a" strokeWidth={1.5} fill="none" />
        {Array.from({length: 14}, (_, i) => { const x = i * 26 + 8; const yy = y + 15 * Math.sin((x / 360) * Math.PI * 2) ** 2; return <circle key={i} cx={x} cy={yy + 4} r={3} fill="#ffe3a0" opacity={0.6 + 0.4 * Math.sin(t * 3 + i + r)} />; })}</g>)}
      {/* floor + tables */}
      <Rf x={0} y={440} w={360} h={200} c="#6a4a3a" />
      {[[60, 470], [300, 470], [180, 540]].map(([x, y], i) => <g key={'t' + i} shapeRendering="auto">
        <ellipse cx={x} cy={y} rx={50} ry={14} fill="#f4efe6" /><rect x={x - 50} y={y} width={100} height={26} fill="#e8e0d4" />
        <rect x={x - 3} y={y - 30} width={6} height={22} fill="#c8c0b0" /><circle cx={x} cy={y - 36} r={9} fill="#e8a0b0" /><circle cx={x - 7} cy={y - 32} r={6} fill="#f2c0c8" /><circle cx={x + 7} cy={y - 32} r={6} fill="#f2c0c8" />
      </g>)}
      {/* cake + couple's table, the rings lock above it on line 3 */}
      <g shapeRendering="auto">
        <rect x={120} y={380} width={120} height={60} fill="#f4efe6" />
        <rect x={160} y={330} width={40} height={18} fill="#fbf8f0" /><rect x={152} y={346} width={56} height={18} fill="#fbf8f0" /><rect x={144} y={362} width={72} height={20} fill="#fbf8f0" />
        <rect x={144} y={362} width={72} height={3} fill="#e8c8a0" /><rect x={152} y={346} width={56} height={3} fill="#e8c8a0" />
      </g>
      {g3 > 0 && <g shapeRendering="auto" opacity={g3}>
        <circle cx={180} cy={300} r={60} fill="#fff1c0" opacity={0.25} />
        <circle cx={168 + 6 * (1 - g3)} cy={300} r={16} fill="none" stroke="#f9d77a" strokeWidth={5} />
        <circle cx={192 - 6 * (1 - g3)} cy={300} r={16} fill="none" stroke="#f9d77a" strokeWidth={5} />
      </g>}
      {g2 > 0 && Array.from({length: 24}, (_, i) => { const life = (t * 0.25 + random('wd' + i)) % 1; return <Rf key={'sp' + i} x={random('wx' + i) * 360} y={life * 460} w={3} h={3} c="#ffe3a0" o={(1 - life) * g2} />; })}
      {/* the invitation */}
      <g shapeRendering="auto" transform={`translate(180 ${cardY}) scale(${cardS}) rotate(${-4 + Math.sin(t * 1.4) * 1.5})`}>
        {g1 > 0 && <circle cx={0} cy={0} r={100} fill="#fff1c0" opacity={0.3 * g1} />}
        <rect x={-70} y={-54} width={140} height={108} rx={4} fill="#fbf8f0" stroke="#d8c088" strokeWidth={3} />
        <rect x={-62} y={-46} width={124} height={92} rx={2} fill="none" stroke="#e8d4a0" strokeWidth={1.5} />
        <T x={0} y={-26} s={9} c="#8a7040" w={800}>TOGETHER WITH THEIR FAMILIES</T>
        <T x={0} y={-4} s={18} c="#3a2a1a">YOU'RE INVITED</T>
        <T x={0} y={16} s={10} c="#6a5030" w={800}>SATURDAY · 6 PM</T>
        <T x={0} y={30} s={9} c="#8a7040" w={700}>THE GRAND BALLROOM</T>
        <g transform="translate(0 40)"><rect x={-18} y={-7} width={36} height={13} rx={3} fill="#c8a050" /><T x={0} y={3} s={8} c="#ffffff">RSVP</T></g>
      </g>
      {mode !== 'snap' && <g><Person x={262} y={560} c="#6a4a7a" veil /><Person x={300} y={566} s={0.9} c="#3a4a6a" /></g>}
      {mode !== 'snap' && amir(mode === 'apply' ? 'point' : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 70, 500)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 40. SOMEONE SNEEZES AT WORK: an office with cubicles (flag outside the window), a huge tissue box with an "ACHOO!" burst at
// frame 0. Each taught line pops one gold speech bubble: sneezer "Alhamdulillah", coworker "Yarhamukallah", sneezer replies.
export const SneezeWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const b = [1, 2, 3].map((k) => fadeIn(mode, step, k, t));
  const burst = mode === 'hook' ? 1 + 0.06 * Math.sin(t * 14) : mode === 'lean' ? Math.max(0, 1 - ez(t, 0, 0.8, 0, 1)) : 0;
  const tissue = Math.sin(t * (mode === 'hook' ? 9 : 2)) * (mode === 'hook' ? 6 : 2);
  return (
    <Stage cam={loopCam(mode, t, 180, 272)}>
      <Rf x={0} y={0} w={360} h={640} c="#dfe2e8" />
      <g shapeRendering="auto">
        <rect x={20} y={40} width={320} height={120} fill="#8a96a8" /><rect x={26} y={46} width={308} height={108} fill="#a8c8e4" />
        {[40, 100, 170, 240, 290].map((x, i) => <rect key={i} x={x} y={80 - (i % 2) * 16} width={40} height={74 + (i % 2) * 16} fill="#7a8aa0" />)}
        {[126, 226].map((x, i) => <rect key={'m' + i} x={x} y={46} width={4} height={108} fill="#8a96a8" />)}
      </g>
      <Flag x={298} y={54} s={0.6} t={t} />
      {/* cubicle walls */}
      {[[0, 200, 120], [240, 200, 120]].map(([x, y, w], i) => <g key={'c' + i}><Rf x={x} y={y} w={w} h={120} c="#9aa4b4" /><Rf x={x} y={y} w={w} h={6} c="#7a8496" /></g>)}
      <Rf x={0} y={430} w={360} h={210} c="#8a8f9a" />
      <g shapeRendering="auto">
        <rect x={20} y={410} width={320} height={14} fill="#c8b8a0" /><rect x={30} y={424} width={10} height={90} fill="#7a7a82" /><rect x={320} y={424} width={10} height={90} fill="#7a7a82" />
        <rect x={34} y={350} width={70} height={56} rx={4} fill="#2a2a34" /><rect x={40} y={356} width={58} height={42} fill="#a8c8e8" /><rect x={62} y={406} width={14} height={6} fill="#2a2a34" />
        <rect x={258} y={350} width={70} height={56} rx={4} fill="#2a2a34" /><rect x={264} y={356} width={58} height={42} fill="#c8e0c0" /><rect x={286} y={406} width={14} height={6} fill="#2a2a34" />
        <rect x={110} y={392} width={20} height={20} rx={3} fill="#e8e0d0" /><rect x={130} y={396} width={5} height={10} rx={2} fill="none" stroke="#e8e0d0" strokeWidth={2} />
      </g>
      {/* the tissue box (frame-0 topic object) */}
      <g shapeRendering="auto" transform="translate(180 340)">
        <path d={`M-10 -40 q${10 + tissue} -30 ${20 + tissue} -40 q-4 24 -2 40 z`} fill="#ffffff" stroke="#d8dce4" strokeWidth={1.5} />
        <rect x={-50} y={-40} width={100} height={70} rx={4} fill="#6aa8d8" />
        <rect x={-50} y={-40} width={100} height={12} rx={4} fill="#4a88b8" />
        <ellipse cx={0} cy={-40} rx={22} ry={5} fill="#2a5a88" />
        {[-30, 0, 30].map((x, i) => <circle key={i} cx={x} cy={4} r={8} fill="#8ac0e8" />)}
        <T x={0} y={24} s={10} c="#ffffff">TISSUES</T>
      </g>
      {burst > 0 && <g shapeRendering="auto" transform={`translate(180 266) scale(${burst})`}>
        <polygon points={Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; const r = i % 2 ? 40 : 58; return `${Math.cos(a) * r * 1.3},${Math.sin(a) * r * 0.7}`; }).join(' ')} fill="#fff4c0" stroke="#e0a030" strokeWidth={3} />
        <T x={0} y={8} s={24} c="#d04a2a">ACHOO!</T>
      </g>}
      {/* coworkers: the sneezer (left) and the one who hears it (right) */}
      <Person x={74} y={480} c="#4a6a9a" /><Person x={290} y={480} c="#8a5a6a" veil />
      <Bubble x={92} y={300} w={120} text="Alhamdulillah" o={b[0]} />
      <Bubble x={272} y={266} w={124} text="Yarhamukallah" o={b[1]} tail="r" />
      <Bubble x={134} y={228} w={196} text="Yahdikumullahu wa yuslihu balakum" o={b[2]} />
      {mode !== 'snap' && amir(mode === 'apply' ? 'point' : step >= 1 ? 'idle' : mode === 'lean' ? 'react' : 'idle', 160, 490)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 41. PROTECT YOUR KIDS (regular): a dark kids' bedroom at frame 0, two small beds (children as blanket shapes, faceless, from
// behind), a night-light and a baby monitor. Line 1 a gold dome closes over both beds, line 2 the dark wisps at the window
// dissolve, line 3 the dome turns solid gold with a gentle shimmer (from every evil eye). Amir by the door in dua.
export const KidsWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const dome = fadeIn(mode, step, 1, t);
  const clear = fadeIn(mode, step, 2, t);
  const seal = fadeIn(mode, step, 3, t);
  const wisps = mode === 'lean' ? 1 : mode === 'hook' ? 0.6 : 1 - clear;
  return (
    <Stage cam={loopCam(mode, t, 180, 330)}>
      <Rf x={0} y={0} w={360} h={640} c="#24264a" />
      <Rf x={0} y={460} w={360} h={180} c="#3a3050" />
      {/* window + moon */}
      <g shapeRendering="auto">
        <rect x={120} y={120} width={120} height={110} fill="#5a5a7a" /><rect x={126} y={126} width={108} height={98} fill="#1a2048" />
        <circle cx={200} cy={160} r={18} fill="#f4ecc8" /><circle cx={208} cy={154} r={16} fill="#1a2048" />
        {Array.from({length: 6}, (_, i) => <Rf key={i} x={134 + random('ks' + i) * 90} y={132 + random('ky' + i) * 80} w={2} h={2} c="#ffffff" o={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
        <rect x={178} y={126} width={4} height={98} fill="#5a5a7a" /><rect x={126} y={174} width={108} height={4} fill="#5a5a7a" />
      </g>
      {/* dark wisps at the window (the harm), they dissolve on line 2 */}
      {wisps > 0 && Array.from({length: 7}, (_, i) => { const p = (t * 0.4 + i / 7) % 1; return <circle key={'w' + i} cx={140 + i * 14 + Math.sin(t * 2 + i) * 6} cy={240 + p * 60} r={10 - p * 4} fill="#0e0e22" opacity={wisps * (1 - p) * 0.8} />; })}
      {/* two beds (faceless kids under blankets) */}
      {[[110, 0], [250, 1]].map(([x, i]) => <g key={'b' + i} shapeRendering="auto">
        <rect x={x - 50} y={350} width={100} height={60} rx={6} fill="#6a4a3a" />
        <rect x={x - 50} y={330} width={10} height={90} fill="#5a3a2a" />
        <rect x={x - 40} y={340} width={30} height={16} rx={6} fill="#e8e4f0" />
        <circle cx={x - 26} cy={344} r={9} fill={i ? '#3a2a1a' : '#5a3a22'} />
        <path d={`M${x - 36} 356 q30 -${16 + Math.sin(t * 1.6 + i) * 2} 84 -4 v22 h-84 z`} fill={i ? '#7aa0d8' : '#e8a0b0'} />
        <rect x={x - 48} y={372} width={96} height={30} rx={4} fill={i ? '#6a90c8' : '#d890a0'} />
      </g>)}
      {/* night-light + baby monitor */}
      <g shapeRendering="auto">
        <circle cx={180} cy={440} r={22} fill="#ffe8a0" opacity={0.25} /><rect x={172} y={432} width={16} height={18} rx={6} fill="#ffe8a0" />
        <rect x={300} y={300} width={26} height={36} rx={5} fill="#e8e8f0" /><circle cx={313} cy={314} r={6} fill="#4a4a5a" /><circle cx={313} cy={328} r={3} fill="#5ad08a" />
      </g>
      {dome > 0 && <g shapeRendering="auto">
        <path d={`M40 420 A140 ${130 * (0.5 + 0.5 * dome)} 0 0 1 320 420`} fill="#fff1c0" opacity={0.14 * dome + 0.12 * seal} />
        <path d={`M40 420 A140 ${130 * (0.5 + 0.5 * dome)} 0 0 1 320 420`} fill="none" stroke="#f9d77a" strokeWidth={3 + 3 * seal} opacity={0.75 * dome} />
      </g>}
      {seal > 0 && Array.from({length: 14}, (_, i) => { const a = Math.PI + (i / 13) * Math.PI; return <Rf key={'g' + i} x={180 + Math.cos(a) * 140} y={420 + Math.sin(a) * 130} w={4} h={4} c="#fff1b0" o={seal * (0.5 + 0.5 * Math.sin(t * 4 + i))} />; })}
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 22, 470)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
