import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Armies, NightDua, Reinforce} from './kit6';

// CURIOSITY HOOK: number shock.
export const BD_DURATION = 24;
const SHOTS: Shot[] = [
  [0, 3.8, <Armies hook />],
  [3.8, 9.6, <NightDua />, 'whip'],
  [9.6, 14.7, <Reinforce />, 'zoom'],
  [14.7, 19.4, <Armies dawn />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.8, <NativeText text="313 vs 1,000" top={240} size={140} />],
  [2.4, 3.8, <NativeText text="They had 2 horses." top={460} size={90} color="#f9d77a" />],
  [3.8, 9.6, <Caption text="The night before Badr, the Prophet ﷺ made dua *until his cloak fell from his shoulders* (Muslim)." size={56} />],
  [9.6, 14.7, <AyahCard refKey="8:9" range={[3, 10]} gold={[5, 6, 7, 8, 9]} partial trSize={40} tr="and He answered you, *Indeed, I will reinforce you with a thousand from the angels*, following one another" />],
  [14.7, 17.5, <AyahCard refKey="3:123" range={[0, 5]} gold={[0, 1, 2, 3]} partial tr="*And already had Allah given you victory at Badr* while you were few in number" />],
  [17.5, 19.4, <NativeText text="It was never about the numbers." top={260} size={90} color="#f9d77a" />],
];
const SFX: Cue[] = [[0, 'impact', 0.8, 2.5], [0, 'crowd', 0.45, 3.8], [2.4, 'impact', 0.4, 1.4], [3.8, 'whoosh', 0.4, 1.5], [9.6, 'shimmer', 0.6, 5], [9.6, 'impact', 0.4, 2], [14.7, 'crowd', 0.35, 4.7], [17.5, 'shimmer', 0.4, 2]];
export const Badr: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[0, 9.6]} endStart={19.4} duration={BD_DURATION} audio="audio/badr-narration.mp3" sfx={SFX} />;
