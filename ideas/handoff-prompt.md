# Hand-off prompt: build the 6 explainer reels (v2)

Paste everything below the line into a new session opened on `C:\Users\masud\Desktop\Cricket`.

---

You're building six new reels for my cricket channel **Crick Myths Central** (Instagram Reels and YouTube Shorts, 1080×1920, HyperFrames, papercut style). The scripts are written and the voiceovers are recorded. Your job:
1. Clean out the downloaded sound effects.
2. Research paper-cutout animation motion online.
3. Set up the six episodes and check each voiceover.
4. Build them **one at a time** with the `cricket-reel` skill, with my approval between episodes.

## Style: God's Toolkit and the Spin Series. Nothing else.
Copy the look, motion and structure of exactly two episodes:
- `episodes/2026-11-19-gods-toolkit/` (`script.md`, `plan.md`, and its build: rig, caption cards, the 5 effects, blink gags, evidence desk)
- `episodes/2026-11-21-spin-series/` (`PLAN.md`, and the builds in `finger-spin-v2/` and `wrist-spin-v2/`: top-down pitch, numbered beats, quiz cards)

Do **not** take style from any other episode (not asif-seam, left-arm-pacers, rain-rule, sandpaper-gate or anything else), and ignore any "diorama" or other style notes you find elsewhere. If the two disagree, God's Toolkit wins on look and Spin Series wins on pacing and the quiz ending. `docs/PLAYBOOK.md` applies only where it agrees with these two (safe zone, captions).

## Read first (only what you need)
1. `CLAUDE.md` (root): layout and rules.
2. `ideas/explainer-scripts.md`: **the six scripts (v2)** with hook cards, first frames, visual beats, guardrails and pinned comments. The source of truth for wording and visuals.
3. `ideas/explainer-topics.md`: sources for every fact. Lines marked ⚠ never go on screen.
4. The two style episodes above.
5. `docs/HYPERFRAMES.md` (CLI and skills) and `docs/HOOKS.md` (hook log: add each new hook when an episode is done).

## Step 1: delete the downloaded sound effects
I'm done with the sound clips I downloaded. They are these four files, in every folder they appear in:
`bone-crack.mp3`, `crack.mp3`, `fahh.mp3`, `i-got-this-fahh.mp3`

Where they are now:
- `template/assets/sfx/`
- `episodes/2026-11-19-gods-toolkit/assets/sfx/`
- `episodes/2026-11-21-left-arm-pacers/assets/sfx/`
- `episodes/2026-11-23-stokes-cigarette/assets/sfx/` (crack only)
- `episodes/2026-12-05-asif-seam/assets/sfx/` (crack only)
- `episodes/2026-12-05-bat-sweet-spot/assets/sfx/` (crack only)
- `episodes/2026-12-05-gambhir-nri-row/assets/sfx/`

Delete them from `template/` straight away; nothing in the template references them. Some existing episodes reference them (`index.html`, `js/timeline.js`, `tools/build_audio.py`), so deleting them there means those episodes can't be re-rendered with the same audio. Show me that list once, then delete on my yes. Don't edit those older episodes' code. Don't touch any voiceovers, `sfx.wav` files, music, clips or reference audio, only these four sound effects.

From now on, **all sound effects come from the SFX maker**: `tools/make_sfx.py` (in `template/tools/`, and copied into each new episode). It synthesises everything into `assets/sfx.wav` with no samples and no downloads (thud, whoosh, scratch, rip, click, and so on). Add new synth sounds there if a beat needs one. Keep sfx sparse and mixed under the voice; no music in the file.

## Step 2: research paper-cutout animation motion
Before planning any shots, research online (WebSearch, standard mode) how paper-cutout and cutout-style animation handles **motion only**:
- easing in and out
- pop in and pop out (overshoot, settle)
- anticipation and follow-through
- squash on landing
- animating on twos or threes vs smooth
- how cutout pieces slide, flip, hinge at joints, drop and lift off
- swipe and wipe transitions

Look at what real cutout animators and motion designers use (for example: South Park-style cutout, stop-motion paper, After Effects / GSAP cutout tutorials, Disney's 12 principles applied to cutout), with links.

Then write `ideas/papercut-motion.md`. It should list each effect with its GSAP ease and timing, in a form that can be dropped into the God's Toolkit effects list, and say which ones fit the God's Toolkit "subtle Apple-UI settle" feel.

**Motion only. No added visual elements:** no grain, no paper texture, no noise, no glows, no lighting, no gradients, no vignettes, no colour grades, no blur, no film effects. If a technique needs any of those, leave it out. Show me the list and I'll pick which ones to add before you build.

## Where the files are
| What | Where |
|---|---|
| Six raw voiceovers | `ideas/ElevenLabs_2026-12-05T18_19_39_….mp3` through `…T18_22_32_….mp3` (6 files) |
| Scripts | `ideas/explainer-scripts.md` |
| Sources | `ideas/explainer-topics.md` |
| Starter build | `template/` (a clean gods-toolkit build) |
| SFX maker | `template/tools/make_sfx.py`, writes `assets/sfx.wav` |
| New-episode script | `bash tools/new-episode.sh <slug> [base-episode]` creates `episodes/<today>-<slug>/` |
| Episode voiceover | `episodes/<folder>/assets/voiceover.mp3`; spare takes go in `assets/vo-takes/` |

## Step 3: voiceover mapping and setup
The files are probably in script order by timestamp, but **confirm each one by transcribing it** (word-level, using the `/media-use` skill's transcript tool); you need the word timings anyway.

| Time stamp | Probable script | Slug | Raw length |
|---|---|---|---|
| T18_19_39 | 1 Bent Arms | `bent-arms` | 41.6s |
| T18_20_37 | 2 The Mankad Files | `mankad-files` | 48.0s |
| T18_21_11 | 3 Reverse Swing | `reverse-swing` | 41.3s |
| T18_21_34 | 4 The Six That Was Five | `six-that-was-five` | 42.8s |
| T18_22_07 | 5 Umpire's Call | `umpires-call` | 39.2s |
| T18_22_32 | 6 Lillee's Metal Bat | `lillee-metal-bat` | 39.9s |

**Length flag:** five of the six are under the 45s Myth Check floor. Don't speed them up. Tell me the lengths and ask whether to keep them or re-record. Also flag any line where the take differs from the script, drops a word, or reads a tag aloud.

For each script:
1. Create the episode from the right base:
   - `bash tools/new-episode.sh <slug> 2026-11-19-gods-toolkit` for the exhibit/story ones (Bent Arms, Mankad Files, Six That Was Five, Lillee's Metal Bat).
   - For Reverse Swing and Umpire's Call, start from `template/` and bring in the top-down pitch from `episodes/2026-11-21-spin-series/wrist-spin-v2/`, since the script tool can't take a nested base.
2. **Copy** (don't move) its mp3 to `assets/voiceover.mp3`. Leave the originals in `ideas/` until I say otherwise.
3. Write `script.md` from the matching section of `ideas/explainer-scripts.md`, plus the transcript timings and that topic's source links.
4. Set `meta.json`: `title`, `series: "myth-check"`, `status: "voiced"`.

Then stop and show me the six folders and the length table.

## Step 4: build (one episode at a time)
- Use the `cricket-reel` skill, and load `/hyperframes` before touching any composition.
- Write a `plan.md` shot list timed to the transcript, in the same format as gods-toolkit `plan.md`. **Get my OK before building.**
- Look: God's Toolkit's flat papercut. Flat colour fills, a darker card-thickness lip, torn tape, and one hard offset drop shadow (6px, 25% black). The God's Toolkit palette and character rig, and Anton plus Special Elite fonts (local files). Nothing else visual.
- Motion: the God's Toolkit 5 effects (spring pop, card swipe, stamp slam, zoom punch, blink gag), plus only the extras I approve from `ideas/papercut-motion.md`. At most 2 blink gags per reel, the ones named in the script's beats. Subtle idle on characters so nothing freezes.
- Structure: the Spin Series hook card in the first second, numbered or exhibit beats, quiz cards at the end, and a last frame that matches the first so it loops.
- Captions burned in throughout: a cream torn-tape card in Anton with the key word in red. Special Elite for date and label tags only.
- Instagram safe zone: all text and key art inside x 60–960, y 270–1440.
- Sound: voiceover plus synth sfx from `tools/make_sfx.py` only. No downloaded clips, no music.
- **Facts:** use only what's in the script and respect every guardrail:
  - Mankad: don't say whether Dean was warned.
  - 2019 final: keep Taufel's "unfair to call it the deciding moment"; never say robbed or gifted.
  - Lillee: no law number on screen.
- Token-lean:
  - Never Read an `index.html` whole; grep scene ids and read ranges.
  - Build all shots, run `npm run check`, snapshot the key moments and look at them, fix, then **render once**.
- When it's rendered:
  - set `status: "rendered"`
  - write `post.json` (caption, YT title, hashtags, the script's pinned comment)
  - add the hook to `docs/HOOKS.md`
  - ask me before starting the next one.

## Build order
Bent Arms → Mankad Files → Reverse Swing → Umpire's Call → Six That Was Five → Lillee's Metal Bat.

## Don't
- Don't edit `ideas/explainer-topics.md` or `ideas/explainer-scripts.md`, or other episodes' code.
- Don't change `template/` beyond deleting the four sfx files.
- Don't delete the raw voiceover mp3s in `ideas/`.
- Don't post anything; posting (`docs/AUTOMATION.md`) needs my go-ahead.
