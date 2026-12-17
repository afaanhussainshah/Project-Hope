# Crick Myths Central: visual style

Style only. Script format, timing and hooks come from the three winners: `episodes/2026-11-19-gods-toolkit/script.md` + `plan.md`, `episodes/2026-11-21-spin-series/PLAN.md`, `episodes/2026-11-21-left-arm-pacers/SCRIPT.md`.
Canvas 1080×1920, 30fps. Voiceover + at most 2 short meme SFX. **No music in the export** (added in-app).

## Look
- **Pure papercut. Flat colour only.** No grain, noise, paper texture, glow, lighting, beams, gradients, vignette or colour grade.
- Solid fills plus one hard offset drop shadow (6px, 25% black) on cut-out pieces.
- Cardboard feel from shape only: kraft panels (#C9A25E / #D69E73), slightly irregular cut edges, torn tape strips on captions, a darker 8px lip under cards.
- **Palette:** baggy green #1A4A3A, gold #F2CE6B, cream #EFE8D6, kraft #C9A25E / #D69E73, ink #1B1B1B, red #E0241B, sky #A9C8D8, pitch green #6F9A4B. England navy #1C2B3A, India blue #2F5DA8. Pakistan and SA use palette greens.
- **Two fonts only:** Anton (captions, headlines) and Special Elite (typewriter tags: dates, labels, evidence tags). Both local in `assets/fonts`. No Google Fonts link at render time.
- **Characters:** the shared rig (round head, flat cap/helmet, dot eyes, simple torso) from `js/lib.js`, with a subtle idle (breathing bob, blinks) so nothing freezes.

## Captions
- Burned in for the whole video. One torn-tape cream card, Anton, key word in red. Same size and same pop-in every time.
- One label style: Special Elite on a small kraft tag.
- Nothing else: no outlined, glowing, rotated or per-scene text styles.

## The only 5 effects
1. **Spring pop-in** (subtle, Apple-like): from scale 0.92 and/or 24–40px offset, `back.out(1.15)`, 0.35–0.45s. Exits `power2.in` 0.2s. No visible wobble. If it reads as a bounce, it is too much.
2. **Card swipe:** kraft panel slides across (0.35s) between exhibits/scenes.
3. **Stamp slam:** red ink stamp scales 1.6→1 with a 4-frame, 6px shake. For fines and verdicts.
4. **Zoom punch:** 1.0→1.12 push in 0.15s on a key word, springs back.
5. **Blink gag:** hard cut in, held 7–8 frames, hard cut out. Max 4 per video.

## Pace
- A cut or visual change every 1.5–2.5s, never a shot over 3s.
- Last frame matches the first so it loops.
- SFX: at most 2, cut short with a 60ms fade, about 6 dB under the voice. No whooshes, thuds or music. No crude or politically tied sounds.

## Instagram UI safe zone (new rule)
Instagram publishes no official spec; third-party guides disagree (top 14% to 250px, bottom 340 to 670px, right 120px). We use the conservative overlap:
- **Keep ALL text, captions, tags, stamps and faces inside x 60 to 960, y 270 to 1470.**
- Top 270px: Reels header and edit-mode chrome. Bottom 480px: username, caption, audio bar, and the bottom edit bar. Right 120px: like/comment/share rail.
- Caption card is bottom-anchored at y 1465 (single line about 1330-1465, two lines about 1245-1465). Keep art and in-art labels above y 1230.
- Background art may bleed full-frame; only readable/important things stay inside.
- Cover images: title in the centre so the profile-grid crop keeps it.
- Always check a snapshot against this box before render.

## Render rule (always)
Every episode is rendered twice: **1080p** (`--resolution portrait`, 1080x1920) and **4K** (`--resolution portrait-4k`, 2160x3840). Add `render:1080` / `render:4k` scripts to its `package.json` (`npm run render` runs both) and report both durations.

## Look upgrades (from Stokes episode)
- Vibrant flat backdrops: sunburst rays, dusk skies, hills, floodlights, a torn kraft footer band.
- Every scene has a hero cast plus bouncing crowd minis (`js/stage.js`: `mini`, `mcrowd`, `armsUp`, `burst`). No static slideshow cards: each scene has motion on its characters.
- In-art labels use the one red tag (`redTag`); the caption card sits at y 1200.

## Layout zones (full-screen, no overlaps)
Backgrounds fill the whole 1080x1920 frame (sky, sunburst, grass, floor). **Never use a brown/kraft band at the top or bottom.** Inside it:
- TOP y 300-680: scoreboard and red tag, one or the other side by side, never stacked on heads.
- MID y 690-950: crowd / extras row (minis), flags allowed.
- HERO eyeline y 1070 (heads 890-1200), pairs at x 250 and 830, scale 0.64-0.7; solo hero scale 0.8-0.9.
- BOTTOM y 1700+: foreground fans (decoration only, no text).
- Check every snapshot for overlaps (heads on heads, tags on crowd, stamps on faces) before render. Overlaps are the biggest recurring defect.

## Fonts, files, build
- Base episode: `template/` via `bash tools/new-episode.sh <slug>` (gods-toolkit build, modular `js/lib.js props.js scenes.js timeline.js`, ~10KB index.html). Never Read an `index.html` or js file whole: grep and read ranges.
- Timeline: `.clip` scenes with `data-start`/`data-duration`, registered on `window.__timelines`, seek-safe only (no `setTimeout`, CSS keyframe loops, or runtime `Math.random`).
- Times come from word-level timestamps of `assets/voiceover.mp3`. Root `data-duration` = voiceover length.
- Check with `npm run check` and `npx hyperframes snapshot --at ...`; render once.
- Original visuals only. No broadcast footage.
- Wording for real people: "reportedly", "according to", "claims". Never state unconfirmed things as fact.
