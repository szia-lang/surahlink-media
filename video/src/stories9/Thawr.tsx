import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Thawr as Cave} from './kit6';

// CURIOSITY HOOK: suspense.
export const TW_DURATION = 23.5;
const SHOTS: Shot[] = [
  [0, 3.6, <Cave feet hook />],
  [3.6, 7.1, <Cave feet />, 'zoom'],
  [7.1, 14.0, <Cave feet />, 'whip'],
  [14.0, 17.8, <Cave feet calm />],
  [17.8, 19.8, <Cave feet leave calm />],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <NativeText text="The enemy was standing right above them. One look down…" top={720} size={74} />],
  [3.6, 7.1, <Caption text="The Prophet ﷺ and *Abu Bakr* were hiding in a cave." top={720} />],
  [7.1, 10.4, <HadithCard source="ABU BAKR · SAHIH AL-BUKHARI" text="If one of them looks at his feet, he will see us" gold="he will see us" size={50} />],
  [10.4, 14.0, <HadithCard source="THE PROPHET ﷺ · SAHIH AL-BUKHARI" text="What do you think of two, the third of whom is Allah?" gold="the third of whom is Allah" size={50} />],
  [14.0, 17.8, <AyahCard refKey="9:40" range={[15, 22]} gold={[18, 19, 20, 21, 22]} partial tr="he said to his companion, *Do not grieve; indeed Allah is with us*" />],
  [17.8, 19.8, <NativeText text="They never looked down." top={720} size={96} color="#f9d77a" />],
];
const SFX: Cue[] = [[0, 'impact', 0.6, 2], [0, 'crowd', 0.25, 14], [7.1, 'tick', 0.35, 3.3], [10.4, 'shimmer', 0.35, 3], [14.0, 'shimmer', 0.55, 3.8], [17.8, 'whoosh', 0.35, 1.5]];
export const Thawr: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={19.8} duration={TW_DURATION} audio="audio/thawr-narration.mp3" sfx={SFX} />;
