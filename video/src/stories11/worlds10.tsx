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
const Box: React.FC<{x: number; y: number; w: number; h: number; label: string; open?: number}> = ({x, y, w, h, label, open = 0}) => (
  <g shapeRendering="auto">
    <rect x={x} y={y} width={w} height={h} fill="#c49a6a" stroke="#9a744a" strokeWidth={1.5} />
    <rect x={x + w / 2 - 6} y={y} width={12} height={h} fill="#d8b88a" opacity={open ? 0 : 0.8} />
    {open > 0 && <g><polygon points={`${x},${y} ${x - 12 * open},${y - 14 * open} ${x + w / 2},${y - 4}`} fill="#b48a5a" /><polygon points={`${x + w},${y} ${x + w + 12 * open},${y - 14 * open} ${x + w / 2},${y - 4}`} fill="#b48a5a" /></g>}
    <T x={x + w / 2} y={y + h / 2 + 4} s={Math.min(11, w / 6)} c="#3a2a1a">{label}</T>
  </g>
);

// 36. NEW APARTMENT: an empty apartment, a giant key on a ring with an "APT 4B" tag in front of the open door at frame 0, moving
// boxes stacked everywhere (a flag on a pole outside the window). Line 1 a dome of gold light closes over the room (refuge in the
// perfect words), line 2 the dark corners fade away (the evil of what He created); apply the boxes open.
export const MoveInWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const dome = fadeIn(mode, step, 1, t);
  const clear = fadeIn(mode, step, 2, t);
  const unpack = mode === 'apply' ? ez(t, 0.2, 1, 0, 1) : 0;
  const swing = Math.sin(t * (mode === 'hook' ? 5 : 1.6)) * (mode === 'hook' ? 9 : 4);
  const dark = mode === 'lean' ? ez(t, 0, 1.5, 0.45, 0.75) : 0.6 * (1 - clear);
  return (
    <Stage cam={loopCam(mode, t, 200, 280)}>
      <Rf x={0} y={0} w={360} h={640} c="#e6dfd2" />
      <Rf x={0} y={150} w={360} h={4} c="#d6cebe" />
      <g shapeRendering="auto">
        <rect x={232} y={176} width={100} height={110} fill="#8a96a8" /><rect x={238} y={182} width={88} height={98} fill="#a8cce8" />
        {[250, 280, 304].map((x, i) => <rect key={i} x={x} y={232 - i * 8} width={16} height={48 + i * 8} fill="#8aa0b8" />)}
        <rect x={281} y={182} width={3} height={98} fill="#8a96a8" />
      </g>
      <Flag x={300} y={196} s={0.5} t={t} />
      <g shapeRendering="auto">
        <rect x={110} y={210} width={100} height={220} fill="#6a5040" />
        <rect x={116} y={216} width={88} height={214} fill="#3a3a44" />
        <polygon points="116,216 150,228 150,442 116,430" fill="#f2ece0" stroke="#c8bca8" strokeWidth={2} />
        <circle cx={142} cy={330} r={3} fill="#c8a040" />
      </g>
      <Rf x={0} y={430} w={360} h={210} c="#b08a62" />
      {Array.from({length: 6}, (_, i) => <Rf key={'fl' + i} x={0} y={448 + i * 32} w={360} h={2} c="#9a7650" />)}
      <Box x={8} y={330} w={86} h={56} label="KITCHEN" open={unpack} />
      <Box x={18} y={386} w={74} h={52} label="BOOKS" open={unpack} />
      <Box x={8} y={438} w={92} h={60} label="FRAGILE" open={unpack} />
      <Box x={262} y={380} w={84} h={58} label="BEDROOM" open={unpack} />
      <Box x={250} y={438} w={100} h={60} label="MISC" open={unpack} />
      {/* dark corners (what you don't know yet about the place) */}
      <g shapeRendering="auto" opacity={dark}>
        <polygon points="0,0 120,0 0,150" fill="#1a1a24" /><polygon points="360,0 240,0 360,150" fill="#1a1a24" />
        <polygon points="0,640 0,520 90,640" fill="#1a1a24" /><polygon points="360,640 360,520 270,640" fill="#1a1a24" />
      </g>
      {dome > 0 && <g shapeRendering="auto">
        <ellipse cx={180} cy={400} rx={200} ry={300} fill="#fff1c0" opacity={0.18 * dome} />
        <ellipse cx={180} cy={400} rx={196 * (0.6 + 0.4 * dome)} ry={296 * (0.6 + 0.4 * dome)} fill="none" stroke="#f9d77a" strokeWidth={4} opacity={0.75 * dome} />
      </g>}
      {/* the giant key + tag */}
      <g shapeRendering="auto" transform={`translate(180 250) rotate(${swing})`}>
        <circle cx={0} cy={0} r={18} fill="none" stroke="#b8b8c0" strokeWidth={4} />
        <g transform="translate(0 16)">
          <circle cx={0} cy={18} r={18} fill={dome > 0 ? '#f2cf6a' : '#d6b04a'} stroke="#a8822a" strokeWidth={2} /><circle cx={0} cy={18} r={6} fill="#e6dfd2" />
          <rect x={-5} y={34} width={10} height={60} fill={dome > 0 ? '#f2cf6a' : '#d6b04a'} stroke="#a8822a" strokeWidth={2} />
          <rect x={5} y={70} width={10} height={6} fill="#d6b04a" /><rect x={5} y={82} width={14} height={6} fill="#d6b04a" />
        </g>
        <g transform="translate(14 10) rotate(-18)">
          <rect x={0} y={0} width={64} height={36} rx={4} fill="#fbf8f0" stroke="#c8c0b0" strokeWidth={2} />
          <circle cx={8} cy={18} r={3} fill="#c8c0b0" />
          <T x={38} y={24} s={14} c="#2a2a38">APT 4B</T>
        </g>
      </g>
      {mode !== 'snap' && amir(mode === 'apply' ? 'point' : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 132, 470)}
      {clear > 0 && Array.from({length: 10}, (_, i) => { const life = (t * 0.3 + random('mv' + i)) % 1; return <Rf key={i} x={40 + random('mx' + i) * 280} y={440 - life * 300} w={3} h={3} c="#fff1b0" o={(1 - life) * clear} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 37. FLYING HOME FOR THE HOLIDAYS: an airport gate, a huge DEPARTURES board at frame 0 (ORD CHICAGO DELAYED in red), the plane
// outside the window (a flag on the terminal). Line 1 DELAYED flips to ON TIME (make it easy), line 2 the route line on the board
// folds shorter (fold up its distance), line 3 the little house at the end of the route glows (guardian over the family);
// apply the gate shows BOARDING.
export const FlightWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const easy = step >= 1;
  const fold = fadeIn(mode, step, 2, t);
  const home = fadeIn(mode, step, 3, t);
  const blink = Math.floor(t * 2) % 2 === 0;
  const board = mode === 'apply';
  const routeW = 200 - 120 * fold;
  const rows: [string, string, string, string][] = [
    ['ORD', 'CHICAGO', easy ? 'ON TIME' : 'DELAYED', easy ? '#5ad08a' : '#ff5a4a'],
    ['JFK', 'NEW YORK', 'ON TIME', '#5ad08a'],
    ['DTW', 'DETROIT', mode === 'lean' ? 'CANCELED' : 'ON TIME', mode === 'lean' ? '#ff5a4a' : '#5ad08a'],
    ['IAH', 'HOUSTON', 'DELAYED', '#ffb04a'],
  ];
  return (
    <Stage cam={loopCam(mode, t, 180, 380)}>
      <Rf x={0} y={0} w={360} h={640} c="#cfd4dc" />
      {/* window + tarmac + plane */}
      <g transform="translate(0 -210)"><g shapeRendering="auto">
        <rect x={10} y={300} width={340} height={140} fill="#7a8494" />
        <rect x={16} y={306} width={328} height={128} fill={home > 0 ? '#f6c890' : '#9ec8ea'} />
        <rect x={16} y={392} width={328} height={42} fill="#8a8e96" />
        <g transform={`translate(${mode === 'apply' ? 180 + ez(t, 1, 3, 0, 40) : 180} 380)`}>
          <ellipse cx={0} cy={0} rx={110} ry={14} fill="#f4f6fa" /><polygon points="-20,0 30,0 -10,40 -40,40" fill="#dfe4ec" />
          <polygon points="-96,-4 -110,-40 -90,-40 -70,-6" fill="#3a6ac8" />
          {Array.from({length: 9}, (_, i) => <rect key={i} x={-60 + i * 16} y={-5} width={6} height={5} rx={2} fill="#4a5a7a" />)}
          <path d="M106 -4 q8 4 0 10" fill="#4a5a7a" />
        </g>
        {[96, 180, 264].map((x, i) => <rect key={i} x={x} y={306} width={4} height={128} fill="#7a8494" />)}
      </g>
      <Flag x={310} y={318} s={0.45} t={t} /></g>
      {/* departures board */}
      <g shapeRendering="auto" transform="translate(0 200)">
        <rect x={20} y={96} width={320} height={192} rx={6} fill="#1a1e2a" stroke="#3a4050" strokeWidth={3} />
        <rect x={20} y={96} width={320} height={28} rx={6} fill="#24324e" />
        <T x={34} y={116} s={15} c="#f9d77a" a="start">✈ DEPARTURES</T>
        <T x={326} y={116} s={11} c="#c8d0e0" a="end" w={700}>GATE B12</T>
        {rows.map(([code, city, st, col], i) => (
          <g key={i}>
            <T x={34} y={146 + i * 24} s={14} c="#ffffff" a="start">{code}</T>
            <T x={78} y={146 + i * 24} s={13} c="#c8d0e0" a="start" w={800}>{city}</T>
            <g opacity={i === 0 && !easy && !blink ? 0.45 : 1}><T x={326} y={146 + i * 24} s={13} c={col} a="end">{i === 0 && board ? 'BOARDING' : st}</T></g>
          </g>
        ))}
        {/* route strip */}
        <rect x={30} y={244} width={300} height={36} rx={4} fill="#242a38" />
        <circle cx={60} cy={262} r={6} fill="#c8d0e0" />
        <line x1={66} y1={262} x2={60 + routeW} y2={262} stroke="#c8d0e0" strokeWidth={3} strokeDasharray="6 5" />
        <g transform={`translate(${70 + routeW} 262)`}>
          {home > 0 && <circle cx={0} cy={0} r={20} fill="#f9d77a" opacity={0.35 * home} />}
          <polygon points="-12,-2 0,-13 12,-2" fill={home > 0 ? '#f9d77a' : '#c8d0e0'} /><rect x={-9} y={-2} width={18} height={12} fill={home > 0 ? '#f9d77a' : '#c8d0e0'} />
        </g>
        <T x={316} y={267} s={10} c="#c8d0e0" a="end" w={700}>{fold > 0.5 ? 'CLOSER' : '1,200 MI'}</T>
      </g>
      {/* gate seats */}
      <Rf x={0} y={492} w={360} h={148} c="#8a909c" />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} shapeRendering="auto"><rect x={20 + i * 56} y={506} width={44} height={30} rx={6} fill="#2a4a7a" /><rect x={20 + i * 56} y={534} width={44} height={8} fill="#1a2a4a" /></g>)}
      {/* hook: a big boarding pass held up over the board (DELAYED) */}
      {(mode === 'hook' || mode === 'lean') && <g shapeRendering="auto" transform={`translate(180 ${mode === 'lean' ? 380 + ez(t, 0, 1, 0, 240) : 380}) rotate(${-5 + Math.sin(t * 2) * 1.5})`}>
        <rect x={-72} y={-44} width={144} height={88} rx={6} fill="#fbf8f0" stroke="#c8c0b0" strokeWidth={2} />
        <rect x={-72} y={-44} width={144} height={18} rx={6} fill="#3a6ac8" /><T x={-64} y={-31} s={9} c="#ffffff" a="start">BOARDING PASS</T>
        <T x={-64} y={-6} s={17} c="#1a1a24" a="start">DTW</T><T x={0} y={-7} s={12} c="#3a6ac8">✈</T><T x={64} y={-6} s={17} c="#1a1a24" a="end">ORD</T>
        <T x={-64} y={10} s={8} c="#6a6a78" w={700} a="start">DEC 23 · GATE B12 · SEAT 14C</T>
        <line x1={-72} y1={16} x2={72} y2={16} stroke="#c8c0b0" strokeWidth={1.5} strokeDasharray="4 3" />
        <g transform="translate(0 31) rotate(-6)"><rect x={-40} y={-11} width={80} height={21} rx={3} fill="none" stroke="#d0392b" strokeWidth={3} /><T x={0} y={5} s={13} c="#d0392b">DELAYED</T></g>
      </g>}
      {mode !== 'snap' && amir(mode === 'apply' ? 'phone' : step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 150, 500)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 38. RIGHT AFTER THE ADHAN (regular): a dusk city, a tall minaret close-up at frame 0 with rings of the call spreading from the
// balcony. Each taught line locks one gold ring around the minaret; on the last line a column of light rises into the sky (the
// praised station, shown only as light). Amir below in dua.
export const AdhanWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const calling = mode === 'hook' || mode === 'lean';
  const ringsOn = [1, 2, 3, 4].map((k) => fadeIn(mode, step, k, t));
  const rise = ringsOn[3];
  return (
    <Stage cam={loopCam(mode, t, 180, 200)}>
      <Bands c={['#2a2450', '#4a3466', '#7a4a6a', '#c86a5a', '#f0a868']} />
      {Array.from({length: 18}, (_, i) => <Rf key={'s' + i} x={random('as' + i) * 360} y={random('ay' + i) * 160} w={2} h={2} c="#ffffff" o={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
      {/* skyline */}
      {Array.from({length: 9}, (_, i) => <g key={i}><Rf x={i * 42 - 8} y={360 - (i % 3) * 30 - (i % 2) * 14} w={40} h={300} c="#2a2236" />
        {Array.from({length: 6}, (_, j) => <Rf key={j} x={i * 42 + (j % 2) * 16} y={372 - (i % 3) * 30 + Math.floor(j / 2) * 22} w={6} h={8} c="#f9d77a" o={random('w' + i + j) > 0.4 ? 0.8 : 0.15} />)}</g>)}
      {/* minaret */}
      <g shapeRendering="auto">
        <rect x={160} y={180} width={40} height={300} fill="#e8dcc4" />
        <rect x={150} y={176} width={60} height={12} fill="#cbbd9e" />
        <rect x={164} y={132} width={32} height={46} fill="#e8dcc4" />
        {[0, 1, 2].map((i) => <rect key={i} x={168 + i * 9} y={140} width={5} height={14} rx={2} fill="#3a3050" />)}
        <polygon points="160,132 180,86 200,132" fill="#2f8a5a" />
        <rect x={178} y={70} width={4} height={18} fill="#f9d77a" /><circle cx={180} cy={68} r={4} fill="#f9d77a" />
        <rect x={172} y={260} width={16} height={26} rx={8} fill="#3a3050" /><rect x={172} y={360} width={16} height={26} rx={8} fill="#3a3050" />
      </g>
      {/* the call spreading out */}
      {calling && [0, 1, 2, 3].map((i) => { const p = (t * 0.5 + i / 4) % 1; return <circle key={i} cx={180} cy={150} r={30 + p * 170} fill="none" stroke="#f9d77a" strokeWidth={3} opacity={(1 - p) * (mode === 'lean' ? 0.4 : 0.8)} />; })}
      {ringsOn.map((o, i) => o > 0 && <circle key={'r' + i} cx={180} cy={150} r={40 + i * 26} fill="none" stroke="#f9d77a" strokeWidth={3} opacity={0.85 * o} />)}
      {rise > 0 && <g><rect x={170} y={-200} width={20} height={300} fill="#fff1c0" opacity={0.45 * rise} /><rect x={150} y={-200} width={60} height={300} fill="#fff1c0" opacity={0.15 * rise} /></g>}
      <Rf x={0} y={470} w={360} h={170} c="#3a2e44" />
      <Rf x={0} y={470} w={360} h={4} c="#5a4a64" />
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'phone' : 'idle', 140, 500)}
      {step >= 1 && Array.from({length: 10}, (_, i) => { const life = (t * 0.3 + random('ad' + i)) % 1; return <Rf key={i} x={120 + random('adx' + i) * 120} y={460 - life * 300} w={3} h={3} c="#fff1b0" o={1 - life} />; })}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
