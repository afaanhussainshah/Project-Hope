# Papercut motion: research and effect list

Motion only. Nothing here adds a visual element: no grain, texture, noise, glow, lighting, gradient, vignette, grade, blur or film effect. Anything that needed one was dropped (see "Left out" at the bottom).
Researched 2026-12-06 with web search. Sources are at the end.

## What the research says (short)
- **Cutout = rigid pieces on pivots.** Toon Boom's cut-out guides describe the job as: break the character into parts, attach them in a hierarchy, and set each part's pivot. Motion is pieces rotating about pivots and sliding, not drawings changing shape.
- **Arcs.** Limbs move in arcs, pivoting on their joints (NFB, Disney's 12 principles). A straight-line move of a hand reads as sliding paper, not a swinging arm.
- **Squash and stretch** is the first of Disney's 12 principles. The rule is constant volume: wider means shorter. A rigid card can't squash, so in cutout it belongs on soft or round things (ball, puppet body) and on a card only as the tiny "give" when it lands.
- **Anticipation, follow-through, overshoot.** A small counter-move before the action; loose parts keep moving after the main piece stops; the piece passes its mark slightly and settles. Easy-ease alone looks mechanical (motion-design tutorials, School of Motion).
- **Ones, twos, threes.** On ones = a new pose every frame (smooth). On twos = each pose held 2 frames, the stop-motion default at 24 or 30 fps; threes and fours look choppier and more stuttered. No source I found states the frame rate South Park or a paper-cutout show uses, so treat twos as a style choice to test, not a rule.
- **Apple-style settle.** Apple's "Animate with springs" (WWDC23) uses two numbers: duration and bounce. Bounce 0 means no overshoot; their code samples call 0.15 a small bounce and 0.3 a large one. God's Toolkit's `back.out(1.15)` sits in the "small bounce" family (my approximation; GSAP and SwiftUI springs aren't the same maths).
- **GSAP eases.** `power1–4` set the strength of the curve; `.out` decelerates into rest (entrances), `.in` accelerates away (exits, falls), `.inOut` for moves from A to B. `back.out(n)` overshoots by an amount set by n. `steps(n)` holds values for stop-motion timing. A plain function also works as an ease, which lets us mix steps with a curve.
- **Paper wipes in After Effects** are mostly a wipe matte plus a torn edge plus a paper texture. Keep the motion (the panel moving, the sheet tearing apart along the edge shape we already draw) and drop the texture and rough-edge filters.

### How much `back.out(n)` overshoots
Peak overshoot is 4n³ / (27(n+1)²) of the travel (from GSAP's back formula). On a pop from scale 0.92, 4.9% of the 0.08 travel is 0.4% of size, which is why the God's Toolkit pop reads as a settle, not a bounce.

| ease | overshoot of travel | reads as |
|---|---|---|
| `back.out(0.5)` | 0.8% | almost none |
| `back.out(1)` | 3.7% | settle |
| **`back.out(1.15)`** | **4.9%** | **God's Toolkit settle (current SPRING)** |
| `back.out(1.3)` | 6.2% | settle with a touch of snap (flips, hinges) |
| `back.out(1.5)` | 8.0% | visible bounce, limit for one-off accents |
| `back.out(1.7)` (GSAP default) | 10% | cartoon bounce, too much here |

At 30 fps: 1 frame = 0.033s, 2 frames = 0.067s, 3 frames = 0.1s.

## Ease rules for every move (not an effect, just how to apply them)
| Move | Ease | Time |
|---|---|---|
| Enter and settle | `back.out(1.15)` (or `power3.out` for no overshoot) | 0.35–0.45s |
| Exit | `power2.in` | 0.16–0.2s |
| A to B on screen | `power2.inOut` | 0.3–0.5s |
| Fall / slam into contact | `power3.in` | 0.14–0.22s |
| Idle bob, slow drift | `sine.inOut` (yoyo) | 0.8–1s per half-cycle |
| Slow camera push | `none` | whole shot |
| Never | `elastic`, `bounce`, `back.out` above 1.5 | |

## The God's Toolkit five (unchanged)
GT1 spring pop · GT2 card swipe · GT3 stamp slam · GT4 zoom punch · GT5 blink gag (max 2 per reel), plus the idle bob and blinks. Helpers: `pop`, `drop`, `stampIn` + `shake`, `zoomPunch`, `swipe`, `idle`, `autoBlink` in `js/lib.js` / `js/timeline.js`.

## Candidate extras (pick by number)
Fit with the God's Toolkit settle: ✅ fits · ◐ fits only where noted · ✗ doesn't fit.
Snippets are written for `js/lib.js` (they use its `tl`, `CC` and `SPRING`). They're starting values; each gets checked in snapshots at build time.

### M1 Anticipation nudge ✅
A 3-frame counter-move before the main action: down before a jump or pop-up, back before a throw, up before a stamp. Small: 6–8px or 3% scale.
- Ease and time: `power1.in`, 0.1s; the main move starts right after.
- Uses: a puppet before it moves, the stamp lifting before GT3 slams, a bowler before release.
```js
const antic = (sel, t, o = {}) =>
  tl.to(sel, { x: o.x ?? 0, y: o.y ?? 8, scale: o.s ?? 0.97, duration: o.d ?? 0.1, ease: "power1.in", transformOrigin: o.origin || "50% 100%" }, t);
```

### M2 Pop-out with a swell ✅
The exit version of GT1: a 2-frame swell to 104%, then shrink and fade. Reads as a piece being plucked off the board.
- Ease and time: `power1.out` 0.06s, then `power2.in` 0.16s.
- Uses: clearing a beat before the next one, quiz cards leaving.
```js
const popOut = (sel, t) => {
  tl.to(sel, { scale: 1.04, duration: 0.06, ease: "power1.out", transformOrigin: CC }, t);
  tl.to(sel, { scale: 0.9, opacity: 0, duration: 0.16, ease: "power2.in" }, t + 0.06);
};
```

### M3 Follow-through swing ✅
A piece hanging off another (a typewriter tag on a bag, tape, a cap, a held prop) lags its parent and swings once, then settles. One counter-swing, no wobble.
- Ease and time: `power2.out` 0.1s to 4°, then `back.out(1.6)` 0.32s back to 0 (passes 0 by about 0.4°).
- Uses: evidence-bag tags, the quiz-card tape, the bat in a puppet's hand.
```js
const swing = (sel, t, deg = 4, origin = "50% 0%") => {
  gsap.set(sel, { transformOrigin: origin });
  tl.to(sel, { rotation: deg, duration: 0.1, ease: "power2.out" }, t);
  tl.to(sel, { rotation: 0, duration: 0.32, ease: "back.out(1.6)" }, t + 0.1);
};
```

### M4 Squash on landing ◐ (soft things only)
On contact: 2 frames at 96% height and 103% width from the bottom edge, then spring back. Same 3% cap God's Toolkit gives characters. Not on rigid cards (use M5).
- Ease and time: `power2.out` 0.067s, then `back.out(1.15)` 0.2s.
- Uses: the ball landing, a puppet landing a hop, the clang ball off the metal bat.
```js
const squash = (sel, t, a = 0.04) => {
  gsap.set(sel, { transformOrigin: "50% 100%" });
  tl.to(sel, { scaleY: 1 - a, scaleX: 1 + a * 0.75, duration: 0.067, ease: "power2.out" }, t);
  tl.to(sel, { scaleY: 1, scaleX: 1, duration: 0.2, ease: SPRING }, t + 0.067);
};
```

### M5 Card slap ✅
A rigid card dropped onto the desk: falls 60px with a slight tilt, lands flat, holds 1 frame, gives 3px and settles. No squash.
- Ease and time: `power3.in` 0.14s down, 1-frame hold, 0.13s settle.
- Uses: caption-adjacent cards, scoreboard cards ("241 = 241", "15 = 15"), Bradman's quote card.
```js
const slap = (sel, t, o = {}) => {
  tl.fromTo(sel, { y: -(o.h ?? 60), rotation: o.r0 ?? -4, opacity: 0 }, { y: 0, rotation: o.r ?? 0, opacity: 1, duration: 0.14, ease: "power3.in" }, t);
  tl.to(sel, { y: -3, duration: 0.05, ease: "power1.out" }, t + 0.173);
  tl.to(sel, { y: 0, duration: 0.08, ease: "power1.in" }, t + 0.223);
};
```

### M6 Heavy drop with impact ✅ (once per reel)
The God's Toolkit "Exhibit 6" drop, made reusable: falls from above at 105% size (closer to camera), lands with an M4-size give, and the pieces around it hop 6px. Pair with a thud from `make_sfx.py`.
- Ease and time: `power3.in` 0.22s, then 3% give, neighbours `power1.out` 0.05s up and back.
- Uses: the big 15° protractor (Bent Arms), the "MUST BE WOOD" book (Lillee).
```js
const heavyDrop = (sel, t, near = null) => {
  tl.fromTo(sel, { y: -260, scale: 1.05, opacity: 1 }, { y: 0, scale: 1, duration: 0.22, ease: "power3.in" }, t);
  tl.to(sel, { scaleY: 0.97, scaleX: 1.02, duration: 0.067, ease: "power2.out", transformOrigin: "50% 100%" }, t + 0.22);
  tl.to(sel, { scaleY: 1, scaleX: 1, duration: 0.2, ease: SPRING }, t + 0.287);
  if (near) tl.to(near, { y: -6, duration: 0.05, ease: "power1.out", yoyo: true, repeat: 1 }, t + 0.22);
};
```

### M7 Lift-off ✅ (shadow part optional ◐)
The reverse of a drop: the piece rises 10px and grows to 105% (coming off the table towards camera), then leaves with a slight turn.
- Ease and time: `power2.out` 0.1s, then `power2.in` 0.3s out of frame.
- Optional ◐: grow the existing hard shadow offset while it's lifted (no blur, nothing new, just the same shadow moving further). Say if you want it; it's off by default.
- Uses: clearing the evidence desk, the law page leaving, cards exiting upward.
```js
const liftOff = (sel, t, dir = -1) => {
  tl.to(sel, { scale: 1.05, y: -10, duration: 0.1, ease: "power2.out", transformOrigin: CC }, t);
  tl.to(sel, { y: dir * 1400, rotation: dir * 6, duration: 0.3, ease: "power2.in" }, t + 0.1);
};
```

### M8 Table slide ✅
A cutout pushed in flat across the desk from off frame, decelerating like paper on card stock, a 2° tilt straightening as it stops.
- Ease and time: `power3.out` 0.38s (swap to `back.out(1.1)` for a hint of settle).
- Uses: evidence bags arriving, the ball sliding into the macro, the "THROW RELEASED" freeze card.
```js
const slideIn = (sel, t, from = -1200, d = 0.38) =>
  tl.from(sel, { x: from, rotation: from < 0 ? -2 : 2, duration: d, ease: "power3.out" }, t);
```

### M9 2D card flip ✅
Squeeze the card to its edge, swap the face, open it back up. Flat scaleX only, no 3D perspective, so it stays papercut.
- Ease and time: front `power2.in` 0.13s to scaleX 0; back `back.out(1.3)` 0.15s from 0 to 1.
- Uses: the 13 tags flipping red (Bent Arms), quiz cards turning over, "6" flipping to "5" (Six That Was Five), "NOT OUT" staying "NOT OUT" (Umpire's Call).
```js
const flip = (front, back, t, d = 0.28) => {
  gsap.set([front, back], { transformOrigin: CC });
  tl.to(front, { scaleX: 0, duration: d * 0.45, ease: "power2.in" }, t);
  tl.fromTo(back, { scaleX: 0 }, { scaleX: 1, duration: d * 0.55, ease: "back.out(1.3)" }, t + d * 0.45);
};
```

### M10 Hinge at the joint ✅
Limbs and lids rotate about their pivot so the end travels an arc; the child part (forearm, held prop) starts 1–2 frames late. Today `armTo` slides the hand in a straight line; this is the arc version for big swings.
- Ease and time: `power2.inOut` 0.25–0.35s ending on `back.out(1.3)`; child offset 0.04s.
- Uses: the elbow brad turning to 14° (Bent Arms), the umpire's finger going up, Bradman's nod, the buffing hand (Reverse Swing), the law-book cover opening.
```js
const hinge = (sel, t, deg, pivot, d = 0.3) => {
  gsap.set(sel, { svgOrigin: pivot }); // pivot in SVG units, e.g. the shoulder "430 820"
  tl.to(sel, { rotation: deg, duration: d, ease: "back.out(1.3)" }, t);
};
```

### M11 Thrown arc ✅
A thrown or deflected piece: steady sideways travel, up then down on separate eases, spin at a constant rate. Reads as a real parabola with no motion path plugin.
- Ease and time: x `none`; y `power2.out` up, `power2.in` down; rotation `none`. 0.5–0.7s.
- Uses: Lillee's bat spinning off frame, the ball off Stokes' bat, the ball passed down the line (Reverse Swing).
```js
const toss = (sel, t, dx, peak, dy, d = 0.6, spin = 540) => {
  tl.to(sel, { x: "+=" + dx, rotation: "+=" + spin, duration: d, ease: "none" }, t);
  tl.to(sel, { y: "-=" + peak, duration: d / 2, ease: "power2.out" }, t);
  tl.to(sel, { y: "+=" + (peak + dy), duration: d / 2, ease: "power2.in" }, t + d / 2);
};
```

### M12 Lay-down stagger ✅
Several pieces placed one after another, like laying cards on a table: GT1 with a stagger.
- Ease and time: `back.out(1.15)` 0.38s each, 0.03–0.08s apart (0.03 for 23 puppets, 0.08 for 4 quiz cards).
- Uses: the 23-puppet line-up, quiz cards, the three exhibit bags, the boundary tally marks.
```js
const layDown = (sel, t, each = 0.06) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.from(sel, { scale: 0.92, opacity: 0, y: "+=28", duration: 0.38, ease: SPRING, stagger: each }, t);
};
```

### M13 On twos ◐ (puppet limbs and gags only)
Hold each pose 2 frames (15 poses a second at 30 fps) while keeping the ease's spacing, so a puppet moves like hand-shot cutout. Mixed with the smooth settle it looks deliberate only if it's limited to the puppets; captions, cards and camera stay smooth. Threes (10 poses a second) is choppier still and doesn't fit.
- Ease: any base ease, quantised in time.
- Uses: walk-outs (Lillee), bowling and throwing arms, the blink gags.
```js
const twos = (base = "power2.inOut", d = 0.4, fps = 15) => {
  const f = gsap.parseEase(base), n = Math.max(1, Math.round(d * fps));
  return (p) => (p >= 1 ? 1 : f(Math.floor(p * n) / n));
};
// tl.to("#armL", { rotation: -40, duration: 0.4, ease: twos("power2.inOut", 0.4) }, t);
```

### M14 Swipe variants ✅ (a, b, c) and ◐ (d)
GT2 today moves the kraft panel at a constant speed (`ease: "none"`, 0.36s).
- **a. Eased swipe** ✅: `power2.inOut`, 0.42s. The panel is fastest entering and leaving and slowest while it covers the frame, so the cut hides under it.
- **b. Push swipe** ✅: the new scene's sheet pushes the old one off, both moving together, `power3.inOut` 0.34s. For beats on the same set (the top-down pitch, One → Two → Three).
- **c. Tear-apart** ✅: the top sheet is two halves cut along the `torn()` edge we already draw; they slide apart ±700px with ±4° tilt, `power2.in` 0.3s, 0.03s apart. For the Mankad law page (UNFAIR PLAY tears off, RUN OUT underneath) and the tally sheet shredding (strips drop on `power2.in`, 0.03s stagger, ±8°).
- **d. Drop-cover** ◐: a kraft panel drops from the top (`power3.in` 0.2s), holds 2 frames, lifts off downward. Heavier than a swipe; use once at most, for the "Sounds like a myth. It happened." turn.
```js
const swipeEased = (t, dir = 1) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.42, ease: "power2.inOut" }, t - 0.21);
const tearApart = (left, right, t) => {
  tl.to(left, { x: -700, rotation: -4, duration: 0.3, ease: "power2.in" }, t);
  tl.to(right, { x: 700, rotation: 4, duration: 0.3, ease: "power2.in" }, t + 0.03);
};
```

## Left out
- **Boil / jitter** (pieces twitching 1–2px every 3 frames, the hand-shot stop-motion tremble) ✗: motion only, but it fights the clean Apple settle and makes captions look unstable.
- **`elastic.out` and `bounce.out`** ✗: multiple wobbles, against the "no second bounce" rule.
- **Smear frames and motion blur** ✗: they're drawn distortions or blur, i.e. new visual elements.
- **Paper texture, roughen-edges filters, lights and 3D shadow boxes** from the After Effects paper tutorials ✗: visual additions.
- **3D card flips with perspective** ✗: they add depth shading and a camera feel; M9's flat flip replaces them.

## My suggestion
Take M1, M3, M5, M8, M9, M11, M12 and M14a + M14c. They cover what the six scripts need (tags flipping, cards landing, a bat thrown, a page tearing, a line-up) and all stay inside the settle feel. M6 once per reel where a script has a single big "verdict" object. Skip M13 unless you want the puppets to feel more hand-shot; if so, limbs only.

## Sources
- GSAP eases: https://gsap.com/docs/v3/Eases · ease visualizer: https://gsap.com/community/ease-visualizer
- GSAP SteppedEase: https://gsap.com/docs/v3/Eases/SteppedEase · stepped plus eased (forum): https://gsap.com/community/forums/topic/21339-steppedease-with-easing/
- Apple, WWDC23 "Animate with springs": https://developer.apple.com/videos/play/wwdc2023/10158/
- Toon Boom Harmony, cut-out animation workflow (breakdown, rigging, pivots): https://docs.toonboom.com/help/harmony-12-2/paint/animation-workflow/cut-out_animation_workflow.html · transform tool and pivots: https://docs.toonboom.com/help/harmony-24/premium/cut-out-animation/about-transform-tool.html
- Cutout animation overview (South Park's paper origins): https://en.wikipedia.org/wiki/Cutout_animation · Adobe on cut-out animation: https://www.adobe.com/uk/creativecloud/animation/discover/cut-out-animation.html
- Disney's 12 principles: https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation · NFB on arcs and joints: https://blog.nfb.ca/blog/2015/03/20/12-principles-animation/
- Follow-through in motion design: https://www.schoolofmotion.com/tutorials/follow-through-tutorial
- Shooting on twos: https://stopmotionstudio.com/en/manual/Shooting_on_Twos · ones, twos and threes: https://publish.obsidian.md/mister-chad/animation/animating+on+the+ones%2C+two%2C+and+threes
- Paper rip transition (After Effects; only the motion is used): https://www.nobledesktop.com/learn/after-effects/paper-rip-transition
- 2D scaleX vs 3D card flips: https://3dtransforms.desandro.com/card-flip · https://dev.to/auroratide/a-more-realistic-card-flip-animation-3k9m

Note on the sources: none of them gives cutout-specific timings. The times and ease values above are my settings for 30 fps and the God's Toolkit settle, not quoted figures; the overshoot table is computed from GSAP's formula.
