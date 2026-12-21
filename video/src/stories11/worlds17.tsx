import React from 'react';
import {Stage, Rf, ez, useT} from '../fx/fx';
import {Bands, Stars} from '../fx/scenes';
import {WorldProps, Beam} from './playbook';
import {stepOf, loopCam, fadeIn, T, Flag, Person, Glow, Sparks, Still} from './worlds13';

// Dec 21 worlds (MORE VISUALS, inserts on almost every phrase, see duas17.tsx). Two US-framed + one regular.
// No faces; the Prophet ﷺ, companions and narrators are never drawn (proof inserts are places, objects and words only).

const Bubble: React.FC<{x: number; y: number; w: number; h?: number; c?: string; tail?: 'l' | 'r'; o?: number}> = ({x, y, w, h = 30, c = '#f4f6fa', tail = 'l', o = 1}) => (
  <g shapeRendering="auto" opacity={o}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2.4} fill={c} />
    <path d={tail === 'l' ? `M${x - w / 2 + 10} ${y + h / 2 - 4} L${x - w / 2} ${y + h / 2 + 8} L${x - w / 2 + 22} ${y + h / 2 - 2} Z` : `M${x + w / 2 - 10} ${y + h / 2 - 4} L${x + w / 2} ${y + h / 2 + 8} L${x + w / 2 - 22} ${y + h / 2 - 2} Z`} fill={c} /></g>
);
const Heart: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = '#f9d77a', o = 1}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 30 C-40 0 -40 -30 -16 -30 C-6 -30 0 -22 0 -16 C0 -22 6 -30 16 -30 C40 -30 40 0 0 30 Z" fill={c} /></g>
);
const Phone: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g shapeRendering="auto"><rect x={-70} y={-120} width={140} height={240} rx={18} fill="#14161e" /><rect x={-62} y={-110} width={124} height={220} rx={10} fill="#f4f6fa" /></g>
    {children}
  </g>
);

// ================= 1. PRAISED AT WORK =================
// A conference room: Q4 REVIEW slide on the projector, flag in the corner. Frame 0: a review card with five gold stars "EXCEEDS
// EXPECTATIONS". Lean: praise bubbles pile up around the figure. Teach: line 1 the bubbles grey out and drift away, line 2 a dark smudge
// behind the figure (what they don't know) fades, line 3 a gold outline + dome. Apply: the figure is back at the desk.
const Stars5: React.FC<{x: number; y: number; s?: number; on?: number}> = ({x, y, s = 1, on = 5}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>{[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`translate(${i * 22} 0)`} d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3 Z" fill={i + 3 <= on ? '#f9c83a' : '#d8dce2'} />)}</g>
);
const Review: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g shapeRendering="auto"><rect x={-72} y={-50} width={144} height={100} rx={8} fill="#ffffff" stroke="#c8ccd4" strokeWidth={2} /><rect x={-72} y={-50} width={144} height={22} rx={8} fill="#2a4a7a" /><rect x={-72} y={-36} width={144} height={8} fill="#2a4a7a" /></g>
    <T x={0} y={-35} s={10} c="#ffffff">PERFORMANCE REVIEW</T>
    <Stars5 x={0} y={-2} />
    <T x={0} y={28} s={11} c="#2a8a4a">EXCEEDS EXPECTATIONS</T>
  </g>
);
const PRAISE = ['GREAT WORK', 'GENIUS', 'MVP', 'TOP 1%', 'NAILED IT'];
export const PraiseWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t), g3 = fadeIn(mode, step, 3, t);
  const apply = mode === 'apply';
  const pile = mode === 'lean' ? ez(t, 0, 5, 0.2, 1) : mode === 'hook' ? 0 : 1;
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Rf x={0} y={0} w={360} h={640} c="#2c3444" />
      <g opacity={mode === 'hook' || mode === 'teach' ? 0 : 1}>
        <g shapeRendering="auto"><rect x={70} y={120} width={220} height={120} fill="#e8ecf2" stroke="#1a1e28" strokeWidth={4} /><rect x={90} y={170} width={20} height={50} fill="#5a8ad8" /><rect x={120} y={150} width={20} height={70} fill="#5a8ad8" /><rect x={150} y={135} width={20} height={85} fill="#2a9a4a" /></g>
        <T x={230} y={160} s={14} c="#1a1e28">Q4</T><T x={230} y={180} s={14} c="#1a1e28">REVIEW</T>
        <Flag x={320} y={140} s={0.5} t={t} />
      </g>
      <Rf x={0} y={400} w={360} h={240} c="#4a3a2e" /><Rf x={0} y={396} w={360} h={6} c="#6a5a4a" />
      {mode === 'hook' ? <Review x={180} y={326} /> : <Review x={86} y={330} s={0.6} />}
      {mode !== 'hook' && <>
        {g2 < 1 && <g shapeRendering="auto" opacity={(1 - g2) * 0.55}><ellipse cx={250} cy={340} rx={56} ry={64} fill="#0a0c12" /></g>}
        {(g3 > 0 || apply) && <g shapeRendering="auto" opacity={apply ? 1 : g3}><ellipse cx={250} cy={340} rx={44} ry={64} fill="#f9d77a" opacity={0.15} /><ellipse cx={250} cy={340} rx={44} ry={64} fill="none" stroke="#f9d77a" strokeWidth={2.5} /></g>}
        <Person x={250} y={396} s={1.8} c="#2f6a4a" />
        {!apply && PRAISE.map((w, i) => {
          const show = pile * 5 > i ? 1 : 0;
          const fly = g1 * (40 + i * 10);
          const bx = 200 + ((i * 53) % 110), by = 250 - i * 22 - fly;
          return <g key={w} opacity={show * (1 - g1 * 0.8)}><Bubble x={bx} y={by} w={w.length * 8 + 20} h={22} c={g1 > 0.5 ? '#8a8e98' : '#f9d77a'} /><T x={bx} y={by + 4} s={10} c="#1a1e28">{w}</T></g>;
        })}
        {g3 > 0 && <Sparks t={t} x={210} y={380} w={80} o={g3} seed="pr" />}
      </>}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- praise inserts ---
export const PrBoss: React.FC<{many?: boolean}> = ({many}) => {
  const t = useT();
  const msgs = many ? ['Amazing work!', 'You crushed it', 'Best deck ever', 'Proud of you'] : ['Great work this quarter!'];
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <Phone x={180} y={330} s={1.1}>
        <T x={0} y={-90} s={9} c="#6a7282">{many ? 'Notifications' : 'Manager'}</T>
        {msgs.map((m, i) => { const o = ez(t, 0.15 + i * 0.3, 0.35 + i * 0.3, 0, 1); return <g key={m} opacity={o}><Bubble x={-4} y={-60 + i * 38} w={110} h={28} c="#e4e6ec" /><T x={-4} y={-56 + i * 38} s={9} c="#222">{m}</T></g>; })}
      </Phone>
    </Still>
  );
};
export const PrSlide: React.FC = () => {
  const t = useT();
  const o = ez(t, 0.2, 0.6, 0, 1);
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#1a1e28" />
      <Glow x={180} y={310} r={170} c="#e8ecf2" o={0.3} />
      <g shapeRendering="auto"><rect x={40} y={220} width={280} height={170} fill="#f4f6fa" stroke="#0a0c12" strokeWidth={5} /></g>
      <T x={180} y={262} s={18} c="#2a4a7a">TOP PERFORMER</T>
      <Stars5 x={180} y={300} s={1.3} />
      <T x={180} y={356} s={24} c="#2a8a4a" o={o}>YOU</T>
    </Still>
  );
};
export const PrClap: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#2c3444" /><Rf x={0} y={440} w={360} h={200} c="#4a3a2e" />
      {[0, 1, 2, 3, 4].map((i) => <Person key={i} x={50 + i * 65} y={440} s={1.6} c={['#4a6a8a', '#8a4a5a', '#5a5a3a', '#3a3a5a', '#6a4a8a'][i]} tilt={Math.sin(t * 14 + i) * 4} />)}
      {[0, 1, 2].map((i) => { const ph = (t * 1.6 + i * 0.33) % 1; return <T key={i} x={70 + i * 110} y={330 - ph * 60} s={14} c="#f9d77a" o={1 - ph}>CLAP</T>; })}
    </Still>
  );
};
export const PrEgo: React.FC = () => {
  const t = useT();
  const f = ez(t, 0.1, 1.1, 0.15, 0.95);
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <g shapeRendering="auto"><rect x={150} y={200} width={60} height={200} rx={30} fill="none" stroke="#e8ecf2" strokeWidth={5} /><rect x={158} y={208 + 184 * (1 - f)} width={44} height={184 * f} rx={22} fill={f > 0.7 ? '#e05a3a' : '#f9c83a'} /></g>
      <T x={180} y={440} s={22} c="#ffffff">EGO</T>
    </Still>
  );
};
export const PrBubbles: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a2418" />
      <Glow x={180} y={330} r={110} c="#f9d77a" o={0.35} />
      {['WELL DONE', 'THE BEST', 'NONE LIKE HIM'].map((w, i) => { const o = ez(t, i * 0.4, i * 0.4 + 0.3, 0, 1); const bx = [110, 250, 170][i], by = [270, 300, 390][i]; return <g key={w} opacity={o}><Bubble x={bx} y={by} w={w.length * 8 + 24} h={26} c="#f4e8c8" tail={i === 1 ? 'r' : 'l'} /><T x={bx} y={by + 4} s={10} c="#3a2a10">{w}</T></g>; })}
    </Still>
  );
};
export const PrBook: React.FC<{label?: string}> = ({label = 'AL-ADAB AL-MUFRAD'}) => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#14120e" />
      <Glow x={180} y={330} r={140} c="#f9d77a" o={ez(t, 0, 0.8, 0.2, 0.6)} />
      <g shapeRendering="auto"><rect x={100} y={250} width={160} height={190} rx={6} fill="#2f5a3a" stroke="#c8a040" strokeWidth={4} /><rect x={112} y={262} width={136} height={166} rx={4} fill="none" stroke="#c8a040" strokeWidth={1.5} /><rect x={254} y={256} width={10} height={180} fill="#e8dcc0" /></g>
      <T x={180} y={350} s={label.length > 12 ? 11 : 14} c="#f9d77a">{label}</T>
    </Still>
  );
};
export const PrMute: React.FC = () => {
  const t = useT();
  const fade = ez(t, 0.5, 1.4, 0, 1);
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#10141e" />
      {PRAISE.slice(0, 4).map((w, i) => { const bx = [110, 250, 120, 240][i], by = [250, 280, 340, 370][i] - fade * 40; return <g key={w} opacity={1 - fade * 0.85}><Bubble x={bx} y={by} w={w.length * 8 + 24} h={26} c={fade > 0.3 ? '#8a8e98' : '#f9d77a'} /><T x={bx} y={by + 4} s={10} c="#1a1e28">{w}</T></g>; })}
      <T x={180} y={450} s={18} c="#ffffff">WHAT THEY SAY</T>
    </Still>
  );
};
export const PrHidden: React.FC = () => {
  const t = useT();
  const clean = ez(t, 0.3, 1.4, 0, 1);
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#10141e" />
      <Glow x={180} y={320} r={120} c="#f9d77a" o={clean * 0.6} />
      <g shapeRendering="auto"><rect x={110} y={250} width={140} height={120} rx={8} fill="#3a3e4a" /><rect x={110} y={250} width={140} height={28} rx={8} fill={clean > 0.5 ? '#f9d77a' : '#2a2e38'} /><rect x={170} y={300} width={20} height={26} rx={4} fill="#1a1e28" /></g>
      {[0, 1, 2, 3].map((i) => <Rf key={i} x={124 + i * 30} y={290 + (i % 2) * 40} w={14} h={14} c="#0a0c12" o={(1 - clean) * 0.9} />)}
      <T x={180} y={430} s={18} c="#ffffff">WHAT THEY DON'T KNOW</T>
    </Still>
  );
};
export const PrBetter: React.FC = () => {
  const t = useT();
  const g = ez(t, 0.2, 1.2, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={320} r={150} c="#f9d77a" o={g} />
      <g shapeRendering="auto" opacity={g}><ellipse cx={180} cy={320} rx={60} ry={96} fill="none" stroke="#f9d77a" strokeWidth={3} /></g>
      <Person x={180} y={400} s={2.6} c="#2f6a4a" />
      <Sparks t={t} x={110} y={420} w={140} n={20} seed="pb" />
      <T x={180} y={460} s={17} c="#f9d77a" o={g}>BETTER THAN THEY THINK</T>
    </Still>
  );
};
export const PrDoor: React.FC = () => {
  const t = useT();
  const close = ez(t, 0.3, 1.1, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#d8dce2" /><Rf x={0} y={450} w={360} h={190} c="#a8acb4" />
      <g shapeRendering="auto"><rect x={110} y={210} width={140} height={240} fill="#2c3444" /><rect x={110} y={210} width={140 * (0.25 + close * 0.75)} height={240} fill="#8a6a4a" /><circle cx={110 + 140 * (0.25 + close * 0.75) - 14} cy={330} r={5} fill="#d8c08a" /><rect x={130} y={180} width={100} height={22} rx={3} fill="#1a1e28" /></g>
      <T x={180} y={196} s={10} c="#ffffff">CONF ROOM B</T>
    </Still>
  );
};
export const PrDesk: React.FC = () => {
  const t = useT();
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#2c3444" />
      <Person x={180} y={400} s={2.4} c="#2f6a4a" />
      <g shapeRendering="auto"><rect x={0} y={400} width={360} height={240} fill="#6a5a4a" /><rect x={120} y={330} width={120} height={70} rx={6} fill="#c8ccd4" /><rect x={126} y={336} width={108} height={58} fill="#2a4a7a" /><rect x={100} y={398} width={160} height={8} rx={3} fill="#a8acb4" /></g>
      {[0, 1, 2].map((i) => <Rf key={i} x={136} y={346 + i * 14} w={Math.max(0, Math.min(80, (t * 60 - i * 40)))} h={5} c="#8ab0e0" />)}
    </Still>
  );
};

// ================= 2. "I LOVE YOU FOR ALLAH" =================
// Outside a suburban masjid after Jummah (flag on the pole). Frame 0: a phone with the incoming text "I love you for the sake of
// Allah". The line: the reply bubble appears in gold and a gold thread links the two friends; apply: they embrace.
const LoveChat: React.FC<{t: number; reply: number}> = ({t, reply}) => (
  <>
    <T x={0} y={-90} s={9} c="#6a7282">Yusuf</T>
    <Bubble x={-8} y={-48} w={108} h={48} c="#e4e6ec" />
    <T x={-8} y={-52} s={9.5} c="#222">I love you for</T><T x={-8} y={-38} s={9.5} c="#222">the sake of Allah</T>
    {reply > 0 ? <g opacity={reply}><Bubble x={6} y={22} w={110} h={62} c="#d8a82a" tail="r" /><T x={6} y={10} s={9} c="#fff">May the One for</T><T x={6} y={24} s={9} c="#fff">whose sake you love</T><T x={6} y={38} s={9} c="#fff">me, love you</T></g>
      : <g shapeRendering="auto">{[0, 1, 2].map((i) => <circle key={i} cx={30 + i * 12} cy={20} r={4} fill="#a8acb4" opacity={0.4 + 0.6 * ((Math.floor(t * 4) + i) % 3 === 0 ? 1 : 0)} />)}</g>}
  </>
);
const Masjid: React.FC<{t: number}> = ({t}) => (
  <g>
    <g shapeRendering="auto"><rect x={60} y={230} width={240} height={140} fill="#e8dcc8" /><path d="M130 230 Q180 150 230 230 Z" fill="#c8a860" /><rect x={250} y={150} width={22} height={220} fill="#e8dcc8" /><path d="M246 150 L261 120 L276 150 Z" fill="#c8a860" /><path d="M160 370 L160 310 Q180 286 200 310 L200 370 Z" fill="#6a4a32" />{[90, 230].map((x) => <path key={x} d={`M${x} 300 L${x} 270 Q${x + 12} 256 ${x + 24} 270 L${x + 24} 300 Z`} fill="#8ab0d0" />)}</g>
    <Flag x={30} y={240} s={0.6} t={t} />
  </g>
);
export const LoveWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t);
  const apply = mode === 'apply';
  const hook = mode === 'hook';
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={['#6aa8e0', '#84b8e8', '#9ec8ee', '#b8d8f2', '#d2e6f6']} />
      <g opacity={hook ? 0.35 : 1}><Masjid t={t} /></g>
      <Rf x={0} y={370} w={360} h={270} c="#8a8a84" /><Rf x={0} y={366} w={360} h={6} c="#b8b8b0" />
      {!hook && <>
        <Person x={apply ? 166 : 90} y={440} s={1.8} c="#2f6a4a" tilt={apply ? 8 : 0} /><Person x={apply ? 194 : 270} y={440} s={1.8} c="#4a5a8a" tilt={apply ? -8 : 0} />
        {(g1 > 0 || apply) && <><Glow x={180} y={390} r={90} c="#f9d77a" o={apply ? 0.8 : g1} />{!apply && <g shapeRendering="auto" opacity={g1}><path d={`M90 375 Q180 ${330 - g1 * 20} 270 375`} stroke="#f9d77a" strokeWidth={3} fill="none" /><Heart x={180} y={330} s={0.5} /></g>}</>}
        {(g1 > 0 || apply) && <Sparks t={t} x={130} y={420} w={100} seed="lv" />}
      </>}
      {hook ? <Phone x={180} y={385} s={0.95}><LoveChat t={t} reply={0} /></Phone> : !apply && <Phone x={180} y={250} s={0.55}><LoveChat t={t} reply={g1} /></Phone>}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- love inserts ---
export const LvText: React.FC<{reply?: boolean}> = ({reply}) => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <Phone x={180} y={330} s={1.2}><LoveChat t={t} reply={reply ? ez(t, 0.3, 0.7, 0, 1) : 0} /></Phone>
    </Still>
  );
};
export const LvJummah: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#6aa8e0', '#84b8e8', '#9ec8ee', '#b8d8f2', '#d2e6f6']} />
      <Masjid t={t} />
      <Rf x={0} y={370} w={360} h={270} c="#8a8a84" />
      {[0, 1, 2, 3].map((i) => <Person key={i} x={ez(t, 0, 2, 180, 60 + i * 80)} y={ez(t, 0, 2, 380, 440)} s={1.6} c={['#2f6a4a', '#4a5a8a', '#8a4a5a', '#5a5a3a'][i]} />)}
      <g shapeRendering="auto"><rect x={110} y={196} width={140} height={22} rx={4} fill="#1a2a4a" /></g>
      <T x={180} y={212} s={11} c="#f9d77a">JUMMAH · 1:30 PM</T>
    </Still>
  );
};
export const LvThanks: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <Phone x={180} y={330} s={1.2}>
        <T x={0} y={-90} s={9} c="#6a7282">Yusuf</T>
        <Bubble x={-8} y={-48} w={108} h={48} c="#e4e6ec" /><T x={-8} y={-52} s={9.5} c="#222">I love you for</T><T x={-8} y={-38} s={9.5} c="#222">the sake of Allah</T>
        <g opacity={ez(t, 0.4, 0.7, 0, 1)}><Bubble x={30} y={10} w={60} h={26} c="#2a7ad8" tail="r" /><T x={30} y={14} s={10} c="#fff">thanks</T></g>
      </Phone>
    </Still>
  );
};
export const LvHeart: React.FC = () => {
  const t = useT();
  const s = 1.6 + Math.sin(t * 6) * 0.08;
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#2a1a1e" />
      <Glow x={180} y={310} r={140} c="#f9d77a" o={0.6} />
      <Heart x={180} y={310} s={s} />
      <T x={180} y={420} s={18} c="#ffffff">FOR THE SAKE OF ALLAH</T>
    </Still>
  );
};
export const LvWords: React.FC<{text: string; c?: string; bg?: string}> = ({text, c = '#ffffff', bg = '#10141e'}) => {
  const t = useT();
  const o = ez(t, 0, 0.3, 0, 1);
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c={bg} />
      <g transform={`translate(180 320) scale(${ez(t, 0, 0.4, 0.7, 1)})`}><Bubble x={0} y={0} w={text.length * 15 + 50} h={70} c={c === '#ffffff' ? '#2a2e3a' : '#3a2e10'} /><T x={0} y={11} s={30} c={c} o={o}>{text}</T></g>
    </Still>
  );
};
export const LvSteps: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Bands c={['#f0a870', '#f4c090', '#f6d4ac', '#f0d0a0', '#e8c090']} />
      <Rf x={0} y={380} w={360} h={260} c="#d8a868" />
      {Array.from({length: 8}, (_, i) => <g key={i} shapeRendering="auto" opacity={ez(t, i * 0.15, i * 0.15 + 0.1, 0, 1)}><ellipse cx={60 + i * 34} cy={470 - i * 10 + (i % 2) * 14} rx={7} ry={11} fill="#a87838" /></g>)}
      <Glow x={330} y={380} r={60} c="#fff1b0" o={0.7} />
    </Still>
  );
};
export const LvLink: React.FC = () => {
  const t = useT();
  const g = ez(t, 0, 0.8, 0, 1);
  return (
    <Still fy={340}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={330} r={150} c="#f9d77a" o={g} />
      <Person x={100} y={440} s={2.2} c="#2f6a4a" /><Person x={260} y={440} s={2.2} c="#4a5a8a" />
      <g shapeRendering="auto" opacity={g}><path d={`M100 330 Q180 ${300 - g * 30} 260 330`} stroke="#f9d77a" strokeWidth={4} fill="none" /></g>
      <Heart x={180} y={290} s={0.8} o={g} />
    </Still>
  );
};
export const LvSend: React.FC = () => {
  const t = useT();
  const typed = 'I love you for the sake of Allah'.slice(0, Math.floor(t * 22));
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <Phone x={180} y={330} s={1.2}>
        <T x={0} y={-90} s={9} c="#6a7282">Mom</T>
        <g shapeRendering="auto"><rect x={-56} y={70} width={112} height={26} rx={12} fill="#e4e6ec" /></g>
        <T x={-50} y={87} s={7.5} c="#222" a="start">{typed}</T>
        {t > 1.6 && <><Bubble x={8} y={30} w={108} h={40} c="#2a7ad8" tail="r" /><T x={8} y={27} s={9} c="#fff">I love you for</T><T x={8} y={40} s={9} c="#fff">the sake of Allah</T></>}
      </Phone>
    </Still>
  );
};

// ================= 3. LIFE OUT OF CONTROL (Ya Hayyu ya Qayyum) =================
// One faceless figure with four things whirling around them: a bill, a house (family), a briefcase (work), a scribble (your head).
// Frame 0: close on the whirl, red-tinged. Line 1 a gold light and the whirl slows; line 2 the four things settle into a neat row;
// line 3 a gold dome over the figure. Apply: sunrise colours.
const Thing: React.FC<{k: number; x: number; y: number; s?: number; calm?: number}> = ({k, x, y, s = 1, calm = 0}) => (
  <g shapeRendering="auto" transform={`translate(${x} ${y}) scale(${s})`}>
    {k === 0 && <><rect x={-16} y={-12} width={32} height={24} rx={2} fill="#f4f0e4" /><rect x={-12} y={-6} width={18} height={3} fill="#c0392b" /><rect x={-12} y={2} width={24} height={2} fill="#a8a8a8" /></>}
    {k === 1 && <><path d="M-16 0 L0 -16 L16 0 Z" fill="#c0503a" /><rect x={-12} y={0} width={24} height={16} fill="#e8d8b8" /><rect x={-3} y={6} width={6} height={10} fill="#6a4a32" /></>}
    {k === 2 && <><rect x={-16} y={-8} width={32} height={22} rx={3} fill="#6a4a32" /><rect x={-6} y={-14} width={12} height={7} rx={2} fill="none" stroke="#6a4a32" strokeWidth={3} /></>}
    {k === 3 && (calm > 0.5 ? <circle cx={0} cy={0} r={12} fill="none" stroke="#e8ecf2" strokeWidth={3} /> : <path d="M-14 0 C-14 -14 10 -14 10 -2 C10 8 -8 8 -8 -2 C-8 -8 4 -8 4 -2 M-14 4 C-6 16 12 12 14 -4" stroke="#e8ecf2" strokeWidth={2.5} fill="none" />)}
  </g>
);
export const HayyWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const step = stepOf(mode, n, total);
  const g1 = fadeIn(mode, step, 1, t), g2 = fadeIn(mode, step, 2, t), g3 = fadeIn(mode, step, 3, t);
  const apply = mode === 'apply';
  const settle = apply ? 1 : g2;
  const speed = mode === 'hook' || mode === 'lean' ? 3.2 : mode === 'snap' ? 2 : 2 - 1.6 * g1;
  const chaos = 1 - Math.max(g1 * 0.6, settle);
  return (
    <Stage cam={loopCam(mode, t, 180, 300, 380)}>
      <Bands c={apply ? ['#f0a870', '#f4c090', '#f6d4ac', '#cfe0ee', '#9ec8ee'] : ['#1a1424', '#24182c', '#301c30', '#3c2030', '#48242e']} />
      {!apply && <Stars t={t} n={30} h={300} />}
      <Glow x={180} y={300} r={160} c={g1 > 0 || apply ? '#f9d77a' : '#e05a3a'} o={g1 > 0 || apply ? 0.5 : 0.35 * chaos} />
      <Rf x={0} y={480} w={360} h={160} c={apply ? '#8a7a68' : '#1a1218'} />
      {(g3 > 0 || apply) && <g shapeRendering="auto" opacity={apply ? 1 : g3}><ellipse cx={180} cy={380} rx={100} ry={120} fill="#f9d77a" opacity={0.12} /><ellipse cx={180} cy={380} rx={100} ry={120} fill="none" stroke="#f9d77a" strokeWidth={2.5} /></g>}
      <Person x={180} y={480} s={2} c="#2f6a4a" tilt={Math.sin(t * 7) * 4 * chaos} />
      {[0, 1, 2, 3].map((k) => {
        const a = t * speed + k * (Math.PI / 2) + Math.PI / 4;
        const ox = 180 + Math.cos(a) * (80 + Math.sin(t * 5 + k) * 10 * chaos), oy = 300 + Math.sin(a) * 40 + Math.sin(t * 9 + k) * 8 * chaos;
        const rx = 105 + k * 50, ry = 530;
        return <Thing key={k} k={k} x={ox + (rx - ox) * settle} y={oy + (ry - oy) * settle} s={mode === 'hook' ? 1.5 : 1.3} calm={settle} />;
      })}
      {settle > 0 && <g shapeRendering="auto" opacity={settle}><rect x={80} y={548} width={200} height={5} rx={2} fill="#c8a040" /></g>}
      {(g3 > 0 || apply) && <Sparks t={t} x={120} y={460} w={120} seed="hy" />}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// --- hayy inserts ---
export const HyBills: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2a2430" />
      {[0, 1, 2, 3].map((i) => <g key={i} shapeRendering="auto" transform={`translate(${180 + (i - 1.5) * 18} ${ez(t, i * 0.12, i * 0.12 + 0.3, 200, 330 - i * 10)}) rotate(${(i - 1.5) * 8})`}><rect x={-70} y={-48} width={140} height={96} fill="#f4f0e4" stroke="#c8c0b0" strokeWidth={2} /><rect x={-56} y={-34} width={60} height={6} fill="#c0392b" /><rect x={-56} y={-14} width={110} height={4} fill="#a8a8a8" /><rect x={-56} y={-2} width={90} height={4} fill="#a8a8a8" /></g>)}
      <T x={180} y={330} s={26} c="#c0392b">OVERDUE</T>
    </Still>
  );
};
export const HyFamily: React.FC = () => {
  const t = useT();
  const ring = Math.floor(t * 6) % 2;
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10121c" />
      <Phone x={180} y={330} s={1.1}>
        <rect x={-62} y={-110} width={124} height={220} rx={10} fill="#1e2a3a" />
        <circle cx={0} cy={-30} r={30} fill="#4a5a6a" />
        <T x={0} y={-20} s={20} c="#fff">M</T>
        <T x={0} y={30} s={14} c="#fff">Mom</T><T x={0} y={50} s={9} c="#a8b0c0">calling...</T>
        <circle cx={0} cy={84} r={16} fill={ring ? '#2a9a4a' : '#3ab85a'} />
      </Phone>
    </Still>
  );
};
export const HyWork: React.FC = () => {
  const t = useT();
  const nmail = Math.min(99, Math.floor(t * 120));
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#2c3444" />
      <g shapeRendering="auto"><rect x={70} y={250} width={220} height={140} rx={8} fill="#c8ccd4" /><rect x={78} y={258} width={204} height={124} fill="#f4f6fa" /><rect x={50} y={390} width={260} height={10} rx={4} fill="#a8acb4" /><circle cx={262} cy={262} r={20} fill="#e03a2a" /></g>
      <T x={262} y={268} s={13} c="#fff">{nmail >= 99 ? '99+' : nmail}</T>
      {[0, 1, 2, 3, 4].map((i) => <Rf key={i} x={92} y={280 + i * 20} w={150} h={10} c={i % 2 ? '#d8dce2' : '#e8ecf2'} />)}
    </Still>
  );
};
export const HyHead: React.FC<{calm?: boolean}> = ({calm}) => {
  const t = useT();
  const c = calm ? ez(t, 0.2, 1.4, 0, 1) : 0;
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c={calm ? '#0e1a14' : '#1a1218'} />
      <g transform="translate(0 120)">
      {calm && <Glow x={180} y={260} r={120} c="#f9d77a" o={c} />}
      <g shapeRendering="auto"><circle cx={180} cy={280} r={70} fill="#c99a6e" /><rect x={110} y={350} width={140} height={120} rx={30} fill="#2f6a4a" /></g>
      <g shapeRendering="auto" opacity={1 - c} transform={`rotate(${t * 60} 180 200)`}><path d="M130 200 C130 150 230 150 230 200 C230 240 150 240 150 200 C150 170 210 170 210 200 C210 220 170 220 170 200" stroke="#e05a3a" strokeWidth={4} fill="none" /></g>
      {calm && <g shapeRendering="auto" opacity={c}><circle cx={180} cy={190} r={26} fill="none" stroke="#f9d77a" strokeWidth={4} /></g>}
      </g>
    </Still>
  );
};
export const HyWhirl: React.FC = () => {
  const t = useT();
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#1a1218" />
      <Glow x={180} y={320} r={150} c="#e05a3a" o={0.4} />
      {[0, 1, 2, 3].map((k) => { const a = t * 5 + k * (Math.PI / 2); return <Thing key={k} k={k} x={180 + Math.cos(a) * 100} y={320 + Math.sin(a) * 60} s={2.2} />; })}
      <g shapeRendering="auto"><path d="M140 440 Q160 420 180 440 Q200 420 220 440" stroke="#c99a6e" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      <T x={180} y={220} s={16} c="#ffffff">NOTHING IN YOUR HANDS</T>
    </Still>
  );
};
export const HySun: React.FC<{which?: 'both' | 'morning' | 'evening'}> = ({which = 'both'}) => {
  const t = useT();
  const up = ez(t, 0, 1.4, 0, 1);
  return (
    <Still fy={330}>
      {which !== 'evening' && <g><Bands c={['#7ab0e0', '#a8c8e8', '#f6d4ac', '#f4c090', '#f0a870']} /></g>}
      {which === 'evening' && <Bands c={['#1a1a3a', '#3a2a5a', '#7a4a6a', '#c0686a', '#f09a6a']} />}
      {which === 'both' && <Rf x={180} y={0} w={180} h={640} c="#1a1a3a" o={0.85} />}
      {which !== 'evening' && <g shapeRendering="auto"><circle cx={which === 'both' ? 90 : 180} cy={420 - up * 120} r={34} fill="#ffd36a" /></g>}
      {which !== 'morning' && <g shapeRendering="auto"><circle cx={which === 'both' ? 270 : 180} cy={300 + up * 60} r={30} fill={which === 'both' ? '#f4ecd0' : '#ff9a4a'} /></g>}
      <Rf x={0} y={430} w={360} h={210} c="#2a2430" />
      {which === 'both' && <><T x={90} y={480} s={16} c="#f9d77a">MORNING</T><T x={270} y={480} s={16} c="#f9d77a">EVENING</T></>}
    </Still>
  );
};
export const HyNames: React.FC = () => {
  const t = useT();
  const a = ez(t, 0, 0.5, 0, 1), b = ez(t, 0.9, 1.4, 0, 1);
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={320} r={160} c="#f9d77a" o={0.7} />
      <T x={180} y={300} s={26} c="#f9d77a" o={a}>THE EVER-LIVING</T>
      <T x={180} y={350} s={26} c="#f9d77a" o={b}>THE SUSTAINER</T>
    </Still>
  );
};
export const HyDua: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#10141e" />
      <Glow x={180} y={200} r={150} c="#f9d77a" o={ez(t, 0, 1, 0.2, 0.8)} />
      <g shapeRendering="auto"><path d="M110 380 Q100 320 140 300 L160 300 Q170 330 160 380 Z" fill="#c99a6e" /><path d="M250 380 Q260 320 220 300 L200 300 Q190 330 200 380 Z" fill="#c99a6e" /><rect x={100} y={380} width={160} height={120} rx={20} fill="#2f6a4a" /></g>
      <Sparks t={t} x={120} y={320} w={120} seed="hd" />
      <T x={180} y={540} s={17} c="#ffffff">BY YOUR MERCY I SEEK HELP</T>
    </Still>
  );
};
export const HySort: React.FC = () => {
  const t = useT();
  return (
    <Still fy={330}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={330} r={150} c="#f9d77a" o={0.4} />
      <g shapeRendering="auto"><rect x={50} y={372} width={260} height={8} rx={3} fill="#c8a040" /></g>
      {[0, 1, 2, 3].map((k) => { const p = ez(t, k * 0.25, k * 0.25 + 0.4, 0, 1); return <g key={k}><Thing k={k} x={80 + k * 66} y={200 + p * 150} s={2} calm={p} />{p >= 1 && <T x={80 + k * 66} y={410} s={18} c="#7ad87a">✓</T>}</g>; })}
      <T x={180} y={470} s={18} c="#ffffff">ALL OF MY AFFAIRS</T>
    </Still>
  );
};
export const HyBlink: React.FC = () => {
  const t = useT();
  const shut = Math.max(0, 1 - Math.abs(t - 0.6) * 5);
  return (
    <Still fy={320}>
      <Rf x={0} y={0} w={360} h={640} c="#0e1a14" />
      <Glow x={180} y={310} r={150} c="#f9d77a" o={0.8} />
      <Rf x={0} y={0} w={360} h={320 * shut} c="#000" /><Rf x={0} y={640 - 320 * shut} w={360} h={320 * shut} c="#000" />
      <T x={180} y={300} s={22} c="#f9d77a">NOT EVEN FOR</T><T x={180} y={334} s={22} c="#f9d77a">A MOMENT</T>
    </Still>
  );
};
