import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {MoveInWorld, FlightWorld, AdhanWorld} from './worlds10';

// Dec 12 batch: 2 US-framed (docs/western-audience-playbook.md) + 1 regular. QUIET (no sfx).
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 2900, 1108, 2667).
const G = '#f9d77a', W = '#ffffff', GR = '#7ee0a0';

export const movein: DuaConfig = {
  audio: 'audio/dua-movein.mp3', duration: 39.2, World: MoveInWorld, quiet: true,
  title: <DuaTitle lines={[['NEW', W], ['APARTMENT?', G]]} sub="SAY THIS BEFORE YOU UNPACK" />,
  hookEnd: 3.6, leanEnd: 11.6, snapEnd: 16.8, proofEnd: 24.32, applyStart: 31.4, ctaStart: 34.16, endCardStart: 34.9, loopStart: 35.24,
  pains: [[3.92, 'NEW KEYS'], [5.12, 'BOXES EVERYWHERE'], [6.96, "A PLACE YOU DON'T KNOW"], [9.28, 'DROP. UNPACK.']], snapStamp: [13.52, 'EVERY NEW PLACE YOU STOP AT'],
  proof: {source: 'KHAWLAH BINT HAKIM · SAHIH MUSLIM 2708', text: 'Whoever stops at a place and says: I seek refuge in the perfect words of Allah from the evil of what He has created, nothing will harm him until he leaves that place', gold: 'nothing will harm him', size: 40},
  lineByLineAt: 24.32,
  lines: [
    {ar: duas.newplace[0], tr: 'Aʿūdhu bi kalimātil-lāhit-tāmmāt', en: 'I seek refuge in the perfect words of Allah', start: 25.84, end: 28.8},
    {ar: duas.newplace[1], tr: 'min sharri mā khalaq', en: 'from the evil of what He has created', start: 28.8, end: 31.4},
  ],
  ticks: [[31.52, 'SAY IT AT THE DOOR'], [32.88, 'THEN UNPACK']],
  phone: {refKey: '12:64', range: [11, 13], tr: 'But Allah is the best guardian', label: 'SURAH YUSUF · 12:64'},
};
export const flight: DuaConfig = {
  audio: 'audio/dua-flight.mp3', duration: 41.1, World: FlightWorld, quiet: true,
  title: <DuaTitle lines={[['FLYING HOME', W], ['FOR THE HOLIDAYS?', GR]]} sub="SAY THIS BEFORE TAKEOFF" />,
  hookEnd: 3.7, leanEnd: 12.24, snapEnd: 17.52, proofEnd: 21.04, applyStart: 33.4, ctaStart: 36.16, endCardStart: 36.9, loopStart: 37.24,
  pains: [[4.0, 'SECURITY LINES'], [5.44, 'DELAYED FLIGHTS'], [7.04, 'HOURS FROM FAMILY'], [10.16, 'A MOVIE. SLEEP.']], snapStamp: [14.24, 'EVERY TIME HE TRAVELED'],
  proof: {source: 'ABDULLAH IBN UMAR · SAHIH MUSLIM 1342', text: 'When the Prophet ﷺ set out on a journey, he would say: O Allah, make this journey of ours easy for us, and fold up its distance for us', gold: 'set out on a journey', size: 42},
  lineByLineAt: 21.04,
  lines: [
    {ar: duas.travel[0], tr: 'Allāhumma hawwin ʿalaynā safaranā hādhā', en: 'O Allah, make this journey of ours easy for us', start: 22.64, end: 25.96},
    {ar: duas.travel[1], tr: 'waṭwi ʿannā buʿdah', en: 'and fold up its distance for us', start: 25.96, end: 28.2},
    {ar: duas.travel[2], tr: 'Allāhumma antaṣ-ṣāḥibu fis-safar, wal-khalīfatu fil-ahl', en: 'O Allah, You are the Companion on the journey and the Guardian over the family', start: 28.2, end: 33.4},
  ],
  ticks: [[33.68, 'SAY IT AT THE GATE'], [35.2, 'THEN BOARD']],
  phone: {refKey: '2:185', range: [27, 30], tr: 'Allah intends for you ease', label: 'SURAH AL-BAQARAH · 2:185'},
};
export const adhan: DuaConfig = {
  audio: 'audio/dua-adhan.mp3', duration: 43.3, World: AdhanWorld, quiet: true,
  title: <DuaTitle lines={[['RIGHT AFTER', W], ['THE ADHAN', G]]} />,
  hookEnd: 2.6, leanEnd: 10.32, snapEnd: 19.36, proofEnd: 22.8, applyStart: 36.96, ctaStart: 39.36, endCardStart: 40.1, loopStart: 40.56,
  pains: [[2.8, 'THE CALL ENDS'], [4.08, 'PHONE DOWN'], [5.52, 'STRAIGHT UP TO PRAY'], [8.72, 'SAY NOTHING']], snapStamp: [15.44, 'HIS INTERCESSION'],
  proof: {source: 'JABIR IBN ABDULLAH · SAHIH AL-BUKHARI 614', text: 'Whoever says this after hearing the call to prayer, my intercession will be permitted for him on the Day of Resurrection', gold: 'my intercession', size: 44},
  lineByLineAt: 22.8,
  lines: [
    {ar: duas.adhan[0], tr: 'Allāhumma rabba hādhihid-daʿwatit-tāmmah', en: 'O Allah, Lord of this perfect call', start: 24.24, end: 27.52},
    {ar: duas.adhan[1], tr: 'waṣ-ṣalātil-qāʾimah', en: 'and of the prayer about to be established', start: 27.52, end: 30.32},
    {ar: duas.adhan[2], tr: 'āti Muḥammadanil-wasīlata wal-faḍīlah', en: 'grant Muhammad al-Wasilah and excellence', start: 30.32, end: 33.2},
    {ar: duas.adhan[3], tr: 'wabʿath-hu maqāman maḥmūdanil-ladhī waʿadtah', en: 'and raise him to the praised station You promised him', start: 33.2, end: 36.96},
  ],
  ticks: [[37.0, 'EVERY TIME THE ADHAN ENDS']],
  phone: {refKey: '17:79', range: [8, 11], tr: 'your Lord will resurrect you to a praised station', label: "SURAH AL-ISRA · 17:79"},
};
export const DuaMoveIn: React.FC = () => <DuaVideo c={movein} />;
export const DuaFlight: React.FC = () => <DuaVideo c={flight} />;
export const DuaAdhan: React.FC = () => <DuaVideo c={adhan} />;
