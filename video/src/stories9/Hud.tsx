import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {AdCity} from './kit5';

// CURIOSITY HOOK: "have you ever...?"
export const HU_DURATION = 24;
const SHOTS: Shot[] = [
  [0, 3.0, <AdCity wind={1} hook />],
  [3.0, 5.1, <AdCity giants />, 'whip'],
  [5.1, 8.7, <AdCity giants />, 'zoom'],
  [8.7, 10.9, <AdCity giants />, 'whip'],
  [10.9, 15.2, <AdCity giants wind={1} />],
  [15.2, 20.6, <AdCity fallen wind={0.5} />, 'zoom'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.0, <NativeText text="Have you ever heard of a wind that blew for 8 DAYS straight?" top={230} size={80} />],
  [3.0, 5.1, <Caption text="The people of *'Ad* were giants of strength." />],
  [5.1, 8.7, <AyahCard refKey="41:15" range={[7, 11]} gold={[8, 9, 10, 11]} partial tr="and said, *Who is greater than us in strength?*" />],
  [8.7, 10.9, <Caption text="Prophet Hud warned them. *They refused.*" />],
  [10.9, 13.2, <AyahCard refKey="69:6" range={[2, 5]} gold={[3, 4, 5]} partial tr="they were destroyed by *a screaming, violent wind*" />],
  [13.2, 15.2, <AyahCard refKey="69:7" range={[0, 6]} gold={[2, 3, 4, 5]} partial tr="Which Allah imposed upon them *for seven nights and eight days* in succession" />],
  [15.2, 18.8, <AyahCard refKey="69:7" range={[7, 14]} gold={[11, 12, 13, 14]} partial trSize={40} tr="so you would see the people therein fallen *as if they were hollow trunks of palm trees*" />],
  [18.8, 20.6, <NativeText text="Strength means nothing against Allah." top={260} size={90} color="#f9d77a" />],
];
const SFX: Cue[] = [[0, 'storm', 0.7, 3], [0, 'impact', 0.6, 2], [3.0, 'whoosh', 0.4, 1.5], [5.1, 'crowd', 0.35, 3.6], [8.7, 'whoosh', 0.4, 1.5], [10.9, 'storm', 0.8, 4.3], [10.9, 'impact', 0.6, 2], [15.2, 'storm', 0.35, 5.4]];
export const Hud: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[10.9]} endStart={20.6} duration={HU_DURATION} audio="audio/hud-narration.mp3" sfx={SFX} />;
