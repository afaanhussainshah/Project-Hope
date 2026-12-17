---
name: cricket-reel
description: Make a new cricket reel (Instagram Reels + YouTube Shorts) in this folder, from story pick to script, HyperFrames build, render and post copy. Use whenever the user asks for a new video, reel, short, or episode, or to rework an existing one shorter.
---

# Cricket reel workflow (token-lean)

`docs/PLAYBOOK.md` is visual style only (read it before building, incl. the Instagram safe zone). Script shape, pace and timing: copy the winners `episodes/2026-11-19-gods-toolkit/script.md` + `plan.md`, `episodes/2026-11-21-spin-series/PLAN.md`, `episodes/2026-11-21-left-arm-pacers/SCRIPT.md`. New episodes start from `template/` (a clean copy of the gods-toolkit build). `docs/HOOKS.md` is optional.

## Stages: stop for approval at each ✋

1. **Story** (cheap). Use one standard WebSearch for the story and confirm the facts. Write 3 bullet facts plus the source link. ✋
2. **Script** (cheap, all in chat). Run `bash tools/new-episode.sh <slug> [base-episode]` (creates `episodes/<date>-<slug>/` from `template/`, or from a named episode to reuse its build), then fill `script.md` there: 3 hook options, a v3 script on the beat sheet, and post copy. **No fixed word budget: the story sets the length** (see "What works" in CLAUDE.md). Cut any line that doesn't earn its place. ≤4 `[pause]` and ≤2 `...`. Count words with tags stripped and print `words / 2.2 = est. seconds` in script.md (Alexis v3 ≈ 2.2 words/s). ✋ The user generates the ElevenLabs voiceover and drops it at `episodes/<date>-<slug>/assets/voiceover.mp3` (extra takes go in `assets/vo-takes/`).
3. **Timing.** `ffprobe` the voiceover. If it drags, tighten the script and get a new take. Don't speed up the audio past 1.1×. Get word timings from a transcript, not by reading the HTML.
4. **Build** (the expensive stage, keep it small).
   - The copied `index.html` is the base. **Never Read it whole** (80KB). `grep -n` for `id="` scene ids, `data-start`, `data-duration`, and `.cap`, then Read only the line ranges you change.
   - Reuse the existing look: **papercut only. No lighting, glows, beams, gradients or colour grades.** Flat card stock, torn edges (`sheet`), tape (`tape`), contact shadows (`.cut`), cards slapped down on twos (`slap`/`settle`, `steps()` easing), torn-paper wipes, Anton, and the torn cream caption card. Helpers: `card`, `sb` (scoreboard), `cloud`, `rain`, `kid` puppets. Change scene art, caption text, and timings. Delete leftover scenes instead of re-styling them.
   - Set the root `data-duration` to the voiceover length.
   - Load the `/hyperframes` skill only if you add a technique that isn't already in the file. Then read just the one reference you need.
5. **Check.** Run `npm run check`, then `npx hyperframes snapshot --at 1,8,14,27` and view the PNGs at a small scale. Fix, and re-snapshot only the frames that changed. ✋
6. **Render once** (always both 1080p and 4K, `npm run render`). Confirm duration fits the format with ffprobe. Fill the episode's `post.json` (see `docs/AUTOMATION.md`), set `meta.json` `status` to `rendered`, and add a row to the `docs/HOOKS.md` log (fill in stats after 24h).

## Token rules
- Script problems are fixed in the script stage. They never get rebuilt in HTML.
- One render per approved version. Use snapshots for every look-check.
- Don't re-read files that are already in context. Don't run `hyperframes lint --verbose` unless `check` fails.
- Don't redo platform research per episode. Keep all text inside the safe box x 60–960, y 270–1440.
