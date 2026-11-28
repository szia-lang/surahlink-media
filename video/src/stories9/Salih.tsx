import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Thamud, DayCounter} from './kit5';

// CURIOSITY HOOK: shock reversal.
export const SL_DURATION = 25;
const SHOTS: Shot[] = [
  [0, 2.6, <Thamud camelOut={1} hook />],
  [2.6, 7.5, <Thamud crowd />, 'whip'],
  [7.5, 10.4, <Thamud camelOut={1} crowd />, 'zoom'],
  [10.4, 14.4, <Thamud camelOut={2} crowd />, 'whip'],
  [14.4, 16.4, <Thamud gone crowd />],
  [16.4, 19.6, <DayCounter n={3} />, 'whip'],
  [19.6, 21.3, <Thamud quake crowd />],
];
const OVERLAYS: Overlay[] = [
  [0, 2.6, <NativeText text="They demanded a miracle… then they KILLED it." top={230} size={84} />],
  [2.6, 7.5, <Caption text="Thamud told Prophet Salih: “If you are truthful, *bring us a sign*.”" />],
  [7.5, 10.4, <Caption text="So Allah sent them *a she-camel*: a living sign." />],
  [10.4, 14.4, <AyahCard refKey="7:73" range={[18, 30]} gold={[28, 29, 30]} partial trSize={38} tr="This is the she-camel of Allah to you as a sign. So leave her to eat within Allah's land and *do not touch her with harm*" />],
  [14.4, 16.4, <Caption text="But they *hamstrung her*, and mocked him." />],
  [16.4, 19.6, <AyahCard refKey="11:65" range={[1, 6]} gold={[2, 3, 4, 5, 6]} partial tr="he said, *Enjoy yourselves in your homes for three days*" />],
  [19.6, 21.3, <AyahCard refKey="7:78" range={[0, 1]} gold={[0, 1]} partial tr="*So the earthquake seized them*" />],
];
const SFX: Cue[] = [[0, 'impact', 0.8, 2.5], [0.3, 'storm', 0.3, 2.3], [2.6, 'whoosh', 0.4, 1.5], [2.6, 'crowd', 0.3, 4.9], [7.5, 'shimmer', 0.45, 3], [10.4, 'shimmer', 0.3, 3], [14.4, 'impact', 0.5, 2], [16.4, 'tick', 0.45, 3], [19.6, 'impact', 0.9, 2], [19.6, 'storm', 0.6, 1.7]];
export const Salih: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[14.4, 19.6]} endStart={21.3} duration={SL_DURATION} audio="audio/salih-narration.mp3" sfx={SFX} />;
