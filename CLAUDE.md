# Cricket reels

Channel **Crick Myths Central**. Every episode is a self-contained HyperFrames project (1080×1920, ElevenLabs v3 voiceover, paper-cutout SVG style). HyperFrames renders one folder at a time, so episodes never share files: shared code lives in `template/`, and each new episode gets a copy of it.

## Layout
```
episodes/<YYYY-MM-DD>-<slug>/   one reel each: index.html, js/, assets/, renders/, script.md, meta.json, post.json
  assets/voiceover.mp3          the take in use; other takes in assets/vo-takes/, songs in assets/music/
template/                       clean starter (gods-toolkit build): new episodes copy this
tools/new-episode.sh            bash tools/new-episode.sh <slug> [base-episode]
docs/                           PLAYBOOK (visual style), HOOKS (hook library + log), AUTOMATION (posting), HYPERFRAMES (CLI reference)
ideas/                          topic research and backlog
inbox/                          raw drops from the user (references, screenshots) not yet assigned to an episode
_trash/                         duplicates removed during cleanup; safe to empty
```
`meta.json` carries `series` (news | myth-check | sounds-like-a-myth | stat-wars) and `status` (script → voiced → built → rendered → posted).

## Rules
- New video or reel → use the `cricket-reel` skill. No fixed length per series: the story sets the length, and it runs only as long as every line earns its place (see "What works" below). Estimate with Alexis v3 ≈ 2.2 spoken words/s.
- `docs/PLAYBOOK.md` is visual style only (look, effects, Instagram safe zone). Script shape, pacing and timing follow the winners: `episodes/2026-11-19-gods-toolkit/script.md`, `episodes/2026-11-21-spin-series/PLAN.md`, `episodes/2026-11-21-left-arm-pacers/SCRIPT.md`.
- Instagram safe zone: all text and key art inside x 60–960, y 270–1440.
- HyperFrames commands and skills → `docs/HYPERFRAMES.md`. Run `npm run check` / `render` from inside the episode folder.
- Sound: voiceover plus synth sfx only, made by `tools/make_sfx.py` (in `template/tools/`, copied into each episode) into `assets/sfx.wav`. Add new synth sounds there when a beat needs one. Keep sfx sparse and under the voice. No downloaded clips, no music. The downloaded meme clips (bone-crack, crack, fahh, i-got-this-fahh) were deleted everywhere on 2026-12-06 and their `<audio>` tags and `build_audio.py` uses removed, so older episodes re-render without them.
- Never Read an episode's `index.html` whole. Grep for scene ids and read ranges.
- Folder names: lowercase kebab-case, no spaces, date prefix from when the episode started.

## What works (research, Dec 2026)
Full notes and sources: `ideas/2026-12-research-30-ideas.md`. Re-check once a quarter.
- **Sends are the reach lever on Instagram.** Mosseri names watch time, likes per reach and sends per reach as the top signals, and sends per reach correlates most with reaching non-followers. Write every reel so someone forwards it: it settles an argument, starts one, or is a "did you know" for a specific friend. Name that person in script.md ("send trigger").
- **Judge by retention, not length.** The first 1–3s decide whether the reel gets shown. After that, length only hurts if a line doesn't earn its place. Re-hook every 6–8s with a new number, reveal or turn.
- **On YouTube, read engaged views.** Since 24 Aug 2026 public views count from the first frame, so the public number is inflated. Engaged views (Studio → Advanced) is the real one.
- **Explain the why, not the clip.** Cricket short-form in 2026 is flooded with match-moment and reaction content (nearly a million creators around IPL 2026). Our lane is mechanism, rules and origin stories, which papercut suits and footage channels don't do.
- **Each category earns a different action:** explainers get saves, history gets sends, stats get comments. Match the closing line to it. Vary the ending question; don't reuse "one or two" every time.
- **Series make followers.** Show the series name in the first frame and number related reels (part 1, part 2).
- **Mute-proof.** Most viewing is sound-off: the on-screen text alone must carry the hook and the payoff.
- **Accuracy is the brand.** Every reel gets a pinned sources comment. Stats show the sample window and qualification on screen. Disputed details are said as disputed.
- **Borrowed techniques:** open on a paradox, then rebuild the intuition (science explainers); hold back the name until late (forgotten-figure history shorts); one chart, one twist, one question (sports-analytics shorts).
