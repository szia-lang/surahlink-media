import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PathToJannah} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;
import {AmirBed} from '../stories6/kit';

export const SS2_DURATION = 25.5;
const SHOTS: Shot[] = [
  [0, 2.9, <HookSpace />], [2.9, 6.5, <Seal />, 'zoom'], [6.5, 10.8, <AmirBed />, 'whip'], [10.8, 13.9, <Windows />, 'whip'],
  [13.9, 17.7, <MushafZoom />, 'zoom'], [17.7, 20.7, <LightSpreads />], [20.7, 22.0, <AmirBed />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 2.9, <SpaceTitle title="AL-KAFIRUN" refKey="109:1" line="Read it *right before you sleep*" />],
  [2.9, 6.5, SNAP],
  [6.5, 10.8, <HadithCard source="THE PROPHET ﷺ · ABU DAWUD & AT-TIRMIDHI" text="Recite it, then sleep at its end, for it is a freedom from shirk" gold="a freedom from shirk" size={50} />],
  [10.8, 13.9, <Caption text="And most people who recite it have *no idea what it says*." size={56} />],
  [13.9, 15.8, <AyahCard refKey="109:1" gold={[1, 2]} tr="Say, *O disbelievers*" />],
  [15.8, 17.7, <AyahCard refKey="109:2" gold={[0, 1]} tr="*I do not worship* what you worship" />],
  [17.7, 20.7, <AyahCard refKey="109:6" tr="*For you is your religion, and for me is my religion*" />],
  [20.7, 22.0, <Caption text="Now you know *why you say it*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 2.9], [2.9, 'impact', 0.4, 2], [6.5, 'shimmer', 0.35, 4.3], [10.8, 'whoosh', 0.3, 1.5], [13.9, 'shimmer', 0.35, 1.9], [15.8, 'shimmer', 0.3, 1.9], [17.7, 'shimmer', 0.4, 3], [20.7, 'whoosh', 0.3, 1.3]];
export const SleepSurah: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={22.0} duration={SS2_DURATION} audio="audio/sleep-narration.mp3" sfx={SFX} />;
