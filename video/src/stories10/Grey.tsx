import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PathToJannah} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;
import {AdCity} from '../stories9/kit5';

export const GY_DURATION = 26;
const SHOTS: Shot[] = [
  [0, 2.5, <HookSpace />], [2.5, 3.7, <Seal />, 'zoom'], [3.7, 10.8, <Courtyard pulse />, 'whip'], [10.8, 13.0, <Windows />, 'whip'],
  [13.0, 18.3, <AdCity wind={1} />, 'whip'], [18.3, 21.0, <LightSpreads />, 'zoom'], [21.0, 22.4, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 2.5, <SpaceTitle title="SURAH HUD" refKey="11:112" range={[0, 2]} line="The surah that turned his hair *grey*" />],
  [2.5, 3.7, <Caption text="That's not an opinion." size={70} />],
  [3.7, 7.3, <Caption text="Abu Bakr said: “O Messenger of Allah, *you have become grey*.”" />],
  [7.3, 10.8, <HadithCard source="THE PROPHET ﷺ · AT-TIRMIDHI" text="Hud and its sisters have made me grey" gold="made me grey" size={56} />],
  [10.8, 13.0, <Caption text="And most people have *never read what they say*." />],
  [13.0, 18.3, <Caption text="Surah Hud tells of *nation after nation destroyed* for turning away…" />],
  [18.3, 21.0, <AyahCard refKey="11:112" range={[0, 2]} gold={[0, 1, 2]} partial tr="*So remain on a right course as you have been commanded*" />],
  [21.0, 22.4, <Caption text="Now you know *why it weighed on him*." size={66} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 2.5], [2.5, 'impact', 0.4, 1.2], [3.7, 'shimmer', 0.3, 3.6], [7.3, 'shimmer', 0.35, 3.5], [10.8, 'whoosh', 0.3, 1.5], [13.0, 'storm', 0.45, 5.3], [18.3, 'shimmer', 0.45, 2.7], [21.0, 'whoosh', 0.3, 1.4]];
export const Grey: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={22.4} duration={GY_DURATION} audio="audio/grey-narration.mp3" sfx={SFX} />;
