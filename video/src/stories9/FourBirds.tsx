import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {FourHills} from './kit5';

// CURIOSITY HOOK: curiosity gap.
export const FB_DURATION = 26;
const SHOTS: Shot[] = [
  [0, 3.9, <FourHills hook />],
  [3.9, 6.9, <FourHills />, 'whip'],
  [6.9, 11.6, <FourHills />, 'zoom'],
  [11.6, 16.5, <FourHills />, 'whip'],
  [16.5, 21.4, <FourHills come />],
];
const OVERLAYS: Overlay[] = [
  [0, 3.9, <NativeText text="Ibrahim asked Allah ONE question. The answer was 4 birds." top={220} size={80} />],
  [3.9, 6.9, <AyahCard refKey="2:260" range={[3, 7]} gold={[3, 4, 5, 6, 7]} partial tr="*My Lord, show me how You give life to the dead*" />],
  [6.9, 11.6, <AyahCard refKey="2:260" range={[8, 15]} gold={[13, 14, 15]} partial tr="Have you not believed? He said, Yes, but only that *my heart may be satisfied*" />],
  [11.6, 16.5, <AyahCard refKey="2:260" range={[16, 31]} gold={[17, 18, 19, 20]} partial trSize={38} tr="*Take four birds* and commit them to yourself. Then put on each hill a portion of them; then call them" />],
  [16.5, 18.6, <AyahCard refKey="2:260" range={[32, 33]} gold={[32, 33]} partial tr="*they will come flying to you in haste*" />],
  [18.6, 21.4, <NativeText text="Even a prophet asked for his heart to be reassured." top={240} size={80} color="#f9d77a" />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3], [0, 'impact', 0.45, 2], [3.9, 'whoosh', 0.4, 1.5], [6.9, 'shimmer', 0.35, 3], [11.6, 'whoosh', 0.4, 1.5], [17.1, 'whoosh', 0.6, 1.5], [18.6, 'shimmer', 0.5, 2.8]];
export const FourBirds: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={21.4} duration={FB_DURATION} audio="audio/birds-narration.mp3" sfx={SFX} />;
