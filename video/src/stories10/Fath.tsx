import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PathToJannah} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;
import {Multitudes} from '../stories6/kit2';

export const FH_DURATION = 25.5;
const SHOTS: Shot[] = [
  [0, 3.6, <HookSpace />], [3.6, 6.0, <Seal />, 'zoom'], [6.0, 11.3, <Courtyard pulse />, 'whip'], [11.3, 14.7, <Windows />, 'whip'],
  [14.7, 17.6, <GalaxyShot />, 'zoom'], [17.6, 20.7, <Multitudes />, 'whip'], [20.7, 22.0, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <SpaceTitle title="AL-FATH" refKey="48:1" line="More beloved to him than *the whole world*" />],
  [3.6, 6.0, <Caption text="That's not an opinion. *He ﷺ said it himself.*" />],
  [6.0, 11.3, <HadithCard source="THE PROPHET ﷺ · SAHIH AL-BUKHARI" text="A surah has been revealed to me tonight that is more beloved to me than everything the sun rises upon" gold="more beloved to me" size={44} />],
  [11.3, 14.7, <Caption text="*Surah Al-Fath.* And most people have *no idea what it says*." size={56} />],
  [14.7, 17.6, <AyahCard refKey="48:1" gold={[1, 2, 3, 4]} tr="Indeed, *We have given you a clear conquest*" />],
  [17.6, 20.7, <Caption text="It was revealed after a treaty *everyone thought was a loss*." />],
  [20.7, 22.0, <Caption text="Now you know *why he loved it*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.6], [3.6, 'impact', 0.4, 2], [6.0, 'shimmer', 0.35, 5], [11.3, 'whoosh', 0.3, 1.5], [14.7, 'shimmer', 0.45, 2.9], [17.6, 'crowd', 0.3, 3.1], [20.7, 'whoosh', 0.3, 1.3]];
export const Fath: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={22.0} duration={FH_DURATION} audio="audio/fath-narration.mp3" sfx={SFX} />;
