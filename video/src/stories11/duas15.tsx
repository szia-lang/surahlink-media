import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {TiredFuel} from './worlds13';
import {
  StormWorld, StAlert, StWindow, StStreet, StRise, StMasjid, StFields, StParting, StSun, StHills, StTurn,
  ForgotWorld, FgWindow, FgStarving, FgUnwrap, FgBites, FgPlate, FgForgot, FgBar, FgDesk, FgTable,
  TreasureWorld, TrInbox, TrCarry, TrOnYou, TrGlint, TrMadinah, TrOpen, TrLift, TrStart,
} from './worlds15';

// Dec 18 batch: MORE VISUALS (inserts on almost every phrase). 2 US-framed + 1 regular. QUIET (no sfx).
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 2412 rain-stop, 3503 forgot Bismillah, 1325 la hawla). "forgot" = the dataset's
// "بِسْمِ اللَّهِ" (first, fully vowelled occurrence in the same hadith) + "فِي أَوَّلِهِ وَآخِرِهِ"; both exact substrings.
// Storm timings from silence detection (no word timings returned); the other two from ElevenLabs word timings.
const G = '#f9d77a', W = '#ffffff';

export const storm: DuaConfig = {
  audio: 'audio/dua-storm.mp3', duration: 57.5, World: StormWorld, quiet: true,
  title: <DuaTitle lines={[['FLOOD WATCH', W], ['ON YOUR PHONE?', G]]} sub="SAY THIS WHEN IT WON'T STOP" />,
  hookEnd: 4.4, leanEnd: 12.6, snapEnd: 17.0, proofEnd: 31.4, applyStart: 42.8, ctaStart: 49.5, endCardStart: 51.8, loopStart: 53.7,
  pains: [[4.53, 'THE ALERT GOES OFF'], [6.08, 'THE RAIN KEEPS COMING'], [7.86, 'STREETS FILLING UP'], [9.69, 'WATCHING THE WATER RISE']], snapStamp: [14.6, 'A DUA FOR THIS'],
  endStamp: [46.98, 'THEN FOLLOW THE WARNINGS'],
  proof: {source: 'ANAS IBN MALIK · SAHIH AL-BUKHARI 1014', text: 'He raised his hands and said: O Allah, around us and not upon us. The rain stopped, and we walked out in the sunshine', gold: 'around us and not upon us', size: 42},
  lineByLineAt: 31.4,
  lines: [
    {ar: duas.storm[0], tr: 'Allāhumma ḥawālaynā wa lā ʿalaynā', en: 'O Allah, around us and not upon us', start: 33.16, end: 36.7},
    {ar: duas.storm[1], tr: 'Allāhumma ʿalal-ākāmi waẓ-ẓirāb', en: 'O Allah, on the hills and the high ground', start: 36.89, end: 39.9},
    {ar: duas.storm[2], tr: 'wa buṭūnil-awdiyah', en: 'in the valleys', start: 40.08, end: 41.1},
    {ar: duas.storm[3], tr: 'wa manābitish-shajar', en: 'and where the trees grow', start: 41.2, end: 42.8},
  ],
  ticks: [[42.94, 'WHEN THE ALERT COMES'], [44.71, "WHEN IT WON'T STOP"]],
  phone: {refKey: '42:28', range: [0, 3], tr: 'And it is He who sends down the rain', label: 'SURAH ASH-SHURA · 42:28'},
  inserts: [
    [4.53, 6.0, <StAlert />], [6.08, 7.8, <StWindow />], [7.86, 9.6, <StStreet />], [9.69, 12.6, <StRise />],
    [15.0, 17.0, <StParting />],
    [17.06, 20.0, <StMasjid />], [20.0, 23.2, <StFields />], [25.48, 27.9, <StParting />], [28.43, 31.3, <StSun />],
    [37.92, 39.9, <StHills what="hills" />], [40.08, 41.1, <StHills what="valley" />], [41.2, 42.8, <StHills what="trees" />],
    [42.94, 44.6, <StAlert />], [44.71, 46.9, <StWindow />], [46.98, 49.3, <StTurn />],
  ],
};
export const forgot: DuaConfig = {
  audio: 'audio/dua-forgot.mp3', duration: 43.2, World: ForgotWorld, quiet: true,
  title: <DuaTitle lines={[['FORGOT TO SAY', W], ['BISMILLAH?', G]]} sub="SAY THIS, EVEN HALFWAY THROUGH" />,
  hookEnd: 4.5, leanEnd: 11.2, snapEnd: 12.6, proofEnd: 24.5, applyStart: 29.7, ctaStart: 35.2, endCardStart: 37.0, loopStart: 39.4,
  pains: [[4.64, 'FOOD ON THE WAY HOME'], [6.36, 'STARVING'], [7.64, 'UNWRAP IT'], [8.72, '3 BITES IN...']], snapStamp: [11.28, 'NOT TOO LATE'],
  endStamp: [33.28, 'THE MOMENT YOU REMEMBER'],
  proof: {source: 'AISHA · ABU DAWUD 3767 · TIRMIDHI 1858', text: 'When one of you eats, let him say Bismillah. If he forgets at the start, let him say: Bismillah, at its beginning and its end', gold: 'at its beginning and its end', size: 42},
  lineByLineAt: 24.5,
  lines: [
    {ar: duas.forgot[0], tr: 'Bismillāhi', en: 'In the name of Allah', start: 25.8, end: 27.4},
    {ar: duas.forgot[1], tr: 'fī awwalihi wa ākhirih', en: 'at its beginning and its end', start: 27.44, end: 29.7},
  ],
  ticks: [[29.72, 'AT THE DRIVE-THRU'], [30.92, 'AT YOUR DESK'], [31.96, 'AT THE DINNER TABLE']],
  phone: {refKey: '7:31', range: [7, 10], tr: 'and eat and drink, but be not excessive', label: "SURAH AL-A'RAF · 7:31"},
  inserts: [
    [4.64, 6.3, <FgWindow />], [6.36, 7.6, <FgStarving />], [7.64, 8.6, <FgUnwrap />], [8.72, 11.2, <FgBites />],
    [12.64, 15.7, <FgPlate />], [15.76, 18.8, <FgPlate gold />], [18.84, 21.3, <FgForgot />], [21.32, 24.4, <FgBar />],
    [27.44, 29.7, <FgBar />],
    [29.72, 30.9, <FgWindow />], [30.92, 31.9, <FgDesk />], [31.96, 33.2, <FgTable />],
  ],
};
export const treasure: DuaConfig = {
  audio: 'audio/dua-treasure.mp3', duration: 43.0, World: TreasureWorld, quiet: true,
  title: <DuaTitle kind="1 SENTENCE" lines={[['A TREASURE', W], ['FROM JANNAH', G]]} sub="FOR WHEN IT'S ALL ON YOU" />,
  hookEnd: 3.3, leanEnd: 10.6, snapEnd: 14.5, proofEnd: 21.8, applyStart: 27.7, ctaStart: 33.8, endCardStart: 36.0, loopStart: 37.9,
  pains: [[3.52, 'EXHAUSTED'], [4.96, 'TOO MUCH'], [6.4, "CAN'T CARRY MORE"], [8.8, "IT'S ALL ON YOU"]], snapStamp: [13.2, 'ONE SENTENCE'],
  proof: {source: "ABU MUSA AL-ASH'ARI · SAHIH AL-BUKHARI 6384", text: 'Shall I not tell you of a treasure from the treasures of Paradise? Say: there is no might and no power except with Allah', gold: 'a treasure from the treasures of Paradise', size: 42},
  lineByLineAt: 21.8,
  lines: [
    {ar: duas.treasure[0], tr: 'Lā ḥawla wa lā quwwata', en: 'There is no might and no power', start: 23.52, end: 25.85},
    {ar: duas.treasure[1], tr: 'illā billāh', en: 'except with Allah', start: 25.92, end: 27.7},
  ],
  ticks: [[27.84, "WHEN YOU CAN'T LIFT IT"], [29.6, 'BEFORE SOMETHING BIG'], [31.76, "WHEN IT'S ALL ON YOU"]],
  phone: {refKey: '18:39', range: [8, 11], tr: 'there is no power except in Allah', label: 'SURAH AL-KAHF · 18:39'},
  inserts: [
    [3.52, 4.9, <TiredFuel />], [4.96, 6.3, <TrInbox />], [6.4, 8.7, <TrCarry />], [8.8, 10.6, <TrOnYou />],
    [12.8, 14.5, <TrGlint />],
    [14.72, 16.3, <TrMadinah />], [16.4, 19.8, <TrOpen />], [20.08, 21.7, <TrGlint />],
    [25.92, 27.7, <TrLift />],
    [27.84, 29.5, <TrCarry />], [29.6, 31.6, <TrStart />], [31.76, 33.7, <TrLift />],
  ],
};

export const DuaStorm: React.FC = () => <DuaVideo c={storm} />;
export const DuaForgot: React.FC = () => <DuaVideo c={forgot} />;
export const DuaTreasure: React.FC = () => <DuaVideo c={treasure} />;
