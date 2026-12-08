import React from 'react';
import {random} from 'remotion';
import {PixG} from '../components/Pix';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {Stage, Rf, cam, ez, useT} from '../fx/fx';
import {Bands, Stars, Rain} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {hookCam} from './worlds4';

// Dec 8 worlds, built on the two winners (debt mountain, exam): one huge literal obstacle at frame 0 (close-up, hook punch)
// that transforms line by line.
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;
const stepOf = (mode: WorldProps['mode'], n: number, total: number) => (mode === 'teach' ? n : mode === 'apply' ? total : 0);
const loopCam = (mode: WorldProps['mode'], t: number, fx: number, fy: number, wy = 420) => (mode === 'hook' ? hookCam(t, fx, fy, 180, wy) : cam(ez(t, 0, 4, 1.04, 1.14), 180, wy));

// 24. WHEN IT FEELS IMPOSSIBLE: a towering jagged rock wall ("al-hazn" = rough, rocky ground); line 1 it cracks open on
// light, line 2 it is gone and a smooth golden road runs to the sunrise.
export const RockWallWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const gap = step === 1 ? 20 + 60 * ez(t, 0, 2, 0, 1) : 0;
  const peaks = [0, 140, 30, 110, 60, 130, 70, 150, 40, 120, 20, 140, 0];
  const half = (side: number) => {
    const pts = peaks.map((p, i) => `${i * 30},${120 + p}`).join(' ');
    return <g transform={`translate(${side * gap} 0)`} shapeRendering="auto"><clipPath id={`rw${side}`}><rect x={side < 0 ? -40 : 180} y={0} width={220} height={640} /></clipPath>
      <g clipPath={`url(#rw${side})`}><polygon points={`0,520 ${pts} 360,520`} fill="#5a4a44" />
        {Array.from({length: 26}, (_, i) => <polygon key={i} points={`${random('rx' + i) * 340},${180 + random('ry' + i) * 320} ${random('rx' + i) * 340 + 24},${190 + random('ry' + i) * 320} ${random('rx' + i) * 340 + 8},${206 + random('ry' + i) * 320}`} fill={i % 2 ? '#3e322e' : '#6e5c54'} />)}
        {Array.from({length: 6}, (_, i) => <path key={'c' + i} d={`M${30 + i * 55} ${200 + (i % 3) * 40} l12 30 l-8 26 l14 34`} stroke="#2a2220" strokeWidth={3} fill="none" />)}
      </g></g>;
  };
  if (step >= 2) return (
    <Stage cam={cam(ez(t, 0, 4, 1.04, 1.14), 180, 420)}>
      <Bands c={['#f6b878', '#f8c890', '#fad8a8', '#fce6c0', '#fef2d8']} />
      <g shapeRendering="auto"><circle cx={180} cy={300} r={46} fill="#fff1b0" /><circle cx={180} cy={300} r={120} fill="#fff1b0" opacity={0.25} /></g>
      <Rf x={0} y={320} w={360} h={320} c="#8aa86a" />
      {[[0, 320, 90, 26], [270, 320, 90, 30]].map(([x, y, w, h], i) => <g key={i} shapeRendering="auto"><ellipse cx={x + w / 2} cy={y} rx={w} ry={h} fill="#7a9a5a" /></g>)}
      <g shapeRendering="auto"><polygon points="170,320 190,320 300,640 60,640" fill="#e8d8b0" /><polygon points="178,320 182,320 186,640 174,640" fill="#fff6d8" opacity={0.8} />
        {Array.from({length: 6}, (_, i) => { const p = ((t * 0.3 + i / 6) % 1); const y = 330 + p * p * 310; return <rect key={i} x={179 - p * 2} y={y} width={2 + p * 4} height={4 + p * 14} fill="#ffffff" opacity={0.7} />; })}</g>
      {Array.from({length: 12}, (_, i) => { const life = (t * 0.4 + random('sp' + i)) % 1; return <Rf key={i} x={60 + random('sx' + i) * 240} y={560 - life * 300} w={3} h={3} c="#fff1b0" o={1 - life} />; })}
      {amir(mode === 'apply' ? 'back' : 'dua', 156, 470)}
    </Stage>
  );
  return (
    <Stage cam={loopCam(mode, t, 200, 230)}>
      <Bands c={['#2a2a3e', '#34344a', '#3e3e56', '#484862', '#52526e']} />
      {gap > 0 && <g shapeRendering="auto"><polygon points={`${180 - gap},520 ${180 + gap},520 ${180 + gap * 0.4},100 ${180 - gap * 0.4},100`} fill="#fff1c0" /><circle cx={180} cy={340} r={60 + gap} fill="#fff1c0" opacity={0.3} /></g>}
      {half(-1)}{half(1)}
      {(mode === 'hook' || mode === 'lean') && Array.from({length: 8}, (_, i) => { const p = (t * 0.7 + i / 8) % 1; return <g key={i} shapeRendering="auto"><rect x={40 + random('fx' + i) * 280 + Math.sin(t * 3 + i) * 4} y={140 + p * 380} width={6 + (i % 3) * 3} height={5 + (i % 2) * 3} fill="#7a6a62" transform={`rotate(${p * 360} ${44 + random('fx' + i) * 280} ${142 + p * 380})`} /></g>; })}
      <Rf x={0} y={520} w={360} h={120} c="#3a3230" />
      <g shapeRendering="auto"><polygon points="150,640 210,640 194,520 166,520" fill="#5a4e48" /></g>
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'lean' ? 'react' : 'idle', 156, 470)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 25. FACING SOMEONE WHO SCARES YOU: a giant dark figure (silhouette, no features) behind a desk, backlit by the window so it
// reads; line 1 a pillar of light stands between, line 2 the figure shrinks to normal size.
export const GiantWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const grow = mode === 'lean' ? 1 + ez(t, 0.3, 3, 0, 0.12) : 1;
  const s = (step >= 2 ? 0.42 + 0.58 * (1 - ez(t, 0, 1.2, mode === 'teach' ? 0 : 1, 1)) : 1) * grow;
  const breathe = 1 + 0.015 * Math.sin(t * 2.5);
  const beat = (mode === 'hook' || mode === 'lean') && (t % 0.8) < 0.18;
  return (
    <Stage cam={loopCam(mode, t, 180, 160)}>
      <Rf x={0} y={0} w={360} h={640} c="#2a3040" />
      <Rf x={40} y={90} w={280} h={300} c={step >= 2 ? '#bcd4ec' : '#7a8ab0'} />
      {Array.from({length: 8}, (_, i) => <Rf key={i} x={50 + i * 34} y={150 + (i % 3) * 30} w={22} h={240 - (i % 3) * 30} c={step >= 2 ? '#8aa0bc' : '#4a5a7a'} />)}
      <Rf x={36} y={86} w={288} h={6} c="#1a1e28" /><Rf x={36} y={388} w={288} h={6} c="#1a1e28" /><Rf x={178} y={86} w={4} h={306} c="#1a1e28" />
      <g shapeRendering="auto" transform={`translate(180 430) scale(${s * breathe}) translate(-180 -430)`}>
        <rect x={60} y={170} width={240} height={280} rx={60} fill={step >= 2 ? '#3a4458' : '#0a0c14'} />
        <circle cx={180} cy={120} r={62} fill={step >= 2 ? '#3a4458' : '#0a0c14'} />
        <rect x={30} y={360} width={70} height={46} rx={20} fill={step >= 2 ? '#3a4458' : '#0a0c14'} /><rect x={260} y={360} width={70} height={46} rx={20} fill={step >= 2 ? '#3a4458' : '#0a0c14'} />
        {step < 2 && <g fill="none" stroke="#a8bce0" strokeWidth={3} opacity={0.55}><circle cx={180} cy={120} r={62} /><rect x={60} y={170} width={240} height={280} rx={60} /></g>}
        {step < 2 && <circle cx={180} cy={240} r={170} fill="#ff4a3a" opacity={0.06 + 0.04 * Math.sin(t * 3)} />}
      </g>
      <Rf x={0} y={410} w={360} h={20} c="#5a3e2a" /><Rf x={10} y={430} w={340} h={80} c="#6e4a32" />
      <Rf x={60} y={398} w={50} h={14} c="#e8e4dc" /><Rf x={250} y={394} w={30} h={18} c="#3a3a42" />
      <Rf x={0} y={510} w={360} h={130} c="#3a3a4a" />
      {step >= 1 && <g shapeRendering="auto"><rect x={128} y={0} width={64} height={640} fill="#fff1c0" opacity={0.18 + 0.05 * Math.sin(t * 3)} /><rect x={150} y={0} width={20} height={640} fill="#fff6d8" opacity={0.35} />
        {Array.from({length: 10}, (_, i) => { const life = (t * 0.5 + random('gl' + i)) % 1; return <Rf key={i} x={132 + random('gx' + i) * 56} y={600 - life * 560} w={3} h={3} c="#ffffff" o={1 - life} />; })}</g>}
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : mode === 'hook' ? 'back' : 'react', 160, 540, 2.6)}
      {beat && <g shapeRendering="auto"><circle cx={180} cy={575} r={34 + (t % 0.8) * 120} fill="none" stroke="#ff6a5a" strokeWidth={3} opacity={0.7} /></g>}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};

// 26. WHEN YOU LOSE SOMETHING: a big tree snapped in half, leaves falling in grey rain; line 1 the sky softens, line 2 a
// sprout grows from the stump, line 3 a bigger, fuller tree with fruit stands where it was (Umm Salamah: "something better").
export const TreeWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const grow = step >= 3 ? (mode === 'teach' ? ez(t, 0, 2.2, 0, 1) : 1) : 0;
  const sky = step >= 1;
  return (
    <Stage cam={loopCam(mode, t, 186, 330)}>
      <Bands c={step >= 3 ? ['#f6c890', '#f8d8a8', '#e8e8c8', '#c8e0d8', '#b0d4e0'] : sky ? ['#8a94a8', '#9aa4b6', '#aab4c4', '#bac4d2', '#cad4e0'] : ['#3a4050', '#444a5a', '#4e5464', '#585e6e', '#626878']} />
      {step >= 3 && <g shapeRendering="auto"><circle cx={290} cy={150} r={34} fill="#fff1b0" /></g>}
      {!sky && Array.from({length: 6}, (_, i) => <g key={i} shapeRendering="auto"><ellipse cx={i * 70 + Math.sin(t * 0.3) * 10} cy={70 + (i % 2) * 20} rx={70} ry={30} fill="#2e3442" /></g>)}
      <g shapeRendering="auto"><ellipse cx={180} cy={560} rx={300} ry={120} fill={step >= 3 ? '#6aa04a' : sky ? '#5a7a4a' : '#3e4e36'} /></g>
      {grow === 0 ? <g shapeRendering="auto">
        <polygon points="160,470 200,470 204,330 196,316 188,336 178,300 170,334 162,318 156,330" fill="#5a3e2a" />
        <polygon points="178,300 188,336 196,316 186,322" fill="#e8c890" />
        <g transform="rotate(68 210 470)"><rect x={204} y={330} width={30} height={150} fill="#4e3624" />
          {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={219 + (i - 4) * 14} cy={320 + (i % 3) * 16} rx={26} ry={20} fill={sky ? '#6a7a4a' : '#4a5a3a'} />)}</g>
        {step >= 2 && <g transform={`translate(180 ${316 - 4}) scale(${step === 2 && mode === 'teach' ? ez(t, 0, 1.5, 0.2, 1) : 1})`}><rect x={-2} y={-24} width={4} height={24} fill="#4a7a2a" /><ellipse cx={-10} cy={-22} rx={10} ry={5} fill="#6ab04a" /><ellipse cx={10} cy={-28} rx={10} ry={5} fill="#6ab04a" /></g>}
      </g> : <g shapeRendering="auto" transform={`translate(180 470) scale(${0.3 + 0.7 * grow}) translate(-180 -470)`}>
        <rect x={164} y={260} width={32} height={210} fill="#5a3e2a" /><rect x={150} y={300} width={14} height={60} fill="#5a3e2a" transform="rotate(-30 157 330)" /><rect x={196} y={290} width={14} height={60} fill="#5a3e2a" transform="rotate(30 203 320)" />
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={180 + Math.cos(a) * (60 + (i % 3) * 22)} cy={220 + Math.sin(a) * (50 + (i % 2) * 18)} r={34} fill={i % 2 ? '#4a8a3a' : '#5aa046'} />; })}
        <circle cx={180} cy={220} r={60} fill="#5aa046" />
        {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.3; return <circle key={'f' + i} cx={180 + Math.cos(a) * 70} cy={220 + Math.sin(a) * 55} r={6} fill="#e84a3a" />; })}
      </g>}
      {step < 3 && Array.from({length: 14}, (_, i) => { const p = (t * 0.35 + random('lf' + i)) % 1; const x = 120 + random('lx' + i) * 200 + Math.sin(t * 2 + i) * 20 + p * 60; return <g key={i} shapeRendering="auto" transform={`rotate(${t * 120 + i * 40} ${x} ${200 + p * 330})`}><ellipse cx={x} cy={200 + p * 330} rx={6} ry={3} fill={i % 3 ? '#8a7a3a' : '#a0602a'} opacity={1 - p * 0.5} /></g>; })}
      {mode === 'hook' && t < 2 && Array.from({length: 10}, (_, i) => { const p = Math.min(1, t * 1.5 + i * 0.05); return <Rf key={'s' + i} x={180 + Math.cos(i) * p * 90} y={316 + Math.sin(i * 2) * p * 60 + p * p * 80} w={5} h={3} c="#c8a070" o={1 - p} />; })}
      {!sky && <Rain t={t} n={70} o={0.3} />}
      {mode !== 'snap' && amir(step >= 1 ? 'dua' : 'react', 60, 448)}
      {mode === 'snap' && <Beam t={t} x={180} />}
    </Stage>
  );
};
