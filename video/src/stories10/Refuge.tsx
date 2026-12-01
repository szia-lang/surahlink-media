import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PullBack, ShieldHouse} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning line by line -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;
import {NightRoom} from '../stories6/kit';

export const RF_DURATION = 27.5;
const SHOTS: Shot[] = [
  [0, 3.4, <HookSpace />], [3.4, 6.9, <Seal />, 'zoom'], [6.9, 10.5, <Windows />, 'whip'],
  [10.5, 13.3, <NightRoom />, 'whip'], [13.3, 15.0, <NightRoom shield={1} sparks />], [15.0, 17.4, <LightSpreads />, 'zoom'],
  [17.4, 20.5, <ShieldHouse />, 'whip'], [20.5, 22.5, <PullBack />], [22.5, 24.2, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.4, <SpaceTitle title={'AL-FALAQ\n& AN-NAS'} titleSize={100} refKey="113:1" line="*Nothing like them* was ever revealed" />],
  [3.4, 6.9, <HadithCard source="THE PROPHET ﷺ · SAHIH MUSLIM" text="Verses were revealed tonight, the like of which has never been seen" gold="never been seen" size={50} />],
  [6.9, 10.5, <Caption text="And most people who recite them every day have *no idea what they say*." size={56} />],
  [10.5, 13.3, <AyahCard refKey="113:1" gold={[1, 2, 3]} tr="Say, *I seek refuge in the Lord of daybreak*" />],
  [13.3, 15.0, <AyahCard refKey="113:2" gold={[2, 3]} tr="From the evil of *that which He created*" />],
  [15.0, 17.4, <AyahCard refKey="113:5" gold={[2, 3, 4]} tr="And from the evil of *an envier when he envies*" />],
  [17.4, 20.5, <AyahCard refKey="114:1" gold={[1, 2, 3]} tr="Say, *I seek refuge in the Lord of mankind*" />],
  [20.5, 22.5, <AyahCard refKey="114:4" gold={[2, 3]} tr="From the evil of *the retreating whisperer*" />],
  [22.5, 24.2, <Caption text="Now you know *what you're asking for*." size={66} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.4], [3.4, 'impact', 0.4, 2], [6.9, 'whoosh', 0.3, 1.5], [10.5, 'shimmer', 0.35, 2.8], [13.3, 'shimmer', 0.3, 1.7], [15.0, 'shimmer', 0.3, 2.4], [17.4, 'shimmer', 0.35, 3], [20.5, 'shimmer', 0.3, 2], [22.5, 'whoosh', 0.3, 1.5]];
export const Refuge: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={24.2} duration={RF_DURATION} audio="audio/refuge-narration.mp3" sfx={SFX} />;
