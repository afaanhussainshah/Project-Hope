// ---------- wrist spin timeline: times from the Parakeet transcript of assets/voiceover.mp3 (45.32s) ----------
const ST = { 1: 6.64, 2: 11.68, 3: 19.92, 4: 24.72, 5: 32.96 };
const TOT = { 1: 1.5, 2: 1.0, 3: 1.0, 4: 1.5, 5: 1.5 };
const NAME_T = { 1: 6.08, 2: 11.12, 3: 19.36, 4: 24.4, 5: 32.32 };
const GRIP_T = { 1: 7.68, 2: 12.1, 3: 20.0, 4: 25.68, 5: 33.6 };
const CMP_T = { 1: 8.9, 4: 27.6, 5: 35.84 };
const DOT_T = { 1: 9.3, 2: 12.6, 3: 20.9, 4: 28.0, 5: 36.9 };
const SW = [6.0, 11.0, 19.3, 24.3, 32.3, 39.28];
const WIPES = [6.0, 11.0, 12.8, 16.0, 19.3, 21.0, 24.3, 29.8, 32.3, 39.28];
const IDLE_END = { 1: 11.0, 2: 12.8, 3: 21.0, 4: 29.8, 5: 39.2 };

// ---------- characters ----------
const ALL = ["i1", "i2", "i3", "i4", "i5", "i6", "i7", "p1", "p2", "p3", "p4", "p5", "bt", "eb", "aL", "aR", "sq", "iv"];
ALL.forEach((id) => prep(id, { m: "flat" }));
["p1", "p2", "p3", "p4", "p5", "aL", "aR", "sq", "iv"].forEach((id) => armPrep(id + "arm", 110, 330));
const POS = { i1: [170, 830, 0.5], i2: [540, 790, 0.5], i3: [910, 830, 0.5], i4: [330, 1240, 0.62], i5: [750, 1240, 0.62], i6: [80, 1330, 0.5], i7: [1000, 1330, 0.5] };
Object.entries(POS).forEach(([id, [x, y, s]]) => gsap.set(`#${id}w`, { x, y, scale: s, svgOrigin: "0 0", opacity: 0 }));
const CORNER = [150, 1790, 0.5], BAT = [930, 1790, 0.5];
["p1", "p2", "p3", "p4", "p5"].forEach((id) => gsap.set(`#${id}w`, { x: CORNER[0], y: CORNER[1], scale: CORNER[2], svgOrigin: "0 0", opacity: 0 }));
gsap.set("#btw", { x: BAT[0], y: BAT[1], scale: BAT[2], svgOrigin: "0 0", opacity: 0 });
const enter = (id, t, [x, y, s], from = [0, 260], d = 0.55) =>
  tl.fromTo(`#${id}w`, { x: x + from[0], y: y + from[1], scale: s * 0.75, opacity: 0 }, { x, y, scale: s, opacity: 1, duration: d, ease: "back.out(1.6)", immediateRender: false }, t);
const leave = (id, t) => tl.to(`#${id}w`, { opacity: 0, duration: 0.15 }, t);
const bowlArm = (id, t) => {
  armTo(id + "arm", t - 0.6, 0.45, 150, -300);
  armTo(id + "arm", t - 0.15, 0.15, 30, -440, "power2.in");
  armTo(id + "arm", t, 0.3, 100, 300, "power2.out");
  tl.set(`#${id}hb`, { opacity: 0 }, t);
  tl.set(`#${id}hb`, { opacity: 1 }, t + 0.9);
};
const bowlHere = (id, tw, tr) => { // windup at tw, release at tr (cutaways)
  armTo(id + "arm", tw, tr - tw - 0.17, 150, -300);
  armTo(id + "arm", tr - 0.17, 0.17, 30, -440, "power2.in");
  armTo(id + "arm", tr, 0.3, 100, 300, "power2.out");
  tl.set(`#${id}hb`, { opacity: 0 }, tr);
  face(id, tr - 0.17, { m: "grin", brow: [-14, 14, -10], eye: 1.1 }, 0.08);
};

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
gsap.set("#cm2,#cm3,#aArcL,#aArcR,#sqArc,#sqBall,#cBall,#ivArc,#eStock,#efb", { opacity: 0 });

// =========================================================== INTRO 0-6.0
pop("#iB1", 0.05, { y: -60, s: 0.6, d: 0.5 });
[["i2", 0.02, [0, -420]], ["i1", 0.1, [-520, 0]], ["i3", 0.18, [520, 0]], ["i4", 0.26, [0, 420]], ["i5", 0.34, [0, 420]], ["i6", 0.42, [-420, 0]], ["i7", 0.5, [420, 0]]]
  .forEach(([id, t, from]) => enter(id, t, POS[id], from, 0.6));
const WON = {
  i1: [[0.3, { look: [-24, -10], brow: [-8, 8, -10], m: "o" }], [1.2, { look: [26, -12], head: [-8, 0] }], [2.1, { look: [0, -22], m: "wobble", head: [6, 0] }]],
  i2: [[0.3, { look: [0, -22], brow: [10, -10, -6], m: "flat" }], [1.3, { look: [-22, -6], head: [6, 0], m: "o" }], [2.2, { look: [20, 8], m: "wobble" }]],
  i3: [[0.4, { look: [22, -12], brow: [-8, 8, -10], m: "o" }], [1.5, { look: [-24, -12], head: [8, 0], m: "wobble" }], [2.4, { look: [0, -20], m: "flat" }]],
  i4: [[0.5, { look: [-22, 8], brow: [8, -8, -8], m: "flat" }], [1.4, { look: [22, -14], m: "o", head: [-8, 0] }], [2.3, { look: [0, 14], m: "wobble" }]],
  i5: [[0.5, { look: [24, -8], brow: [-10, 10, -8], m: "o" }], [1.6, { look: [-24, -14], head: [8, 0], m: "flat" }], [2.5, { look: [10, -22], m: "wobble" }]],
  i6: [[0.6, { look: [0, -20], brow: [10, -10, -6], m: "wobble" }], [1.8, { look: [24, 6], head: [-6, 0], m: "o" }]],
  i7: [[0.6, { look: [-22, -10], brow: [-8, 8, -8], m: "flat" }], [1.9, { look: [20, -18], m: "o", head: [8, 0] }]],
};
Object.entries(WON).forEach(([id, arr]) => { arr.forEach(([t, o]) => face(id, t, o, 0.14)); idle(id, 0.7, 2.8, 6); });
[["q1", 0.85], ["q2", 1.1], ["q3", 1.35], ["q4", 1.6], ["q5", 1.85], ["q6", 2.1]].forEach(([id, t]) => {
  pop("#" + id, t, { y: 30, s: 0.4, d: 0.45 });
  tl.to(`#${id}`, { rotation: 8, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: CC }, t + 0.45);
});
pop("#iSpin", 1.84, { y: -20, s: 0.5, d: 0.4 });
tl.to("#iSpinB", { rotation: 720, duration: 1.0, ease: "none", transformOrigin: CC }, 1.84);
tl.fromTo("#iSt", { scale: 1.8, opacity: 0, rotation: -14 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.16, ease: "power3.in", svgOrigin: "0 0", immediateRender: false }, 2.88);
gsap.set("#iSt", { opacity: 0 });
shake("#iB1", 3.04, 16);
gsap.utils.toArray(".conf").forEach((el, i) => {
  const a = i * 0.39 + 0.2, r = 320 + (i % 4) * 130;
  tl.fromTo(el, { x: 0, y: 0, opacity: 1, scale: 0.5, rotation: 0 }, { x: Math.cos(a) * r, y: Math.sin(a) * r, rotation: (i % 2 ? 1 : -1) * 540, opacity: 0, scale: 1.3, duration: 1.0, ease: "power2.out", immediateRender: false }, 2.92);
});
["i1", "i2", "i3", "i4", "i5", "i6", "i7"].forEach((id, i) => {
  face(id, 2.88, { m: "wide", brow: [-16, 16, -14], eye: 1.18, look: [0, 0], head: [0, -8] }, 0.08);
  tl.to(`#${id} .sw`, { opacity: 1, y: 26, duration: 0.3 }, 2.95);
  tl.to(`#${id}w`, { x: "+=9", duration: 0.04, yoyo: true, repeat: 5, ease: "none" }, 3.0 + i * 0.02);
});
hide("#iSt", 3.5); hide("#iB1", 3.5);
pop("#iB2", 3.6, { y: -60, s: 0.6, d: 0.5 });
["i1", "i2", "i3", "i4", "i5", "i6", "i7"].forEach((id, i) => {
  face(id, 3.6 + i * 0.03, { m: i % 2 ? "grin" : "smile", brow: [8, -8, -8], eye: 1.05, look: [0, -16], head: [0, 0] }, 0.12);
  tl.to(`#${id} .sw`, { opacity: 0, duration: 0.2 }, 3.7);
});
[1, 2, 3, 4, 5].forEach((n) => pop(`#nc${n}`, 4.56 + (n - 1) * 0.2, { y: 40, s: 0.3, d: 0.4 }));
["i1", "i2", "i3", "i4", "i5", "i6", "i7"].forEach((id, i) => tl.to(`#${id}w`, { y: "-=36", duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" }, 5.55 + i * 0.03));

// =========================================================== SLIDE 6.0 -> 45.5
[1, 2, 3, 4, 5].forEach((k, i) => pop(`#rl${k}`, 6.15 + i * 0.1, { y: 14, s: 0.8, d: 0.3 }));
pop("#gc", 6.35, { y: 40, s: 0.9, d: 0.4 });
pop("#cc", 6.45, { y: 40, s: 0.9, d: 0.4 });
enter("bt", 6.3, BAT);
face("bt", 6.3, { m: "flat", look: [-18, 4], brow: [6, -6, -4] }, 0.1);
idle("bt", 6.4, 39.2, 4);
[1, 2, 3, 4, 5].forEach((k) => {
  const W = SW[k - 1], tD = ST[k], arr = DEL[k], pid = "p" + k, total = TOT[k];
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
  idle(pid, NAME_T[k] + 0.3, IDLE_END[k], 4);
  bowlArm(pid, tD);
  face(pid, tD, { m: "grin", brow: [-14, 14, -10], eye: 1.1 }, 0.08);
  arr.forEach((o) => flight("bl" + o.id, "sol" + o.id, o.dy, tD, total));
  arr.forEach((o) => pop(`#bd${o.id}`, tD + total, { y: 0, s: 0.4, d: 0.35 }));
  pop(`#gr${k}`, GRIP_T[k], { y: 24, s: 0.9, d: 0.35 });
  if (CMP_T[k]) pop(`#cm${k}`, CMP_T[k], { y: 24, s: 0.9, d: 0.35 });
  pop(`#dt${k}`, DOT_T[k], { y: 0, s: 0.2, d: 0.4 });
  const reac = { 1: { look: [-14, -14], m: "o", head: [8, 0] }, 2: { look: [-14, 14], m: "wobble", head: [-8, 0] }, 3: { look: [0, 0], m: "o", eye: 1.1 }, 4: { look: [0, 12], m: "wide", eye: 1.15, head: [0, -6] }, 5: { look: [-14, 8], m: "wobble", head: [-6, 0] } }[k];
  face("bt", tD + total, reac, 0.1);
  face("bt", tD + total + 1.1, { m: "flat", look: [-18, 4], head: [0, 0], eye: 1 }, 0.14);
});
// summary at 39.28: five bowlers in a row, all paths from one release, recap board, then the quiz
const W6 = SW[5];
tl.set("#t5,#gr5,#cm5", { opacity: 0 }, W6);
Object.values(DEL).flat().forEach((o) => {
  tl.set(`#dot${o.id}`, { opacity: 0 }, W6);
  tl.set(`#sol${o.id}`, { opacity: 1 }, W6);
  tl.to(`#bd${o.id}`, { opacity: 1, scale: 1, duration: 0.2, transformOrigin: CC }, W6);
});
tl.set("#gc,#cc", { opacity: 0 }, W6);
const ROW = [95, 270, 445, 620, 795, 970];
["p1", "p2", "p3", "p4", "p5", "bt"].forEach((id, i) => {
  tl.set(`#${id}w`, { x: ROW[i], y: 1850, scale: 0.33, opacity: 1 }, W6 + 0.05);
  tl.fromTo(`#${id}w`, { y: 2000 }, { y: 1850, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, W6 + 0.1 + i * 0.07);
  if (id !== "bt") face(id, W6 + 0.3, { m: "smile", brow: [-6, 6, -6] }, 0.1);
});
tl.fromTo("#hd2", { scale: 1 }, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: CC }, 39.76);
tl.fromTo("#pmk", { scale: 1.8 }, { scale: 1, duration: 0.4, ease: "power2.out", transformOrigin: CC, immediateRender: false }, 39.76);
pop("#rcB", 40.32, { y: 60, s: 0.85, d: 0.5 });
shake("#rcB", 40.5, 8);
tl.set("#rcB", { opacity: 0 }, 42.5);
pop("#qz", 42.56, { y: 50, s: 0.92, d: 0.45 });
face("bt", 42.56, { m: "wobble", look: [-20, 6], eye: 1.1, brow: [-12, 12, -10] }, 0.1);
tl.to("#bt .sw", { opacity: 1, y: 22, duration: 0.3 }, 42.8);
[1, 2, 3, 4, 5].forEach((k, i) => {
  const t = 44.16 + i * 0.19;
  tl.fromTo(`#qh${k}`, { opacity: 0 }, { opacity: 0.85, duration: 0.1 }, t);
  tl.to(`#qh${k}`, { opacity: 0, duration: 0.15 }, t + 0.17);
  tl.to(`#p${k}w`, { y: "-=34", duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }, t);
});

// =========================================================== CUTAWAY: same look, opposite turn 12.8-16.18
pop("#aMir", 12.95, { y: -20, d: 0.35 }); pop("#aTagL", 13.05, { y: 20, d: 0.35 }); pop("#aTagR", 13.15, { y: 20, d: 0.35 });
["aL", "aR"].forEach((id) => {
  tl.fromTo(`#${id}w`, { y: 220, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 12.9);
  face(id, 12.95, { m: "smile", brow: [-8, 8, -6] }, 0.1);
  idle(id, 13.3, 16.0, 5);
  bowlHere(id, 13.2, 14.0);
});
tl.fromTo("#aArcL,#aArcR", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 14.1);
pop("#aTipL", 14.3, { y: 20, d: 0.35 }); pop("#aTipR", 15.12, { y: 20, d: 0.35 });
tl.fromTo("#aArcR", { strokeWidth: 12 }, { strokeWidth: 20, duration: 0.2, yoyo: true, repeat: 1 }, 15.12);

// =========================================================== CUTAWAY: Bosanquet 16.0-19.45
tl.fromTo("#sqw", { y: 240, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 16.1);
pop("#bBd", 16.2, { y: -50, s: 0.7, d: 0.5 });
face("sq", 16.2, { m: "smile", brow: [-8, 8, -6] }, 0.1); idle("sq", 16.7, 19.3, 5);
bowlHere("sq", 17.0, 17.6);
gsap.set("#sqBall", { x: 749, y: 1088, transformOrigin: "0 0" });
tl.set("#sqBall", { opacity: 1 }, 17.6);
[[830, 930], [910, 860], [990, 930]].forEach(([x, y], i) => tl.to("#sqBall", { x, y, duration: 0.3, ease: "none" }, 17.6 + i * 0.3));
tl.to("#sqBall", { rotation: 1080, duration: 0.9, ease: "none", transformOrigin: CC }, 17.6);
tl.fromTo("#sqArc", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 17.7);
tl.fromTo("#bsYr", { scale: 1.8, opacity: 0, rotation: -14 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.16, ease: "power3.in", svgOrigin: "0 0", immediateRender: false }, 18.32);
gsap.set("#bsYr", { opacity: 0 });
shake("#kB .cam", 18.48, 10);

// =========================================================== CUTAWAY: top-spinner side view 21.0-24.45
const sAll = sFlight.concat(sReb.slice(1));
pop("#eTagS", 21.15, { y: -20, d: 0.35 }); pop("#eTagA", 21.3, { y: 20, d: 0.35 }); pop("#eTagB", 21.5, { y: 20, d: 0.35 });
face("eb", 21.1, { m: "smile", brow: [-8, 8, -6] }, 0.1);
tl.fromTo("#eStock", { opacity: 0 }, { opacity: 0.9, duration: 0.4 }, 21.3);
gsap.set("#efb", { x: sAll[0][0], y: sAll[0][1], opacity: 0, transformOrigin: "0 0" });
tl.set("#efb", { opacity: 1 }, 21.6);
const per = [1.25, 1.3];
for (let i = 1; i < sFlight.length; i++) tl.to("#efb", { x: sFlight[i][0], y: sFlight[i][1], duration: per[0] / (sFlight.length - 1), ease: i < 6 ? "none" : "power1.in" }, 21.6 + ((i - 1) * per[0]) / (sFlight.length - 1));
for (let i = 1; i < sReb.length; i++) tl.to("#efb", { x: sReb[i][0], y: sReb[i][1], duration: per[1] / (sReb.length - 1), ease: "none" }, 22.85 + ((i - 1) * per[1]) / (sReb.length - 1));
revealPath("eTop", 21.6, per[0] + per[1] + 0.05);
tl.to("#efb", { opacity: 0, duration: 0.2 }, 24.15);
tl.fromTo("#efb", { scale: 1 }, { scale: 1.5, duration: 0.12, yoyo: true, repeat: 1 }, 22.85);

// =========================================================== CUTAWAY: Grimmett, flipper 29.8-32.45
tl.fromTo("#ivw", { y: 240, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)", immediateRender: false }, 29.9);
pop("#cB1", 30.0, { y: -50, s: 0.7, d: 0.5 });
face("iv", 30.0, { m: "smile", brow: [-8, 8, -6] }, 0.1); idle("iv", 30.4, 32.3, 5);
bowlHere("iv", 30.5, 31.1);
gsap.set("#cBall", { x: 749, y: 1088, transformOrigin: "0 0" });
tl.set("#cBall", { opacity: 1 }, 31.1);
[[850, 1170], [940, 1185], [1040, 1190]].forEach(([x, y], i) => tl.to("#cBall", { x, y, duration: 0.3, ease: "none" }, 31.1 + i * 0.3));
tl.fromTo("#ivArc", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 31.2);
tl.to("#cBall", { opacity: 0, duration: 0.15 }, 32.1);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
