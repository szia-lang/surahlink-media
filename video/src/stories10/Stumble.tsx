import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, PathToJannah} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): the one who stumbles reading the Quran gets two rewards (Aisha, al-Bukhari 4937 & Muslim 798).
// The "noble, righteous scribes" in the hadith are the words of Abasa 80:15-16 (angels: never drawn). Then 54:17.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;

export const SB_DURATION = 29.5;
const SHOTS: Shot[] = [
  [0, 3.4, <HookSpace />], [3.4, 7.0, <Seal />, 'zoom'], [7.0, 9.5, <Windows />, 'whip'], [9.5, 13.9, <Courtyard pulse />, 'whip'],
  [13.9, 17.3, <PathToJannah />], [17.3, 19.8, <GalaxyShot />, 'zoom'], [19.8, 21.2, <LightSpreads />], [21.2, 24.9, <MushafZoom />, 'zoom'],
  [24.9, 26.4, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.4, <SpaceTitle title={'DOUBLE\nREWARD'} refKey="54:17" range={[0, 3]} line="If you *stumble* reading the Quran" />],
  [3.4, 7.0, SNAP],
  [7.0, 9.5, <Caption text="Many who struggle *just stop reading*." size={60} />],
  [9.5, 17.3, <HadithCard source="AISHA · AL-BUKHARI 4937 & MUSLIM 798" text="The one skilled in the Quran is with the noble, righteous scribes. And the one who stumbles over it, finding it hard, has two rewards" gold="has two rewards" size={48} />],
  [17.3, 19.8, <AyahCard refKey="80:15" gold={[1]} tr="By the hands of *messenger-angels*" />],
  [19.8, 21.2, <AyahCard refKey="80:16" gold={[0, 1]} tr="*Noble and dutiful*" />],
  [21.2, 24.9, <AyahCard refKey="54:17" gold={[1, 2, 3]} tr="And We have certainly made the Qur'an *easy for remembrance*, so is there any who will remember" />],
  [24.9, 26.4, <Caption text="Now you know. *Keep reading.*" size={70} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.4], [3.4, 'impact', 0.4, 2], [7.0, 'whoosh', 0.3, 1.5], [9.5, 'shimmer', 0.35, 2.5], [13.9, 'shimmer', 0.3, 2],
  [17.3, 'shimmer', 0.35, 2.3], [19.8, 'shimmer', 0.3, 1.4], [21.2, 'shimmer', 0.35, 2.5], [24.9, 'whoosh', 0.3, 1.5]];
export const Stumble: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={26.4} duration={SB_DURATION} audio="audio/stumble-narration.mp3" sfx={SFX} />;
