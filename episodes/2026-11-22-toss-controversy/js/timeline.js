// ---------- timeline.js: 30s choreographed animation timeline ----------

// Prep all characters across all scenes
const CHARS = [
  "tilak1", "samad1", "ref1",
  "tilak2", "samad2",
  "ref3", "samad3",
  "samad4",
  "ref5", "tilak5", "samad5"
];
CHARS.forEach((id) => prep(id, { m: "flat" }));

// Arm prep for characters with moveable arms
armPrep("ref1Arm", 80, 260);
armPrep("ref1MicArm", 110, -15);
armPrep("ref3Arm", 145, -40);
armPrep("samad4Arm", 260, -90);
armPrep("samad4MicArm", 145, -40);

// Setup Captions animation from DOM data-start
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(
    el,
    { scale: 0.94, y: 18, opacity: 0 },
    { scale: 1, y: 0, opacity: 1, duration: 0.24, ease: SPRING, transformOrigin: "50% 100%" },
    t
  );
});

// Setup transition wipes
gsap.set("#wipe", { x: -1700 });
const WIPES = [4.5, 9.0, 14.0, 20.5, 25.5];
WIPES.forEach((t, i) => {
  const dir = i % 2 ? -1 : 1;
  tl.fromTo(
    "#wipe",
    { x: dir > 0 ? -1700 : 1300 },
    { x: dir > 0 ? 1300 : -1700, duration: 0.35, ease: "power1.inOut" },
    t - 0.18
  );
});

// ====================================================================
// SCENE 1: THE TOSS INTRO (0.0 -> 4.5s)
// ====================================================================
pop("#s1Board", 0.08, { y: 25, s: 0.85, d: 0.45 });
idle("tilak1", 0.2, 4.3, 4);
idle("samad1", 0.2, 4.3, 4);
idle("ref1", 0.2, 4.3, 5);

// Match referee introduces captains
face("ref1", 0.6, { m: "talk", brow: [-6, 6, -6], look: [0, 8] }, 0.12);
face("ref1", 1.8, { m: "smile", look: [-16, 4] }, 0.15);
face("tilak1", 1.2, { m: "smile", look: [14, 0] }, 0.15);
face("samad1", 1.5, { m: "smile", look: [-14, 0] }, 0.15);

// Referee winds up to toss the coin
armTo("ref1Arm", 3.2, 0.5, 100, 160);
face("ref1", 3.4, { m: "o", look: [0, -18], brow: [6, -6, -4] });
tl.to("#s1CoinHand", { y: -20, duration: 0.4 }, 3.5);


// ====================================================================
// SCENE 2: THE COIN FLIP (4.5 -> 9.0s)
// ====================================================================
// Coin parabola flip: launches at 4.6s, peaks at 5.5s, lands at 6.4s
gsap.set("#s2CoinGroup", { y: 0, scale: 0.9 });

// Flight up
tl.to("#s2CoinGroup", { y: -720, scale: 1.35, duration: 0.9, ease: "power2.out", transformOrigin: "50% 50%" }, 4.6);
// Flight down
tl.to("#s2CoinGroup", { y: 0, scale: 0.9, duration: 0.9, ease: "power2.in", transformOrigin: "50% 50%" }, 5.5);
// Bounce on turf
tl.to("#s2CoinGroup", { y: -50, duration: 0.14, ease: "power1.out", transformOrigin: "50% 50%" }, 6.4);
tl.to("#s2CoinGroup", { y: 0, duration: 0.16, ease: "power1.in", transformOrigin: "50% 50%" }, 6.54);

// Coin 3D flip effect (scaleX oscillation)
const flipReps = 12;
for (let i = 0; i < flipReps; i++) {
  const flipT = 4.6 + (i * 1.8) / flipReps;
  tl.to("#s2CoinGroup", { scaleX: 0.05, duration: 0.07, ease: "none", transformOrigin: "50% 50%" }, flipT);
  tl.to("#s2CoinGroup", { scaleX: 1.0, duration: 0.07, ease: "none", transformOrigin: "50% 50%" }, flipT + 0.07);
}

// Shadow scaling
tl.fromTo("#s2CoinShadow", { scale: 1.0, opacity: 0.6 }, { scale: 0.25, opacity: 0.2, duration: 0.9, ease: "power2.out", transformOrigin: CC }, 4.6);
tl.to("#s2CoinShadow", { scale: 1.0, opacity: 0.6, duration: 0.9, ease: "power2.in", transformOrigin: CC }, 5.5);

// Samad calls HEADS!
pop("#s2CallBubble", 4.9, { y: 20, s: 0.65, d: 0.35 });
face("samad2", 4.9, { m: "wide", eye: 1.15, brow: [-12, 12, -8], look: [-16, -18] });
face("tilak2", 4.8, { look: [16, -18], brow: [-4, 4, -4] });

// When coin lands, captains look down
face("samad2", 6.4, { look: [0, 20], m: "o" });
face("tilak2", 6.4, { look: [0, 20], m: "flat" });


// ====================================================================
// SCENE 3: THE WRONG CALL (9.0 -> 14.0s)
// ====================================================================
pop("#s3AnnounceCard", 9.15, { y: 25, s: 0.85, d: 0.4 });
face("ref3", 9.2, { m: "wide", eye: 1.1, brow: [-8, 8, -6], look: [0, 6] });
idle("ref3", 9.5, 13.8, 5);

// Referee holds mic to his mouth
armTo("ref3Arm", 9.2, 0.35, 145, -40);

// "WRONG CALL" Stamp slams in
gsap.set("#s3Stamp", { opacity: 0 });
tl.fromTo(
  "#s3Stamp",
  { scale: 1.8, opacity: 0, rotation: -16 },
  { scale: 1.0, opacity: 1, rotation: -8, duration: 0.22, ease: "power3.in", transformOrigin: CC },
  10.4
);
shake("#s3AnnounceCard", 10.6, 12);

// Samad reaction of utter disbelief
pop("#s3SamadReact", 10.5, { y: 30, s: 0.8, d: 0.4 });
face("samad3", 10.6, { m: "wobble", brow: [-18, 18, -14], eye: 1.25, look: [-18, -10] });
tl.to("#samad3 .sw", { opacity: 1, y: 24, duration: 0.3 }, 10.8);


// ====================================================================
// SCENE 4: SAMAD INTERVENES & POINTS (14.0 -> 20.5s)
// ====================================================================
face("samad4", 14.1, { m: "wide", brow: [-14, 14, -10], eye: 1.15, look: [20, 16] });
// Right arm points at coin
armTo("samad4Arm", 14.25, 0.4, 260, -90);
// Left arm holds mic right to mouth
armTo("samad4MicArm", 14.2, 0.3, 145, -40);

// "IT'S HEADS! IT'S HEADS!" bubble pops in
pop("#s4ShoutBubble", 14.35, { y: 20, s: 0.7, d: 0.35 });
tl.to("#s4ShoutBubble", { scale: 1.05, duration: 0.14, yoyo: true, repeat: 3, transformOrigin: CC }, 15.0);

// Magnifying Loupe zooms into the coin
pop("#s4Loupe", 15.2, { s: 0.3, d: 0.45 });
tl.to("#s4CoinGround", { scale: 1.18, duration: 0.3, ease: "power2.out", transformOrigin: CC }, 15.3);
tl.to("#s4Loupe", { rotation: 12, duration: 0.8, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: CC }, 15.5);


// ====================================================================
// SCENE 5: THE REVERSAL & NO HANDSHAKE (20.5 -> 25.5s)
// ====================================================================
pop("#s5OverturnCard", 20.65, { y: 20, s: 0.85, d: 0.35 });
idle("ref5", 20.8, 25.3, 4);
idle("tilak5", 20.8, 25.3, 4);
idle("samad5", 20.8, 25.3, 4);

// Slam stamp: CALL REVERSED!
gsap.set("#s5ReversedStamp", { opacity: 0 });
tl.fromTo(
  "#s5ReversedStamp",
  { scale: 1.8, opacity: 0, rotation: 12 },
  { scale: 1.0, opacity: 1, rotation: -5, duration: 0.22, ease: "power3.in", transformOrigin: CC },
  21.45
);
shake("#s5OverturnCard", 21.7, 12);

// Reactions
face("samad5", 21.6, { m: "grin", brow: [8, -8, -6], eye: 1.05 });
face("ref5", 21.5, { m: "flat", head: [0, 8] });
face("tilak5", 21.7, { m: "smile", look: [0, 0] });

// Protocol banner pops in
pop("#s5NoHandshake", 22.6, { y: 15, s: 0.85, d: 0.35 });
face("tilak5", 22.8, { look: [-16, 0] });
face("samad5", 22.8, { look: [16, 0] });


// ====================================================================
// SCENE 6: KICKER & DEBATE (25.5 -> 30.0s)
// ====================================================================
pop("#s6TopBoard", 25.6, { y: 20, s: 0.85, d: 0.4 });
// Giant coin rotates in center
tl.fromTo("#s6GiantCoin", { scale: 0.4, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 0.5, ease: "back.out(1.4)", transformOrigin: CC }, 25.7);
tl.to("#s6GiantCoin", { rotation: 360, duration: 3.5, ease: "power1.out", transformOrigin: CC }, 26.0);

// Debate Quiz card pops
pop("#s6QuizCard", 26.6, { y: 25, s: 0.85, d: 0.4 });

// Highlight option 1 and 2 in sync
tl.to("#s6QuizCard rect:nth-of-type(2)", { fill: "#D6E4F0", duration: 0.2, yoyo: true, repeat: 1 }, 28.0);
tl.to("#s6QuizCard rect:nth-of-type(3)", { fill: "#D6F0DE", duration: 0.2, yoyo: true, repeat: 1 }, 28.8);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
