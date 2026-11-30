import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {DesertNight, Bush} from './kit7';

export const MF2_DURATION = 25;
const SHOTS: Shot[] = [
  [0, 3.6, <DesertNight hook />],
  [3.6, 7.3, <DesertNight walk />, 'whip'],
  [7.3, 11.4, <DesertNight />, 'zoom'],
  [11.4, 15.0, <Bush />, 'whip'],
  [15.0, 18.6, <Bush sandals />, 'zoom'],
  [18.6, 21.8, <Bush sandals snake={1} />],
];
const OVERLAYS: Overlay[] = [
  [0, 3.6, <NativeText text="He walked toward a fire to warm his family. He came back a PROPHET." top={200} size={76} />],
  [3.6, 7.3, <Caption text="Prophet *Musa* was crossing the desert on a cold night." />],
  [7.3, 11.4, <AyahCard refKey="20:10" range={[3, 12]} gold={[9, 10, 11, 12]} partial trSize={40} tr="he said to his family, Stay here; indeed, I have perceived a fire; *perhaps I can bring you a torch*" />],
  [11.4, 18.6, <AyahCard refKey="20:12" gold={[0, 1, 2]} trSize={42} tr="*Indeed, I am your Lord*, so remove your sandals. Indeed, you are in the sacred valley of Tuwa" />],
  [18.6, 21.8, <AyahCard refKey="20:20" gold={[3, 4]} tr="So he threw it down, and thereupon *it was a snake, moving swiftly*" />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.45, 3], [0, 'storm', 0.2, 11.4], [3.6, 'whoosh', 0.35, 1.5], [11.4, 'impact', 0.5, 2], [11.4, 'shimmer', 0.5, 4], [18.6, 'impact', 0.6, 2], [18.6, 'whoosh', 0.4, 1.5]];
export const MusaFire: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[11.4, 18.8]} endStart={21.8} duration={MF2_DURATION} audio="audio/musafire-narration.mp3" sfx={SFX} />;
