# SuraLink video studio (faceless Reels / TikTok / Shorts)

Remotion + React pixel-art story videos for the SuraLink app's faceless Instagram, Facebook and TikTok.
SuraLink helps people understand the meaning of the Quran (surah lessons, word meanings, Quran reader, prayer times, Qibla, trivia).
When the owner says "just make them", don't ask for confirmation: pick ideas, write, narrate (<=500 credits per video) and render.

## Commands
- `npm install` then `npm run studio` (live editor) or `npx remotion render src/index.ts <CompositionId> out/<name>.mp4`
- `remotion.config.ts` uses software GL + `/opt/pw-browsers/chromium` (cloud container). On a Mac/PC, delete `setBrowserExecutable` if rendering fails.
- `node scripts/ayat.js $(cat scripts/ayat-keys.txt) > src/data/ayat.json` rebuilds the Arabic/translation data. Add new ayah keys to `scripts/ayat-keys.txt` first.
- Rendered videos go to `out/` (gitignored). They are NOT in git: re-render from the composition id when needed.

## Content rules (Quran content: accuracy first)
- NEVER type Arabic by hand. Arabic comes only from `src/data/ayat.json` (quran-json dataset) via word ranges.
- English ayah quotes are exact Sahih International text (bracketed words may be dropped). Bible quotes (rare) use KJV.
- Only mainstream, well-known claims: classical tafsir (e.g. Ibn Kathir), Bukhari, Muslim, Tirmidhi, Abu Dawud, an-Nasa'i. Hadith cards name the source.
- Prophets and angels are NEVER drawn: only as a soft light (`Light` in `src/fx/fx.tsx`). Write "the Prophet ﷺ" on screen; narration says "peace be upon him".
- No facial features on anyone, ever. Companions/people are faceless pixel figures. Maryam: veiled figure seen from behind. Gog & Magog / Dajjal: dark silhouettes only.
- Never mention price or the free trial (the app is paid after a 7-day trial). CTA is only "Download SuraLink" / "Link in bio".

## Narration (ElevenLabs, connected as an MCP connector)
- Voice: **Christopher - optimistic storyteller**, voice_id `RolvCZ4e0AkAR2dzyTx0`, model `eleven_v4`.
- ALWAYS `generations_count: 1` (owner wants one take only, to save credits).
- NO EMOTION (owner, Dec 4): neutral, plain, even delivery from Dec 4 on. Do NOT use delivery tags ([sad], [softly], [urgent],
  [upbeat]) and don't write dramatic lines ("It was never about...", "Keep asking."); state the facts plainly. If Christopher still
  sounds too emotive with no tags, offer the owner a short sample in a calmer, neutral voice before switching.
- Processing: `ffmpeg -af "silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-32dB:stop_silence=0.12,atempo=1.1"`. Target 40-45 s max (use atempo up to 1.15 if needed).
- Get word timings with faster-whisper (`base.en`, `word_timestamps=True`) on the processed file and time every cut/caption to them. Check the CTA line: the small model sometimes mishears "SuraLink"; "Quraysh" can sound like "Christ" in fast reads (fix by saying "the leaders of Quraysh").

## Format & building blocks
- 1080x1920, 60 fps, 360x640 pixel stage (`Stage` in `src/fx/fx.tsx`), sub-pixel motion, eased camera, whip/zoom transitions.
- `src/fx/scenes.tsx`: skies, seas, ships, whale, bubbles, mushaf, seal, `GlowTitle`, `HadithCard`, `Punch` (kinetic text; use `instant` in hooks).
- `src/fx/Timeline.tsx`: assembles shots + overlays + flashes + end card + narration from second-based arrays.
- `src/components/AyahCard.tsx` (Quran card, `QURAN_FONT` with fallbacks for all Quranic marks), `Caption.tsx`, `src/EndCard.tsx` (SuraLink CTA).
- Host character **Amir** (`src/characters/amir.ts`): faceless, green thobe, white kufi. Poses: idle, point, read, phone, dua, react, back + walk cycle.
- Sound effects in `public/sfx/` (impact, whoosh, underwater, storm, whale, shimmer, crowd, door, pop, tick, ding). Use them: impact on frame 1, whoosh on cuts, ambience under scenes, shimmer on ayah cards. No music (many viewers avoid it).

## "1 DUA" PLAYBOOK (owner, Dec 3) - the current format, from the owner's PDF (ran well on another account)
8 beats in ~45-50 s: hook (title "1 DUA" small + big claim at frame 0, full glowing bubble) -> lean (3 pain chips, bubble drops) ->
snapback ("But the Prophet ﷺ taught..."; beam, bubble returns, tilted stamp, empty set) -> proof (narrator + hadith quote card over
an EMPTY masjid, Amir off screen) -> teach ("Line by line", one gold-Arabic + transliteration + English card per line; the bubble
lights one panel per line) -> apply (tick chips, guardrail if needed, end stamp) -> CTA (phone: related ayah lighting word by word,
then SuraLink end card) -> loop (last ~1 s is the frozen first frame; voice: "And remember...").
- Kit: `src/stories11/playbook.tsx` (DuaVideo assembly, Bubble, DuaTitle, Chips, Stamp, LessonCard, EmptyMasjid, PhoneAyah, worlds).
  Configs: `src/stories11/duas.tsx`. A fresh world every video (used: dusk cliff, storm rooftop, foggy forest, 3am apartment, moonlit bedroom).
- Bubble on ~3 of 5 videos (protection topics). Shaytan only as embers. Never show the Prophet ﷺ, companions, narrators, angels.
- Dua Arabic is NOT in the Quran dataset: it comes from `src/data/duas.json`, extracted as exact substrings from the Hisn al-Muslim
  dataset (npm package "azkar", azkars.json). sunnah.com and GitHub CDNs are blocked here. Never type dua Arabic by hand.
- Owner approved ~700-750 credits per video for this format (Dec 3). Narration: neutral (no delivery tags, see Narration), light silence trim, NO speed-up.
  The voice reads the English meaning; Arabic + transliteration are on screen (avoids AI mispronouncing Arabic).
- Caption (playbook): `<hook> <emoji>` / `Know what you're saying. Download SuraLink, link in bio.` / `#quran #muslimamerica #americanmuslim`
- Dec 3 batch 2026-12-03 - 1..5: DuaForgive (Sayyid al-Istighfar, Bukhari 6306), DuaHarm (Bismillahil-ladhi, Abu Dawud/Tirmidhi),
  DuaShaytan (100x tahlil, Bukhari 3293), DuaAnxiety (hamm & hazan, Bukhari 6369), DuaSleep (aslamtu nafsi, Bukhari 247).
- Dec 4 batch 2026-12-04 - 1..3 (neutral narration, configs `src/stories11/duas2.tsx`, worlds `src/stories11/worlds2.tsx`):
  DuaLeave (leaving the house, Abu Dawud 5095/Tirmidhi 3426, morning street + bubble), DuaDebt (debt like a mountain, Tirmidhi 3563,
  bill mountain melting), DuaKarb (dua of distress, Bukhari 6346/Muslim 2730, low cloud ceiling lifting). Worlds used so far also:
  front-door street, bill mountain, cloud-ceiling valley. "Ya Muqallibal-qulub" is NOT in the azkar dataset (can't use it).
  Mark fixes in duas2.tsx (documented): doubled fatha in "وَلَاَ", and "بِفَضْلِكِ" -> "بِفَضْلِكَ" (dataset vowel slip).

- Dec 6 batch 2026-12-06 - 1..5 (configs `src/stories11/duas3.tsx`, worlds `src/stories11/worlds3.tsx`, built on the Dec 5 rule):
  DuaAnger (kettle boiling over, Bukhari 3282/Muslim 2610), DuaRain (city storm -> green + rainbow, Bukhari 1032 + 846),
  DuaFire (Hasbunallah, towering fire turning cool around a soft light, Bukhari 4563; 3:173 + 21:69), DuaSick (hospital room,
  ruqyah "adhhibil-ba's", Bukhari 5743/Muslim 2191, guardrail), DuaCar (night highway lights switching on, Abu Dawud 2602/
  Tirmidhi 3446; 43:13-14). "Bad dream" is only an instruction in the dataset (no dua text). Renders: run detached (nohup)
  so a Monitor expiry can't kill them.

- Dec 6 batch 2 2026-12-06 - 6..10 (configs `src/stories11/duas4.tsx`, worlds `src/stories11/worlds4.tsx`), owner: "add more
  visuals in the hook": DuaWake (giant ringing alarm clock -> sunrise, Bukhari 6312; 6:60), DuaWind (windstorm, debris -> breeze,
  Muslim 899; 30:46), DuaEat (steaming plate -> empty plate, wheat field lights up, Abu Dawud 4023/Tirmidhi 3458; 2:172),
  DuaFear (monster shadows on a moonlit wall shrink back into toys, Abu Dawud 3893/Tirmidhi 3528; 23:97), DuaMost (2:201 from
  ayat.json, Anas, Bukhari 6389/Muslim 2690: Jannah gate / this world / the Fire, a shield seals the Fire; 2:186).
  HOOK PUNCH technique: `hookCam(t, focusX, focusY)` in worlds4.tsx opens at zoom 2.4 on the topic object (also the loop frame),
  punches out to ~1.12 at 0.45-0.95 s with a decaying shake, plus hook-only motion (ringing lines, debris, steam, lunging shadows)
  and config `sfx` impact at 0 + whoosh at 0.5. Keep the frame-0 close-up legible (Fear needed a moonlit wall patch behind the
  dark silhouettes). Run stills one at a time (10 parallel `remotion still` calls stalled).

- Dec 7 batch 2026-12-07 - 1..5 (configs `src/stories11/duas5.tsx`, worlds `src/stories11/worlds5.tsx`, same hook punch):
  DuaExam (before an exam/big talk, Musa's dua 20:25-28 from ayat.json, giant exam paper ticks fill, knot unties; 94:6),
  DuaParents (17:24 from ayat.json + Muslim 2551; elderly parents close-up, calendar pages flying; 17:23), DuaThunder (Hisn
  al-Muslim, 'Abdullah ibn az-Zubayr's practice, Muwatta Malik: giant bolt -> gold tasbih ripples -> stars; 13:13), DuaMasjid
  ("2 DUAS", Muslim 713, carved doors open -> golden street outside; 72:18), DuaFamily (25:74 + proof 25:63; dollhouse of lonely
  screens -> everyone at one table; 30:21). Narration NOT trimmed this time so the ElevenLabs word timings (returned by
  creative_get_flow_run_status) are exact and no transcription is needed. Faceless `Person` figure helper in worlds5.tsx.

- Dec 8 batch 2026-12-08 - 1..3 (configs `src/stories11/duas6.tsx`, worlds `src/stories11/worlds6.tsx`), owner: best were
  DuaDebt + DuaExam, make more like them: DuaHard ("Allahumma la sahla", Anas, Sahih Ibn Hibban; rock wall splits -> golden road;
  65:4), DuaPeople ("Allahumma inna naj'aluka fi nuhurihim", Abu Dawud 1537; giant dark figure behind a desk shrinks, rim-lit so
  frame 0 reads; 65:3), DuaLoss (inna lillah + "ajurni fi musibati", Umm Salamah, Muslim 918; snapped tree -> sprout -> fruit tree; 2:157).

- Dec 9 batch 2026-12-09 - 1..3 (configs `src/stories11/duas7.tsx`, worlds `src/stories11/worlds7.tsx`, same recipe):
  DuaFocus (mind wandering in salah, Khinzab, Muslim 2203; thought bubbles swirling over a prayer mat pop, embers blown away; 23:2),
  DuaPain (hand on the pain, Bismillah x3 + a'udhu billahi wa qudratihi x7, Muslim 2202; red throbbing back close-up -> calm, guardrail; 26:80),
  DuaJob (when you need a job, "ilman nafi'an wa rizqan tayyiban", Umm Salamah, Ibn Majah 925; tower of rejection letters parts on a doorway,
  sheets fly off as paper birds; 51:22). Hisn Ids 1743, 3239, 992. Narration ~1,864 credits for the 3.

- SOUND (owner, Dec 10): from now on NO sound effects in the hook (no impact/whoosh PUNCH cues) and barely any sfx anywhere:
  the narration carries the video. Next dua video: set `quiet: true` in the config (DuaVideo then plays no default
  cues) and no `PUNCH`. Existing videos stay as they are.

- Dec 11 batch 2026-12-11 - 1..3 (configs `src/stories11/duas8.tsx`, worlds `src/stories11/worlds8.tsx`), first QUIET batch
  (`quiet: true` in DuaConfig = zero sfx, narration only): DuaSleepless (turning over at night, Aisha, an-Nasa'i al-Kubra; huge
  3:12 clock + glowing phone -> phone off, stars, still blanket; 13:28), DuaMajlis (kaffarat al-majlis, Tirmidhi 3433; storm of
  gossip speech bubbles over a cafe table -> grey -> gold specks, guardrail "make it right"; 50:18), DuaDoubt (waswasa "who created
  your Lord?", "amantu billahi wa rusulih", Muslim 134 + "clear faith" Muslim 132; giant question marks crumble to embers; 57:3).
  Hisn Ids 3751, 3361, 2227. Narration 969 credits for the 3 (ElevenLabs pricing dropped to ~300/video).

- Dec 11 batch 2 2026-12-11 - 4..6 (configs `src/stories11/duas9.tsx`, worlds `src/stories11/worlds9.tsx`, all quiet), owner's
  WESTERN PLAYBOOK (`docs/western-audience-playbook.md`): "[US situation]? Say this before you [action]", US settings/UI, a small
  subtle US flag in the background, American English, post 7-9 PM ET. Owner: per 3 videos, 2 US-framed + 1 regular.
  DuaGreenCard (green card approved? "alhamdulillahil-ladhi bi ni'matihi tatimmus-salihat", Aisha, Ibn Majah 3803; Notice of Action
  letter + APPROVED stamp on a suburban porch; 14:7), DuaLaidOff (laid off today? "alhamdulillahi 'ala kulli hal", same hadith; HR
  email, red badge reader -> green, resume; 2:155), DuaClothes (new clothes, Abu Dawud 4020/Tirmidhi 1767; new jacket with price tag;
  7:26). Hisn Ids 887, 2410. Narration ~813 credits. Keep phone ayah ranges short (2-4 words) or the Arabic overflows the phone.

- Dec 12 batch 2026-12-13 - 1..3 (rendered past midnight; configs `src/stories11/duas10.tsx`, worlds `src/stories11/worlds10.tsx`, quiet, 2 US + 1 regular):
  DuaMoveIn (new apartment? "a'udhu bi kalimatillahit-tammat", Khawlah bint Hakim, Muslim 2708; giant key with APT 4B tag, moving
  boxes, gold dome + dark corners fade; 12:64), DuaFlight (flying home for the holidays? travel dua part, Ibn Umar, Muslim 1342;
  boarding pass DELAYED + departures board, route folds shorter; 2:185), DuaAdhan (right after the adhan, Jabir, Bukhari 614; minaret
  at dusk, call rings -> gold rings per line + light column; 17:79). Hisn Ids 2900, 1108, 2667. Narration ~886 credits.
  hookCam is fixed at zoom 2.4 (~150 stage px wide): the frame-0 topic object must fit that width and sit below the title.

- Dec 13 batch 2026-12-13 - 4..6 (configs `src/stories11/duas11.tsx`, worlds `src/stories11/worlds11.tsx`, quiet, 2 US + 1 regular):
  DuaWedding (wedding this weekend? "barakallahu lak...", Abu Hurayrah, Abu Dawud 2130/Tirmidhi 1091; giant invitation card, banquet
  hall, gold rings lock over the cake; 2:187), DuaSneeze (sneeze at work? the Muslim "bless you", Bukhari 6224; tissue box + ACHOO!
  burst, three gold speech bubbles; 1:2), DuaKids (protect your kids, "u'idhukuma bi kalimatillahit-tammah", Ibn Abbas, Bukhari 3371;
  two beds under a gold dome, dark wisps fade; 113:1). Hisn Ids 101, 948, 2438. Narration ~810 credits.
  New container note: the azkar dataset is fetched with `npm pack azkar` into the scratchpad (not in git).

- Dec 14 batch 2026-12-14 - 1..3 (configs `src/stories11/duas12.tsx`, worlds `src/stories11/worlds12.tsx`, quiet, 2 US + 1 regular):
  DuaThanks (coworker covered your shift? "jazakallahu khayran", Usamah ibn Zayd, Tirmidhi 2035; break room sticky note "Covered your
  Sat shift!", schedule slot turns gold; 55:60), DuaVisit (hospital visit? "la ba'sa tahurun in sha Allah", Ibn Abbas, Bukhari 3616;
  heart monitor 96 -> 72, VISITOR badge, sunrise; 94:5), DuaWudu (after wudu the 8 gates open, Umar, Muslim 234; dripping tap, 8 arched
  gates light per line; 2:222). Hisn Ids 2361, 2993 + the after-wudu category (match by category + text: Ids repeat across dicts).
  Narration ~837 credits.

- MORE VISUALS + TRIPLE HOOK (owner, Dec 15). Best video so far: DuaPain ("when your body hurts", Dec 9). Owner wants a LOT more
  visuals from now on, and gave two references: the playbook PDF again (same 8 beats, respect rules) and "Hook Method.zip" in Drive
  (a screen recording of kallawaymarketing's "Triple Hook Method": Context -> Lean -> Snapback; download with curl from
  drive.usercontent.google.com since the Drive connector caps at 10 MB).
  The method: (1) CONTEXT at once: say it, SHOW it and WRITE it, all three aligned in the first line; every second of delayed
  context raises the skip rate. (2) LEAN: open a curiosity loop toward one thing (show proof / show something surprising).
  (3) SNAPBACK: turn the other way. In his video almost every phrase gets its own visual (cutaway, diagram, insert, zoom).
  Why DuaPain won: a body the viewer recognises in pain, red throbbing on frame 0, a physical action they can copy right now
  (hand on the pain), and the same image healing line by line.
  Rules from now on:
  - A NEW VISUAL EVERY ~2 s, tied to the phrase being spoken (insert, cutaway, zoom to a detail, object reacting); no beat sits on
    a static wide shot. Lean: each pain is SHOWN as its own quick insert (not just a chip). Proof: empty scene but with moving detail
    (camera push, light, the topic object). Apply: show the action being done (hand placement, the moment, the place).
  - Pick topics with a visible physical state that changes (pain -> calm, mess -> order), ideally one the viewer can act on.
  - Respect rules unchanged: no Prophet/companions/narrators/angels, no faces, Shaytan only as embers, sources on screen.

- Dec 16 batch 2026-12-16 - 1..3, FIRST MORE-VISUALS BATCH (configs `src/stories11/duas13.tsx`, worlds + inserts
  `src/stories11/worlds13.tsx`, quiet, 2 US + 1 regular). New `inserts: [start, end, scene][]` in DuaConfig: timed full-screen
  cutaways (punch-in + flash via `Cut` in playbook.tsx) under the text overlays, one per spoken phrase (8-13 per video); lean chips
  drop to top 1400 when a video has inserts so the cutaway subject stays visible. Keep insert subjects in stage y ~240-420.
  DuaCrash (crash on the highway? dua on seeing someone afflicted, Abu Hurayrah, Tirmidhi 3432; car tipped on its side, police
  strobes, I-95 sign; gold dome over the viewer's car; "say it quietly"; 9:51), DuaMall (walking into the mall? market dua, Umar,
  Tirmidhi 3428, a million good deeds; mall doors + SALE banners, GOOD DEEDS board counts to 1,000,000 by line; 62:10), DuaTired
  ("1 DHIKR": too tired? 33/33/34 before sleep, Ali, Bukhari 3705, "better than a servant"; battery at 3% fills a third per line;
  hand mill, tasbih, count-up inserts; 78:9). Hisn Ids 3711, 1599, 747. Narration ~1,126 credits (mall/tired ran ~55 s).
  hookCam frame 0: objects above ~stage fy-40 sit under the title (Mall needed focus fy 200 so the "50% OFF" sign clears it).

- Dec 16 batch 2 2026-12-16 - 4..6 (configs `src/stories11/duas14.tsx`, worlds + inserts `src/stories11/worlds14.tsx`, quiet,
  more visuals, 2 US + 1 regular; worlds13 helpers are exported and reused): DuaRestroom (using a public restroom? Bismillah +
  "a'udhu bika minal-khubuthi wal-khaba'ith" + ghufranak, Anas, Bukhari 142; hallway RESTROOMS sign, embers by the door, gold veil/
  dome, door opens; 9:108), DuaCarStart (car won't start? don't curse, say Bismillah, Abu Dawud 4982 "like a house / like a fly":
  snowy driveway, ember house swells then shrinks to a speck, sunrise + headlights; 2:286), DuaBedtime ("1 SUNNAH": cup, blow,
  recite Ikhlas/Falaq/Nas, wipe x3, Aisha, Bukhari 5017; cupped glowing hands in a dark bedroom, 3 rings light per line; 39:42).
  Hisn Ids 3703 + 3740, 2728; 112:1/113:1/114:1 Arabic from ayat.json. Narration ~985 credits.

- Dec 18 batch 2026-12-18 - 1..3 (configs `src/stories11/duas15.tsx`, worlds + inserts `src/stories11/worlds15.tsx`, quiet, more
  visuals, 2 US + 1 regular): DuaStorm (flood watch on your phone? "Allahumma hawalayna wa la 'alayna...", Anas, Bukhari 1014; NWS
  alert phone, street flooding, the cloud splits off the houses and rains on the hills/valleys/trees per line, "TURN AROUND DON'T
  DROWN" sign; 42:28), DuaForgot (forgot Bismillah? "Bismillahi fi awwalihi wa akhirih", Aisha, Abu Dawud 3767/Tirmidhi 1858;
  drive-thru burger with 3 bites gone (SVG mask), START..END meal bar fills gold; 7:31), DuaTreasure ("1 SENTENCE": la hawla wa la
  quwwata illa billah = a treasure of Paradise, Abu Musa, Bukhari 6384; vault chest opens, box tower lifts off a stooped figure; 18:39).
  Hisn Ids 2412, 3503, 1325. Narration ~1,053 credits. ElevenLabs returned no word timings for the storm take (re-polls didn't help):
  used `ffmpeg silencedetect` (noise=-35dB:d=0.18) pauses mapped to the known sentences instead. faster-whisper isn't installed here.
  DuaTitle `kind` can be any label ("1 SUNNAH", "1 SENTENCE"). World components never get mode 'proof' (proof uses EmptyMasjid).

- Dec 19 batch 2026-12-19 - 1..3 (configs `src/stories11/duas16.tsx`, worlds + inserts `src/stories11/worlds16.tsx`, quiet, more
  visuals, 2 US + 1 regular): DuaAirport (dropping someone at the airport? "astawdi'ullaha dinak wa amanatak wa khawatima 'amalik",
  Ibn Umar, Abu Dawud 2600/Tirmidhi 3443; DEPARTURES curb, suitcase tags FAITH/TRUST/LAST DEEDS light per line, gold dome, plane on a
  gold trail; 11:57), DuaLoan (paying back a friend? "barakallahu laka fi ahlika wa malik, innama jaza'us-salafil-hamdu wal-ada'",
  Abdullah ibn Abi Rabi'ah, an-Nasa'i 4683; $400 payment phone, RENT DUE note, house + coins glow, THANKS/REPAID; 5:1), DuaScale
  ("2 PHRASES": subhanallahi wa bihamdihi, subhanallahil-'azim, Abu Hurayrah, Bukhari 6406; gold balance scale tips per line; 101:6).
  Hisn Ids 2375, 750 (fully vowelled copy) + 1680, 3378. Narration ~952 credits. Hide background signs in hook mode when they
  would sit under the title. `scripts/ayat-keys.txt` is ONE line: append keys to it, don't sed every line.

- Dec 21 batch 2026-12-21 - 1..3 (configs `src/stories11/duas17.tsx`, worlds + inserts `src/stories11/worlds17.tsx`, quiet, more
  visuals, 2 US + 1 regular): DuaPraise (got praised at work? Abu Bakr's "Allahumma la tu'akhidhni bima yaqulun...", al-Bukhari,
  al-Adab al-Mufrad 761; PERFORMANCE REVIEW card with 5 stars, praise bubbles grey out, dark smudge fades, gold outline; EGO meter;
  53:32), DuaLove ("1 REPLY": someone says "I love you for the sake of Allah"? "ahabbakal-ladhi ahbabtani lah", Anas, Abu Dawud 5125;
  phone chat outside a suburban masjid after Jummah, gold reply bubble, gold thread between two friends; proof inserts are words only:
  HAVE YOU TOLD HIM? / NO / TELL HIM; 19:96), DuaHayy (life feels out of control? "Ya Hayyu ya Qayyum, birahmatika astaghith...",
  taught to Fatimah, Anas, an-Nasa'i al-Kubra / al-Hakim; bill/house/briefcase/scribble whirling around a figure settle onto a shelf
  per line; 2:255). Hisn Ids 3965, 3303, 1443. Mark fixes (programmatic, documented in duas17.tsx): extra shadda on the dha of
  "yazunnun" removed; Id 1443 lacks vowels on qaf/hamza/alif (added) and has tatweel (removed). Narration ~1,015 credits.
  DuaTitle subs over ~28 characters wrap to two lines and hit the frame-0 object: keep subs short.

- CINE LOOK (owner, Dec 22: "more shadows, more contrast, better lighting, much nicer"): 5 s preview sent, `CinePreview` in
  `src/cine/` (APPROVED Dec 22: "Use the new look": every new video uses it). Real 3D sets in three.js instead of flat SVG:
  `engine.tsx` (`Shot3D` + `build()` returning scene/camera/update(t); HDR, bloom, ACES exposure, film grade), `kit.ts` (faceless
  limbs, bills, house, briefcase, clock, phone, spot/gobo lights, dust), `preview.tsx` (bedroom, desk, phone call shots).
  Light recipe: one warm key + cold moonlight through a blinds gobo + cold rim, low fill, env ~0.06. Whites blow out fast: key ~17.
  Stills: `node scripts/stills.mjs <Id> <outDir> <scale> <frames...>`. Render ONLY with `scripts/render-cine.sh` (one tab per browser;
  multi-tab renders scrambled 110 of 315 frames) and look at frames before sending. Speed ~1 frame/s, so ~45 min per 45 s video.

- Dec 22 batch, FIRST FULL CINE BATCH (2 US + 1 regular), all three rendered, checked and sent Dec 22. `src/cine/video.tsx` = assembly (shots, words, proof, lines, cta; soft type),
  `masjid.ts` = shared empty-masjid proof shot, `kit.ts` also has figure/car/signs/lightSheet. Phrases in `src/cine/scripts.json`,
  phrase times in `src/cine/timings.json` (`"estimated": true` = placeholder from `scripts/est-timings.py`; replace with real word timings,
  then set `ready: true` in the config). Compositions: CineWalk (walking to your car alone? "Allahumma-hfazni min bayni yadayya...",
  Ibn Umar, Abu Dawud 5074; garage, gold walls light per side; 13:11), CineIstikhara (two job offers? key lines of istikharah, Jabir,
  Bukhari 6382; two doors, one turns gold, one closes; 3:159), CineFoam ("1 DHIKR": subhanallahi wa bihamdihi x100, Abu Hurayrah,
  Bukhari 6405/Muslim 2691; shader sea, foam clears to dawn; "major sins: repent too"; 39:53). Hisn Ids 1089, 1628, 1024.
  Narration ~1,100 credits for the 3. ElevenLabs refused every run for ~90 min ("Query rejected by admin query settings", their side) and then
  worked: create the flow, check the node is still "not_run", and retry later with generations_count 1. The istikhara take came back without
  word timings: silencedetect pauses (-35dB, d=0.18) mapped 1:1 to the 22 phrases. Hook floors with a wet clearcoat blow out white under
  the lamps: keep the hook floor dry. After each render run `python3 scripts/check-frames.py <mp4>` (scrambled frames, one-frame blips,
  strobing) and look at whatever it flags. Metal glints used to flash a white blob for one frame: `engine.tsx` now caps pixels before bloom.
  Then `scripts/finish-cine.sh <master> <out.mp4> [bad frames]` makes the upload copy (~40 MB; swaps single broken frames for the one before).
  Known: the masjid proof shot (`masjid.ts`) breaks its carpet on the shot's frame 116 every time, so pass (shot start frame + 116).
  Never strobe a light more than 2 times a second, and give it soft edges (`flick` in walk.tsx).

- WHAT MAKES A DUA VIDEO WIN (owner, Dec 5): best were DuaDebt ("debt as big as a mountain"), DuaSleep ("before you sleep")
  and DuaKarb ("when things get heavy"). Why: the HOOK VISUAL literally shows the dua's topic, big and on frame 0 (a mountain of
  bills, a bed at night, a cloud ceiling pressing down), so viewers get the context instantly; the title, the visual and the
  narration all say the same thing and push it forward together. Every new dua: pick a topic people instantly recognise, open on
  one huge literal image of it, and keep that same image transforming as each line is taught (mountain melts, ceiling lifts).

- OWNER, Dec 24: "a little bit faster paced" + "make the hook more engaging, especially with the character/avatar itself". Now the DEFAULT:
  - PACE: narration sped up 1.12x with ffmpeg `atempo` (pitch kept) from the untouched ElevenLabs take, `timings.json` divided by the same factor.
    No shot over about 3 s: split long lines with `k.mid(i, 0.5)` (new camera angle, same scene) and split the masjid proof shot with extra shots
    inside the proof window (the card stays up).
  - HOOK = 2 shots (0 and `k.s(1)`), and the faceless avatar is front and centre DOING something from frame 0: driving with the family cheering,
    bouncing a knee inside a giant loading ring, bringing the platter to you, reaching for the phone then pulling back, running as lanterns die.
  - `src/cine/sets.ts` `avatar(top, {kufi, pants})` -> `{g, tor, head, pose(p)}`: give hip, body rotation, 2 hand + 2 foot targets, elbows and knees are solved.
    `runPose(phase)` = run cycle. Keep the head below the title (top ~35%), and lamps well away from the white kufi (it blows out).
  - `sets.ts` also has skyDome, livePhone, ledClock, seated, bubble, steam, pines, pill, say. `stills.mjs` = one bundle, 3 browsers, fails on any bad frame.
  - One bad shot in a finished master: re-render only its frames and swap them in with `scripts/splice-cine.sh` (cuts by frame number; an `overlay` by time
    drops every other frame). In `hills`, tie the camera height to the terrain or a near hill sweeps over the car: check side shots across ALL their frames.
  - Flicker trap: a strong light behind a window makes the frame and curtain edges glow on and off every few frames. Use an unlit (MeshBasic) frame, a matte
    reveal, and keep curtains clear of the opening (`awake.tsx`). A run of small one-frame blips from check-frames.py is the sign: zoom in on it.
- Dec 24 batch (3 US + 2 regular): `hills` (takbir uphill / tasbih downhill, Bukhari 2993), `body` (Allahumma 'afini fi badani, Abu Dawud 5090),
  `host` (dua for the host, Muslim 2042), `awake` (waking at night, Bukhari 1154, wording Ibn Majah 3878), `steady` (a'inni 'ala dhikrika, Abu Dawud 1522).

- Batch for Dec 25 (3 US + 2 regular): `snow` (opening dua "ba'id bayni", Bukhari 744), `enter` (Bismillahi walajna, Abu Dawud 5096 + Muslim 2018),
  `friday` (salawat, Muslim 408 + Abu Dawud 1047), `trapped` (dua of Yunus, Tirmidhi 3505 + 21:87, no figure for Yunus: only a whale with a light in it),
  `grave` (salam to the graves, Muslim 975). Phone ayat: 11:114, 24:61, 33:56, 21:88, 59:10.
- `src/cine/stage.ts` = shared set helpers for new videos: `stage`, `flat`, `sunLight`, `fall` (snow/rain/embers), `beamPlane` (soft light shaft; do not use open cones,
  their edges show), `houseFront` (US house + flag), `grocery`, `notes` (sticky notes with ticks), `wood`, `plaster`, `label`.
- Lights held in the hands: keep orbs at chest height and small, or the bloom hides the head. Additive "glow sheets" in a doorway wash the whole shot milky above ~0.2 opacity.

- Batch for Dec 27 (3 US + 2 regular): `canceled`, `monday`, `dog` (barking at night, Abu Dawud 5103), `seven` (between the two sujood, Abu Dawud 850 + Tirmidhi 284 + Ibn Majah 898),
  `boy` (Allahumma-kfinihim bima shi't, Muslim 3005; the boy and the men are never drawn: only torches, falling gear, an empty boat). Phone ayat for the last two: 23:118, 2:137.
- `src/cine/world.ts` = shared props: `screen` / `sheet` (live canvas, emissive / paper), `orb`, poses `SUJOOD` `SIT` `STAND()` `DUA()` + `lerpPose`, `beast('dog'|'donkey')`, `rooster`,
  `chess`, `wisps`, `bedSet`, `suitcase`, `airliner`, `tag`. Dark glossy props vanish on a dark set: put a big `glowSprite` behind them (`boy.tsx`).
  See-through figure ("ghost"): draw a depth-only copy first, or the joints show as overlapping circles (`seven.tsx`).

- OWNER, Dec 27: "a little more faster paced, more lighting, contrast, grain, brightness, avatar more animated, pay attention to the little things". Now the DEFAULT:
  - PACE: narration sped up 1.2x (was 1.12x), 18-20 shots in ~38 s, hook shots 1.2-1.8 s, no shot over ~2.8 s.
  - LOOK (`engine.tsx` Look): `grain` (default 0.052, layered, stronger in the mids), `lift` (opens the shadows), saturation 1.16. Daytime sets, bright saturated walls,
    one strong coloured top per avatar. Exposure ~0.92 outdoors, ~1.05 indoors, 1.1-1.35 night.
  - `src/cine/day.ts` = bright shared sets and props: `sunny` (sunlit room), `country` (day/gold/dusk/night, grass/sand), `vehicle('suv'|'truck')`, `tree`, `palm` (bend/droop),
    `rock`, `sheep`, `well`, `bag`, `asphalt`, `words` (matte 3D lettering), `halo`. Curved surfaces, no visible facets.
  - AVATAR (`sets.ts`): poses take `grip` (0 open .. 1 fist per hand), `open` (palms up for dua), `flat` (hands on a surface); `clock.t` adds breathing and weight shift by itself.
    `spring` (overshoot) and `wob` (decaying shake) in `world.ts` make moves snap. `pointer(col)` = big hand that taps phones: `to(tip, dir)`. `bust()` for people in car windows.
  - LITTLE THINGS checklist, on stills at start/middle/end of every shot: words behind a hand, prop or caption; anything cropped at the edge (frame is only ~1.9 m wide at 5 m);
    crown/prop hidden behind the lesson card (top 40%); caption (y ~72%) covering the key prop; a point light too close to a surface (white patch); glowing planes brighter than ~1 wash out
    the avatar standing in front (use a gold gradient texture); an object the camera flies through; hanging lamps lined up into one blob.
- RENDER QUEUE LIMIT: a background command is killed after 2 h at most, and that includes time spent waiting. Queue at most 3 videos (~35 min each) and start the queue only when the
  previous one is done. If one is killed while encoding, the finished JPEGs are still in `/tmp/tmp.*/all`: re-encode from there instead of rendering again.
- Batch for Dec 28 (3 US + 2 regular): `goodbye` (dua for a traveler, Tirmidhi 3444), `restart` (17:80, Tirmidhi 3139), `eye` (barakah instead of the evil eye, Ibn Majah 3509),
  `empty` (Musa's dua 28:24: only the desert, well, flock and shade, he is never drawn), `sins` (Allahumma-ghfir li dhanbi kullah, Muslim 483; sins are stones). Phone ayat: 2:197, 29:69, 113:5, 35:15, 4:110.

- OWNER, Dec 28: "you remade the same videos last time, make sure you make NEW videos". The files were new, but topics overlapped and every one used the same recipe. So, every batch:
  - 5 topics NOT in the batch lists above (check them all first), and 5 different worlds, times of day, main colours and characters. Do not reuse shots, sets or hooks from the last batches.
  - Vary the FORMAT, not only the topic. Avoid the worn recipe: "say this" + dua line by line, house front, masjid, bedroom at night, orbs in the hands.
    The Dec 29 batch uses: one everyday thing -> one hadith shown as a small story -> one ayah in 2-3 pieces -> three things to do today.
  - One visual idea carries the whole video (a ladder of islands, a pot of soup, a loose camel, 100 lanterns, a tiny tree at the end of the world).
- Batch for Dec 29 (3 US + 2 regular): `feed` (look at who has less, Muslim 2963 + 20:131, floating islands), `soup` (add water, neighbors, Muslim 2625 + 4:36, snowy apartment block),
  `tie` (tie your camel, Tirmidhi 2517 + 3:159, coffee shop lot), `mercy` (one part of a hundred, Muslim 2752 + 7:156, 100 lanterns), `plant` (the Hour and the palm shoot,
  Al-Adab Al-Mufrad 479 + 99:7, red sky). Phone ayat: 20:131, 76:9, 3:159, 39:53, 55:60.
- `src/cine/acts.ts` = shared pieces from that batch: `rig` (key/fill/rim that models a figure in any set), `shake`, `island`, `ladder`, `cottage`, `camel`, `horse`, `bird`, `chick`, `nest`, `cord` + `sagTo` (rope),
  `lanterns(n)`, `crack` / `redSky` / `cracked`, `shoot`, `mushaf` (closed cover, no text), `aptDoor`, `corridor`, `kitchen`, `pot`, `bowl`, `cup`, `stream`, `post`, `X`,
  `toLocal(figure, worldPoint)` (aim a turned figure's hand at a prop: use it for every held object).
- `avatar` options: `beanie`, `puff` (puffer jacket), `hoodie`, `scarf` + `robe`. A held prop must sit below y ~1.45 or it hides the head.
- `CineConfig`: `lessonHead` (text above the ayah instead of "LINE n"), `ctaShot` + `ctaCol` (ending phone over a live 3D set). The phone `range` must hold every Arabic word the English
  quote covers: check the negation ("do not despair" needs the word before the verb).

- OWNER, Dec 29: "bring down the narrator's emotion a little bit more" + a list of top dua videos (20 entries, 15 different duas). Now the DEFAULT narration:
  - `eleven_v4`, Christopher, text starts with the single tag `[deadpan]`, `{"voice_settings": {"stability": 1.0}}`, one take. `[calm, matter of fact]` was not flatter.
  - Then compress the pitch range around the median with k = 0.72 (pitch kept, words kept) and speed up 1.15x; divide `timings.json` by the same factor.
    Measured pitch spread: 3.4-3.9 semitones (last batch 5.0-5.8), so it is audibly plainer without sounding robotic.
  - This replaces the "no delivery tags" rule above for this one tag only. Lines stay plain statements.
- The list's winning layout (40-60 s): hook with a small "1 DUA" tag over a big title -> relatable problem with label chips -> "The Prophet ﷺ said" + quote card with reference ->
  the dua line by line (Arabic, transliteration, English, counter "1/4") -> when to say it with green ticks -> CTA. The list has 15 different duas; with this batch only the study dua (Allahumma-nfa'ni bima 'allamtani, Ibn Majah 251, 3 entries, 710K views at best) is still to do.
- Batch for Dec 30 (3 US + 2 regular): `newcar` (car dealership, yellow SUV), `good` (when life is good, sandcastle and wave), `badday` (personal rain cloud in a sunny city),
  `health` (worst diseases, Abu Dawud 1554, microscope world), `outweigh` (four phrases, Muslim 2726, playground seesaw; phone 18:109).
  Juwayriyah is an empty mat with moving window light; "heavy as His Throne" is only a night sky, the Throne is never drawn.
  Notes: the bad-day hadith's reference follows the owner's file and its grade was not confirmed online, its Arabic has no vowel marks; the car dua was first taught for a camel.
- Batch for Dec 31 (3 US + 2 regular, all from the owner's list): `study` (college finals, autumn campus + library, US), `noharm` (candy-coloured Main Street where pianos and safes miss, Tirmidhi 3388),
  `mykids` (cherry blossom bus stop, mom + kids, Bukhari 3371, US), `tonight` (camping night, "your last words", Bukhari 247, six short dua cards), `enemy` (downtown wall shadows, stone rampart, Abu Dawud 1537, US).
  Rules kept: the Prophet and his grandsons are never drawn (palms, sandals, tents); the stone wall is an object, never a picture of Allah; people who threaten are only flat shadows.
  Notes: the study dua (Ibn Majah 251) has a disputed grade, so only its core words are used and nothing calls it "authentic". Proof cards quote the English text of the hadith dataset word for word (cut with "…").
- Batch for Jan 1 2027 (3 US + 2 regular), the last five of the owner's list: `bills` (debt like a mountain, Tirmidhi 3563, snowy alps + paper mountain, orange puffer, US),
  `trip` (before you travel, Muslim 1342, red-rock desert + teal streamliner train, green hoodie, US), `hired` (when you need a job, Quran 28:24, glass tower + down escalator, blue suit, US),
  `against` (when everyone is against you, Muslim 3005, school gym dodgeball / tug of war / pop-up book, red hoodie), `sides` (all six sides, Abu Dawud 5074, underwater shark cage, orange diver).
  EVERY dua on the owner's list now has a new-look video: ask for (or pick) new duas next time, and never reuse these five worlds.
  Rules kept: Musa, the two women, the boy, the king and his men are never drawn (staff + bundle + closed gate, a flock, an empty crown, a pop-up book with wooden pegs where the boy is only a small glow);
  words like "HE WAS OFFERED WORK" never sit over the avatar, so nobody can read the avatar as a prophet. Sharks and fish have no eyes.
- Batch for Jan 2 2027 (3 US + 2 regular). The owner asked for "the rest of the top 20" but none were left, so these are five NEW duas in the same layout:
  `garden` (Paradise asks for you, Tirmidhi 2572, rose garden + emerald door + three numbered lamps, woman in purple), `heart` (low iman, Tirmidhi 3522 + Ibn Majah 88, heart-shaped balloon over lavender,
  feather in the desert, coral sweater), `missed` (missed prayers, Quran 14:40, hill street with a cable car per prayer, yellow sweater + teal beanie, US), `apart` (everything falling apart, Muslim 2720,
  farmhouse in sunflowers rebuilt line by line, teal sweater, US), `grudge` (Quran 59:10, neon bowling alley, grudge ball on a chain, lime hoodie, US). Never reuse these five worlds.
  Rules kept: Ibrahim is never drawn (empty valley, low stones); the "two fingers" wording is never said or shown; Paradise is only a closed door; "HE KNEW WHERE TO START" sits over an empty porch.
  ElevenLabs credits ran out (reset ~Jan 10 2027). `grudge` = one short new take + matching lines cut from `against`, `missed`, `heart` and `plant` (all Christopher, flat, 1.15x):
  see `scripts/splice-narration-example.py` (cuts at the quietest point near each word edge, matches loudness). Estimate the credits for the whole batch BEFORE recording the first take.
- Batch for Jan 3 2027 (3 US + 2 regular), five more NEW well-known duas (the owner's list is used up), same layout:
  `slip` (when you mess up, Quran 7:23 + 2:37, pastel laundromat, ink stain that only leaves when the dua is accepted, white hoodie), `heavy` (too much to carry, Quran 2:286, brownstone street and moving boxes, cobalt hoodie, US),
  `enough` (nothing is ever enough, Muslim 2722, big-box store and four jars, tomato sweater, US), `quit` (feel like quitting, Quran 7:126 + 7:120-121, ocean marathon with a bucket of water, purple sweater, US),
  `alone` (Quran 21:89 + 19:4, rock in the sea, lighthouse, aurora, lantern, yellow hoodie). Never reuse these five worlds.
  Rules kept: Adam and his wife = two lines of footprints on empty sand (never a garden); the magicians = ropes and staffs on sand, Pharaoh = an empty throne; Zakariya = an empty niche, a lamp, a staff, two pairs of sandals. Shoes never stand on a prayer rug.
  Credits were available again on Jan 2 (about 40,000 left after this batch). One take came back with no word timings: phrase starts were read from the silence gaps.
  `acts.ts` gained `flagOn(width, glow)`: a waving US flag to hang on any pole.
- LABELS AND PAPER near the key light blow out: colour them `#b8b09c`-`#d8d0c0`, never `#fff`; exposure ~0.78-0.84, bloom ~0.17, contrast 0.5 for daytime sets.
  Hook with something overhead: camera further back and lookAt y ~1.6-1.72 so it shows under the title. Lesson card covers the top ~39%. A held prop must be within ~0.55 m of the shoulder.
- `out/` keeps the finished videos; the masters in the scratchpad are ~0.5-1 GB each, so clear the old ones before a batch (a full disk breaks a render).

## THE WINNING FORMAT (owner, Dec 1) - use this for every new video
Owner: Kursi2 ("Ayat al-Kursi is the greatest ayah in the entire Quran... the Prophet ﷺ said it himself") got the MOST views of anything.
Why it worked: calm narrator, hook straight to the point, full context of what is going on. Copy its structure exactly:
  1. Bold claim on frame 1, spoken in the first sentence + glowing space title card (surah name, Arabic, one line).
  2. Snapback: "That's not an opinion. The Prophet ﷺ said it himself." (an authentic hadith backs the claim).
  3. Pain point: "And most people who recite it ... have no idea what it says."
  4. The hadith story with a sourced HadithCard.
  5. Walk through what the ayah/surah actually says, line by line (AyahCards).
  6. Calm close: "Now you know what you're saying." / "Tonight, when you recite it, you'll know exactly what you're saying."
  Narrator: Christopher, neutral delivery (no tags since Dec 4). Template: `src/stories10/Greatest.tsx` (reuses Kursi2's exported scenes).
  Glowing title for any surah: `src/stories10/SpaceTitle.tsx`.
  Made so far: Greatest (Al-Fatiha, Bukhari) 2026-11-30 - 11; Dec 1 batch 2026-12-01 - 1..5: Third (Ikhlas = 1/3 of the Quran, Bukhari),
  Refuge (Falaq & Nas, "never seen the like", Muslim), House (Baqarah, Shaytan flees, Muslim), TenAyat (Kahf first 10 vs Dajjal, Muslim),
  Answered (dua of Yunus, Tirmidhi). Dec 2 batch 2026-12-02 - 1..5: MulkIntercede (Mulk intercedes, Tirmidhi/Abu Dawud),
  Clouds (Baqarah & Al Imran like two clouds, Muslim), SleepSurah (Kafirun before sleep, Abu Dawud/Tirmidhi), Fath (more beloved than
  the world, Bukhari), Grey (Hud and its sisters, Tirmidhi). Dec 4 (2026-12-04 - 4..5): Letters (every letter = 10 rewards, Alif Lam Meem, Tirmidhi 2910; letters sliced from the 2:1 dataset word),
  Stumble (stumbling reader gets two rewards, Bukhari 4937/Muslim 798; Abasa 80:15-16 + 54:17).
  Already used: Kursi greatest ayah, Fatiha greatest surah - pick new hadith-backed claims next time.

## What works (performance notes)
- Best so far: Gog & Magog (loop), Ayat al-Kursi + Shaytan story, Surah Ad-Duha, Surah Abasa, Pharaoh's magicians.
- Winners = one clear story + a twist + something viewers already recite or an end-times mystery.
- Weak: comparison videos (Mary in Bible vs Quran). Don't repeat that format.
- HOOK STYLE (owner, Nov 22): use the ORIGINAL hooks. The fast punch-text/cold-open hooks (Habil, Qarun, Khidr, Cave, PoorA-C, YunusA-C) did NOT work.
  Open on a cream title card on frame 1 (`src/stories6/TitleCard.tsx`): surah name + its Arabic + one tension line, while the
  narrator says the surah name and the tension in the first sentence (e.g. "Surah Ad-Duha...", "They offered the Prophet a deal.").
  Narration processed with atempo 1.1 like the originals. One story, one twist, ayah cards, CTA.
- Hook framework (owner's): Context (what it is, said + shown + written in second 1) -> Lean (shock / pain point / proof) -> Contrarian snapback.
- Nov 23: title-card batches got ~200 views each. Nov 24 HOOK STYLE TEST (5 different stories, 5 hook types, files 2026-11-24 - 1..5):
  1 Cry = question hook, 2 ZakariyaDua = POV hook, 3 Umar = transformation/contrast hook, 4 MaryamFact = "did you know" banner,
  5 WestSunrise = end-times fear hook. Hook text is TikTok-native outline text (`NativeText` in `src/stories7/kit3.tsx`).
  Owner will report which got the most views: make the next batch in that style and record the result here.
- Nov 25 FORMAT TEST (files 2026-11-25 - 1..5), owner said everything is doing badly, so each video is a different format:
  1 Bismillah = word-by-word breakdown (narrated), 2 FourAyat = numbered "save this" list (narrated), 3 Quiz = 3-question quiz with timer
  (silent + nasheed), 4 Texts = text-message story (silent + nasheed), 5 FearNot = aesthetic ayah word-by-word reveal (silent + nasheed).
  Format pieces: `src/stories8/formats.tsx` (QuizCard, Chat, WordReveal). New sfx: pop, tick, ding. Record which format wins.
- Nov 26: same 5 formats again with new content (second data point per format), files 2026-11-26 - 1..5:
  1 Hamd (word breakdown), 2 Duas (save-this list), 3 Quiz2, 4 Texts2, 5 RememberMe (aesthetic ayah).
- Nov 27 (owner: more visuals, curiosity/question hooks, each different), files 2026-11-27 - 1..5, scenes in `src/stories9/kit4.tsx`:
  1 Ant ("why" mystery), 2 Hoopoe (cliffhanger + "what happened next?"), 3 SeaSplit ("what would YOU do?", 3 cuts in 4 s),
  4 Idols (riddle + "pause and guess"), 5 Zamzam ("do you know why?"). Cut every 2-3 s, crowds, parallax, particles, camera punches.
- Nov 28: same curiosity style, files 2026-11-28 - 1..5, scenes in `src/stories9/kit5.tsx`:
  1 Salih (shock reversal), 2 Hud ("have you ever...?"), 3 Hundred (impossible fact, 2:259), 4 FourBirds (curiosity gap, 2:260), 5 Dawud ("what if...?").
- Nov 30: same curiosity style, files 2026-11-30 - 1..5, scenes in `src/stories9/kit6.tsx`:
  1 IsaCradle ("first words" question), 2 Ayyub ("how long could YOU...?"), 3 Badr (number shock), 4 Bilal ("one word"), 5 Thawr (suspense).
- Nov 30 (second batch): curiosity style, files 2026-11-30 - 6..10 (`src/stories9/kit7.tsx`): MusaFire, YusufDream, GardenOwners, Isra, MoonSplitVid.
- ONE version per video with ONE hook. Never make hook variants or A/B/C versions of the same video (owner's rule). The old PoorA/B/C, YunusA/B/C compositions are retired.

## File naming (every video sent to the owner)
Name each rendered video `Surah Stories YYYY-MM-DD - N.mp4`: the date it was made, numbered 1, 2, 3... in the order made that day.
The owner drops these into a folder that an automation posts from to Meta Business Suite, so names must be exact and never repeat.
Only the final video gets a name: never send or save duplicates or alternate versions.

## Captions (every post)
```
<one short hook line> <emoji>

Understand what you recite with SuraLink, link in bio.

#islam #muslim #muslimamerican #americanmuslim
```

## Workflow the owner expects
1. Pitch 5 ideas (story + hook) -> owner picks.
2. Write scripts and show them FIRST -> owner approves.
3. Price narration with `estimate_only` first (stay <= 500 credits), generate it (1 take), process, transcribe, build, render a few still frames to check, then render the full video.
4. Send the video, then a short caption in the format above.
5. Commit and push to the `video-studio` branch.

## Compositions (ids for `remotion render`)
AlFil, GogMagog, Ibrahim, Musa, Kursi, Abasa, Duha, Kahf, Yusuf, Nuh, Maryam, Kawthar, Ikhlas, Kursi2,
Dajjal, Pharaoh, Mulk, Poor, Yunus, PoorA, PoorB, PoorC, YunusA, YunusB, YunusC, Habil, Qarun, Khidr, Cave, Night, Fatiha, Masad, Baqarah, Kafirun, Nasr, Zumar, Sharh, Takathur, Qadr, Cry, ZakariyaDua, Umar, MaryamFact, WestSunrise, Bismillah, FourAyat, Quiz, Texts, FearNot, Hamd, Duas, Quiz2, Texts2, RememberMe, Ant, Hoopoe, SeaSplit, Idols, Zamzam, Salih, Hud, Hundred, FourBirds, Dawud, IsaCradle, Ayyub, Badr, Bilal, Thawr, MusaFire, YusufDream, GardenOwners, Isra, MoonSplitVid, Greatest, Third, Refuge, House, TenAyat, Answered, MulkIntercede, Clouds, SleepSurah, Fath, Grey, DuaForgive, DuaHarm, DuaShaytan, DuaAnxiety, DuaSleep, DuaLeave, DuaDebt, DuaKarb, Letters, Stumble, DuaAnger, DuaRain, DuaFire, DuaSick, DuaCar, DuaWake, DuaWind, DuaEat, DuaFear, DuaMost, DuaExam, DuaParents, DuaThunder, DuaMasjid, DuaFamily, DuaHard, DuaPeople, DuaLoss, DuaFocus, DuaPain, DuaJob, DuaSleepless, DuaMajlis, DuaDoubt, DuaGreenCard, DuaLaidOff, DuaClothes, DuaMoveIn, DuaFlight, DuaAdhan, DuaWedding, DuaSneeze, DuaKids, DuaThanks, DuaVisit, DuaWudu, DuaCrash, DuaMall, DuaTired, DuaRestroom, DuaCarStart, DuaBedtime, DuaStorm, DuaForgot, DuaTreasure, DuaAirport, DuaLoan, DuaScale, DuaPraise, DuaLove, DuaHayy, EndCard, AmirSheet.
Khidr and Cave are silent (text-only, sound effects): a cheaper format when credits are low.

## Scheduling in Meta Business Suite
Needs a session running on the owner's computer with the Claude in Chrome extension (logged into business.facebook.com).
Upload the MP4 from `out/` (or the owner's Downloads), paste the caption, schedule for Facebook + Instagram.
Always stop before the final Schedule/Publish click and let the owner confirm.

### Lessons from the Dec 29 batch's final check
- Look at flagged "blips" at close range, several frames in a row: they were surfaces sharing a depth (room picture vs wall behind an open door) and wings whose tips were not joined. Keep backdrop layers at least 0.05 apart.
- Never let a held prop pass in front of a face, and keep side labels inside x ±0.44.
- Check any animal's joints in stills at both ends of the movement. Calm flap: ~12–15 rad/s.
- `scripts/fix-cine.sh <Name> a-b [a-b …]` re-renders several frame ranges with one bundle and splices them in.

### Lessons from the Dec 30 batch's final check
- Two shots in a row in the same set read as one long still shot: change the angle clearly (wide, top-down, floor level) even when the scene must stay empty.
- Check stills at the first AND last frame of a push-in: signs and windows that fit at the start slid off the edge by the end. After a new angle, look for ceiling beams in the way.
- Lamp flicker: one slow fade, not several quick flips.

### Lessons from the Jan 1 batch's stills
- Glowing plates around a figure: normal blending, opacity <= 0.08 at rest and <= 0.25 at a flash, edge colour ~(1.2, 0.8, 0.25). Higher values stack up with bloom into a grey-white fog that hides what is behind.
- Wide things (train, shark, escalator) in a 9:16 frame: point them toward the camera so the body recedes in depth, or move the camera to z ~6-7.5; side-on only the nose or a wall of metal is seen.
- With a dua card on top, look at y ~1.7-2.6 so the action sits in the lower two thirds; an object falling from above must start below the card.
- Avatar options `puff` + `beanie`, `hoodie`, a suit (hired.tsx `suit`) and a diver (sides.tsx `diver`) exist: copy them, change the colours.
- Thrown paper should start at the tool, not at the figure's face (bills.tsx dig shot had to be re-rendered).
- Found only in the finished renders (check these in stills next time): arms hidden behind the body in a side-on run (bring the near arm outside the torso); fast props crossing the face; floating badges/cards drifting off the right edge as the camera pushes in (check the shot's LAST frame); a light slit between two closed doors (add a batten); text wider than its bubble; a shot filmed from behind has no key light and too much fog (add a light on the camera's side, fog 0.03).

### Lessons from the Jan 2 batch's stills
- Memory: a full render (3 browsers) plus THREE still sheets at once ran out of memory and killed the render. One or two sheets at most while a render runs. `all.sh` prints "exit 0" even then: trust the mp4, not the line.
- `livePhone` draws on 540x1130. It is small by default: scale 2-3 for a phone that must be read, and turn it away from the sun side or the screen washes out.
- A robe (`robe` option) stands up like a cone in sujood: hide it and use a rounded cover (garden.tsx `drape`).
- Vehicles driving away must show their rear (missed.tsx `tram(name, glow, true)`), not the headlamp.
- Point lights near a pale wall, steps or white pins blow out fast: start at 1-2.5, not 6-9. Halos scale with their group.
- A word on a big ball/block behind the figure: move the figure to the left third and tilt the ball so the word sits above the shoulder.
- Found only in the finished renders: the word on the hook's big prop was half covered by the avatar's arm ("RUDGE"): check FIRST, middle and last hook frame that every prop word is whole. If the hook shot changes, the loop ending must be re-rendered too.
- A big `halo` at an impact (opacity 0.3) turns a dark set into grey-white fog: use ~0.1 and fade it in over ~10 frames.
- Every US video needs one flag that is clearly visible for at least one shot (missed had only a hint: a small desk flag was added).

### Lessons from the Jan 3 batch's stills
- Hook with a runner and something far behind them (finish gate): put the camera at ~1.5 m and look level, so the gate sits between the title and the head instead of behind the head.
- A camera that tracks sideways must follow the avatar, not the prop: follow at about half the prop's speed and check the LAST hook frame.
- Hand lantern: halo 0.16 and point light ~1.1 at most, and swing it beside the head, never in front of it (0.5 and 3.2 erased the face).
- Stains or stickers on a top: flat blobs (z scale ~0.14) that follow the chest curve, matte; round shiny ones look like balloons.
- Glass jars: `MeshBasicMaterial` at opacity ~0.17 plus rims and two thin highlights; glossy transparent glass turns milky.
- Signs on a back wall must fit the 9:16 width at that distance (half width = 0.19 x distance), or only part of the words shows.

### Lessons from the Dec 31 batch's stills
- Transparent `label` cards over flat shadow planes need `depthWrite: false` and a higher `renderOrder`, or a box shows around them.
- A live phone screen stays black until `show(t)` is called every frame; screens facing a spot light turn white, so tilt them ~0.4 rad.
- Lying on the right side: rotate the avatar +90 degrees about z (head on the viewer's left, chest to camera). Top-down: roll -90 degrees about its own axis.
- If an Arabic card wraps with one word left over, split the line into shorter cards by code (`split('، ')`), never by typing.
- Things that matter must sit above the caption (it is at ~72% height): aim the camera lower to lift them.
- A container restart kills renders. `scripts/render-cine.sh` takes a 5th argument, a work folder: run the same command again and it only makes the missing frames.
- Climbing steps: plant the feet with `toLocal` on the visible part of each step (not its centre) and lift the foot before moving it forward, or the shins pass through the next step.
- `scripts/stills.mjs` now deletes its own bundle. If the disk fills up, look for old `/tmp/remotion-webpack-bundle-*` folders first.
- A person behind a door needs a real opening (wall in pieces, a room behind, person standing inside it), or they show through the closed door. A long run of blips in one shot = two surfaces at the same height fighting: look for a stray `flat(...)` at y = 0.
- An object that has landed in one shot must not fall again in the next.
- Poured water = one solid `stream` into the hand plus tiny scattered drops below it; big spheres in a row look like beads. A hand on a friend's shoulder must stop in front of the cloth, not inside it.
