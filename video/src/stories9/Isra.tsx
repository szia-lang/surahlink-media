import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Journey, FivePrayers} from './kit7';

export const IS_DURATION = 26.5;
const SHOTS: Shot[] = [
  [0, 3.6, <Journey phase="flight" hook />],
  [3.6, 7.4, <Journey phase="makkah" />, 'whip'],
  [7.4, 10.9, <Journey phase="flight" />, 'whip'],
  [10.9, 12.6, <Journey phase="aqsa" />, 'zoom'],
  [12.6, 14.9, <Journey phase="ascend" />, 'zoom'],
  [14.9, 18.2, <FivePrayers />, 'whip'],
  [18.2, 21.8, <Journey phase="ascend" />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <NativeText text="Makkah → Jerusalem → the heavens. In ONE night." top={220} size={82} />],
  [3.6, 7.4, <Caption text="After *the hardest year* of his life…" />],
  [7.4, 10.9, <AyahCard refKey="17:1" range={[2, 10]} gold={[5, 6, 7, 8, 9, 10]} partial trSize={40} tr="who took His Servant by night *from al-Masjid al-Haram to al-Masjid al-Aqsa*" />],
  [10.9, 12.6, <Caption text="He *led the prophets* in prayer." />],
  [12.6, 14.9, <Caption text="Then he rose through *the seven heavens*." />],
  [14.9, 18.2, <Caption text="And came back with a gift for us: *the five daily prayers*." />],
  [18.2, 21.8, <AyahCard refKey="17:1" range={[0, 4]} gold={[0, 1, 2, 3, 4]} partial tr="*Exalted is He who took His Servant by night*" />],
];
const SFX: Cue[] = [[0, 'whoosh', 0.6, 1.5], [0, 'shimmer', 0.45, 3.6], [3.6, 'whoosh', 0.35, 1.5], [7.4, 'whoosh', 0.5, 1.5], [10.9, 'shimmer', 0.4, 1.7], [12.6, 'shimmer', 0.5, 2.3], [14.9, 'pop', 0.4, 0.5], [18.2, 'shimmer', 0.5, 3.6]];
export const Isra: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={21.8} duration={IS_DURATION} audio="audio/isra-narration.mp3" sfx={SFX} />;
