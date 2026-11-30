import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {MoonSplit} from './kit7';

export const MS2_DURATION = 26.5;
const SHOTS: Shot[] = [
  [0, 4.6, <MoonSplit split={1} hook />],
  [4.6, 8.3, <MoonSplit crowd />, 'whip'],
  [8.3, 12.2, <MoonSplit split={1} crowd />, 'zoom'],
  [12.2, 16.2, <MoonSplit split={2} crowd />, 'whip'],
  [16.2, 23.3, <MoonSplit split={2} />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 4.6, <NativeText text="The moon split in two. They SAW it." top={220} size={84} />],
  [3.1, 4.6, <NativeText text="And still called it magic." top={460} size={84} color="#f9d77a" />],
  [4.6, 8.3, <Caption text="The leaders of Quraysh demanded *a sign*." />],
  [8.3, 12.2, <Caption text="The moon split into two: *one part above the mountain, one below*." />],
  [12.2, 14.1, <HadithCard source="THE PROPHET ﷺ · SAHIH AL-BUKHARI" text="Bear witness." gold="Bear witness" size={64} />],
  [14.1, 16.2, <Caption text="But they said: “*He has bewitched us.*”" />],
  [16.2, 19.6, <AyahCard refKey="54:1" gold={[2, 3]} tr="The Hour has come near, *and the moon has split*" />],
  [19.6, 23.3, <AyahCard refKey="54:2" gold={[4, 5, 6]} tr="And if they see a miracle, they turn away and say, *Passing magic*" />],
];
const SFX: Cue[] = [[0, 'impact', 0.7, 2.5], [0.3, 'shimmer', 0.4, 3], [4.6, 'crowd', 0.35, 3.7], [8.3, 'impact', 0.5, 2], [12.2, 'shimmer', 0.4, 2], [14.1, 'crowd', 0.4, 2.1], [16.2, 'shimmer', 0.45, 3.4], [19.6, 'whoosh', 0.35, 1.5]];
export const MoonSplitVid: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[0.4, 8.6]} endStart={23.3} duration={MS2_DURATION} audio="audio/moon-narration.mp3" sfx={SFX} />;
