import React from 'react';
import {Caption} from '../components/Caption';
import {AyahCard} from '../components/AyahCard';
import {HadithCard} from '../fx/scenes';
import {Timeline, Shot, Overlay, Cue} from '../fx/Timeline';
import {HookSpace, Seal, Windows, Courtyard, MushafZoom, LightSpreads, GalaxyShot, WorldAsleep, PullBack, ShieldHouse} from '../kursi2/Kursi2';
import {SpaceTitle} from './SpaceTitle';
// WINNING FORMAT (Kursi2): claim -> "the Prophet said it himself" + hadith -> pain point -> meaning line by line -> calm close.
const SNAP = <Caption text="That's not an opinion. *The Prophet ﷺ said it himself.*" />;
import {Stage, cam, ez, useT, Light} from '../fx/fx';
import {Bands, Stars, NIGHT_SKY} from '../fx/scenes';
import {CaveMouth} from '../stories4/props';

const CaveNight: React.FC<{glow?: boolean}> = ({glow}) => {
  const t = useT();
  return <Stage cam={cam(ez(t, 0, 4, 1.05, 1.2), 180, 460)}><Bands c={NIGHT_SKY} /><Stars t={t} n={80} h={300} /><CaveMouth glow={glow ? 1 : 0.3} />{glow && <Light x={180} y={500} r={9} t={t} />}</Stage>;
};
export const TA_DURATION = 26.5;
const SHOTS: Shot[] = [
  [0, 3.8, <HookSpace />], [3.8, 7.2, <Seal />, 'zoom'], [7.2, 12.1, <Courtyard pulse />, 'whip'], [12.1, 14.9, <Windows />, 'whip'],
  [14.9, 17.9, <CaveNight />, 'zoom'], [17.9, 21.9, <CaveNight glow />], [21.9, 23.4, <Windows answered />, 'whip'],
];
const OVERLAYS: Overlay[] = [
  [0, 3.8, <SpaceTitle title="AL-KAHF" refKey="18:1" range={[0, 6]} line="*10 ayat* that protect you from the Dajjal" />],
  [3.8, 7.2, SNAP],
  [7.2, 12.1, <HadithCard source="THE PROPHET ﷺ · SAHIH MUSLIM" text="Whoever memorizes the first ten verses of Surah al-Kahf will be protected from the Dajjal" gold="protected from the Dajjal" size={46} />],
  [12.1, 14.9, <Caption text="And most people have *no idea what those ayat say*." />],
  [14.9, 17.9, <Caption text="They tell of *young believers* who fled to a cave…" />],
  [17.9, 21.9, <AyahCard refKey="18:10" range={[6, 15]} gold={[6, 7, 8, 9, 10]} partial trSize={40} tr="*Our Lord, grant us from Yourself mercy* and prepare for us from our affair right guidance" />],
  [21.9, 23.4, <Caption text="Now you know *what you're memorizing*." size={66} />],
];
const SFX: Cue[] = [[0, 'shimmer', 0.5, 3.8], [3.8, 'impact', 0.4, 2], [7.2, 'shimmer', 0.35, 3], [12.1, 'whoosh', 0.3, 1.5], [14.9, 'whoosh', 0.3, 1.5], [17.9, 'shimmer', 0.45, 4], [21.9, 'whoosh', 0.3, 1.5]];
export const TenAyat: React.FC = () => <Timeline shots={SHOTS} overlays={OVERLAYS} flashes={[]} endStart={23.4} duration={TA_DURATION} audio="audio/tenayat-narration.mp3" sfx={SFX} />;
