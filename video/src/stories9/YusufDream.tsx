import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Dream, Trials, Throne, DesertNight} from './kit7';

export const YD_DURATION = 27.5;
const SHOTS: Shot[] = [
  [0, 6.0, <Dream bow={1} hook />],
  [6.0, 9.7, <Dream />, 'zoom'],
  [9.7, 11.8, <Trials stage="well" />, 'whip'],
  [11.8, 13.2, <DesertNight walk fire={false} />, 'whip'],
  [13.2, 14.6, <Trials stage="prison" />, 'whip'],
  [14.6, 24.6, <Throne />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 6.0, <NativeText text="He dreamed 11 stars, the sun and the moon bowed to him." top={1180} size={78} />],
  [4.3, 6.0, <NativeText text="It took DECADES to come true." top={1500} size={86} color="#f9d77a" />],
  [6.0, 9.7, <AyahCard refKey="12:4" range={[5, 14]} gold={[6, 7, 8, 9, 10, 11]} partial trSize={40} tr="*I have seen eleven stars and the sun and the moon*; I saw them prostrating to me" />],
  [9.7, 11.8, <Caption text="His brothers *threw him in a well*." />],
  [11.8, 13.2, <Caption text="*Sold as a slave.*" size={76} />],
  [13.2, 14.6, <Caption text="*Thrown in prison.*" size={76} />],
  [14.6, 19.3, <AyahCard refKey="12:100" range={[0, 6]} gold={[4, 5, 6]} partial tr="And he raised his parents upon the throne, and *they bowed to him in prostration*" />],
  [19.3, 24.6, <AyahCard refKey="12:100" range={[8, 17]} gold={[9, 10, 11, 14, 15, 16, 17]} partial trSize={40} tr="O my father, *this is the explanation of my vision of before. My Lord has made it reality*" />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.55, 4], [4.3, 'impact', 0.45, 1.7], [9.7, 'whoosh', 0.4, 1.5], [11.8, 'whoosh', 0.4, 1.4], [13.2, 'door', 0.5, 1.4], [14.6, 'shimmer', 0.55, 4], [14.6, 'crowd', 0.25, 4.7], [19.3, 'shimmer', 0.35, 3]];
export const YusufDream: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[14.6]} endStart={24.6} duration={YD_DURATION} audio="audio/dream-narration.mp3" sfx={SFX} />;
