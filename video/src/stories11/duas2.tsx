import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {DoorWorld, MountainWorld, CeilingWorld} from './worlds2';

// Dec 4 "1 DUA" playbook videos (neutral narration). Arabic: src/data/duas.json (Hisn al-Muslim dataset).
// Two mark fixes to the dataset text (letters unchanged): a doubled fatha in "وَلَاَ" and the kasra on the kaf of
// "بِفَضْلِكِ" (addressing Allah, it is "بِفَضْلِكَ" with a fatha, as in at-Tirmidhi 3563).
const G = '#f9d77a', W = '#ffffff';
const home = duas.home.map((s) => s.replace('وَلَاَ', 'وَلَا'));
const kif = duas.kifayah.map((s) => s.replace('بِفَضْلِكِ', 'بِفَضْلِكَ'));

export const leave: DuaConfig = {
  audio: 'audio/dua-home.mp3', duration: 44.4, World: DoorWorld,
  title: <DuaTitle lines={[['LEAVING', W], ['THE HOUSE', G]]} sub="Say this every time" />,
  hookEnd: 3.5, leanEnd: 10.7, snapEnd: 15.2, proofEnd: 27.0, applyStart: 36.6, ctaStart: 40.4, endCardStart: 41.9, loopStart: 42.9,
  pains: [[5.4, 'TRAFFIC'], [6.3, 'WORK'], [7.0, 'THE TO-DO LIST'], [8.7, 'NOT ONE WORD TO ALLAH']], snapStamp: [13.6, 'AT THE DOOR'], endStamp: [38.9, '5 SECONDS'],
  proof: {source: 'ANAS IBN MALIK · ABU DAWUD 5095 & AT-TIRMIDHI 3426', text: 'Whoever says it when he leaves his house, it is said to him: you are guided, sufficed and protected, and the devil moves away from him', gold: 'guided, sufficed and protected', size: 42},
  lineByLineAt: 27.0,
  lines: [
    {ar: home[0], tr: 'Bismillāh', en: 'In the name of Allah', start: 28.9, end: 30.8},
    {ar: home[1], tr: 'tawakkaltu ʿalallāh', en: 'I put my trust in Allah', start: 30.8, end: 32.9},
    {ar: home[2], tr: 'wa lā ḥawla wa lā quwwata illā billāh', en: 'There is no power and no strength except with Allah', start: 32.9, end: 36.6},
  ],
  ticks: [[36.8, 'EVERY TIME YOU STEP OUT']],
  phone: {refKey: '65:3', range: [5, 10], tr: 'And whoever relies upon Allah - then He is sufficient for him', label: 'SURAH AT-TALAQ · 65:3'},
};
export const debt: DuaConfig = {
  audio: 'audio/dua-debt.mp3', duration: 43.5, World: MountainWorld,
  title: <DuaTitle lines={[['DEBT AS BIG', W], ['AS A MOUNTAIN', G]]} />,
  hookEnd: 4.3, leanEnd: 9.4, snapEnd: 13.1, proofEnd: 25.5, applyStart: 36.4, ctaStart: 39.8, endCardStart: 41.2, loopStart: 42.2,
  pains: [[4.5, 'BILLS'], [5.1, 'LOANS'], [5.9, 'CREDIT CARDS'], [7.0, 'PAY ONE… TWO MORE']], snapStamp: [11.8, 'A DUA FOR DEBT'],
  proof: {source: "'ALI IBN ABI TALIB · AT-TIRMIDHI 3563", text: 'Shall I not teach you words the Messenger of Allah ﷺ taught me? Even if you had a debt like a mountain, Allah would pay it for you', gold: 'a debt like a mountain', size: 44},
  lineByLineAt: 25.5,
  lines: [
    {ar: kif[0], tr: 'Allāhumma-kfinī bi ḥalālika ʿan ḥarāmik', en: "O Allah, make what is halal enough for me, so I don't need the haram", start: 27.1, end: 32.1},
    {ar: kif[1], tr: 'wa aghninī bi faḍlika ʿamman siwāk', en: 'and by Your favor, make me free of need for anyone but You', start: 32.1, end: 36.4},
  ],
  ticks: [[36.5, 'SAY IT OFTEN'], [37.6, 'KEEP PAYING IT OFF']],
  guardrail: [38.4, 'Make the dua and make a plan: budget, and talk to whoever you owe.'],
  phone: {refKey: '65:3', range: [0, 4], tr: 'And will provide for him from where he does not expect', label: 'SURAH AT-TALAQ · 65:3'},
};
export const karb: DuaConfig = {
  audio: 'audio/dua-karb.mp3', duration: 46.0, World: CeilingWorld,
  title: <DuaTitle lines={[['WHEN THINGS', W], ['GET HEAVY', G]]} sub="What the Prophet ﷺ said" />,
  hookEnd: 4.2, leanEnd: 11.7, snapEnd: 14.9, proofEnd: 22.4, applyStart: 39.3, ctaStart: 42.3, endCardStart: 43.7, loopStart: 44.7,
  pains: [[4.3, "A CALL YOU DIDN'T WANT"], [6.0, 'BAD NEWS'], [7.9, 'A DOOR CLOSES'], [9.5, 'WHAT DO YOU SAY?']], snapStamp: [13.0, 'HIS WORDS'],
  proof: {source: "IBN 'ABBAS · AL-BUKHARI 6346 & MUSLIM 2730", text: 'The Prophet ﷺ used to say at times of distress: There is no god but Allah, the Magnificent, the Forbearing…', gold: 'at times of distress', size: 46},
  lineByLineAt: 22.4,
  lines: [
    {ar: duas.karb[0], tr: 'Lā ilāha illallāhul-ʿAẓīmul-Ḥalīm', en: 'There is no god but Allah, the Magnificent, the Forbearing', start: 23.9, end: 27.7},
    {ar: duas.karb[1], tr: 'lā ilāha illallāhu rabbul-ʿarshil-ʿaẓīm', en: 'There is no god but Allah, Lord of the Mighty Throne', start: 27.7, end: 32.5},
    {ar: duas.karb[2], tr: 'lā ilāha illallāhu rabbus-samāwāti wa rabbul-arḍi wa rabbul-ʿarshil-karīm', en: 'There is no god but Allah, Lord of the heavens, Lord of the earth, Lord of the Noble Throne', start: 32.5, end: 39.3},
  ],
  ticks: [[39.4, 'WHEN THE NEWS IS BAD'], [40.9, 'BEFORE YOU REACT']],
  phone: {refKey: '94:6', range: [0, 3], tr: 'Indeed, with hardship will be ease', label: 'SURAH ASH-SHARH · 94:6'},
};
export const DuaLeave: React.FC = () => <DuaVideo c={leave} />;
export const DuaDebt: React.FC = () => <DuaVideo c={debt} />;
export const DuaKarb: React.FC = () => <DuaVideo c={karb} />;
