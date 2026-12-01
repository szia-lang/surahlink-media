import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PullBack, ShieldHouse} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning line by line -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;
import {Stage, Rf, cam, ez, useT, Light} from '../fx/fx';
import {Whale, Bubbles} from '../fx/scenes';

const Deep: React.FC = () => {
  const t = useT();
  return <Stage cam={cam(ez(t, 0, 6, 1.05, 1.25), 180, 380)}><Rf x={0} y={0} w={360} h={640} c="#06121e" /><Bubbles t={t} /><Whale x={180} y={380} s={1.1} t={t} glow={1} /><Light x={190} y={380} r={7} t={t} /></Stage>;
};
export const AN2_DURATION = 28.5;
const SHOTS: Shot[] = [
  [0, 3.0, <HookSpace />], [3.0, 6.3, <Seal />, 'zoom'], [6.3, 10.3, <Courtyard pulse />, 'whip'],
  [10.3, 17.9, <Deep />, 'whip'], [17.9, 24.0, <LightSpreads />, 'zoom'], [24.0, 25.4, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.0, <SpaceTitle title={'THE DUA\nOF YUNUS'} titleSize={100} refKey="21:87" range={[14, 18]} line="The dua Allah *answers every time*" />],
  [3.0, 6.3, SNAP],
  [6.3, 10.3, <HadithCard source="THE PROPHET ﷺ · AT-TIRMIDHI" text="No Muslim supplicates with it for anything except that Allah answers him" gold="Allah answers him" size={50} />],
  [10.3, 12.6, <Caption text="It's the dua of *Yunus*, from inside the whale." />],
  [12.6, 17.9, <AyahCard refKey="21:87" range={[14, 22]} gold={[14, 15, 16, 17, 18]} partial tr="*There is no deity except You; exalted are You.* Indeed, I have been of the wrongdoers" />],
  [17.9, 24.0, <AyahCard refKey="21:88" gold={[0, 1, 2, 3, 4]} tr="*So We responded to him and saved him from the distress.* And thus do We save the believers" />],
  [24.0, 25.4, <Caption text="Now you know *what to say*." size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3], [3.0, 'impact', 0.4, 2], [6.3, 'shimmer', 0.35, 3], [10.3, 'underwater', 0.4, 7.6], [10.3, 'whale', 0.25, 4], [12.6, 'shimmer', 0.35, 3], [17.9, 'shimmer', 0.5, 4], [24.0, 'whoosh', 0.3, 1.4]];
export const Answered: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[17.9]} endStart={25.4} duration={AN2_DURATION} audio="audio/answered-narration.mp3" sfx={SFX} />;
