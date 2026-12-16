import React from 'react';
import duas from '../data/duas.json';
import {DuaVideo, DuaConfig, DuaTitle} from './playbook';
import {
  CrashWorld, CrashLightBar, CrashWheel, CrashBrakes, CrashWindow, CrashDash, CrashShield, CrashQuiet, CrashAmbulance,
  MallWorld, MallTags, MallCrowd, MallNoise, MallCart, MallOldMarket, MallDoorway, MallMillion,
  TiredWorld, TiredHands, TiredClock, TiredFuel, TiredCoffee, TiredMill, TiredBeads, TiredBed, TiredCount,
} from './worlds13';

// Dec 16 batch: first MORE VISUALS batch (owner, Dec 15): timed cutaway inserts on almost every phrase.
// 2 US-framed (docs/western-audience-playbook.md) + 1 regular. QUIET (no sfx). Timings from the ElevenLabs word timings.
// Arabic: src/data/duas.json (Hisn al-Muslim Ids 3711, 1599, 747). Mall dua: dataset "لاِ يَمُوتُ" -> "لاَ يَمُوتُ" (vowel slip).
const G = '#f9d77a', W = '#ffffff';

export const crash: DuaConfig = {
  audio: 'audio/dua-crash.mp3', duration: 44.7, World: CrashWorld, quiet: true,
  title: <DuaTitle lines={[['CRASH ON THE', W], ['HIGHWAY?', G]]} sub="SAY THIS AS YOU DRIVE PAST" />,
  hookEnd: 3.2, leanEnd: 12.2, snapEnd: 16.8, proofEnd: 24.3, applyStart: 33.2, ctaStart: 39.6, endCardStart: 41.1, loopStart: 43.3,
  pains: [[3.28, 'FLASHING LIGHTS'], [4.64, 'A CAR ON ITS SIDE'], [6.24, 'TRAFFIC CRAWLING'], [8.72, 'SLOW DOWN. LOOK. DRIVE ON.']], snapStamp: [15.2, 'THE MOMENT YOU SEE IT'],
  proof: {source: 'ABU HURAYRAH · TIRMIDHI 3432', text: 'Whoever sees someone afflicted and says this, that affliction will not strike him', gold: 'will not strike him', size: 46},
  lineByLineAt: 24.3,
  lines: [
    {ar: duas.crash[0], tr: 'Al-ḥamdu lillāhil-ladhī ʿāfānī mimmabtalāka bih', en: 'All praise is for Allah, who kept me safe from what He tested you with', start: 25.84, end: 30.08},
    {ar: duas.crash[1], tr: 'wa faḍḍalanī ʿalā kathīrin mimman khalaqa tafḍīlā', en: 'and favored me over many of those He created', start: 30.08, end: 33.2},
  ],
  ticks: [[33.28, 'SAY IT QUIETLY'], [37.0, 'THEN DUA FOR THEM']],
  phone: {refKey: '9:51', range: [1, 7], tr: 'Never will we be struck except by what Allah has decreed for us', label: 'SURAH AT-TAWBAH · 9:51'},
  inserts: [
    [3.28, 4.6, <CrashLightBar />], [4.64, 6.2, <CrashWheel />], [6.24, 8.66, <CrashBrakes />], [8.72, 10.5, <CrashWindow />], [10.5, 12.2, <CrashDash />],
    [14.1, 15.2, <CrashWindow gold />],
    [18.6, 21.6, <CrashWindow gold />], [21.6, 24.3, <CrashShield />],
    [28.0, 30.08, <CrashShield />],
    [33.28, 36.9, <CrashQuiet />], [37.0, 39.6, <CrashAmbulance />],
  ],
};
export const mall: DuaConfig = {
  audio: 'audio/dua-mall.mp3', duration: 55.75, World: MallWorld, quiet: true,
  title: <DuaTitle lines={[['WALKING INTO', W], ['THE MALL?', G]]} sub="SAY THIS FOR 1,000,000 GOOD DEEDS" />,
  hookEnd: 4.9, leanEnd: 11.9, snapEnd: 17.8, proofEnd: 28.5, applyStart: 46.78, ctaStart: 50.75, endCardStart: 52.2, loopStart: 54.3,
  pains: [[5.04, 'THE SALES'], [6.0, 'THE CROWDS'], [6.96, 'THE NOISE'], [8.24, '"WHAT DO I BUY?"']], snapStamp: [16.5, 'THE MARKETPLACE'],
  endStamp: [49.4, 'UNDER 10 SECONDS'],
  proof: {source: 'UMAR IBN AL-KHATTAB · TIRMIDHI 3428', text: 'Whoever enters the market and says it, Allah writes for him a million good deeds, erases a million bad deeds, and raises him a million degrees', gold: 'a million good deeds', size: 40},
  lineByLineAt: 28.5,
  lines: [
    {ar: duas.mall[0], tr: 'Lā ilāha illallāhu waḥdahu lā sharīka lah', en: 'There is no god but Allah, alone, without partner', start: 30.0, end: 34.0},
    {ar: duas.mall[1], tr: 'lahul-mulku wa lahul-ḥamd', en: 'His is the dominion and His is the praise', start: 34.0, end: 37.1},
    {ar: duas.mall[2], tr: 'yuḥyī wa yumītu, wa huwa ḥayyun lā yamūt', en: 'He gives life and causes death, and He is Ever-Living and never dies', start: 37.1, end: 42.2},
    {ar: duas.mall[3], tr: 'biyadihil-khayr, wa huwa ʿalā kulli shayʾin qadīr', en: 'In His hand is all good, and He is over all things competent', start: 42.2, end: 46.78},
  ],
  ticks: [[46.8, 'AT THE DOOR'], [47.92, 'BEFORE THE FIRST AISLE']],
  phone: {refKey: '62:10', range: [10, 12], tr: 'and remember Allah often', label: "SURAH AL-JUMU'AH · 62:10"},
  inserts: [
    [5.04, 5.98, <MallTags />], [6.0, 6.94, <MallCrowd />], [6.96, 8.2, <MallNoise />], [8.24, 11.9, <MallCart />],
    [14.2, 16.45, <MallOldMarket />],
    [19.1, 21.3, <MallDoorway />], [21.3, 28.5, <MallMillion at={[1.42, 2.7, 5.82]} />],
    [46.78, 49.3, <MallDoorway />],
  ],
};
export const tired: DuaConfig = {
  audio: 'audio/dua-tired.mp3', duration: 55.1, World: TiredWorld, quiet: true,
  title: <DuaTitle kind="1 DHIKR" lines={[['TOO TIRED TO', W], ['KEEP GOING?', G]]} sub="WHAT HE GAVE HIS OWN DAUGHTER" />,
  hookEnd: 5.7, leanEnd: 12.98, snapEnd: 18.4, proofEnd: 35.0, applyStart: 45.44, ctaStart: 50.6, endCardStart: 51.9, loopStart: 53.8,
  pains: [[5.92, 'SORE HANDS'], [7.52, 'HEAVY EYES'], [8.56, 'RUNNING ON EMPTY'], [10.8, 'MORE COFFEE']], snapStamp: [17.0, 'BETTER THAN A SERVANT'],
  endStamp: [48.16, '100 BEFORE SLEEP'],
  proof: {source: 'ALI IBN ABI TALIB · SAHIH AL-BUKHARI 3705', text: 'When you go to bed, say SubhanAllah 33 times, Alhamdulillah 33 times and Allahu Akbar 34 times. That is better for you than a servant', gold: 'better for you than a servant', size: 40},
  lineByLineAt: 35.0,
  lines: [
    {ar: duas.tired[0], tr: 'Subḥānallāh  (×33)', en: 'Glory be to Allah (33 times)', start: 36.24, end: 39.12},
    {ar: duas.tired[1], tr: 'Wal-ḥamdu lillāh  (×33)', en: 'All praise is for Allah (33 times)', start: 39.12, end: 42.24},
    {ar: duas.tired[2], tr: 'Wallāhu akbar  (×34)', en: 'Allah is the Greatest (34 times)', start: 42.24, end: 45.44},
  ],
  ticks: [[45.44, 'EVERY NIGHT, IN BED']],
  phone: {refKey: '78:9', range: [0, 2], tr: 'And made your sleep [a means for] rest', label: "SURAH AN-NABA' · 78:9"},
  inserts: [
    [5.92, 7.5, <TiredHands />], [7.52, 8.54, <TiredClock />], [8.56, 10.78, <TiredFuel />], [10.8, 12.98, <TiredCoffee />],
    [13.5, 15.3, <TiredMill />], [15.3, 17.0, <TiredBeads />],
    [19.68, 22.08, <TiredMill />], [24.24, 25.36, <TiredBed />],
    [25.36, 27.8, <TiredCount label="SUBHANALLAH" en="Glory be to Allah" to={33} dur={2.0} />],
    [27.84, 29.8, <TiredCount label="ALHAMDULILLAH" en="All praise is for Allah" to={33} dur={1.6} />],
    [29.84, 32.4, <TiredCount label="ALLAHU AKBAR" en="Allah is the Greatest" to={34} dur={2.0} />],
    [32.48, 35.0, <TiredBeads />],
    [45.44, 48.1, <TiredBed />],
  ],
};

export const DuaCrash: React.FC = () => <DuaVideo c={crash} />;
export const DuaMall: React.FC = () => <DuaVideo c={mall} />;
export const DuaTired: React.FC = () => <DuaVideo c={tired} />;
