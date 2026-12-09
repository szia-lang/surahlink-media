import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {PrayerWorld, PainWorld, JobWorld} from './worlds7';
import {Cue} from '../fx/Timeline';

// Dec 9 "1 DUA" playbook videos, same recipe as the debt/exam winners (instantly recognisable problem + one huge literal image
// at frame 0 that transforms line by line). Narration untrimmed (ElevenLabs word timings). Arabic: src/data/duas.json
// (Hisn al-Muslim dataset, exact substrings: Ids 1743, 3239, 992).
const G = '#f9d77a', W = '#ffffff', O = '#ff9a3a';
const PUNCH: Cue[] = [[0, 'impact', 0.5, 1.5], [0.5, 'whoosh', 0.4, 1.2]];

export const focus: DuaConfig = {
  audio: 'audio/dua-focus.mp3', duration: 47.6, World: PrayerWorld,
  title: <DuaTitle lines={[['WHEN YOUR MIND', W], ['WANDERS IN SALAH', G]]} />,
  hookEnd: 3.2, leanEnd: 13.6, snapEnd: 18.1, proofEnd: 33.4, applyStart: 39.0, ctaStart: 42.2, endCardStart: 43.1, loopStart: 44.0,
  pains: [[7.2, 'YOUR PHONE'], [8.0, 'YOUR BILLS'], [8.9, 'EVERYTHING YOU FORGOT'], [11.1, "CAN'T REMEMBER WHAT YOU RECITED"]], snapStamp: [16.9, 'THIS EXACT PROBLEM'],
  proof: {source: "UTHMAN IBN ABI AL-AS · SAHIH MUSLIM 2203", text: 'Shaytan comes between me and my prayer. The Prophet ﷺ said: That is a devil called Khinzab. When you sense him, seek refuge in Allah from him, and spit lightly to your left three times', gold: 'Khinzab', size: 40},
  lineByLineAt: 33.4,
  lines: [
    {ar: duas.focus[0], tr: 'Aʿūdhu billāhi', en: 'I seek refuge in Allah', start: 34.88, end: 36.6},
    {ar: duas.focus[1], tr: 'minash-shayṭānir-rajīm', en: 'from Shaytan, the expelled one', start: 36.6, end: 39.0},
  ],
  ticks: [[39.1, 'LIGHT DRY SPIT LEFT ×3'], [40.2, '"ALLAH TOOK HIM AWAY"']],
  phone: {refKey: '23:2', range: [0, 4], tr: 'They who are during their prayer humbly submissive', label: "SURAH AL-MU'MINUN · 23:2"},
  sfx: PUNCH,
};
export const pain: DuaConfig = {
  audio: 'audio/dua-pain.mp3', duration: 43.9, World: PainWorld,
  title: <DuaTitle lines={[['WHEN YOUR', W], ['BODY HURTS', O]]} />,
  hookEnd: 2.3, leanEnd: 9.5, snapEnd: 13.3, proofEnd: 25.1, applyStart: 36.2, ctaStart: 39.2, endCardStart: 40.1, loopStart: 41.1,
  pains: [[2.6, 'YOUR BACK'], [3.7, 'YOUR HEAD'], [5.0, "PAIN THAT WON'T LET YOU SLEEP"], [7.2, 'JUST WAITING IT OUT']], snapStamp: [12.0, 'SOMETHING TO SAY'],
  proof: {source: "UTHMAN IBN ABI AL-AS · SAHIH MUSLIM 2202", text: 'He complained of a pain in his body. The Prophet ﷺ said: Put your hand on the place that hurts and say Bismillah three times, and seven times: I seek refuge in Allah and His power from the evil of what I feel and what I fear', gold: 'Put your hand', size: 38},
  lineByLineAt: 25.1,
  lines: [
    {ar: duas.pain[0], tr: 'Bismillāh  (×3)', en: 'In the name of Allah (3 times)', start: 26.5, end: 29.0},
    {ar: duas.pain[1], tr: 'Aʿūdhu billāhi wa qudratihi  (×7)', en: 'I seek refuge in Allah and His power (7 times)', start: 29.0, end: 33.15},
    {ar: duas.pain[2], tr: 'min sharri mā ajidu wa uḥādhir', en: 'from the evil of what I feel and what I fear', start: 33.15, end: 36.2},
  ],
  ticks: [[36.3, 'HAND ON THE PAIN']],
  guardrail: [38.3, 'Still see a doctor: the dua goes with the treatment, not instead of it.'],
  phone: {refKey: '26:80', range: [0, 3], tr: 'And when I am ill, it is He who cures me', label: "SURAH ASH-SHU'ARA · 26:80"},
  sfx: PUNCH,
};
export const job: DuaConfig = {
  audio: 'audio/dua-job.mp3', duration: 36.7, World: JobWorld,
  title: <DuaTitle lines={[['WHEN YOU', W], ['NEED A JOB', G]]} />,
  hookEnd: 2.3, leanEnd: 8.3, snapEnd: 13.3, proofEnd: 18.4, applyStart: 27.1, ctaStart: 32.4, endCardStart: 33.2, loopStart: 34.05,
  pains: [[2.9, 'THE APPLICATIONS'], [4.0, 'NO REPLY'], [6.3, 'RENT STILL DUE']], snapStamp: [11.6, 'EVERY SINGLE MORNING'],
  proof: {source: 'UMM SALAMAH · SUNAN IBN MAJAH 925', text: 'When he prayed Fajr and said the salam, the Prophet ﷺ would say: O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds', gold: 'good provision', size: 42},
  lineByLineAt: 18.4,
  lines: [
    {ar: duas.job[0], tr: 'Allāhumma innī asʾaluka ʿilman nāfiʿā', en: 'O Allah, I ask You for knowledge that benefits', start: 19.84, end: 23.44},
    {ar: duas.job[1], tr: 'wa rizqan ṭayyibā', en: 'and provision that is good', start: 23.44, end: 25.2},
    {ar: duas.job[2], tr: 'wa ʿamalan mutaqabbalā', en: 'and deeds that are accepted', start: 25.2, end: 27.1},
  ],
  ticks: [[27.2, 'NOT JUST ANY RIZQ: GOOD RIZQ'], [30.2, 'SAY IT AFTER FAJR'], [31.5, 'THEN SEND THE NEXT ONE']],
  phone: {refKey: '51:22', range: [0, 4], tr: 'And in the heaven is your provision and whatever you are promised', label: 'SURAH ADH-DHARIYAT · 51:22'},
  sfx: PUNCH,
};
export const DuaFocus: React.FC = () => <DuaVideo c={focus} />;
export const DuaPain: React.FC = () => <DuaVideo c={pain} />;
export const DuaJob: React.FC = () => <DuaVideo c={job} />;
