# Left-Arm Pacers: script v1 (VO + on-screen text, ~32s)

Reference: `gods-toolkit` (same rig, palette, spring eases, `js/` files, sfx pipeline). Animation only, no real footage. Export is **music-less**: you add the song in-app. VO and SFX stay in the file.
Timing grid below is still 127 BPM / 1.889s bars from the 1:34 cut, so the visuals land on the beat when you add the song at 1:34.25 in Instagram. Release = downbeat of each module's second bar.

## VO (ElevenLabs v3, tagged like gods-toolkit)

```
[curious] Why is a left-arm quick so impossible to face?

It angles in. Then it seams away. [playful] Too late.

[excited] Akram. Ninety-two final. Two balls. Two wickets.

[fast] Mitchell Johnson. One Ashes. Thirty-seven wickets.

[excited] Mitchell Starc. First ball of the final. McCullum bowled.

[fast] Trent Boult. New ball. Five for twenty-seven.

[dramatic] Shaheen Afridi. First ball. Rohit. Gone.

[excited][fast] Wrong angle. Late swing. A bowler they rarely face!

[excited][shouting] That's why left-arm is LETHAL!
```
About 69 words (~32s at the measured 2.2 words/s). The VO is sparse on purpose (gods-toolkit pace, no filler), so SFX and the song carry the gaps. Generate once, speed up with atempo if it runs long.

## Scene table

| T (s) | Beat | VO | On-screen text | Visual |
|---|---|---|---|---|
| 0.0–4.0 | **Hook (question)** | "Why is a left-arm quick so impossible to face?" | **WHY IS HE SO HARD TO FACE?** | Batter POV, empty crease. A left-arm silhouette steps out at the far end. Text card pops in on bar 1, key word HARD in red |
| 4.0–7.8 | **Answer 1: the angle** | "It angles in. Then it seams away. Too late." | **IN. THEN AWAY.** | Top-down pitch strip. Ball path angles in at the stumps, then kicks off to the off side, drawn with an exaggerated arc. Slam on 7.80 |
| 7.80–11.58 | **Akram** | "Akram. Ninety-two final. Two balls. Two wickets." | **WASIM AKRAM** · label `1992 FINAL` | Name card b1, run-up b2–4, release 9.69, big swing b6–8, stumps 11.58 |
| 11.58–15.36 | **Johnson** | "Mitchell Johnson. One Ashes. Thirty-seven wickets." | **MITCHELL JOHNSON** · label `2013-14 ASHES` | Same module, ball skids up at the batter, helmet flinch |
| 15.36–19.13 | **Starc** | "Mitchell Starc. First ball of the final. McCullum bowled." | **MITCHELL STARC** · label `2015 FINAL` | Same module, yorker dips in late, stumps cartwheel |
| 19.13–22.91 | **Boult** | "Trent Boult. New ball. Five for twenty-seven." | **TRENT BOULT** · label `2015 WORLD CUP` | Same module, ball swings out then in |
| 22.91–26.69 | **Shaheen** | "Shaheen Afridi. First ball. Rohit. Gone." | **SHAHEEN AFRIDI** · label `2021 T20 WC` | Same module, pads-trap inswing, finger goes up |
| 26.69–30.46 | **Payoff: the 3 reasons** | "Wrong angle. Late swing. A bowler they rarely face!" | **1 WRONG ANGLE · 2 LATE SWING · 3 RARE BOWLER** (one card per beat pair, ticked off like a checklist) | 8-beat montage of the five wickets, one per beat, each reason card slams over it |
| 30.46–32.35 | **Close + loop** | "That's why left-arm is LETHAL!" | **THAT'S WHY. LETHAL.** | Last frame returns to the empty crease from the hook, so it loops into the question |

The hook question is answered by the three-reason recap at the end: the angle (it comes in), the movement (it leaves late), and the rarity (batters rarely face it). Viewers leave with the full answer, not just a slogan.

## Text style (one system, fixes the "too many styles" problem)
- **One caption card:** cream torn-tape card, Anton, key word in red. Used for every headline, name and question. Same size and same spring pop-in every time.
- **One label style:** Special Elite on a small kraft tag, for dates and stat labels only.
- No other fonts, no outlined, glowing, rotated or per-scene styles.
- Palette and the five effects are the gods-toolkit ones. Nothing new.

## Stats to verify before render
Akram: Lamb then Lewis, consecutive balls, 1992 final. Johnson: 37 wickets, 2013-14 Ashes. Starc: McCullum, first ball, 2015 final. Boult: 5/27 vs Australia, Auckland 2015. Shaheen: Rohit first ball, T20 WC 2021 vs India.

## Alt hooks (pick one if the first doesn't land)
- "Why do batters hate facing left-arm pacers?"
- "Why can't anyone read a left-arm quick?"
