import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Boulder, Adhan} from './kit6';
import {MushafShot} from '../stories6/kit';

// CURIOSITY HOOK: "one word".
export const BL_DURATION = 25.5;
const SHOTS: Shot[] = [
  [0, 4.4, <Boulder hook />],
  [4.4, 5.8, <Boulder />, 'zoom'],
  [5.8, 13.1, <Boulder />, 'whip'],
  [13.1, 16.8, <MushafShot lit={10} />, 'whip'],
  [16.8, 20.8, <Adhan />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 4.4, <NativeText text="They put a boulder on his chest. He only said ONE word." top={220} size={80} />],
  [4.4, 5.8, <><NativeText text="AHAD" top={300} size={200} color="#f9d77a" /><NativeText text="(One)" top={540} size={70} /></>],
  [5.8, 9.0, <Caption text="*Bilal* was a slave in Makkah, tortured to make him leave Islam." />],
  [9.0, 13.1, <NativeText text="“Ahad… Ahad…” Allah is One." top={260} size={90} color="#f9d77a" />],
  [13.1, 16.8, <AyahCard refKey="112:1" gold={[1, 2, 3]} tr="Say, *He is Allah, One*" />],
  [16.8, 20.8, <Caption text="Years later, that same voice became *the first to call the adhan*." />],
];
const SFX: Cue[] = [[0, 'impact', 0.75, 2.5], [4.4, 'impact', 0.6, 1.4], [5.8, 'whoosh', 0.35, 1.5], [9.0, 'impact', 0.35, 1.5], [10.9, 'impact', 0.35, 1.5], [13.1, 'shimmer', 0.5, 3.7], [16.8, 'shimmer', 0.45, 4]];
export const Bilal: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[4.4]} endStart={20.8} duration={BL_DURATION} audio="audio/bilal-narration.mp3" sfx={SFX} />;
