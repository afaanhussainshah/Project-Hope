# Automation + auto-posting

## The pipeline you're aiming for

```
[daily 9am scheduled Claude task]  → finds 2–3 cricket stories, writes scripts into new episode folders, pings you
[you, 2 min]                       → pick one, approve script
[ElevenLabs API]                   → voiceover.mp3            (manual today; automatable with an API key)
[Claude: cricket-reel skill]       → build → snapshot → render
[you, 1 min]                       → watch the render, approve
[poster]                           → Instagram Reel + YouTube Short, scheduled at your best hour
```

Keep humans on two gates: **story/script** and **final video**. This is news about real people, often teenagers. One wrong fact posted automatically costs more than a missed slot.

## Step 1: Auto-posting (do this first, biggest time saver)

### Option A: a posting service (recommended to start)
Use **Upload-Post**, **Blotato**, **Buffer**, or **Metricool**. You connect Instagram + YouTube once in their UI. Then either schedule from their dashboard or call one API endpoint with the MP4 + caption. It skips Meta app review and Google's API audit, and it can add TikTok later. Cost is a monthly fee; several have free or cheap tiers.

### Option B: direct APIs (free, more setup)
- **Instagram:** needs an Instagram **Business/Professional account linked to a Facebook Page**, and a Meta developer app with `instagram_content_publish`. The API takes a **public video URL**, not a file upload, so the MP4 has to be hosted somewhere first (e.g. a Cloudflare R2 bucket). The flow: create a `media_type=REELS` container → wait for `FINISHED` → `media_publish`. Limit: 100 API posts per 24h.
- **YouTube:** Google Cloud project + YouTube Data API v3 + OAuth. ⚠️ **Uploads from an unverified API project are stuck as *private*** until Google's compliance audit passes, so budget weeks for that. Vertical + ≤3 min → becomes a Short automatically.
- Either one can run from a small Python script or an **n8n** workflow (there are ready templates for "Airtable/Sheet → Reels + Shorts").

**My pick: Metricool.** It has a Claude connector, so Claude can schedule the post, read the analytics back, and get your best posting time without any scripts. Connect it from Claude's connector settings, then link IG + YouTube inside Metricool. Start with Option A this week. Move to B only if the fee bothers you once you're posting daily.

### What each episode produces for the poster
`episodes/<date>-<slug>/post.json`:
```json
{
  "video": "renders/<slug>.mp4",
  "cover": "renders/cover.png",
  "instagram": { "caption": "line1 keyword + hook\n\nbody…\n\n#U19AsiaCup #INDvPAK #cricket" },
  "youtube": { "title": "…", "description": "…", "tags": ["cricket"] },
  "publish_at": "2026-11-18T13:30:00+05:30"
}
```

## Step 2: Scheduled story-finding

In the Claude desktop app, a **scheduled task** can run daily in this folder with a prompt like:

> Use the cricket-reel skill, stages 1–2 only. Find the 3 most-discussed cricket stories from the last 24h, create an episode folder and script.md for each, and stop. Don't build or render.

That costs a few cents a day and you wake up to 3 ready scripts. Ask me to set it up when you want it. I'll need the time you want it to run.

## Step 3: Voiceover via API (optional)
Using the ElevenLabs API with your Alexis voice ID removes the download-and-drop step. You put the key in an env var (`ELEVENLABS_API_KEY`). I never handle it directly.

## Step 4: Close the loop with data
Pull the stats for each post after 24h into `data/posts-log.csv` (IG Insights API / YouTube Analytics API, or by hand). Review it weekly and update the hook bank in `docs/HOOKS.md` with what actually worked for your audience.

## Posting cadence
- 1 reel/day minimum, same video to IG + YT. Post news within hours of a story breaking.
- Leave the IG account free of watermarks or "Shorts"-branded endings. Upload clean files from `renders/` to both.
