import React from 'react';
import {Composition} from 'remotion';
import {TestScene} from './TestScene';
import {AmirSheet, AmirWalkTest} from './AmirSheet';
import {EndCard, endCardDefaults} from './EndCard';
import {AlFilPreview} from './alfil/AlFilPreview';
import {AlFil, ALFIL_FRAMES} from './alfil/AlFil';
import {GogMagog, GM_DURATION} from './gogmagog/GogMagog';
import {Ibrahim, IB_DURATION, IB_FPS} from './ibrahim/Ibrahim';
import {Musa, MU_DURATION, MU_FPS} from './musa/Musa';
import {Kursi, AK_DURATION, AK_FPS} from './kursi/Kursi';
import {Abasa, AB_DURATION, AB_FPS} from './abasa/Abasa';
import {Duha, DU_DURATION, DU_FPS} from './duha/Duha';
import {Kahf, KF_DURATION, KF_FPS} from './kahf/Kahf';
import {Yusuf, YU_DURATION, YU_FPS} from './yusuf/Yusuf';
import {Nuh, NU_DURATION, NU_FPS} from './nuh/Nuh';
import {Maryam, MR_DURATION, MR_FPS} from './maryam/Maryam';
import {Kawthar, KW_DURATION, KW_FPS} from './kawthar/Kawthar';
import {Ikhlas, IK_DURATION, IK_FPS} from './ikhlas/Ikhlas';
import {Kursi2, K2_DURATION, K2_FPS} from './kursi2/Kursi2';
import {Dajjal, DJ_DURATION} from './stories5/Dajjal';
import {Pharaoh, PH_DURATION} from './stories5/Pharaoh';
import {Mulk, ML_DURATION} from './stories5/Mulk';
import {Poor, PO_DURATION} from './stories5/Poor';
import {Yunus, YN_DURATION} from './stories5/Yunus';
import {Habil, HB_DURATION} from './stories4/Habil';
import {Qarun, QR_DURATION} from './stories4/Qarun';
import {Khidr, KH_DURATION} from './stories4/Khidr';
import {Cave, CV_DURATION} from './stories4/Cave';
import {Night, NT_DURATION} from './stories6/Night';
import {Fatiha, FT_DURATION} from './stories6/Fatiha';
import {Masad, MS_DURATION} from './stories6/Masad';
import {Baqarah, BQ_DURATION} from './stories6/Baqarah';
import {Kafirun, KFR_DURATION} from './stories6/Kafirun';
import {Nasr, NS_DURATION} from './stories6/Nasr';
import {Zumar, ZM_DURATION} from './stories6/Zumar';
import {Sharh, SH_DURATION} from './stories6/Sharh';
import {Takathur, TK_DURATION} from './stories6/Takathur';
import {Qadr, QD_DURATION} from './stories6/Qadr';
import {Cry, CY_DURATION} from './stories7/Cry';
import {ZakariyaDua, ZD_DURATION} from './stories7/ZakariyaDua';
import {Umar, UM_DURATION} from './stories7/Umar';
import {MaryamFact, MF_DURATION} from './stories7/MaryamFact';
import {WestSunrise, WS_DURATION} from './stories7/WestSunrise';
import {Bismillah, BS_DURATION} from './stories8/Bismillah';
import {FourAyat, FA_DURATION} from './stories8/FourAyat';
import {Quiz, QZ_DURATION} from './stories8/Quiz';
import {Texts, TX_DURATION} from './stories8/Texts';
import {FearNot, FN_DURATION} from './stories8/FearNot';
import {Hamd, HM_DURATION} from './stories8/Hamd';
import {Duas, DUA_DURATION} from './stories8/Duas';
import {Quiz2, QZ2_DURATION} from './stories8/Quiz2';
import {Texts2, TX2_DURATION} from './stories8/Texts2';
import {RememberMe, RM_DURATION} from './stories8/RememberMe';
import {Ant, AN_DURATION} from './stories9/Ant';
import {Hoopoe, HP_DURATION} from './stories9/Hoopoe';
import {SeaSplit, SS_DURATION} from './stories9/SeaSplit';
import {Idols, ID_DURATION} from './stories9/Idols';
import {Zamzam, ZZ_DURATION} from './stories9/Zamzam';
import {Salih, SL_DURATION} from './stories9/Salih';
import {Hud, HU_DURATION} from './stories9/Hud';
import {Hundred, HD_DURATION} from './stories9/Hundred';
import {FourBirds, FB_DURATION} from './stories9/FourBirds';
import {Dawud, DW_DURATION} from './stories9/Dawud';
import {IsaCradle, IC_DURATION} from './stories9/IsaCradle';
import {Ayyub, AY_DURATION} from './stories9/Ayyub';
import {Badr, BD_DURATION} from './stories9/Badr';
import {Bilal, BL_DURATION} from './stories9/Bilal';
import {Thawr, TW_DURATION} from './stories9/Thawr';
import {MusaFire, MF2_DURATION} from './stories9/MusaFire';
import {YusufDream, YD_DURATION} from './stories9/YusufDream';
import {GardenOwners, GO_DURATION} from './stories9/GardenOwners';
import {Isra, IS_DURATION} from './stories9/Isra';
import {MoonSplitVid, MS2_DURATION} from './stories9/MoonSplitVid';
import {Greatest, GR_DURATION} from './stories10/Greatest';
import {Third, TH_DURATION} from './stories10/Third';
import {Refuge, RF_DURATION} from './stories10/Refuge';
import {House, HO_DURATION} from './stories10/House';
import {TenAyat, TA_DURATION} from './stories10/TenAyat';
import {Answered, AN2_DURATION} from './stories10/Answered';
import {MulkIntercede, MI_DURATION} from './stories10/MulkIntercede';
import {Clouds, CL_DURATION} from './stories10/Clouds';
import {SleepSurah, SS2_DURATION} from './stories10/SleepSurah';
import {Fath, FH_DURATION} from './stories10/Fath';
import {Grey, GY_DURATION} from './stories10/Grey';
import {DuaForgive, DuaHarm, DuaShaytan, DuaAnxiety, DuaSleep, forgive, harm, shaytan, anxiety, sleep} from './stories11/duas';
import {Letters, LT_DURATION} from './stories10/Letters';
import {Stumble, SB_DURATION} from './stories10/Stumble';
import {DuaLeave, DuaDebt, DuaKarb, leave, debt, karb} from './stories11/duas2';
import {DuaAnger, DuaRain, DuaFire, DuaSick, DuaCar, anger as dAnger, rain as dRain, fire as dFire, sick as dSick, car as dCar} from './stories11/duas3';
import {DuaWake, DuaWind, DuaEat, DuaFear, DuaMost, wake as dWake, wind as dWind, eat as dEat, fear as dFear, most as dMost} from './stories11/duas4';
import {DuaExam, DuaParents, DuaThunder, DuaMasjid, DuaFamily, exam as dExam, parents as dParents, thunder as dThunder, masjid as dMasjid, family as dFamily} from './stories11/duas5';
import {DuaHard, DuaPeople, DuaLoss, hard as dHard, people as dPeople, loss as dLoss} from './stories11/duas6';
import {DuaFocus, DuaPain, DuaJob, focus as dFocus, pain as dPain, job as dJob} from './stories11/duas7';
import {DuaSleepless, DuaMajlis, DuaDoubt, sleepless as dSleepless, majlis as dMajlis, doubt as dDoubt} from './stories11/duas8';
import {DuaGreenCard, DuaLaidOff, DuaClothes, greencard as dGreenCard, laidoff as dLaidOff, clothes as dClothes} from './stories11/duas9';
import {DuaMoveIn, DuaFlight, DuaAdhan, movein as dMoveIn, flight as dFlight, adhan as dAdhan} from './stories11/duas10';
import {DuaWedding, DuaSneeze, DuaKids, wedding as dWedding, sneeze as dSneeze, kids as dKids} from './stories11/duas11';
import {DuaThanks, DuaVisit, DuaWudu, thanks as dThanks, visit as dVisit, wudu as dWudu} from './stories11/duas12';
import {DuaCrash, DuaMall, DuaTired, crash as dCrash, mall as dMall, tired as dTired} from './stories11/duas13';
import {DuaRestroom, DuaCarStart, DuaBedtime, restroom as dRestroom, carstart as dCarStart, bedtime as dBedtime} from './stories11/duas14';
import {DuaStorm, DuaForgot, DuaTreasure, storm as dStorm, forgot as dForgot, treasure as dTreasure} from './stories11/duas15';
import {DuaAirport, DuaLoan, DuaScale, airport as dAirport, loan as dLoan, scale as dScale} from './stories11/duas16';
import {CinePreview, CINE_DUR} from './cine/preview';
import {CineVideo} from './cine/video';
import {walk as cineWalk} from './cine/walk';
import {istikhara as cineIstikhara} from './cine/istikhara';
const CineIstikhara: React.FC = () => <CineVideo c={cineIstikhara} />;
import {foam as cineFoam} from './cine/foam';
const CineFoam: React.FC = () => <CineVideo c={cineFoam} />;
const CineWalk: React.FC = () => <CineVideo c={cineWalk} />;
import {hillsCfg} from './cine/hills';
const CineHills: React.FC = () => <CineVideo c={hillsCfg} />;
import {bodyCfg} from './cine/body';
const CineBody: React.FC = () => <CineVideo c={bodyCfg} />;
import {hostCfg} from './cine/host';
const CineHost: React.FC = () => <CineVideo c={hostCfg} />;
import {awakeCfg} from './cine/awake';
const CineAwake: React.FC = () => <CineVideo c={awakeCfg} />;
import {steadyCfg} from './cine/steady';
const CineSteady: React.FC = () => <CineVideo c={steadyCfg} />;
import {snowCfg} from './cine/snow';
const CineSnow: React.FC = () => <CineVideo c={snowCfg} />;
import {enterCfg} from './cine/enter';
const CineEnter: React.FC = () => <CineVideo c={enterCfg} />;
import {fridayCfg} from './cine/friday';
const CineFriday: React.FC = () => <CineVideo c={fridayCfg} />;
import {trappedCfg} from './cine/trapped';
const CineTrapped: React.FC = () => <CineVideo c={trappedCfg} />;
import {graveCfg} from './cine/grave';
const CineGrave: React.FC = () => <CineVideo c={graveCfg} />;
import {canceledCfg} from './cine/canceled';
const CineCanceled: React.FC = () => <CineVideo c={canceledCfg} />;
import {mondayCfg} from './cine/monday';
const CineMonday: React.FC = () => <CineVideo c={mondayCfg} />;
import {dogCfg} from './cine/dog';
const CineDog: React.FC = () => <CineVideo c={dogCfg} />;
import {sevenCfg} from './cine/seven';
const CineSeven: React.FC = () => <CineVideo c={sevenCfg} />;
import {boyCfg} from './cine/boy';
const CineBoy: React.FC = () => <CineVideo c={boyCfg} />;
import {goodbyeCfg} from './cine/goodbye';
const CineGoodbye: React.FC = () => <CineVideo c={goodbyeCfg} />;
import {sinsCfg} from './cine/sins';
const CineSins: React.FC = () => <CineVideo c={sinsCfg} />;
import {restartCfg} from './cine/restart';
const CineRestart: React.FC = () => <CineVideo c={restartCfg} />;
import {eyeCfg} from './cine/eye';
const CineEye: React.FC = () => <CineVideo c={eyeCfg} />;
import {emptyCfg} from './cine/empty';
const CineEmpty: React.FC = () => <CineVideo c={emptyCfg} />;
import {feedCfg} from './cine/feed';
const CineFeed: React.FC = () => <CineVideo c={feedCfg} />;
import {soupCfg} from './cine/soup';
const CineSoup: React.FC = () => <CineVideo c={soupCfg} />;
import {tieCfg} from './cine/tie';
const CineTie: React.FC = () => <CineVideo c={tieCfg} />;
import {mercyCfg} from './cine/mercy';
const CineMercy: React.FC = () => <CineVideo c={mercyCfg} />;
import {plantCfg} from './cine/plant';
const CinePlant: React.FC = () => <CineVideo c={plantCfg} />;
import {newcarCfg} from './cine/newcar';
const CineNewcar: React.FC = () => <CineVideo c={newcarCfg} />;
import {goodCfg} from './cine/good';
const CineGood: React.FC = () => <CineVideo c={goodCfg} />;
import {baddayCfg} from './cine/badday';
const CineBadday: React.FC = () => <CineVideo c={baddayCfg} />;
import {healthCfg} from './cine/health';
const CineHealth: React.FC = () => <CineVideo c={healthCfg} />;
import {outweighCfg} from './cine/outweigh';
const CineOutweigh: React.FC = () => <CineVideo c={outweighCfg} />;
import {studyCfg} from './cine/study';
const CineStudy: React.FC = () => <CineVideo c={studyCfg} />;
import {noharmCfg} from './cine/noharm';
const CineNoharm: React.FC = () => <CineVideo c={noharmCfg} />;
import {mykidsCfg} from './cine/mykids';
const CineMykids: React.FC = () => <CineVideo c={mykidsCfg} />;
import {tonightCfg} from './cine/tonight';
const CineTonight: React.FC = () => <CineVideo c={tonightCfg} />;
import {enemyCfg} from './cine/enemy';
const CineEnemy: React.FC = () => <CineVideo c={enemyCfg} />;
import {billsCfg} from './cine/bills';
const CineBills: React.FC = () => <CineVideo c={billsCfg} />;
import {tripCfg} from './cine/trip';
const CineTrip: React.FC = () => <CineVideo c={tripCfg} />;
import {hiredCfg} from './cine/hired';
const CineHired: React.FC = () => <CineVideo c={hiredCfg} />;
import {againstCfg} from './cine/against';
const CineAgainst: React.FC = () => <CineVideo c={againstCfg} />;
import {sidesCfg} from './cine/sides';
const CineSides: React.FC = () => <CineVideo c={sidesCfg} />;
import {gardenCfg} from './cine/garden';
const CineGarden: React.FC = () => <CineVideo c={gardenCfg} />;
import {heartCfg} from './cine/heart';
const CineHeart: React.FC = () => <CineVideo c={heartCfg} />;
import {missedCfg} from './cine/missed';
const CineMissed: React.FC = () => <CineVideo c={missedCfg} />;
import {apartCfg} from './cine/apart';
const CineApart: React.FC = () => <CineVideo c={apartCfg} />;
import {grudgeCfg} from './cine/grudge';
const CineGrudge: React.FC = () => <CineVideo c={grudgeCfg} />;
import {heavyCfg} from './cine/heavy';
const CineHeavy: React.FC = () => <CineVideo c={heavyCfg} />;
import {enoughCfg} from './cine/enough';
const CineEnough: React.FC = () => <CineVideo c={enoughCfg} />;
import {slipCfg} from './cine/slip';
const CineSlip: React.FC = () => <CineVideo c={slipCfg} />;
import {quitCfg} from './cine/quit';
const CineQuit: React.FC = () => <CineVideo c={quitCfg} />;
import {aloneCfg} from './cine/alone';
const CineAlone: React.FC = () => <CineVideo c={aloneCfg} />;
import {DuaPraise, DuaLove, DuaHayy, praise as dPraise, love as dLove, hayy as dHayy} from './stories11/duas17';
import {PoorA, PoorB, PoorC, YunusA, YunusB, YunusC, HOOK_DURATIONS} from './hooks/HookTests';

// 1080x1920 = vertical format for Reels / TikTok / Shorts
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TestScene" component={TestScene} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="AmirSheet" component={AmirSheet} durationInFrames={24} fps={30} width={1920} height={1080} />
    <Composition id="AmirWalkTest" component={AmirWalkTest} durationInFrames={110} fps={30} width={540} height={360} />
    <Composition id="EndCard" component={EndCard} defaultProps={endCardDefaults} durationInFrames={120} fps={30} width={1080} height={1920} />
    <Composition id="AlFilPreview" component={AlFilPreview} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="AlFil" component={AlFil} durationInFrames={ALFIL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GogMagog" component={GogMagog} durationInFrames={Math.round(GM_DURATION * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Ibrahim" component={Ibrahim} durationInFrames={Math.round(IB_DURATION * IB_FPS)} fps={IB_FPS} width={1080} height={1920} />
    <Composition id="Musa" component={Musa} durationInFrames={Math.round(MU_DURATION * MU_FPS)} fps={MU_FPS} width={1080} height={1920} />
    <Composition id="Kursi" component={Kursi} durationInFrames={Math.round(AK_DURATION * AK_FPS)} fps={AK_FPS} width={1080} height={1920} />
    <Composition id="Abasa" component={Abasa} durationInFrames={Math.round(AB_DURATION * AB_FPS)} fps={AB_FPS} width={1080} height={1920} />
    <Composition id="Duha" component={Duha} durationInFrames={Math.round(DU_DURATION * DU_FPS)} fps={DU_FPS} width={1080} height={1920} />
    <Composition id="Kahf" component={Kahf} durationInFrames={Math.round(KF_DURATION * KF_FPS)} fps={KF_FPS} width={1080} height={1920} />
    <Composition id="Yusuf" component={Yusuf} durationInFrames={Math.round(YU_DURATION * YU_FPS)} fps={YU_FPS} width={1080} height={1920} />
    <Composition id="Nuh" component={Nuh} durationInFrames={Math.round(NU_DURATION * NU_FPS)} fps={NU_FPS} width={1080} height={1920} />
    <Composition id="Maryam" component={Maryam} durationInFrames={Math.round(MR_DURATION * MR_FPS)} fps={MR_FPS} width={1080} height={1920} />
    <Composition id="Kawthar" component={Kawthar} durationInFrames={Math.round(KW_DURATION * KW_FPS)} fps={KW_FPS} width={1080} height={1920} />
    <Composition id="Ikhlas" component={Ikhlas} durationInFrames={Math.round(IK_DURATION * IK_FPS)} fps={IK_FPS} width={1080} height={1920} />
    <Composition id="Kursi2" component={Kursi2} durationInFrames={Math.round(K2_DURATION * K2_FPS)} fps={K2_FPS} width={1080} height={1920} />
    <Composition id="Dajjal" component={Dajjal} durationInFrames={Math.round(DJ_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Pharaoh" component={Pharaoh} durationInFrames={Math.round(PH_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Mulk" component={Mulk} durationInFrames={Math.round(ML_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Poor" component={Poor} durationInFrames={Math.round(PO_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Yunus" component={Yunus} durationInFrames={Math.round(YN_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="PoorA" component={PoorA} durationInFrames={Math.round(HOOK_DURATIONS.PoorA * 60)} fps={60} width={1080} height={1920} />
    <Composition id="PoorB" component={PoorB} durationInFrames={Math.round(HOOK_DURATIONS.PoorB * 60)} fps={60} width={1080} height={1920} />
    <Composition id="PoorC" component={PoorC} durationInFrames={Math.round(HOOK_DURATIONS.PoorC * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Habil" component={Habil} durationInFrames={Math.round(HB_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Qarun" component={Qarun} durationInFrames={Math.round(QR_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Khidr" component={Khidr} durationInFrames={Math.round(KH_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Cave" component={Cave} durationInFrames={Math.round(CV_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Night" component={Night} durationInFrames={Math.round(NT_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Fatiha" component={Fatiha} durationInFrames={Math.round(FT_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Masad" component={Masad} durationInFrames={Math.round(MS_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Baqarah" component={Baqarah} durationInFrames={Math.round(BQ_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Kafirun" component={Kafirun} durationInFrames={Math.round(KFR_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Nasr" component={Nasr} durationInFrames={Math.round(NS_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Zumar" component={Zumar} durationInFrames={Math.round(ZM_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Sharh" component={Sharh} durationInFrames={Math.round(SH_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Takathur" component={Takathur} durationInFrames={Math.round(TK_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Qadr" component={Qadr} durationInFrames={Math.round(QD_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Cry" component={Cry} durationInFrames={Math.round(CY_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="ZakariyaDua" component={ZakariyaDua} durationInFrames={Math.round(ZD_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Umar" component={Umar} durationInFrames={Math.round(UM_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="MaryamFact" component={MaryamFact} durationInFrames={Math.round(MF_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="WestSunrise" component={WestSunrise} durationInFrames={Math.round(WS_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Bismillah" component={Bismillah} durationInFrames={Math.round(BS_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="FourAyat" component={FourAyat} durationInFrames={Math.round(FA_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Quiz" component={Quiz} durationInFrames={Math.round(QZ_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Texts" component={Texts} durationInFrames={Math.round(TX_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="FearNot" component={FearNot} durationInFrames={Math.round(FN_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Hamd" component={Hamd} durationInFrames={Math.round(HM_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Duas" component={Duas} durationInFrames={Math.round(DUA_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Quiz2" component={Quiz2} durationInFrames={Math.round(QZ2_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Texts2" component={Texts2} durationInFrames={Math.round(TX2_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="RememberMe" component={RememberMe} durationInFrames={Math.round(RM_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Ant" component={Ant} durationInFrames={Math.round(AN_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Hoopoe" component={Hoopoe} durationInFrames={Math.round(HP_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SeaSplit" component={SeaSplit} durationInFrames={Math.round(SS_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Idols" component={Idols} durationInFrames={Math.round(ID_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Zamzam" component={Zamzam} durationInFrames={Math.round(ZZ_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Salih" component={Salih} durationInFrames={Math.round(SL_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Hud" component={Hud} durationInFrames={Math.round(HU_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Hundred" component={Hundred} durationInFrames={Math.round(HD_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="FourBirds" component={FourBirds} durationInFrames={Math.round(FB_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Dawud" component={Dawud} durationInFrames={Math.round(DW_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="IsaCradle" component={IsaCradle} durationInFrames={Math.round(IC_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Ayyub" component={Ayyub} durationInFrames={Math.round(AY_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Badr" component={Badr} durationInFrames={Math.round(BD_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Bilal" component={Bilal} durationInFrames={Math.round(BL_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Thawr" component={Thawr} durationInFrames={Math.round(TW_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="MusaFire" component={MusaFire} durationInFrames={Math.round(MF2_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="YusufDream" component={YusufDream} durationInFrames={Math.round(YD_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="GardenOwners" component={GardenOwners} durationInFrames={Math.round(GO_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Isra" component={Isra} durationInFrames={Math.round(IS_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="MoonSplitVid" component={MoonSplitVid} durationInFrames={Math.round(MS2_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Greatest" component={Greatest} durationInFrames={Math.round(GR_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Third" component={Third} durationInFrames={Math.round(TH_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Refuge" component={Refuge} durationInFrames={Math.round(RF_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="House" component={House} durationInFrames={Math.round(HO_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="TenAyat" component={TenAyat} durationInFrames={Math.round(TA_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Answered" component={Answered} durationInFrames={Math.round(AN2_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="MulkIntercede" component={MulkIntercede} durationInFrames={Math.round(MI_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Clouds" component={Clouds} durationInFrames={Math.round(CL_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="SleepSurah" component={SleepSurah} durationInFrames={Math.round(SS2_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Fath" component={Fath} durationInFrames={Math.round(FH_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Grey" component={Grey} durationInFrames={Math.round(GY_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaForgive" component={DuaForgive} durationInFrames={Math.round(forgive.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaHarm" component={DuaHarm} durationInFrames={Math.round(harm.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaShaytan" component={DuaShaytan} durationInFrames={Math.round(shaytan.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaAnxiety" component={DuaAnxiety} durationInFrames={Math.round(anxiety.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaSleep" component={DuaSleep} durationInFrames={Math.round(sleep.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaLeave" component={DuaLeave} durationInFrames={Math.round(leave.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaDebt" component={DuaDebt} durationInFrames={Math.round(debt.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaKarb" component={DuaKarb} durationInFrames={Math.round(karb.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Letters" component={Letters} durationInFrames={Math.round(LT_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="Stumble" component={Stumble} durationInFrames={Math.round(SB_DURATION * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaAnger" component={DuaAnger} durationInFrames={Math.round(dAnger.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaRain" component={DuaRain} durationInFrames={Math.round(dRain.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaFire" component={DuaFire} durationInFrames={Math.round(dFire.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaSick" component={DuaSick} durationInFrames={Math.round(dSick.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaCar" component={DuaCar} durationInFrames={Math.round(dCar.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaWake" component={DuaWake} durationInFrames={Math.round(dWake.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaWind" component={DuaWind} durationInFrames={Math.round(dWind.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaEat" component={DuaEat} durationInFrames={Math.round(dEat.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaFear" component={DuaFear} durationInFrames={Math.round(dFear.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaMost" component={DuaMost} durationInFrames={Math.round(dMost.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaExam" component={DuaExam} durationInFrames={Math.round(dExam.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaParents" component={DuaParents} durationInFrames={Math.round(dParents.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaThunder" component={DuaThunder} durationInFrames={Math.round(dThunder.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaMasjid" component={DuaMasjid} durationInFrames={Math.round(dMasjid.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaFamily" component={DuaFamily} durationInFrames={Math.round(dFamily.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaHard" component={DuaHard} durationInFrames={Math.round(dHard.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaPeople" component={DuaPeople} durationInFrames={Math.round(dPeople.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaLoss" component={DuaLoss} durationInFrames={Math.round(dLoss.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaFocus" component={DuaFocus} durationInFrames={Math.round(dFocus.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaPain" component={DuaPain} durationInFrames={Math.round(dPain.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaJob" component={DuaJob} durationInFrames={Math.round(dJob.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaSleepless" component={DuaSleepless} durationInFrames={Math.round(dSleepless.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaMajlis" component={DuaMajlis} durationInFrames={Math.round(dMajlis.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaDoubt" component={DuaDoubt} durationInFrames={Math.round(dDoubt.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaGreenCard" component={DuaGreenCard} durationInFrames={Math.round(dGreenCard.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaLaidOff" component={DuaLaidOff} durationInFrames={Math.round(dLaidOff.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaClothes" component={DuaClothes} durationInFrames={Math.round(dClothes.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaMoveIn" component={DuaMoveIn} durationInFrames={Math.round(dMoveIn.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaFlight" component={DuaFlight} durationInFrames={Math.round(dFlight.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaAdhan" component={DuaAdhan} durationInFrames={Math.round(dAdhan.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaWedding" component={DuaWedding} durationInFrames={Math.round(dWedding.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaSneeze" component={DuaSneeze} durationInFrames={Math.round(dSneeze.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaKids" component={DuaKids} durationInFrames={Math.round(dKids.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaThanks" component={DuaThanks} durationInFrames={Math.round(dThanks.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaVisit" component={DuaVisit} durationInFrames={Math.round(dVisit.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaWudu" component={DuaWudu} durationInFrames={Math.round(dWudu.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaCrash" component={DuaCrash} durationInFrames={Math.round(dCrash.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaMall" component={DuaMall} durationInFrames={Math.round(dMall.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaTired" component={DuaTired} durationInFrames={Math.round(dTired.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaRestroom" component={DuaRestroom} durationInFrames={Math.round(dRestroom.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaCarStart" component={DuaCarStart} durationInFrames={Math.round(dCarStart.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaBedtime" component={DuaBedtime} durationInFrames={Math.round(dBedtime.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaStorm" component={DuaStorm} durationInFrames={Math.round(dStorm.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaForgot" component={DuaForgot} durationInFrames={Math.round(dForgot.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaTreasure" component={DuaTreasure} durationInFrames={Math.round(dTreasure.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaAirport" component={DuaAirport} durationInFrames={Math.round(dAirport.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaLoan" component={DuaLoan} durationInFrames={Math.round(dLoan.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaScale" component={DuaScale} durationInFrames={Math.round(dScale.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaPraise" component={DuaPraise} durationInFrames={Math.round(dPraise.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaLove" component={DuaLove} durationInFrames={Math.round(dLove.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="DuaHayy" component={DuaHayy} durationInFrames={Math.round(dHayy.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="CinePreview" component={CinePreview} durationInFrames={Math.round(CINE_DUR * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineIstikhara" component={CineIstikhara} durationInFrames={Math.round(cineIstikhara.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineFoam" component={CineFoam} durationInFrames={Math.round(cineFoam.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineWalk" component={CineWalk} durationInFrames={Math.round(cineWalk.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineHills" component={CineHills} durationInFrames={Math.round(hillsCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineBody" component={CineBody} durationInFrames={Math.round(bodyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineHost" component={CineHost} durationInFrames={Math.round(hostCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineAwake" component={CineAwake} durationInFrames={Math.round(awakeCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSteady" component={CineSteady} durationInFrames={Math.round(steadyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSnow" component={CineSnow} durationInFrames={Math.round(snowCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineEnter" component={CineEnter} durationInFrames={Math.round(enterCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineFriday" component={CineFriday} durationInFrames={Math.round(fridayCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineTrapped" component={CineTrapped} durationInFrames={Math.round(trappedCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineGrave" component={CineGrave} durationInFrames={Math.round(graveCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineCanceled" component={CineCanceled} durationInFrames={Math.round(canceledCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineMonday" component={CineMonday} durationInFrames={Math.round(mondayCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineDog" component={CineDog} durationInFrames={Math.round(dogCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSeven" component={CineSeven} durationInFrames={Math.round(sevenCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineBoy" component={CineBoy} durationInFrames={Math.round(boyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineGoodbye" component={CineGoodbye} durationInFrames={Math.round(goodbyeCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSins" component={CineSins} durationInFrames={Math.round(sinsCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineRestart" component={CineRestart} durationInFrames={Math.round(restartCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineEye" component={CineEye} durationInFrames={Math.round(eyeCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineEmpty" component={CineEmpty} durationInFrames={Math.round(emptyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineFeed" component={CineFeed} durationInFrames={Math.round(feedCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSoup" component={CineSoup} durationInFrames={Math.round(soupCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineTie" component={CineTie} durationInFrames={Math.round(tieCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineMercy" component={CineMercy} durationInFrames={Math.round(mercyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CinePlant" component={CinePlant} durationInFrames={Math.round(plantCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineNewcar" component={CineNewcar} durationInFrames={Math.round(newcarCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineGood" component={CineGood} durationInFrames={Math.round(goodCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineBadday" component={CineBadday} durationInFrames={Math.round(baddayCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineHealth" component={CineHealth} durationInFrames={Math.round(healthCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineOutweigh" component={CineOutweigh} durationInFrames={Math.round(outweighCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineStudy" component={CineStudy} durationInFrames={Math.round(studyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineNoharm" component={CineNoharm} durationInFrames={Math.round(noharmCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineMykids" component={CineMykids} durationInFrames={Math.round(mykidsCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineTonight" component={CineTonight} durationInFrames={Math.round(tonightCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineEnemy" component={CineEnemy} durationInFrames={Math.round(enemyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineBills" component={CineBills} durationInFrames={Math.round(billsCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineTrip" component={CineTrip} durationInFrames={Math.round(tripCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineHired" component={CineHired} durationInFrames={Math.round(hiredCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineAgainst" component={CineAgainst} durationInFrames={Math.round(againstCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSides" component={CineSides} durationInFrames={Math.round(sidesCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineGarden" component={CineGarden} durationInFrames={Math.round(gardenCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineHeart" component={CineHeart} durationInFrames={Math.round(heartCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineMissed" component={CineMissed} durationInFrames={Math.round(missedCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineApart" component={CineApart} durationInFrames={Math.round(apartCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineGrudge" component={CineGrudge} durationInFrames={Math.round(grudgeCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineHeavy" component={CineHeavy} durationInFrames={Math.round(heavyCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineEnough" component={CineEnough} durationInFrames={Math.round(enoughCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineSlip" component={CineSlip} durationInFrames={Math.round(slipCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineQuit" component={CineQuit} durationInFrames={Math.round(quitCfg.duration * 60)} fps={60} width={1080} height={1920} />
      <Composition id="CineAlone" component={CineAlone} durationInFrames={Math.round(aloneCfg.duration * 60)} fps={60} width={1080} height={1920} />
    <Composition id="YunusA" component={YunusA} durationInFrames={Math.round(HOOK_DURATIONS.YunusA * 60)} fps={60} width={1080} height={1920} />
    <Composition id="YunusB" component={YunusB} durationInFrames={Math.round(HOOK_DURATIONS.YunusB * 60)} fps={60} width={1080} height={1920} />
    <Composition id="YunusC" component={YunusC} durationInFrames={Math.round(HOOK_DURATIONS.YunusC * 60)} fps={60} width={1080} height={1920} />
  </>
);
