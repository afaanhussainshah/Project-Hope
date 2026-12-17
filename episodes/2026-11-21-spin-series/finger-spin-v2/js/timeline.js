// ---------- timeline v2: times from the Parakeet transcript of assets/voiceover.mp3 (43.23s) ----------
const ST = { 1: 6.24, 2: 12.24, 3: 17.28, 4: 22.72, 5: 29.36 };      // ball released on "the off break", "left-arm"...
const NAME_T = { 1: 5.68, 2: 11.68, 3: 16.64, 4: 22.08, 5: 28.72 };
const GRIP_T = { 1: 7.28, 2: 15.7, 3: 17.7, 4: 23.84, 5: 30.56 };
const CMP_T = { 1: 9.0, 2: 15.85, 4: 24.8, 5: 32.88 };
const DOT_T = { 1: 9.5, 2: 16.0, 3: 18.0, 4: 25.4, 5: 33.2 };
const SW = [5.4, 11.5, 16.5, 22.0, 28.6, 37.65];                       // slide swap points (content changes under the wipe)
const WIPES = [5.4, 11.5, 13.5, 15.62, 16.5, 18.2, 22.0, 26.25, 28.6, 34.1, 37.65];

// ---------- characters ----------
const ALL = ["i1", "i2", "i3", "i4", "i5", "i6", "i7", "p1", "p2", "p3", "p4", "p5", "bt", "eb", "aL", "aR", "sq", "iv", "me"];
ALL.forEach((id) => prep(id, { m: "flat" }));
["p1", "p2", "p3", "p4", "p5", "eb", "aL", "aR", "sq", "iv", "me"].forEach((id) => armPrep(id + "arm", 110, 330));
const POS = { i1: [170, 830, 0.5], i2: [540, 790, 0.5], i3: [910, 830, 0.5], i4: [330, 1240, 0.62], i5: [750, 1240, 0.62], i6: [80, 1330, 0.5], i7: [1000, 1330, 0.5] };
Object.entries(POS).forEach(([id, [x, y, s]]) => gsap.set(`#${id}w`, { x, y, scale: s, svgOrigin: "0 0", opacity: 0 }));
const CORNER = [150, 1790, 0.5], BAT = [930, 1790, 0.5];
["p1", "p2", "p3", "p4", "p5"].forEach((id) => gsap.set(`#${id}w`, { x: CORNER[0], y: CORNER[1], scale: CORNER[2], svgOrigin: "0 0", opacity: 0 }));
gsap.set("#btw", { x: BAT[0], y: BAT[1], scale: BAT[2], svgOrigin: "0 0", opacity: 0 });
gsap.set("#ebw", { x: 720, y: 720, scale: 0.17, svgOrigin: "0 0" });
// entrance on a wrapper whose x/y/scale are set with origin "0 0" (do not use pop() on these)
const enter = (id, t, [x, y, s], from = [0, 260], d = 0.55) =>
  tl.fromTo(`#${id}w`, { x: x + from[0], y: y + from[1], scale: s * 0.75, opacity: 0 }, { x, y, scale: s, opacity: 1, duration: d, ease: "back.out(1.6)", immediateRender: false }, t);
const leave = (id, t) => tl.to(`#${id}w`, { opacity: 0, duration: 0.15 }, t);
// bowling arm: wind up, whip over the top, release at t, follow through; held ball hides during the throw
const bowlArm = (id, t) => {
  armTo(id + "arm", t - 0.6, 0.45, 150, -300);
  armTo(id + "arm", t - 0.15, 0.15, 30, -440, "power2.in");
  armTo(id + "arm", t, 0.3, 100, 300, "power2.out");
  tl.set(`#${id}hb`, { opacity: 0 }, t);
  tl.set(`#${id}hb`, { opacity: 1 }, t + 0.9);
};

// captions (burned in, one style)
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
WIPES.forEach((t, i) => {
  const dir = i % 2 ? -1 : 1;
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18);
});
const hide = (sel, t, d = 0.2) => tl.to(sel, { opacity: 0, duration: d, ease: "power2.in" }, t);
const revealPath = (id, t, d) => tl.fromTo(`#${id}`, { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: d, ease: "none" }, t);
const flight = (ball, pathId, dy, t, total = 1.5) => {
  const l1 = PX - R0, l2 = Math.hypot(XE - PX, dy), d1 = (total * l1) / (l1 + l2);
  tl.set(`#${ball}`, { opacity: 1 }, t);
  tl.to(`#${ball}`, { x: PX, y: R1, duration: d1, ease: "none" }, t);
  tl.to(`#${ball}`, { x: XE, y: R1 + dy, duration: total - d1, ease: "none" }, t + d1);
  tl.to(`#${ball}`, { opacity: 0, duration: 0.15 }, t + total + 0.05);
  revealPath(pathId, t, total);
  tl.fromTo("#pmk", { scale: 1.6 }, { scale: 1, duration: 0.3, ease: "power2.out", transformOrigin: CC, immediateRender: false }, t + d1);
};
gsap.set("#blRef", { x: R0, y: R1, opacity: 0, transformOrigin: "0 0" });
Object.values(DEL).flat().forEach((o) => gsap.set(`#bl${o.id}`, { x: R0, y: R1, opacity: 0, transformOrigin: "0 0" }));
gsap.set(".conf", { opacity: 0 });
gsap.set("#cm3,#flick,#eGhost,#aArcL,#aArcR,#sqArc,#sqBall,#cBall,.cfx", { opacity: 0 });
gsap.set("#iB2,#nc1,#nc2,#nc3,#nc4,#nc5", { opacity: 1 });

// =========================================================== INTRO 0-5.45
pop("#iB1", 0.05, { y: -60, s: 0.6, d: 0.5 });
[["i2", 0.02, [0, -420]], ["i1", 0.1, [-520, 0]], ["i3", 0.18, [520, 0]], ["i4", 0.26, [0, 420]], ["i5", 0.34, [0, 420]], ["i6", 0.42, [-420, 0]], ["i7", 0.5, [420, 0]]]
  .forEach(([id, t, from]) => enter(id, t, POS[id], from, 0.6));
// wondering: darting eyes, tilted heads, "o" and wobbly mouths
const WON = {
  i1: [[0.3, { look: [-24, -10], brow: [-8, 8, -10], m: "o" }], [1.0, { look: [26, -12], head: [-8, 0] }], [1.7, { look: [0, -22], m: "wobble", head: [6, 0] }]],
  i2: [[0.3, { look: [0, -22], brow: [10, -10, -6], m: "flat" }], [1.1, { look: [-22, -6], head: [6, 0], m: "o" }], [1.8, { look: [20, 8], m: "wobble" }]],
  i3: [[0.4, { look: [22, -12], brow: [-8, 8, -10], m: "o" }], [1.3, { look: [-24, -12], head: [8, 0], m: "wobble" }], [2.0, { look: [0, -20], m: "flat" }]],
  i4: [[0.5, { look: [-22, 8], brow: [8, -8, -8], m: "flat" }], [1.2, { look: [22, -14], m: "o", head: [-8, 0] }], [1.9, { look: [0, 14], m: "wobble" }]],
  i5: [[0.5, { look: [24, -8], brow: [-10, 10, -8], m: "o" }], [1.4, { look: [-24, -14], head: [8, 0], m: "flat" }], [2.1, { look: [10, -22], m: "wobble" }]],
  i6: [[0.6, { look: [0, -20], brow: [10, -10, -6], m: "wobble" }], [1.5, { look: [24, 6], head: [-6, 0], m: "o" }]],
  i7: [[0.6, { look: [-22, -10], brow: [-8, 8, -8], m: "flat" }], [1.6, { look: [20, -18], m: "o", head: [8, 0] }]],
};
Object.entries(WON).forEach(([id, arr]) => { arr.forEach(([t, o]) => face(id, t, o, 0.14)); idle(id, 0.7, 2.4, 6); });
[["q1", 0.85], ["q2", 1.05], ["q3", 1.25], ["q4", 1.45], ["q5", 1.65], ["q6", 1.85]].forEach(([id, t]) => {
  pop("#" + id, t, { y: 30, s: 0.4, d: 0.45 });
  tl.to(`#${id}`, { rotation: 8, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: CC }, t + 0.45);
});
pop("#iSpin", 1.28, { y: -20, s: 0.5, d: 0.4 });
tl.to("#iSpinB", { rotation: 720, duration: 1.2, ease: "none", transformOrigin: CC }, 1.28);
// "Wrong." 2.48: stamp, confetti, everyone gasps
tl.fromTo("#iSt", { scale: 1.8, opacity: 0, rotation: -14 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.16, ease: "power3.in", svgOrigin: "0 0", immediateRender: false }, 2.48);
gsap.set("#iSt", { opacity: 0 });
shake("#iB1", 2.64, 16);
gsap.utils.toArray(".conf").forEach((el, i) => {
  const a = i * 0.39 + 0.2, r = 320 + (i % 4) * 130;
  tl.fromTo(el, { x: 0, y: 0, opacity: 1, scale: 0.5, rotation: 0 }, { x: Math.cos(a) * r, y: Math.sin(a) * r, rotation: (i % 2 ? 1 : -1) * 540, opacity: 0, scale: 1.3, duration: 1.0, ease: "power2.out", immediateRender: false }, 2.52);
});
["i1", "i2", "i3", "i4", "i5", "i6", "i7"].forEach((id, i) => {
  face(id, 2.48, { m: "wide", brow: [-16, 16, -14], eye: 1.18, look: [0, 0], head: [0, -8] }, 0.08);
  tl.to(`#${id} .sw`, { opacity: 1, y: 26, duration: 0.3 }, 2.55);
  tl.to(`#${id}w`, { x: "+=9", duration: 0.04, yoyo: true, repeat: 5, ease: "none" }, 2.6 + i * 0.02);
});
hide("#iSt", 3.05); hide("#iB1", 3.05);
// "Finger spin has five different tricks." 3.12: new board, grins, numbered chips on "five"
pop("#iB2", 3.12, { y: -60, s: 0.6, d: 0.5 });
["i1", "i2", "i3", "i4", "i5", "i6", "i7"].forEach((id, i) => {
  face(id, 3.12 + i * 0.03, { m: i % 2 ? "grin" : "smile", brow: [8, -8, -8], eye: 1.05, look: [0, -16], head: [0, 0] }, 0.12);
  tl.to(`#${id} .sw`, { opacity: 0, duration: 0.2 }, 3.2);
});
[1, 2, 3, 4, 5].forEach((n) => pop(`#nc${n}`, 4.24 + (n - 1) * 0.2, { y: 40, s: 0.3, d: 0.4 }));
["i1", "i2", "i3", "i4", "i5", "i6", "i7"].forEach((id, i) => tl.to(`#${id}w`, { y: "-=36", duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" }, 5.05 + i * 0.03));

// =========================================================== SLIDE 5.4 -> 43.4
[1, 2, 3, 4, 5].forEach((k, i) => pop(`#rl${k}`, 5.55 + i * 0.1, { y: 14, s: 0.8, d: 0.3 }));
pop("#gc", 5.75, { y: 40, s: 0.9, d: 0.4 });
pop("#cc", 5.85, { y: 40, s: 0.9, d: 0.4 });
enter("bt", 5.7, BAT);
face("bt", 5.7, { m: "flat", look: [-18, 4], brow: [6, -6, -4] }, 0.1);
idle("bt", 5.8, 37.6, 4);
[1, 2, 3, 4, 5].forEach((k) => {
  const W = SW[k - 1], tD = ST[k], arr = DEL[k], pid = "p" + k, total = k === 3 ? 0.9 : 1.5;
  if (k > 1) {
    DEL[k - 1].forEach((o) => {
      tl.set(`#sol${o.id}`, { opacity: 0 }, W);
      tl.set(`#dot${o.id}`, { opacity: 0.85 }, W);
      tl.to(`#bd${o.id}`, { opacity: 0.45, scale: 0.8, duration: 0.2, transformOrigin: CC }, W);
    });
    tl.set(`#gr${k - 1},#cm${k - 1},#t${k - 1}`, { opacity: 0 }, W);
    leave("p" + (k - 1), W);
  }
  pop(`#t${k}`, NAME_T[k], { y: 14, s: 0.9, d: 0.35 });
  enter(pid, NAME_T[k] + 0.05, CORNER);
  face(pid, NAME_T[k] + 0.1, { m: "smile", brow: [-6, 6, -6], eye: 1.04 }, 0.1);
  idle(pid, NAME_T[k] + 0.3, k === 3 ? 18.2 : k === 2 ? 13.5 : NAME_T[k] + 3.6, 4);
  bowlArm(pid, tD);
  face(pid, tD, { m: "grin", brow: [-14, 14, -10], eye: 1.1 }, 0.08);
  arr.forEach((o) => flight("bl" + o.id, "sol" + o.id, o.dy, tD, total));
  arr.forEach((o) => pop(`#bd${o.id}`, tD + total, { y: 0, s: 0.4, d: 0.35 }));
  pop(`#gr${k}`, GRIP_T[k], { y: 24, s: 0.9, d: 0.35 });
  if (CMP_T[k]) pop(`#cm${k}`, CMP_T[k], { y: 24, s: 0.9, d: 0.35 });
  pop(`#dt${k}`, DOT_T[k], { y: 0, s: 0.2, d: 0.4 });
  // the batter reads the ball as it arrives
  const reac = { 1: { look: [-14, 14], m: "o", head: [-8, 0] }, 2: { look: [-14, -14], m: "o", head: [8, 0] }, 3: { look: [0, 0], m: "wide", eye: 1.15, head: [0, -6] }, 4: { look: [-14, -8], m: "wobble", head: [6, 0] }, 5: { look: [0, 12], m: "wobble", eye: 1.1 } }[k];
  face("bt", tD + total, reac, 0.1);
  face("bt", tD + total + 1.1, { m: "flat", look: [-18, 4], head: [0, 0], eye: 1 }, 0.14);
});
tl.fromTo("#flick", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 31.0);
// summary at 37.65: five bowlers in a row, all paths from one release, then the quiz
const W6 = SW[5];
tl.set("#t5,#gr5,#cm5", { opacity: 0 }, W6);
Object.values(DEL).flat().forEach((o) => {
  tl.set(`#dot${o.id}`, { opacity: 0 }, W6);
  tl.set(`#sol${o.id}`, { opacity: o.id[0] === "5" ? 0.55 : 1 }, W6);
  tl.to(`#bd${o.id}`, { opacity: 1, scale: 1, duration: 0.2, transformOrigin: CC }, W6);
});
tl.set("#gc,#cc", { opacity: 0 }, W6);
const ROW = [95, 270, 445, 620, 795, 970];
["p1", "p2", "p3", "p4", "p5", "bt"].forEach((id, i) => {
  tl.set(`#${id}w`, { x: ROW[i], y: 1850, scale: 0.33, opacity: 1 }, W6 + 0.05);
  tl.fromTo(`#${id}w`, { y: 2000 }, { y: 1850, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, W6 + 0.1 + i * 0.07);
  if (id !== "bt") face(id, W6 + 0.3, { m: "smile", brow: [-6, 6, -6] }, 0.1);
});
tl.fromTo("#hd2", { scale: 1 }, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: CC }, 38.88);
tl.fromTo("#pmk", { scale: 1.8 }, { scale: 1, duration: 0.4, ease: "power2.out", transformOrigin: CC, immediateRender: false }, 38.88);
pop("#qz", 40.0, { y: 50, s: 0.92, d: 0.45 });
face("bt", 40.0, { m: "wobble", look: [-20, 6], eye: 1.1, brow: [-12, 12, -10] }, 0.1);
tl.to("#bt .sw", { opacity: 1, y: 22, duration: 0.3 }, 40.2);
[1, 2, 3, 4, 5].forEach((k, i) => {
  const t = 42.08 + i * 0.19;
  tl.fromTo(`#qh${k}`, { opacity: 0 }, { opacity: 0.85, duration: 0.1 }, t);
  tl.to(`#qh${k}`, { opacity: 0, duration: 0.15 }, t + 0.17);
  tl.to(`#p${k}w`, { y: "-=34", duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }, t);
});

// =========================================================== CUTAWAY: mirror image 13.5-15.62
pop("#aMir", 13.62, { y: -20, d: 0.35 }); pop("#aTagL", 13.7, { y: 20, d: 0.35 }); pop("#aTagR", 13.8, { y: 20, d: 0.35 });
["aL", "aR"].forEach((id) => {
  tl.fromTo(`#${id}w`, { y: 220, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 13.55);
  face(id, 13.6, { m: "smile", brow: [-8, 8, -6] }, 0.1);
  idle(id, 13.9, 15.5, 5);
  armTo(id + "arm", 13.7, 0.5, 150, -300);
  armTo(id + "arm", 14.3, 0.18, 30, -440, "power2.in");
  armTo(id + "arm", 14.48, 0.3, 100, 300, "power2.out");
  face(id, 14.3, { m: "grin", brow: [-14, 14, -10], eye: 1.1 }, 0.08);
  tl.set(`#${id}hb`, { opacity: 0 }, 14.48);
});
tl.fromTo("#aArcL,#aArcR", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 14.55);

// =========================================================== CUTAWAY: arm ball 18.2-22.0
SX.forEach((x, i) => gsap.set(`#es${i}`, { x, y: SY, transformOrigin: "0 0" }));
[505, 575].forEach((x, i) => gsap.set(`#eb${i}`, { x, y: 1060, transformOrigin: CC }));
pop("#eTagA", 18.45, { y: 20, d: 0.35 }); pop("#eTagB", 18.65, { y: 20, d: 0.35 });
tl.to("#ebw", { x: 640, y: 810, scale: 0.36, duration: 1.2, ease: "power1.in" }, 18.3);
tl.to("#eb .bob", { y: -34, duration: 0.236, ease: "sine.inOut", yoyo: true, repeat: 5 }, 18.3);
face("eb", 18.3, { m: "smile", brow: [-8, 8, -6] }, 0.1);
armTo("ebarm", 18.7, 0.5, 150, -300); armTo("ebarm", 19.25, 0.27, 30, -440, "power2.in"); armTo("ebarm", 19.52, 0.3, 100, 300, "power2.out");
face("eb", 19.52, { m: "wide", brow: [-16, 16, -10], eye: 1.12 }, 0.08);
tl.set("#ebhb", { opacity: 0 }, 19.52);
gsap.set("#efb", { x: eS[0][0], y: eS[0][1], scale: eS[0][2], opacity: 0, transformOrigin: "0 0" });
tl.set("#efb", { opacity: 1 }, 19.52);
const eD = 2.18;
for (let i = 1; i < eS.length; i++) tl.to("#efb", { x: eS[i][0], y: eS[i][1], scale: eS[i][2], duration: eD / (eS.length - 1), ease: "none" }, 19.52 + ((i - 1) * eD) / (eS.length - 1));
tl.fromTo("#eGhost", { opacity: 0 }, { opacity: 0.9, duration: 0.3 }, 19.6);
revealPath("eSolid", 19.52, eD);
push("kE", 18.2, 1.3, 1, 1.1, "50% 45%"); tl.fromTo("#kE svg", { scale: 1.1 }, { scale: 1.2, duration: eD, ease: "none", transformOrigin: "50% 62%" }, 19.52);
[0, 1, 2].forEach((i) => {
  const k = i === 1 ? 1 : 0.55, sd = i === 0 ? -1 : 1;
  tl.to(`#es${i}`, { x: "+=" + sd * 230 * k, y: "-=" + 190 * k, rotation: sd * 220 * k, duration: 0.24, ease: "power2.out" }, 21.7);
  tl.to(`#es${i}`, { y: "+=" + 330 * k, duration: 0.4, ease: "power2.in" }, 21.94);
});
[0, 1].forEach((i) => tl.to(`#eb${i}`, { x: "+=" + (i ? 1 : -1) * 260, y: "-=320", rotation: (i ? 1 : -1) * 540, duration: 0.45, ease: "power2.out" }, 21.7));
shake("#kE .cam", 21.7, 14);

// =========================================================== CUTAWAY: Saqlain 26.25-28.6
tl.fromTo("#sqw", { y: 240, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 26.3);
pop("#bBd", 26.4, { y: -50, s: 0.7, d: 0.5 });
face("sq", 26.4, { m: "smile", brow: [-8, 8, -6] }, 0.1); idle("sq", 26.7, 28.5, 5);
armTo("sqarm", 26.6, 0.5, 150, -300); armTo("sqarm", 27.05, 0.17, 30, -440, "power2.in"); armTo("sqarm", 27.22, 0.3, 100, 300, "power2.out");
face("sq", 27.05, { m: "grin", brow: [-14, 14, -10], eye: 1.1 }, 0.08);
tl.set("#sqhb", { opacity: 0 }, 27.22);
gsap.set("#sqBall", { x: 749, y: 1088, transformOrigin: "0 0" });
tl.set("#sqBall", { opacity: 1 }, 27.22);
[[830, 930], [910, 860], [990, 930]].forEach(([x, y], i) => tl.to("#sqBall", { x, y, duration: 0.3, ease: "none" }, 27.22 + i * 0.3));
tl.to("#sqBall", { rotation: 1080, duration: 0.9, ease: "none", transformOrigin: CC }, 27.22);
tl.fromTo("#sqArc", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 27.3);

// =========================================================== CUTAWAY: Iverson then Mendis 34.1-37.65
gsap.set("#mew", { opacity: 0 });
tl.fromTo("#ivw", { y: 240, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 34.15);
pop("#cB1", 34.25, { y: -50, s: 0.7, d: 0.5 });
face("iv", 34.25, { m: "smile", brow: [-8, 8, -6] }, 0.1); idle("iv", 34.6, 35.4, 5);
armTo("ivarm", 34.4, 0.4, 150, -300); armTo("ivarm", 34.75, 0.14, 30, -440, "power2.in"); armTo("ivarm", 34.89, 0.25, 100, 300, "power2.out");
tl.set("#ivhb", { opacity: 0 }, 34.89);
gsap.set("#cBall", { x: 749, y: 1088, transformOrigin: "0 0" });
tl.set("#cBall", { opacity: 1 }, 34.89);
tl.to("#cBall", { x: 980, y: 1040, duration: 0.45, ease: "power1.out" }, 34.89);
tl.to("#cBall", { opacity: 0, duration: 0.15 }, 35.4);
tl.fromTo(".cfx", { scale: 0.2, opacity: 1 }, { scale: 1.4, opacity: 0, duration: 0.4, ease: "power2.out", transformOrigin: CC, immediateRender: false }, 34.9);
hide("#cB1", 35.45); tl.to("#ivw", { x: -420, opacity: 0, duration: 0.3, ease: "power2.in" }, 35.4);
tl.fromTo("#mew", { x: 420, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)", immediateRender: false }, 35.55);
pop("#cB2", 35.6, { y: -50, s: 0.7, d: 0.5 });
face("me", 35.6, { m: "smile", brow: [-8, 8, -6] }, 0.1); idle("me", 35.9, 37.5, 5);
armTo("mearm", 36.0, 0.4, 150, -300); armTo("mearm", 36.4, 0.14, 30, -440, "power2.in"); armTo("mearm", 36.54, 0.25, 100, 300, "power2.out");
tl.set("#mehb", { opacity: 0 }, 36.54);
tl.set("#cBall", { opacity: 1, x: 749, y: 1088, rotation: 0 }, 36.54);
tl.to("#cBall", { x: 980, y: 1040, duration: 0.45, ease: "power1.out" }, 36.54);
tl.to("#cBall", { opacity: 0, duration: 0.15 }, 37.05);
tl.fromTo(".cfx", { scale: 0.2, opacity: 1 }, { scale: 1.4, opacity: 0, duration: 0.4, ease: "power2.out", transformOrigin: CC, immediateRender: false }, 36.55);
face("me", 36.54, { m: "grin", brow: [-14, 14, -10], eye: 1.1 }, 0.08);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
