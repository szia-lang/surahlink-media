import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Cradle} from './kit6';

// CURIOSITY HOOK: "first words" question.
export const IC_DURATION = 24.5;
const SHOTS: Shot[] = [
  [0, 3.6, <Cradle speak hook />],
  [3.6, 7.2, <Cradle accuse />, 'whip'],
  [7.2, 9.6, <Cradle accuse />, 'zoom'],
  [9.6, 15.3, <Cradle point />, 'whip'],
  [15.3, 21.3, <Cradle speak />],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <NativeText text="What were the first words Isa ever spoke? He was a NEWBORN." top={220} size={78} />],
  [3.6, 7.2, <AyahCard refKey="19:27" range={[0, 3]} gold={[3]} partial tr="Then she brought him to her people, *carrying him*" />],
  [7.2, 9.6, <AyahCard refKey="19:27" range={[4, 9]} gold={[6, 7, 8, 9]} partial tr="They said, *O Mary, you have certainly done a thing unprecedented*" />],
  [9.6, 12.4, <AyahCard refKey="19:29" range={[0, 1]} gold={[0, 1]} partial tr="*So she pointed to him*" />],
  [12.4, 15.3, <AyahCard refKey="19:29" range={[2, 9]} gold={[3, 4, 5, 6, 7, 8, 9]} partial tr="They said, *How can we speak to one who is in the cradle a child?*" />],
  [15.3, 21.3, <AyahCard refKey="19:30" range={[1, 7]} gold={[1, 2, 3]} partial tr="*Indeed, I am the servant of Allah.* He has given me the Scripture and made me a prophet" />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.55, 3.6], [0, 'impact', 0.45, 2], [3.6, 'crowd', 0.35, 6], [9.6, 'whoosh', 0.35, 1.5], [12.4, 'crowd', 0.3, 2.9], [15.3, 'impact', 0.5, 2], [15.3, 'shimmer', 0.55, 4]];
export const IsaCradle: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[15.3]} endStart={21.3} duration={IC_DURATION} audio="audio/isa-narration.mp3" sfx={SFX} />;
