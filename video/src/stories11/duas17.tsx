import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {TrMadinah} from './worlds15';
import {ApHug} from './worlds16';
import {
  PraiseWorld, PrBoss, PrSlide, PrClap, PrEgo, PrBubbles, PrBook, PrMute, PrHidden, PrBetter, PrDoor, PrDesk,
  LoveWorld, LvText, LvJummah, LvThanks, LvHeart, LvWords, LvSteps, LvLink, LvSend,
  HayyWorld, HyBills, HyFamily, HyWork, HyHead, HyWhirl, HySun, HyNames, HyDua, HySort, HyBlink,
} from './worlds17';

// Dec 21 batch: MORE VISUALS (inserts on almost every phrase). 2 US-framed + 1 regular. QUIET (no sfx). Timings from ElevenLabs word timings.
// Arabic: src/data/duas.json (Hisn al-Muslim Id 3965 when praised (dataset slip: an extra shadda on the dha of "yazunnun" removed),
// Id 3303 reply to "I love you for Allah", Id 1443 Ya Hayyu ya Qayyum (missing vowel marks on qaf/hamza/alif added, tatweel removed)).
const G = '#f9d77a', W = '#ffffff';

export const praise: DuaConfig = {
  audio: 'audio/dua-praise.mp3', duration: 43.7, World: PraiseWorld, quiet: true,
  title: <DuaTitle lines={[['GOT PRAISED', W], ['AT WORK?', G]]} sub="SAY THIS. STAY HUMBLE." />,
  hookEnd: 4.7, leanEnd: 11.1, snapEnd: 15.25, proofEnd: 21.0, applyStart: 31.15, ctaStart: 36.45, endCardStart: 39.5, loopStart: 40.84,
  pains: [[4.8, 'MANAGER: GREAT WORK'], [6.96, 'YOUR NAME ON THE SLIDE'], [8.56, 'EVERYONE CLAPS'], [9.84, 'AND IT FEELS GOOD']], snapStamp: [11.3, 'WHAT ABU BAKR SAID'],
  endStamp: [34.76, 'THEN GET BACK TO WORK'],
  proof: {source: 'ABU BAKR · AL-BUKHARI, AL-ADAB AL-MUFRAD 761', text: 'When people praised him, Abu Bakr would say: O Allah, do not hold me accountable for what they say, forgive me for what they do not know, and make me better than what they think', gold: 'better than what they think', size: 36},
  lineByLineAt: 21.0,
  lines: [
    {ar: duas.praise[0], tr: 'Allāhumma lā tuʾākhidhnī bimā yaqūlūn', en: 'O Allah, do not hold me accountable for what they say', start: 22.48, end: 26.2},
    {ar: duas.praise[1], tr: 'waghfir lī mā lā yaʿlamūn', en: "Forgive me for what they don't know", start: 26.48, end: 28.5},
    {ar: duas.praise[2], tr: 'wajʿalnī khayran mimmā yaẓunnūn', en: 'And make me better than what they think', start: 28.64, end: 31.1},
  ],
  ticks: [[31.28, 'AFTER THE MEETING'], [32.88, 'WHEN THE PRAISE COMES IN']],
  phone: {refKey: '53:32', range: [24, 26], tr: 'So do not claim yourselves to be pure', label: 'SURAH AN-NAJM · 53:32'},
  inserts: [
    [4.8, 6.9, <PrBoss />], [6.96, 8.5, <PrSlide />], [8.56, 9.8, <PrClap />], [9.84, 11.1, <PrEgo />],
    [12.9, 15.2, <TrMadinah />], [15.36, 18.0, <PrBubbles />], [18.16, 20.9, <PrBook />],
    [24.16, 26.2, <PrMute />], [27.0, 28.5, <PrHidden />], [29.5, 31.1, <PrBetter />],
    [31.28, 32.8, <PrDoor />], [32.88, 34.7, <PrBoss many />], [34.76, 36.4, <PrDesk />],
  ],
};
export const love: DuaConfig = {
  audio: 'audio/dua-love.mp3', duration: 45.5, World: LoveWorld, quiet: true,
  title: <DuaTitle kind="1 REPLY" lines={[['"I LOVE YOU', W], ['FOR ALLAH"?', G]]} sub="HERE'S WHAT YOU SAY BACK" />,
  hookEnd: 4.75, leanEnd: 9.9, snapEnd: 12.05, proofEnd: 27.45, applyStart: 32.0, ctaStart: 37.76, endCardStart: 40.64, loopStart: 42.04,
  pains: [[4.88, 'YOUR FRIEND TEXTS IT'], [6.16, 'YOUR BROTHER, AFTER JUMMAH'], [8.0, 'AND YOU SAY: THANKS']], snapStamp: [10.0, 'THERE IS A REPLY'],
  endStamp: [35.68, 'THEN TELL SOMEONE YOURSELF'],
  proof: {source: 'ANAS IBN MALIK · ABU DAWUD 5125', text: 'A man said: I love this man. The Prophet ﷺ asked: Have you told him? He said: No. He said: Tell him. So he told him, and the man replied: May the One for whose sake you love me, love you', gold: 'Tell him', size: 34},
  lineByLineAt: 27.45,
  lines: [
    {ar: duas.love[0], tr: 'Aḥabbakal-ladhī aḥbabtanī lah', en: 'May the One for whose sake you love me, love you', start: 28.88, end: 31.95},
  ],
  ticks: [[32.4, 'WHEN THEY TEXT IT'], [33.92, 'WHEN THEY SAY IT IN PERSON']],
  phone: {refKey: '19:96', range: [5, 8], tr: 'the Most Merciful will appoint for them affection', label: 'SURAH MARYAM · 19:96'},
  inserts: [
    [4.88, 6.1, <LvText />], [6.16, 7.9, <LvJummah />], [8.0, 9.9, <LvThanks />],
    [12.16, 14.3, <TrMadinah />], [14.4, 17.4, <LvHeart />], [17.6, 19.84, <LvWords text="HAVE YOU TOLD HIM?" />], [19.92, 21.1, <LvWords text="NO" />],
    [21.2, 22.7, <LvWords text="TELL HIM" c={G} />], [22.8, 24.08, <LvSteps />], [24.12, 25.85, <LvText reply />], [25.92, 27.4, <PrBook label="ABU DAWUD" />],
    [30.4, 31.95, <LvLink />],
    [32.4, 33.85, <LvText reply />], [33.92, 35.6, <ApHug />], [35.68, 37.7, <LvSend />],
  ],
};
export const hayy: DuaConfig = {
  audio: 'audio/dua-hayy.mp3', duration: 44.7, World: HayyWorld, quiet: true,
  title: <DuaTitle lines={[['LIFE FEELS', W], ['OUT OF CONTROL?', G]]} sub="SAY IT MORNING & EVENING" />,
  hookEnd: 3.2, leanEnd: 10.2, snapEnd: 16.2, proofEnd: 19.75, applyStart: 32.4, ctaStart: 37.36, endCardStart: 40.08, loopStart: 41.52,
  pains: [[3.44, 'BILLS'], [4.4, 'FAMILY'], [5.36, 'WORK'], [6.08, 'YOUR OWN HEAD'], [7.36, 'EVERYTHING AT ONCE']], snapStamp: [12.3, 'MORNING AND EVENING'],
  proof: {source: "ANAS · AN-NASA'I (AL-KUBRA) · AL-HAKIM", text: 'The Prophet ﷺ told Fatimah to say every morning and evening: O Ever-Living, O Sustainer, by Your mercy I seek help. Set right all of my affairs, and do not leave me to myself even for the blink of an eye', gold: 'every morning and evening', size: 34},
  lineByLineAt: 19.75,
  lines: [
    {ar: duas.hayy[0], tr: 'Yā Ḥayyu yā Qayyūm, biraḥmatika astaghīth', en: 'O Ever-Living, O Sustainer, by Your mercy I seek help', start: 21.44, end: 26.2},
    {ar: duas.hayy[1], tr: 'aṣliḥ lī shaʾnī kullah', en: 'Set right all of my affairs', start: 26.48, end: 28.5},
    {ar: duas.hayy[2], tr: 'wa lā takilnī ilā nafsī ṭarfata ʿayn', en: 'And do not leave me to myself, even for the blink of an eye', start: 28.64, end: 32.3},
  ],
  ticks: [[32.56, 'IN THE MORNING'], [33.92, 'IN THE EVENING'], [35.28, "WHEN IT'S ALL TOO MUCH"]],
  phone: {refKey: '2:255', range: [5, 6], tr: 'the Ever-Living, the Sustainer of [all] existence', label: 'AYAT AL-KURSI · 2:255'},
  inserts: [
    [3.44, 4.3, <HyBills />], [4.4, 5.3, <HyFamily />], [5.36, 6.0, <HyWork />], [6.08, 7.2, <HyHead />], [7.36, 10.2, <HyWhirl />],
    [12.32, 16.1, <HySun />], [16.4, 19.6, <TrMadinah />],
    [21.44, 24.0, <HyNames />], [24.1, 26.2, <HyDua />], [26.48, 28.5, <HySort />], [30.64, 32.3, <HyBlink />],
    [32.56, 33.85, <HySun which="morning" />], [33.92, 35.2, <HySun which="evening" />], [35.28, 37.3, <HyHead calm />],
  ],
};

export const DuaPraise: React.FC = () => <DuaVideo c={praise} />;
export const DuaLove: React.FC = () => <DuaVideo c={love} />;
export const DuaHayy: React.FC = () => <DuaVideo c={hayy} />;
