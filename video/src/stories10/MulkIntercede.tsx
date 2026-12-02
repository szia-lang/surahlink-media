import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PathToJannah} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;

export const MI_DURATION = 26.5;
const SHOTS: Shot[] = [
  [0, 3.4, <HookSpace />], [3.4, 7.0, <Seal />, 'zoom'], [7.0, 11.9, <Courtyard pulse />, 'whip'], [11.9, 14.9, <Windows />, 'whip'],
  [14.9, 17.4, <GalaxyShot />, 'zoom'], [17.4, 21.6, <WorldAsleep />], [21.6, 23.0, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.4, <SpaceTitle title="AL-MULK" refKey="67:1" range={[0, 3]} line="The surah that *intercedes for you*" />],
  [3.4, 7.0, SNAP],
  [7.0, 11.9, <HadithCard source="THE PROPHET ﷺ · AT-TIRMIDHI & ABU DAWUD" text="A surah of thirty verses interceded for a man until he was forgiven" gold="until he was forgiven" size={48} />],
  [11.9, 14.9, <Caption text="*Surah Al-Mulk.* And most people who recite it have *no idea what it says*." size={54} />],
  [14.9, 17.4, <AyahCard refKey="67:1" range={[0, 3]} gold={[0, 1, 2, 3]} partial tr="*Blessed is He in whose hand is dominion*" />],
  [17.4, 21.6, <AyahCard refKey="67:2" range={[0, 7]} gold={[4, 5, 6, 7]} partial tr="He who created death and life *to test you as to which of you is best in deed*" />],
  [21.6, 23.0, <Caption text="Now you know *why you recite it*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.4], [3.4, 'impact', 0.4, 2], [7.0, 'shimmer', 0.35, 3], [11.9, 'whoosh', 0.3, 1.5], [14.9, 'shimmer', 0.35, 2.5], [17.4, 'shimmer', 0.35, 4], [21.6, 'whoosh', 0.3, 1.4]];
export const MulkIntercede: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={23.0} duration={MI_DURATION} audio="audio/mulk2-narration.mp3" sfx={SFX} />;
