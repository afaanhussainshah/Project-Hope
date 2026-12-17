// ---------- Lillee's Metal Bat: timeline (assets/voiceover.mp3, 39.88s; word times from assets/transcript.json) ----------
[["hkG", "smirk"], ["hk2G", "smirk"], ["bE1", "o"], ["bE2", "flat"], ["bL", "smirk"], ["cL", "grin"], ["dW1", "flat"], ["dW2", "flat"], ["dU", "flat"], ["eL", "flat"], ["fB", "frown"], ["gU1", "flat"], ["gU2", "o"], ["gB", "talk"], ["hL", "wide"], ["qL", "grin"]].forEach(([id, m]) => prep(id, { m }));

// shaken shots sit a touch oversize so no edge shows
gsap.set("#g1 .cam,#sH .cam,#sI .cam,#sJ .cam", { scale: 1.03, transformOrigin: "50% 50%" });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes into the beats
gsap.set("#wipe", { x: -1700 });
[[6.96, 1], [14.8, -1], [19.52, 1], [29.92, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none", immediateRender: false }, t - 0.18));

// a hung tag drops in and swings once
const hang = (id, t) => {
  tl.from(`#${id}W`, { y: -240, duration: 0.34, ease: "power3.out" }, t);
  swingTo(`#${id}`, t + 0.3, 0, 3.2);
};

// ===== A 0-6.96  hook: the walk, "wrong", no law
pop("#hkB", 0.08, { y: -30 });
tl.to("#hkLil", { y: -16, duration: 0.29, ease: "sine.inOut", yoyo: true, repeat: 21 }, 0.2);
tl.to("#hkBL", { y: -34, duration: 0.29, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0.2);
for (let k = 1; k < 11; k++) tl.to(k % 2 ? "#hkBR" : "#hkBL", { y: -34, duration: 0.29, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0.2 + k * 0.58);
autoBlink("hkG", 0.4, 6.96);
zoomPunch("sA", 3.06, 1.09);
face("hkG", 3.06, { brow: [-10, 10, -12], eye: 1.08 }, 0.1);
pop("#u80", 4.26, { y: -16 });
gsap.set("#nlSt", { transformOrigin: CC });
stampIn("#nlSt", 5.52, 0);
face("hkG", 5.7, { brow: [8, -8, 0], eye: 1, look: [-14, 6] }, 0.12);

// ===== B 6.96-11.36  1: Perth, Lillee walks out
hang("t1", 7.0);
pop("#bPl", 7.5, { y: -14 });
pop("#bF1", 7.2, { y: 30 });
pop("#bF2", 7.34, { y: 30 });
armPrep("bLA", 85, 40);
gsap.set("#bLm", { x: 620 });
tl.to("#bLm", { x: 0, duration: 1.7, ease: "power1.out" }, 9.1);
tl.to("#bLm", { y: -18, duration: 0.21, ease: "sine.inOut", yoyo: true, repeat: 7 }, 9.1);
gsap.set("#bNm", { opacity: 0 });
tl.fromTo("#bNm", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3, ease: SPRING, immediateRender: false }, 9.65);
alive("bL", 6.96, 11.36);
alive("bE1", 6.96, 11.36);
alive("bE2", 6.96, 11.36);
gsap.set("#bE1 .pupil,#bE2 .pupil", { x: 6 });
pop("#bEng", 10.45, { y: 16 });
face("bE1", 10.1, { look: [18, -2], brow: [-10, 10, -12], eye: 1.1 }, 0.12);
face("bE2", 10.5, { look: [18, -2], m: "o", brow: [-10, 10, -10] }, 0.12);

// ===== C 11.36-14.8  the aluminium bat, and who helped invent it
gsap.set("#bigBat", { transformOrigin: CC });
tl.from("#bigBat", { y: 900, rotation: -26, duration: 0.5, ease: "back.out(1.2)" }, 11.4);
pop("#cName", 11.8, { y: -14 });
pop("#cAl", 12.34, { y: -22 });
zoomPunch("sC", 12.4, 1.05);
pop("#cLm", 13.44, { y: 40 });
alive("cL", 13.44, 14.8);
gsap.set("#cL .pupil", { x: -14, y: -6 });
gsap.set("#cInv", { transformOrigin: CC });
stampIn("#cInv", 14.0, 0);

// ===== D 14.8-19.52  2: twelve days earlier, nobody blinked (they really don't)
hang("t2", 14.84);
pop("#dBat", 15.2, { y: 30 });
pop("#dCal", 15.86, { y: -24 });
pop("#dDays", 16.74, { s: 0.7, y: 0, d: 0.3 });
idle("dW1", 14.8, 19.52, 4);
idle("dW2", 15.0, 19.52, 4);
idle("dU", 15.2, 19.52, 4);
face("dW1", 17.5, { look: [14, 0] }, 0.5);
face("dU", 17.6, { look: [-14, 0] }, 0.5);
gsap.set("#dNf", { transformOrigin: CC });
stampIn("#dNf", 18.66, 0);
push("sD", 17.6, 1.92, 1, 1.04, "50% 45%");

// ===== E 19.52-22.08  3: the clang
hang("t3", 19.56);
armPrep("eLA", -150, 160);
pop("#eLm", 19.6, { y: 30 });
autoBlink("eL", 19.6, 20.4);
gsap.set("#eL .pupil", { x: -16, y: 4 });
gsap.set("#eBall", { x: -80, y: 640 });
tl.to("#eBall", { x: 318, duration: 0.7, ease: "none" }, 20.5);
tl.to("#eBall", { y: 1022, duration: 0.7, ease: "power1.in" }, 20.5);
tl.to("#eBall", { rotation: 540, duration: 0.7, ease: "none" }, 20.5);
// back from the gag: ball away, bat still ringing
tl.to("#eBall", { x: -120, y: 760, rotation: 0, duration: 0.5, ease: "power1.out" }, 21.52);
gsap.set("#eRg", { opacity: 0, svgOrigin: "300 1030" });
tl.set("#eRg", { opacity: 1 }, 21.52);
tl.fromTo("#eRg", { scale: 0.6 }, { scale: 1.12, duration: 0.5, ease: "power2.out", immediateRender: false }, 21.52);
shake("#eLm", 21.52, 14);
shake("#eLm", 21.7, 8);
face("eL", 21.54, { m: "o", eye: 1.1, brow: [-8, 8, -10], look: [-16, 12] }, 0.08);

// ===== gag 21.2-21.52  frying pan
tl.fromTo("#pan", { attr: { transform: "rotate(34)" } }, { attr: { transform: "rotate(-6)" }, duration: 0.1, ease: "power3.in", immediateRender: false }, 21.2);
gsap.set("#pBall", { x: 40, y: 520 });
tl.to("#pBall", { x: 190, y: 668, duration: 0.09, ease: "none" }, 21.2);
tl.to("#pBall", { x: 96, y: 800, rotation: -240, duration: 0.2, ease: "power2.out" }, 21.31);
gsap.set("#pTx", { transformOrigin: CC });
tl.fromTo("#pTx", { scale: 0.5 }, { scale: 1.06, duration: 0.14, ease: SPRING, immediateRender: false }, 21.28);
shake("#g1 .cam", 21.3, 14);

// ===== F 22.08-25.44  Brearley: it's damaging the ball
armPrep("fBA", 120, -90);
pop("#fBm", 22.12, { y: 30 });
alive("fB", 22.08, 25.44);
pop("#fNm", 22.5, { y: 16 });
armTo("fBA", 23.5, 0.3, 140, -150, "back.out(1.4)");
pop("#fSay", 23.86, { y: -24 });
gsap.set("#fMag", { transformOrigin: CC });
pop("#fMag", 24.24, { s: 0.6, y: 0 });
face("fB", 23.9, { m: "talk", brow: [-12, 12, -8], look: [16, -6] }, 0.1);
face("fB", 25.0, { m: "frown" }, 0.1);

// ===== G 25.44-27.12  the huddle, +10 minutes
pop("#gClk", 25.46, { y: -30 });
tl.fromTo("#gHand", { attr: { transform: "rotate(0)" } }, { attr: { transform: "rotate(60)" }, duration: 1.0, ease: "steps(4)" }, 25.5);
gsap.set("#gWedge", { opacity: 0 });
tl.to("#gWedge", { opacity: 1, duration: 0.15 }, 26.5);
gsap.set("#gTen", { transformOrigin: CC });
gsap.set("#gN3,#gN5,#gN8", { opacity: 0 });
[[0, 3, 25.75], [3, 5, 26.0], [5, 8, 26.2]].forEach(([a, b, t]) => { tl.set(`#gN${a}`, { opacity: 0 }, t); tl.set(`#gN${b}`, { opacity: 1 }, t); });
tl.set("#gN8", { opacity: 0 }, 26.4);
tl.fromTo("#gTen", { scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "power3.in" }, 26.4);
pop("#gU1w", 25.46, { y: 30 });
pop("#gU2w", 25.54, { y: 30 });
pop("#gBw", 25.62, { y: 30 });
gsap.set("#gU1w,#gU2w", { transformOrigin: "50% 100%" });
tl.to("#gU1w", { rotation: 7, x: 26, duration: 0.4, ease: SPRING }, 25.9);
tl.to("#gU2w", { rotation: -7, x: -26, duration: 0.4, ease: SPRING }, 25.95);
gsap.set("#gU1 .pupil", { x: 16 });
gsap.set("#gU2 .pupil", { x: -16 });
alive("gU1", 25.44, 27.12);
alive("gU2", 25.44, 27.12);
alive("gB", 25.44, 27.12);

// ===== H 27.12-29.92  furious: the metal bat is tossed, wood comes in
armPrep("hLA", SWAP.hx, SWAP.hy);
gsap.set("#hWd,#hFly", { opacity: 0 });
pop("#hLm", 27.14, { y: 30 });
pop("#hNm", 27.5, { y: 16 });
alive("hL", 27.12, 29.92, 6);
face("hL", 27.5, { brow: [18, -18, 6], m: "wide", eye: 1.06, head: [-5, 0] }, 0.1);
gsap.set("#hMad", { opacity: 0, transformOrigin: CC });
tl.fromTo("#hMad", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: SPRING, immediateRender: false }, 27.56);
shake("#sH .cam", 27.6, 10);
armTo("hLA", 28.3, 0.22, 140, -250, "power2.out");
const flyX = (140 - SWAP.hx) * SWAP.s, flyY = (-250 - SWAP.hy) * SWAP.s;
tl.set("#hAlu", { opacity: 0 }, 28.56);
tl.set("#hFly", { opacity: 1, x: flyX, y: flyY }, 28.56);
toss("#hFly", 28.56, 640, 330, -260, 0.72, 760);
tl.set("#hFly", { opacity: 0 }, 29.28);
tl.set("#hWd", { opacity: 1 }, 29.28);
armTo("hLA", 29.28, 0.16, SWAP.hx, SWAP.hy, "power3.in");
shake("#sH .cam", 29.44, 9);
face("hL", 29.4, { m: "frown", brow: [12, -12, 4], head: [0, 0], look: [20, -4] }, 0.12);
tl.to("#hMad", { opacity: 0, duration: 0.2 }, 29.5);

// ===== I 29.92-34.16  4: the laws get rewritten
hang("t4", 29.96);
pop("#pg", 30.0, { y: 40 });
pop("#yr", 30.5, { y: -12 });
gsap.set("#gap", { transformOrigin: CC });
tl.to("#gap", { scale: 1.05, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1 }, 30.5);
gsap.set("#pen", { opacity: 0, x: 220, y: 120 });
tl.to("#pen", { opacity: 1, x: 0, y: 0, duration: 0.3, ease: "power3.out" }, 30.76);
tl.to("#pen", { x: -90, duration: 0.09, ease: "sine.inOut", yoyo: true, repeat: 7 }, 31.06);
tl.to("#pen", { opacity: 0, x: 260, y: 140, duration: 0.3, ease: "power2.in" }, 32.1);
gsap.set("#mbw", { transformOrigin: CC });
stampIn("#mbw", 32.92, 0);
shake("#sI .cam", 33.08, 11);

// ===== J 34.16-36.72  sounds like a myth. it happened.
pop("#hmB", 34.22, { y: -30 });
pop("#jA", 34.5, { y: 30 });
pop("#jW", 34.62, { y: 30 });
gsap.set("#ihSt", { transformOrigin: CC });
stampIn("#ihSt", 35.84, 0);
shake("#sJ .cam", 36.0, 8);

// ===== Q 36.72-40.65  genius or gimmick
armPrep("qLA", 150, 20);
pop("#qT", 36.78, { y: -30 });
pop("#qLm", 36.86, { y: 30 });
alive("qL", 36.72, 40.65);
layDown("#qc1,#qc2", 37.7, 0.12);
face("qL", 38.6, { look: [8, 18], brow: [-6, 6, -8] }, 0.12);
zoomPunch("sQ", 39.3, 1.04);

// ===== X 40.65-41.1  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
