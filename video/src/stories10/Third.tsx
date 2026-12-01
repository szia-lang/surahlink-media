import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PullBack, ShieldHouse} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning line by line -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;

export const TH_DURATION = 28.5;
const SHOTS: Shot[] = [
  [0, 3.6, <HookSpace />], [3.6, 6.9, <Seal />, 'zoom'], [6.9, 9.4, <Courtyard pulse />, 'whip'], [9.4, 12.8, <Windows />, 'whip'],
  [12.8, 15.1, <MushafZoom />, 'zoom'], [15.1, 17.1, <LightSpreads />], [17.1, 19.1, <GalaxyShot />, 'zoom'], [19.1, 21.1, <PullBack />],
  [21.1, 24.2, <WorldAsleep />, 'whip'], [24.2, 25.4, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <SpaceTitle title="AL-IKHLAS" refKey="112:1" line="Equal to *one third* of the Quran" />],
  [3.6, 6.9, SNAP],
  [6.9, 9.4, <HadithCard source="THE PROPHET ﷺ · SAHIH AL-BUKHARI" text="It is equal to one third of the Quran" gold="one third of the Quran" size={54} />],
  [9.4, 12.8, <Caption text="And most people who recite it daily have *no idea what it says*." size={56} />],
  [12.8, 15.1, <AyahCard refKey="112:1" gold={[1, 2, 3]} tr="Say, *He is Allah, who is One*" />],
  [15.1, 17.1, <AyahCard refKey="112:2" gold={[1]} tr="Allah, *the Eternal Refuge*" />],
  [17.1, 19.1, <AyahCard refKey="112:3" gold={[0, 1, 2, 3]} tr="*He neither begets nor is born*" />],
  [19.1, 21.1, <AyahCard refKey="112:4" gold={[3, 4]} tr="*Nor is there to Him any equivalent*" />],
  [21.1, 24.2, <Caption text="Four short lines that tell you *exactly who Allah is*." />],
  [24.2, 25.4, <Caption text="Now you know *what you're saying*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.6], [3.6, 'impact', 0.4, 2], [6.9, 'shimmer', 0.35, 2.5], [9.4, 'whoosh', 0.3, 1.5], [12.8, 'shimmer', 0.35, 2.3], [15.1, 'shimmer', 0.3, 2], [17.1, 'shimmer', 0.3, 2], [19.1, 'shimmer', 0.3, 2], [21.1, 'whoosh', 0.3, 1.5]];
export const Third: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={25.4} duration={TH_DURATION} audio="audio/third-narration.mp3" sfx={SFX} />;
