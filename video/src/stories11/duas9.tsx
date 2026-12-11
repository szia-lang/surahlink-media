import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {GreenCardWorld, LayoffWorld, ClothesWorld} from './worlds9';

// Dec 12 batch: 2 US-framed (docs/western-audience-playbook.md: "[US situation]? Say this before you [action]." hooks, US
// settings/UI, subtle flag) + 1 regular. QUIET (no sfx). Arabic: src/data/duas.json (Hisn al-Muslim Ids 887, 2410).
const G = '#f9d77a', W = '#ffffff', GR = '#7ee0a0', R = '#ff8a7a';

export const greencard: DuaConfig = {
  audio: 'audio/dua-greencard.mp3', duration: 35.6, World: GreenCardWorld, quiet: true,
  title: <DuaTitle lines={[['GREEN CARD', W], ['APPROVED?', GR]]} sub="SAY THIS BEFORE YOU POST IT" />,
  hookEnd: 3.5, leanEnd: 13.4, snapEnd: 18.5, proofEnd: 21.4, applyStart: 27.4, ctaStart: 30.0, endCardStart: 30.8, loopStart: 31.62,
  pains: [[3.84, 'YEARS OF FORMS'], [5.44, 'THE INTERVIEW'], [6.56, 'CHECKING THE MAILBOX'], [11.3, 'STRAIGHT TO YOUR PHONE']], snapStamp: [16.3, 'WHEN HE SAW SOMETHING HE LIKED'],
  proof: {source: 'AISHA · SUNAN IBN MAJAH 3803', text: 'When the Prophet ﷺ saw something he liked, he would say: All praise is for Allah, by whose favor good things are completed', gold: 'something he liked', size: 44},
  lineByLineAt: 21.4,
  lines: [
    {ar: duas.goodnews[0], tr: 'Al-ḥamdu lillāhil-ladhī bi niʿmatihi', en: 'All praise is for Allah, by whose favor', start: 22.88, end: 24.88},
    {ar: duas.goodnews[1], tr: 'tatimmuṣ-ṣāliḥāt', en: 'good things are completed', start: 24.88, end: 27.4},
  ],
  ticks: [[27.5, 'THANK ALLAH FIRST'], [29.2, 'THEN SHARE THE NEWS']],
  phone: {refKey: '14:7', range: [3, 5], tr: 'If you are grateful, I will surely increase you', label: 'SURAH IBRAHIM · 14:7'},
};
export const laidoff: DuaConfig = {
  audio: 'audio/dua-laidoff.mp3', duration: 35.6, World: LayoffWorld, quiet: true,
  title: <DuaTitle lines={[['LAID OFF', W], ['TODAY?', R]]} sub="SAY THIS BEFORE YOU DO ANYTHING ELSE" />,
  hookEnd: 3.9, leanEnd: 14.0, snapEnd: 19.3, proofEnd: 22.2, applyStart: 26.85, ctaStart: 29.8, endCardStart: 30.6, loopStart: 31.4,
  pains: [[4.0, 'ROLE ELIMINATED'], [6.64, 'BADGE STOPS WORKING'], [8.24, 'RENT DUE ON THE 1ST'], [11.6, 'PANIC. BLAME.']], snapStamp: [17.4, 'WHEN HE SAW SOMETHING HE DISLIKED'],
  proof: {source: 'AISHA · SUNAN IBN MAJAH 3803', text: 'When the Prophet ﷺ saw something he disliked, he would say: All praise is for Allah in every situation', gold: 'in every situation', size: 44},
  lineByLineAt: 22.2,
  lines: [
    {ar: duas.badnews[0], tr: 'Al-ḥamdu lillāh', en: 'All praise is for Allah', start: 23.4, end: 25.24},
    {ar: duas.badnews[1], tr: 'ʿalā kulli ḥāl', en: 'in every situation', start: 25.24, end: 26.85},
  ],
  ticks: [[26.9, 'SAY IT'], [27.76, 'TAKE A BREATH'], [28.92, 'UPDATE YOUR RESUME']],
  phone: {refKey: '2:155', range: [0, 11], tr: 'And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient', label: 'SURAH AL-BAQARAH · 2:155'},
};
export const clothes: DuaConfig = {
  audio: 'audio/dua-clothes.mp3', duration: 38.5, World: ClothesWorld, quiet: true,
  title: <DuaTitle lines={[['WHEN YOU PUT ON', W], ['SOMETHING NEW', G]]} />,
  hookEnd: 2.6, leanEnd: 9.9, snapEnd: 14.7, proofEnd: 19.0, applyStart: 32.4, ctaStart: 33.8, endCardStart: 34.7, loopStart: 35.5,
  pains: [[2.8, 'A NEW JACKET'], [4.0, 'NEW SHOES'], [5.12, 'THE EID OUTFIT'], [8.1, 'MIRROR. PICTURE.']], snapStamp: [13.0, 'EVERY NEW GARMENT'],
  proof: {source: "ABU SA'ID AL-KHUDRI · ABU DAWUD 4020 · TIRMIDHI 1767", text: 'When the Prophet ﷺ put on a new garment, he would say: O Allah, all praise is Yours, You clothed me with it', gold: 'a new garment', size: 42},
  lineByLineAt: 19.0,
  lines: [
    {ar: duas.clothes[0], tr: 'Allāhumma lakal-ḥamdu anta kasawtanīh', en: 'O Allah, all praise is Yours. You clothed me with it', start: 20.32, end: 24.8},
    {ar: duas.clothes[1], tr: 'asʾaluka min khayrihi wa khayri mā ṣuniʿa lah', en: 'I ask You for its good and the good it was made for', start: 24.8, end: 28.16},
    {ar: duas.clothes[2], tr: 'wa aʿūdhu bika min sharrihi wa sharri mā ṣuniʿa lah', en: 'and I seek refuge in You from its evil and the evil it was made for', start: 28.16, end: 32.4},
  ],
  ticks: [[32.5, 'THE FIRST TIME YOU WEAR IT']],
  phone: {refKey: '7:26', range: [9, 12], tr: 'But the clothing of righteousness - that is best', label: "SURAH AL-A'RAF · 7:26"},
};
export const DuaGreenCard: React.FC = () => <DuaVideo c={greencard} />;
export const DuaLaidOff: React.FC = () => <DuaVideo c={laidoff} />;
export const DuaClothes: React.FC = () => <DuaVideo c={clothes} />;
