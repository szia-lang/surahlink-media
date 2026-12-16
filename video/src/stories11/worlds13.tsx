import React from 'react';
import {random} from 'remotion';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 16 worlds: the first "MORE VISUALS" batch (owner, Dec 15). Each world keeps one literal topic object transforming per line,
// and each video also gets timed cutaway inserts (DuaConfig.inserts) so a new visual lands every ~2 s on the phrase being spoken.
// Inserts keep their subject in the middle band (stage y ~240-420): cards sit at the top, chips from stage y ~390 down.
// No faces, no prophets/companions/narrators: inserts are objects, places and faceless silhouettes only.
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 400) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));
const fadeIn = (mode: WorldProps['mode'], step: number, k: number, t: number) => (step >= k ? (step === k && mode === 'teach' ? ez(t, 0, 1.2, 0, 1) : 1) : 0);
const T: React.FC<{x: number; y: number; s: number; c: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s, c, w = 900, a = 'middle', o = 1, children}) => (
  <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={w} fill={c} opacity={o} fontFamily="'Nunito', 'Helvetica Neue', Arial, sans-serif">{children}</text>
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
const Person: React.FC<{x: number; y: number; s?: number; c: string; head?: string; tilt?: number}> = ({x, y, s = 1, c, head = '#c99a6e', tilt = 0}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <rect x={-12} y={-30} width={24} height={34} rx={6} fill={c} />
    <circle cx={0} cy={-40} r={10} fill={head} />
  </g>
);
const Glow: React.FC<{x: number; y: number; r: number; c: string; o: number}> = ({x, y, r, c, o}) => (
  <g shapeRendering="auto"><circle cx={x} cy={y} r={r} fill={c} opacity={o * 0.18} /><circle cx={x} cy={y} r={r * 0.6} fill={c} opacity={o * 0.25} /><circle cx={x} cy={y} r={r * 0.3} fill={c} opacity={o * 0.4} /></g>
);
const Sparks: React.FC<{t: number; x: number; y: number; w: number; n?: number; c?: string; o?: number; seed: string}> = ({t, x, y, w, n = 16, c = '#fff1b0', o = 1, seed}) => (
  <>{Array.from({length: n}, (_, i) => { const life = (t * 0.4 + random(seed + i)) % 1; return <Rf key={i} x={x + random(seed + 'x' + i) * w} y={y - life * 160} w={2} h={2} c={c} o={(1 - life) * o} />; })}</>
);
const Still: React.FC<{z?: number; fx?: number; fy?: number; children: React.ReactNode}> = ({z = 1, fx = 180, fy = 320, children}) => {
  const t = useT();
  return <Stage cam={cam(z * ez(t, 0, 3, 1, 1.08), fx, fy)}>{children}</Stage>;
};

// ================= 1. CRASH ON THE HIGHWAY =================
const Highway: React.FC<{t: number; speed?: number; gold?: number}> = ({t, speed = 1, gold = 0}) => (
  <>
    <Bands c={['#0a0e1c', '#0e1426', '#141b32', '#1a2340', '#202a4a']} />
    {gold > 0 && <Rf x={0} y={0} w={360} h={260} c="#f6b86a" o={gold * 0.35} />}
    <g shapeRendering="auto">
      <path d="M150 250 L210 250 L380 640 L-20 640 Z" fill="#23252c" />
      {Array.from({length: 7}, (_, i) => { const p = ((i / 7 + t * 0.35 * speed) % 1); const y = 252 + p * p * 400; const h = 3 + p * 26; return <rect key={i} x={178 - p * 2} y={y} width={4 + p * 6} height={h} fill="#e8e0b0" opacity={0.85} />; })}
      <path d="M150 250 L-20 600" stroke="#9aa0aa" strokeWidth={3} /><path d="M210 250 L380 600" stroke="#9aa0aa" strokeWidth={3} />
    </g>
    <Rf x={0} y={246} w={360} h={6} c="#141822" />
  </>
);
const TippedCar: React.FC<{x: number; y: number; s?: number; t: number; hazard?: boolean}> = ({x, y, s = 1, t, hazard = true}) => {
  const blink = hazard && Math.floor(t * 2.5) % 2 === 0;
  return (
    <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s}) rotate(-72)`}>
      <rect x={-50} y={-14} width={100} height={26} rx={6} fill="#b8c4d4" />
      <path d="M-28 -14 L-18 -32 L20 -32 L32 -14 Z" fill="#9aa8bc" />
      <path d="M-22 -16 L-15 -29 L0 -29 L0 -16 Z M4 -16 L4 -29 L18 -29 L27 -16 Z" fill="#2a3446" />
      <circle cx={-30} cy={12} r={10} fill="#16181e" /><circle cx={-30} cy={12} r={4} fill="#6a707c" />
      <circle cx={30} cy={12} r={10} fill="#16181e" /><circle cx={30} cy={12} r={4} fill="#6a707c" />
      <rect x={44} y={-10} width={6} height={8} fill={blink ? '#ffb020' : '#7a5a20'} /><rect x={-50} y={-10} width={6} height={8} fill={blink ? '#ffb020' : '#7a5a20'} />
    </g>
  );
};
const Cone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 0 L6 0 L2 -18 L-2 -18 Z" fill="#ff6a1a" /><rect x={-4} y={-10} width={8} height={3} fill="#fff" /><rect x={-8} y={0} width={16} height={3} fill="#c44a10" /></g>
);
const Police: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => {
  const ph = Math.floor(t * 6) % 2;
  return (
    <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-16} width={68} height={22} rx={5} fill="#1a1e28" /><rect x={-20} y={-28} width={40} height={14} rx={4} fill="#e8ecf2" />
      <rect x={-14} y={-34} width={13} height={6} fill={ph ? '#ff2a2a' : '#5a1010'} /><rect x={1} y={-34} width={13} height={6} fill={ph ? '#10204a' : '#2a6aff'} />
      <circle cx={-20} cy={7} r={7} fill="#0e0f14" /><circle cx={20} cy={7} r={7} fill="#0e0f14" />
    </g>
  );
};
const OurCar: React.FC<{x: number; y: number; s?: number; brake?: boolean}> = ({x, y, s = 1, brake}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-30} width={80} height={34} rx={8} fill="#2c4a6e" /><path d="M-30 -30 L-22 -50 L22 -50 L30 -30 Z" fill="#253f5e" /><path d="M-24 -32 L-18 -46 L18 -46 L24 -32 Z" fill="#141c28" />
    <rect x={-38} y={-22} width={14} height={7} rx={2} fill={brake ? '#ff3030' : '#a82020'} /><rect x={24} y={-22} width={14} height={7} rx={2} fill={brake ? '#ff3030' : '#a82020'} />
    <rect x={-12} y={-16} width={24} height={8} fill="#e8e8e0" /><rect x={-42} y={2} width={12} height={10} fill="#0e0f14" /><rect x={30} y={2} width={12} height={10} fill="#0e0f14" />
  </g>
);
const Strobe: React.FC<{t: number; o?: number}> = ({t, o = 1}) => {
  const ph = Math.floor(t * 6) % 2;
  return <Rf x={0} y={0} w={360} h={640} c={ph ? '#ff2a3a' : '#2a5aff'} o={0.12 * o} />;
};

// The crash: a car tipped on its side under hazard lights, a police car strobing, cones and flares, an I-95 sign (small flag on
// its post). Line 1 a gold dome rises over the viewer's car ("kept me safe"); line 2 the strobes calm and a gold dawn reaches the road.
export const CrashWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t);
  const g2 = fadeIn(mode, step, 2, t);
  const lean = mode === 'lean' ? ez(t, 0, 2, 0, 1) : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 318, 400)}>
      <Highway t={t} speed={mode === 'lean' ? 0.3 : 0.6} gold={g2} />
      <Stars t={t} n={30} />
      <g shapeRendering="auto">
        <rect x={20} y={150} width={78} height={44} rx={5} fill="#1d6a3a" stroke="#e8f0e8" strokeWidth={2} /><rect x={56} y={194} width={4} height={60} fill="#8a8e96" />
      </g>
      <T x={59} y={168} s={11} c="#fff">I-95</T><T x={59} y={185} s={10} c="#fff">NORTH</T>
      <Flag x={64} y={206} s={0.4} t={t} />
      {/* traffic: red tail lights stacking up in the lean */}
      {Array.from({length: 6}, (_, i) => <g key={i} opacity={0.4 + lean * 0.6}><Rf x={226 + (i % 2) * 40} y={262 + Math.floor(i / 2) * 16} w={5} h={3} c="#ff3030" /><Rf x={244 + (i % 2) * 40} y={262 + Math.floor(i / 2) * 16} w={5} h={3} c="#ff3030" /></g>)}
      <Police x={268} y={352} t={step >= 2 ? t * 0.2 : t} s={0.9} />
      <TippedCar x={176} y={318} t={t} />
      {Array.from({length: 5}, (_, i) => { const life = (t * 0.3 + random('sm' + i)) % 1; return <g key={i} shapeRendering="auto"><circle cx={160 + Math.sin(life * 6 + i) * 8} cy={290 - life * 90} r={6 + life * 14} fill="#7a808c" opacity={(1 - life) * 0.35 * (1 - g2)} /></g>; })}
      <Cone x={118} y={368} /><Cone x={140} y={380} /><Cone x={226} y={384} />
      <Rf x={98} y={372} w={10} h={2} c="#ff5a2a" o={0.6 + 0.4 * Math.sin(t * 20)} />
      {step < 2 && <Strobe t={t} o={mode === 'hook' || mode === 'lean' ? 1.2 : 0.6} />}
      <OurCar x={180} y={560} s={1.2} brake={mode === 'lean'} />
      {g1 > 0 && <g shapeRendering="auto" opacity={g1}><ellipse cx={180} cy={556} rx={78} ry={66} fill="#f9d77a" opacity={0.16} /><ellipse cx={180} cy={556} rx={78} ry={66} fill="none" stroke="#f9d77a" strokeWidth={3} opacity={0.8} /></g>}
      {g1 > 0 && <Sparks t={t} x={110} y={590} w={140} seed="cs" o={g1} />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- crash inserts ---
export const CrashLightBar: React.FC = () => {
  const t = useT();
  const ph = Math.floor(t * 7) % 2;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#06070c" />
      <Glow x={110} y={320} r={170} c="#ff2a2a" o={ph ? 1 : 0.15} /><Glow x={250} y={320} r={170} c="#2a5aff" o={ph ? 0.15 : 1} />
      <g shapeRendering="auto"><rect x={30} y={340} width={300} height={70} rx={10} fill="#14161e" /><rect x={50} y={300} width={260} height={44} rx={14} fill="#22252e" />
        <rect x={62} y={306} width={110} height={32} rx={8} fill={ph ? '#ff3a3a' : '#4a1010'} /><rect x={188} y={306} width={110} height={32} rx={8} fill={ph ? '#10204a' : '#3a6aff'} /></g>
    </Still>
  );
};
export const CrashWheel: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Bands c={['#0a0e1c', '#121a2e', '#1a2340', '#202a4a', '#23252c']} />
      <g shapeRendering="auto">
        <rect x={60} y={230} width={240} height={180} rx={18} fill="#4a5262" /><rect x={80} y={250} width={200} height={140} rx={12} fill="#3a404e" />
        <rect x={100} y={300} width={160} height={14} fill="#2a2e38" /><rect x={120} y={340} width={120} height={10} fill="#2a2e38" />
        <g transform={`translate(270 230) rotate(${t * 240})`}><circle r={46} fill="#141519" /><circle r={22} fill="#7a808c" />{[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-3} y={-22} width={6} height={22} fill="#4a4e58" transform={`rotate(${a})`} />)}</g>
      </g>
      {Array.from({length: 7}, (_, i) => { const life = (t * 0.35 + random('w' + i)) % 1; return <g key={i} shapeRendering="auto"><circle cx={150 + Math.sin(life * 5 + i) * 20} cy={240 - life * 160} r={10 + life * 26} fill="#8a909c" opacity={(1 - life) * 0.35} /></g>; })}
      <Strobe t={t} />
    </Still>
  );
};
export const CrashBrakes: React.FC = () => {
  const t = useT();
  const v = Math.round(ez(t, 0, 1.8, 65, 5));
  const ang = -120 + (v / 80) * 240;
  return (
    <Still fy={320}>
      <Bands c={['#0a0e1c', '#0e1426', '#141b32', '#1a2340', '#23252c']} />
      {Array.from({length: 9}, (_, i) => { const r = Math.floor(i / 3), c = i % 3; const s = 0.5 + r * 0.25; return <g key={i} shapeRendering="auto" transform={`translate(${70 + c * 110} ${110 + r * 62}) scale(${s})`}><rect x={-40} y={-20} width={80} height={36} rx={8} fill="#2a2e3a" /><rect x={-36} y={-12} width={16} height={8} fill="#ff2a2a" /><rect x={20} y={-12} width={16} height={8} fill="#ff2a2a" /><Glow x={-28} y={-8} r={18} c="#ff2a2a" o={0.8} /><Glow x={28} y={-8} r={18} c="#ff2a2a" o={0.8} /></g>; })}
      <g shapeRendering="auto" transform="translate(180 370)">
        <circle r={86} fill="#0c0e14" stroke="#8a8e98" strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-2} y={-80} width={4} height={12} fill="#cfd3da" transform={`rotate(${-120 + i * 30})`} />)}
        <rect x={-3} y={-70} width={6} height={70} fill="#ff4a2a" transform={`rotate(${ang})`} /><circle r={8} fill="#cfd3da" />
      </g>
      <T x={180} y={420} s={34} c="#ffffff">{v}</T><T x={180} y={438} s={12} c="#8a8e98">MPH</T>
    </Still>
  );
};
export const CrashWindow: React.FC<{gold?: boolean}> = ({gold}) => {
  const t = useT();
  const x = ez(t, 0, 3, 250, 90);
  return (
    <Stage cam={cam(1, 180, 320)}>
      <Highway t={t} speed={0.2} />
      <TippedCar x={x} y={320} t={t} s={1.3} />
      <Police x={x + 110} y={350} t={t} />
      <Cone x={x - 60} y={372} s={1.4} /><Cone x={x + 50} y={384} s={1.4} />
      <Strobe t={t} />
      {gold && <g shapeRendering="auto"><circle cx={x} cy={320} r={60 + ((t * 40) % 50)} fill="none" stroke="#f9d77a" strokeWidth={4} opacity={1 - ((t * 40) % 50) / 50} /></g>}
      {/* inside of the car: window frame, door, mirror */}
      <g shapeRendering="auto"><path d="M0 0 L360 0 L360 200 Q180 150 0 200 Z" fill="#0b0c10" /><path d="M0 470 Q180 430 360 470 L360 640 L0 640 Z" fill="#14161c" /><rect x={0} y={0} width={26} height={640} fill="#0b0c10" /><rect x={334} y={0} width={26} height={640} fill="#0b0c10" />
        <path d="M280 440 L340 410 L346 458 L288 470 Z" fill="#2a2e38" /><path d="M288 444 L336 420 L340 452 L292 462 Z" fill="#3a4a66" /></g>
    </Stage>
  );
};
export const CrashDash: React.FC = () => {
  const t = useT();
  const wipe = Math.sin(t * 3) * 40;
  return (
    <Stage cam={cam(1, 180, 320)}>
      <Highway t={t} speed={1.4} />
      <g opacity={0.8}>{[0, 1, 2].map((i) => <g key={i}><Rf x={150 + i * 24} y={262} w={4} h={3} c="#ff3030" /><Rf x={162 + i * 24} y={262} w={4} h={3} c="#ff3030" /></g>)}</g>
      <g shapeRendering="auto">
        <path d="M0 440 Q180 400 360 440 L360 640 L0 640 Z" fill="#14161c" />
        <g transform={`translate(110 470) rotate(${wipe})`}><rect x={-2} y={-230} width={4} height={230} fill="#0a0a0e" /></g>
        <circle cx={140} cy={560} r={82} fill="none" stroke="#2a2c34" strokeWidth={18} /><rect x={60} y={552} width={160} height={14} fill="#2a2c34" />
        <rect x={250} y={470} width={70} height={36} rx={6} fill="#0a2a1a" />
      </g>
      <T x={285} y={494} s={16} c="#7ee0a8">55 MPH</T>
    </Stage>
  );
};
export const CrashShield: React.FC = () => {
  const t = useT();
  const r = ez(t, 0, 0.8, 20, 120);
  return (
    <Still fy={340}>
      <Highway t={t} speed={0.8} gold={0.6} />
      <OurCar x={180} y={420} s={2} />
      <g shapeRendering="auto"><ellipse cx={180} cy={400} rx={r * 1.1} ry={r} fill="#f9d77a" opacity={0.15} /><ellipse cx={180} cy={400} rx={r * 1.1} ry={r} fill="none" stroke="#f9d77a" strokeWidth={5} /></g>
      <Sparks t={t} x={60} y={480} w={240} n={24} seed="sh" />
    </Still>
  );
};
export const CrashQuiet: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Highway t={t} speed={0.8} gold={0.3} />
      <g shapeRendering="auto">
        <path d="M0 0 L360 0 L360 140 Q180 110 0 140 Z" fill="#0b0c10" />
        <rect x={0} y={420} width={360} height={220} fill="#14161c" />
        <rect x={110} y={330} width={140} height={150} rx={30} fill="#2a2e38" />
        <circle cx={180} cy={318} r={44} fill="#3a2a22" />
        {[0, 1, 2].map((i) => { const p = (t * 0.6 + i / 3) % 1; return <circle key={i} cx={180} cy={318} r={50 + p * 70} fill="none" stroke="#f9d77a" strokeWidth={3} opacity={(1 - p) * 0.8} />; })}
      </g>
    </Still>
  );
};
export const CrashAmbulance: React.FC = () => {
  const t = useT();
  const ph = Math.floor(t * 4) % 2;
  const x = ez(t, 0, 3, 170, 230);
  return (
    <Still fy={320}>
      <Highway t={t} speed={0.5} gold={0.8} />
      <g shapeRendering="auto" transform={`translate(${x} 330) scale(${ez(t, 0, 3, 1.4, 1)})`}>
        <rect x={-50} y={-50} width={100} height={60} rx={6} fill="#f2f2ee" /><rect x={-50} y={-14} width={100} height={8} fill="#e03a2a" />
        <rect x={-8} y={-44} width={16} height={6} fill="#e03a2a" /><rect x={-3} y={-49} width={6} height={16} fill="#e03a2a" />
        <rect x={-30} y={-58} width={60} height={8} fill={ph ? '#ff3a3a' : '#3a6aff'} />
        <circle cx={-30} cy={12} r={9} fill="#0e0f14" /><circle cx={30} cy={12} r={9} fill="#0e0f14" />
      </g>
      <Glow x={x} y={310} r={120} c="#f9d77a" o={0.7} />
      <Sparks t={t} x={x - 80} y={380} w={160} n={20} seed="am" />
    </Still>
  );
};

// ================= 2. WALKING INTO THE MALL =================
const fmt = (v: number) => Math.round(v).toLocaleString('en-US');
// Mall entrance: glass sliding doors under a "50% OFF" sign, SALE banners, a red cart, a small flag by the door. From the snap a gold
// GOOD DEEDS board over the doors counts up: each line adds 250,000 until it reads 1,000,000; gold light pours out of the doors.
export const MallWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const prev = Math.max(0, step - 1) / total, cur = step / total;
  const k = mode === 'teach' ? prev + (cur - prev) * ez(t, 0, 1.6, 0, 1) : mode === 'apply' ? 1 : 0;
  const board = mode === 'snap' ? ez(t, 1.5, 2.2, 0, 1) : mode === 'teach' || mode === 'apply' ? 1 : 0;
  const open = mode === 'lean' ? 0.5 + 0.5 * Math.sin(t * 2) : mode === 'apply' ? 1 : step > 0 ? 0.6 : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={['#6a8ac0', '#86a2d0', '#a4bade', '#c4d2ea', '#dfe6f2']} />
      <g shapeRendering="auto">
        <rect x={10} y={180} width={340} height={260} fill="#d8d2c4" /><rect x={10} y={170} width={340} height={16} fill="#9a8e7a" />
        <rect x={110} y={250} width={140} height={190} fill="#2a3a4a" />
        <rect x={112} y={252} width={66 - open * 50} height={186} fill="#7ab0d8" opacity={0.75} /><rect x={182 + open * 50} y={252} width={66 - open * 50} height={186} fill="#7ab0d8" opacity={0.75} />
        <rect x={114} y={196} width={132} height={40} rx={4} fill="#c0392b" />
        <rect x={20} y={250} width={76} height={110} fill="#e8eef4" /><rect x={264} y={250} width={76} height={110} fill="#e8eef4" />
        <rect x={28} y={262} width={60} height={34} fill="#e03a2a" /><rect x={272} y={262} width={60} height={34} fill="#e03a2a" />
      </g>
      <T x={180} y={224} s={22} c="#fff">50% OFF</T>
      <T x={58} y={286} s={16} c="#fff">SALE</T><T x={302} y={286} s={16} c="#fff">SALE</T>
      <T x={58} y={326} s={10} c="#3a3a48">UP TO 70%</T><T x={302} y={326} s={10} c="#3a3a48">TODAY ONLY</T>
      <Rf x={0} y={440} w={360} h={200} c="#8a8e96" />{Array.from({length: 6}, (_, i) => <Rf key={i} x={20 + i * 60} y={520} w={30} h={4} c="#e8e8e0" />)}
      <Flag x={330} y={110} s={0.55} t={t} />
      {open > 0.05 && <g shapeRendering="auto" opacity={(k * 0.8 + 0.2) * (step > 0 || mode === 'apply' ? 1 : 0)}><polygon points="130,440 230,440 300,640 60,640" fill="#f9d77a" opacity={0.25} /></g>}
      {/* the cart */}
      <g shapeRendering="auto" transform={`translate(${mode === 'lean' ? 92 + Math.sin(t * 3) * 6 : 92} 452)`}>
        <path d="M-30 -30 L30 -30 L24 0 L-24 0 Z" fill="none" stroke="#e03a2a" strokeWidth={4} /><path d="M-30 -30 L-38 -42" stroke="#e03a2a" strokeWidth={4} />
        {Array.from({length: 3}, (_, i) => <path key={i} d={`M${-22 + i * 16} -28 L${-18 + i * 14} -2`} stroke="#e03a2a" strokeWidth={2} />)}
        <circle cx={-18} cy={8} r={5} fill="#222" /><circle cx={18} cy={8} r={5} fill="#222" />
      </g>
      {mode === 'lean' && Array.from({length: 6}, (_, i) => { const x = ((random('sh' + i) * 360 + t * (40 + i * 10)) % 420) - 30; return <Person key={i} x={x} y={470 + (i % 3) * 18} s={1.3} c={['#4a6a8a', '#8a4a5a', '#5a7a4a', '#7a6a4a'][i % 4]} />; })}
      {mode === 'apply' && <><Person x={180} y={490} s={1.6} c="#2f6a4a" /><Sparks t={t} x={130} y={470} w={100} seed="ap" /></>}
      {board > 0 && <g opacity={board}>
        <g shapeRendering="auto"><rect x={70} y={92} width={220} height={68} rx={8} fill="#0e1a14" stroke="#d4a73a" strokeWidth={4} /></g>
        <T x={180} y={112} s={12} c="#d4a73a">GOOD DEEDS</T>
        <T x={180} y={148} s={32} c="#f9d77a">{fmt(k * 1000000)}</T>
      </g>}
      {step >= total && <Sparks t={t} x={70} y={170} w={220} n={20} seed="bd" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- mall inserts ---
export const MallTags: React.FC = () => {
  const t = useT();
  const tags: [number, number, string, string][] = [[100, 280, '50%', '#e03a2a'], [250, 250, '70% OFF', '#f0a020'], [180, 380, 'SALE', '#e03a2a'], [70, 420, '$19.99', '#2a8a5a']];
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#f2ece0" />
      {tags.map(([x, y, s, c], i) => { const sw = Math.sin(t * 3 + i) * 10; return <g key={i} shapeRendering="auto" transform={`translate(${x} ${y}) rotate(${sw})`}><path d="M0 -40 L0 -10" stroke="#555" strokeWidth={2} /><path d="M-44 -10 L44 -10 L44 40 L-44 40 Z" fill={c} /><circle cx={0} cy={-2} r={4} fill="#f2ece0" /><T x={0} y={26} s={s.length > 4 ? 16 : 24} c="#fff">{s}</T></g>; })}
    </Still>
  );
};
export const MallCrowd: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#e8e4dc', '#e0dad0', '#d8d0c4', '#cfc6b8', '#c6bcac']} />
      <Rf x={0} y={430} w={360} h={210} c="#b8ac98" />
      {Array.from({length: 22}, (_, i) => { const row = i % 3; const sp = (row + 1) * 18 * (i % 2 ? 1 : -1); const x = ((random('c' + i) * 420 + t * sp) % 420 + 420) % 420 - 30; return <Person key={i} x={x} y={330 + row * 50} s={1.4 + row * 0.5} c={['#4a6a8a', '#8a4a5a', '#5a7a4a', '#7a6a4a', '#3a3a4a'][i % 5]} head={['#c99a6e', '#8a5a3a', '#e8c8a0'][i % 3]} />; })}
    </Still>
  );
};
export const MallNoise: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#20202a" />
      <g shapeRendering="auto"><rect x={60} y={260} width={70} height={120} rx={8} fill="#3a3a48" /><circle cx={95} cy={295} r={18} fill="#14141a" /><circle cx={95} cy={348} r={24} fill="#14141a" /></g>
      {[0, 1, 2, 3].map((i) => { const p = (t * 0.9 + i / 4) % 1; return <g key={i} shapeRendering="auto"><path d={`M${140 + p * 150} ${250 - p * 30} Q${170 + p * 170} 320 ${140 + p * 150} ${390 + p * 30}`} fill="none" stroke="#f9d77a" strokeWidth={5} opacity={1 - p} /></g>; })}
      {(['SALE!', 'BEEP', 'DEALS!'] as const).map((w, i) => { const y = 240 + i * 70 + Math.sin(t * 5 + i) * 6; return <g key={i}><g shapeRendering="auto"><rect x={230} y={y - 22} width={96} height={34} rx={17} fill={['#e03a2a', '#2a6aaa', '#f0a020'][i]} /></g><T x={278} y={y + 2} s={16} c="#fff">{w}</T></g>; })}
    </Still>
  );
};
export const MallCart: React.FC = () => {
  const t = useT();
  const items = Math.min(6, Math.floor(t * 3.5));
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#efe9dd" />
      <g shapeRendering="auto" transform="translate(180 360) scale(2.4)">
        <path d="M-30 -30 L30 -30 L24 0 L-24 0 Z" fill="#fff" stroke="#e03a2a" strokeWidth={3} /><path d="M-30 -30 L-38 -42" stroke="#e03a2a" strokeWidth={3} />
        {Array.from({length: items}, (_, i) => <rect key={i} x={-26 + (i % 3) * 17} y={-44 - Math.floor(i / 3) * 14} width={15} height={14} fill={['#e03a2a', '#2a6aaa', '#f0a020', '#2a8a5a', '#8a4aaa', '#c06a3a'][i]} />)}
        <circle cx={-18} cy={8} r={5} fill="#222" /><circle cx={18} cy={8} r={5} fill="#222" />
      </g>
      <g shapeRendering="auto"><rect x={250} y={150} width={80} height={60 + items * 18} fill="#fff" stroke="#ccc" /></g>
      {Array.from({length: items}, (_, i) => <T key={i} x={256} y={172 + i * 18} s={10} c="#444" a="start">ITEM {i + 1} ....${(9 + i * 7).toFixed(2)}</T>)}
    </Still>
  );
};
export const MallOldMarket: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Bands c={['#f0b070', '#f4c488', '#f6d6a4', '#f8e4c0', '#f2dcb0']} />
      <g shapeRendering="auto">
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${20 + i * 116} 250)`}><path d="M0 0 L100 0 L92 30 L8 30 Z" fill={['#b84a2a', '#2a6a5a', '#c08a2a'][i]} />{Array.from({length: 5}, (_, k) => <rect key={k} x={8 + k * 18} y={0} width={9} height={30} fill="#fff" opacity={0.25} />)}<rect x={10} y={30} width={4} height={110} fill="#6a4a2a" /><rect x={86} y={30} width={4} height={110} fill="#6a4a2a" /><rect x={6} y={100} width={88} height={40} fill="#8a6a42" />{Array.from({length: 4}, (_, k) => <circle key={k} cx={20 + k * 20} cy={96} r={8} fill={['#e0b040', '#c03a2a', '#7aa040', '#e08030'][k]} />)}</g>)}
      </g>
      <Rf x={0} y={390} w={360} h={250} c="#d8b888" />
      <Sparks t={t} x={40} y={380} w={280} n={14} c="#fff6d0" seed="om" o={0.7} />
    </Still>
  );
};
export const MallDoorway: React.FC = () => {
  const t = useT();
  const z = ez(t, 0, 2.2, 1, 1.6);
  return (
    <Stage cam={cam(z, 180, 330)}>
      <Rf x={0} y={0} w={360} h={640} c="#d8d2c4" />
      <g shapeRendering="auto"><rect x={70} y={180} width={220} height={300} fill="#fff8e4" /><rect x={70} y={180} width={60 - ez(t, 0, 1, 0, 50)} height={300} fill="#7ab0d8" opacity={0.7} /><rect x={230 + ez(t, 0, 1, 0, 50)} y={180} width={60 - ez(t, 0, 1, 0, 50)} height={300} fill="#7ab0d8" opacity={0.7} />
        {Array.from({length: 5}, (_, i) => <rect key={i} x={80} y={400 + i * 16} width={200} height={2} fill="#e0d4b0" />)}</g>
      <Glow x={180} y={330} r={130} c="#f9d77a" o={0.6} />
    </Stage>
  );
};
export const MallMillion: React.FC<{at: [number, number, number]}> = ({at}) => {
  const t = useT();
  const rows: [string, string, string][] = [['+ 1,000,000', 'GOOD DEEDS', '#7ee0a8'], ['– 1,000,000', 'BAD DEEDS', '#ff8a7a'], ['↑ 1,000,000', 'DEGREES', '#f9d77a']];
  return (
    <Still fy={340}>
      <Bands c={['#0a1a14', '#0e2018', '#12261c', '#162c20', '#1a3224']} />
      {rows.map(([big, small, c], i) => { const o = ez(t, at[i], at[i] + 0.3, 0, 1); const s = ez(t, at[i], at[i] + 0.3, 0.6, 1); return <g key={i} opacity={o} transform={`translate(180 ${300 + i * 92}) scale(${s})`}>
        <g shapeRendering="auto"><rect x={-150} y={-38} width={300} height={78} rx={14} fill="#06100c" stroke={c} strokeWidth={3} /></g>
        <T x={0} y={4} s={34} c={c}>{big}</T><T x={0} y={28} s={14} c="#ffffff">{small}</T>
        {i === 1 && <rect x={-120} y={-6} width={240 * ez(t, at[1] + 0.4, at[1] + 1.2, 0, 1)} height={4} fill="#ff8a7a" />}
      </g>; })}
      <Sparks t={t} x={40} y={600} w={280} n={20} seed="mm" />
    </Still>
  );
};

// ================= 3. TOO TIRED TO KEEP GOING =================
// A dark living room at night: a giant phone-style battery at 3% blinking red over a faceless person slumped on the edge of a bed,
// coffee cups piling up. Each line fills the battery a third (33 / 66 / 100) and the room warms; apply: lying down, battery full.
const Battery: React.FC<{x: number; y: number; level: number; t: number; s?: number}> = ({x, y, level, t, s = 1}) => {
  const low = level < 0.1;
  const c = low ? (Math.floor(t * 2.5) % 2 ? '#ff3a3a' : '#7a1a1a') : level < 0.5 ? '#f0b020' : '#4ad07a';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g shapeRendering="auto"><rect x={-70} y={-30} width={140} height={60} rx={10} fill="#0c0e14" stroke="#e8ecf2" strokeWidth={5} /><rect x={72} y={-12} width={10} height={24} rx={3} fill="#e8ecf2" />
        <rect x={-62} y={-22} width={Math.max(6, 124 * level)} height={44} rx={5} fill={c} /></g>
      <T x={0} y={56} s={20} c={c}>{Math.round(Math.max(level, 0.03) * 100)}%</T>
    </g>
  );
};
export const TiredWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const prev = Math.max(0, step - 1) / total, cur = step / total;
  const lvl = mode === 'teach' ? (step === 0 ? 0.03 : prev + (cur - prev) * ez(t, 0, 1.6, 0, 1)) : mode === 'apply' ? 1 : 0.03;
  const warm = mode === 'teach' || mode === 'apply' ? lvl : 0;
  const lying = mode === 'apply';
  const tilt = mode === 'lean' ? 18 + Math.sin(t * 1.5) * 3 : 18 - warm * 18;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={['#0e1022', '#12142a', '#161a32', '#1a1e3a', '#1e2242']} />
      {warm > 0 && <Rf x={0} y={0} w={360} h={640} c="#f0a860" o={warm * 0.18} />}
      <g shapeRendering="auto"><rect x={250} y={90} width={80} height={100} fill="#0a0c18" stroke="#3a3e58" strokeWidth={4} /></g>
      <Stars t={t} n={14} />
      <g shapeRendering="auto"><circle cx={300} cy={120} r={10} fill="#f4ecc8" opacity={0.8} /></g>
      {/* bed */}
      <g shapeRendering="auto"><rect x={150} y={400} width={190} height={60} rx={6} fill="#3a3e5a" /><rect x={150} y={384} width={190} height={22} rx={6} fill="#5a5e80" /><rect x={300} y={360} width={40} height={30} rx={8} fill="#d8d8e4" /><rect x={150} y={460} width={10} height={30} fill="#2a2e44" /><rect x={330} y={460} width={10} height={30} fill="#2a2e44" /></g>
      {/* side table with coffee cups */}
      <g shapeRendering="auto"><rect x={40} y={420} width={80} height={10} fill="#5a4a3a" /><rect x={50} y={430} width={8} height={60} fill="#4a3a2a" /><rect x={102} y={430} width={8} height={60} fill="#4a3a2a" /></g>
      {Array.from({length: mode === 'lean' ? 3 + Math.min(4, Math.floor(t * 1.5)) : 4}, (_, i) => <g key={i} shapeRendering="auto" transform={`translate(${52 + (i % 4) * 16} ${414 - Math.floor(i / 4) * 16})`}><rect x={-6} y={-14} width={12} height={14} fill="#f2f2ee" /><rect x={-6} y={-14} width={12} height={4} fill="#8a5a3a" /></g>)}
      {mode !== 'snap' && (lying
        ? <g shapeRendering="auto"><rect x={170} y={372} width={130} height={26} rx={12} fill="#7a8ab0" /><circle cx={296} cy={372} r={11} fill="#c99a6e" /></g>
        : <Person x={200} y={400} s={1.6} c="#4a5a7a" tilt={tilt} />)}
      <Battery x={180} y={290} level={lvl} t={t} s={mode === 'hook' ? 0.95 : 1} />
      {step >= 1 && <T x={110} y={360} s={16} c="#f9d77a" o={fadeIn(mode, step, 1, t)}>33</T>}
      {step >= 2 && <T x={180} y={360} s={16} c="#f9d77a" o={fadeIn(mode, step, 2, t)}>33</T>}
      {step >= 3 && <T x={250} y={360} s={16} c="#f9d77a" o={fadeIn(mode, step, 3, t)}>34</T>}
      {lvl >= 0.99 && <Sparks t={t} x={110} y={280} w={140} seed="tb" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- tired inserts ---
export const TiredHands: React.FC = () => {
  const t = useT();
  const p = (t * 1.3) % 1;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#1a1424" />
      <g shapeRendering="auto">
        {[110, 250].map((x, i) => <g key={i} transform={`translate(${x} 340) rotate(${i ? 12 : -12})`}><rect x={-40} y={-50} width={80} height={110} rx={30} fill="#c99a6e" />{[-27, -9, 9, 27].map((fx) => <rect key={fx} x={fx - 7} y={-90} width={14} height={50} rx={7} fill="#c99a6e" />)}<rect x={36} y={-30} width={16} height={44} rx={8} fill="#c99a6e" transform="rotate(30 44 -8)" /></g>)}
        {[110, 250].map((x, i) => <circle key={i} cx={x} cy={340} r={30 + p * 60} fill="none" stroke="#ff4a3a" strokeWidth={5} opacity={1 - p} />)}
        <circle cx={110} cy={340} r={30} fill="#ff4a3a" opacity={0.25 + 0.15 * Math.sin(t * 8)} /><circle cx={250} cy={340} r={30} fill="#ff4a3a" opacity={0.25 + 0.15 * Math.sin(t * 8)} />
      </g>
    </Still>
  );
};
export const TiredClock: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#08090f" />
      <Glow x={180} y={320} r={160} c="#ff3a2a" o={0.5} />
      <g shapeRendering="auto"><rect x={50} y={270} width={260} height={110} rx={16} fill="#14161e" stroke="#2a2e3a" strokeWidth={4} /></g>
      <T x={180} y={352} s={70} c="#ff4a3a" o={Math.floor(t * 2) % 2 ? 1 : 0.85}>2:47</T><T x={290} y={300} s={14} c="#ff4a3a">AM</T>
      <g shapeRendering="auto"><rect x={130} y={420} width={100} height={60} rx={10} fill="#1a1c24" /><rect x={138} y={428} width={84} height={44} rx={6} fill="#2a3a5a" /></g>
      <T x={180} y={456} s={14} c="#ff6a5a">1% BATTERY</T>
    </Still>
  );
};
export const TiredFuel: React.FC = () => {
  const t = useT();
  const ang = ez(t, 0, 1.2, -20, -78) + Math.sin(t * 9) * 2;
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#0c0e14" />
      <g shapeRendering="auto" transform="translate(180 400)">
        <path d="M-120 0 A120 120 0 0 1 120 0" fill="none" stroke="#3a3e4a" strokeWidth={22} />
        <path d="M-120 0 A120 120 0 0 1 -85 -85" fill="none" stroke="#ff3a2a" strokeWidth={22} />
        <rect x={-4} y={-110} width={8} height={110} fill="#ff6a2a" transform={`rotate(${ang})`} /><circle r={14} fill="#cfd3da" />
      </g>
      <T x={56} y={430} s={34} c="#ff4a3a">E</T><T x={304} y={430} s={34} c="#e8ecf2">F</T>
      <g opacity={Math.floor(t * 3) % 2 ? 1 : 0.3}><T x={180} y={480} s={20} c="#ffb020">LOW FUEL</T></g>
    </Still>
  );
};
export const TiredCoffee: React.FC = () => {
  const t = useT();
  const k = Math.min(7, 1 + Math.floor(t * 3));
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a1e18" />
      <Rf x={0} y={430} w={360} h={210} c="#5a4030" />
      {Array.from({length: k}, (_, i) => { const x = 70 + (i % 4) * 74, y = 430 - Math.floor(i / 4) * 70; return <g key={i} shapeRendering="auto" transform={`translate(${x} ${y})`}><path d="M-24 -60 L24 -60 L18 0 L-18 0 Z" fill="#f2f2ee" /><rect x={-26} y={-64} width={52} height={10} rx={3} fill="#3a2a20" /><rect x={-20} y={-40} width={40} height={14} fill="#8a5a3a" />{[0, 1].map((s) => { const p = (t * 0.8 + s / 2 + i * 0.13) % 1; return <path key={s} d={`M${-6 + s * 12} ${-70 - p * 40} q6 -10 0 -20`} stroke="#fff" strokeWidth={3} fill="none" opacity={(1 - p) * 0.6} />; })}</g>; })}
    </Still>
  );
};
export const TiredMill: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#3a2a1e', '#4a3424', '#5a3e2a', '#6a4a32', '#7a5638']} />
      <Glow x={180} y={300} r={150} c="#f9d77a" o={0.4} />
      <g shapeRendering="auto">
        <ellipse cx={180} cy={400} rx={120} ry={34} fill="#8a8478" /><rect x={60} y={366} width={240} height={34} fill="#7a7468" /><ellipse cx={180} cy={366} rx={120} ry={34} fill="#9a9488" />
        <ellipse cx={180} cy={340} rx={100} ry={28} fill="#a8a296" /><rect x={80} y={316} width={200} height={24} fill="#968f84" /><ellipse cx={180} cy={316} rx={100} ry={28} fill="#b4aea2" />
        <circle cx={180} cy={316} r={10} fill="#5a544a" />
        <g transform={`translate(180 316) rotate(${t * 60})`}><rect x={60} y={-6} width={12} height={12} fill="#6a4a2a" /><rect x={62} y={-46} width={8} height={44} fill="#6a4a2a" /></g>
        <ellipse cx={180} cy={448} rx={150} ry={18} fill="#f2ead8" />
      </g>
      {Array.from({length: 12}, (_, i) => { const life = (t * 0.6 + random('fl' + i)) % 1; return <Rf key={i} x={70 + random('fx' + i) * 220} y={400 + life * 40} w={2} h={2} c="#fff8e8" o={1 - life} />; })}
    </Still>
  );
};
export const TiredBeads: React.FC = () => {
  const t = useT();
  const lit = Math.floor(t * 12);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={330} r={160} c="#f9d77a" o={0.6} />
      {Array.from({length: 33}, (_, i) => { const a = (i / 33) * Math.PI * 2 - Math.PI / 2; return <g key={i} shapeRendering="auto"><circle cx={180 + Math.cos(a) * 110} cy={330 + Math.sin(a) * 110} r={9} fill={i < lit ? '#f9d77a' : '#6a5a3a'} /></g>; })}
      <g shapeRendering="auto"><rect x={172} y={440} width={16} height={40} rx={6} fill="#d4a73a" /></g>
    </Still>
  );
};
export const TiredBed: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#0e1022', '#12142a', '#161a32', '#1a1e3a', '#1e2242']} />
      <Stars t={t} n={30} />
      <g shapeRendering="auto"><circle cx={270} cy={160} r={30} fill="#f4ecc8" /><circle cx={282} cy={152} r={28} fill="#12142a" />
        <rect x={40} y={340} width={280} height={90} rx={10} fill="#3a3e5a" /><rect x={40} y={318} width={280} height={30} rx={10} fill="#6a72a0" /><rect x={56} y={300} width={80} height={34} rx={12} fill="#e4e4ee" /><rect x={40} y={430} width={14} height={40} fill="#2a2e44" /><rect x={306} y={430} width={14} height={40} fill="#2a2e44" /></g>
      <Glow x={180} y={330} r={150} c="#f0c070" o={0.3} />
    </Still>
  );
};
export const TiredCount: React.FC<{label: string; en: string; to: number; dur: number}> = ({label, en, to, dur}) => {
  const t = useT();
  const v = Math.round(ez(t, 0.1, dur, 0, to));
  return (
    <Still fy={360}>
      <Bands c={['#0a1a14', '#0e2018', '#12261c', '#162c20', '#1a3224']} />
      <Glow x={180} y={370} r={150} c="#f9d77a" o={0.5} />
      <g shapeRendering="auto"><circle cx={180} cy={370} r={84} fill="#06100c" stroke="#d4a73a" strokeWidth={5} /></g>
      <T x={180} y={392} s={64} c="#f9d77a">{v}</T>
      <T x={180} y={500} s={26} c="#ffffff">{label}</T><T x={180} y={526} s={16} c="#cfe6ff">{en}</T>
    </Still>
  );
};
