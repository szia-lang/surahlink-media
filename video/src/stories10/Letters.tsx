import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import ayat from '../data/ayat.json';
import {Caption} from '../components/Caption';
import {AyahCard, QURAN_FONT} from '../components/AyahCard';
import {HadithCard, nunito} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, PullBack} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): every letter = 10 rewards (Ibn Mas'ud, at-Tirmidhi 2910). Walks through 2:1 and 2:2.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;

// Alif, Lam, Meem are sliced from the dataset's own word for 2:1 (no Arabic typed by hand).
const W = ayat['2:1'].words[0];
const LETTERS: [string, string][] = [[W[0], 'ALIF'], [W[1], 'LAM'], [W[3], 'MEEM']];
const LetterCount: React.FC<{split: number; at: number[]; total: number}> = ({split, at, total}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const pop = (s: number) => spring({frame: Math.max(0, Math.round((t - s) * fps)), fps, config: {damping: 10, mass: 0.5}});
  const txt = {fontFamily: nunito, fontWeight: 900, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 6px 0 rgba(0,0,0,.5)'} as const;
  if (t < split) return (
    <div style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center'}}>
      <div style={{fontFamily: QURAN_FONT, fontSize: 260, color: '#f9d77a', textShadow: '0 0 30px rgba(249,196,64,.8)'}}>{W}</div>
      <div style={{...txt, fontSize: 80, color: '#fff', marginTop: 10}}>NOT <span style={{color: '#f9c440'}}>ONE</span> LETTER</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', top: 300, left: 40, right: 40, textAlign: 'center'}}>
      <div style={{display: 'flex', justifyContent: 'center', gap: 30, direction: 'rtl'}}>
        {LETTERS.map(([ch, name], i) => { const s = pop(at[i]); const on = t >= at[i]; return (
          <div key={i} style={{width: 280, background: on ? 'rgba(20,40,30,.9)' : 'rgba(10,14,20,.7)', border: `5px solid ${on ? '#f9d77a' : '#4a5060'}`, borderRadius: 30, padding: '10px 0 20px', transform: `scale(${on ? interpolate(s, [0, 1], [0.7, 1]) : 0.92})`}}>
            <div style={{fontFamily: QURAN_FONT, fontSize: 190, lineHeight: 1.3, color: on ? '#f9d77a' : '#6a7080'}}>{ch}</div>
            <div style={{...txt, fontSize: 46, color: '#fff', direction: 'ltr'}}>{name}</div>
            <div style={{...txt, fontSize: 70, color: '#7ee0a8', opacity: on ? 1 : 0, direction: 'ltr'}}>+10</div>
          </div>
        ); })}
      </div>
      <div style={{...txt, fontSize: 96, color: '#f9d77a', marginTop: 40, opacity: t >= total ? 1 : 0, transform: `scale(${interpolate(pop(total), [0, 1], [1.6, 1])})`}}>= 30 REWARDS</div>
    </div>
  );
};

export const LT_DURATION = 29.8;
const SHOTS: Shot[] = [
  [0, 3.4, <HookSpace />], [3.4, 7.0, <Seal />, 'zoom'], [7.0, 8.8, <Windows />, 'whip'], [8.8, 14.1, <Courtyard pulse />, 'whip'],
  [14.1, 19.4, <GalaxyShot />, 'zoom'], [19.4, 22.9, <MushafZoom />, 'zoom'], [22.9, 25.2, <LightSpreads />], [25.2, 26.8, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.4, <SpaceTitle title={'EVERY\nLETTER'} refKey="2:1" line="Worth *ten rewards*" />],
  [3.4, 7.0, SNAP],
  [7.0, 8.8, <Caption text="Most people *don't know what it says*." size={60} />],
  [8.8, 14.1, <HadithCard source="IBN MAS'UD · AT-TIRMIDHI 2910" text="Whoever recites a letter from the Book of Allah gets a good deed, and a good deed is multiplied by ten" gold="multiplied by ten" size={52} />],
  [14.1, 19.4, <LetterCount split={2.1} at={[2.25, 3.5, 4.4]} total={4.9} />],
  [19.4, 25.2, <AyahCard refKey="2:2" gold={[2, 3, 4]} tr="This is the Book about which there is *no doubt*, a guidance for those conscious of Allah" />],
  [25.2, 26.8, <Caption text="Now you know *what you're reciting*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.4], [3.4, 'impact', 0.4, 2], [7.0, 'whoosh', 0.3, 1.5], [8.8, 'shimmer', 0.35, 2.5], [14.1, 'whoosh', 0.3, 1.5],
  [16.36, 'ding', 0.35, 1], [17.6, 'ding', 0.35, 1], [18.5, 'ding', 0.35, 1], [19.0, 'impact', 0.35, 1.5], [19.4, 'shimmer', 0.35, 2.5], [25.2, 'whoosh', 0.3, 1.5]];
export const Letters: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={26.8} duration={LT_DURATION} audio="audio/letters-narration.mp3" sfx={SFX} />;
