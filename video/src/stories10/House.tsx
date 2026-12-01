import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PullBack, ShieldHouse} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning line by line -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;

export const HO_DURATION = 26.5;
const SHOTS: Shot[] = [
  [0, 3.2, <HookSpace />], [3.2, 6.6, <Seal />, 'zoom'], [6.6, 10.0, <ShieldHouse />, 'whip'], [10.0, 12.2, <Windows />, 'whip'],
  [12.2, 14.5, <MushafZoom />, 'zoom'], [14.5, 17.5, <LightSpreads />], [17.5, 21.4, <GalaxyShot />, 'zoom'], [21.4, 23.1, <ShieldHouse />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.2, <SpaceTitle title="AL-BAQARAH" refKey="2:2" range={[0, 4]} line="The surah that makes *Shaytan run* from your home" />],
  [3.2, 6.6, SNAP],
  [6.6, 10.0, <HadithCard source="THE PROPHET ﷺ · SAHIH MUSLIM" text="Shaytan flees from the house in which Surah al-Baqarah is recited" gold="Shaytan flees" size={50} />],
  [10.0, 12.2, <Caption text="And most people have *never read what it says*." />],
  [12.2, 17.5, <AyahCard refKey="2:2" gold={[0, 1, 2, 3, 4]} tr="*This is the Book about which there is no doubt*, a guidance for those conscious of Allah" />],
  [17.5, 21.4, <AyahCard refKey="2:286" range={[0, 5]} gold={[0, 1, 2, 3, 4, 5]} partial tr="*Allah does not charge a soul except with that within its capacity*" />],
  [21.4, 23.1, <Caption text="Now you know *why it protects your home*." size={66} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.2], [3.2, 'impact', 0.4, 2], [6.6, 'shimmer', 0.4, 3.4], [10.0, 'whoosh', 0.3, 1.5], [12.2, 'shimmer', 0.35, 3], [17.5, 'shimmer', 0.35, 3.9], [21.4, 'whoosh', 0.3, 1.5]];
export const House: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={23.1} duration={HO_DURATION} audio="audio/house-narration.mp3" sfx={SFX} />;
