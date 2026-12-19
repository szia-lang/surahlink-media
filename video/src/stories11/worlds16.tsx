import React from 'react';
import {random} from 'remotion';
import {Stage, Rf, ez, useT} from '../fx/fx';
import {Bands, Stars} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {stepOf, loopCam, fadeIn, T, Flag, Person, Glow, Sparks, Still} from './worlds13';

// Dec 19 worlds (MORE VISUALS, inserts on almost every phrase, see duas16.tsx). Two US-framed + one regular.
// No faces; the Prophet ﷺ, companions and narrators are never drawn (no hand that could read as his: proof inserts are places/objects).

const Suitcase: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#2a5a8a'}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-30} width={16} height={6} rx={2} fill="#3a3e48" /><rect x={-2} y={-26} width={4} height={8} fill="#3a3e48" />
    <rect x={-34} y={-20} width={68} height={92} rx={10} fill={c} />{[-16, 0, 16].map((dx) => <rect key={dx} x={dx - 1.5} y={-14} width={3} height={80} fill="#000" opacity={0.18} />)}
    <circle cx={-22} cy={78} r={5} fill="#1a1a1a" /><circle cx={22} cy={78} r={5} fill="#1a1a1a" />
  </g>
);
const Tag: React.FC<{x: number; y: number; label: string; on: number}> = ({x, y, label, on}) => (
  <g>
    <g shapeRendering="auto"><rect x={x - 30} y={y - 10} width={60} height={20} rx={5} fill={on > 0.5 ? '#f9d77a' : '#e8e2d0'} stroke="#8a6a2a" strokeWidth={1.5} /></g>
    <T x={x} y={y + 4} s={8.5} c="#3a2a10">{label}</T>
    {on > 0 && <Glow x={x} y={y} r={30} c="#f9d77a" o={on * 0.7} />}
  </g>
);
const Plane: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><rect x={-40} y={-6} width={80} height={12} rx={6} fill="#e8ecf2" /><path d="M-6 0 L-24 -28 L-14 -28 L12 0 Z M-6 0 L-24 28 L-14 28 L12 0 Z" fill="#c8ccd4" /><path d="M-40 -4 L-48 -18 L-40 -18 L-30 -4 Z" fill="#c0392b" /></g>
);

// ================= 1. AIRPORT GOODBYE =================
// Departures curb at dusk: DEPARTURES sign, glass doors, car with the trunk up, flag. Frame 0: a suitcase with three blank tags.
// Each line lights a tag (FAITH / TRUST / LAST DEEDS) and the departing figure walks in under a gold dome; apply: a plane leaves on a gold trail.
export const AirportWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t), g3 = fadeIn(mode, step, 3, t);
  const apply = mode === 'apply';
  const walk = mode === 'lean' ? ez(t, 3.5, 6.5, 0, 1) : mode === 'teach' ? 0.4 : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 296, 380)}>
      <Bands c={['#2a2c5a', '#4a3a6a', '#7a4a6a', '#c0686a', '#f09a6a']} />
      {apply && <><Plane x={ez(t, 0, 5, 40, 380)} y={ez(t, 0, 5, 200, 90)} s={0.8} r={-14} /><Rf x={0} y={ez(t, 0, 5, 204, 94)} w={ez(t, 0, 5, 40, 380)} h={2} c="#f9d77a" o={0.8} /></>}
      <g shapeRendering="auto"><rect x={0} y={170} width={360} height={190} fill="#4a5262" /><rect x={20} y={200} width={320} height={130} fill="#8ab0d0" opacity={0.55} />{[60, 120, 180, 240, 300].map((x) => <rect key={x} x={x} y={200} width={3} height={130} fill="#3a4252" />)}
        <rect x={110} y={176} width={140} height={20} rx={3} fill="#1a2a4a" /></g>
      <g opacity={mode === 'hook' ? 0 : 1}><T x={180} y={191} s={11} c="#f9d77a">DEPARTURES</T></g>
      <Flag x={326} y={110} s={0.55} t={t} />
      <Rf x={0} y={360} w={360} h={280} c="#5a5e66" /><Rf x={0} y={356} w={360} h={6} c="#c8ccd4" />
      {/* the car at the curb */}
      <g shapeRendering="auto"><rect x={10} y={380} width={120} height={36} rx={8} fill="#3a3e48" /><path d="M30 380 L44 356 L100 356 L116 380 Z" fill="#2a2e38" /><path d="M116 382 L148 352 L152 360 L124 386 Z" fill="#3a3e48" /><circle cx={36} cy={418} r={12} fill="#16181e" /><circle cx={104} cy={418} r={12} fill="#16181e" /></g>
      {/* departing figure walking to the doors */}
      {mode !== 'hook' && <Person x={240 + walk * 40} y={350} s={1.4} c="#2f6a4a" />}
      {(g1 > 0 || apply) && <g shapeRendering="auto" opacity={apply ? 1 : g1}><ellipse cx={240 + walk * 40} cy={320} rx={30} ry={44} fill="#f9d77a" opacity={0.15} /><ellipse cx={240 + walk * 40} cy={320} rx={30} ry={44} fill="none" stroke="#f9d77a" strokeWidth={2.5} /></g>}
      <Suitcase x={180} y={326} s={mode === 'hook' ? 1 : 0.8} />
      <Tag x={180} y={340} label="FAITH" on={g1} /><Tag x={180} y={364} label="TRUST" on={g2} /><Tag x={180} y={388} label="LAST DEEDS" on={g3} />
      {g3 > 0 && <Sparks t={t} x={140} y={360} w={80} o={g3} seed="ap" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- airport inserts ---
export const ApTrunk: React.FC = () => {
  const t = useT();
  const lift = ez(t, 0.2, 1, 0, 40);
  return (
    <Still fy={330}>
      <Bands c={['#2a2c5a', '#4a3a6a', '#7a4a6a', '#c0686a', '#f09a6a']} />
      <Rf x={0} y={400} w={360} h={240} c="#5a5e66" />
      <g shapeRendering="auto"><rect x={40} y={300} width={280} height={110} rx={14} fill="#3a3e48" /><path d="M40 300 L60 220 L300 220 L320 300 Z" fill="#2a2e38" /><rect x={60} y={300} width={240} height={30} fill="#16181e" /></g>
      <Suitcase x={140} y={330 - lift} s={1.1} c="#8a2a3a" /><Suitcase x={220} y={340} s={0.9} />
    </Still>
  );
};
export const ApHug: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Bands c={['#4a3a6a', '#7a4a6a', '#a05a6a', '#c0686a', '#f09a6a']} />
      <Rf x={0} y={430} w={360} h={210} c="#5a5e66" />
      <Glow x={180} y={350} r={120} c="#ffd0a0" o={0.5} />
      <Person x={164} y={420} s={2.4} c="#2f6a4a" tilt={8} /><Person x={196} y={420} s={2.4} c="#6a3a5a" tilt={-8} />
    </Still>
  );
};
export const ApHonk: React.FC = () => {
  const t = useT();
  const sh = Math.sin(t * 40) * 2;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a2c3a" /><Rf x={0} y={420} w={360} h={220} c="#5a5e66" />
      <g shapeRendering="auto" transform={`translate(${sh} 0)`}><rect x={60} y={320} width={240} height={90} rx={14} fill="#c8a020" /><rect x={90} y={300} width={180} height={40} rx={10} fill="#a88010" /><rect x={100} y={306} width={160} height={28} fill="#2a3a5a" /><circle cx={100} cy={360} r={14} fill="#fff6c0" /><circle cx={260} cy={360} r={14} fill="#fff6c0" /></g>
      <g shapeRendering="auto"><path d="M110 200 L250 200 L250 260 L190 260 L170 284 L172 260 L110 260 Z" fill="#f4f6fa" /></g>
      <T x={180} y={240} s={28} c="#c0392b">HONK!</T>
    </Still>
  );
};
export const ApDoors: React.FC = () => {
  const t = useT();
  const close = ez(t, 0.8, 1.8, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#4a5262" />
      <g shapeRendering="auto"><rect x={60} y={200} width={240} height={260} fill="#fff6d8" /></g>
      <Person x={180} y={ez(t, 0, 1.6, 430, 400)} s={ez(t, 0, 1.6, 2, 1.4)} c="#2f6a4a" />
      <g shapeRendering="auto"><rect x={60 - (1 - close) * 110} y={200} width={120} height={260} fill="#8ab0d0" opacity={0.75} /><rect x={180 + (1 - close) * 110} y={200} width={120} height={260} fill="#8ab0d0" opacity={0.75} /></g>
      <Rf x={0} y={460} w={360} h={180} c="#5a5e66" />
    </Still>
  );
};
export const ApRoad: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#f0a870', '#f4c090', '#f6d4ac', '#f0d0a0', '#e8c090']} />
      <g shapeRendering="auto"><circle cx={260} cy={260} r={30} fill="#ffe08a" /><path d="M-20 420 Q120 380 220 410 T400 400 L400 640 L-20 640 Z" fill="#d8a868" /></g>
      {[0, 1, 2].map((i) => { const x = ((t * 18 + i * 60) % 420) - 30; return <g key={i} shapeRendering="auto" transform={`translate(${x} 392)`}><ellipse cx={0} cy={0} rx={22} ry={11} fill="#8a6230" /><ellipse cx={-6} cy={-10} rx={10} ry={8} fill="#8a6230" /><path d="M18 -2 Q30 -18 28 -30" stroke="#8a6230" strokeWidth={6} fill="none" />{[-14, -6, 8, 14].map((lx) => <rect key={lx} x={lx} y={8} width={4} height={22} fill="#6a4a20" />)}</g>; })}
      <T x={180} y={480} s={15} c="#6a4a20">EVERY JOURNEY</T>
    </Still>
  );
};
export const ApCare: React.FC = () => {
  const t = useT();
  const o = ez(t, 0, 0.6, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={330} r={160} c="#f9d77a" o={o} />
      <g shapeRendering="auto" opacity={o}><circle cx={180} cy={330} r={70} fill="none" stroke="#f9d77a" strokeWidth={4} /></g>
      <T x={180} y={322} s={20} c="#f9d77a" o={o}>IN ALLAH'S</T><T x={180} y={350} s={20} c="#f9d77a" o={o}>CARE</T>
      <Sparks t={t} x={80} y={440} w={200} n={22} seed="ac" />
    </Still>
  );
};
export const ApTrust: React.FC<{what: 'faith' | 'trust' | 'end'}> = ({what}) => {
  const t = useT();
  const o = ez(t, 0, 0.5, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10141e" />
      <Glow x={180} y={320} r={130} c="#f9d77a" o={0.6 * o} />
      {what === 'faith' && <g shapeRendering="auto"><path d="M180 380 C120 330 120 270 160 270 C172 270 180 282 180 290 C180 282 188 270 200 270 C240 270 240 330 180 380 Z" fill="#f9d77a" opacity={o} /></g>}
      {what === 'trust' && <g shapeRendering="auto" opacity={o}><circle cx={150} cy={320} r={26} fill="none" stroke="#f9d77a" strokeWidth={10} /><rect x={172} y={315} width={80} height={10} fill="#f9d77a" /><rect x={232} y={325} width={10} height={18} fill="#f9d77a" /><rect x={212} y={325} width={10} height={14} fill="#f9d77a" /></g>}
      {what === 'end' && <g shapeRendering="auto" opacity={o}>{Array.from({length: 6}, (_, i) => <rect key={i} x={90 + i * 30} y={300} width={30} height={30} fill={i % 2 ? '#f9d77a' : '#10141e'} stroke="#f9d77a" strokeWidth={2} />)}{Array.from({length: 6}, (_, i) => <rect key={'b' + i} x={90 + i * 30} y={330} width={30} height={30} fill={i % 2 ? '#10141e' : '#f9d77a'} stroke="#f9d77a" strokeWidth={2} />)}</g>}
      <T x={180} y={440} s={20} c="#ffffff">{what === 'faith' ? 'YOUR FAITH' : what === 'trust' ? 'WHAT YOU WERE TRUSTED WITH' : 'HOW YOUR DEEDS END'}</T>
    </Still>
  );
};
export const ApGate: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#d8dce2" />
      <g shapeRendering="auto"><rect x={60} y={200} width={240} height={120} rx={8} fill="#14181e" /></g>
      <T x={180} y={240} s={34} c="#f9d77a">GATE B12</T>
      <T x={180} y={290} s={18} c={Math.floor(t * 2) % 2 ? '#7ad87a' : '#3a8a3a'}>NOW BOARDING</T>
      {[0, 1, 2, 3].map((i) => <Person key={i} x={110 + i * 46} y={440} s={1.5} c={['#2f6a4a', '#4a6a8a', '#8a4a5a', '#5a5a3a'][i]} />)}
      <Rf x={0} y={450} w={360} h={190} c="#a8acb4" />
    </Still>
  );
};
export const ApText: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <g shapeRendering="auto"><rect x={80} y={170} width={200} height={300} rx={22} fill="#1a1c24" /><rect x={90} y={190} width={180} height={260} rx={10} fill="#f4f6fa" />
        <rect x={104} y={220} width={130} height={40} rx={12} fill="#e4e6ec" /><rect x={130} y={280} width={128} height={40} rx={12} fill="#2a7ad8" opacity={ez(t, 0.4, 0.8, 0, 1)} /></g>
      <T x={169} y={245} s={12} c="#222">boarding now</T>
      <T x={194} y={305} s={11} c="#fff" o={ez(t, 0.4, 0.8, 0, 1)}>in Allah's care</T>
    </Still>
  );
};

// ================= 2. PAYING BACK A LOAN =================
// A small kitchen at night: RENT DUE note on the fridge, a phone on the table showing a payment screen "$400" on frame 0.
// Line 1 a gold glow over a little house (family) + a coin stack (wealth); line 2 THANKS + REPAID stamps; apply: SENT ✓.
const PayPhone: React.FC<{x: number; y: number; s?: number; sent?: number; t: number}> = ({x, y, s = 1, sent = 0, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g shapeRendering="auto"><rect x={-42} y={0} width={84} height={150} rx={10} fill="#14161e" /><rect x={-37} y={6} width={74} height={138} rx={6} fill="#f4f6fa" /><circle cx={0} cy={36} r={14} fill="#c8d0dc" /><rect x={-26} y={110} width={52} height={20} rx={10} fill={sent > 0.5 ? '#2a9a4a' : '#2a7ad8'} /></g>
    <T x={0} y={40} s={10} c="#4a5262">F</T>
    <T x={0} y={74} s={7} c="#6a7282">to: Friend</T>
    <T x={0} y={98} s={20} c="#111">$400</T>
    <T x={0} y={124} s={8} c="#fff">{sent > 0.5 ? 'SENT ✓' : 'PAY'}</T>
  </g>
);
export const LoanWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t);
  const apply = mode === 'apply';
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Rf x={0} y={0} w={360} h={640} c="#3a3440" />
      <g shapeRendering="auto"><rect x={20} y={120} width={90} height={260} rx={6} fill="#d8dce2" /><rect x={20} y={210} width={90} height={4} fill="#a8acb4" /><rect x={96} y={150} width={4} height={40} fill="#8a8e96" />
      </g>
      <g opacity={mode === 'hook' ? 0 : 1}><g shapeRendering="auto"><rect x={34} y={140} width={50} height={40} fill="#fff4a0" transform="rotate(-6 59 160)" /></g>
      <T x={58} y={158} s={8} c="#c0392b">RENT DUE</T><T x={58} y={172} s={8} c="#222">the 1st</T>
      <g shapeRendering="auto"><rect x={250} y={100} width={80} height={90} fill="#1a2030" stroke="#8a7a6a" strokeWidth={4} /></g></g>
      <Stars t={t} n={8} h={190} />
      <Flag x={300} y={120} s={0.4} t={t} />
      <Rf x={0} y={380} w={360} h={260} c="#6a4a32" /><Rf x={0} y={376} w={360} h={8} c="#8a6a4a" />
      {/* family house + coins (line 1) */}
      <g opacity={mode === 'hook' ? 0 : 1}>
        <g shapeRendering="auto"><rect x={40} y={330} width={50} height={40} fill="#c8a07a" /><path d="M34 332 L65 306 L96 332 Z" fill="#8a4a3a" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={300} cy={366 - i * 7} rx={22} ry={6} fill="#d4a73a" stroke="#8a6a1a" strokeWidth={1} />)}</g>
        {g1 > 0 && <><Glow x={65} y={340} r={50} c="#f9d77a" o={g1} /><Glow x={300} y={350} r={46} c="#f9d77a" o={g1} /></>}
      </g>
      <PayPhone x={180} y={300} s={mode === 'hook' ? 1 : 0.85} sent={apply ? 1 : g2} t={t} />
      {g2 > 0 && <><g shapeRendering="auto" opacity={g2}><rect x={20} y={250} width={90} height={30} rx={6} fill="#f9d77a" transform="rotate(-8 65 265)" /><rect x={250} y={250} width={90} height={30} rx={6} fill="#7ad87a" transform="rotate(6 295 265)" /></g>
        <T x={65} y={271} s={14} c="#3a2a10" o={g2}>THANKS</T><T x={295} y={271} s={14} c="#0e3a1a" o={g2}>REPAID</T><Sparks t={t} x={100} y={300} w={160} o={g2} seed="ln" /></>}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- loan inserts ---
export const LnRent: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#3a3440" />
      <g shapeRendering="auto"><rect x={70} y={190} width={220} height={260} fill="#f4f2ec" transform="rotate(-3 180 320)" /></g>
      <T x={180} y={240} s={22} c="#c0392b">RENT DUE</T>
      <T x={180} y={290} s={16} c="#222">$1,450.00</T>
      <T x={180} y={330} s={12} c="#666">BALANCE: $1,050</T>
      <T x={180} y={400} s={26} c="#c0392b" o={ez(t, 0.4, 0.7, 0, 1)}>-$400</T>
    </Still>
  );
};
export const LnEnvelope: React.FC = () => {
  const t = useT();
  const x = ez(t, 0, 1, 360, 200);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#6a4a32" />
      <g shapeRendering="auto" transform={`translate(${x - 180} 0)`}><rect x={110} y={290} width={140} height={80} rx={4} fill="#f4ecd8" /><path d="M110 290 L180 340 L250 290" fill="none" stroke="#c8bca0" strokeWidth={3} /><rect x={250} y={318} width={80} height={26} rx={12} fill="#c99a6e" /></g>
      <g shapeRendering="auto"><rect x={20} y={318} width={80} height={26} rx={12} fill="#a87a50" /></g>
    </Still>
  );
};
export const LnZero: React.FC = () => (
  <Still fy={330}>
    <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
    <T x={180} y={340} s={90} c="#7ad87a">0%</T>
    <T x={180} y={390} s={20} c="#cfe6d8">INTEREST</T>
  </Still>
);
export const LnChat: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <g shapeRendering="auto"><rect x={70} y={170} width={220} height={300} rx={22} fill="#1a1c24" /><rect x={80} y={190} width={200} height={260} rx={10} fill="#f4f6fa" />
        <rect x={150} y={230} width={118} height={36} rx={12} fill="#2a7ad8" /><rect x={92} y={290} width={150} height={52} rx={12} fill="#e4e6ec" opacity={ez(t, 0.4, 0.7, 0, 1)} /></g>
      <T x={209} y={253} s={11} c="#fff">can I borrow 400?</T>
      <T x={167} y={312} s={11} c="#222" o={ez(t, 0.4, 0.7, 0, 1)}>of course. no rush,</T><T x={167} y={330} s={11} c="#222" o={ez(t, 0.4, 0.7, 0, 1)}>no questions</T>
    </Still>
  );
};
export const LnCal: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#dcd6c8" />
      <g shapeRendering="auto"><rect x={80} y={190} width={200} height={230} rx={8} fill="#fff" stroke="#8a8a8a" strokeWidth={3} /><rect x={80} y={190} width={200} height={46} rx={8} fill="#c0392b" /></g>
      <T x={180} y={222} s={18} c="#fff">PAYDAY</T>
      {Array.from({length: 15}, (_, i) => <T key={i} x={104 + (i % 5) * 38} y={270 + Math.floor(i / 5) * 46} s={14} c={i === 9 ? '#2a9a4a' : '#444'}>{i + 10}</T>)}
      <g shapeRendering="auto"><circle cx={256} cy={311} r={18} fill="none" stroke="#2a9a4a" strokeWidth={3} opacity={ez(t, 0.3, 0.7, 0, 1)} /></g>
    </Still>
  );
};
export const LnWait: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <PayPhone x={180} y={200} s={1.6} t={t} />
      <g shapeRendering="auto"><rect x={150} y={420} width={60} height={110} rx={26} fill="#c99a6e" /></g>
      <T x={180} y={170} s={22} c="#f9d77a" o={ez(t, 0.3, 0.6, 0, 1)}>WAIT.</T>
    </Still>
  );
};
export const LnMarket: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#f0b070', '#f4c488', '#f6d6a4', '#f0d0a0', '#e8c090']} />
      <g shapeRendering="auto">{[[20, 300, 90, 110], [120, 280, 110, 130], [240, 300, 100, 110]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#c8a878" /><path d={`M${x - 6} ${y} L${x + w + 6} ${y} L${x + w} ${y + 20} L${x} ${y + 20} Z`} fill={['#a84a3a', '#3a6a8a', '#6a8a3a'][i]} /></g>)}</g>
      <Rf x={0} y={410} w={360} h={230} c="#d8b888" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} shapeRendering="auto"><ellipse cx={150 + i * 14} cy={430 - i * 5} rx={14} ry={4} fill="#d4a73a" stroke="#8a6a1a" strokeWidth={1} /></g>)}
    </Still>
  );
};
export const LnBless: React.FC<{gold?: 'family' | 'wealth' | 'both'}> = ({gold = 'both'}) => {
  const t = useT();
  const o = ez(t, 0, 0.8, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10141e" />
      {gold !== 'wealth' && <><Glow x={120} y={330} r={90} c="#f9d77a" o={o} /><g shapeRendering="auto"><rect x={80} y={320} width={80} height={60} fill="#c8a07a" /><path d="M70 322 L120 280 L170 322 Z" fill="#8a4a3a" /><rect x={110} y={348} width={20} height={32} fill="#5a3a2a" /></g><T x={120} y={420} s={16} c="#f9d77a">FAMILY</T></>}
      {gold !== 'family' && <><Glow x={250} y={340} r={80} c="#f9d77a" o={o} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} shapeRendering="auto"><ellipse cx={250} cy={372 - i * 9} rx={28} ry={8} fill="#d4a73a" stroke="#8a6a1a" strokeWidth={1.5} /></g>)}<T x={250} y={420} s={16} c="#f9d77a">WEALTH</T></>}
    </Still>
  );
};
export const LnSent: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <PayPhone x={180} y={190} s={1.6} sent={t > 0.5 ? 1 : 0} t={t} />
      {t > 0.5 && <Glow x={180} y={390} r={90} c="#7ad87a" o={0.6} />}
    </Still>
  );
};
export const LnCash: React.FC = () => {
  const t = useT();
  const x = ez(t, 0, 1, -60, 30);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#5a4a3a" />
      <g shapeRendering="auto" transform={`translate(${x} 0)`}>{[0, 1, 2].map((i) => <rect key={i} x={120 + i * 6} y={300 - i * 6} width={110} height={52} rx={4} fill="#7aa86a" stroke="#4a7a3a" strokeWidth={2} />)}<circle cx={187} cy={314} r={12} fill="#5a8a4a" /><rect x={40} y={310} width={90} height={28} rx={12} fill="#c99a6e" /></g>
      <g shapeRendering="auto"><rect x={250} y={318} width={100} height={28} rx={12} fill="#a87a50" /></g>
    </Still>
  );
};

// ================= 3. HEAVY ON THE SCALE =================
// A huge gold balance scale under a night sky. Frame 0: the scale level with a tiny feather on one pan. Each line drops a glowing
// block on the right pan (SUBHANALLAHI WA BIHAMDIH, SUBHANALLAHIL-'AZIM) and the scale tips down hard.
const Scale: React.FC<{x: number; y: number; tilt: number; blocks: number; t: number; feather?: boolean}> = ({x, y, tilt, blocks, t, feather = true}) => {
  const a = tilt * 18 * (Math.PI / 180);
  const dx = 80 * Math.cos(a), dy = 80 * Math.sin(a);
  const lx = x - dx, ly = y - dy, rx = x + dx, ry = y + dy;
  return (
    <g>
      <g shapeRendering="auto">
        <rect x={x - 4} y={y} width={8} height={110} fill="#b8902a" /><rect x={x - 40} y={y + 106} width={80} height={10} rx={4} fill="#8a6a1a" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#d4a73a" strokeWidth={6} /><circle cx={x} cy={y} r={8} fill="#f9d77a" />
        {[[lx, ly], [rx, ry]].map(([px, py], i) => <g key={i}><line x1={px} y1={py} x2={px - 26} y2={py + 50} stroke="#d4a73a" strokeWidth={1.5} /><line x1={px} y1={py} x2={px + 26} y2={py + 50} stroke="#d4a73a" strokeWidth={1.5} /><path d={`M${px - 34} ${py + 50} L${px + 34} ${py + 50} Q${px} ${py + 70} ${px - 34} ${py + 50} Z`} fill="#d4a73a" /></g>)}
      </g>
      {feather && <g shapeRendering="auto" transform={`translate(${lx} ${ly + 44}) rotate(-20)`}><path d="M-16 0 Q0 -8 16 0 Q0 4 -16 0 Z" fill="#f4f4f4" /><line x1={-18} y1={1} x2={18} y2={-1} stroke="#c8c8c8" strokeWidth={1} /></g>}
      {Array.from({length: blocks}, (_, i) => <g key={i}><Glow x={rx} y={ry + 38 - i * 16} r={26} c="#f9d77a" o={0.7} /><g shapeRendering="auto"><rect x={rx - 24} y={ry + 32 - i * 16} width={48} height={14} rx={3} fill="#f9d77a" stroke="#b8902a" strokeWidth={1.5} /></g></g>)}
    </g>
  );
};
export const ScaleWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t);
  const blocks = (g1 > 0 ? 1 : 0) + (g2 > 0 ? 1 : 0);
  const tilt = mode === 'hook' ? Math.sin(t * 2) * 0.08 : mode === 'lean' ? Math.sin(t * 1.5) * 0.15 : 0.6 * g1 + 0.4 * g2;
  return (
    <Stage cam={loopCam(mode, t, 180, 296, 380)}>
      <Bands c={['#060818', '#0a0e22', '#0e142c', '#121a36', '#16203e']} />
      <Stars t={t} n={70} />
      <Glow x={180} y={300} r={150} c="#f9d77a" o={0.25 + 0.3 * (g1 + g2) / 2} />
      <Scale x={180} y={300} tilt={tilt} blocks={blocks} t={t} />
      <Rf x={0} y={430} w={360} h={210} c="#0a0c18" />
      {blocks > 0 && <Sparks t={t} x={230} y={360} w={60} o={1} seed="sc" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- scale inserts ---
export const ScTimer: React.FC = () => {
  const t = useT();
  const s = Math.min(3, t * 2).toFixed(1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <g shapeRendering="auto"><circle cx={180} cy={330} r={90} fill="none" stroke="#3a3e4a" strokeWidth={10} /><path d={`M180 240 A90 90 0 ${t * 2 > 1.5 ? 1 : 0} 1 ${180 + 90 * Math.sin(Math.min(1, t * 2 / 3) * 6.28)} ${330 - 90 * Math.cos(Math.min(1, t * 2 / 3) * 6.28)}`} fill="none" stroke="#f9d77a" strokeWidth={10} /></g>
      <T x={180} y={346} s={46} c="#ffffff">{s}s</T>
    </Still>
  );
};
export const ScTraffic: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#1a1e30', '#22283c', '#2a3248', '#323c54', '#3a4660']} />
      <Rf x={0} y={380} w={360} h={260} c="#2a2c34" />
      {[[40, 330, '#8a2a2a'], [150, 340, '#2a5a8a'], [260, 330, '#5a5a5a']].map(([x, y, c], i) => <g key={i} shapeRendering="auto"><rect x={Number(x)} y={Number(y)} width={80} height={44} rx={8} fill={String(c)} /><rect x={Number(x) + 4} y={Number(y) + 30} width={14} height={8} fill="#ff3a2a" /><rect x={Number(x) + 62} y={Number(y) + 30} width={14} height={8} fill="#ff3a2a" /></g>)}
      <Glow x={180} y={370} r={140} c="#ff3a2a" o={0.25} />
    </Still>
  );
};
export const ScLine: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#d8ccb8" /><Rf x={0} y={440} w={360} h={200} c="#8a7a68" />
      <g shapeRendering="auto"><rect x={250} y={260} width={100} height={110} fill="#6a4a32" /></g>
      <T x={300} y={250} s={12} c="#4a3a2a">ORDER HERE</T>
      {[0, 1, 2, 3, 4].map((i) => <Person key={i} x={230 - i * 44} y={440} s={1.6} c={['#4a6a8a', '#8a4a5a', '#2f6a4a', '#5a5a3a', '#3a3a5a'][i]} />)}
    </Still>
  );
};
export const ScFeather: React.FC = () => {
  const t = useT();
  const y = 260 + Math.sin(t * 2) * 20 + t * 20;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10141e" />
      <g shapeRendering="auto" transform={`translate(${180 + Math.sin(t * 3) * 30} ${y}) rotate(${Math.sin(t * 3) * 20}) scale(3)`}><path d="M-16 0 Q0 -8 16 0 Q0 4 -16 0 Z" fill="#f4f4f4" /><line x1={-18} y1={1} x2={18} y2={-1} stroke="#c8c8c8" strokeWidth={1} /></g>
      <T x={180} y={440} s={20} c="#ffffff">LIGHT ON THE TONGUE</T>
    </Still>
  );
};
export const ScHeavy: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#0a0c18" />
      <Glow x={180} y={300} r={150} c="#f9d77a" o={0.5} />
      <Scale x={180} y={270} tilt={ez(t, 0.2, 1, 0, 1)} blocks={2} t={t} />
      <T x={180} y={460} s={20} c="#f9d77a">HEAVY ON THE SCALE</T>
    </Still>
  );
};
export const ScBeloved: React.FC = () => {
  const t = useT();
  const o = ez(t, 0, 0.6, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={320} r={160} c="#f9d77a" o={o} />
      <g shapeRendering="auto"><path d="M180 390 C110 330 110 260 156 260 C170 260 180 274 180 284 C180 274 190 260 204 260 C250 260 250 330 180 390 Z" fill="#f9d77a" opacity={o} /></g>
      <T x={180} y={450} s={16} c="#ffffff" o={o}>BELOVED TO THE MOST MERCIFUL</T>
    </Still>
  );
};
export const ScWalk: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Bands c={['#7ab0e0', '#94c0e8', '#aed0ee', '#c8def2', '#e2ecf6']} />
      <Rf x={0} y={430} w={360} h={210} c="#8a8478" />
      {[30, 300].map((x) => <g key={x} shapeRendering="auto"><rect x={x - 4} y={330} width={8} height={100} fill="#5a4030" /><circle cx={x} cy={320} r={30} fill="#5a9a4a" /></g>)}
      <Person x={ez(t, 0, 3, 120, 240)} y={430} s={2} c="#2f6a4a" tilt={Math.sin(t * 8) * 3} />
      <Sparks t={t} x={120} y={360} w={120} seed="sw" />
    </Still>
  );
};
