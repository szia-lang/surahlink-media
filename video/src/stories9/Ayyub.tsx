import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Patience} from './kit6';

// CURIOSITY HOOK: personal challenge ("how long could YOU...?").
export const AY_DURATION = 26;
const SHOTS: Shot[] = [
  [0, 3.8, <Patience lost />],
  [3.8, 9.0, <Patience years />, 'zoom'],
  [9.0, 14.4, <Patience lost />, 'whip'],
  [14.4, 20.1, <Patience spring />],
  [20.1, 22.6, <Patience family />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 5.4, <NativeText text="He lost his wealth, his children and his health." top={220} size={80} />],
  [3.8, 5.4, <NativeText text="How long could YOU stay patient?" top={520} size={88} color="#f9d77a" />],
  [5.4, 9.0, <Caption text="Prophet Ayyub *never complained* about Allah." />],
  [9.0, 14.4, <AyahCard refKey="21:83" range={[4, 9]} gold={[4, 5, 6, 7, 8, 9]} partial tr="*Indeed, adversity has touched me, and you are the Most Merciful of the merciful*" />],
  [14.4, 20.1, <AyahCard refKey="38:42" gold={[0, 1]} tr="*Strike the ground with your foot*; this is a spring for a cool bath and drink" />],
  [20.1, 22.6, <AyahCard refKey="21:84" range={[7, 10]} gold={[7, 8, 9, 10]} partial tr="*And We gave him back his family and the like thereof with them*" />],
];
const SFX: Cue[] = [[0, 'impact', 0.5, 2], [0, 'storm', 0.25, 9], [3.8, 'tick', 0.4, 3], [9.0, 'shimmer', 0.35, 3], [14.4, 'impact', 0.6, 2], [14.6, 'underwater', 0.5, 5.5], [20.1, 'crowd', 0.3, 2.5], [20.1, 'shimmer', 0.45, 2.5]];
export const Ayyub: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[14.4]} endStart={22.6} duration={AY_DURATION} audio="audio/ayyub-narration.mp3" sfx={SFX} />;
