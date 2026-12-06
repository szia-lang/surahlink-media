import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars, Rain} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';

// Dec 6 (batch 2) worlds. Owner: "add more visuals in the hook". Every hook now opens on an extreme close-up of the
// topic object (frame 0, also the loop frame) and punches out to the full scene with a shake, plus hook-only motion.
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const calmOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n / total : mode === 'apply' ? 1 : 0);
// close-up on (fx,fy) -> punch out to the wide (wx,wy) at ~0.5 s, shake that decays
export const hookCam = (t: number, fx: number, fy: number, wx = 180, wy = 420, wide = 1.12) => {
  const k = ez(t, 0.45, 0.95, 0, 1);
  const z = 2.4 + (wide - 2.4) * k + 0.02 * Math.sin(t * 2);
  const shake = t > 0.9 ? Math.sin(t * 55) * 2.4 * Math.max(0, 1 - (t - 0.9) / 0.8) : 0;
  return cam(z, fx + (wx - fx) * k, fy + (wy - fy) * k, shake, 0);
};
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));

// 14. WAKE UP: a giant alarm clock ringing on the nightstand, the phone lighting up; each line brings the sunrise in.
export const AlarmWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const sun = calmOf(mode, n, total);
  const ring = mode === 'hook' || mode === 'lean';
  const jig = ring ? Math.sin(t * 60) * 3 : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 380)}>
      <Rf x={0} y={0} w={360} h={640} c={sun > 0.6 ? '#e8c8a0' : '#1c1a30'} />
      {Array.from({length: 12}, (_, i) => <Rf key={i} x={0} y={i * 44} w={360} h={2} c={sun > 0.6 ? '#dcb890' : '#232040'} />)}
      <Rf x={30} y={110} w={130} h={150} c={sun > 0.3 ? '#f6c890' : '#0a0c20'} />
      <g shapeRendering="auto"><circle cx={95} cy={250 - sun * 90} r={20} fill="#fff1b0" opacity={0.2 + sun * 0.8} /></g>
      <Rf x={26} y={106} w={138} h={6} c="#5a3a22" /><Rf x={26} y={256} w={138} h={6} c="#5a3a22" /><Rf x={92} y={106} w={6} h={156} c="#5a3a22" />
      {sun > 0 && <g shapeRendering="auto" opacity={sun}><polygon points="30,260 160,260 240,560 0,560" fill="#fff1c0" opacity={0.18} /></g>}
      <Rf x={110} y={470} w={150} h={70} c="#6e4a2a" /><Rf x={104} y={462} w={162} h={10} c="#8a5e36" />
      <g transform={`translate(${jig} 0)`} shapeRendering="auto">
        <circle cx={152} cy={316} r={22} fill="#d8b040" /><circle cx={232} cy={316} r={22} fill="#d8b040" />
        <rect x={188} y={300} width={8} height={18} fill="#8a6a20" transform={ring ? `rotate(${Math.sin(t * 60) * 30} 192 318)` : undefined} />
        <circle cx={192} cy={392} r={74} fill="#c9473a" /><circle cx={192} cy={392} r={60} fill="#f6efdc" />
        {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <rect key={i} x={192 + Math.cos(a) * 50 - 2} y={392 + Math.sin(a) * 50 - 2} width={4} height={4} fill="#3a3a42" />; })}
        <line x1={192} y1={392} x2={192} y2={352} stroke="#1a1a1e" strokeWidth={5} /><line x1={192} y1={392} x2={222} y2={404} stroke="#1a1a1e" strokeWidth={4} />
        <rect x={150} y={460} width={14} height={10} fill="#3a3a42" /><rect x={222} y={460} width={14} height={10} fill="#3a3a42" />
      </g>
      {ring && Array.from({length: 3}, (_, i) => { const p = (t * 2.2 + i / 3) % 1; return <g key={i} shapeRendering="auto" opacity={1 - p}><path d={`M${110 - p * 40} ${330 - p * 30} Q${90 - p * 50} 392 ${110 - p * 40} ${450 + p * 30}`} stroke="#ffd36a" strokeWidth={5} fill="none" /><path d={`M${274 + p * 40} ${330 - p * 30} Q${294 + p * 50} 392 ${274 + p * 40} ${450 + p * 30}`} stroke="#ffd36a" strokeWidth={5} fill="none" /></g>; })}
      <Rf x={232} y={444} w={18} h={22} c="#111" /><Rf x={234} y={446} w={14} h={18} c={ring ? '#9fd8ff' : '#2a3a4a'} />
      {ring && <g shapeRendering="auto"><circle cx={241} cy={455} r={26 + 4 * Math.sin(t * 9)} fill="#9fd8ff" opacity={0.22} /></g>}
      <Rf x={0} y={540} w={360} h={100} c="#2a2236" />
      {sun > 0.5 ? amir('dua', 290, 468) : <g transform="translate(300 560) rotate(-90)"><PixG rows={AMIR.poses.idle} palette={PAL} s={3} smooth /></g>}
      {sun <= 0.5 && <><Rf x={262} y={520} w={98} h={30} c="#3a4a8a" /><Rf x={262} y={520} w={98} h={4} c="#d4a73a" /></>}
      {mode === 'snap' && <Beam t={t} x={192} />}
    </Stage>
  );
};

// 15. WIND: a windstorm, trees bending, debris flying past the camera; each line calms it to a breeze with rain clouds.
export const WindWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const calm = calmOf(mode, n, total);
  const gust = mode === 'lean' ? 1.2 : mode === 'snap' ? 0.8 : mode === 'hook' ? 1.3 : 1 - calm * 0.85;
  const bend = gust * (14 + 6 * Math.sin(t * 6));
  return (
    <Stage cam={loopCam(mode, t, 96, 380)}>
      <Bands c={calm > 0.6 ? ['#8aa8c8', '#a0bad4', '#b8cce0', '#d0deea', '#e6eef4'] : ['#2a2e3a', '#343a48', '#3e4656', '#485264', '#525e72']} />
      {Array.from({length: 9}, (_, i) => <g key={i} shapeRendering="auto"><ellipse cx={((i * 60 + t * 120 * gust) % 480) - 60} cy={80 + (i % 3) * 24} rx={60} ry={30} fill={calm > 0.6 ? '#eef2f6' : '#22262f'} opacity={0.9} /></g>)}
      <Rf x={0} y={470} w={360} h={170} c={calm > 0.6 ? '#4a8a3a' : '#2e3a2a'} />
      <Rf x={200} y={380} w={110} h={90} c="#5a4a3a" /><g shapeRendering="auto"><polygon points="190,382 255,330 320,382" fill="#7a3a2a" /></g>
      <Rf x={222} y={404} w={24} h={22} c={gust > 0.6 && Math.floor(t * 3) % 3 === 0 ? '#1a1a1e' : '#f9d77a'} /><Rf x={264} y={424} w={22} h={46} c="#3a2a1e" />
      {[[70, 470, 1], [150, 470, 0.7], [340, 470, 0.8]].map(([x, y, s], i) => (
        <g key={i} shapeRendering="auto" transform={`rotate(${bend * s} ${x} ${y})`}>
          <rect x={x - 5} y={y - 120 * s} width={10} height={120 * s} fill="#4a3424" />
          {Array.from({length: 7}, (_, k) => <ellipse key={k} cx={x + (k - 3) * 12 * s} cy={y - 120 * s - 10 + (k % 3) * 12} rx={22 * s} ry={18 * s} fill={k % 2 ? '#3a6a2a' : '#4a7a32'} />)}
        </g>
      ))}
      <g shapeRendering="auto"><line x1={0} y1={250} x2={360} y2={250 + Math.sin(t * 5) * 12 * gust} stroke="#111" strokeWidth={2} /></g>
      {Array.from({length: Math.round(70 * Math.min(1.3, gust))}, (_, i) => { const x = ((random('wx' + i) * 400 + t * 700 * gust) % 460) - 50; return <Rf key={i} x={x} y={random('wy' + i) * 560 + 40} w={18 + random('wl' + i) * 30} h={2} c="#e8eef6" o={0.35} />; })}
      {gust > 0.5 && Array.from({length: 14}, (_, i) => { const x = ((random('dx' + i) * 400 + t * 420 * gust) % 460) - 50; const y = random('dy' + i) * 420 + 120 + Math.sin(t * 7 + i) * 20; return <g key={'d' + i} shapeRendering="auto" transform={`rotate(${t * 400 + i * 40} ${x} ${y})`}><rect x={x} y={y} width={i % 3 ? 6 : 12} height={i % 3 ? 4 : 9} fill={['#8a6a2a', '#a0b040', '#e8e0d0'][i % 3]} /></g>; })}
      {mode === 'hook' && t < 2 && Array.from({length: 3}, (_, i) => { const p = (t * 1.6 + i / 3) % 1; return <g key={'big' + i} shapeRendering="auto" transform={`rotate(${t * 300 + i * 90} ${-60 + p * 480} ${200 + i * 120})`}><rect x={-60 + p * 480 - 20} y={200 + i * 120 - 14} width={40} height={28} fill="#e8e0d0" opacity={0.9} /></g>; })}
      {calm > 0.6 && <Rain t={t} n={50} o={0.25} />}
      {mode !== 'snap' && <g transform={`rotate(${-gust * 6} 180 540)`}>{amir(calm > 0.5 ? 'dua' : 'idle', 156, 468)}</g>}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};

// 16. AFTER EATING: a big plate of food steaming; the lean empties it and the phone comes out; each line sends gold
// light up from the plate and lights the wheat field outside ("you didn't grow the food").
export const PlateWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const glow = calmOf(mode, n, total);
  const food = mode === 'hook' ? 1 : mode === 'lean' ? Math.max(0, 1 - ez(t, 0.5, 3.5, 0, 1)) : 0;
  return (
    <Stage cam={loopCam(mode, t, 180, 430)}>
      <Rf x={0} y={0} w={360} h={640} c="#3a2c22" />
      <Rf x={210} y={100} w={130} h={140} c={glow > 0.3 ? '#f6c890' : '#2a3a5a'} />
      <Rf x={210} y={200} w={130} h={40} c={glow > 0.3 ? '#d8a840' : '#3a4a3a'} />
      {Array.from({length: 14}, (_, i) => <Rf key={i} x={214 + i * 9} y={190 + Math.sin(t * 2 + i) * 2} w={2} h={14} c={glow > 0.3 ? '#f0d060' : '#5a6a4a'} />)}
      <Rf x={206} y={96} w={138} h={6} c="#5a3a22" /><Rf x={206} y={236} w={138} h={6} c="#5a3a22" /><Rf x={272} y={96} w={6} h={146} c="#5a3a22" />
      <Rf x={0} y={470} w={360} h={170} c="#7a5232" /><Rf x={0} y={462} w={360} h={12} c="#9a6a42" />
      <g shapeRendering="auto">
        <ellipse cx={180} cy={456} rx={120} ry={30} fill="#e8e4dc" /><ellipse cx={180} cy={452} rx={100} ry={22} fill="#f6f2ea" />
        {food > 0 && <g opacity={Math.min(1, food * 1.5)} transform={`translate(180 448) scale(${0.3 + 0.7 * food}) translate(-180 -448)`}>
          <ellipse cx={170} cy={440} rx={66} ry={22} fill="#f2e6c0" /><ellipse cx={160} cy={428} rx={40} ry={16} fill="#fff4d8" />
          <ellipse cx={214} cy={434} rx={22} ry={12} fill="#a85a2a" /><ellipse cx={130} cy={438} rx={18} ry={10} fill="#5a9a3a" /><ellipse cx={196} cy={420} rx={14} ry={8} fill="#c9473a" />
        </g>}
        {food === 0 && Array.from({length: 7}, (_, i) => <rect key={i} x={130 + i * 14} y={448 + (i % 2) * 4} width={3} height={3} fill="#d8c8a0" />)}
      </g>
      {food > 0.2 && Array.from({length: 5}, (_, i) => { const p = (t * 0.6 + i / 5) % 1; return <g key={i} shapeRendering="auto"><path d={`M${150 + i * 14} ${420 - p * 120} q8 -10 0 -20 q-8 -10 0 -20`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={(1 - p) * 0.6} /></g>; })}
      <Rf x={300} y={410} w={22} h={48} c="#cfe6ff" o={0.6} /><Rf x={302} y={430} w={18} h={26} c="#9fd0ff" o={0.6} />
      {mode === 'lean' && <><Rf x={60} y={440} w={20} h={30} c="#111" /><Rf x={62} y={442} w={16} h={26} c="#9fd8ff" /><g shapeRendering="auto"><circle cx={70} cy={455} r={30} fill="#9fd8ff" opacity={0.2} /></g></>}
      {glow > 0 && Array.from({length: 22}, (_, i) => { const life = (t * 0.5 + random('g' + i)) % 1; return <Rf key={i} x={90 + random('gx' + i) * 180} y={440 - life * 360} w={3} h={3} c="#ffe9a0" o={(1 - life) * glow} />; })}
      {glow > 0 && <g shapeRendering="auto"><circle cx={180} cy={440} r={150} fill="#fff1c0" opacity={0.1 * glow} /></g>}
      {mode !== 'snap' && amir(glow > 0.3 ? 'dua' : mode === 'lean' ? 'phone' : 'idle', 12, 400)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 17. WOKEN UP SCARED: monster shadows on a bedroom wall (dark silhouettes only); each line shrinks one back to the
// toy that cast it; a warm night-light at the end.
export const ShadowWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const gone = mode === 'teach' ? n : mode === 'apply' ? total : 0;
  const loom = mode === 'lean' ? 1 + ez(t, 0.3, 3, 0, 0.3) : mode === 'hook' ? 1 + 0.08 * Math.sin(t * 6) : 1;
  const flick = mode === 'lean' && Math.floor(t * 3) % 4 === 0;
  const toys: [number, number][] = [[70, 500], [150, 504], [230, 500], [300, 498]];
  const shadow = (i: number) => {
    const [x, y] = toys[i]; const s = (i < gone ? 0.18 : 1) * loom; const lunge = mode === 'hook' ? Math.sin(t * 3 + i) * 6 : 0;
    return (
      <g key={i} shapeRendering="auto" transform={`translate(${x + lunge} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={i < gone ? 0.35 : 0.9}>
        <ellipse cx={x} cy={y - 200} rx={46} ry={150} fill="#05040a" />
        <circle cx={x} cy={y - 360} r={40} fill="#05040a" />
        <polygon points={`${x - 30},${y - 390} ${x - 44},${y - 440} ${x - 12},${y - 396}`} fill="#05040a" /><polygon points={`${x + 30},${y - 390} ${x + 44},${y - 440} ${x + 12},${y - 396}`} fill="#05040a" />
        <path d={`M${x - 44} ${y - 260} Q${x - 100} ${y - 300} ${x - 110} ${y - 250 + Math.sin(t * 4 + i) * 10}`} stroke="#05040a" strokeWidth={16} fill="none" />
        <path d={`M${x + 44} ${y - 260} Q${x + 100} ${y - 300} ${x + 110} ${y - 250 + Math.cos(t * 4 + i) * 10}`} stroke="#05040a" strokeWidth={16} fill="none" />
      </g>
    );
  };
  return (
    <Stage cam={loopCam(mode, t, 150, 150, 430)}>
      <Rf x={0} y={0} w={360} h={640} c={gone >= total ? '#3a2e48' : '#24203a'} />
      {Array.from({length: 12}, (_, i) => <Rf key={i} x={0} y={i * 44} w={360} h={2} c="#2a2644" />)}
      {gone < total && <g shapeRendering="auto"><ellipse cx={180} cy={230} rx={210} ry={260} fill="#8a90c8" opacity={0.55 - gone * 0.1} /><ellipse cx={180} cy={230} rx={150} ry={190} fill="#aab0e0" opacity={0.4 - gone * 0.08} /></g>}
      {Array.from({length: total}, (_, i) => shadow(i))}
      {flick && <Rf x={0} y={0} w={360} h={640} c="#cfd8ff" o={0.15} />}
      <Rf x={0} y={500} w={360} h={140} c="#2e2840" />
      <g shapeRendering="auto"><circle cx={66} cy={490} r={12} fill="#a0784a" /><circle cx={58} cy={480} r={5} fill="#a0784a" /><circle cx={74} cy={480} r={5} fill="#a0784a" /><ellipse cx={66} cy={502} rx={14} ry={10} fill="#a0784a" /></g>
      <Rf x={140} y={480} w={20} h={24} c="#c9473a" /><Rf x={136} y={476} w={28} h={6} c="#e8c040" />
      <Rf x={222} y={470} w={6} h={32} c="#6a5a4a" /><g shapeRendering="auto"><polygon points="212,474 238,474 232,456 218,456" fill="#e8d8b0" /></g>
      <Rf x={290} y={460} w={22} h={40} c="#4a6a8a" /><Rf x={286} y={498} w={30} h={4} c="#3a2a1e" />
      <Rf x={40} y={560} w={280} h={50} c="#6e4a2a" /><Rf x={40} y={552} w={280} h={14} c="#e9dfc8" /><Rf x={120} y={540} w={200} h={26} c="#3a4a8a" />
      {amir(gone > 0 ? 'dua' : 'react', 70, 492)}
      {gone >= total && <g shapeRendering="auto"><circle cx={330} cy={590} r={60} fill="#ffd98a" opacity={0.25} /><circle cx={330} cy={590} r={8} fill="#ffe9a0" /></g>}
      {mode === 'snap' && <Beam t={t} x={150} />}
    </Stage>
  );
};

// 18. THE DUA HE SAID MOST (2:201): three tiers - Jannah's gate in the clouds, this world, the Fire below.
// Line 1 lights the world, line 2 opens the gate, line 3 seals a shield over the Fire.
export const TiersWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = mode === 'teach' ? n : mode === 'apply' || mode === 'hook' ? total : 0;
  const dim = mode === 'lean' ? ez(t, 0.3, 2, 0, 1) : 0;
  const worldOn = step >= 1, gateOn = step >= 2, shield = step >= 3;
  return (
    <Stage cam={loopCam(mode, t, 180, 150, 400)}>
      <Bands c={['#0e1430', '#16204a', '#22305e', '#2e3e6e', '#3a4a7a']} /><Stars t={t} n={50} h={300} />
      {Array.from({length: 7}, (_, i) => <g key={i} shapeRendering="auto"><ellipse cx={i * 60} cy={196 + (i % 2) * 10} rx={60} ry={22} fill="#e6ecf6" opacity={0.85 - dim * 0.5} /></g>)}
      <g shapeRendering="auto" opacity={gateOn ? 1 : 0.45 - dim * 0.2}>
        <circle cx={180} cy={140} r={gateOn ? 90 : 50} fill="#fff1c0" opacity={0.2} />
        <rect x={140} y={110} width={80} height={80} fill={gateOn ? '#fff6d0' : '#4a4a5a'} />
        <path d="M130 190 L130 110 Q180 50 230 110 L230 190" fill="none" stroke="#d4a73a" strokeWidth={8} />
        {!gateOn && <><rect x={142} y={112} width={37} height={78} fill="#6a5a3a" /><rect x={181} y={112} width={37} height={78} fill="#6a5a3a" /></>}
        {gateOn && Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2 + t * 0.6; return <rect key={i} x={180 + Math.cos(a) * 70 - 2} y={140 + Math.sin(a) * 50 - 2} width={4} height={4} fill="#fff6d0" />; })}
      </g>
      <Rf x={0} y={300} w={360} h={140} c={worldOn ? '#6a8a5a' : '#2a3a2a'} />
      {[20, 70, 130, 230, 290].map((x, i) => <g key={i}><Rf x={x} y={330 - (i % 2) * 20} w={44} h={110 + (i % 2) * 20} c={worldOn ? '#c8a880' : '#3a3a44'} /><g shapeRendering="auto"><polygon points={`${x - 4},${332 - (i % 2) * 20} ${x + 22},${310 - (i % 2) * 20} ${x + 48},${332 - (i % 2) * 20}`} fill={worldOn ? '#a84a3a' : '#2a2a32'} /></g>{Array.from({length: 2}, (_, k) => <Rf key={k} x={x + 8 + k * 18} y={350 - (i % 2) * 20} w={10} h={12} c="#f9d77a" o={worldOn ? 0.9 : 0.15} />)}</g>)}
      <Rf x={0} y={440} w={360} h={10} c="#1a120e" />
      <Rf x={0} y={450} w={360} h={190} c="#2a0a06" />
      {Array.from({length: 14}, (_, i) => { const h = (60 + random('fh' + i) * 70) * (shield ? 0.45 : 1 + dim * 0.4) * (0.8 + 0.2 * Math.sin(t * 8 + i)); return <g key={i} shapeRendering="auto"><polygon points={`${i * 28 - 10},640 ${i * 28 + 4},${640 - h} ${i * 28 + 18},640`} fill={i % 2 ? '#ff5a1a' : '#ffa03a'} opacity={0.9} /></g>; })}
      {shield && <g shapeRendering="auto"><path d="M-10 452 Q180 400 370 452" stroke="#bff3ff" strokeWidth={6} fill="none" opacity={0.9 + 0.1 * Math.sin(t * 4)} /><path d="M-10 452 Q180 400 370 452 L370 470 L-10 470 Z" fill="#9fe8ff" opacity={0.25} /></g>}
      {mode !== 'snap' && amir('dua', 156, 368)}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
