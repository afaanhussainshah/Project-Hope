// ---------- The Six That Was Five: timeline (assets/voiceover.mp3, 42.84s; word times from assets/transcript.json) ----------
[["bE", "flat"], ["bN", "flat"], ["stk", "wide"], ["ump", "flat"], ["ba1", "o"], ["ba2", "o"], ["fld", "flat"], ["tau", "flat"], ["qE", "smile"], ["qN", "flat"]].forEach(([id, m]) => prep(id, { m }));

// shaken shots sit a touch oversize so no edge shows
gsap.set("#g1 .cam,#sE .cam,#sG .cam,#sI .cam,#sJ .cam", { scale: 1.03, transformOrigin: "50% 50%" });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes into the beats
gsap.set("#wipe", { x: -1700 });
[[5.28, 1], [26.16, -1], [34.24, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none", immediateRender: false }, t - 0.18));

// ===== A 0-5.28  Lord's, 241 = 241, the cup goes to England
pop("#hkB", 0.08, { y: -30 });
gsap.set("#hkTr,#hkL,#hkR,#hkSc", { transformOrigin: CC });
tl.to("#hkTr", { y: -34, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1 }, 1.2);
tl.to("#hkL", { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, 2.4);
tl.to("#hkR", { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, 2.64);
zoomPunch("sA", 3.28, 1.08);
shake("#hkSc", 3.3, 12);
toss("#hkTr", 4.08, -269, 150, 0, 0.48, -360);
tl.to("#hkL", { scale: 1.2, duration: 0.2, ease: SPRING }, 4.56);

// ===== B 5.28-9.68  1: the final, both make 241
pop("#b1", 5.36, { y: -30 });
pop("#bEn", 5.46, { y: 30 });
pop("#bNz", 5.56, { y: 30 });
pop("#bPl", 5.9, { y: -14 });
alive("bE", 5.28, 9.68);
alive("bN", 5.28, 9.68);
gsap.set("#bE .pupil", { x: 13 });
gsap.set("#bN .pupil", { x: -13 });
flipCard("#bLF", "#bLB", 8.08);
flipCard("#bRF", "#bRB", 8.22);
gsap.set("#bEq", { opacity: 0, transformOrigin: CC });
tl.fromTo("#bEq", { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: "power3.in", immediateRender: false }, 8.5);
zoomPunch("sB", 8.68, 1.05);
face("bE", 8.7, { m: "o", brow: [-10, 10, -10], eye: 1.08 }, 0.1);
face("bN", 8.8, { m: "o", brow: [-10, 10, -10], eye: 1.08 }, 0.1);

// ===== C 9.68-14.48  2: the last over, the dive, off the bat to the rope
pop("#b2", 9.76, { y: -30 });
gsap.set("#stkMv", { x: 420, y: -96, rotation: 22, transformOrigin: CC });
tl.to("#stkMv", { x: 290, y: -90, duration: 1.5, ease: "none" }, 9.7);
tl.to("#stkMv", { y: -108, duration: 0.19, ease: "sine.inOut", yoyo: true, repeat: 7 }, 9.7);
tl.to("#stkMv", { x: 0, rotation: 0, duration: 1.2, ease: "power2.out" }, 11.25);
tl.to("#stkMv", { y: 0, duration: 0.8, ease: "power2.in", overwrite: false }, 11.28);
pop("#stkN", 11.84, { y: 16 });
face("stk", 11.9, { look: [-18, 10], brow: [-10, 10, -8] }, 0.1);
gsap.set("#cBall", { x: 1170, y: 600 });
toss("#cBall", 10.96, -940, 130, 462, 1.6, -720);
// off the bat: skips away to the rope
tl.to("#cBall", { x: 880, rotation: "+=900", duration: 0.98, ease: "power1.out" }, 12.86);
tl.to("#cBall", { y: 880, duration: 0.24, ease: "power2.out" }, 12.86);
tl.to("#cBall", { y: 975, duration: 0.22, ease: "power2.in" }, 13.1);
tl.to("#cBall", { y: 830, duration: 0.22, ease: "power2.out" }, 13.32);
tl.to("#cBall", { y: 788, duration: 0.3, ease: "power1.inOut" }, 13.54);
tl.to("#rope", { y: -16, duration: 0.07, ease: "power1.out", yoyo: true, repeat: 1 }, 13.82);
zoomPunch("sC", 13.84, 1.06);
face("stk", 13.0, { look: [18, -14], m: "o" }, 0.12);

// ===== gag 12.56-12.86  pinball flipper
tl.fromTo("#flpL", { attr: { transform: "rotate(26)" } }, { attr: { transform: "rotate(-32)" }, duration: 0.09, ease: "power3.out", immediateRender: false }, 12.58);
gsap.set("#pbBall", { x: 480, y: 1130 });
tl.to("#pbBall", { x: 740, y: 560, rotation: 300, duration: 0.18, ease: "power1.out" }, 12.64);
gsap.set("#pbTx", { transformOrigin: CC });
tl.fromTo("#pbTx", { scale: 0.5 }, { scale: 1.06, duration: 0.14, ease: SPRING, immediateRender: false }, 12.64);
shake("#g1 .cam", 12.66, 14);

// ===== D 14.48-16.08  the umpires give six
pop("#ump", 14.52, { y: 30 });
alive("ump", 14.48, 16.08);
armTo("umL", 15.12, 0.24, -20, -650, "back.out(1.3)");
armTo("umR", 15.15, 0.24, 20, -650, "back.out(1.3)");
slap("#six", 15.45, 90, -7);
face("ump", 15.2, { m: "talk", brow: [-8, 8, -8] }, 0.1);
zoomPunch("sD", 15.62, 1.05);

// ===== E 16.08-19.28  freeze: not crossed when the throw was released
alive("ba1", 16.08, 18.5);
alive("ba2", 16.08, 18.5);
alive("fld", 16.08, 18.4);
gsap.set("#ba1 .pupil", { y: 14 });
gsap.set("#ba2 .pupil", { y: -14 });
armPrep("fldA", 80, -430);
tl.fromTo("#runA", { y: -75 }, { y: 20, duration: 2.46, ease: "none" }, 16.08);
tl.fromTo("#runB", { y: 75 }, { y: -20, duration: 2.46, ease: "none" }, 16.08);
pop("#nc", 17.36, { y: 16 });
armTo("fldA", 17.8, 0.4, -60, -330, "power2.out");
armTo("fldA", 18.34, 0.16, 200, -300, "power3.in");
tl.set("#fldA .held", { opacity: 0 }, 18.46);
gsap.set("#eBall,#thr", { opacity: 0 });
gsap.set("#eBall", { x: 262, y: 645 });
tl.set("#eBall", { opacity: 1 }, 18.46);
tl.to("#eBall", { x: 318, y: 744, duration: 0.1, ease: "none" }, 18.46);
tl.set("#thr", { opacity: 1 }, 18.57);
gsap.set("#frz", { opacity: 0, transformOrigin: CC });
tl.fromTo("#frz", { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.12, ease: "power2.out", immediateRender: false }, 18.56);
gsap.set("#trSt", { transformOrigin: CC });
stampIn("#trSt", 18.58, 0);
shake("#sE .cam", 18.74, 7);

// ===== F 19.28-26.16  Taufel: five, and unfair to call it the decider
pop("#tau", 19.34, { y: 30 });
alive("tau", 19.28, 26.16);
pop("#tauN", 20.2, { y: 16 });
slap("#fiveSix", 22.08, 90, -5);
face("tau", 22.0, { brow: [8, -8, 0], m: "talk" }, 0.1);
face("tau", 22.7, { m: "flat" }, 0.1);
pop("#unf", 23.36, { y: 36 });
face("tau", 23.4, { brow: [-10, 10, -10], head: [-4, 0], look: [18, 2] }, 0.14);
zoomPunch("sF", 23.62, 1.04);
face("tau", 25.0, { look: [0, 0], head: [0, 0] }, 0.14);

// ===== G 26.16-30.32  3: super over, 15 each
pop("#b3", 26.28, { y: -30 });
layDown("#ov0,#ov1,#ov2,#ov3,#ov4,#ov5", 26.7, 0.09);
heavyDrop("#so1", 28.0);
heavyDrop("#so2", 28.2, "#so1");
gsap.set("#soEq", { transformOrigin: CC, opacity: 0 });
tl.fromTo("#soEq", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.24, ease: SPRING, immediateRender: false }, 28.68);
gsap.set("#tdSt", { transformOrigin: CC });
stampIn("#tdSt", 29.14, 0);
shake("#sG .cam", 29.3, 9);

// ===== H 30.32-34.24  4: boundary count, England
pop("#b4", 30.4, { y: -30 });
pop("#sheet", 30.5, { y: 40 });
gsap.set("#barE,#barN", { transformOrigin: "50% 100%" });
tl.fromTo("#barE", { scaleY: 0.001 }, { scaleY: 1, duration: 0.8, ease: "power2.out" }, 31.62);
tl.fromTo("#barN", { scaleY: 0.001 }, { scaleY: 1, duration: 0.55, ease: "power2.out" }, 31.62);
pop("#moreT", 32.34, { y: 20 });
heavyDrop("#hTr", 33.4, "#sheet");
zoomPunch("sH", 33.64, 1.05);

// ===== I 34.24-37.6  the shredder
pop("#dt", 34.34, { y: -30 });
tl.fromTo("#shFeed", { y: 0 }, { y: 302, duration: 1.45, ease: "power1.inOut" }, 35.28);
tl.fromTo("#shOut", { y: 100 }, { y: 402, duration: 1.45, ease: "power1.inOut" }, 35.28);
tl.to("#shred", { x: 6, duration: 0.05, ease: "none", yoyo: true, repeat: 27 }, 35.3);
for (let k = 0; k < SH.n; k++) {
  gsap.set(`#stp${k}`, { transformOrigin: "50% 0%" });
  tl.to(`#stp${k}`, { rotation: (k - 4.5) * 2.4 + (rnd() - 0.5) * 6, y: 8 + rnd() * 34, duration: 0.6, ease: "power2.out" }, 36.35 + rnd() * 0.3);
}
gsap.set("#scr", { transformOrigin: CC });
stampIn("#scr", 36.4, 0);
shake("#sI .cam", 36.56, 9);

// ===== J 37.6-40.08  sounds like a myth. it happened.
pop("#hmB", 37.66, { y: -30 });
pop("#hmTr", 37.84, { y: 30 });
gsap.set("#ihSt", { transformOrigin: CC });
stampIn("#ihSt", 39.04, 0);
shake("#sJ .cam", 39.2, 8);

// ===== Q 40.08-43.6  who really won
pop("#qT", 40.14, { y: -30 });
pop("#qEn", 40.22, { y: 30 });
pop("#qNz", 40.32, { y: 30 });
pop("#qTr", 40.44, { y: 24 });
alive("qE", 40.08, 43.6);
alive("qN", 40.08, 43.6);
layDown("#qc1,#qc2", 40.9, 0.1);
face("qE", 41.5, { look: [18, 6], brow: [6, -6, -6] }, 0.12);
face("qN", 41.9, { look: [-18, 6], brow: [-6, 6, -6] }, 0.12);
zoomPunch("sQ", 42.26, 1.04);

// ===== X 43.6-44.05  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
