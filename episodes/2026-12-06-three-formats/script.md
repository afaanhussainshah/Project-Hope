# Test vs ODI vs T20 (two parts)

Series: Myth Check, "it's all the same game". Status: script (final). Base: template/
Every fact here is checked in [research.md](research.md); the item numbers below refer to its rows.
This folder is **Part 1**. When Part 2 is built it gets its own folder (`bash tools/new-episode.sh three-formats-2 2026-12-06-three-formats`), because HyperFrames renders one folder at a time.

**Concept:** one paper scoreboard, **TEST | ODI | T20**. Each line slaps a torn row onto it, so there's a new reveal every 4–6s, and the full board at the end is the frame people save. The series name and "PART 1/2" sit on the first frame.

---

## PART 1: The obvious ones
Explainer, so the close goes for a save and a follow. Send trigger: a friend who's new to cricket.

**Hook card:** SAME SPORT? NOT EVEN THE SAME BALL.
**First frame:** a red ball and a white ball slap down side by side. The last frame matches it so the reel loops.

```
[excited] Test, ODI, T20. Same sport? They don't even use the same ball.

A Test lasts up to five days, and each side bats twice. An ODI is fifty overs a side. A T20 is just twenty.

Tests use a red ball, pink under lights. ODIs and T20s use white, which is why the players swap whites for colours.

In a Test, one bowler can bowl all day. An ODI caps each bowler at ten overs. A T20, at four.

Tests have no fielding limits. In an ODI's first ten overs, only two fielders can stand outside the circle. In a T20, that's the first six.

Bouncers? Two an over in Tests and ODIs. Just one in a T20.

Overstep in white-ball cricket, and the next ball is a free hit. In a Test, it's one extra run.

And only a Test can end in a draw. Five days, and nobody wins. A tied T20 goes to a super over.

[deadpan] That's the stuff everyone knows. Part two is the rules nobody notices. Save this one.
```
**174 words / 2.2 = est. 79s.** Tags: 2. `[pause]`: 0. `...`: 0.

| Beat | Board row (on screen, mute-proof) | Visual | # |
|---|---|---|---|
| Hook | SAME SPORT? NOT EVEN THE SAME BALL | Red ball and white ball slap down | 12 |
| Length | 5 DAYS · 2 INNINGS / 50 OVERS / 20 OVERS | A 5-page calendar, a 50 card, a 20 card | 1, 2 |
| Ball + kit | RED (PINK AT NIGHT) / WHITE / WHITE | A puppet's whites flip to colours | 12, 15 |
| Bowler limit | NO LIMIT / 10 OVERS / 4 OVERS | A bowler with an "∞" tag, then 10 tally marks, then 4 | 19 |
| Powerplay | NONE / 2 OUT, OVERS 1–10 / 2 OUT, OVERS 1–6 | Top-down field with the 30-yard circle and fielders sliding in | 26 |
| Bouncers | 2 / 2 / 1 PER OVER | Bouncer arcs | 20 |
| No-ball | +1 RUN / FREE HIT / FREE HIT | A foot over the line, a FREE HIT stamp | 21 |
| Result | DRAW POSSIBLE / — / SUPER OVER | A sunset over the Test column, a DRAW stamp | 7, 10 |
| Close | The full board, held still | "PART 2 →" card, red and white ball for the loop | – |

---

## PART 2: The rules nobody notices
History plus surprises, so it's built to be sent. Send trigger: the friend who thinks they know cricket.

**Hook card:** AN ODI USES **TWO** BALLS.
**First frame:** two white balls fly in from opposite ends of the pitch.

```
[excited] An ODI starts with two new balls. One from each end. After over thirty-four, the fielders keep just one.

Test balls aren't even the same brand. England uses Dukes, India uses SG, most others Kookaburra. White-ball internationals? All Kookaburra.

New batter? Two minutes to be ready in a Test or ODI. Ninety seconds in a T20. Or you're timed out.

Bowl slowly in a Test? Points docked later. In white-ball cricket, you pay mid-match: a fielder comes in from the boundary.

Only twelve countries can play Tests. Every ICC member can play T20 internationals.

And two formats were born by accident. Rain washed out a Melbourne Test in nineteen seventy-one, so they played one day instead. Forty-six thousand came. The first ODI.

The first men's T20 international, in two thousand five, was half a joke. Beige retro kits, a fake underarm... and a red card from the umpire.

[deadpan] How many did you know? Send it to the friend who says they know cricket.
```
**163 words / 2.2 = est. 74s** (trimmed from 200 / 91s; at the 2.7 w/s of recent takes ≈ 60s). Tags: 2. `[pause]`: 0. `...`: 1.

| Beat | Board row | Visual | # |
|---|---|---|---|
| Two balls | 1 / 2 (→1 AFTER OVER 34) / 1 | Two balls from both ends, then one gets tossed away at "34" | 14 |
| Brands | DUKES · SG · KOOKABURRA / KOOKABURRA / KOOKABURRA | Three ball cartons with country flags as paper stickers | 13 |
| Timed out | 2:00 / 2:00 / 1:30 | A batter running with a paper stopwatch, a TIMED OUT stamp | 29 |
| Slow over rate | LOSE WTC POINTS / FIELDER COMES IN / FIELDER COMES IN | A fielder cut-out yanked inside the circle | 31 |
| Who plays | 12 COUNTRIES / — / EVERY ICC MEMBER | A tiny cluster of 12 flags vs a wall of flags | 42 |
| ODI origin | 1971 · RAIN · 46,000 | Rain clouds over the MCG wash the TEST card off and an ODI card slaps on | 40 |
| T20 origin | 2005 · BEIGE · RED CARD | Beige puppets, an underarm roll, an umpire holding a red card | 41 |
| Close | HOW MANY DID YOU KNOW? | Two balls fly back in for the loop | – |

**On-screen accuracy notes:**
- The two-ball row shows "since July 2025".
- The over-rate row says "men's internationals".
- The board's footer reads "ICC men's playing conditions, Oct 2026".

---

## Cut on purpose (in research, not in the scripts)
- **Leg-side wide (#23):** true, but it takes about 15s to explain with sound off.
- **DRS 3/2/2 (#38):** the ODI and T20I numbers are only from secondary sources.
- **Breaks (#34–36):** too small to show on screen.
- **Stop clock (#30):** now the same in all three formats.
- **Records and run rates (#45–46):** not pulled from Statsguru yet. These could be a Stat Wars episode instead.
- **Women's Test length (#44):** no ICC source found.

## Pinned comments
- **Part 1:** "Which format would you keep if the other two vanished? Sources: ICC Men's Test, ODI and T20I Playing Conditions (Oct 2026)."
- **Part 2:** "Which one surprised you? Sources: ICC Playing Conditions (June 2025, Oct 2026), ICC T20I clause 40, ESPNcricinfo on the first ODI (1971) and the first T20I (2005)."

## Post copy
- **Part 1:** Test vs ODI vs T20, part 1: the differences everyone should know, on one board. Save it. 🏏 #cricket #testcricket #odi #t20 #cricketrules #crickmythscentral
- **Part 2:** Part 2: the rules nobody notices. Two balls, three brands, and a red card. Send it to the friend who "knows cricket". 🏏 #cricket #cricketfacts #cricketrules #crickmythscentral
