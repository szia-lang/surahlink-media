import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PathToJannah} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;

export const CL_DURATION = 24.5;
const SHOTS: Shot[] = [
  [0, 2.6, <HookSpace />], [2.6, 5.8, <Seal />, 'zoom'], [5.8, 12.3, <PathToJannah />, 'whip'], [12.3, 14.4, <Windows />, 'whip'],
  [14.4, 19.4, <LightSpreads />, 'zoom'], [19.4, 20.8, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 2.6, <SpaceTitle title={'AL-BAQARAH\n& AL IMRAN'} titleSize={92} refKey="3:8" range={[0, 6]} line="Two surahs that *shade you* on the Day of Judgment" />],
  [2.6, 5.8, SNAP],
  [5.8, 12.3, <HadithCard source="THE PROPHET ﷺ · SAHIH MUSLIM" text="They will come on the Day of Resurrection like two clouds, pleading for those who recited them" gold="like two clouds" size={46} />],
  [12.3, 14.4, <Caption text="And most people have *never read what they say*." />],
  [14.4, 19.4, <AyahCard refKey="3:8" range={[0, 6]} gold={[0, 1, 2, 3, 4, 5, 6]} partial tr="*Our Lord, let not our hearts deviate after You have guided us*" />],
  [19.4, 20.8, <Caption text="Now you know *what to ask for*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 2.6], [2.6, 'impact', 0.4, 2], [5.8, 'shimmer', 0.4, 4], [12.3, 'whoosh', 0.3, 1.5], [14.4, 'shimmer', 0.45, 5], [19.4, 'whoosh', 0.3, 1.4]];
export const Clouds: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={20.8} duration={CL_DURATION} audio="audio/clouds-narration.mp3" sfx={SFX} />;
