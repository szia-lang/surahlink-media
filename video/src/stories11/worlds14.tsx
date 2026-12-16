import React from 'react';
import {random} from 'remotion';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {stepOf, loopCam, fadeIn, T, Flag, Person, Glow, Sparks, Still} from './worlds13';

// Dec 17 worlds (MORE VISUALS: timed cutaway inserts on almost every phrase, see duas14.tsx). Two US-framed + one regular.
// Shaytan / the khubuth are ONLY embers. No faces. No prophets, companions or narrators drawn.
// Frame 0 (hookCam, zoom 2.4): keep the topic object's top at or below the focus y so the title doesn't cover it.

// dark embers (the only way evil is shown)
const Embers: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; o?: number; seed: string}> = ({t, x, y, w, h, n = 26, o = 1, seed}) => (
  <>{Array.from({length: n}, (_, i) => { const life = (t * 0.5 + random(seed + i)) % 1; const ex = x + random(seed + 'x' + i) * w + Math.sin(t * 3 + i) * 4; const ey = y + h - life * h; return <g key={i}><Rf x={ex} y={ey} w={3} h={3} c={i % 3 ? '#ff5a1a' : '#ffb03a'} o={(1 - life) * o} /><Rf x={ex - 1} y={ey + 3} w={5} h={2} c="#1a0a0a" o={(1 - life) * 0.6 * o} /></g>; })}</>
);
const Pict: React.FC<{x: number; y: number; s?: number; c?: string; dress?: boolean}> = ({x, y, s = 1, c = '#fff', dress}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}><circle cx={0} cy={-18} r={4} fill={c} />{dress ? <path d="M-6 -12 L6 -12 L9 4 L-9 4 Z" fill={c} /> : <rect x={-5} y={-12} width={10} height={14} rx={2} fill={c} />}<rect x={-4} y={2} width={3} height={10} fill={c} /><rect x={1} y={2} width={3} height={10} fill={c} /></g>
);
const Tube: React.FC<{x: number; y: number; w: number; t: number; flicker?: boolean}> = ({x, y, w, t, flicker}) => {
  const on = !flicker || Math.floor(t * 7) % 5 !== 0;
  return <><Rf x={x} y={y} w={w} h={6} c={on ? '#f2f8ff' : '#6a7080'} />{on && <Rf x={x - 10} y={y + 6} w={w + 20} h={40} c="#eaf4ff" o={0.12} />}</>;
};

// ================= 1. PUBLIC RESTROOM =================
// A gas-station/office hallway: blue RESTROOMS sign with pictograms, a door, a flickering tube light, a yellow WET FLOOR sign, a flag
// in the window. Dark embers drift by the door. Line 1 a gold veil on the doorway, line 2 a gold dome over the (faceless) person,
// line 3 the embers die out, line 4 the door opens outward into soft light (on the way out).
const Hall: React.FC<{t: number; door?: number; flicker?: boolean}> = ({t, door = 0, flicker}) => (
  <>
    <Rf x={0} y={0} w={360} h={640} c="#cfd6d8" />
    <Rf x={0} y={0} w={360} h={120} c="#b8c0c4" />
    <Tube x={120} y={100} w={120} t={t} flicker={flicker} />
    <Rf x={0} y={430} w={360} h={210} c="#9aa2a6" />{Array.from({length: 8}, (_, i) => <Rf key={i} x={i * 48} y={430} w={2} h={210} c="#8a9296" />)}
    <g shapeRendering="auto"><rect x={20} y={150} width={80} height={90} fill="#8ab0d0" stroke="#e8ecee" strokeWidth={5} /></g>
    <Flag x={60} y={168} s={0.45} t={t} />
    {/* sign + door */}
    <g shapeRendering="auto"><rect x={126} y={262} width={110} height={30} rx={4} fill="#1e4a8a" /></g>
    <T x={200} y={281} s={9} c="#fff">RESTROOMS</T><Pict x={142} y={282} s={0.8} /><Pict x={156} y={282} s={0.8} dress />
    <g shapeRendering="auto"><rect x={136} y={298} width={88} height={134} fill="#5a6a7a" /><rect x={140} y={302} width={80} height={130} fill="#8a9aa8" />
      {door > 0 && <rect x={140} y={302} width={80} height={130} fill="#fff6d8" opacity={door} />}
      <rect x={140 + door * 60} y={302} width={80 - door * 60} height={130} fill="#8a9aa8" />
      <rect x={202 - door * 50} y={360} width={10} height={4} fill="#c8ccd0" /><rect x={160 - door * 10} y={340} width={36 - door * 26} height={14} fill="#c8ccd0" opacity={0.7} /></g>
    {/* wet floor sign */}
    <g shapeRendering="auto"><path d="M250 430 L268 360 L286 430 Z" fill="#f4c81a" /><path d="M256 430 L268 380 L280 430" fill="none" stroke="#1a1a1a" strokeWidth={2} /></g>
    <T x={268} y={418} s={6} c="#1a1a1a">CAUTION</T>
  </>
);
export const RestroomWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t), g3 = fadeIn(mode, step, 3, t), g4 = fadeIn(mode, step, 4, t);
  const lean = mode === 'lean' ? ez(t, 0, 2, 0, 1) : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 262, 380)}>
      <Hall t={t} door={g4 * 0.9} flicker={step < 3} />
      <Embers t={t} x={120} y={300} w={120} h={150} n={mode === 'lean' ? 40 : 28} o={(1 - g3) * (0.8 + lean * 0.2)} seed="re" />
      {g1 > 0 && <g shapeRendering="auto" opacity={g1}><rect x={134} y={296} width={92} height={138} fill="none" stroke="#f9d77a" strokeWidth={4} /><rect x={136} y={298} width={88} height={134} fill="#f9d77a" opacity={0.12} /></g>}
      {mode !== 'snap' && (step >= 1 || mode === 'apply') && <Person x={180} y={500} s={1.8} c="#2f6a4a" />}
      {g2 > 0 && <g shapeRendering="auto" opacity={g2}><ellipse cx={180} cy={462} rx={52} ry={62} fill="#f9d77a" opacity={0.14} /><ellipse cx={180} cy={462} rx={52} ry={62} fill="none" stroke="#f9d77a" strokeWidth={3} /></g>}
      {g3 > 0 && <Sparks t={t} x={130} y={440} w={100} seed="rs" o={g3} />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- restroom inserts ---
export const RestGas: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Bands c={['#1a2440', '#24305a', '#34406a', '#4a5478', '#5a6280']} />
      <g shapeRendering="auto"><rect x={20} y={200} width={320} height={26} fill="#e8ecf0" /><rect x={20} y={226} width={320} height={10} fill="#c0392b" />
        {[70, 290].map((x) => <rect key={x} x={x - 6} y={236} width={12} height={190} fill="#d8dce0" />)}
        {[130, 230].map((x) => <g key={x}><rect x={x - 18} y={330} width={36} height={96} rx={4} fill="#e8ecf0" /><rect x={x - 12} y={340} width={24} height={20} fill="#2a3a5a" /><rect x={x + 18} y={350} width={6} height={40} fill="#3a3a3a" /></g>)}
        <rect x={0} y={426} width={360} height={214} fill="#3a3e48" /></g>
      <Rf x={20} y={236} w={320} h={60} c="#f2f8ff" o={0.15} />
      <T x={180} y={220} s={16} c="#c0392b">GAS · FOOD · RESTROOMS</T>
      <Flag x={310} y={110} s={0.7} t={t} />
    </Still>
  );
};
export const RestOffice: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#e4e2dc" />
      <Tube x={40} y={60} w={100} t={t} /><Tube x={220} y={60} w={100} t={t} />
      {[0, 1, 2].map((i) => <g key={i} shapeRendering="auto"><rect x={20 + i * 110} y={330} width={100} height={70} fill="#8a96a8" /><rect x={34 + i * 110} y={300} width={50} height={36} rx={3} fill="#2a2e38" /><rect x={38 + i * 110} y={304} width={42} height={26} fill="#5a8ac8" /></g>)}
      <Rf x={0} y={400} w={360} h={240} c="#8a8e96" />
      <g shapeRendering="auto"><rect x={210} y={170} width={120} height={36} rx={4} fill="#1e4a8a" /></g>
      <T x={286} y={194} s={12} c="#fff">RESTROOMS →</T><Pict x={226} y={196} s={0.9} />
    </Still>
  );
};
export const RestAirport: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#d8dce2" />
      <g shapeRendering="auto"><rect x={30} y={120} width={300} height={130} rx={6} fill="#14181e" /></g>
      {['DEN 8:40 ON TIME', 'JFK 9:05 DELAYED', 'ORD 9:20 BOARDING', 'LAX 9:45 ON TIME'].map((r, i) => <T key={i} x={46} y={150 + i * 26} s={14} c={r.includes('DELAYED') ? '#ff6a4a' : '#f9d77a'} a="start">{r}</T>)}
      <g shapeRendering="auto"><rect x={100} y={290} width={160} height={110} rx={10} fill="#1e4a8a" /></g>
      <Pict x={150} y={370} s={3} /><Pict x={210} y={370} s={3} dress />
      <Rf x={0} y={440} w={360} h={200} c="#a8acb4" />
      {Array.from({length: 4}, (_, i) => { const x = ((t * 50 + i * 100) % 420) - 30; return <Person key={i} x={x} y={500} s={1.5} c={['#4a6a8a', '#8a4a5a', '#5a7a4a', '#3a3a4a'][i]} />; })}
    </Still>
  );
};
export const RestPush: React.FC<{gold?: boolean}> = ({gold}) => {
  const t = useT();
  const push = gold ? 0 : ez(t, 0.2, 1.2, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#7a8a98" />
      <g shapeRendering="auto"><rect x={40} y={80} width={280} height={480} fill="#8a9aa8" /><rect x={110} y={300} width={140} height={46} rx={4} fill="#c8ccd0" /></g>
      <T x={180} y={332} s={22} c="#4a5058">PUSH</T>
      <g shapeRendering="auto" transform={`translate(${180 + push * 10} ${430 - push * 30})`}><rect x={-36} y={-20} width={72} height={90} rx={26} fill="#c99a6e" />{[-24, -8, 8, 24].map((fx) => <rect key={fx} x={fx - 7} y={-62} width={14} height={50} rx={7} fill="#c99a6e" />)}<rect x={-26} y={60} width={52} height={60} fill="#2f4a6a" /></g>
      {gold && <><Glow x={180} y={430} r={150} c="#f9d77a" o={0.6} /><Rf x={40} y={556} w={280} h={4} c="#f9d77a" /></>}
    </Still>
  );
};
export const RestBlocked: React.FC = () => {
  const t = useT();
  return (
    <Still fy={360}>
      <Rf x={0} y={0} w={360} h={640} c="#14161c" />
      <Embers t={t} x={60} y={260} w={240} h={140} n={44} seed="rb" />
      <g shapeRendering="auto"><rect x={30} y={404} width={300} height={6} fill="#f9d77a" /></g>
      <Glow x={180} y={460} r={140} c="#f9d77a" o={0.7} />
      <Sparks t={t} x={40} y={520} w={280} n={22} seed="rb2" />
    </Still>
  );
};
export const RestExit: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 2, 1.3, 1.1), 180, 360)}>
      <Hall t={t} door={ez(t, 0, 1, 0, 0.9)} />
      <Glow x={180} y={370} r={120} c="#fff6d8" o={ez(t, 0, 1, 0, 0.8)} />
      <Person x={ez(t, 0.4, 2, 180, 240)} y={470} s={1.8} c="#2f6a4a" />
    </Stage>
  );
};

// ================= 2. CAR WON'T START =================
// A snowy driveway at dawn: a frosted car, a red battery warning glowing over the hood, breath-fog. In the lean a dark ember cloud
// swells over the car "like a house"; the one line (Bismillah) shrinks it to a speck "like a fly", the sun comes up and the
// headlights come on; apply: the car pulls away.
const SnowCar: React.FC<{x: number; y: number; s?: number; on?: number; frost?: number}> = ({x, y, s = 1, on = 0, frost = 1}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-22} width={140} height={34} rx={8} fill="#8a2a2a" /><path d="M-44 -22 L-30 -48 L34 -48 L50 -22 Z" fill="#7a2424" /><path d="M-38 -24 L-27 -44 L0 -44 L0 -24 Z M4 -24 L4 -44 L30 -44 L42 -24 Z" fill="#a8c8e4" />
    <rect x={-46} y={-52} width={92} height={8} rx={4} fill="#f4f8fc" opacity={frost} /><rect x={-70} y={-26} width={140} height={6} rx={3} fill="#f4f8fc" opacity={frost} />
    <circle cx={-42} cy={14} r={14} fill="#16181e" /><circle cx={42} cy={14} r={14} fill="#16181e" /><circle cx={-42} cy={14} r={5} fill="#7a808c" /><circle cx={42} cy={14} r={5} fill="#7a808c" />
    <rect x={62} y={-16} width={8} height={8} fill={on ? '#fff6c0' : '#8a8670'} />
    {on > 0 && <polygon points="70,-14 160,-40 160,20" fill="#fff6c0" opacity={0.25 * on} />}
  </g>
);
const BattIcon: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#ff3a2a'}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}><rect x={-18} y={-11} width={36} height={22} rx={3} fill="none" stroke={c} strokeWidth={3} /><rect x={-12} y={-15} width={6} height={4} fill={c} /><rect x={6} y={-15} width={6} height={4} fill={c} /><rect x={-11} y={-1} width={8} height={2} fill={c} /><rect x={5} y={-1} width={8} height={2} fill={c} /><rect x={8} y={-4} width={2} height={8} fill={c} /></g>
);
// the swelling "house" of embers (only embers, never a figure)
const EmberHouse: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <g shapeRendering="auto" opacity={0.75}><path d="M-60 0 L-60 -60 L0 -110 L60 -60 L60 0 Z" fill="#1a0e0e" /></g>
    {Array.from({length: 30}, (_, i) => { const a = random('eh' + i); const ex = -55 + a * 110; const ey = -random('ey' + i) * 100 + Math.sin(t * 4 + i) * 3; return <Rf key={i} x={ex} y={ey} w={3} h={3} c={i % 3 ? '#ff5a1a' : '#ffb03a'} o={0.5 + 0.5 * Math.abs(Math.sin(t * 3 + i))} />; })}
  </g>
);
export const CarStartWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const fix = mode === 'teach' && step >= 1 ? ez(t, 0, 1.6, 0, 1) : mode === 'apply' ? 1 : 0;
  const swell = mode === 'lean' ? ez(t, 0.5, 5, 0.2, 1) : mode === 'hook' ? 0 : mode === 'snap' ? 0.9 : mode === 'teach' ? (step >= 1 ? 1 - 0.97 * fix : 0.9) : 0;
  const drive = mode === 'apply' ? ez(t, 2.5, 6, 0, 260) : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={fix > 0.5 ? ['#f0a870', '#f4c090', '#f6d4ac', '#f8e2c4', '#f4eadc'] : ['#2a3450', '#3a4466', '#4e5878', '#6a7290', '#8a90a8']} />
      {fix > 0 && <g shapeRendering="auto"><circle cx={290} cy={240 - fix * 40} r={26} fill="#ffe08a" opacity={fix} /></g>}
      <g shapeRendering="auto"><path d="M0 250 L40 200 L80 250 Z M60 250 L110 190 L160 250 Z" fill="#3a4a5a" /><rect x={0} y={150} width={90} height={100} fill="#6a5a4a" /><path d="M-10 150 L45 110 L100 150 Z" fill="#4a3a30" /><rect x={30} y={180} width={24} height={30} fill={fix > 0.5 ? '#ffe8a0' : '#f9d77a'} opacity={0.8} /></g>
      <Flag x={92} y={190} s={0.5} t={t} />
      <Rf x={0} y={360} w={360} h={280} c="#e8eef4" /><Rf x={120} y={360} w={200} h={280} c="#9aa4b0" />
      {Array.from({length: 40}, (_, i) => { const y = ((random('sn' + i) * 640 + t * 40) % 640); return <Rf key={i} x={random('sx' + i) * 360} y={y} w={2} h={2} c="#fff" o={0.8 * (1 - fix)} />; })}
      <SnowCar x={180 + drive} y={360} on={fix} frost={1 - fix} />
      {fix < 0.3 && <BattIcon x={180} y={312} s={1.3} c={Math.floor(t * 2.5) % 2 ? '#ff3a2a' : '#7a1a1a'} />}
      {swell > 0.05 && <EmberHouse t={t} x={180} y={330} k={swell * 1.4} />}
      {mode === 'teach' && step >= 1 && fix > 0.9 && <Sparks t={t} x={140} y={340} w={80} seed="cf" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- car inserts ---
export const CarDash: React.FC = () => {
  const t = useT();
  const turn = Math.floor(t * 2) % 2;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0c0e14" />
      <g shapeRendering="auto"><rect x={30} y={220} width={300} height={150} rx={30} fill="#1a1c24" /><circle cx={110} cy={295} r={56} fill="#0a0b10" stroke="#3a3e4a" strokeWidth={4} /><circle cx={250} cy={295} r={56} fill="#0a0b10" stroke="#3a3e4a" strokeWidth={4} /></g>
      <BattIcon x={180} y={290} s={1.6} c={Math.floor(t * 3) % 2 ? '#ff3a2a' : '#5a1a1a'} />
      <g shapeRendering="auto" transform={`translate(270 450) rotate(${turn ? 40 : 0})`}><rect x={-6} y={-30} width={12} height={40} rx={3} fill="#c8ccd4" /><circle cy={-38} r={14} fill="#2a2e38" /></g>
      <T x={120} y={470} s={22} c="#ff6a4a" o={turn ? 1 : 0}>click.</T>
    </Still>
  );
};
export const CarLate: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121a" />
      <g shapeRendering="auto"><rect x={70} y={200} width={220} height={300} rx={26} fill="#1a1c24" /><rect x={82} y={222} width={196} height={256} rx={14} fill="#2a3a5a" /></g>
      <T x={180} y={300} s={54} c="#fff">8:52</T>
      <g shapeRendering="auto"><rect x={96} y={330} width={168} height={58} rx={10} fill="#f4f6fa" /></g>
      <T x={180} y={352} s={12} c="#c0392b">MANAGER</T><T x={180} y={374} s={13} c="#222">where are you??</T>
      <g shapeRendering="auto"><rect x={96} y={396} width={168} height={40} rx={10} fill="#f4f6fa" opacity={Math.floor(t * 2) % 2 ? 1 : 0.5} /></g>
      <T x={180} y={421} s={13} c="#222">meeting started</T>
    </Still>
  );
};
export const CarIce: React.FC = () => {
  const t = useT();
  const sx = 100 + Math.sin(t * 6) * 70;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#1a2030" />
      <g shapeRendering="auto"><path d="M30 200 L330 200 L310 460 L50 460 Z" fill="#cfe2f2" />
        {Array.from({length: 18}, (_, i) => <path key={i} d={`M${60 + random('ic' + i) * 240} ${220 + random('iy' + i) * 220} l${-14 + random('ia' + i) * 28} ${-14 + random('ib' + i) * 28}`} stroke="#ffffff" strokeWidth={2} />)}
        <path d={`M${sx - 30} 320 L${sx + 30} 320 L${sx + 30} 340 L${sx - 30} 340 Z`} fill="#2a6ad8" /><rect x={sx - 6} y={340} width={12} height={70} fill="#1a1a1a" /></g>
      <Rf x={50} y={316} w={260} h={4} c="#ffffff" o={0.6} />
    </Still>
  );
};
export const CarCurse: React.FC = () => {
  const t = useT();
  const sh = Math.sin(t * 40) * 3;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a1418" />
      <Glow x={180} y={320} r={160} c="#ff3a2a" o={0.5} />
      <g shapeRendering="auto" transform={`translate(${sh} 0)`}><path d="M60 240 Q60 200 100 200 L260 200 Q300 200 300 240 L300 330 Q300 370 260 370 L150 370 L110 420 L120 370 L100 370 Q60 370 60 330 Z" fill="#c0392b" /></g>
      <T x={180 + sh} y={306} s={50} c="#fff">#@%&!</T>
    </Still>
  );
};
export const CarCamel: React.FC = () => {
  const t = useT();
  const dip = Math.sin(Math.min(1, t / 1.2) * Math.PI) * 14;
  return (
    <Still fy={330}>
      <Bands c={['#f0b070', '#f4c488', '#f6d6a4', '#f0d0a0', '#e8c090']} />
      <g shapeRendering="auto"><path d="M-20 500 Q120 450 220 480 T400 470 L400 640 L-20 640 Z" fill="#d8a868" /></g>
      <g shapeRendering="auto" transform={`translate(170 ${410 + dip}) rotate(${dip * 0.6})`}>
        <ellipse cx={0} cy={0} rx={60} ry={30} fill="#a8783a" /><ellipse cx={-10} cy={-26} rx={26} ry={18} fill="#a8783a" />
        <path d="M50 -6 Q80 -40 74 -70" stroke="#a8783a" strokeWidth={14} fill="none" /><ellipse cx={80} cy={-72} rx={14} ry={9} fill="#a8783a" />
        {[-40, -20, 24, 44].map((lx, i) => <rect key={i} x={lx} y={20} width={9} height={i === 2 ? 50 - dip : 56} fill="#8a6230" />)}
      </g>
      {dip > 4 && Array.from({length: 10}, (_, i) => <Rf key={i} x={190 + random('du' + i) * 60} y={490 - random('dy' + i) * 30} w={4} h={4} c="#e8c890" o={0.8} />)}
    </Still>
  );
};
export const CarNoSay: React.FC = () => {
  const t = useT();
  const x = ez(t, 0.4, 0.9, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#1a1418" />
      <g shapeRendering="auto"><path d="M50 260 Q50 220 90 220 L270 220 Q310 220 310 260 L310 340 Q310 380 270 380 L150 380 L110 430 L120 380 L90 380 Q50 380 50 340 Z" fill="#3a2a2e" /></g>
      <T x={180} y={296} s={22} c="#ffb0a0">"MAY SHAYTAN</T><T x={180} y={330} s={22} c="#ffb0a0">PERISH"</T>
      <g shapeRendering="auto" opacity={x}><path d="M70 230 L290 370" stroke="#ff3a2a" strokeWidth={5} opacity={0.85} /><path d="M290 230 L70 370" stroke="#ff3a2a" strokeWidth={5} opacity={0.85} /></g>
    </Still>
  );
};
export const CarSwell: React.FC<{shrink?: boolean}> = ({shrink}) => {
  const t = useT();
  const k = shrink ? ez(t, 0.2, 2, 1.8, 0.05) : ez(t, 0, 2.4, 0.3, 1.8);
  return (
    <Still fy={340}>
      <Bands c={['#2a3450', '#3a4466', '#4e5878', '#6a7290', '#8a90a8']} />
      <Rf x={0} y={430} w={360} h={210} c="#e8eef4" />
      <SnowCar x={180} y={440} s={1.1} on={shrink ? ez(t, 1.6, 2.2, 0, 1) : 0} />
      <EmberHouse t={t} x={180} y={420} k={k} />
      {shrink && t > 1.8 && <><Rf x={179} y={410} w={3} h={3} c="#ff5a1a" /><T x={180} y={396} s={12} c="#ffffff">like a fly</T></>}
      {!shrink && <T x={180} y={520} s={14} c="#ffb0a0" o={ez(t, 1.6, 2, 0, 1)}>like a house</T>}
    </Still>
  );
};
export const CarBismillah: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={330} r={170} c="#f9d77a" o={ez(t, 0, 0.6, 0, 0.9)} />
      <T x={180} y={346} s={52} c="#f9d77a" o={ez(t, 0, 0.4, 0, 1)}>BISMILLAH</T>
      <T x={180} y={380} s={16} c="#cfe6ff" o={ez(t, 0.3, 0.7, 0, 1)}>In the name of Allah</T>
      <Sparks t={t} x={60} y={460} w={240} n={24} seed="bi" />
    </Still>
  );
};
export const CarBreakdown: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Bands c={['#6a8ac0', '#86a2d0', '#a4bade', '#c4d2ea', '#dfe6f2']} />
      <Rf x={0} y={420} w={360} h={220} c="#5a5e66" />
      <g shapeRendering="auto"><rect x={70} y={350} width={220} height={60} rx={10} fill="#2a5a8a" /><path d="M200 350 L290 300 L294 310 L214 356 Z" fill="#2a5a8a" /><circle cx={110} cy={414} r={18} fill="#16181e" /><circle cx={250} cy={414} r={18} fill="#16181e" />
        <path d="M200 470 L230 410 L260 470 Z" fill="#ff3a2a" /><path d="M215 466 L230 432 L245 466" fill="none" stroke="#fff" strokeWidth={3} /></g>
      {Array.from({length: 6}, (_, i) => { const life = (t * 0.5 + random('bd' + i)) % 1; return <g key={i} shapeRendering="auto"><circle cx={250 + Math.sin(life * 5 + i) * 10} cy={330 - life * 120} r={8 + life * 18} fill="#c8ccd4" opacity={(1 - life) * 0.5} /></g>; })}
    </Still>
  );
};
export const CarPhoneDrop: React.FC = () => {
  const t = useT();
  const y = Math.min(400, 150 + t * t * 500);
  const landed = y >= 400;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#d8d2c4" /><Rf x={0} y={460} w={360} h={180} c="#8a8478" />
      <g shapeRendering="auto" transform={`translate(180 ${y}) rotate(${landed ? 90 : t * 400})`}><rect x={-30} y={-56} width={60} height={112} rx={8} fill="#1a1c24" /><rect x={-25} y={-49} width={50} height={98} rx={4} fill="#3a5a8a" />
        {landed && <path d="M-20 -40 L0 0 L-10 20 L12 44 M0 0 L20 -20" stroke="#fff" strokeWidth={2} fill="none" />}</g>
    </Still>
  );
};

// ================= 3. BEFORE YOU SLEEP (3 QULS) =================
// A dark bedroom; at frame 0 two cupped hands glow over the blanket, a phone glowing on the nightstand. Each line lights one of three
// rings over the hands (Al-Ikhlas / Al-Falaq / An-Nas); apply: a faceless figure in bed, a gold sweep from head down, "x3".
const Hands: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g shapeRendering="auto">
      <rect x={-30} y={30} width={60} height={40} rx={10} fill="#2a3a5a" />
      <path d="M-56 -14 Q-58 44 0 46 Q58 44 56 -14 Z" fill="#c99a6e" />
      <ellipse cx={0} cy={-12} rx={52} ry={15} fill="#b07e54" />
      <ellipse cx={0} cy={-10} rx={44} ry={10} fill="#d8ac80" />
      <rect x={-1} y={-4} width={2} height={48} fill="#a07048" />
      {[-1, 1].map((d) => [0, 1, 2, 3].map((k) => <rect key={d + '' + k} x={d * (52 - k * 9) - 4} y={-30 + k * 2} width={8} height={20} rx={4} fill="#c99a6e" transform={`rotate(${d * (10 - k * 4)} ${d * (52 - k * 9)} -14)`} />))}
    </g>
    {glow > 0 && <Glow x={0} y={-18} r={80} c="#f9d77a" o={glow} />}
  </g>
);
const Room: React.FC<{t: number; phone?: number}> = ({t, phone = 1}) => (
  <>
    <Bands c={['#0a0c1a', '#0e1022', '#12142a', '#161a32', '#1a1e3a']} />
    <g shapeRendering="auto"><rect x={250} y={80} width={80} height={110} fill="#070914" stroke="#2a2e48" strokeWidth={4} /></g>
    <Stars t={t} n={12} h={190} />
    <g shapeRendering="auto"><circle cx={296} cy={112} r={12} fill="#f4ecc8" /><circle cx={302} cy={108} r={11} fill="#070914" /></g>
    <g shapeRendering="auto"><rect x={20} y={400} width={330} height={120} rx={10} fill="#2e3456" /><rect x={20} y={390} width={330} height={30} rx={10} fill="#4a5280" /><rect x={40} y={420} width={70} height={30} rx={10} fill="#d8d8e4" /></g>
    <g shapeRendering="auto"><rect x={20} y={340} width={60} height={50} fill="#3a2e28" /><rect x={34} y={330} width={22} height={12} rx={3} fill="#0e0f14" /></g>
    <Rf x={36} y={331} w={18} h={9} c="#8ab8ff" o={phone} />
    {phone > 0 && <Glow x={45} y={330} r={60} c="#8ab8ff" o={0.5 * phone} />}
  </>
);
export const BedtimeWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const lean = mode === 'lean';
  const rings = [fadeIn(mode, step, 1, t), fadeIn(mode, step, 2, t), fadeIn(mode, step, 3, t)];
  const names = ['AL-IKHLAS', 'AL-FALAQ', 'AN-NAS'];
  const apply = mode === 'apply';
  const sweep = apply ? (t * 0.6) % 1 : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Room t={t} phone={step > 0 || apply ? 0.2 : 1} />
      {lean && Array.from({length: 4}, (_, i) => { const p = ez(t, i * 1.4, i * 1.4 + 0.4, 0, 1); return <g key={i} opacity={p}><g shapeRendering="auto"><rect x={70 + (i % 2) * 20} y={250 - i * 34} width={140} height={26} rx={8} fill="#f4f6fa" /></g><T x={140 + (i % 2) * 20} y={268 - i * 34} s={11} c="#222">{['3 new messages', 'breaking news', 'you were tagged', '12 new videos'][i]}</T></g>; })}
      {!apply && mode !== 'snap' && <Hands x={180} y={340} s={1.1} glow={step > 0 ? 0.4 + step * 0.2 : mode === 'hook' ? 0.35 : 0.1} />}
      {mode === 'snap' && <Hands x={180} y={340} s={1.1} glow={0.6} />}
      {!apply && rings.map((r, i) => r > 0 && <g key={i} opacity={r}><g shapeRendering="auto"><circle cx={110 + i * 70} cy={240} r={24} fill="#0e1a14" stroke="#d4a73a" strokeWidth={3} /></g><T x={110 + i * 70} y={247} s={18} c="#f9d77a">{i + 1}</T><T x={110 + i * 70} y={280} s={9} c="#f9d77a">{names[i]}</T></g>)}
      {apply && <>
        <g shapeRendering="auto"><rect x={130} y={380} width={200} height={40} rx={14} fill="#7a8ab0" /><circle cx={124} cy={398} r={16} fill="#c99a6e" /></g>
        <Rf x={108 + sweep * 220} y={370} w={14} h={56} c="#f9d77a" o={0.6} />
        <Glow x={108 + sweep * 220} y={398} r={50} c="#f9d77a" o={0.6} />
        <T x={240} y={330} s={40} c="#f9d77a">×3</T>
      </>}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- bedtime inserts ---
export const BedPhone: React.FC = () => {
  const t = useT();
  const off = (t * 220) % 60;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#06070c" />
      <Glow x={180} y={320} r={170} c="#8ab8ff" o={0.4} />
      <g shapeRendering="auto"><rect x={110} y={170} width={140} height={270} rx={18} fill="#14161e" /><rect x={118} y={184} width={124} height={242} rx={8} fill="#1e2a44" /></g>
      {Array.from({length: 6}, (_, i) => <g key={i} shapeRendering="auto"><rect x={126} y={190 + i * 60 - off} width={108} height={50} rx={6} fill={['#3a5a8a', '#8a4a5a', '#4a7a5a'][i % 3]} opacity={0.9} /></g>)}
      <Rf x={110} y={150} w={140} h={34} c="#06070c" /><Rf x={110} y={426} w={140} h={30} c="#06070c" />
      <T x={180} y={168} s={14} c="#8ab8ff">1:13 AM</T>
      <g shapeRendering="auto"><rect x={84} y={360} width={60} height={110} rx={26} fill="#c99a6e" /><rect x={216} y={360} width={60} height={110} rx={26} fill="#c99a6e" /></g>
    </Still>
  );
};
export const BedSwitch: React.FC = () => {
  const t = useT();
  const off = t > 0.4;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c={off ? '#0c0e18' : '#e8e2d0'} />
      <g shapeRendering="auto"><rect x={130} y={240} width={100} height={160} rx={10} fill={off ? '#2a2e3a' : '#f4f2ec'} stroke="#8a8a8a" strokeWidth={3} /><rect x={160} y={off ? 330 : 270} width={40} height={50} rx={6} fill={off ? '#4a4e5a' : '#d8d4c8'} /></g>
      <T x={180} y={440} s={18} c={off ? '#4a4e5a' : '#8a8a8a'}>{off ? 'OFF' : 'ON'}</T>
    </Still>
  );
};
export const BedRacing: React.FC = () => {
  const t = useT();
  const items = ['rent', 'deadline', 'email', 'what if...', 'tomorrow', 'did I...', 'bills', '???'];
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121e" />
      {items.map((w, i) => { const a = t * (1.2 + i * 0.1) + i * 0.8; const r = 70 + (i % 3) * 40; return <g key={i}><g shapeRendering="auto"><rect x={180 + Math.cos(a) * r - 40} y={330 + Math.sin(a) * r * 0.8 - 14} width={80} height={24} rx={12} fill="#2a2e48" stroke="#ff8a6a" strokeWidth={2} /></g><T x={180 + Math.cos(a) * r} y={330 + Math.sin(a) * r * 0.8 + 3} s={11} c="#ffd0c0">{w}</T></g>; })}
    </Still>
  );
};
export const BedNight: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#060818', '#0a0e22', '#0e142c', '#121a36', '#16203e']} />
      <Stars t={t} n={60} />
      <g shapeRendering="auto"><circle cx={180} cy={300} r={50} fill="#f4ecc8" /><circle cx={204} cy={284} r={46} fill="#0a0e22" /></g>
      <Glow x={180} y={300} r={140} c="#f4ecc8" o={0.3} />
      <g shapeRendering="auto"><path d="M0 520 L60 470 L120 500 L200 450 L280 490 L360 460 L360 640 L0 640 Z" fill="#05060e" /></g>
    </Still>
  );
};
export const BedCup: React.FC<{blow?: boolean}> = ({blow}) => {
  const t = useT();
  return (
    <Still fy={340}>
      <Room t={t} phone={0} />
      <Rf x={0} y={0} w={360} h={640} c="#000" o={0.35} />
      <Hands x={180} y={380} s={2} glow={0.5} />
      {blow && Array.from({length: 14}, (_, i) => { const life = (t * 1.2 + random('bl' + i)) % 1; return <Rf key={i} x={150 + random('bx' + i) * 60} y={250 + life * 90} w={3} h={3} c="#fff6d0" o={(1 - life) * 0.8} />; })}
      {blow && <T x={180} y={230} s={18} c="#fff6d0">blow softly</T>}
    </Still>
  );
};
export const BedThree: React.FC = () => {
  const t = useT();
  const names: [string, string][] = [['AL-IKHLAS', '112'], ['AL-FALAQ', '113'], ['AN-NAS', '114']];
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      {names.map(([nm, num], i) => { const o = ez(t, i * 0.35, i * 0.35 + 0.25, 0, 1); return <g key={i} opacity={o} transform={`translate(180 ${290 + i * 70})`}><g shapeRendering="auto"><rect x={-120} y={-26} width={240} height={52} rx={12} fill="#06100c" stroke="#d4a73a" strokeWidth={3} /></g><T x={-90} y={8} s={18} c="#d4a73a">{num}</T><T x={20} y={8} s={22} c="#f9d77a">{nm}</T></g>; })}
    </Still>
  );
};
export const BedWipe: React.FC = () => {
  const t = useT();
  const p = (t * 0.7) % 1;
  return (
    <Still fy={340}>
      <Room t={t} phone={0} />
      <Rf x={0} y={0} w={360} h={640} c="#000" o={0.3} />
      <g shapeRendering="auto"><rect x={150} y={290} width={60} height={110} rx={18} fill="#4a5a7a" /><circle cx={180} cy={272} r={22} fill="#c99a6e" /></g>
      <Rf x={140} y={250 + p * 160} w={80} h={10} c="#f9d77a" o={0.8} />
      <Glow x={180} y={255 + p * 160} r={70} c="#f9d77a" o={0.6} />
    </Still>
  );
};
export const BedX3: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={330} r={150} c="#f9d77a" o={0.6} />
      {[0, 1, 2].map((i) => { const o = ez(t, i * 0.35, i * 0.35 + 0.2, 0, 1); return <g key={i} opacity={o} shapeRendering="auto"><circle cx={110 + i * 70} cy={400} r={18} fill="#f9d77a" /></g>; })}
      <T x={180} y={350} s={72} c="#f9d77a">×3</T>
    </Still>
  );
};
