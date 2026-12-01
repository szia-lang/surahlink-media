import React from 'react';
import {useCurrentFrame} from 'remotion';
import ayat from '../data/ayat.json';
import {QURAN_FONT} from '../components/AyahCard';
import {nunito} from '../fx/scenes';

// The glowing title from Kursi2 (the best-performing video), reusable for any surah/ayah.
// line: one short claim with *gold* markup, e.g. "The *greatest ayah* in the Quran".
export const SpaceTitle: React.FC<{title: string; refKey: keyof typeof ayat; range?: [number, number]; line: string; titleSize?: number}> = ({title, refKey, range, line, titleSize = 118}) => {
  const f = useCurrentFrame();
  const glow = 18 + 8 * Math.sin(f / 10);
  const words = ayat[refKey].words;
  const [a, b] = range ?? [0, words.length - 1];
  const parts = line.split('*');
  return (
    <div style={{position: 'absolute', top: 210, left: 40, right: 40, textAlign: 'center'}}>
      <div style={{fontFamily: nunito, fontWeight: 900, fontSize: titleSize, color: '#f9d77a', letterSpacing: 4, lineHeight: 1, textShadow: `0 0 ${glow}px rgba(249,196,64,.9), 0 6px 0 rgba(0,0,0,.6)`}}>{title.split('\n').map((l, i) => <div key={i}>{l}</div>)}</div>
      <div style={{fontFamily: QURAN_FONT, fontSize: 70, color: '#fff4c2', direction: 'rtl', marginTop: 24, textShadow: `0 0 ${glow}px rgba(249,196,64,.7)`}}>{words.slice(a, b + 1).join(' ')}</div>
      <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 54, color: '#ffffff', marginTop: 18, lineHeight: 1.15, textShadow: '0 4px 0 rgba(0,0,0,.6)'}}>{parts.map((p, i) => (i % 2 ? <span key={i} style={{color: '#f9c440'}}>{p}</span> : <span key={i}>{p}</span>))}</div>
    </div>
  );
};
