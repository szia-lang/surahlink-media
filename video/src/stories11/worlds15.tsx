import React from 'react';
import {random} from 'remotion';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {stepOf, loopCam, fadeIn, T, Flag, Person, Glow, Sparks, Still} from './worlds13';

// Dec 18 worlds (MORE VISUALS, inserts on almost every phrase, see duas15.tsx). Two US-framed + one regular.
// No faces, no prophets/companions/narrators (the Friday-sermon proof shows only an empty, rainy masjid and the sky).
// Frame 0 (hookCam, zoom 2.4): the topic object's top sits at about the focus y so the title doesn't cover it.

const Rain: React.FC<{t: number; x?: number; w?: number; y?: number; h?: number; n?: number; o?: number; seed: string; c?: string}> = ({t, x = 0, w = 360, y = 0, h = 640, n = 70, o = 0.7, seed, c = '#b8d0f0'}) => (
  <>{Array.from({length: n}, (_, i) => { const p = (t * 1.6 + random(seed + i)) % 1; return <Rf key={i} x={x + random(seed + 'x' + i) * w - p * 10} y={y + p * h} w={1.5} h={9} c={c} o={o} />; })}</>
);
const Cloud: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#3a4256', o = 1}) => (
  <g shapeRendering="auto" opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={60} ry={22} fill={c} /><ellipse cx={-30} cy={-12} rx={30} ry={20} fill={c} /><ellipse cx={22} cy={-16} rx={34} ry={24} fill={c} /></g>
);
const House: React.FC<{x: number; y: number; c: string; lit?: boolean}> = ({x, y, c, lit = true}) => (
  <g shapeRendering="auto"><rect x={x - 30} y={y - 40} width={60} height={40} fill={c} /><path d={`M${x - 36} ${y - 40} L${x} ${y - 66} L${x + 36} ${y - 40} Z`} fill="#2a2e3a" /><rect x={x - 20} y={y - 30} width={12} height={12} fill={lit ? '#f9d77a' : '#4a4e5a'} /><rect x={x + 8} y={y - 30} width={12} height={12} fill={lit ? '#f9d77a' : '#4a4e5a'} /><rect x={x - 6} y={y - 22} width={12} height={22} fill="#3a2a22" /></g>
);
// the US emergency alert phone
const AlertPhone: React.FC<{x: number; y: number; s?: number; t: number; label?: string}> = ({x, y, s = 1, t, label = 'FLOOD WATCH'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g shapeRendering="auto"><rect x={-40} y={0} width={80} height={150} rx={10} fill="#14161e" /><rect x={-35} y={6} width={70} height={138} rx={6} fill="#1e2a44" />
      <rect x={-32} y={14} width={64} height={52} rx={6} fill="#f4f6fa" /><path d="M-24 34 L-17 21 L-10 34 Z" fill={Math.floor(t * 3) % 2 ? '#e8a020' : '#c0392b'} /></g>
    <T x={-6} y={30} s={7} c="#c0392b" a="start">ALERT</T>
    <T x={0} y={46} s={7.5} c="#111">{label}</T>
    <T x={0} y={58} s={4.3} c="#444" w={700}>National Weather Service</T>
    {Array.from({length: 3}, (_, i) => <g key={i} shapeRendering="auto"><rect x={-28} y={80 + i * 18} width={56} height={10} rx={3} fill="#2a3a5a" /></g>)}
  </g>
);

// ================= 1. FLOOD WATCH =================
// A US suburban street at night under a heavy cloud; the alert on frame 0, water rising on the street in the lean. Line 1 the cloud splits
// and moves off the houses ("around us, not upon us"), line 2 the rain falls on the hills, line 3 the valley river fills, line 4 the trees green.
export const StormWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t), g3 = fadeIn(mode, step, 3, t), g4 = fadeIn(mode, step, 4, t);
  const water = mode === 'lean' ? ez(t, 0, 6, 10, 46) : mode === 'hook' ? 14 : mode === 'snap' ? 40 : 40 * (1 - g1);
  const split = g1 * 120;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={g1 > 0.5 ? ['#3a5a8a', '#5a7aa8', '#7a9ac0', '#a4bcd8', '#c4d4e4'] : ['#0e121e', '#141a2a', '#1a2234', '#222a3e', '#2a3248']} />
      {g1 > 0 && <><Stars t={t} n={20} h={200} /><Glow x={180} y={160} r={90} c="#f9d77a" o={g1 * 0.5} /></>}
      {/* hills left/right and the valley */}
      <g shapeRendering="auto"><path d="M0 300 L50 236 L110 290 L0 330 Z" fill={g4 > 0.5 ? '#3a6a3a' : '#2a3a34'} /><path d="M360 300 L310 230 L250 290 L360 330 Z" fill={g4 > 0.5 ? '#3a6a3a' : '#2a3a34'} /></g>
      {[20, 46, 316, 340].map((x, i) => <g key={i} shapeRendering="auto"><rect x={x - 2} y={286} width={4} height={14} fill="#3a2a1a" /><circle cx={x} cy={280} r={9} fill={g4 > 0.3 ? '#4a9a4a' : '#2a3a2a'} /></g>)}
      {g3 > 0 && <g shapeRendering="auto" opacity={g3}><path d="M0 330 Q60 322 110 300 L118 304 Q66 330 0 338 Z" fill="#5a9ad8" /><path d="M360 330 Q300 322 250 300 L242 304 Q294 330 360 338 Z" fill="#5a9ad8" /></g>}
      {/* rain on the hills (line 2+) */}
      {g2 > 0 && <><Rain t={t} x={0} w={110} y={150} h={160} n={24} o={0.6 * g2} seed="hl" /><Rain t={t} x={250} w={110} y={150} h={160} n={24} o={0.6 * g2} seed="hr" /></>}
      {/* houses + flag */}
      <House x={110} y={400} c="#6a5a4a" /><House x={250} y={400} c="#5a6a7a" /><Flag x={178} y={336} s={0.6} t={t} />
      <Rf x={0} y={400} w={360} h={240} c="#2a2e36" />
      <Rf x={0} y={400 + 40 - water} w={360} h={water + 200} c="#3a5a7a" o={0.75} />
      {Array.from({length: 8}, (_, i) => <Rf key={i} x={((i * 50 + t * 30) % 380) - 10} y={440 - water + 2} w={24} h={2} c="#9ac0e0" o={0.5} />)}
      {/* the cloud over the town, splitting on line 1 */}
      <Cloud x={130 - split} y={150} s={1.3} /><Cloud x={230 + split} y={150} s={1.3} />
      <Rain t={t} x={60 - split * 0.6} w={240} y={170} h={300} n={mode === 'lean' ? 90 : 60} o={0.7 * (1 - g1)} seed="town" />
      {mode === 'hook' && <AlertPhone x={180} y={302} s={0.9} t={t} />}
      {g1 > 0 && <Sparks t={t} x={100} y={400} w={160} o={g1} seed="ss" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- storm inserts ---
export const StAlert: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0a0c14" /><Glow x={180} y={330} r={170} c="#ff8a3a" o={0.35 + 0.15 * Math.sin(t * 8)} />
      <AlertPhone x={180} y={210} s={1.6} t={t} />
    </Still>
  );
};
export const StWindow: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a2420" />
      <g shapeRendering="auto"><rect x={50} y={170} width={260} height={300} fill="#1a2234" stroke="#e8e2d8" strokeWidth={10} /><rect x={176} y={170} width={8} height={300} fill="#e8e2d8" /><rect x={50} y={316} width={260} height={8} fill="#e8e2d8" /></g>
      <Rain t={t} x={56} w={250} y={176} h={290} n={60} seed="sw" />
      {Array.from({length: 10}, (_, i) => { const p = (t * 0.3 + random('dr' + i)) % 1; return <g key={i} shapeRendering="auto"><circle cx={64 + random('dx' + i) * 230} cy={180 + p * 280} r={3} fill="#cfe2f6" opacity={0.7} /></g>; })}
    </Still>
  );
};
export const StStreet: React.FC = () => {
  const t = useT();
  const w = ez(t, 0, 1.6, 0, 30);
  return (
    <Still fy={340}>
      <Bands c={['#10141e', '#161c2a', '#1c2434', '#222c3e', '#283246']} />
      <House x={90} y={360} c="#6a5a4a" /><House x={270} y={360} c="#5a6a7a" />
      <g shapeRendering="auto"><rect x={160} y={300} width={6} height={80} fill="#7a7e88" /><rect x={150} y={292} width={50} height={20} rx={3} fill="#2a7a3a" /></g>
      <T x={175} y={306} s={9} c="#fff">MAPLE ST</T>
      <Rf x={0} y={360} w={360} h={280} c="#2a2e36" />
      <g shapeRendering="auto"><rect x={210} y={366 - w * 0.3} width={80} height={26} rx={6} fill="#8a2a2a" /><circle cx={226} cy={392} r={8} fill="#16181e" /><circle cx={274} cy={392} r={8} fill="#16181e" /></g>
      <Rf x={0} y={392 - w} w={360} h={260} c="#3a5a7a" o={0.8} />
      <Rain t={t} n={80} seed="st" />
    </Still>
  );
};
export const StRise: React.FC = () => {
  const t = useT();
  const lv = ez(t, 0, 2.6, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#3a3e48" />
      <g shapeRendering="auto"><rect x={150} y={200} width={60} height={280} fill="#e8e2d0" /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><Rf x={150} y={460 - i * 44} w={i % 2 ? 20 : 34} h={3} c="#1a1a1a" /><T x={200} y={466 - i * 44} s={14} c="#1a1a1a">{i + 1}ft</T></g>)}
      <Rf x={0} y={470 - lv * 150} w={360} h={400} c="#3a6a9a" o={0.8} />
      {Array.from({length: 8}, (_, i) => <Rf key={i} x={((i * 50 + t * 40) % 380) - 10} y={470 - lv * 150} w={26} h={3} c="#a4c8ec" o={0.7} />)}
    </Still>
  );
};
export const StMasjid: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#2a3040', '#343a4c', '#3e4658', '#4a5264', '#566070']} />
      <g shapeRendering="auto"><rect x={70} y={280} width={220} height={140} fill="#c8b898" /><rect x={70} y={270} width={220} height={12} fill="#a89878" />
        {[100, 150, 200, 250].map((x) => <path key={x} d={`M${x - 14} 420 L${x - 14} 330 Q${x} 310 ${x + 14} 330 L${x + 14} 420 Z`} fill="#5a4a3a" />)}
        <rect x={16} y={230} width={20} height={190} fill="#b8a888" /></g>
      <Rf x={0} y={420} w={360} h={220} c="#6a5a48" />
      <Rain t={t} n={90} seed="ma" />
      <T x={180} y={470} s={13} c="#e8e2d0">A FRIDAY OF HEAVY RAIN</T>
    </Still>
  );
};
export const StFields: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#22283a', '#2a3244', '#343e50', '#3e4a5c', '#4a5668']} />
      <g shapeRendering="auto"><path d="M0 330 L360 310 L360 640 L0 640 Z" fill="#5a4a38" />
        {[60, 160, 260].map((x) => <g key={x}><rect x={x - 3} y={300} width={6} height={40} fill="#4a3a28" /><path d={`M${x} 300 l-22 -10 M${x} 300 l22 -12 M${x} 300 l-16 -24 M${x} 300 l14 -26`} stroke="#3a5a2a" strokeWidth={6} /></g>)}
        <path d="M0 400 Q120 380 220 410 T360 400 L360 460 Q240 470 120 440 T0 460 Z" fill="#4a6a8a" opacity={0.85} /></g>
      <Rain t={t} n={90} seed="fd" />
    </Still>
  );
};
export const StParting: React.FC = () => {
  const t = useT();
  const p = ez(t, 0.2, 1.8, 0, 1);
  return (
    <Still fy={320}>
      <Bands c={['#3a5a8a', '#5a7aa8', '#7a9ac0', '#a4bcd8', '#c4d4e4']} />
      <Glow x={180} y={260} r={130} c="#f9d77a" o={p} />
      <Cloud x={130 - p * 140} y={250} s={1.8} c="#4a5266" /><Cloud x={230 + p * 140} y={250} s={1.8} c="#4a5266" />
      <Rain t={t} x={0} w={80} y={280} h={200} n={20} seed="pl" o={0.5} /><Rain t={t} x={280} w={80} y={280} h={200} n={20} seed="pr" o={0.5} />
      <Rf x={0} y={460} w={360} h={180} c="#6a8a5a" />
    </Still>
  );
};
export const StSun: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#7ab0e0', '#94c0e8', '#aed0ee', '#c8def2', '#e2ecf6']} />
      <g shapeRendering="auto"><circle cx={180} cy={240} r={34} fill="#ffe08a" /></g><Glow x={180} y={240} r={120} c="#ffe08a" o={0.6} />
      <Rf x={0} y={380} w={360} h={260} c="#8a8478" />
      {[90, 160, 230, 280].map((x, i) => <Rf key={i} x={x} y={410 + i * 30} w={60} h={6} c="#cfe6ff" o={0.5 + 0.2 * Math.sin(t * 3 + i)} />)}
      <Sparks t={t} x={40} y={420} w={280} n={20} seed="sn" />
    </Still>
  );
};
export const StHills: React.FC<{what: 'hills' | 'valley' | 'trees'}> = ({what}) => {
  const t = useT();
  const grow = ez(t, 0, 1.2, 0, 1);
  return (
    <Still fy={330}>
      <Bands c={['#5a7aa8', '#7a9ac0', '#94b0d0', '#b0c6de', '#cad8e8']} />
      <g shapeRendering="auto"><path d="M0 380 L90 250 L180 360 L270 240 L360 380 L360 640 L0 640 Z" fill="#4a6a4a" /></g>
      {what === 'hills' && <><Cloud x={90} y={200} s={1.2} /><Cloud x={270} y={190} s={1.2} /><Rain t={t} x={40} w={100} y={220} h={140} n={24} seed="h1" /><Rain t={t} x={220} w={100} y={210} h={140} n={24} seed="h2" /></>}
      {what === 'valley' && <g shapeRendering="auto"><path d={`M150 640 Q170 480 180 ${360 + (1 - grow) * 80} Q190 480 210 640 Z`} fill="#5a9ad8" /></g>}
      {what === 'trees' && [60, 120, 240, 300, 180].map((x, i) => <g key={i} shapeRendering="auto"><rect x={x - 4} y={400} width={8} height={40} fill="#4a3a28" /><circle cx={x} cy={392} r={10 + grow * 14} fill="#3a9a3a" /></g>)}
      <T x={180} y={480} s={20} c="#ffffff">{what === 'hills' ? 'THE HILLS' : what === 'valley' ? 'THE VALLEYS' : 'WHERE THE TREES GROW'}</T>
    </Still>
  );
};
export const StTurn: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#1a1e2a', '#20263a', '#262e44', '#2c364e', '#323e58']} />
      <Rf x={0} y={400} w={360} h={240} c="#3a5a7a" o={0.85} />
      <g shapeRendering="auto"><rect x={176} y={300} width={6} height={110} fill="#c8ccd4" /><rect x={110} y={220} width={140} height={90} rx={4} fill="#f4f4f4" stroke="#1a1a1a" strokeWidth={3} /></g>
      <T x={180} y={250} s={15} c="#1a1a1a">TURN AROUND</T><T x={180} y={276} s={15} c="#c0392b">DON'T DROWN</T>
      <Rain t={t} n={50} seed="tu" o={0.5} />
    </Still>
  );
};

// ================= 2. FORGOT BISMILLAH =================
// A drive-thru lot at night (sign + flag); a big burger with three bites gone on frame 0, a meal bar under it ("START ... END").
// Line 1 a gold Bismillah ring around the burger, line 2 gold fills the whole meal bar, beginning AND end.
const Burger: React.FC<{x: number; y: number; s?: number; bites?: number}> = ({x, y, s = 1, bites = 3}) => {
  const id = 'bite' + React.useId().replace(/:/g, '');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><mask id={id}><rect x={-80} y={-60} width={160} height={130} fill="#fff" />{Array.from({length: bites}, (_, i) => <circle key={i} cx={66 - (i === 1 ? 6 : 0)} cy={-6 + i * 17} r={13} fill="#000" />)}</mask></defs>
      <g shapeRendering="auto">
        <path d="M-70 40 L70 40 L60 56 L-60 56 Z" fill="#e8d8b0" />
        <g mask={`url(#${id})`}>
          <path d="M-60 0 Q0 -60 60 0 Z" fill="#d8903a" /><rect x={-64} y={0} width={128} height={10} rx={4} fill="#5aa83a" /><rect x={-62} y={10} width={124} height={14} rx={6} fill="#6a3a22" />
          <rect x={-60} y={24} width={120} height={6} fill="#f4c81a" /><rect x={-60} y={30} width={120} height={12} rx={5} fill="#d8903a" />
          {[18, 3, 13, 26, 33].map((dx, i) => <circle key={i} cx={-30 + dx * 2} cy={-26 + (i % 2) * 6} r={1.5} fill="#f8ecc8" />)}
        </g>
      </g>
    </g>
  );
};
const MealBar: React.FC<{x: number; y: number; w: number; eaten?: number; gold?: number; start?: number}> = ({x, y, w, eaten = 0.3, gold = 0, start = 0}) => (
  <g>
    <g shapeRendering="auto"><rect x={x} y={y} width={w} height={14} rx={7} fill="#2a2e3a" stroke="#6a6e7a" strokeWidth={2} /><rect x={x} y={y} width={w * eaten} height={14} rx={7} fill="#8a6a4a" />
      {start > 0 && <rect x={x} y={y} width={w * 0.12} height={14} rx={7} fill="#f9d77a" opacity={start} />}
      {gold > 0 && <rect x={x} y={y} width={w * gold} height={14} rx={7} fill="#f9d77a" />}</g>
    <T x={x} y={y + 30} s={10} c="#c8ccd8" a="start">START</T><T x={x + w} y={y + 30} s={10} c="#c8ccd8" a="end">END</T>
  </g>
);
export const ForgotWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t);
  const bites = mode === 'lean' ? Math.min(3, Math.floor(ez(t, 3.8, 6.2, 0, 3.99))) : mode === 'hook' ? 3 : 3;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={['#0e1020', '#141830', '#1a2038', '#202840', '#262e48']} />
      <g shapeRendering="auto"><rect x={30} y={160} width={6} height={140} fill="#7a7e88" /><rect x={10} y={110} width={80} height={56} rx={6} fill="#c0392b" /></g>
      <T x={50} y={134} s={11} c="#fff">DRIVE</T><T x={50} y={152} s={11} c="#f9d77a">THRU</T>
      <Flag x={300} y={170} s={0.6} t={t} />
      <Rf x={0} y={300} w={360} h={340} c="#2a2c34" /><Rf x={0} y={360} w={360} h={280} c="#3a2e26" />
      <Rf x={0} y={356} w={360} h={8} c="#5a4636" />
      {g1 > 0 && <Glow x={180} y={330} r={130} c="#f9d77a" o={g1 * 0.7} />}
      <Burger x={180} y={340} s={0.9} bites={bites} />
      {g1 > 0 && <g shapeRendering="auto" opacity={g1}><circle cx={180} cy={332} r={78} fill="none" stroke="#f9d77a" strokeWidth={3} /></g>}
      {mode !== 'hook' && <MealBar x={80} y={420} w={200} eaten={0.3} gold={g2} />}
      {g2 > 0 && <Sparks t={t} x={80} y={420} w={200} o={g2} seed="fb" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- forgot inserts ---
export const FgWindow: React.FC = () => {
  const t = useT();
  const hand = ez(t, 0, 1, 80, 0);
  return (
    <Still fy={330}>
      <Bands c={['#0e1020', '#141830', '#1a2038', '#202840', '#262e48']} />
      <g shapeRendering="auto"><rect x={30} y={200} width={300} height={200} fill="#8a8e98" /><rect x={60} y={230} width={170} height={120} fill="#f4e6b8" /></g>
      <Rf x={60} y={230} w={170} h={120} c="#fff6d8" o={0.4} />
      <g shapeRendering="auto" transform={`translate(${hand} 0)`}><rect x={190} y={290} width={70} height={70} rx={4} fill="#c8a06a" /><rect x={200} y={276} width={50} height={18} fill="#c8a06a" /><rect x={250} y={310} width={60} height={22} rx={10} fill="#c99a6e" /></g>
      <T x={145} y={220} s={11} c="#1a1a1a">PICK UP</T>
    </Still>
  );
};
export const FgStarving: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0c0e14" />
      <g shapeRendering="auto"><rect x={70} y={240} width={220} height={110} rx={20} fill="#1a1c24" /></g>
      <T x={180} y={318} s={56} c="#5ad8ff">7:48</T>
      <T x={180} y={410} s={30} c="#ffb04a" o={Math.floor(t * 4) % 2 ? 1 : 0.4}>grrrr...</T>
    </Still>
  );
};
export const FgUnwrap: React.FC = () => {
  const t = useT();
  const o = ez(t, 0.1, 0.8, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#3a2e26" />
      <Burger x={180} y={340} s={1.3} bites={0} />
      <g shapeRendering="auto"><path d={`M${60 - o * 170} 250 L${180 - o * 170} 240 L${180 - o * 170} 430 L${60 - o * 170} 430 Z`} fill="#e8d8b0" /><path d={`M${300 + o * 170} 250 L${180 + o * 170} 240 L${180 + o * 170} 430 L${300 + o * 170} 430 Z`} fill="#dccaa0" /></g>
    </Still>
  );
};
export const FgBites: React.FC = () => {
  const t = useT();
  const b = Math.min(3, Math.floor(t / 0.5) + 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#3a2e26" />
      <Burger x={180} y={330} s={1.4} bites={b} />
      <T x={180} y={236} s={34} c="#f9d77a">{b} {b === 1 ? 'BITE' : 'BITES'}</T>
    </Still>
  );
};
export const FgPlate: React.FC<{gold?: boolean}> = ({gold}) => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#5a4232" />
      <g shapeRendering="auto"><ellipse cx={180} cy={340} rx={120} ry={60} fill="#f4f2ec" /><ellipse cx={180} cy={340} rx={90} ry={42} fill="#e4e0d6" /><ellipse cx={160} cy={334} rx={40} ry={18} fill="#e8c06a" /><ellipse cx={210} cy={342} rx={28} ry={14} fill="#5aa83a" /></g>
      {gold && <><Glow x={180} y={330} r={150} c="#f9d77a" o={ez(t, 0, 0.6, 0, 0.8)} /><T x={180} y={250} s={30} c="#f9d77a" o={ez(t, 0, 0.5, 0, 1)}>BISMILLAH</T></>}
    </Still>
  );
};
export const FgForgot: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#3a2e26" />
      <Burger x={180} y={350} s={1.2} bites={3} />
      <g shapeRendering="auto"><rect x={110} y={210} width={140} height={46} rx={14} fill="#f4f6fa" /></g>
      <T x={180} y={240} s={16} c="#222">forgot it...</T>
    </Still>
  );
};
export const FgBar: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <MealBar x={50} y={320} w={260} eaten={0.4} gold={ez(t, 0.3, 1.6, 0, 1)} />
      <T x={180} y={290} s={18} c="#f9d77a" o={ez(t, 0.2, 0.6, 0, 1)}>ITS BEGINNING</T>
      <T x={180} y={400} s={18} c="#f9d77a" o={ez(t, 1.2, 1.6, 0, 1)}>AND ITS END</T>
    </Still>
  );
};
export const FgDesk: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#dcd6c8" />
      <g shapeRendering="auto"><rect x={0} y={360} width={360} height={280} fill="#8a6a4a" /><rect x={40} y={220} width={150} height={100} rx={6} fill="#2a2e38" /><rect x={48} y={228} width={134} height={84} fill="#5a8ac8" /><rect x={100} y={320} width={30} height={40} fill="#2a2e38" />
        <rect x={220} y={320} width={100} height={50} rx={6} fill="#e8e2d0" /><ellipse cx={270} cy={330} rx={40} ry={12} fill="#d8a85a" /></g>
      <Glow x={270} y={330} r={70} c="#f9d77a" o={0.6} />
    </Still>
  );
};
export const FgTable: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a2230" />
      <g shapeRendering="auto"><ellipse cx={180} cy={360} rx={170} ry={80} fill="#7a5a3a" />{[[110, 330], [250, 330], [180, 400]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={40} ry={18} fill="#f4f2ec" /><ellipse cx={x} cy={y - 2} rx={22} ry={9} fill={['#e8c06a', '#c0603a', '#5aa83a'][i]} /></g>)}</g>
      <Person x={60} y={300} s={1.4} c="#2f6a4a" /><Person x={300} y={300} s={1.4} c="#6a3a5a" />
      <Glow x={180} y={350} r={140} c="#f9d77a" o={0.4} />
    </Still>
  );
};

// ================= 3. TREASURE OF JANNAH =================
// A dark vault: a glowing treasure chest on frame 0; in the lean a faceless figure stoops under a tower of boxes beside it. Line 1 the
// chest opens, gold light pours out; line 2 the boxes lift off the figure and float up as gold specks.
const Chest: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open > 0 && <Glow x={0} y={-10} r={120} c="#f9d77a" o={open} />}
    <g shapeRendering="auto">
      <rect x={-56} y={0} width={112} height={60} rx={6} fill="#7a4a22" /><rect x={-56} y={20} width={112} height={8} fill="#d4a73a" /><rect x={-8} y={14} width={16} height={22} rx={3} fill="#d4a73a" />
      {open > 0 && <path d={`M-52 0 L52 0 L40 ${-10 - open * 40} L-40 ${-10 - open * 40} Z`} fill="#fff1b0" opacity={0.5 * open} />}
      <g transform={`translate(0 0) scale(1 ${1 - open * 1.6})`}><path d="M-56 0 L-56 -24 Q0 -50 56 -24 L56 0 Z" fill="#8a5428" /><rect x={-56} y={-6} width={112} height={6} fill="#d4a73a" /></g>
    </g>
  </g>
);
const Boxes: React.FC<{x: number; y: number; t: number; lift?: number; wobble?: number}> = ({x, y, t, lift = 0, wobble = 1}) => (
  <g>{Array.from({length: 6}, (_, i) => { const up = lift * (80 + i * 30); const sway = Math.sin(t * 3 + i) * 2 * wobble * (i / 5); return <g key={i} shapeRendering="auto" opacity={1 - lift * 0.8}><rect x={x - 22 + sway + (i % 2) * 4} y={y - 20 - i * 20 - up} width={44} height={20} fill={i % 2 ? '#b8865a' : '#a8764a'} stroke="#6a4a2a" strokeWidth={1.5} /></g>; })}</g>
);
export const TreasureWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t);
  const open = mode === 'hook' ? 0.25 : mode === 'snap' ? 0.4 : g1;
  const showLoad = mode !== 'hook';
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={['#0a0a12', '#100e18', '#16121e', '#1c1624', '#221a2a']} />
      <g shapeRendering="auto">{Array.from({length: 7}, (_, i) => <rect key={i} x={i * 56} y={160 + (i % 2) * 20} width={50} height={260} fill="#1a1620" stroke="#2a2430" strokeWidth={2} />)}</g>
      <Rf x={0} y={420} w={360} h={220} c="#2a2230" />
      <Chest x={180} y={330} s={1} open={open} />
      {[0, 1, 2].map((i) => <Glow key={i} x={120 + i * 60} y={300} r={20} c="#f9d77a" o={0.3 + 0.2 * Math.sin(t * 2 + i)} />)}
      {showLoad && <><Boxes x={292} y={352} t={t} lift={g2} wobble={mode === 'lean' ? 2 : 1} /><Person x={292} y={420} s={1.4} c="#3a4a6a" tilt={g2 > 0.5 ? 0 : 8} /></>}
      {g2 > 0 && <Sparks t={t} x={250} y={300} w={90} o={g2} seed="tb" />}
      {g1 > 0 && <Sparks t={t} x={120} y={320} w={120} o={g1} seed="tc" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- treasure inserts ---
export const TrInbox: React.FC = () => {
  const t = useT();
  const n = Math.round(ez(t, 0, 1, 12, 99));
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <g shapeRendering="auto"><rect x={70} y={190} width={220} height={260} rx={22} fill="#1a1c24" /><rect x={80} y={210} width={200} height={220} rx={10} fill="#e8ecf4" /></g>
      {Array.from({length: 6}, (_, i) => <g key={i} shapeRendering="auto"><rect x={92} y={220 + i * 34} width={176} height={26} rx={4} fill="#ffffff" /><rect x={100} y={228 + i * 34} width={90} height={5} fill="#3a3e4a" /><rect x={100} y={236 + i * 34} width={140} height={4} fill="#aab0bc" /></g>)}
      <g shapeRendering="auto"><circle cx={282} cy={196} r={22} fill="#e0392b" /></g>
      <T x={282} y={204} s={18} c="#fff">{n === 99 ? '99+' : n}</T>
    </Still>
  );
};
export const TrCarry: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#3a3440" /><Rf x={0} y={460} w={360} h={180} c="#2a2430" />
      <Boxes x={180} y={362} t={t} wobble={4} />
      <Person x={180} y={460} s={2} c="#3a4a6a" tilt={Math.sin(t * 3) * 4} />
    </Still>
  );
};
export const TrOnYou: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#0c0c12" />
      <g shapeRendering="auto"><path d="M150 0 L210 0 L260 460 L100 460 Z" fill="#f4ecc8" opacity={0.15} /></g>
      <Person x={180} y={440} s={2} c="#3a4a6a" />
      {['BILLS', 'WORK', 'FAMILY', 'SCHOOL'].map((w, i) => { const a = -2.6 + i * 0.6; const r = 130; return <g key={i}><T x={180 + Math.cos(a) * r} y={380 + Math.sin(a) * r} s={13} c="#ff9a7a">{w}</T></g>; })}
    </Still>
  );
};
export const TrGlint: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0a0a12" />
      <Chest x={180} y={330} s={1.6} open={ez(t, 0.2, 1.4, 0, 0.6)} />
    </Still>
  );
};
export const TrMadinah: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#0a0e22', '#10162c', '#161e36', '#1c2640', '#222e4a']} />
      <Stars t={t} n={50} h={300} />
      <g shapeRendering="auto"><circle cx={280} cy={130} r={16} fill="#f4ecc8" /><circle cx={287} cy={125} r={14} fill="#10162c" />
        {[[30, 340, 70, 70], [100, 320, 60, 90], [170, 350, 80, 60], [250, 330, 90, 80]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#8a7a5a" />)}
        {[[50, 360], [120, 350], [200, 370], [280, 355]].map(([x, y], i) => <rect key={i} x={x} y={y} width={10} height={12} fill="#f9d77a" opacity={0.7} />)}</g>
      <Rf x={0} y={410} w={360} h={230} c="#6a5a42" />
      {Array.from({length: 18}, (_, i) => <g key={i} shapeRendering="auto"><path d={`M${10 + i * 20} 440 l4 -40 l4 40 Z`} fill="#3a4a2a" /></g>)}
    </Still>
  );
};
export const TrOpen: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0a0a12" />
      <Chest x={180} y={370} s={1.7} open={ez(t, 0.1, 1.2, 0, 1)} />
      <T x={180} y={230} s={17} c="#f9d77a" o={ez(t, 0.8, 1.3, 0, 1)}>A TREASURE FROM</T>
      <T x={180} y={256} s={17} c="#f9d77a" o={ez(t, 0.8, 1.3, 0, 1)}>THE TREASURES OF PARADISE</T>
      <Sparks t={t} x={100} y={360} w={160} n={26} seed="to" />
    </Still>
  );
};
export const TrLift: React.FC = () => {
  const t = useT();
  const l = ez(t, 0.2, 1.6, 0, 1);
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#1a1620" /><Rf x={0} y={460} w={360} h={180} c="#2a2230" />
      <Glow x={180} y={320} r={150} c="#f9d77a" o={l * 0.6} />
      <Boxes x={180} y={362} t={t} lift={l} />
      <Person x={180} y={460} s={2} c="#3a4a6a" tilt={(1 - l) * 6} />
      <Sparks t={t} x={130} y={330} w={100} o={l} seed="tl" />
    </Still>
  );
};
export const TrStart: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#f0a870', '#f4c090', '#f6d4ac', '#f8e2c4', '#f4eadc']} />
      <g shapeRendering="auto"><rect x={0} y={380} width={360} height={260} fill="#8a8478" /><path d="M150 640 L170 380 L190 380 L210 640 Z" fill="#c8c0b0" /></g>
      {Array.from({length: 6}, (_, i) => <Rf key={i} x={176} y={400 + i * 40} w={8} h={20} c="#f4f0e4" />)}
      <g shapeRendering="auto"><rect x={130} y={300} width={100} height={40} rx={6} fill="#1a1a1a" /></g>
      <T x={180} y={327} s={18} c="#ffffff">DAY 1</T>
      <Person x={180} y={470} s={1.6} c="#2f6a4a" />
    </Still>
  );
};
