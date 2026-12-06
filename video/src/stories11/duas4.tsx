import React from 'react';
import duas from '../data/duas.json';
import ayat from '../data/ayat.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {AlarmWorld, WindWorld, PlateWorld, ShadowWorld, TiersWorld} from './worlds4';
import {Cue} from '../fx/Timeline';

// Dec 6 batch 2 "1 DUA" playbook videos (neutral narration). Owner: "add more visuals in the hook": every world opens on an
// extreme close-up of the topic object and punches out to the full scene (hookCam in worlds4.tsx), with an impact + whoosh.
// Arabic: src/data/duas.json (Hisn al-Muslim dataset, exact substrings) and, for 2:201, src/data/ayat.json word ranges.
const G = '#f9d77a', W = '#ffffff', B = '#9fe8ff';
const q = (k: keyof typeof ayat, a: number, b?: number) => ayat[k].words.slice(a, b === undefined ? undefined : b + 1).join(' ');
const PUNCH: Cue[] = [[0, 'impact', 0.5, 1.5], [0.5, 'whoosh', 0.4, 1.2]];

export const wake: DuaConfig = {
  audio: 'audio/dua-wake.mp3', duration: 38.4, World: AlarmWorld,
  title: <DuaTitle lines={[['THE FIRST WORDS', W], ['WHEN YOU WAKE UP', G]]} />,
  hookEnd: 2.6, leanEnd: 8.7, snapEnd: 13.5, proofEnd: 19.1, applyStart: 27.8, ctaStart: 33.9, endCardStart: 35.0, loopStart: 36.0,
  pains: [[4.1, 'HIT SNOOZE'], [5.4, 'GRAB THE PHONE'], [7.8, 'A SCREEN FIRST']], snapStamp: [12.2, 'SAME WORDS'],
  proof: {source: 'HUDHAYFAH · SAHIH AL-BUKHARI 6312', text: 'When the Prophet ﷺ went to bed he would say: In Your name, O Allah, I die and I live. And when he woke up he would say…', gold: 'when he woke up', size: 44},
  lineByLineAt: 19.1,
  lines: [
    {ar: duas.wake[0], tr: 'Al-ḥamdu lillāhil-ladhī aḥyānā baʿda mā amātanā', en: 'All praise is for Allah, who gave us life after He had caused us to die', start: 20.5, end: 25.6},
    {ar: duas.wake[1], tr: 'wa ilayhin-nushūr', en: 'And to Him is the resurrection', start: 25.6, end: 27.8},
  ],
  ticks: [[27.9, 'SLEEP = A SMALL DEATH'], [30.4, 'ONE MORE DAY'], [33.1, 'BEFORE THE PHONE']],
  phone: {refKey: '6:60', range: [0, 3], tr: 'And it is He who takes your souls by night', label: "SURAH AL-AN'AM · 6:60"},
  sfx: [...PUNCH, [0, 'ding', 0.35, 0.6], [0.4, 'ding', 0.3, 0.6], [0.8, 'ding', 0.3, 0.6], [1.2, 'ding', 0.25, 0.6]],
};
export const wind: DuaConfig = {
  audio: 'audio/dua-wind.mp3', duration: 40.8, World: WindWorld,
  title: <DuaTitle lines={[['WHEN THE WIND', W], ['GETS STRONG', B]]} />,
  hookEnd: 3.0, leanEnd: 9.7, snapEnd: 13.3, proofEnd: 19.0, applyStart: 31.6, ctaStart: 36.3, endCardStart: 37.4, loopStart: 38.5,
  pains: [[3.1, 'TREES BENDING'], [4.4, 'WINDOWS SHAKING'], [5.7, 'THE POWER GOES OUT'], [8.0, 'JUST WAITING']], snapStamp: [11.8, 'WORDS FOR IT'],
  proof: {source: 'AISHA · SAHIH MUSLIM 899', text: 'When a strong wind blew, the Prophet ﷺ would say: O Allah, I ask You for its good…', gold: 'When a strong wind blew', size: 50},
  lineByLineAt: 19.0,
  lines: [
    {ar: duas.wind[0], tr: 'Allāhumma innī asʾaluka khayrahā, wa khayra mā fīhā, wa khayra mā ursilat bih', en: 'O Allah, I ask You for its good, the good within it, and the good it was sent with', start: 20.4, end: 25.9},
    {ar: duas.wind[1], tr: 'wa aʿūdhu bika min sharrihā, wa sharri mā fīhā, wa sharri mā ursilat bih', en: 'And I seek refuge in You from its harm, the harm within it, and the harm it was sent with', start: 25.9, end: 31.6},
  ],
  ticks: [[31.7, 'RAIN OR DAMAGE'], [34.8, 'ASK FOR ITS GOOD']],
  phone: {refKey: '30:46', range: [2, 5], tr: 'He sends the winds as bringers of good tidings', label: 'SURAH AR-RUM · 30:46'},
  sfx: [...PUNCH, [0, 'storm', 0.3, 9.7]],
};
export const eat: DuaConfig = {
  audio: 'audio/dua-eat.mp3', duration: 36.5, World: PlateWorld,
  title: <DuaTitle lines={[['AFTER', W], ['YOU EAT', G]]} sub="Past sins forgiven" />,
  hookEnd: 3.8, leanEnd: 8.7, snapEnd: 15.8, proofEnd: 20.1, applyStart: 28.1, ctaStart: 32.3, endCardStart: 33.4, loopStart: 34.4,
  pains: [[4.5, 'FINISH EATING'], [5.6, 'GRAB THE PHONE'], [6.4, 'GET UP'], [7.3, 'NOT ONE WORD']], snapStamp: [13.8, 'PAST SINS FORGIVEN'],
  proof: {source: "MU'ADH IBN ANAS · ABU DAWUD 4023 & AT-TIRMIDHI 3458", text: 'Whoever eats food and then says this, his past sins are forgiven', gold: 'his past sins are forgiven', size: 52},
  lineByLineAt: 20.1,
  lines: [
    {ar: duas.eat[0], tr: 'Al-ḥamdu lillāhil-ladhī aṭʿamanī hādhā', en: 'All praise is for Allah, who fed me this', start: 21.6, end: 24.0},
    {ar: duas.eat[1], tr: 'wa razaqanīh', en: 'and provided it for me', start: 24.0, end: 25.8},
    {ar: duas.eat[2], tr: 'min ghayri ḥawlin minnī wa lā quwwah', en: 'without any power or strength from me', start: 25.8, end: 28.1},
  ],
  ticks: [[28.2, "YOU DIDN'T MAKE THE RAIN"], [29.9, "YOU DIDN'T GROW THE FOOD"], [31.7, 'AFTER EVERY MEAL']],
  phone: {refKey: '2:172', range: [3, 9], tr: 'eat from the good things which We have provided for you and be grateful to Allah', label: 'SURAH AL-BAQARAH · 2:172'},
  sfx: PUNCH,
};
export const fear: DuaConfig = {
  audio: 'audio/dua-fear.mp3', duration: 39.1, World: ShadowWorld,
  title: <DuaTitle lines={[['WOKE UP', W], ['SCARED AT NIGHT?', B]]} />,
  hookEnd: 3.1, leanEnd: 8.4, snapEnd: 11.9, proofEnd: 20.4, applyStart: 33.0, ctaStart: 34.7, endCardStart: 35.8, loopStart: 36.6,
  pains: [[3.2, 'A BAD DREAM'], [4.5, 'SHADOWS ON THE WALL'], [6.1, 'HEART RACING AT 3 AM']], snapStamp: [10.4, 'A DUA FOR THIS'],
  proof: {source: "'AMR IBN SHU'AYB · ABU DAWUD 3893 & AT-TIRMIDHI 3528", text: 'When one of you is startled in his sleep, let him say… and it will not harm him', gold: 'it will not harm him', size: 50},
  lineByLineAt: 20.4,
  lines: [
    {ar: duas.fear[0], tr: 'Aʿūdhu bi kalimātillāhit-tāmmāt', en: 'I seek refuge in the perfect words of Allah', start: 22.0, end: 25.1},
    {ar: duas.fear[1], tr: 'min ghaḍabihī wa ʿiqābih', en: 'from His anger and His punishment', start: 25.1, end: 27.4},
    {ar: duas.fear[2], tr: 'wa sharri ʿibādih', en: 'and from the evil of His servants', start: 27.4, end: 29.5},
    {ar: duas.fear[3], tr: 'wa min hamazātish-shayāṭīni wa an yaḥḍurūn', en: 'and from the whispers of the devils, and from their coming near me', start: 29.5, end: 33.0},
  ],
  ticks: [[33.2, 'SAY IT'], [33.9, 'GO BACK TO SLEEP']],
  phone: {refKey: '23:97', range: [1, 6], tr: 'My Lord, I seek refuge in You from the incitements of the devils', label: "SURAH AL-MU'MINUN · 23:97"},
  sfx: PUNCH,
};
export const most: DuaConfig = {
  audio: 'audio/dua-most.mp3', duration: 38.8, World: TiersWorld,
  title: <DuaTitle lines={[['THE DUA HE', W], ['SAID THE MOST', G]]} sub="Surah Al-Baqarah 2:201" />,
  hookEnd: 3.3, leanEnd: 9.6, snapEnd: 14.4, proofEnd: 20.0, applyStart: 30.3, ctaStart: 34.7, endCardStart: 35.5, loopStart: 36.3,
  pains: [[3.5, 'NOT A LONG ONE'], [4.7, 'NOT A RARE ONE'], [6.2, 'YOU ALREADY KNOW IT'], [7.6, 'BUT WHAT DOES IT MEAN?']], snapStamp: [12.5, 'MOST OFTEN'],
  proof: {source: 'ANAS IBN MALIK · AL-BUKHARI 6389 & MUSLIM 2690', text: 'The dua the Prophet ﷺ made most often was: Our Lord, give us in this world that which is good…', gold: 'made most often', size: 48},
  lineByLineAt: 20.0,
  lines: [
    {ar: q('2:201', 3, 7), tr: 'Rabbanā ātinā fid-dunyā ḥasanah', en: 'Our Lord, give us in this world that which is good', start: 21.4, end: 25.0},
    {ar: q('2:201', 8, 10), tr: 'wa fil-ākhirati ḥasanah', en: 'and in the Hereafter that which is good', start: 25.0, end: 27.4},
    {ar: q('2:201', 11, 13), tr: 'wa qinā ʿadhāban-nār', en: 'and protect us from the punishment of the Fire', start: 27.4, end: 30.3},
  ],
  ticks: [[30.5, 'THIS LIFE'], [32.7, 'THE NEXT ONE'], [33.7, 'SAFETY FROM THE FIRE']],
  phone: {refKey: '2:186', range: [4, 10], tr: 'indeed I am near. I respond to the invocation of the supplicant when he calls upon Me', label: 'SURAH AL-BAQARAH · 2:186'},
  sfx: PUNCH,
};
export const DuaWake: React.FC = () => <DuaVideo c={wake} />;
export const DuaWind: React.FC = () => <DuaVideo c={wind} />;
export const DuaEat: React.FC = () => <DuaVideo c={eat} />;
export const DuaFear: React.FC = () => <DuaVideo c={fear} />;
export const DuaMost: React.FC = () => <DuaVideo c={most} />;
