import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {SleeplessWorld, MajlisWorld, DoubtWorld} from './worlds8';

// Dec 11 "1 DUA" playbook videos. QUIET (owner, Dec 10): no sound effects at all, narration only. Untrimmed narration
// (ElevenLabs word timings). Arabic: src/data/duas.json (Hisn al-Muslim dataset, exact substrings: Ids 3751, 3361, 2227).
const G = '#f9d77a', W = '#ffffff', P = '#b8a8ff';

export const sleepless: DuaConfig = {
  audio: 'audio/dua-sleepless.mp3', duration: 39.4, World: SleeplessWorld, quiet: true,
  title: <DuaTitle lines={[['WHEN YOU', W], ["CAN'T SLEEP", G]]} />,
  hookEnd: 2.6, leanEnd: 11.1, snapEnd: 15.8, proofEnd: 20.4, applyStart: 32.5, ctaStart: 35.2, endCardStart: 36.0, loopStart: 36.85,
  pains: [[3.84, 'TURN LEFT'], [5.04, 'TURN RIGHT'], [6.4, "MIND WON'T SWITCH OFF"], [8.6, 'SCROLLING TILL MORNING']], snapStamp: [14.0, 'WHEN HE TURNED OVER'],
  proof: {source: "AISHA · AN-NASA'I (AS-SUNAN AL-KUBRA)", text: 'When the Prophet ﷺ turned over in his bed at night, he would say this', gold: 'turned over', size: 46},
  lineByLineAt: 20.4,
  lines: [
    {ar: duas.sleepless[0], tr: 'Lā ilāha illallāhul-Wāḥidul-Qahhār', en: 'There is no god but Allah, the One, the Prevailing', start: 20.64, end: 24.96},
    {ar: duas.sleepless[1], tr: 'Rabbus-samāwāti wal-arḍi wa mā baynahumā', en: 'Lord of the heavens and the earth and whatever is between them', start: 24.96, end: 28.8},
    {ar: duas.sleepless[2], tr: 'al-ʿAzīzul-Ghaffār', en: 'the Exalted in Might, the Perpetual Forgiver', start: 28.8, end: 32.5},
  ],
  ticks: [[32.6, 'PHONE DOWN'], [33.7, 'SAY IT EACH TIME YOU TURN OVER']],
  phone: {refKey: '13:28', range: [6, 10], tr: 'Unquestionably, by the remembrance of Allah hearts are assured', label: "SURAH AR-RA'D · 13:28"},
};
export const majlis: DuaConfig = {
  audio: 'audio/dua-majlis.mp3', duration: 46.4, World: MajlisWorld, quiet: true,
  title: <DuaTitle lines={[['AFTER A CONVERSATION', W], ['YOU REGRET', G]]} />,
  hookEnd: 3.1, leanEnd: 12.0, snapEnd: 16.3, proofEnd: 25.9, applyStart: 37.1, ctaStart: 41.0, endCardStart: 41.9, loopStart: 42.75,
  pains: [[3.5, 'THE GOSSIP'], [4.7, 'JOKES THAT WENT TOO FAR'], [6.7, "SOMEONE WHO WASN'T THERE"], [9.5, 'JUST WALKING AWAY']], snapStamp: [14.6, 'BEFORE YOU GET UP'],
  proof: {source: 'ABU HURAIRAH · TIRMIDHI 3433', text: 'Whoever sits in a gathering with a lot of idle talk, and before he stands up says: Glory be to You, O Allah, and praise is Yours, I bear witness that there is no god but You, I seek Your forgiveness and repent to You, is forgiven what happened in that gathering', gold: 'is forgiven', size: 36},
  lineByLineAt: 25.9,
  lines: [
    {ar: duas.majlis[0], tr: 'Subḥānakallāhumma wa biḥamdik', en: 'Glory be to You, O Allah, and praise is Yours', start: 27.6, end: 31.08},
    {ar: duas.majlis[1], tr: 'Ashhadu an lā ilāha illā ant', en: 'I bear witness that there is no god but You', start: 31.08, end: 34.08},
    {ar: duas.majlis[2], tr: 'Astaghfiruka wa atūbu ilayk', en: 'I seek Your forgiveness and I repent to You', start: 34.08, end: 37.1},
  ],
  ticks: [[37.2, 'BEFORE YOU STAND UP']],
  guardrail: [39.0, 'If you wronged someone, make it right with them too.'],
  phone: {refKey: '50:18', range: [0, 7], tr: 'Man does not utter any word except that with him is an observer prepared', label: 'SURAH QAF · 50:18'},
};
export const doubt: DuaConfig = {
  audio: 'audio/dua-doubt.mp3', duration: 44.5, World: DoubtWorld, quiet: true,
  title: <DuaTitle lines={[['WHEN A THOUGHT', W], ['ABOUT YOUR FAITH', P], ['SCARES YOU', G]]} />,
  hookEnd: 3.5, leanEnd: 10.1, snapEnd: 13.5, proofEnd: 26.6, applyStart: 31.5, ctaStart: 38.9, endCardStart: 39.8, loopStart: 40.68,
  pains: [[3.7, 'OUT OF NOWHERE'], [5.3, 'A QUESTION YOU NEVER ASKED'], [8.2, "WHAT'S WRONG WITH ME?"]], snapStamp: [12.4, 'HE TOLD US'],
  proof: {source: 'ABU HURAIRAH · SAHIH MUSLIM 134', text: 'Shaytan comes to one of you and says: Who created this? Who created that? Until he says: Who created your Lord? Whoever finds any of that, let him say: I believe in Allah and His messengers', gold: 'I believe in Allah', size: 40},
  lineByLineAt: 26.6,
  lines: [
    {ar: duas.doubt[0], tr: 'Āmantu billāh', en: 'I believe in Allah', start: 28.16, end: 29.96},
    {ar: duas.doubt[1], tr: 'wa rusulih', en: 'and His messengers', start: 29.96, end: 31.5},
  ],
  ticks: [[31.6, 'SEEK REFUGE IN ALLAH'], [33.6, 'STOP FOLLOWING THE THOUGHT'], [36.9, 'HATING IT = CLEAR FAITH (MUSLIM 132)']],
  phone: {refKey: '57:3', range: [0, 4], tr: 'He is the First and the Last, the Ascendant and the Intimate', label: 'SURAH AL-HADID · 57:3'},
};
export const DuaSleepless: React.FC = () => <DuaVideo c={sleepless} />;
export const DuaMajlis: React.FC = () => <DuaVideo c={majlis} />;
export const DuaDoubt: React.FC = () => <DuaVideo c={doubt} />;
