import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {RockWallWorld, GiantWorld, TreeWorld} from './worlds6';
import {Cue} from '../fx/Timeline';

// Dec 8 "1 DUA" playbook videos, modelled on the two best performers (DuaDebt "debt like a mountain", DuaExam "before an exam
// or a big talk"): a real-life pressure point + one huge literal obstacle that transforms line by line. Narration untrimmed
// (ElevenLabs word timings). Arabic: src/data/duas.json (Hisn al-Muslim dataset, exact substrings).
const G = '#f9d77a', W = '#ffffff', O = '#ff9a3a';
const PUNCH: Cue[] = [[0, 'impact', 0.5, 1.5], [0.5, 'whoosh', 0.4, 1.2]];

export const hard: DuaConfig = {
  audio: 'audio/dua-hard.mp3', duration: 40.0, World: RockWallWorld,
  title: <DuaTitle lines={[['WHEN IT FEELS', W], ['IMPOSSIBLE', O]]} />,
  hookEnd: 3.2, leanEnd: 9.2, snapEnd: 13.7, proofEnd: 17.4, applyStart: 26.4, ctaStart: 34.5, endCardStart: 35.5, loopStart: 36.5,
  pains: [[3.6, 'THE PAPERWORK'], [4.9, 'THE DEADLINE'], [6.2, 'THE TASK YOU KEEP PUTTING OFF']], snapStamp: [12.3, 'FOR EXACTLY THIS'],
  proof: {source: 'ANAS IBN MALIK · SAHIH IBN HIBBAN', text: 'The Prophet ﷺ would say: O Allah, nothing is easy except what You make easy, and You make the hard, if You will, easy', gold: 'if You will, easy', size: 44},
  lineByLineAt: 17.4,
  lines: [
    {ar: duas.hard[0], tr: 'Allāhumma lā sahla illā mā jaʿaltahu sahlā', en: 'O Allah, nothing is easy except what You make easy', start: 19.0, end: 23.3},
    {ar: duas.hard[1], tr: 'wa anta tajʿalul-ḥazna idhā shiʾta sahlā', en: 'and You make the hard, if You will, easy', start: 23.3, end: 26.4},
  ],
  ticks: [[26.6, 'HARD = ROCKY GROUND'], [30.0, 'ALLAH MAKES IT A ROAD'], [32.8, 'THEN TAKE THE FIRST STEP']],
  phone: {refKey: '65:4', range: [20, 27], tr: 'And whoever fears Allah - He will make for him of his matter ease', label: 'SURAH AT-TALAQ · 65:4'},
  sfx: [...PUNCH, [0.9, 'impact', 0.3, 1.2]],
};
export const people: DuaConfig = {
  audio: 'audio/dua-people.mp3', duration: 36.4, World: GiantWorld,
  title: <DuaTitle lines={[['FACING SOMEONE', W], ['WHO SCARES YOU', G]]} />,
  hookEnd: 3.5, leanEnd: 10.7, snapEnd: 14.1, proofEnd: 19.7, applyStart: 26.8, ctaStart: 30.9, endCardStart: 31.9, loopStart: 32.8,
  pains: [[3.6, 'THE BOSS'], [4.7, 'THE MEETING'], [5.7, 'POWER OVER YOU'], [7.8, 'HEART POUNDING']], snapStamp: [12.8, 'WORDS FOR THIS'],
  proof: {source: "ABU MUSA AL-ASH'ARI · ABU DAWUD 1537", text: 'When the Prophet ﷺ feared a people, he would say: O Allah, we place You before them, and we seek refuge in You from their evil', gold: 'feared a people', size: 44},
  lineByLineAt: 19.7,
  lines: [
    {ar: duas.people[0], tr: 'Allāhumma innā najʿaluka fī nuḥūrihim', en: 'O Allah, we place You before them', start: 21.2, end: 24.0},
    {ar: duas.people[1], tr: 'wa naʿūdhu bika min shurūrihim', en: 'and we seek refuge in You from their evil', start: 24.0, end: 26.8},
  ],
  ticks: [[27.0, 'ALLAH IS IN FRONT OF YOU'], [29.8, 'BEFORE THE DOOR OPENS']],
  phone: {refKey: '65:3', range: [5, 10], tr: 'And whoever relies upon Allah - then He is sufficient for him', label: 'SURAH AT-TALAQ · 65:3'},
  sfx: PUNCH,
};
export const loss: DuaConfig = {
  audio: 'audio/dua-loss.mp3', duration: 47.7, World: TreeWorld,
  title: <DuaTitle lines={[['WHEN YOU', W], ['LOSE SOMETHING', G]]} />,
  hookEnd: 2.4, leanEnd: 9.2, snapEnd: 12.1, proofEnd: 31.0, applyStart: 42.1, ctaStart: 43.3, endCardStart: 44.2, loopStart: 45.1,
  pains: [[2.6, 'A JOB'], [3.5, 'A CHANCE'], [4.5, 'SOMEONE YOU LOVE'], [7.0, 'ONLY "INNA LILLAH"']], snapStamp: [11.2, 'HE TAUGHT MORE'],
  proof: {source: 'UMM SALAMAH · SAHIH MUSLIM 918', text: 'Whoever is struck by a calamity and says this, Allah will replace it with something better. When Abu Salamah died, I said it, and Allah replaced him for me with the Messenger of Allah ﷺ', gold: 'something better', size: 40},
  lineByLineAt: 31.0,
  lines: [
    {ar: duas.loss[0], tr: 'Innā lillāhi wa innā ilayhi rājiʿūn', en: 'Indeed we belong to Allah, and indeed to Him we will return', start: 32.5, end: 36.9},
    {ar: duas.loss[1], tr: 'Allāhumma ʾjurnī fī muṣībatī', en: 'O Allah, reward me for my loss', start: 36.9, end: 39.55},
    {ar: duas.loss[2], tr: 'wa akhlif lī khayran minhā', en: 'and replace it for me with something better', start: 39.55, end: 42.1},
  ],
  ticks: [[42.2, 'ON THE DAY IT HAPPENS']],
  phone: {refKey: '2:157', range: [0, 5], tr: 'Those are the ones upon whom are blessings from their Lord and mercy', label: 'SURAH AL-BAQARAH · 2:157'},
  sfx: [...PUNCH, [0, 'storm', 0.25, 9]],
};
export const DuaHard: React.FC = () => <DuaVideo c={hard} />;
export const DuaPeople: React.FC = () => <DuaVideo c={people} />;
export const DuaLoss: React.FC = () => <DuaVideo c={loss} />;
