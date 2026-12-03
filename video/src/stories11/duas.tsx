import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle, CliffWorld, RooftopWorld, ForestWorld, ApartmentWorld, BedroomWorld} from './playbook';

// The five "1 DUA" playbook videos (Dec 3). Arabic: src/data/duas.json (Hisn al-Muslim dataset).
// The only edit to the dataset text is a missing space restored in "أَعوذُبِكَ" (letters unchanged).
const G = '#f9d77a', W = '#ffffff', B = '#9fe8ff';
const ist = duas.istighfar.map((s) => s.replace('أَعوذُبِكَ', 'أَعوذُ بِكَ'));

export const forgive: DuaConfig = {
  audio: 'audio/dua-forgive.mp3', duration: 51.6, World: CliffWorld,
  title: <DuaTitle lines={[['MASTER OF', W], ['FORGIVENESS', G]]} />,
  hookEnd: 3.9, leanEnd: 8.2, snapEnd: 13.9, proofEnd: 22.2, applyStart: 43.3, ctaStart: 47.1, endCardStart: 48.6, loopStart: 50.0,
  pains: [[4.7, 'ASTAGHFIRULLAH…'], [6.1, '…AND MOVE ON'], [7.0, 'NO THOUGHT']], snapStamp: [11.5, 'THE MASTER DUA'], endStamp: [45.9, 'UNDER 30 SECONDS'],
  proof: {source: 'SHADDAD IBN AWS · SAHIH AL-BUKHARI 6306', text: 'Whoever says it during the day with firm faith and dies before evening, he is from the people of Paradise', gold: 'from the people of Paradise', size: 44},
  lineByLineAt: 22.2,
  lines: [
    {ar: ist[0], tr: 'Allāhumma anta rabbī, lā ilāha illā ant', en: 'O Allah, You are my Lord. There is no god but You.', start: 23.6, end: 27.4},
    {ar: ist[1], tr: 'Khalaqtanī wa ana ʿabduk, wa ana ʿalā ʿahdika wa waʿdika mastaṭaʿt', en: 'You created me and I am Your servant, keeping Your covenant as much as I can.', start: 27.4, end: 33.0},
    {ar: ist[2], tr: 'Aʿūdhu bika min sharri mā ṣanaʿt, abūʾu laka bi niʿmatika ʿalayya wa abūʾu bi dhanbī', en: 'I seek refuge in You from the evil I have done. I admit Your blessings and I admit my sins.', start: 33.0, end: 39.5},
    {ar: ist[3], tr: 'Faghfir lī fa innahu lā yaghfirudh-dhunūba illā ant', en: 'So forgive me, for none forgives sins except You.', start: 39.5, end: 43.3},
  ],
  ticks: [[43.4, 'ONCE IN THE MORNING'], [44.6, 'ONCE AT NIGHT']],
  phone: {refKey: '3:135', range: [11, 15], tr: 'And who can forgive sins except Allah?', label: 'SURAH ALI IMRAN · 3:135'},
};
export const harm: DuaConfig = {
  audio: 'audio/dua-harm.mp3', duration: 43.4, World: RooftopWorld,
  title: <DuaTitle lines={[['NOTHING CAN', W], ['HARM YOU', G]]} />,
  hookEnd: 3.1, leanEnd: 10.6, snapEnd: 15.1, proofEnd: 25.3, applyStart: 35.5, ctaStart: 39.2, endCardStart: 40.7, loopStart: 42.5,
  pains: [[3.4, 'THE ROAD'], [4.5, 'THE NIGHT'], [5.6, "WHAT YOU DON'T SEE COMING"], [8.0, 'OUT THE DOOR… NO DUA']], snapStamp: [12.6, 'MORNING + EVENING'], endStamp: [38.2, '10 SECONDS'],
  proof: {source: 'UTHMAN IBN AFFAN · ABU DAWUD 5088 & AT-TIRMIDHI 3388', text: 'Whoever says it three times in the evening, nothing will harm him until morning; and three times in the morning, nothing will harm him until evening', gold: 'nothing will harm him', size: 42},
  lineByLineAt: 25.3,
  lines: [
    {ar: duas.yadurru[0], tr: 'Bismillāhil-ladhī lā yaḍurru maʿasmihī shayʾ', en: 'In the name of Allah, with whose name nothing can cause harm', start: 25.9, end: 29.9},
    {ar: duas.yadurru[1], tr: 'fil-arḍi wa lā fis-samāʾ', en: 'on the earth or in the heavens', start: 29.9, end: 32.5},
    {ar: duas.yadurru[2], tr: 'wa huwas-samīʿul-ʿalīm', en: 'and He is the All-Hearing, the All-Knowing', start: 32.5, end: 35.5},
  ],
  ticks: [[35.6, '3X IN THE MORNING'], [36.9, '3X IN THE EVENING']],
  phone: {refKey: '9:51', range: [0, 9], tr: 'Never will we be struck except by what Allah has decreed for us; He is our protector', label: 'SURAH AT-TAWBAH · 9:51'},
};
export const shaytan: DuaConfig = {
  audio: 'audio/dua-shaytan.mp3', duration: 43.0, World: ForestWorld,
  title: <DuaTitle kind="1 DHIKR" lines={[['KEEPS SHAYTAN', W], ['AWAY', G], ['ALL DAY', B]]} />,
  hookEnd: 3.8, leanEnd: 8.3, snapEnd: 12.9, proofEnd: 23.2, applyStart: 34.8, ctaStart: 38.5, endCardStart: 40.0, loopStart: 42.2,
  pains: [[3.9, 'THE WHISPERS'], [5.0, 'THE LAZINESS'], [6.1, 'THOUGHTS FROM NOWHERE']], snapStamp: [11.4, 'UNTIL EVENING'], endStamp: [37.4, 'SHIELD UP'],
  proof: {source: 'ABU HURAYRAH · SAHIH AL-BUKHARI 3293', text: 'Whoever says it one hundred times a day, it will be a protection for him from Shaytan that day until evening, and a hundred sins will be erased', gold: 'a protection for him from Shaytan', size: 42},
  lineByLineAt: 23.2,
  lines: [
    {ar: duas.tahlil[0], tr: 'Lā ilāha illallāhu waḥdahū lā sharīka lah', en: 'There is no god but Allah, alone, without any partner', start: 24.7, end: 28.4},
    {ar: duas.tahlil[1], tr: 'lahul-mulku wa lahul-ḥamd', en: 'His is the dominion and His is all praise', start: 28.4, end: 32.2},
    {ar: duas.tahlil[2], tr: 'wa huwa ʿalā kulli shayʾin qadīr', en: 'and He is over all things capable', start: 32.2, end: 34.8},
  ],
  ticks: [[34.9, '100 TIMES A DAY'], [36.3, 'ON YOUR DRIVE TO WORK']],
  phone: {refKey: '16:99', range: [0, 9], tr: 'Indeed, there is for him no authority over those who have believed and rely upon their Lord', label: 'SURAH AN-NAHL · 16:99'},
};
export const anxiety: DuaConfig = {
  audio: 'audio/dua-anxiety.mp3', duration: 43.0, World: ApartmentWorld,
  title: <DuaTitle lines={[['ANXIETY &', W], ['OVERTHINKING', G]]} />,
  hookEnd: 3.5, leanEnd: 9.7, snapEnd: 15.4, proofEnd: 21.3, applyStart: 30.6, ctaStart: 38.5, endCardStart: 40.0, loopStart: 42.2,
  pains: [[3.5, '3 AM THOUGHTS'], [5.8, 'REPLAYING IT'], [7.5, 'WHAT IF…']], snapStamp: [12.4, 'HE SAID IT OFTEN'],
  proof: {source: 'ANAS IBN MALIK · SAHIH AL-BUKHARI 6369', text: 'The Prophet ﷺ used to say often: O Allah, I seek refuge in You from worry and grief', gold: 'used to say often', size: 48},
  lineByLineAt: 20.7,
  lines: [
    {ar: duas.hamm[0], tr: 'Allāhumma innī aʿūdhu bika minal-hammi wal-ḥazan', en: 'O Allah, I seek refuge in You from worry (what’s coming) and grief (what’s gone)', start: 21.9, end: 25.6},
    {ar: duas.hamm[1], tr: 'al-ʿajzi wal-kasal', en: 'from feeling helpless, and from laziness', start: 25.6, end: 27.8},
    {ar: duas.hamm[2], tr: 'al-jubni wal-bukhl', en: 'from cowardice, and from holding back', start: 27.8, end: 30.6},
  ],
  ticks: [[30.9, "WHEN YOUR MIND WON'T STOP"], [33.1, '15 SECONDS']],
  guardrail: [34.4, 'Still reach out: talk to someone, and see a professional if you need to.'],
  phone: {refKey: '13:28', range: [6, 10], tr: 'Unquestionably, by the remembrance of Allah hearts are assured', label: "SURAH AR-RA'D · 13:28"},
};
export const sleep: DuaConfig = {
  audio: 'audio/dua-sleep.mp3', duration: 50.3, World: BedroomWorld,
  title: <DuaTitle lines={[['BEFORE', W], ['YOU SLEEP', G]]} sub="If you die that night, you die upon the fitrah" />,
  hookEnd: 5.5, leanEnd: 10.0, snapEnd: 14.5, proofEnd: 22.9, applyStart: 41.8, ctaStart: 45.3, endCardStart: 47.3, loopStart: 49.4,
  pains: [[6.8, 'SCROLLING IN BED'], [8.0, 'LAST THING: A SCREEN']], snapStamp: [12.8, 'YOUR LAST WORDS'], endStamp: [44.4, 'IN HIS CARE'],
  proof: {source: "AL-BARA' IBN 'AZIB · SAHIH AL-BUKHARI 247", text: 'Make wudu, lie on your right side and say it… if you die that night, you die upon the fitrah', gold: 'you die upon the fitrah', size: 46},
  lineByLineAt: 22.9,
  lines: [
    {ar: duas.sleep[0], tr: 'Allāhumma aslamtu nafsī ilayk, wa fawwaḍtu amrī ilayk', en: 'O Allah, I submit myself to You and entrust my affairs to You', start: 24.6, end: 28.8},
    {ar: duas.sleep[1], tr: 'wa wajjahtu wajhī ilayk, wa aljaʾtu ẓahrī ilayk, raghbatan wa rahbatan ilayk', en: 'I turn my face to You and lean on You completely, in hope and in fear', start: 28.8, end: 33.9},
    {ar: duas.sleep[2], tr: 'lā maljaʾa wa lā manjā minka illā ilayk', en: 'There is no refuge and no escape from You except to You', start: 33.9, end: 37.9},
    {ar: duas.sleep[3], tr: 'āmantu bi kitābikal-ladhī anzalt, wa bi nabiyyikal-ladhī arsalt', en: 'I believe in Your Book which You sent down, and Your Prophet whom You sent', start: 37.9, end: 41.8},
  ],
  ticks: [[42.3, 'WUDU'], [43.1, 'RIGHT SIDE'], [44.1, 'LAST WORDS']],
  phone: {refKey: '39:42', range: [0, 9], tr: 'Allah takes the souls at the time of their death, and those that do not die during their sleep', label: 'SURAH AZ-ZUMAR · 39:42'},
};
export const DuaForgive: React.FC = () => <DuaVideo c={forgive} />;
export const DuaHarm: React.FC = () => <DuaVideo c={harm} />;
export const DuaShaytan: React.FC = () => <DuaVideo c={shaytan} />;
export const DuaAnxiety: React.FC = () => <DuaVideo c={anxiety} />;
export const DuaSleep: React.FC = () => <DuaVideo c={sleep} />;
