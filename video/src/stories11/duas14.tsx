import React from 'react';
import duas from '../data/duas.json';
import ayat from '../data/ayat.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {TiredBed} from './worlds13';
import {
  RestroomWorld, RestGas, RestOffice, RestAirport, RestPush, RestBlocked, RestExit,
  CarStartWorld, CarDash, CarLate, CarIce, CarCurse, CarCamel, CarNoSay, CarSwell, CarBismillah, CarBreakdown, CarPhoneDrop,
  BedtimeWorld, BedPhone, BedSwitch, BedRacing, BedNight, BedCup, BedThree, BedWipe, BedX3,
} from './worlds14';

// Dec 17 batch (made Dec 16): MORE VISUALS (inserts on almost every phrase). 2 US-framed + 1 regular. QUIET (no sfx).
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 3703 + 3740 restroom, 2728 Bismillah) and ayat.json (112:1, 113:1, 114:1).
const G = '#f9d77a', W = '#ffffff';
const A = ayat as unknown as Record<string, {words: string[]}>;

export const restroom: DuaConfig = {
  audio: 'audio/dua-restroom.mp3', duration: 45.5, World: RestroomWorld, quiet: true,
  title: <DuaTitle lines={[['USING A PUBLIC', W], ['RESTROOM?', G]]} sub="SAY THIS BEFORE YOU WALK IN" />,
  hookEnd: 3.8, leanEnd: 10.6, snapEnd: 15.4, proofEnd: 24.8, applyStart: 37.6, ctaStart: 40.6, endCardStart: 42.0, loopStart: 44.1,
  pains: [[3.92, 'GAS STATIONS'], [5.12, 'THE OFFICE'], [6.4, 'THE AIRPORT'], [8.08, 'YOU JUST PUSH THE DOOR']], snapStamp: [13.6, 'SAY IT FIRST'],
  proof: {source: 'ANAS IBN MALIK · SAHIH AL-BUKHARI 142', text: 'When the Prophet ﷺ entered the restroom, he would say: O Allah, I seek refuge in You from the evil ones, male and female', gold: 'I seek refuge in You', size: 42},
  lineByLineAt: 24.8,
  lines: [
    {ar: duas.restroom[0], tr: 'Bismillāh', en: 'In the name of Allah', start: 26.16, end: 27.92},
    {ar: duas.restroom[1], tr: 'Allāhumma innī aʿūdhu bik', en: 'O Allah, I seek refuge in You', start: 27.92, end: 30.48},
    {ar: duas.restroom[2], tr: 'minal-khubuthi wal-khabāʾith', en: 'from the evil ones, male and female', start: 30.48, end: 33.44},
    {ar: duas.restroom[3], tr: 'Ghufrānak  (on the way out)', en: 'I ask Your forgiveness', start: 33.44, end: 37.6},
  ],
  ticks: [[37.68, 'BEFORE THE DOOR'], [39.36, '5 SECONDS']],
  phone: {refKey: '9:108', range: [20, 22], tr: 'and Allah loves those who purify themselves', label: 'SURAH AT-TAWBAH · 9:108'},
  inserts: [
    [3.92, 5.1, <RestGas />], [5.12, 6.36, <RestOffice />], [6.4, 7.9, <RestAirport />], [8.08, 10.6, <RestPush />],
    [13.0, 15.3, <RestPush gold />],
    [16.8, 19.4, <RestPush gold />], [19.5, 24.6, <RestBlocked />],
    [33.44, 35.6, <RestExit />],
    [37.68, 39.3, <RestPush gold />],
  ],
};
export const carstart: DuaConfig = {
  audio: 'audio/dua-carstart.mp3', duration: 44.7, World: CarStartWorld, quiet: true,
  title: <DuaTitle lines={[["CAR WON'T", W], ['START?', G]]} sub="DON'T CURSE. SAY THIS." />,
  hookEnd: 4.1, leanEnd: 10.7, snapEnd: 16.0, proofEnd: 28.6, applyStart: 33.36, ctaStart: 39.7, endCardStart: 41.1, loopStart: 43.3,
  pains: [[4.32, 'DEAD BATTERY'], [5.6, 'ALREADY LATE'], [6.8, 'ICE ON THE GLASS'], [8.48, 'THE WORDS COME OUT']], snapStamp: [14.4, 'SAY THIS INSTEAD'],
  endStamp: [38.32, 'THEN TRY AGAIN'],
  proof: {source: 'ABU DAWUD 4982', text: "Don't say 'May Shaytan perish', for then he swells until he is like a house. Say Bismillah, and he shrinks until he is like a fly", gold: 'like a fly', size: 44},
  lineByLineAt: 28.6,
  lines: [
    {ar: duas.carstart[0], tr: 'Bismillāh', en: 'In the name of Allah', start: 30.32, end: 33.36},
  ],
  ticks: [[33.36, 'CAR BREAKS DOWN'], [35.6, 'PHONE DROPS'], [36.56, 'DAY TRIPS YOU UP']],
  phone: {refKey: '2:286', range: [0, 5], tr: 'Allah does not charge a soul except [with that within] its capacity', label: 'SURAH AL-BAQARAH · 2:286'},
  inserts: [
    [4.32, 5.5, <CarDash />], [5.6, 6.7, <CarLate />], [6.8, 8.4, <CarIce />], [8.48, 10.7, <CarCurse />],
    [13.36, 15.9, <CarCamel />],
    [19.36, 21.5, <CarNoSay />], [21.6, 24.3, <CarSwell />], [24.48, 26.0, <CarBismillah />], [26.08, 28.6, <CarSwell shrink />],
    [33.36, 35.0, <CarBreakdown />], [35.6, 36.5, <CarPhoneDrop />],
  ],
};
export const bedtime: DuaConfig = {
  audio: 'audio/dua-bedtime.mp3', duration: 54.05, World: BedtimeWorld, quiet: true,
  title: <DuaTitle kind="1 SUNNAH" lines={[['BEFORE YOU SLEEP', W], ['DO THIS 3 TIMES', G]]} sub="CUP · BLOW · RECITE · WIPE" />,
  hookEnd: 7.0, leanEnd: 14.3, snapEnd: 18.6, proofEnd: 31.3, applyStart: 43.04, ctaStart: 49.28, endCardStart: 50.64, loopStart: 52.7,
  pains: [[7.28, 'PHONE IN HAND'], [8.64, 'LIGHTS OFF'], [9.6, 'MIND RACING'], [11.68, 'STILL SCROLLING']], snapStamp: [17.4, 'EVERY SINGLE NIGHT'],
  proof: {source: 'AISHA · SAHIH AL-BUKHARI 5017', text: 'Every night when he went to bed, he joined his palms, blew into them and recited Al-Ikhlas, Al-Falaq and An-Nas, then wiped his body with them, three times', gold: 'three times', size: 40},
  lineByLineAt: 31.3,
  lines: [
    {ar: A['112:1'].words.join(' '), tr: 'Qul huwallāhu aḥad  (Al-Ikhlas)', en: 'Say, "He is Allah, One"', start: 32.8, end: 35.92},
    {ar: A['113:1'].words.join(' '), tr: 'Qul aʿūdhu bi rabbil-falaq  (Al-Falaq)', en: 'Say, "I seek refuge in the Lord of daybreak"', start: 35.92, end: 39.52},
    {ar: A['114:1'].words.join(' '), tr: 'Qul aʿūdhu bi rabbin-nās  (An-Nas)', en: 'Say, "I seek refuge in the Lord of mankind"', start: 39.52, end: 43.04},
  ],
  ticks: [[43.04, 'CUP'], [44.32, 'BLOW'], [45.28, 'RECITE'], [46.12, 'WIPE ×3']],
  phone: {refKey: '39:42', range: [0, 4], tr: 'Allah takes the souls at the time of their death', label: 'SURAH AZ-ZUMAR · 39:42'},
  inserts: [
    [7.28, 8.5, <BedPhone />], [8.64, 9.5, <BedSwitch />], [9.6, 11.6, <BedRacing />], [11.68, 14.3, <BedPhone />],
    [16.4, 18.5, <BedNight />],
    [20.16, 22.0, <TiredBed />], [22.0, 23.4, <BedCup />], [23.44, 24.4, <BedCup blow />], [24.48, 26.2, <BedThree />], [26.4, 29.8, <BedWipe />], [29.84, 31.3, <BedX3 />],
    [43.04, 44.3, <BedCup />], [44.32, 45.2, <BedCup blow />], [45.28, 46.1, <BedThree />], [46.12, 47.8, <BedWipe />],
  ],
};

export const DuaRestroom: React.FC = () => <DuaVideo c={restroom} />;
export const DuaCarStart: React.FC = () => <DuaVideo c={carstart} />;
export const DuaBedtime: React.FC = () => <DuaVideo c={bedtime} />;
