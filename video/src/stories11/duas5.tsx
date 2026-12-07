import React from 'react';
import duas from '../data/duas.json';
import ayat from '../data/ayat.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {ExamWorld, ParentsWorld, ThunderWorld, MasjidDoorWorld, HomeWorld} from './worlds5';
import {Cue} from '../fx/Timeline';

// Dec 7 "1 DUA" playbook videos (neutral narration, untrimmed so ElevenLabs word timings are exact). Hook punch as in duas4.
// Arabic: src/data/ayat.json word ranges (Quran duas) and src/data/duas.json (Hisn al-Muslim dataset, exact substrings).
const G = '#f9d77a', W = '#ffffff', B = '#9fe8ff';
const q = (k: keyof typeof ayat, a: number, b?: number) => ayat[k].words.slice(a, b === undefined ? undefined : b + 1).join(' ');
const PUNCH: Cue[] = [[0, 'impact', 0.5, 1.5], [0.5, 'whoosh', 0.4, 1.2]];

export const exam: DuaConfig = {
  audio: 'audio/dua-exam.mp3', duration: 37.5, World: ExamWorld,
  title: <DuaTitle lines={[['BEFORE AN EXAM', W], ['OR A BIG TALK', G]]} />,
  hookEnd: 4.2, leanEnd: 8.8, snapEnd: 15.3, proofEnd: 18.8, applyStart: 30.5, ctaStart: 33.0, endCardStart: 34.0, loopStart: 34.9,
  pains: [[4.4, 'MIND GOES BLANK'], [6.0, 'HANDS SHAKING'], [7.2, "WORDS WON'T COME OUT"]], snapStamp: [12.6, "MUSA'S DUA"],
  proof: {source: 'SURAH TA-HA · 20:24-25', text: 'Go to Pharaoh. Indeed, he has transgressed. Moses said, "My Lord, expand for me my breast"', gold: 'Go to Pharaoh', size: 48},
  lineByLineAt: 18.8,
  lines: [
    {ar: q('20:25', 1, 4), tr: 'Rabbish-raḥ lī ṣadrī', en: 'My Lord, expand for me my breast', start: 20.5, end: 23.4},
    {ar: q('20:26', 0), tr: 'wa yassir lī amrī', en: 'And ease for me my task', start: 23.4, end: 25.4},
    {ar: q('20:27', 0), tr: 'waḥlul ʿuqdatan min lisānī', en: 'And untie the knot from my tongue', start: 25.4, end: 27.7},
    {ar: q('20:28', 0), tr: 'yafqahū qawlī', en: 'That they may understand my speech', start: 27.7, end: 30.5},
  ],
  ticks: [[30.7, 'BEFORE YOU WALK IN'], [32.4, 'THEN DO YOUR PART']],
  phone: {refKey: '94:6', range: [0, 3], tr: 'Indeed, with hardship will be ease', label: 'SURAH ASH-SHARH · 94:6'},
  sfx: [...PUNCH, [0, 'tick', 0.3, 0.5], [0.5, 'tick', 0.3, 0.5], [1, 'tick', 0.3, 0.5], [1.5, 'tick', 0.3, 0.5]],
};
export const parents: DuaConfig = {
  audio: 'audio/dua-parents.mp3', duration: 39.6, World: ParentsWorld,
  title: <DuaTitle lines={[['ONE DUA FOR', W], ['YOUR PARENTS', G]]} />,
  hookEnd: 3.0, leanEnd: 9.0, snapEnd: 14.0, proofEnd: 23.7, applyStart: 30.1, ctaStart: 35.4, endCardStart: 36.4, loopStart: 37.3,
  pains: [[3.3, 'GETTING OLDER'], [4.7, "YOU'RE BUSY"], [5.8, 'SHORTER CALLS'], [7.2, 'FEWER VISITS']], snapStamp: [11.8, 'IN THE QURAN'],
  proof: {source: 'ABU HURAYRAH · SAHIH MUSLIM 2551', text: 'Disgraced is the one whose parents, one or both of them, reach old age with him, and he does not enter Paradise', gold: 'does not enter Paradise', size: 46},
  lineByLineAt: 23.7,
  lines: [
    {ar: q('17:24', 7, 8), tr: 'Rabbir-ḥamhumā', en: 'My Lord, have mercy upon them', start: 25.4, end: 27.9},
    {ar: q('17:24', 9, 11), tr: 'kamā rabbayānī ṣaghīrā', en: 'as they brought me up when I was small', start: 27.9, end: 30.1},
  ],
  ticks: [[30.3, 'THEY CARRIED YOU'], [32.6, 'SAY IT EVERY DAY'], [34.3, "HERE OR NOT"]],
  phone: {refKey: '17:23', range: [6, 7], tr: 'and to parents, good treatment', label: "SURAH AL-ISRA' · 17:23"},
  sfx: PUNCH,
};
export const thunder: DuaConfig = {
  audio: 'audio/dua-thunder.mp3', duration: 37.3, World: ThunderWorld,
  title: <DuaTitle lines={[['WHEN YOU HEAR', W], ['THUNDER', B]]} />,
  hookEnd: 2.4, leanEnd: 8.9, snapEnd: 13.2, proofEnd: 20.5, applyStart: 28.6, ctaStart: 33.0, endCardStart: 34.0, loopStart: 34.8,
  pains: [[2.6, 'THE FLASH'], [3.6, 'THE BOOM'], [4.5, 'WINDOWS SHAKING'], [7.0, 'JUST JUMPING']], snapStamp: [11.4, 'THE THUNDER GLORIFIES'],
  proof: {source: "'ABDULLAH IBN AZ-ZUBAYR · MUWATTA MALIK", text: 'When he heard thunder, he would stop talking and say: Glory be to the One whom the thunder glorifies with His praise…', gold: 'stop talking', size: 46},
  lineByLineAt: 20.5,
  lines: [
    {ar: duas.thunder[0], tr: 'Subḥānal-ladhī yusabbiḥur-raʿdu bi ḥamdih', en: 'Glory be to the One whom the thunder glorifies with His praise', start: 22.0, end: 26.0},
    {ar: duas.thunder[1], tr: 'wal-malāʾikatu min khīfatih', en: 'and the angels too, out of fear of Him', start: 26.0, end: 28.6},
  ],
  ticks: [[28.9, 'EVERY BOOM = TASBIH'], [32.5, 'JOIN IT']],
  phone: {refKey: '13:13', range: [0, 2], tr: 'And the thunder exalts Allah with praise of Him', label: "SURAH AR-RA'D · 13:13"},
  sfx: [...PUNCH, [0, 'storm', 0.35, 8.9], [1.4, 'impact', 0.3, 1.2], [2.8, 'impact', 0.3, 1.2], [4.6, 'impact', 0.25, 1.2], [6.8, 'impact', 0.25, 1.2]],
};
export const masjid: DuaConfig = {
  audio: 'audio/dua-masjid.mp3', duration: 38.6, World: MasjidDoorWorld,
  title: <DuaTitle kind="2 DUAS" lines={[['FOR THE', W], ['MASJID DOOR', G]]} sub="One in, one out" />,
  hookEnd: 4.3, leanEnd: 8.4, snapEnd: 12.4, proofEnd: 20.3, applyStart: 31.1, ctaStart: 34.0, endCardStart: 35.0, loopStart: 36.3,
  pains: [[5.1, 'WALK IN'], [5.7, 'CHECKING THE PHONE'], [7.0, 'WALK OUT THE SAME WAY']], snapStamp: [11.0, 'ONE FOR EACH DOOR'],
  proof: {source: 'ABU HUMAYD OR ABU USAYD · SAHIH MUSLIM 713', text: 'When one of you enters the masjid, let him say: O Allah, open for me the doors of Your mercy. And when he leaves, let him say: O Allah, I ask You from Your bounty', gold: 'the doors of Your mercy', size: 40},
  lineByLineAt: 20.3,
  lines: [
    {ar: duas.masjid[0], tr: 'Allāhummaf-taḥ lī abwāba raḥmatik', en: 'Going in: O Allah, open for me the doors of Your mercy', start: 22.0, end: 26.8},
    {ar: duas.masjid[1], tr: 'Allāhumma innī asʾaluka min faḍlik', en: 'Coming out: O Allah, I ask You from Your bounty', start: 26.8, end: 31.1},
  ],
  ticks: [[31.2, 'MERCY GOING IN'], [32.6, 'BOUNTY COMING OUT']],
  phone: {refKey: '72:18', range: [0, 2], tr: 'that the masjids are for Allah', label: 'SURAH AL-JINN · 72:18'},
  sfx: [...PUNCH, [22.0, 'door', 0.4, 2]],
};
export const family: DuaConfig = {
  audio: 'audio/dua-family.mp3', duration: 35.6, World: HomeWorld,
  title: <DuaTitle lines={[['FOR YOUR SPOUSE', W], ['& YOUR KIDS', G]]} />,
  hookEnd: 2.9, leanEnd: 8.2, snapEnd: 11.0, proofEnd: 14.9, applyStart: 24.4, ctaStart: 30.6, endCardStart: 31.5, loopStart: 32.4,
  pains: [[3.2, 'THE ARGUMENTS'], [4.4, 'THE SCREENS'], [5.7, 'HOME, BUT NOT TOGETHER']], snapStamp: [10.0, 'IN THE QURAN'],
  proof: {source: 'SURAH AL-FURQAN · 25:63', text: 'And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them harshly, they say words of peace', gold: 'the servants of the Most Merciful', size: 42},
  lineByLineAt: 14.9,
  lines: [
    {ar: q('25:74', 2, 7), tr: 'Rabbanā hab lanā min azwājinā wa dhurriyyātinā', en: 'Our Lord, grant us from among our wives and offspring', start: 16.4, end: 20.0},
    {ar: q('25:74', 8, 9), tr: 'qurrata aʿyun', en: 'comfort to our eyes', start: 20.0, end: 21.6},
    {ar: q('25:74', 10, 12), tr: 'wajʿalnā lil-muttaqīna imāmā', en: 'and make us an example for the righteous', start: 21.6, end: 24.4},
  ],
  ticks: [[24.6, 'COMFORT TO THE EYES'], [26.2, 'A FAMILY THAT BRINGS JOY'], [28.1, 'THE ONE YOU HAVE'], [29.8, 'OR HOPE FOR']],
  phone: {refKey: '30:21', range: [10, 13], tr: 'and He placed between you affection and mercy', label: 'SURAH AR-RUM · 30:21'},
  sfx: PUNCH,
};
export const DuaExam: React.FC = () => <DuaVideo c={exam} />;
export const DuaParents: React.FC = () => <DuaVideo c={parents} />;
export const DuaThunder: React.FC = () => <DuaVideo c={thunder} />;
export const DuaMasjid: React.FC = () => <DuaVideo c={masjid} />;
export const DuaFamily: React.FC = () => <DuaVideo c={family} />;
