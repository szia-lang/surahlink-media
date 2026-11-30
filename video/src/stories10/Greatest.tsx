import React from 'react';
import {useCurrentFrame} from 'remotion';
import ayat from '../data/ayat.json';
import {Caption} from '../components/Caption';
import {AyahCard, QURAN_FONT} from '../components/AyahCard';
import {HadithCard, nunito} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot} from '../kursi2/Kursi2';

// THE WINNING FORMAT (copied from Kursi2, the best performer): calm narrator, bold claim on frame 1,
// "That's not an opinion. The Prophet ﷺ said it himself." snapback, "most people have no idea what it says",
// then the hadith, then the meaning line by line, then "now you know what you're saying".
const FatihaTitle: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 18 + 8 * Math.sin(f / 10);
  return (
    <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
      <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 124, color: '#f9d77a', letterSpacing: 4, lineHeight: 1, textShadow: `0 0 ${glow}px rgba(249,196,64,.9), 0 6px 0 rgba(0,0,0,.6)`}}>AL-FATIHA</div>
      <div style={{fontFamily: QURAN_FONT, fontSize: 76, color: '#fff4c2', direction: 'rtl', marginTop: 24, textShadow: `0 0 ${glow}px rgba(249,196,64,.7)`}}>{ayat['1:2'].words.join(' ')}</div>
      <div style={{fontFamily: nunito, fontWeight: 900, fontSize: 54, color: '#ffffff', marginTop: 18, textShadow: '0 4px 0 rgba(0,0,0,.6)'}}>The <span style={{color: '#f9c440'}}>greatest surah</span> in the Quran</div>
    </div>
  );
};
export const GR_DURATION = 30;
const SHOTS: Shot[] = [
  [0, 3.3, <HookSpace />],
  [3.3, 6.9, <Seal />, 'zoom'],
  [6.9, 10.4, <Windows />, 'whip'],
  [10.4, 14.2, <Courtyard />, 'whip'],
  [14.2, 17.3, <Courtyard pulse />],
  [17.3, 19.3, <MushafZoom />, 'zoom'],
  [19.3, 23.3, <LightSpreads />],
  [23.3, 25.8, <GalaxyShot />, 'zoom'],
  [25.8, 27.2, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.3, <FatihaTitle />],
  [3.3, 6.9, <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />],
  [6.9, 10.4, <Caption text="And most people who recite it daily have *no idea what it says*." size={56} />],
  [10.4, 14.2, <HadithCard source="THE PROPHET ﷺ · SAHIH AL-BUKHARI" text="I will teach you the greatest surah in the Quran" gold="the greatest surah" size={52} />],
  [14.2, 17.3, <AyahCard refKey="1:2" gold={[0, 1]} tr="*All praise is due to Allah*, Lord of the worlds" />],
  [17.3, 19.3, <AyahCard refKey="15:87" range={[0, 4]} gold={[2, 3, 4]} partial tr="And We have certainly given you *seven of the often repeated verses*" />],
  [19.3, 23.3, <AyahCard refKey="1:5" gold={[0, 1, 2, 3]} tr="*It is You we worship and You we ask for help*" />],
  [23.3, 25.8, <AyahCard refKey="1:6" gold={[0, 1, 2]} tr="*Guide us to the straight path*" />],
  [25.8, 27.2, <Caption text="Now you know *what you're saying*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.3], [3.3, 'impact', 0.4, 2], [6.9, 'whoosh', 0.35, 1.5], [10.4, 'whoosh', 0.35, 1.5], [14.2, 'shimmer', 0.4, 3], [17.3, 'shimmer', 0.3, 2], [19.3, 'shimmer', 0.4, 4], [23.3, 'shimmer', 0.4, 2.5], [25.8, 'whoosh', 0.3, 1.4]];
export const Greatest: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={27.2} duration={GR_DURATION} audio="audio/greatest-narration.mp3" sfx={SFX} />;
