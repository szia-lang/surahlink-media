import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {WeddingWorld, SneezeWorld, KidsWorld} from './worlds11';

// Dec 13 batch: 2 US-framed (docs/western-audience-playbook.md) + 1 regular. QUIET (no sfx).
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 101, 948, 2438).
const G = '#f9d77a', W = '#ffffff';

export const wedding: DuaConfig = {
  audio: 'audio/dua-wedding.mp3', duration: 34.6, World: WeddingWorld, quiet: true,
  title: <DuaTitle lines={[['WEDDING', W], ['THIS WEEKEND?', G]]} sub="SAY THIS TO THE COUPLE" />,
  hookEnd: 3.3, leanEnd: 11.44, snapEnd: 16.32, proofEnd: 20.24, applyStart: 28.16, ctaStart: 30.0, endCardStart: 30.6, loopStart: 31.04,
  pains: [[3.52, 'THE INVITATION'], [4.88, 'THE OUTFIT'], [5.92, 'THE LONG DRIVE'], [8.84, '"CONGRATS!"']], snapStamp: [13.44, 'TO ANYONE WHO GOT MARRIED'],
  proof: {source: 'ABU HURAYRAH · ABU DAWUD 2130 · TIRMIDHI 1091', text: 'When the Prophet ﷺ congratulated someone on his marriage, he would say: May Allah bless you, and send blessings upon you, and bring you together in goodness', gold: 'congratulated someone on his marriage', size: 40},
  lineByLineAt: 20.24,
  lines: [
    {ar: duas.wedding[0], tr: 'Bārakallāhu lak', en: 'May Allah bless you', start: 21.68, end: 23.36},
    {ar: duas.wedding[1], tr: 'wa bāraka ʿalayk', en: 'and send blessings upon you', start: 23.36, end: 25.44},
    {ar: duas.wedding[2], tr: 'wa jamaʿa baynakumā fī khayr', en: 'and bring you both together in goodness', start: 25.44, end: 28.16},
  ],
  ticks: [[28.2, 'WHEN YOU CONGRATULATE THEM']],
  phone: {refKey: '2:187', range: [7, 12], tr: 'They are clothing for you and you are clothing for them', label: 'SURAH AL-BAQARAH · 2:187'},
};
export const sneeze: DuaConfig = {
  audio: 'audio/dua-sneeze.mp3', duration: 38.8, World: SneezeWorld, quiet: true,
  title: <DuaTitle lines={[['SNEEZE', W], ['AT WORK?', G]]} sub="THE MUSLIM 'BLESS YOU'" />,
  hookEnd: 4.3, leanEnd: 9.28, snapEnd: 14.08, proofEnd: 17.36, applyStart: 30.88, ctaStart: 33.2, endCardStart: 33.8, loopStart: 34.24,
  pains: [[4.48, 'ACHOO!'], [5.76, 'A PAUSE'], [6.88, '"BLESS YOU"'], [8.4, 'MOVE ON']], snapStamp: [11.28, 'A FULL EXCHANGE'],
  proof: {source: 'ABU HURAYRAH · SAHIH AL-BUKHARI 6224', text: 'If one of you sneezes, let him say: Al-hamdu lillah. Let his brother say to him: Yarhamukallah. Then let him reply: Yahdikumullahu wa yuslihu balakum', gold: 'If one of you sneezes', size: 40},
  lineByLineAt: 17.36,
  lines: [
    {ar: duas.sneeze[0], tr: 'Al-ḥamdu lillāh', en: 'The one who sneezes: All praise is for Allah', start: 18.72, end: 22.48},
    {ar: duas.sneeze[1], tr: 'Yarḥamukallāh', en: 'The one who hears it: May Allah have mercy on you', start: 22.48, end: 26.24},
    {ar: duas.sneeze[2], tr: 'Yahdīkumullāhu wa yuṣliḥu bālakum', en: 'The reply: May Allah guide you and set your affairs right', start: 26.24, end: 30.88},
  ],
  ticks: [[30.9, 'THREE LINES'], [32.08, 'ONE SNEEZE']],
  phone: {refKey: '1:2', range: [0, 3], tr: 'All praise is due to Allah, Lord of the worlds', label: 'SURAH AL-FATIHAH · 1:2'},
};
export const kids: DuaConfig = {
  audio: 'audio/dua-kids.mp3', duration: 37.1, World: KidsWorld, quiet: true,
  title: <DuaTitle lines={[['PROTECT', W], ['YOUR KIDS', G]]} />,
  hookEnd: 2.5, leanEnd: 9.2, snapEnd: 14.32, proofEnd: 21.92, applyStart: 31.76, ctaStart: 33.28, endCardStart: 33.9, loopStart: 34.4,
  pains: [[2.56, 'LOCKS CHECKED'], [3.84, 'BABY MONITOR ON'], [5.04, 'NIGHT-LIGHT ON'], [7.84, 'BUT NOT THIS']], snapStamp: [12.08, 'HASAN AND HUSAYN'],
  proof: {source: 'IBN ABBAS · SAHIH AL-BUKHARI 3371', text: 'The Prophet ﷺ used to seek protection for Al-Hasan and Al-Husayn, and said: Your father Ibrahim used to seek protection with it for Isma\'il and Ishaq', gold: 'Al-Hasan and Al-Husayn', size: 40},
  lineByLineAt: 21.92,
  lines: [
    {ar: duas.kids[0], tr: 'Uʿīdhukumā bi kalimātil-lāhit-tāmmah', en: 'I seek protection for you both in the perfect words of Allah', start: 23.36, end: 26.8},
    {ar: duas.kids[1], tr: 'min kulli shayṭānin wa hāmmah', en: 'from every devil and every harmful creature', start: 26.8, end: 29.68},
    {ar: duas.kids[2], tr: 'wa min kulli ʿaynin lāmmah', en: 'and from every evil eye', start: 29.68, end: 31.76},
  ],
  ticks: [[31.8, 'OVER THEM AT NIGHT']],
  phone: {refKey: '113:1', range: [0, 3], tr: 'Say, I seek refuge in the Lord of daybreak', label: 'SURAH AL-FALAQ · 113:1'},
};
export const DuaWedding: React.FC = () => <DuaVideo c={wedding} />;
export const DuaSneeze: React.FC = () => <DuaVideo c={sneeze} />;
export const DuaKids: React.FC = () => <DuaVideo c={kids} />;
