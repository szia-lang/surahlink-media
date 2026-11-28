import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Echo, Forge} from './kit5';

// CURIOSITY HOOK: "what if...?"
export const DW_DURATION = 26;
const SHOTS: Shot[] = [
  [0, 4.3, <Echo hook />],
  [4.3, 8.6, <Echo />, 'whip'],
  [8.6, 12.3, <Echo birds />, 'zoom'],
  [12.3, 14.4, <Forge />, 'whip'],
  [14.4, 21.2, <Forge armor />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 4.3, <NativeText text="What if the mountains praised Allah WITH you?" top={230} size={82} />],
  [2.7, 4.3, <NativeText text="For one prophet, they did." top={540} size={84} color="#f9d77a" />],
  [4.3, 8.6, <Caption text="Prophet *Dawud* praised Allah so beautifully…" />],
  [8.6, 12.3, <AyahCard refKey="34:10" range={[5, 8]} gold={[5, 6, 7, 8]} partial tr="*O mountains, repeat praises with him, and the birds*" />],
  [12.3, 14.4, <AyahCard refKey="34:10" range={[9, 11]} gold={[9, 10, 11]} partial tr="*And We made pliable for him iron*" />],
  [14.4, 16.5, <Caption text="He shaped armor *with his own hands*." />],
  [16.5, 21.2, <Caption text="The Prophet ﷺ said Dawud would only eat *from the work of his own hands* (Bukhari)." />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.55, 4], [0, 'impact', 0.4, 2], [4.3, 'whoosh', 0.4, 1.5], [8.6, 'shimmer', 0.45, 3.7], [12.3, 'impact', 0.5, 1.5], [12.3, 'whoosh', 0.35, 1.5], [14.4, 'ding', 0.25, 2], [16.5, 'shimmer', 0.35, 3]];
export const Dawud: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={21.2} duration={DW_DURATION} audio="audio/dawud-narration.mp3" sfx={SFX} />;
