# God's Toolkit: shot plan

- **Audio:** `assets/voiceover.mp3`. The raw ElevenLabs take sped up 1.15× gives **39.82s**. The video ends at 40.1s.
- **Format:** 1080×1920, 30fps. Times come from word timestamps.

## Look (same as the first reel, sandpaper-gate)
- **Flat colour only.** No grain, no paper texture, no noise, no glow, no lighting. Solid fills plus one hard offset drop shadow (6px, 25% black) on cut-out pieces.
- **Cardboard feel through shape, not texture:** kraft-brown card panels (#C9A25E / #D69E73), slightly irregular cut edges, torn tape strips on captions, and a 2-tone edge (top face plus a darker 8px "thickness" lip) so cards read as cardboard.
- **Palette (from the first reel):** baggy green #1A4A3A, gold #F2CE6B, cream #EFE8D6, kraft #C9A25E / #D69E73, ink #1B1B1B, red #E0241B, sky #A9C8D8, pitch green #6F9A4B. For team kits, England uses navy #1C2B3A and India blue #2F5DA8. Pakistan and SA use greens from the palette.
- **Two fonts:**
  - **Anton** (captions, headlines; already in assets).
  - **Special Elite** (typewriter: evidence tags, case-file labels, dates; Google Fonts, OFL).
- **Characters:** the same rig as the first reel (round head, flat cap/helmet, dot eyes, simple torso). New ones: Atherton, Dravid, Afridi, Faf. Pat and Bancroft are reused.
- **Captions:** burned in for the whole video, torn-tape cream cards in Anton, with the key word in red, same as the first reel.

## The effects (only these 5, used consistently)
1. **Spring pop-in, subtle, like Apple UI:** a settle, not a bounce. Elements enter from scale 0.92 (never 0) and/or 24–40px offset, with opacity 0→1, using `back.out(1.15)` (about 2–4% overshoot) over 0.35–0.45s. Exits are `power2.in`, 0.2s. There is no visible wobble or second bounce anywhere except shot 7's sticky ball, which is the one intentional squash. Characters settle with at most 3% squash. If a motion is noticeable *as a bounce*, it's too much.
2. **Card swipe:** a kraft cardboard panel slides across the frame (0.35s) between exhibits. Each exhibit gets one.
3. **Stamp slam:** a red ink stamp scales 1.6→1 with a 4-frame, 6px camera shake. Used for fines and the verdict.
4. **Zoom punch:** a 1.0→1.12 camera push in 0.15s on a key word, which springs back.
5. **Blink gag:** a hard cut in and a hard cut out, held 7–8 frames (~0.25s), with one whoosh. Only 4 in the whole video.

Plus a constant: a subtle idle on characters (breathing bob, blinks) so nothing is ever frozen.

## Recurring set pieces (assets)
- **Heaven corner:** Pat kneeling on a flat pitch, green sunburst rays (as in the first reel's open), and a gold halo. Opens and closes the video for a seamless loop.
- **Evidence desk:** a kraft background with numbered evidence bags (clear bag shape, red "EVIDENCE" strip, typewriter tag "EXHIBIT 1 · 1994").
- **Venue backdrops (flat silhouettes):**
  - Lord's pavilion
  - Brisbane brick wall
  - The WACA for Perth (light towers, flat)
  - Dubai skyline
  - Hobart (hills)
  - Newlands with Table Mountain (reuse from the first reel)
- **Props:** dirt pile, wheelbarrow, headset mic, scorecard paddles, lozenge, ball, brick wall, napkin, knife and fork, trouser zip, mint, ice cube, sandpaper, angle grinder, sparks, TV frame with LIVE bug, newspaper, toolbox, halo, cloud.

## Shot list

| # | Time | VO | Visual | Caption | FX |
|---|---|---|---|---|---|
| 1 | 0.00–2.30 | Pat Cummins thinks the swing was God! | Heaven corner: Pat kneeling, hands together, eyes up. The halo springs onto his head on "God" (1.50). | PAT THINKS IT WAS **GOD** | Spring pop on the halo |
| 2 | 2.30–4.95 | Fine! Then God has a criminal record! | "Fine!": Pat's eyes slide sideways (deadpan). At "Then" (2.88) a card swipe reveals a **mugshot board**: a cloud wearing a halo, holding a placard "GOD · CASE 1994–2018" against a height chart. | GOD HAS A **CRIMINAL RECORD** | Card swipe, stamp "RECORD" at 3.86 |
| 3 | 4.98–7.30 | Exhibit one. Atherton, 1994. | Evidence desk. Bag "EXHIBIT 1 · 1994" springs in. Atherton (England navy cap) pops up in front of the Lord's pavilion. | EXHIBIT 1: **ATHERTON** | Spring pops, staggered |
| 4 | 7.34–8.95 | Dirt. In his pocket. | Zoom punch to his trouser pocket, which bulges and puffs a little flat dust cloud. **GAG 1 at 8.12, 8 frames:** a full wheelbarrow of dirt tips out of the pocket. Hard cut back. | **DIRT.** IN HIS POCKET. | Zoom punch, blink gag |
| 5 | 9.02–11.30 | Now he judges everyone from the commentary box. | Atherton squeezed into a tiny commentary box, with a headset, holding up a scorecard paddle "2/10". | NOW HE **JUDGES** EVERYONE | Spring pop on the paddle |
| 6 | 11.38–14.25 | Exhibit two. Dravid. A cough lozenge. | Card swipe. Bag "EXHIBIT 2 · 2004". Dravid (India blue) in front of a flat brick wall. A round lozenge pops onto the ball at 13.22. | EXHIBIT 2: **DRAVID** | Card swipe (re-hook at 0:11) |
| 7 | 14.32–16.15 | Turns out the wall is sticky. | The ball lobs at the brick wall and *sticks* with a squash-and-stretch wobble. Dravid shrugs. | THE WALL IS **STICKY** | Squash/stretch on the ball |
| 8 | 16.24–18.40 | Exhibit three. Afridi bites the ball. | Card swipe. Bag "EXHIBIT 3 · 2010". Afridi (Pakistan green) at the WACA. **GAG 2 at 17.48, 8 frames:** napkin tucked into his collar, knife and fork raised, ball on a plate. Hard cut back to him with the ball at his mouth and a bite-mark notch in it. | EXHIBIT 3: **AFRIDI** | Card swipe, blink gag |
| 9 | 18.46–19.95 | "I was trying to smell it." | A speech bubble with the quote. A small typewriter label with an arrow points at his nose ("NOSE") and another at the bitten ball ("NOT NOSE"). | "I WAS TRYING TO **SMELL** IT" | Labels spring in |
| 10 | 19.98–22.00 | God works in mysterious mouths. | Cut to the heaven corner: Pat, halo on, nods slowly. | GOD WORKS IN MYSTERIOUS **MOUTHS** | Callback cut |
| 11 | 22.08–24.90 | Faf. Trouser zip. Then a mint. Fined twice. | Card swipe. A split screen with 2 bags, "EXHIBIT 4 · 2013" and "EXHIBIT 5 · 2016". Left: Faf in Dubai rubs the ball on his zip (zip slider moves). At "mint" (23.52) the right side springs in: Faf in Hobart pops a mint. **GAG 3 at 23.60, 7 frames:** a minty breath blast freezes the ball in an ice cube. Two FINED stamps at 24.02 and 24.24. | FAF: **ZIP.** THEN A **MINT.** | Swipe, blink gag, 2 stamps |
| 12 | 24.98–26.05 | Fresh breath, though. | Faf close-up, grinning, with one flat four-point sparkle on his teeth. | **FRESH BREATH,** THOUGH | Spring pop on the sparkle |
| 13 | 26.10–28.80 | Then Cape Town, 2018. God upgrades… | Card swipe to the Newlands backdrop, Table Mountain. "CAPE TOWN · 2018" typewriter tag. The **biggest** bag yet, "EXHIBIT 6", drops in heavier (lower overshoot, a thud). | CAPE TOWN, **2018** | Swipe, heavy drop |
| 14 | 28.86–30.60 | to sandpaper. | **GAG 4 at 29.58, 8 frames:** Bancroft with an angle grinder on the ball, a fan of flat orange spark shards (callback to the viral reel). Hard cut back to Bancroft holding a small yellow sandpaper square, with a guilty look. | **SANDPAPER.** | Blink gag |
| 15 | 30.66–32.95 | Down the trousers. On live TV. | TV frame with a LIVE bug and REC corners. Bancroft stuffs it down the front of his trousers (reuse the first reel's pose). "LIVE" pulses at "TV" (32.02). | DOWN THE TROUSERS. **ON LIVE TV.** | Zoom punch on the TV |
| 16 | 33.00–35.85 | Now Bancroft claims the whole team knew. Pat says he didn't. | A newspaper spins in and stops: "BANCROFT **CLAIMS** WHOLE TEAM KNEW" (2026). At "Pat" (34.90) a split shows Pat with a speech bubble "I DIDN'T." | BANCROFT **CLAIMS.** PAT **DENIES.** | Spin-stop, spring pop |
| 17 | 35.92–37.85 | Sounds like a myth! It happened! | A kraft toolbox labelled "GOD'S TOOLKIT". The 6 exhibits (dirt, lozenge, bitten ball, zip, mint, sandpaper) snap in, staggered 0.08s. | SOUNDS LIKE A MYTH. **IT HAPPENED.** | Staggered springs, stamp at 37.06 |
| 18 | 37.90–40.10 | And Pat still thinks it was God. | Back to the heaven corner, a near match of frame 1. Pat looks up and the halo bobs. Hold ~0.5s, then cut for a seamless loop. | PAT STILL THINKS IT WAS **GOD** | None (loop) |

Cut cadence: no shot runs longer than about 2.9s, and most change every 1.5–2.5s.

## Sound
> **2026-12-06:** the downloaded clips below were deleted and their `<audio>` tags removed from `index.html`. Re-renders have voice only. New episodes use synth sfx from `tools/make_sfx.py` (see CLAUDE.md).

- Voiceover plus **only 2 meme sound effects**, each cut short (it should end mid-sound, with a 60ms fade-out, never played to the end). No whooshes, thuds, pops or music. Everything else is silent apart from the voice.
- Files are already in `gods-toolkit/`: `bone-crack.mp3` (1.07s, peak -1.0 dB) and `i-got-this-fahh.mp3` (1.87s, peak -0.7 dB, mean -14.7 dB, which is loud). Move them to `assets/sfx/`, trim with ffmpeg and mix about 6 dB under the voice (the fahh clip needs about -10 dB of gain to sit right).

| Time | Sound | Keep | Why |
|---|---|---|---|
| 17.50s | Bone Crack | first ~0.4s | Afridi's bite, the napkin-and-fork gag |
| 29.58s | I Got This Fahh | first ~0.5s, fast fade | The sandpaper grinder gag, the biggest beat |

The mugshot in shot 2 has no sound now (the camera shutter was removed).

Swap candidates if one doesn't sound right: **Bruh** on "Fine!" (2.30s), **Nope** on Pat's "I DIDN'T" (35.3s).
Skip every sound whose title is crude or tied to a real person or politics. They aren't on-brand and some may be muted on Instagram.

## Accuracy guardrails
- On screen, the 2026 beat always says "CLAIMS". Pat is shown denying it, never lying.
- The years shown are 1994, 2004, 2010, 2013, 2016 and 2018 (checked in script.md).

## Notes for the builder (read before touching anything)
1. **Don't run `tools/new-episode.sh`.** `gods-toolkit/` already exists, so it will refuse. Copy `index.html hyperframes.json package.json CLAUDE.md AGENTS.md`, `assets/fonts/` and `tools/` from `sandpaper-gate/` by hand. **Don't overwrite** `script.md`, `plan.md` or `assets/voiceover.mp3`. Set the name in `package.json` and `meta.json` to `gods-toolkit`.
2. **Base is `sandpaper-gate`, not the default `rain-rule-1992`.** The user wants the flat look of the first reel. rain-rule has textures, so take nothing from it.
3. **Never Read `index.html` whole** (it's about 42KB). Grep for scene ids (`id="s1"` etc.) and read line ranges. Reuse its character rig, caption cards, Table Mountain backdrop and Bancroft "hiding it" pose.
4. **Load the `/hyperframes` skill first** and follow its contract: `.clip` scenes with `data-start` / `data-duration`, a timeline registered on `window.__timelines`, and seek-safe animation only (no `setTimeout`, no CSS keyframe loops, no `Math.random` at runtime).
5. **No lighting or textures.** No glows, gradients-as-light, grain, noise, paper texture, vignettes or colour grades (see the user's papercut rule). The cardboard feel comes only from a flat colour, a darker edge lip, torn tape and one hard drop shadow.
6. **Fonts must be local.** Anton is already in `assets/fonts`. Download Special Elite (OFL) into `assets/fonts` with its licence file and load it via `@font-face`. No Google Fonts `<link>` at render time.
7. **Use the timestamps in the shot list as-is.** They come from word-level transcription of `assets/voiceover.mp3` (39.82s). Root duration is 40.1. Put the root `data-duration` and the audio element in place first.
8. **Blink gags are exactly 7–8 frames** (0.23–0.27s) as their own `.clip` with a hard cut, no easing in or out. Only the 4 listed gags. Don't add more exaggeration elsewhere.
9. **Legal wording is fixed.** Shot 16 must say "CLAIMS". Pat says "I DIDN'T". Don't rephrase it into anything implying Pat lied.
10. **SFX:** `tools/make_sfx.py` from sandpaper-gate generates `assets/sfx.wav`. Extend it with: whoosh (swipe), thud (stamp), soft pop (entries), and one gag sting. Mix the SFX quieter than the VO, with the VO always on top.
11. **Token-lean:** build all the shots, run `npm run check`, then `npx hyperframes snapshot --at 1,3.9,8.2,17.5,23.6,29.6,34.9,38` and look at the frames. Fix issues, then **render once**. Don't render repeatedly to check things.
12. **Final check before render:** every frame has a caption, no shot holds longer than 3s, the last frame matches the first for the loop, and nothing at 1080×1920 clips off the edges (keep a 60px safe margin, and keep captions above the bottom 300px UI zone).

## Build steps (after approval)
1. Copy the sandpaper-gate base (closest look) into gods-toolkit, strip its scenes, and keep the rig and caption components.
2. Add the Special Elite font and build the prop and character SVGs.
3. Build the shots in order and check snapshots at 1, 8.2, 17.5, 23.6, 29.6 and 38s, covering the gags and the loop.
4. Render once.
