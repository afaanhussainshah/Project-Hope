// ---------- timeline: cut to assets/voiceover.mp3 (41.80s, word timings from transcription) ----------
[["bowC", "smirk"], ["batC", "flat"], ["batD", "o"], ["batH", "wobble"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#wAhand,#wIhand", { svgOrigin: "540 720" });
gsap.set("#segDec,#timerC,#gapR", { transformOrigin: "0% 50%" });
gsap.set("#stBow,#stNick,#ringE,#xC,#xD,#xH1,#xH2,#brk,#bookm,.sp2,#gloveF,#stB,#stN", { transformOrigin: CC });
gsap.set("#ballFwrap,#ballF", { transformOrigin: CC });

// ---- captions ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// ---- card swipes ----
gsap.set("#wipe", { x: -1700 });
[[5.0, 1], [11.9, -1], [18.3, 1], [24.7, -1], [29.0, 1], [35.2, -1], [39.6, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.0  stopwatch, half a second
pop("#wAhand", 0.02, { y: 0, s: 0.9, d: 0.3 });
tl.to("#wAhand", { rotation: 180, duration: 2.4, ease: "none" }, 2.3);
tl.fromTo("#ballA", { x: 0 }, { x: 720, duration: 2.4, ease: "none" }, 2.3);
tl.to("#wAarc", { opacity: 1, duration: 0.01 }, 4.5);
zoomPunch("sA", 0.35, 1.07);
zoomPunch("sA", 4.3, 1.08);
push("sA", 0, 5, 1, 1.04);

// ===== B 5.0-7.4  the decision comes first
pop("#brdB", 5.05, { y: 50, d: 0.42 });
tl.fromTo("#segAll", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out", transformOrigin: "0% 50%" }, 5.3);
tl.fromTo("#segDec", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, 5.7);
shake("#sB .cam", 6.3, 10);
push("sB", 5.0, 2.4, 1, 1.05);

// ===== C 7.4-11.9  release to bat
face("bowC", 7.4, { look: [20, 4], brow: [-6, 6, -2] });
face("batC", 7.4, { look: [-20, 4], brow: [-8, 8, -4], lid: 0.15 });
idle("bowC", 7.4, 11.9, 4); idle("batC", 7.4, 11.9, 4);
pop("#tagRel", 7.6, { y: 30 });
tl.fromTo("#timerC", { scaleX: 0 }, { scaleX: 1, duration: 3.35, ease: "none" }, 7.9);
tl.to("#ballC", { x: 340, duration: 2.4, ease: "none" }, 7.9);
tl.to("#ballC", { y: 300, duration: 2.4, ease: "power2.in" }, 7.9);
tl.to("#ballC", { x: 530, duration: 0.95, ease: "none" }, 10.3);
tl.to("#ballC", { y: 120, duration: 0.95, ease: "power2.out" }, 10.3);
stampIn("#xC", 10.3, 0);
pop("#tagBat", 10.8, { y: 30 });
shake("#sC .cam", 11.3, 8);
zoomPunch("sC", 11.3, 1.06);

// ===== D1 11.9-14.9  eyes jump ahead to the bounce
pop("#brdD", 12.0, { y: 50, d: 0.42 });
face("batD", 12.0, { look: [-10, 10], brow: [-6, 6, -4], m: "o" });
tl.to("#ballD", { x: 400, duration: 1.9, ease: "none" }, 12.2);
tl.to("#ballD", { y: 220, duration: 1.9, ease: "power2.in" }, 12.2);
face("batD", 12.9, { look: [30, -22], eye: 1.08, brow: [-10, 10, -8] }, 0.08);
stampIn("#xD", 13.9, 0);
zoomPunch("sD1", 13.9, 1.07);
idle("batD", 11.9, 14.9, 4);
blink("batD", 12.5);
push("sD1", 11.9, 3, 1, 1.04, "50% 70%");

// ===== D2 14.9-18.3  line and length
tl.fromTo("#ballD2", { y: 0 }, { y: -480, duration: 3.0, ease: "none" }, 15.2);
pop("#lineArr", 15.1, { y: 0, s: 0.9 });
pop("#lenArr", 15.6, { y: 0, s: 0.9 });
pop("#earlyBr", 17.0, { y: 0, s: 0.9 });
push("sD2", 14.9, 3.4, 1, 1.04);

// ===== E1 18.3-20.75  just outside off
tl.fromTo("#ballE1", { y: 0 }, { y: -550, duration: 1.7, ease: "none" }, 18.6);
pop("#offTag", 19.7, { y: 0, s: 0.9 });
push("sE1", 18.3, 2.45, 1, 1.04);

// ===== E2 20.75-24.7  too close, too wide
pop("#tagClose", 21.0, { y: 0, s: 0.9 });
pop("#tagWide", 22.6, { y: 0, s: 0.9 });
tl.fromTo("#ringE", { scale: 0.6, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.5, ease: "power2.out", yoyo: true, repeat: 5 }, 20.9);
push("sE2", 20.75, 3.95, 1, 1.04);

// ===== F1 24.7-26.8  bowled
tl.to("#ballFwrap", { x: 640, y: 780, duration: 0.5, ease: "power1.in" }, 25.5);
tl.to("#ballF", { x: 0, duration: 0.01 }, 25.5);
tl.to("#stFb1", { x: -260, y: -380, rotation: -140, duration: 0.6, ease: "power2.out" }, 26.0);
tl.to("#stFb2", { x: 260, y: -420, rotation: 150, duration: 0.6, ease: "power2.out" }, 26.0);
shake("#sF1 .cam", 26.0, 16);
stampIn("#stBow", 26.2, 0);
tl.set("#stB", { opacity: 1 }, 0);
push("sF1", 24.7, 2.1, 1, 1.04);

// ===== F2 26.8-29.0  nick
tl.to("#ballF2", { x: 400, duration: 0.7, ease: "none" }, 27.3);
tl.to("#ballF2", { x: 610, y: 280, duration: 0.5, ease: "power1.out" }, 28.0);
tl.fromTo(".sp2", { scale: 0.2, opacity: 1 }, { scale: 1.3, opacity: 0, duration: 0.35, ease: "power2.out" }, 28.0);
shake("#sF2 .cam", 28.0, 12);
stampIn("#stNick", 28.3, 0);
push("sF2", 26.8, 2.2, 1, 1.04);

// ===== G1 29.0-31.3  the corridor
tl.fromTo("#corr", { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.5, ease: "power2.out", transformOrigin: "50% 0%" }, 29.5);
pop("#corrTag", 30.2, { y: 0, s: 0.9 });
push("sG1", 29.0, 2.3, 1, 1.04);

// ===== G2 31.3-35.2  not a strip, a gap in time
tl.set("#notG", { opacity: 0 }, 0);
tl.fromTo("#notG", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 0.95, duration: 0.25, ease: SPRING, transformOrigin: "50% 50%" }, 32.6);
gsap.set("#gapG", { x: 1300 });
tl.to("#pitG", { x: -1300, duration: 0.4, ease: "power2.in" }, 33.4);
tl.to("#gapG", { x: 0, duration: 0.45, ease: "power2.out" }, 33.55);
tl.fromTo("#gapR", { scaleX: 0.7 }, { scaleX: 1, duration: 0.3, ease: SPRING }, 34.2);
tl.fromTo("#brk", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 34.4);
zoomPunch("sG2", 34.4, 1.06);

// ===== H1 35.2-37.5  not the stumps
tl.fromTo("#xH1", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: SPRING }, 36.0);
tl.fromTo("#xH2", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: SPRING }, 36.2);
shake("#sH1 .cam", 36.2, 10);
push("sH1", 35.2, 2.3, 1, 1.04);

// ===== H2 37.5-39.6  guess
face("batH", 37.5, { look: [-24, -10], brow: [-12, 12, -8], head: [-5, 0] });
pop("#qL", 37.6, { y: 30 });
face("batH", 38.2, { look: [24, -10], head: [5, 0] });
pop("#qP", 38.2, { y: 30 });
face("batH", 38.9, { look: [0, -4], head: [0, 0], brow: [8, -8, -6] });
idle("batH", 37.5, 39.6, 4);
push("sH2", 37.5, 2.1, 1, 1.04, "50% 70%");

// ===== I 39.6-41.8  loop to the stopwatch
gsap.set("#wIhand", { rotation: 180 });
gsap.set("#ballI", { x: 720 });
pop("#bookm", 40.1, { y: -30 });
tl.to("#wIhand", { rotation: 360, duration: 0.5, ease: "power2.inOut" }, 41.2);
tl.to("#ballI", { x: 0, duration: 0.5, ease: "power2.inOut" }, 41.2);
push("sI", 39.6, 2.2, 1, 1.03);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
