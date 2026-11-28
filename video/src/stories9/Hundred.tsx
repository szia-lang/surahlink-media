import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {NativeText} from '../stories7/kit3';
import {Ruins, Food, Bones} from './kit5';

// CURIOSITY HOOK: impossible fact.
export const HD_DURATION = 27;
const SHOTS: Shot[] = [
  [0, 2.4, <Ruins sleeper years />],
  [2.4, 5.0, <Food />, 'cut'],
  [5.0, 9.3, <Ruins />, 'whip'],
  [9.3, 13.1, <Ruins sleeper years />, 'zoom'],
  [13.1, 17.7, <Ruins sleeper wake />, 'whip'],
  [17.7, 19.7, <Food />, 'zoom'],
  [19.7, 24.0, <Bones />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 5.0, <NativeText text="He died for 100 years… and his food didn't even ROT." top={200} size={80} />],
  [5.0, 9.3, <Caption text="A man passed a ruined town: “*How will Allah bring this back to life?*”" />],
  [9.3, 13.1, <AyahCard refKey="2:259" range={[16, 21]} gold={[16, 17, 18, 19]} partial tr="*So Allah caused him to die for a hundred years*; then He revived him" />],
  [13.1, 17.7, <Caption text="“How long did you stay?” “*A day, or part of a day.*” “No: *100 years.*”" size={56} />],
  [17.7, 19.7, <AyahCard refKey="2:259" range={[36, 41]} gold={[40, 41]} partial tr="Look at your food and your drink; *it has not changed with time*" />],
  [19.7, 24.0, <AyahCard refKey="2:259" range={[48, 55]} gold={[51, 52, 53, 54, 55]} partial tr="And look at the bones - *how We raise them and then We cover them with flesh*" />],
];
const SFX: Cue[] = [[0, 'impact', 0.6, 2], [0, 'tick', 0.45, 2.4], [2.4, 'shimmer', 0.45, 2.6], [5.0, 'whoosh', 0.4, 1.5], [9.3, 'tick', 0.4, 3], [13.1, 'whoosh', 0.4, 1.5], [17.7, 'shimmer', 0.4, 2], [19.7, 'shimmer', 0.5, 4]];
export const Hundred: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[2.4]} endStart={24.0} duration={HD_DURATION} audio="audio/hundred-narration.mp3" sfx={SFX} />;
