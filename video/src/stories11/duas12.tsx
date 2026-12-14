import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {ThanksWorld, VisitWorld, WuduWorld} from './worlds12';

// Dec 14 batch: 2 US-framed (docs/western-audience-playbook.md) + 1 regular. QUIET (no sfx).
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 2361, 2993, 1732).
const G = '#f9d77a', W = '#ffffff';

export const thanks: DuaConfig = {
  audio: 'audio/dua-thanks.mp3', duration: 34.7, World: ThanksWorld, quiet: true,
  title: <DuaTitle lines={[['COWORKER COVERED', W], ['YOUR SHIFT?', G]]} sub="SAY THIS INSTEAD OF THANKS" />,
  hookEnd: 3.8, leanEnd: 12.88, snapEnd: 20.76, proofEnd: 24.12, applyStart: 28.16, ctaStart: 29.52, endCardStart: 30.1, loopStart: 30.6,
  pains: [[4.0, 'TOOK YOUR SATURDAY'], [5.68, 'ANSWERED YOUR EMAILS'], [7.28, 'HAD YOUR BACK'], [10.0, '"THANKS, I OWE YOU"']], snapStamp: [18.2, 'HIS UTMOST IN PRAISE'],
  proof: {source: 'USAMAH IBN ZAYD · TIRMIDHI 2035', text: 'Whoever has a favor done for him and says to the one who did it: Jazakallahu khayran, has done his utmost in praising him', gold: 'done his utmost in praising him', size: 42},
  lineByLineAt: 24.12,
  lines: [
    {ar: duas.thanks[0], tr: 'Jazākallāhu', en: 'May Allah reward you', start: 25.44, end: 27.2},
    {ar: duas.thanks[1], tr: 'khayran', en: 'with good', start: 27.2, end: 28.16},
  ],
  ticks: [[28.2, 'SAY IT TO THEM TODAY']],
  phone: {refKey: '55:60', range: [0, 4], tr: 'Is the reward for good anything but good?', label: 'SURAH AR-RAHMAN · 55:60'},
};
export const visit: DuaConfig = {
  audio: 'audio/dua-visit.mp3', duration: 34.4, World: VisitWorld, quiet: true,
  title: <DuaTitle lines={[['HOSPITAL', W], ['VISIT?', G]]} sub="SAY THIS AT THE BEDSIDE" />,
  hookEnd: 3.6, leanEnd: 12.16, snapEnd: 17.72, proofEnd: 20.96, applyStart: 26.08, ctaStart: 29.28, endCardStart: 29.9, loopStart: 30.4,
  pains: [[3.92, 'BEEPING MONITORS'], [5.52, 'VISITOR BADGE'], [6.88, 'NOTHING TO SAY'], [9.68, '"GET WELL SOON"']], snapStamp: [15.4, 'EVERY TIME HE VISITED'],
  proof: {source: 'IBN ABBAS · SAHIH AL-BUKHARI 3616', text: 'Whenever the Prophet ﷺ visited a sick person, he would say: No harm, it is a purification, if Allah wills', gold: 'visited a sick person', size: 44},
  lineByLineAt: 20.96,
  lines: [
    {ar: duas.visit[0], tr: 'Lā baʾs', en: 'No harm', start: 22.4, end: 23.4},
    {ar: duas.visit[1], tr: 'ṭahūrun in shāʾ Allāh', en: 'it is a purification, if Allah wills', start: 23.4, end: 26.08},
  ],
  ticks: [[26.1, 'SAY IT AT THE BEDSIDE'], [27.72, 'THEN MAKE DUA FOR THEM']],
  phone: {refKey: '94:5', range: [0, 3], tr: 'For indeed, with hardship will be ease', label: 'SURAH ASH-SHARH · 94:5'},
};
export const wudu: DuaConfig = {
  audio: 'audio/dua-wudu.mp3', duration: 45.1, World: WuduWorld, quiet: true,
  title: <DuaTitle lines={[['AFTER WUDU', W], ['8 GATES OPEN', G]]} />,
  hookEnd: 4.3, leanEnd: 11.52, snapEnd: 22.64, proofEnd: 26.16, applyStart: 37.36, ctaStart: 39.64, endCardStart: 40.2, loopStart: 40.68,
  pains: [[4.64, 'FINISH WUDU'], [6.0, 'DRY YOUR HANDS'], [7.36, 'STRAIGHT TO PRAYER'], [9.92, 'SAY NOTHING']], snapStamp: [17.36, 'THE EIGHT GATES'],
  proof: {source: 'UMAR IBN AL-KHATTAB · SAHIH MUSLIM 234', text: 'Whoever performs wudu well and then says: I bear witness that there is no god but Allah alone, with no partner, and that Muhammad is His servant and Messenger, the eight gates of Paradise are opened for him', gold: 'the eight gates of Paradise', size: 38},
  lineByLineAt: 26.16,
  lines: [
    {ar: duas.wudu[0], tr: 'Ashhadu an lā ilāha illallāh', en: 'I bear witness that there is no god but Allah', start: 27.6, end: 30.72},
    {ar: duas.wudu[1], tr: 'waḥdahu lā sharīka lah', en: 'alone, with no partner', start: 30.72, end: 32.88},
    {ar: duas.wudu[2], tr: 'wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh', en: 'and I bear witness that Muhammad is His servant and His Messenger', start: 32.88, end: 37.36},
  ],
  ticks: [[37.4, 'EVERY TIME YOU FINISH WUDU']],
  phone: {refKey: '2:222', range: [25, 26], tr: 'and loves those who purify themselves', label: 'SURAH AL-BAQARAH · 2:222'},
};
export const DuaThanks: React.FC = () => <DuaVideo c={thanks} />;
export const DuaVisit: React.FC = () => <DuaVideo c={visit} />;
export const DuaWudu: React.FC = () => <DuaVideo c={wudu} />;
