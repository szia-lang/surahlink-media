import React from 'react';
import {AbsoluteFill, Audio, Freeze, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import ayat from '../data/ayat.json';
import {QURAN_FONT} from '../components/AyahCard';
import {EndCard, endCardDefaults} from '../EndCard';
import {nunito} from '../fx/scenes';
import {PhoneAyah} from '../stories11/playbook';
import {Look, Shot, Shot3D} from './engine';
import {masjid} from './masjid';
import timings from './timings.json';

// CINE assembly of the "1 DUA" playbook: 3D shots cut to the narration, clean type with soft shadows. Narration only, no sfx.
export const soft = '0 2px 3px rgba(0,0,0,.55), 0 10px 34px rgba(0,0,0,.75), 0 0 90px rgba(0,0,0,.55)';
export const GOLD = '#ffc95e';
const F = (s: number) => Math.round(s * 60);
// phrase clock: s(i) = when phrase i starts, e(i) = when it ends
export const clockOf = (id: keyof typeof timings) => { const p = timings[id].p; return {s: (i: number) => p[i][0], e: (i: number) => p[i][1], mid: (i: number, k: number) => p[i][0] + (p[i][1] - p[i][0]) * k}; };
const pop = (f: number, fps: number) => spring({frame: f, fps, config: {damping: 15, mass: 0.5, stiffness: 170}});

export const Title: React.FC<{kind?: string; a: string; b: string; size?: number; sub?: string}> = ({kind = '1 DUA', a, b, size = 106, sub}) => (
  <>
    <AbsoluteFill style={{background: 'linear-gradient(rgba(2,4,10,.72), rgba(2,4,10,.35) 26%, rgba(2,4,10,0) 42%)'}} />
    <div style={{position: 'absolute', top: 190, left: 40, right: 40, textAlign: 'center', fontFamily: nunito, fontWeight: 900}}>
      <div style={{display: 'inline-block', fontSize: 44, letterSpacing: 8, color: '#1a1206', background: 'linear-gradient(#ffe7a6, #e9b24a)', padding: '6px 30px 6px 38px', borderRadius: 14, boxShadow: '0 12px 30px rgba(0,0,0,.5), inset 0 2px 0 rgba(255,255,255,.6)'}}>{kind}</div>
      <div style={{fontSize: size, lineHeight: 1.04, whiteSpace: 'nowrap', color: '#fff', marginTop: 22, textShadow: soft}}>{a}</div>
      <div style={{fontSize: size, lineHeight: 1.04, whiteSpace: 'nowrap', letterSpacing: -1, color: GOLD, textShadow: soft + ', 0 0 60px rgba(255,160,50,.35)'}}>{b}</div>
      {sub && <div style={{fontSize: 44, letterSpacing: 3, color: '#e9eefb', marginTop: 16, textShadow: soft}}>{sub}</div>}
    </div>
  </>
);
export const Word: React.FC<{text: string; gold?: boolean; tick?: boolean}> = ({text, gold, tick}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = pop(f, fps); const size = Math.min(130, (tick ? 890 : 990) / (text.length * 0.72));
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(rgba(2,4,10,0) 60%, rgba(2,4,10,.78))'}} />
      <div style={{position: 'absolute', top: 1390, left: 40, right: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, fontFamily: nunito, fontWeight: 900, fontSize: size, lineHeight: 1.05, letterSpacing: 2, color: gold ? GOLD : '#fff', textShadow: soft, opacity: Math.min(1, s * 1.6), transform: `translateY(${interpolate(s, [0, 1], [46, 0])}px)`, whiteSpace: 'nowrap'}}>
        {tick && <svg width={76} height={76} viewBox="0 0 76 76" style={{filter: 'drop-shadow(0 8px 18px rgba(0,0,0,.6))'}}><circle cx={38} cy={38} r={36} fill="#2f9a62" /><path d="M21 39 L33 51 L56 26" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>}
        <span>{text}</span>
      </div>
    </>
  );
};
const glass: React.CSSProperties = {background: 'linear-gradient(rgba(14,18,30,.86), rgba(8,10,18,.9))', borderRadius: 34, border: '2px solid rgba(255,201,94,.5)', boxShadow: '0 30px 80px rgba(0,0,0,.6), inset 0 2px 0 rgba(255,255,255,.12)', textAlign: 'center', fontFamily: nunito};
const Proof: React.FC<{source: string; text: string; gold: string; size?: number}> = ({source, text, gold, size = 50}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = pop(f, fps); const [a, b] = text.split(gold);
  return (
    <div style={{...glass, position: 'absolute', top: 210, left: 60, right: 60, padding: '34px 44px 42px', opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`}}>
      <div style={{fontWeight: 800, fontSize: 31, letterSpacing: 3, color: '#ffd98a'}}>{source}</div>
      <div style={{fontWeight: 900, fontSize: size, lineHeight: 1.2, color: '#fff', marginTop: 16}}>“{a}<span style={{color: GOLD}}>{gold}</span>{b}”</div>
    </div>
  );
};
export type Line = {ar: string; tr: string; en: string; lead?: string; at: number};
const Lesson: React.FC<Line & {n: number; total: number}> = ({ar, tr, en, lead, n, total}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = pop(f, fps);
  return (
    <div style={{...glass, position: 'absolute', top: 170, left: 44, right: 44, padding: '26px 36px 36px', opacity: s, transform: `translateY(${interpolate(s, [0, 1], [-34, 0])}px)`}}>
      <div style={{fontWeight: 900, fontSize: 30, letterSpacing: 5, color: '#ffd98a'}}>LINE {n} / {total}</div>
      <div style={{fontFamily: QURAN_FONT, fontSize: ar.length > 78 ? 49 : ar.length > 60 ? 58 : 72, lineHeight: 1.95, paddingBottom: 18, color: GOLD, direction: 'rtl', textShadow: '0 0 40px rgba(255,170,60,.35)'}}>{ar}</div>
      <div style={{fontWeight: 800, fontStyle: 'italic', fontSize: 38, lineHeight: 1.2, color: '#b9cdf0'}}>{tr}</div>
      {lead && <div style={{fontWeight: 800, fontSize: 40, color: '#ffd98a', marginTop: 12}}>{lead}</div>}
      <div style={{fontWeight: 900, fontSize: 49, lineHeight: 1.15, color: '#fff', marginTop: lead ? 2 : 12}}>{en}</div>
    </div>
  );
};
const Small: React.FC<{text: string}> = ({text}) => <div style={{position: 'absolute', top: 1560, left: 60, right: 60, textAlign: 'center', fontFamily: nunito, fontWeight: 800, fontSize: 38, color: '#e4e9f6', textShadow: soft}}>{text}</div>;

export type CineShot = [at: number, build: () => Shot, look?: Look];
export type CineConfig = {
  audio: string; duration: number; ready: boolean; title: React.ReactNode; hookEnd: number; shots: CineShot[]; words: [number, number, string, ('gold' | 'tick')?][];
  proof: {at: number; end: number; source: string; text: string; gold: string; size?: number; build?: () => Shot; look?: Look}; lines: Line[]; linesEnd: number; small?: [number, number, string][];
  cta: number; endCard: number; loop: number; phone: {refKey: keyof typeof ayat; range: [number, number]; tr: string; label: string};
};
export const CineVideo: React.FC<{c: CineConfig}> = ({c}) => {
  const seg = (a: number, b: number, el: React.ReactNode, key: string) => <Sequence key={key} from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))}>{el}</Sequence>;
  const all: CineShot[] = [...c.shots, [c.proof.at, c.proof.build ?? masjid, c.proof.look ?? {exposure: 1.25, bloom: 0.3, contrast: 0.42}] as CineShot].sort((x, y) => x[0] - y[0]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {all.map(([at, build, look], i) => seg(at, i + 1 < all.length ? all[i + 1][0] : c.cta, <Shot3D build={build} look={look} />, 's' + i))}
      {seg(0, c.hookEnd, c.title, 't')}
      {c.words.map(([a, b, text, k], i) => seg(a, b, <Word text={text} gold={k === 'gold'} tick={k === 'tick'} />, 'w' + i))}
      {seg(c.proof.at, c.proof.end, <Proof {...c.proof} />, 'p')}
      {c.lines.map((l, i) => seg(l.at, i + 1 < c.lines.length ? c.lines[i + 1].at : c.linesEnd, <Lesson {...l} n={i + 1} total={c.lines.length} />, 'l' + i))}
      {(c.small ?? []).map(([a, b, text], i) => seg(a, b, <Small text={text} />, 'm' + i))}
      {seg(c.cta, c.endCard, <PhoneAyah {...c.phone} />, 'c')}
      {seg(c.endCard, c.loop, <EndCard {...endCardDefaults} />, 'e')}
      {seg(c.loop, c.duration, <Freeze frame={0}><AbsoluteFill><Shot3D build={c.shots[0][1]} look={c.shots[0][2]} />{c.title}</AbsoluteFill></Freeze>, 'z')}
      {c.ready && <Audio src={staticFile(c.audio)} />}
    </AbsoluteFill>
  );
};
