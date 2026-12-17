# Mohammad Asif: Master of Seam (Sounds Like a Myth, ~58s)

Sources (checked 2026-12-05):
- https://en.wikipedia.org/wiki/Mohammad_Asif_(cricketer) (106 wkts / 23 Tests, #2 behind Steyn in 2010, Anderson credits him, Lord's 2010, ban)
- https://www.sportskeeda.com/cricket/kevin-pietersen-picks-mohammad-asif-best-bowler-ever-faced
- https://www.geo.tv/latest/226707-hashim-amla-calls-mohammad-asif-the-best-fast-bowler-he-faced
- https://propakistani.pk/2023/03/22/ab-de-villiers-says-he-trusts-mohammad-asif-to-bowl-for-his-life/

Hook archetype: contrarian ("best bowler ever faced... wasn't fast")

## Fact check
| Claim | Status |
|---|---|
| KP: Asif best bowler he faced | ✅ Sportskeeda, Wikipedia |
| 106 wickets in 23 Tests | ✅ Wikipedia (one source says 105 in 22, so use Wikipedia's figure) |
| #2 Test bowler 2010, behind Steyn | ✅ |
| AB: "unplayable with the new ball" | ✅ podcast quote, propakistani |
| Amla: best fast bowler he faced | ✅ Geo |
| Anderson learned seam movement from him | ✅ Wikipedia |
| Lord's 2010: deliberate no-ball for money | ✅ confessed 2013 |
| Jail + 7-year ban (2 suspended) | ✅ ICC ban 7y (2 suspended), 1-year sentence. VO says "seven-year ban", which is accurate |
| Last Test was Lord's 2010, aged 27 | ✅ born Dec 1982 |
| Not express pace | Soft claim, only phrased as "never express". No speed number |
| ❌ Dropped | Karachi 2006 Tendulkar/Laxman wickets and Akhtar's "AB cried" story (unverified) |

## Hook options (pick 1)
1. **(pick)** VO: "The best bowler Kevin Pietersen ever faced... wasn't even fast." | Text: **NOT EVEN FAST** | First frame: low worm's-eye shot of a skinny full-body puppet at the top of his mark, a radar gun card below reading "—"
2. VO: "Pietersen, AB and Amla all fear the same bowler. He bowled one-thirties." | Text: **THEY ALL FEARED HIM** | First frame: three batter puppets in a row, back view, facing one tiny figure
3. VO: "One finger. One seam. The best bowler of his era." | Text: **ONE SEAM** | First frame: extreme macro of fingers on the stitches, filling the frame

## ElevenLabs v3 script v2: one continuous story, no stops (1 tag)
```
The best bowler Kevin Pietersen ever faced wasn't even fast. Mohammad Asif ran in off a short run-up, skinny as a rake, and he never bowled express pace.

What he had was the seam. He held it bolt upright, every single ball, so it landed right on the stitches, and from there it could go either way. In or away, same wrist, same action, and the batter had no clue which one was coming.

That's how he took a hundred and six wickets in just twenty-three Tests, and by twenty-ten only Dale Steyn was ranked above him. AB de Villiers called him unplayable with the new ball, Hashim Amla said he was the best he ever faced, and even James Anderson learned from him.

And then came Lord's, twenty-ten, when he bowled a no-ball on purpose, for money. He went to jail, got a seven-year ban, and the master of seam never played another Test. He was twenty-seven.

[deadpan] Sounds like a myth, but it happened. So who held a seam better?
```
**Words: ~166 / 2.2 = ~75s worst case.** A flowing read runs faster than the choppy v1, so expect about 63–70s. That's inside Sounds Like a Myth (60–90s). There are 0 `[pause]` and 0 `...`. The commas and "and / so / that's how / and then" carry it as one story. If the take is over 75s, cut "skinny as a rake" and the Amla clause.

v1 (choppy fragments) was rejected: every line sounded like a fresh video.

---

## New visual style: "Paper Diorama Camera"
Still papercut: flat card stock, torn edges, tape, no glows or grades. What changes is the **staging**. Before, the camera was flat and front-on. Now it's a tabletop diorama shot from many angles.

**Characters: full-body jointed puppets**
- Asif is built as a split-pin puppet: torso, head, upper and lower arm, hand, thigh, shin and boot as separate cut pieces, each joint held by a visible brass brad. The limbs rotate at the brads, so the run-up and the release become real poses, not a single slide-in.
- Drawn in **3 views**: side-on (run-up and release), 3/4 front (celebration), back view (the walk off at Lord's). Each view is its own SVG cut, swapped on twos.
- Batters (KP, AB, Amla, Anderson) are the same rig re-coloured: kit colour, helmet or cap, one hair or beard shape. No caricature faces, just simple papercut features.

**Camera angles (one new angle per beat, never the same twice in a row)**
| Angle | How it's faked in papercut |
|---|---|
| Wide full-body side-on | puppet small in frame, layered grass, stumps and crowd strips for parallax |
| Worm's-eye low angle | puppet scaled tall, foreground grass blades as cutouts at the bottom, sky card behind |
| Extreme macro | hand and ball fill the frame; stitches are individual cut strips, the paper fibre edge is visible |
| Top-down drone | pitch strip card from above, the ball path drawn with a dashed torn line |
| Batter POV over the shoulder | out-of-focus-looking (just larger, offset) helmet edge in the foreground, Asif tiny at the far end |
| Dutch tilt | whole stage rotated 8–12°, used for the scandal only |
| Behind the stumps | stumps as giant foreground cutouts, bowler running at the camera |

**Paper feel turned up**
- **Visible card thickness:** each cutout gets a 3–4px darker offset edge strip, so it reads as cardboard, not vector.
- **Boil on twos:** silhouettes swap between 2–3 hand-cut variants every 2 frames (seek-safe: picked by frame index, not random).
- **Depth layers:** 4–5 planes per shot (foreground grass, character, pitch, crowd, sky), each moved at a different speed for parallax pushes.
- **Stage cuts:** some transitions are a hand-slid paper flat crossing the frame, like a theatre set change. The existing torn wipes stay.

## Beat sheet / shot list (timings estimated at 2.2 w/s, retimed to the real VO)
| T (s) | VO | Shot / angle | On-screen text |
|---|---|---|---|
| 0–4 | best bowler KP ever faced... wasn't even fast | **Worm's-eye** full body Asif at the top of his mark. Radar gun card flips: "—" | NOT EVEN **FAST** |
| 4–8 | Short run-up. Skinny frame. Never express. | **Wide side-on**, puppet runs 4 strides (limb cycle on twos), parallax crowd | label `MOHAMMAD ASIF · PAK` |
| 8–11 | watch the seam. Bolt upright. | **Extreme macro**: fingers on the stitches, the seam snaps vertical, a ruler cutout checks 90° | **BOLT UPRIGHT** |
| 11–17 | nobody knows which way... In. Away. | **Top-down drone**: two dashed torn lines from one release point, IN and AWAY, alternating | IN. **AWAY.** |
| 17–19 | Same wrist. Same action. | **Split screen**: 2 identical side-on release poses, mirror-matched | SAME **WRIST** |
| 19–25 | 23 Tests, 106 wickets, #2 behind Steyn | **Behind the stumps**: stumps fly at camera; scoreboard `sb` card 23 / 106, rank ladder with Asif on rung 2 | **106** WICKETS |
| 25–35 | AB / Amla / Anderson | **Batter POV over the shoulder** ×3, a quick cut per name; each batter puppet in back view, Asif tiny at the far end. Anderson in a 3/4 view, taking notes | UNPLAYABLE · BEST I FACED · LEARNED FROM HIM |
| 35–41 | Lord's 2010. One over. One no-ball. | **Dutch tilt**, Lord's pavilion flat. Asif's front boot lands past the popping crease; the crease line tears | **NO-BALL** |
| 41–45 | On purpose. For money. Jail. 7-year ban. | **High overhead**: banknote cutouts flutter down, then cell-bar strips slide across, ban stamp | **7-YEAR BAN** |
| 45–52 | never bowled another Test. He was 27. | **Back view** full body, walking off into the pavilion, camera pulls back wide; the ball is left alone on the pitch | AGED **27** |
| 52–58 | Sounds like a myth. It happened. Who held a seam better? | Back to the **macro seam** from beat 3 (loop), comment prompt | SOUNDS LIKE A MYTH. **IT HAPPENED.** |

## Post copy
IG caption line 1: Mohammad Asif, master of seam: the bowler KP, AB and Amla all called the best they faced 🧵
YT title: The Best Bowler Pietersen Ever Faced Wasn't Fast
Hashtags: #mohammadasif #cricket #pakistancricket #seambowling #cricketshorts
Pinned comment: Who held a seam better: Asif, Anderson or McGrath? 👇
