import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {TiredBed} from './worlds13';
import {TrMadinah} from './worlds15';
import {
  AirportWorld, ApTrunk, ApHug, ApHonk, ApDoors, ApRoad, ApCare, ApTrust, ApGate, ApText,
  LoanWorld, LnRent, LnEnvelope, LnZero, LnChat, LnCal, LnWait, LnMarket, LnBless, LnSent, LnCash,
  ScaleWorld, ScTimer, ScTraffic, ScLine, ScFeather, ScHeavy, ScBeloved, ScWalk,
} from './worlds16';

// Dec 19 batch: MORE VISUALS (inserts on almost every phrase). 2 US-framed + 1 regular. QUIET (no sfx). Timings from ElevenLabs word timings.
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 2375 farewell to a traveler, 750/1680 repaying a loan (the fully vowelled Id 750 copy
// of the first half), 3378 the two light words).
const G = '#f9d77a', W = '#ffffff';

export const airport: DuaConfig = {
  audio: 'audio/dua-airport.mp3', duration: 40.0, World: AirportWorld, quiet: true,
  title: <DuaTitle lines={[['DROPPING SOMEONE', W], ['AT THE AIRPORT?', G]]} sub="SAY THIS BEFORE THEY WALK IN" />,
  hookEnd: 3.8, leanEnd: 10.5, snapEnd: 14.4, proofEnd: 20.2, applyStart: 27.45, ctaStart: 32.9, endCardStart: 35.2, loopStart: 37.2,
  pains: [[4.0, 'THE BAGS COME OUT'], [5.36, 'THE HUG AT THE CURB'], [6.8, 'THE CAR BEHIND HONKS'], [8.48, 'GONE, THROUGH THE DOORS']], snapStamp: [12.9, 'WORDS FOR THIS GOODBYE'],
  endStamp: [31.28, 'THEN LET THEM GO'],
  proof: {source: 'IBN UMAR · ABU DAWUD 2600 · TIRMIDHI 3443', text: 'When the Prophet ﷺ bade someone farewell, he would say: I entrust to Allah your faith, your trust, and the last of your deeds', gold: 'I entrust to Allah', size: 40},
  lineByLineAt: 20.2,
  lines: [
    {ar: duas.airport[0], tr: 'Astawdiʿullāha dīnak', en: 'I entrust your faith to Allah', start: 21.76, end: 24.1},
    {ar: duas.airport[1], tr: 'wa amānatak', en: 'and what you were trusted with', start: 24.16, end: 25.8},
    {ar: duas.airport[2], tr: 'wa khawātīma ʿamalik', en: 'and the last of your deeds', start: 25.84, end: 27.45},
  ],
  ticks: [[27.52, 'AT THE CURB'], [28.56, 'AT THE GATE'], [29.44, 'BEFORE TAKEOFF']],
  phone: {refKey: '11:57', range: [15, 20], tr: 'Indeed my Lord is, over all things, Guardian', label: 'SURAH HUD · 11:57'},
  inserts: [
    [4.0, 5.3, <ApTrunk />], [5.36, 6.7, <ApHug />], [6.8, 8.4, <ApHonk />], [8.48, 10.5, <ApDoors />],
    [14.56, 17.4, <ApRoad />], [17.48, 20.1, <ApCare />],
    [23.0, 24.1, <ApTrust what="faith" />], [24.9, 25.8, <ApTrust what="trust" />], [26.5, 27.45, <ApTrust what="end" />],
    [27.52, 28.5, <ApHug />], [28.56, 29.4, <ApGate />], [29.44, 31.2, <ApText />], [31.28, 32.8, <ApDoors />],
  ],
};
export const loan: DuaConfig = {
  audio: 'audio/dua-loan.mp3', duration: 39.7, World: LoanWorld, quiet: true,
  title: <DuaTitle lines={[['PAYING BACK', W], ['A FRIEND?', G]]} sub="SAY THIS WHEN YOU SEND IT" />,
  hookEnd: 3.8, leanEnd: 9.9, snapEnd: 11.5, proofEnd: 18.85, applyStart: 27.0, ctaStart: 32.3, endCardStart: 34.5, loopStart: 36.45,
  pains: [[3.92, 'RENT WAS SHORT'], [5.2, 'A FRIEND COVERED YOU'], [6.48, 'NO INTEREST. NO QUESTIONS'], [8.4, 'TIME TO PAY IT BACK']], snapStamp: [10.1, "DON'T JUST HIT SEND"],
  endStamp: [30.68, 'THEN THANK THEM IN PERSON'],
  proof: {source: "ABDULLAH IBN ABI RABI'AH · AN-NASA'I 4683", text: 'The Prophet ﷺ borrowed from me, and when he paid it back he said: May Allah bless you in your family and your wealth. The reward for a loan is thanks and repayment', gold: 'thanks and repayment', size: 38},
  lineByLineAt: 18.85,
  lines: [
    {ar: duas.loan[0], tr: 'Bārakallāhu laka fī ahlika wa mālik', en: 'May Allah bless you in your family and your wealth', start: 20.24, end: 23.38},
    {ar: duas.loan[1], tr: 'innamā jazāʾus-salafil-ḥamdu wal-adāʾ', en: 'The reward for a loan is thanks and repayment', start: 23.4, end: 27.0},
  ],
  ticks: [[27.04, 'WHEN YOU SEND IT'], [28.64, 'WHEN YOU HAND BACK CASH']],
  phone: {refKey: '5:1', range: [3, 4], tr: 'fulfill [all] contracts', label: "SURAH AL-MA'IDAH · 5:1"},
  inserts: [
    [3.92, 5.1, <LnRent />], [5.2, 6.4, <LnEnvelope />], [6.48, 7.3, <LnZero />], [7.36, 8.3, <LnChat />], [8.4, 9.9, <LnCal />],
    [10.0, 11.4, <LnWait />],
    [11.68, 15.1, <LnMarket />], [15.2, 18.7, <LnCash />],
    [21.3, 23.38, <LnBless />], [24.88, 26.98, <LnSent />],
    [27.04, 28.6, <LnSent />], [28.64, 30.5, <LnCash />], [30.68, 32.2, <ApHug />],
  ],
};
export const scale: DuaConfig = {
  audio: 'audio/dua-scale.mp3', duration: 42.2, World: ScaleWorld, quiet: true,
  title: <DuaTitle kind="2 PHRASES" lines={[['LIGHT ON THE TONGUE', W], ['HEAVY ON THE SCALE', G]]} sub="3 SECONDS TO SAY" />,
  hookEnd: 3.85, leanEnd: 9.7, snapEnd: 12.9, proofEnd: 21.9, applyStart: 29.2, ctaStart: 34.0, endCardStart: 36.3, loopStart: 38.4,
  pains: [[3.92, '3 SECONDS'], [6.08, 'IN TRAFFIC'], [7.2, 'IN LINE'], [8.16, 'BEFORE YOU SLEEP']], snapStamp: [11.3, 'THE DAY OF JUDGMENT'],
  proof: {source: 'ABU HURAYRAH · SAHIH AL-BUKHARI 6406', text: 'Two words are light on the tongue, heavy on the Scale, and beloved to the Most Merciful', gold: 'heavy on the Scale', size: 46},
  lineByLineAt: 21.9,
  lines: [
    {ar: duas.scale[0], tr: 'Subḥānallāhi wa biḥamdih', en: 'Glory be to Allah, and praise be to Him', start: 23.6, end: 26.3},
    {ar: duas.scale[1], tr: 'Subḥānallāhil-ʿaẓīm', en: 'Glory be to Allah, the Most Great', start: 26.56, end: 29.2},
  ],
  ticks: [[29.36, 'WHILE YOU WAIT'], [30.8, 'WHILE YOU WALK'], [32.24, 'BEFORE YOU SLEEP']],
  phone: {refKey: '101:6', range: [0, 3], tr: 'Then as for one whose scales are heavy', label: "SURAH AL-QARI'AH · 101:6"},
  inserts: [
    [3.92, 5.9, <ScTimer />], [6.08, 7.1, <ScTraffic />], [7.2, 8.1, <ScLine />], [8.16, 9.7, <TiredBed />],
    [9.84, 11.2, <ScHeavy />],
    [13.12, 16.5, <TrMadinah />], [16.64, 18.6, <ScFeather />], [18.64, 19.8, <ScHeavy />], [19.84, 21.7, <ScBeloved />],
    [24.96, 26.3, <ScHeavy />],
    [29.36, 30.7, <ScLine />], [30.8, 32.1, <ScWalk />], [32.24, 33.9, <TiredBed />],
  ],
};

export const DuaAirport: React.FC = () => <DuaVideo c={airport} />;
export const DuaLoan: React.FC = () => <DuaVideo c={loan} />;
export const DuaScale: React.FC = () => <DuaVideo c={scale} />;
