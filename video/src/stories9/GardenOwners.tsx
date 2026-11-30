import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Garden} from './kit7';

export const GO_DURATION = 26;
const SHOTS: Shot[] = [
  [0, 3.6, <Garden state="ash" hook />],
  [3.6, 8.3, <Garden state="lush" />, 'whip'],
  [8.3, 12.4, <Garden state="plot" />, 'zoom'],
  [12.4, 16.4, <Garden state="burn" />],
  [16.4, 23.0, <Garden state="ash" />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <NativeText text="They planned to cheat the poor at dawn. By morning, their garden was GONE." top={200} size={74} />],
  [3.6, 6.2, <Caption text="Some brothers owned *a beautiful garden*." />],
  [6.2, 8.3, <Caption text="Their father always *gave a share to the poor*." />],
  [8.3, 12.4, <AyahCard refKey="68:17" range={[6, 9]} gold={[7, 8, 9]} partial tr="when they swore *to cut its fruit in the early morning*" />],
  [12.4, 16.4, <AyahCard refKey="68:19" gold={[0, 1, 2, 3, 4, 5, 6]} tr="So there came upon the garden *an affliction from your Lord while they were asleep*" />],
  [16.4, 19.5, <AyahCard refKey="68:20" gold={[0, 1]} tr="*And it became as though reaped*" />],
  [19.5, 23.0, <NativeText text="What you hold back from others, Allah can take in one night." top={240} size={80} color="#f9d77a" />],
];
const SFX: Cue[] = [[0, 'impact', 0.6, 2], [0, 'storm', 0.25, 3.6], [3.6, 'whoosh', 0.4, 1.5], [8.3, 'crowd', 0.2, 4.1], [12.4, 'storm', 0.6, 4], [12.4, 'impact', 0.5, 2], [16.4, 'shimmer', 0.35, 3], [19.5, 'whoosh', 0.35, 1.5]];
export const GardenOwners: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[12.4]} endStart={23.0} duration={GO_DURATION} audio="audio/garden-narration.mp3" sfx={SFX} />;
