import React from 'react';
import duas from '../data/duas.json';
import ayat from '../data/ayat.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {KettleWorld, StormWorld, FireWorld, HospitalWorld, HighwayWorld} from './worlds3';

// Dec 6 "1 DUA" playbook videos (neutral narration). Hook visual = the dua's topic, big, transforming per line (owner, Dec 5).
// Arabic: src/data/duas.json (Hisn al-Muslim dataset, exact substrings) and, for Quran lines, src/data/ayat.json word ranges.
const G = '#f9d77a', W = '#ffffff', B = '#9fe8ff', R = '#ff6a4a', O = '#ff9a3a';
const q = (k: keyof typeof ayat, a: number, b?: number) => ayat[k].words.slice(a, b === undefined ? undefined : b + 1).join(' ');

export const anger: DuaConfig = {
  audio: 'audio/dua-anger.mp3', duration: 42.0, World: KettleWorld,
  title: <DuaTitle lines={[['ABOUT TO', W], ['LOSE IT?', R]]} />,
  hookEnd: 2.9, leanEnd: 10.8, snapEnd: 15.1, proofEnd: 28.8, applyStart: 34.6, ctaStart: 38.2, endCardStart: 39.6, loopStart: 40.6,
  pains: [[3.1, 'SOMEONE CUTS YOU OFF'], [4.4, "THE KIDS WON'T LISTEN"], [5.8, 'THAT ONE COMMENT'], [8.5, "WORDS YOU CAN'T TAKE BACK"]], snapStamp: [13.1, 'THE WORD'],
  proof: {source: 'SULAYMAN IBN SURAD · AL-BUKHARI 3282 & MUSLIM 2610', text: 'Two men insulted each other near the Prophet ﷺ, one so angry his face turned red. He ﷺ said: I know a word that, if he said it, what he feels would go away', gold: 'what he feels would go away', size: 40},
  lineByLineAt: 28.8,
  lines: [
    {ar: duas.anger[0], tr: 'Aʿūdhu billāhi', en: 'I seek refuge in Allah', start: 30.4, end: 31.9},
    {ar: duas.anger[1], tr: 'minash-shayṭānir-rajīm', en: 'from Shaytan, the outcast', start: 31.9, end: 34.6},
  ],
  ticks: [[34.7, 'THE MOMENT IT RISES'], [36.8, 'BEFORE YOU SPEAK']],
  phone: {refKey: '3:134', range: [5, 9], tr: 'who restrain anger and who pardon the people', label: 'SURAH ALI IMRAN · 3:134'},
};
export const rain: DuaConfig = {
  audio: 'audio/dua-rain.mp3', duration: 42.8, World: StormWorld,
  title: <DuaTitle lines={[['WHEN IT', W], ['RAINS', B]]} sub="Most people just complain" />,
  hookEnd: 2.4, leanEnd: 8.0, snapEnd: 12.9, proofEnd: 27.8, applyStart: 36.3, ctaStart: 39.2, endCardStart: 40.5, loopStart: 41.4,
  pains: [[3.9, 'COMPLAINING'], [5.1, 'THE TRAFFIC'], [6.0, 'THE PLANS'], [7.0, 'THE WEATHER']], snapStamp: [11.3, 'A DUA MOMENT'],
  proof: {source: 'AISHA · SAHIH AL-BUKHARI 1032', text: 'When the Prophet ﷺ saw rain, he would say: O Allah, let it be a beneficial rain', gold: 'a beneficial rain', size: 50},
  lineByLineAt: 27.8,
  lines: [
    {ar: duas.rain[0], tr: 'Allāhumma ṣayyiban nāfiʿā', en: 'O Allah, let it be a beneficial rain', start: 29.0, end: 32.5},
    {ar: duas.rain[1], tr: 'muṭirnā bi faḍlillāhi wa raḥmatih', en: 'We were given rain by the grace of Allah and His mercy (after it rains · Bukhari 846)', start: 32.5, end: 36.3},
  ],
  ticks: [[36.4, 'WHEN IT STARTS'], [37.6, 'LOOK UP & SAY IT']],
  phone: {refKey: '50:9', range: [0, 4], tr: 'And We have sent down blessed rain from the sky', label: 'SURAH QAF · 50:9'},
};
export const fire: DuaConfig = {
  audio: 'audio/dua-fire.mp3', duration: 43.5, World: FireWorld,
  title: <DuaTitle lines={[['THROWN INTO', W], ['THE FIRE', O]]} sub="What Ibrahim said" />,
  hookEnd: 4.8, leanEnd: 8.2, snapEnd: 10.2, proofEnd: 24.7, applyStart: 31.8, ctaStart: 34.6, endCardStart: 39.6, loopStart: 41.3,
  pains: [[5.0, 'THE FIRE'], [7.1, 'THROWN IN']], snapStamp: [8.8, '4 WORDS'],
  proof: {source: "IBN 'ABBAS · SAHIH AL-BUKHARI 4563", text: 'Hasbunallahu wa ni‘mal wakil was said by Ibrahim when he was thrown into the fire, and by Muhammad ﷺ when they said: the people have gathered against you', gold: 'thrown into the fire', size: 40},
  lineByLineAt: 24.7,
  lines: [
    {ar: q('3:173', 13, 14), tr: 'Ḥasbunallāh', en: 'Sufficient for us is Allah', start: 26.0, end: 28.6},
    {ar: q('3:173', 15, 16), tr: 'wa niʿmal-wakīl', en: 'and He is the best Disposer of affairs', start: 28.6, end: 31.8},
  ],
  ticks: [[31.9, 'WHEN ALL IS AGAINST YOU']],
  phone: {refKey: '21:69', range: [1, 6], tr: 'O fire, be coolness and safety upon Abraham', label: "SURAH AL-ANBIYA' · 21:69"},
};
export const sick: DuaConfig = {
  audio: 'audio/dua-sick.mp3', duration: 45.0, World: HospitalWorld,
  title: <DuaTitle lines={[['SOMEONE YOU', W], ['LOVE IS SICK', G]]} />,
  hookEnd: 3.0, leanEnd: 9.4, snapEnd: 13.1, proofEnd: 23.4, applyStart: 37.8, ctaStart: 40.7, endCardStart: 42.0, loopStart: 43.4,
  pains: [[3.2, 'THE HOSPITAL ROOM'], [4.7, 'THE BEEPING'], [6.3, 'WAITING ON RESULTS']], snapStamp: [11.5, 'A DUA FOR THIS'],
  proof: {source: 'AISHA · AL-BUKHARI 5743 & MUSLIM 2191', text: 'When the Prophet ﷺ visited a sick member of his family, he would wipe over them with his right hand and say…', gold: 'wipe over them with his right hand', size: 44},
  lineByLineAt: 23.4,
  lines: [
    {ar: duas.ruqyah[0], tr: 'Allāhumma rabban-nās, adhhibil-baʾs', en: 'O Allah, Lord of the people, take away the harm', start: 25.0, end: 29.6},
    {ar: duas.ruqyah[1], tr: 'washfi, antash-shāfī', en: 'Cure, You are the One who cures', start: 29.6, end: 32.4},
    {ar: duas.ruqyah[2], tr: 'lā shifāʾa illā shifāʾuk', en: 'There is no cure except Your cure', start: 32.4, end: 35.2},
    {ar: duas.ruqyah[3], tr: 'shifāʾan lā yughādiru saqamā', en: 'a cure that leaves no illness behind', start: 35.2, end: 37.8},
  ],
  ticks: [[37.9, 'SAY IT OVER THEM']],
  guardrail: [38.8, "Keep following the doctors' care: the dua goes with it, not instead of it."],
  phone: {refKey: '26:80', range: [0, 3], tr: 'And when I am ill, it is He who cures me', label: "SURAH ASH-SHU'ARA · 26:80"},
};
export const car: DuaConfig = {
  audio: 'audio/dua-car.mp3', duration: 44.4, World: HighwayWorld,
  title: <DuaTitle lines={[['EVERY TIME YOU', W], ['GET IN THE CAR', G]]} />,
  hookEnd: 3.1, leanEnd: 7.4, snapEnd: 10.9, proofEnd: 24.8, applyStart: 38.7, ctaStart: 40.5, endCardStart: 41.7, loopStart: 42.7,
  pains: [[3.3, 'GET IN'], [4.4, 'CHECK THE PHONE'], [5.4, 'GO'], [6.2, 'NO DUA']], snapStamp: [9.6, 'IN THE QURAN'],
  proof: {source: "'ALI IBN RABI'AH · ABU DAWUD 2602 & AT-TIRMIDHI 3446", text: "'Ali said Bismillah, then Alhamdulillah, recited the ayah, then smiled and said: I saw the Prophet ﷺ do as I have done", gold: 'do as I have done', size: 42},
  lineByLineAt: 24.8,
  lines: [
    {ar: duas.ride[0], tr: 'Bismillāh, wal-ḥamdu lillāh', en: 'In the name of Allah, and all praise is for Allah', start: 25.8, end: 29.9},
    {ar: q('43:13', 11, 19), tr: 'Subḥānal-ladhī sakhkhara lanā hādhā wa mā kunnā lahū muqrinīn', en: 'Exalted is He who has subjected this to us, and we could not have subdued it', start: 29.9, end: 34.8},
    {ar: q('43:14', 0), tr: 'wa innā ilā rabbinā la-munqalibūn', en: 'And indeed we, to our Lord, will surely return', start: 34.8, end: 38.7},
  ],
  ticks: [[38.8, 'BEFORE YOU PULL OUT']],
  phone: {refKey: '43:13', range: [3, 6], tr: 'then remember the favor of your Lord', label: 'SURAH AZ-ZUKHRUF · 43:13'},
};
export const DuaAnger: React.FC = () => <DuaVideo c={anger} />;
export const DuaRain: React.FC = () => <DuaVideo c={rain} />;
export const DuaFire: React.FC = () => <DuaVideo c={fire} />;
export const DuaSick: React.FC = () => <DuaVideo c={sick} />;
export const DuaCar: React.FC = () => <DuaVideo c={car} />;
