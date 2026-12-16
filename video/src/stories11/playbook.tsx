import React from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, random, spring, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import ayat from '../data/ayat.json';
import {PixG} from '../components/Pix';
import {QURAN_FONT} from '../components/AyahCard';
import {PAL} from '../alfil/sprites';
import {AMIR} from '../characters/amir';
import {EndCard, endCardDefaults} from '../EndCard';
import {Stage, Rf, cam, ez, useT, F, Flash} from '../fx/fx';
import {Bands, Stars, Rain, nunito, HadithCard} from '../fx/scenes';
import {SfxTrack, Cue} from '../fx/Timeline';

// "1 DUA" playbook (owner's PDF, Dec 3): hook, lean, snapback, proof, teach, apply, CTA, loop.
// The Prophet ﷺ, companions, narrators and angels are never shown. Shaytan only as sparks. When a narrator is named,
// Amir is off screen (empty masjid + quote card). Dua Arabic comes from src/data/duas.json (Hisn al-Muslim dataset).

export type Mode = 'hook' | 'lean' | 'snap' | 'teach' | 'apply';
export type WorldProps = {mode: Mode; n: number; total: number};
const useSec = () => useCurrentFrame() / useVideoConfig().fps;

// ---------- the protection bubble: 4 panels, lit one per taught line ----------
export const Bubble: React.FC<{cx: number; cy: number; r?: number; level: number; pieces?: number; total?: number; t: number}> = ({cx, cy, r = 70, level, pieces, total = 4, t}) => {
  if (level <= 0.01) return null;
  const lit = pieces ?? total;
  const arcs = Array.from({length: total}, (_, i) => {
    const a0 = Math.PI + (i / total) * Math.PI, a1 = Math.PI + ((i + 1) / total) * Math.PI;
    return {i, d: `M${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r} A${r} ${r} 0 0 1 ${cx + Math.cos(a1) * r} ${cy + Math.sin(a1) * r}`, on: i < lit};
  });
  const glow = 0.8 + 0.2 * Math.sin(t * 4);
  return (
    <g shapeRendering="auto" opacity={level}>
      <ellipse cx={cx} cy={cy} rx={r} ry={r} fill="#9fe8ff" opacity={0.08 * glow * (lit / total)} />
      <path d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#9fe8ff" strokeWidth={1} opacity={0.25} />
      {arcs.map((a) => <path key={a.i} d={a.d} fill="none" stroke={a.on ? '#bff3ff' : '#4a6a7a'} strokeWidth={a.on ? 4 : 2} opacity={a.on ? glow : 0.4} />)}
      {Array.from({length: 10}, (_, i) => { const a = Math.PI + (i / 9) * Math.PI; return <rect key={i} x={cx + Math.cos(a) * r - 1.5} y={cy + Math.sin(a) * r - 1.5} width={3} height={3} fill="#fff" opacity={i / 9 <= lit / total ? glow : 0.15} />; })}
      <ellipse cx={cx} cy={cy + 2} rx={r} ry={8} fill="none" stroke="#bff3ff" strokeWidth={2} opacity={0.5 * (lit / total)} />
    </g>
  );
};
export const bubbleState = (mode: Mode, n: number, total: number, t: number) => {
  if (mode === 'hook' || mode === 'apply') return {level: 1, pieces: total};
  if (mode === 'lean') return {level: Math.max(0, 1 - ez(t, 0.8, 2.2, 0, 1)), pieces: total};
  if (mode === 'snap') return {level: ez(t, 0.2, 1.2, 0, 1), pieces: total};
  return {level: 1, pieces: n};
};
// light beam that drops in on the snapback
export const Beam: React.FC<{t: number; x?: number}> = ({t, x = 180}) => {
  const o = ez(t, 0, 0.5, 0, 1) * (1 - ez(t, 2.5, 4, 0, 0.6));
  return <g shapeRendering="auto" opacity={o}><polygon points={`${x - 20},0 ${x + 20},0 ${x + 70},640 ${x - 70},640`} fill="#fff6d0" opacity={0.25} /><polygon points={`${x - 6},0 ${x + 6},0 ${x + 20},640 ${x - 20},640`} fill="#fffdf2" opacity={0.35} /></g>;
};
const amir = (pose: keyof typeof AMIR.poses, x: number, y: number, s = 3) => <PixG rows={AMIR.poses[pose]} palette={PAL} x={x} y={y} s={s} smooth />;

// ---------- overlays ----------
// frame-0 title: small "1 DUA" on top, the claim big underneath, 2-3 colours, never fades in
export const DuaTitle: React.FC<{kind?: string; lines: [string, string][]; sub?: string}> = ({kind = '1 DUA', lines, sub}) => (
  <div style={{position: 'absolute', top: 170, left: 40, right: 40, textAlign: 'center', fontFamily: nunito, fontWeight: 900, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.55)'}}>
    <div style={{display: 'inline-block', fontSize: 58, color: '#0b1a14', background: '#f9d77a', padding: '4px 28px', borderRadius: 16, WebkitTextStroke: '0', letterSpacing: 4}}>{kind}</div>
    {lines.map(([text, color], i) => <div key={i} style={{fontSize: 112, lineHeight: 1.02, color, marginTop: i ? 0 : 18}}>{text}</div>)}
    {sub && <div style={{fontSize: 52, color: '#ffffff', marginTop: 12}}>{sub}</div>}
  </div>
);
// pain / tick chips that pop one per phrase
export const Chips: React.FC<{items: [number, string][]; top?: number; tick?: boolean}> = ({items, top = 1180, tick}) => {
  const t = useSec();
  const {fps} = useVideoConfig();
  return (
    <div style={{position: 'absolute', top, left: 50, right: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      {items.map(([at, text], i) => { if (t < at) return null; const s = spring({frame: Math.round((t - at) * fps), fps, config: {damping: 11, mass: 0.5}}); return (
        <div key={i} style={{transform: `scale(${interpolate(s, [0, 1], [0.4, 1])}) rotate(${(i % 2 ? 1.5 : -1.5)}deg)`, background: tick ? '#1f7a4a' : '#16161c', color: tick ? '#fff' : '#ffd36a', border: `4px solid ${tick ? '#7ee0a8' : '#ffd36a'}`, borderRadius: 40, padding: '14px 34px', fontFamily: nunito, fontWeight: 900, fontSize: 52, boxShadow: '0 8px 0 rgba(0,0,0,.4)'}}>{tick ? '✓ ' : ''}{text}</div>
      ); })}
    </div>
  );
};
// one bold tilted stamp that slams on
export const Stamp: React.FC<{text: string; top?: number; color?: string}> = ({text, top = 860, color = '#d8342a'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 9, mass: 0.6, stiffness: 180}});
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `rotate(-8deg) scale(${interpolate(s, [0, 1], [2.4, 1])})`, opacity: Math.min(1, s * 2), border: `10px solid ${color}`, color, borderRadius: 18, padding: '10px 34px', fontFamily: nunito, fontWeight: 900, fontSize: 84, letterSpacing: 3, background: 'rgba(255,248,235,.92)', boxShadow: '0 10px 0 rgba(0,0,0,.35)'}}>{text}</div>
    </div>
  );
};
// lesson card: gold Arabic on a dark band, transliteration under it, English
export const LessonCard: React.FC<{n: number; total: number; ar: string; tr: string; en: string}> = ({n, total, ar, tr, en}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 14, mass: 0.6}});
  return (
    <div style={{position: 'absolute', top: 130, left: 50, right: 50, transform: `translateY(${interpolate(s, [0, 1], [-40, 0])}px)`, opacity: s, background: 'rgba(8,14,20,.88)', border: '4px solid #d4a73a', borderRadius: 28, padding: '22px 30px 28px', textAlign: 'center', boxShadow: '0 12px 0 rgba(0,0,0,.35)'}}>
      <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 30, color: '#d4a73a', letterSpacing: 4}}>LINE {n} / {total}</div>
      <div style={{fontFamily: QURAN_FONT, fontSize: ar.length > 60 ? 54 : 66, lineHeight: 1.85, color: '#f9d77a', direction: 'rtl'}}>{ar}</div>
      <div style={{fontFamily: nunito, fontWeight: 800, fontStyle: 'italic', fontSize: 38, color: '#cfe6ff', lineHeight: 1.2}}>{tr}</div>
      <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 46, color: '#ffffff', lineHeight: 1.15, marginTop: 12}}>{en}</div>
    </div>
  );
};
export const BigLabel: React.FC<{text: string; top?: number}> = ({text, top = 300}) => (
  <div style={{position: 'absolute', top, left: 40, right: 40, textAlign: 'center', fontFamily: nunito, fontWeight: 900, fontSize: 110, color: '#f9d77a', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(0,0,0,.5)'}}>{text}</div>
);
export const Guardrail: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', top: 1480, left: 70, right: 70, textAlign: 'center', fontFamily: nunito, fontWeight: 800, fontSize: 42, color: '#ffffff', background: 'rgba(0,0,0,.6)', borderRadius: 20, padding: '16px 24px'}}>{text}</div>
);
// the empty masjid behind the proof (nobody acting out the narrator)
export const EmptyMasjid: React.FC = () => {
  const t = useT();
  return (
    <Stage cam={cam(ez(t, 0, 8, 1.05, 1.2), 180, 420)}>
      <Rf x={0} y={0} w={360} h={640} c="#10241f" />
      {[0, 120, 240].map((x, i) => <g key={i}><Rf x={x + 10} y={120} w={100} h={380} c="#1c3a33" /><g shapeRendering="auto"><path d={`M${x + 20} 500 L${x + 20} 220 Q${x + 60} 150 ${x + 100} 220 L${x + 100} 500 Z`} fill="#0b1c18" /></g></g>)}
      <g shapeRendering="auto" opacity={0.5 + 0.1 * Math.sin(t * 2)}><polygon points="150,0 210,0 260,520 100,520" fill="#fff6d0" opacity={0.12} /></g>
      <Rf x={0} y={500} w={360} h={140} c="#6e2424" />{Array.from({length: 6}, (_, i) => <Rf key={i} x={0} y={510 + i * 22} w={360} h={2} c="#541b1b" />)}
      {Array.from({length: 14}, (_, i) => { const life = (t * 0.25 + random('em' + i)) % 1; return <Rf key={i} x={110 + random('ex' + i) * 140} y={480 - life * 360} w={2} h={2} c="#fff6d0" o={(1 - life) * 0.7} />; })}
    </Stage>
  );
};
// phone moment: a related ayah, each word lighting in turn, then the SuraLink end card
export const PhoneAyah: React.FC<{refKey: keyof typeof ayat; range: [number, number]; tr: string; label: string}> = ({refKey, range, tr, label}) => {
  const t = useSec();
  const words = ayat[refKey].words.slice(range[0], range[1] + 1);
  const per = 1.1 / words.length;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0e1a2e, #1d2c48)', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 820, height: 1480, background: '#f6efdc', borderRadius: 70, border: '14px solid #0b0b10', padding: '120px 50px 50px', boxShadow: '0 30px 60px rgba(0,0,0,.5)', textAlign: 'center'}}>
        <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 40, color: '#24503a'}}>SuraLink</div>
        <div style={{fontFamily: nunito, fontWeight: 800, fontSize: 30, color: '#5b6a60', letterSpacing: 3, marginTop: 30}}>{label}</div>
        <div style={{fontFamily: QURAN_FONT, fontSize: 70, lineHeight: 2, direction: 'rtl', marginTop: 30}}>
          {words.map((w, i) => { const on = t >= i * per; return <span key={i} style={{margin: '0 8px', color: on ? '#b8862a' : '#24503a', background: on && t < (i + 1) * per + 0.15 ? 'rgba(212,167,58,.2)' : 'transparent', borderRadius: 10}}>{w}</span>; })}
        </div>
        <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 44, color: '#1d2b24', lineHeight: 1.2, marginTop: 30, opacity: ez(t, 0.3, 0.8, 0, 1)}}>“{tr}”</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- the 8-beat assembly ----------
export type Line = {ar: string; tr: string; en: string; start: number; end: number};
export type DuaConfig = {
  audio: string; duration: number;
  World: React.FC<WorldProps>;
  title: React.ReactNode;
  hookEnd: number; leanEnd: number; snapEnd: number; proofEnd: number; applyStart: number; ctaStart: number; endCardStart: number; loopStart: number;
  pains: [number, string][]; snapStamp: [number, string]; endStamp?: [number, string];
  proof: {source: string; text: string; gold: string; size?: number};
  lineByLineAt: number; lines: Line[];
  ticks: [number, string][]; guardrail?: [number, string];
  phone: {refKey: keyof typeof ayat; range: [number, number]; tr: string; label: string};
  sfx?: Cue[];
  quiet?: boolean; // owner, Dec 10: no sfx at all (narration only); c.sfx still applies if given
  // owner, Dec 15 (more visuals): timed full-screen cutaways [start, end, scene] over the world, under the text overlays,
  // so a new visual lands every ~2 s on the phrase being spoken. Each one punches in (scale 1.12 -> 1) with a short flash.
  inserts?: [number, number, React.ReactNode][];
};
// a cutaway: quick punch-in + flash
export const Cut: React.FC<{children: React.ReactNode}> = ({children}) => {
  const t = useSec();
  const k = ez(t, 0, 0.22, 1.12, 1);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${k})`}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: ez(t, 0, 0.12, 0.35, 0), pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
export const DuaVideo: React.FC<{c: DuaConfig}> = ({c}) => {
  const total = c.lines.length;
  const W = c.World;
  const seg = (a: number, b: number, el: React.ReactNode, key: string) => <Sequence key={key} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))}>{el}</Sequence>;
  const teachStart = c.proofEnd;
  const sfx: Cue[] = c.quiet ? (c.sfx ?? []) : [
    [0, 'shimmer', 0.5, 3], [c.hookEnd, 'whoosh', 0.35, 1.5], [c.hookEnd + 0.8, 'impact', 0.3, 1.5],
    [c.leanEnd, 'shimmer', 0.55, 3], [c.snapStamp[0], 'impact', 0.6, 1.5], [c.snapEnd, 'whoosh', 0.3, 1.5],
    ...c.lines.map((l): Cue => [l.start, 'ding', 0.22, 1.5]),
    ...c.ticks.map(([t]): Cue => [t, 'pop', 0.5, 0.5]),
    ...(c.endStamp ? [[c.endStamp[0], 'impact', 0.55, 1.5] as Cue] : []),
    [c.ctaStart, 'whoosh', 0.35, 1.5], [c.loopStart, 'shimmer', 0.4, 1.2],
    ...(c.sfx ?? []),
  ];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seg(0, c.hookEnd, <W mode="hook" n={total} total={total} />, 'w0')}
      {seg(c.hookEnd, c.leanEnd, <W mode="lean" n={total} total={total} />, 'w1')}
      {seg(c.leanEnd, c.snapEnd, <W mode="snap" n={total} total={total} />, 'w2')}
      {seg(c.snapEnd, c.proofEnd, <EmptyMasjid />, 'w3')}
      {seg(teachStart, c.lines[0].start, <W mode="teach" n={0} total={total} />, 'w4')}
      {c.lines.map((l, i) => seg(l.start, i + 1 < total ? c.lines[i + 1].start : c.applyStart, <W mode="teach" n={i + 1} total={total} />, 'wl' + i))}
      {seg(c.applyStart, c.ctaStart, <W mode="apply" n={total} total={total} />, 'w5')}
      {seg(c.ctaStart, c.endCardStart, <PhoneAyah {...c.phone} />, 'w6')}
      {seg(c.endCardStart, c.loopStart, <EndCard {...endCardDefaults} />, 'w7')}
      {/* loop: the exact first frame (world + title) so the video replays straight into the hook */}
      {seg(c.loopStart, c.duration, <Freeze frame={0}><AbsoluteFill><W mode="hook" n={total} total={total} />{c.title}</AbsoluteFill></Freeze>, 'w8')}
      {(c.inserts ?? []).map(([a, b, el], i) => seg(a, b, <Cut>{el}</Cut>, 'in' + i))}
      {seg(0, c.hookEnd, c.title, 'o0')}
      {seg(c.hookEnd, c.leanEnd, <Chips items={c.pains.map(([t, s]) => [t - c.hookEnd, s])} top={c.inserts ? 1400 : 1180} />, 'o1')}
      {seg(c.snapStamp[0], c.snapEnd, <Stamp text={c.snapStamp[1]} />, 'o2')}
      {seg(c.snapEnd, c.proofEnd, <HadithCard source={c.proof.source} text={c.proof.text} gold={c.proof.gold} size={c.proof.size ?? 48} />, 'o3')}
      {seg(c.lineByLineAt, c.lines[0].start, <BigLabel text="Line by line." />, 'o4')}
      {c.lines.map((l, i) => seg(l.start, i + 1 < total ? c.lines[i + 1].start : c.applyStart, <LessonCard n={i + 1} total={total} ar={l.ar} tr={l.tr} en={l.en} />, 'ol' + i))}
      {seg(c.applyStart, c.ctaStart, <Chips tick items={c.ticks.map(([t, s]) => [t - c.applyStart, s])} top={300} />, 'o5')}
      {c.endStamp && seg(c.endStamp[0], c.ctaStart, <Stamp text={c.endStamp[1]} top={1100} color="#1f7a4a" />, 'o6')}
      {c.guardrail && seg(c.guardrail[0], c.ctaStart, <Guardrail text={c.guardrail[1]} />, 'o7')}
      {seg(c.leanEnd, c.leanEnd + 0.2, <Flash />, 'f1')}
      <Audio src={staticFile(c.audio)} />
      <SfxTrack cues={sfx} />
    </AbsoluteFill>
  );
};

// ---------- worlds (a fresh setting every video) ----------
// 1. Dusk cliff under a heavy cloud of sins; each line clears the cloud a step and lets light through.
export const CliffWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const clear = mode === 'teach' ? n / total : mode === 'apply' || mode === 'hook' ? 1 : mode === 'snap' ? 0.25 : 0;
  const dark = mode === 'lean' ? ez(t, 0.5, 2, 0, 1) : 1 - clear;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.18), 180, 430)}>
      <Bands c={clear > 0.7 ? ['#f3b27a', '#f6c890', '#f9dcaa', '#fbe8c4', '#fdf1da'] : ['#3a2a3a', '#4a3040', '#6a3a44', '#8a4a48', '#a85a4a']} />
      <g shapeRendering="auto"><circle cx={250} cy={300} r={40} fill="#fff1c0" opacity={0.3 + clear * 0.7} /></g>
      {Array.from({length: 9}, (_, i) => <g key={i} shapeRendering="auto" opacity={dark * 0.95}><ellipse cx={20 + i * 42} cy={110 + (i % 3) * 18} rx={60} ry={40} fill={i % 2 ? '#1e1a26' : '#2a2434'} /></g>)}
      {dark > 0.2 && Array.from({length: 30}, (_, i) => { const y = ((random('dr' + i) * 500 + t * 260) % 500) + 120; return <Rf key={i} x={random('dx' + i) * 360} y={y} w={2} h={10} c="#1a1620" o={dark * 0.8} />; })}
      {clear > 0 && Array.from({length: Math.round(clear * 24)}, (_, i) => { const y = ((random('lr' + i) * 500 + t * 120) % 500) + 100; return <Rf key={'l' + i} x={100 + random('lx' + i) * 160} y={y} w={3} h={3} c="#fff6d0" o={0.8} />; })}
      <g shapeRendering="auto"><path d="M-20 640 L-20 500 L120 470 L240 500 L300 480 L380 520 L380 640 Z" fill="#3a2a22" /></g>
      {clear > 0 && <g shapeRendering="auto" opacity={clear}><polygon points="150,0 210,0 230,480 130,480" fill="#fff6d0" opacity={0.2} /></g>}
      {mode !== 'snap' && amir('dua', 162, 410)}
    </Stage>
  );
};
// 2. Rooftop at night in a storm; the bubble around Amir.
export const RooftopWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const b = bubbleState(mode, n, total, t);
  const flash = mode === 'lean' && Math.floor(t * 3) % 4 === 0;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.15), 180, 450, mode === 'lean' ? Math.sin(t * 30) : 0)}>
      <Bands c={['#070a14', '#0b1020', '#10182c', '#162036', '#1c2840']} />
      {[10, 70, 150, 230, 300].map((x, i) => <g key={i}><Rf x={x} y={260 + (i % 3) * 40} w={60} h={260} c="#0c1220" />{Array.from({length: 6}, (_, k) => <Rf key={k} x={x + 10 + (k % 2) * 24} y={280 + (i % 3) * 40 + Math.floor(k / 2) * 50} w={10} h={14} c="#f9d77a" o={random('w' + i + k) > 0.4 ? 0.7 : 0.1} />)}</g>)}
      <Rain t={t} n={mode === 'lean' ? 160 : 110} o={0.45} />
      {flash && <Rf x={0} y={0} w={360} h={640} c="#cfe0ff" o={0.25} />}
      <Rf x={0} y={500} w={360} h={140} c="#2a2e3a" /><Rf x={0} y={496} w={360} h={6} c="#4a5060" />
      <Rf x={40} y={430} w={50} h={70} c="#3a3e4a" /><Rf x={270} y={450} w={30} h={50} c="#3a3e4a" />
      {mode === 'snap' && <Bubble cx={180} cy={490} r={70} level={b.level} pieces={b.pieces} total={total} t={t} />}
      {mode !== 'snap' && <><Bubble cx={180} cy={490} r={70} level={b.level} pieces={b.pieces} total={total} t={t} />{amir('idle', 156, 418)}</>}
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// 3. Foggy forest at night; Shaytan only as embers that swarm, then bounce off the bubble.
export const ForestWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const b = bubbleState(mode, n, total, t);
  const swarm = mode === 'lean' ? ez(t, 0.5, 2.5, 0.3, 1) : mode === 'teach' ? 1 - n / total : mode === 'hook' ? 0.5 : 0.15;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.15), 180, 450)}>
      <Bands c={['#0a0f12', '#0e1418', '#121a1e', '#162024', '#1a262a']} /><Stars t={t} n={20} h={200} />
      {Array.from({length: 9}, (_, i) => <Rf key={i} x={i * 44 - 10} y={150 + (i % 3) * 30} w={16 + (i % 2) * 6} h={400} c={i % 2 ? '#0c1216' : '#101a1e'} />)}
      {Array.from({length: 4}, (_, i) => <Rf key={'f' + i} x={((t * 12 + i * 120) % 480) - 120} y={380 + i * 30} w={200} h={30} c="#8a9aa0" o={0.12} />)}
      <Rf x={0} y={510} w={360} h={130} c="#141c1a" />
      {Array.from({length: 26}, (_, i) => {
        const a = t * (1 + random('sa' + i)) + i; const rr = 90 + random('sr' + i) * 90 - (mode === 'lean' ? ez(t, 0.5, 2.5, 0, 50) : 0);
        const x = 180 + Math.cos(a) * rr; const y = 470 + Math.sin(a) * rr * 0.6;
        return <g key={i} opacity={swarm}><Rf x={x} y={y} w={3} h={3} c={i % 3 ? '#ff6a2a' : '#ffb03a'} /><Rf x={x - Math.cos(a) * 6} y={y - Math.sin(a) * 4} w={2} h={2} c="#a8341a" o={0.6} /></g>;
      })}
      {mode !== 'snap' && amir('idle', 156, 438)}
      <Bubble cx={180} cy={510} r={70} level={b.level} pieces={b.pieces} total={total} t={t} />
      {mode === 'snap' && <Beam t={t} />}
    </Stage>
  );
};
// 4. A city apartment at 3am: Amir at a desk under a lamp, worry clouds swirling; each line pops one.
export const ApartmentWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const clouds = mode === 'teach' ? total - n : mode === 'apply' ? 0 : mode === 'lean' ? 3 + Math.floor(ez(t, 0.5, 3, 0, 3)) : mode === 'snap' ? 3 : 4;
  const dawn = mode === 'apply' ? 1 : mode === 'teach' ? n / total * 0.6 : 0;
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.18), 180, 430, mode === 'lean' ? Math.sin(t * 9) * 1.2 : 0)}>
      <Rf x={0} y={0} w={360} h={640} c="#141a28" />
      <Rf x={200} y={120} w={130} h={170} c={dawn > 0.5 ? '#6a8ab0' : '#0a1020'} />
      {Array.from({length: 12}, (_, i) => <Rf key={i} x={206 + (i % 4) * 30} y={200 + Math.floor(i / 4) * 26} w={18} h={20} c="#1a2236" />)}
      {Array.from({length: 8}, (_, i) => <Rf key={'g' + i} x={206 + i * 15} y={((t * 60 + i * 30) % 160) + 125} w={2} h={10} c="#9fb4cc" o={0.5} />)}
      <Rf x={196} y={116} w={138} h={6} c="#3a2a22" /><Rf x={196} y={288} w={138} h={6} c="#3a2a22" /><Rf x={262} y={116} w={6} h={178} c="#3a2a22" />
      <Rf x={40} y={440} w={200} h={14} c="#5a3a22" /><Rf x={50} y={454} w={10} h={90} c="#4a2e1a" /><Rf x={220} y={454} w={10} h={90} c="#4a2e1a" />
      <g shapeRendering="auto"><polygon points="70,380 100,380 130,440 40,440" fill="#fff1a0" opacity={0.25} /></g><Rf x={80} y={360} w={10} h={24} c="#2a2a2a" />
      <Rf x={0} y={540} w={360} h={100} c="#1e1a26" />
      {mode !== 'snap' && amir('idle', 130, 400)}
      {Array.from({length: clouds}, (_, i) => { const a = t * 0.8 + (i / 4) * Math.PI * 2; const x = 150 + Math.cos(a) * 70; const y = 330 + Math.sin(a) * 30; return <g key={i} shapeRendering="auto"><ellipse cx={x} cy={y} rx={30} ry={18} fill="#3a4258" opacity={0.95} />{Array.from({length: 5}, (_, k) => <rect key={k} x={x - 16 + k * 7} y={y - 3 + Math.sin(t * 8 + k + i) * 3} width={4} height={4} fill="#9aa4bc" />)}</g>; })}
      {mode === 'snap' && <Beam t={t} x={150} />}
      {dawn > 0 && <g shapeRendering="auto"><circle cx={150} cy={400} r={120} fill="#fff6d0" opacity={0.08 * dawn} /></g>}
    </Stage>
  );
};
// 5. A moonlit bedroom: the phone glow in the lean, then Amir on his right side inside the bubble.
export const BedroomWorld: React.FC<WorldProps> = ({mode, n, total}) => {
  const t = useT();
  const b = bubbleState(mode, n, total, t);
  const phone = mode === 'lean';
  return (
    <Stage cam={cam(mode === 'hook' ? 1.15 : ez(t, 0, 4, 1.05, 1.15), 170, 460)}>
      <Rf x={0} y={0} w={360} h={640} c="#1a1830" />
      {Array.from({length: 12}, (_, i) => <Rf key={i} x={0} y={i * 44} w={360} h={2} c="#211f3a" />)}
      <Rf x={220} y={130} w={110} h={130} c="#0c0e22" /><Stars t={t} n={10} h={120} />
      <g shapeRendering="auto"><circle cx={290} cy={170} r={18} fill="#f6efdc" /></g>
      <Rf x={216} y={126} w={118} h={6} c="#5a3a22" /><Rf x={216} y={256} w={118} h={6} c="#5a3a22" />
      <g shapeRendering="auto" opacity={0.15}><polygon points="220,260 330,260 260,520 100,520" fill="#f6efdc" /></g>
      <Rf x={40} y={450} w={250} h={60} c="#6e4a2a" /><Rf x={40} y={440} w={250} h={18} c="#e9dfc8" />
      <g transform="translate(64 470) rotate(-90)"><PixG rows={AMIR.poses.idle} palette={PAL} s={3} smooth /></g>
      <Rf x={110} y={424} w={170} h={28} c="#3a4a8a" /><Rf x={110} y={424} w={170} h={4} c="#d4a73a" />
      {phone && <g shapeRendering="auto"><rect x={86} y={410} width={14} height={22} fill="#9fd8ff" /><circle cx={93} cy={420} r={40} fill="#9fd8ff" opacity={0.18 + 0.05 * Math.sin(t * 9)} /></g>}
      <Rf x={0} y={540} w={360} h={100} c="#2a2236" />
      <Bubble cx={165} cy={460} r={110} level={b.level} pieces={b.pieces} total={total} t={t} />
      {mode === 'snap' && <Beam t={t} x={165} />}
    </Stage>
  );
};
