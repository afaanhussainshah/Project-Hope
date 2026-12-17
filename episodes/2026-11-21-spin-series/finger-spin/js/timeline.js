// ---------- timeline: cut to assets/voiceover.mp3 (43.23s) ----------
// Times come from silence detection mapped onto the script, not a transcript.
const WIPES = [5.4, 11.55, 16.5, 21.95, 28.6, 35.6];
const ST = { 1: 6.34, 2: 12.27, 3: 17.37, 4: 23.06, 5: 29.66 }; // when each ball is released
const NAME_T = { 1: 5.72, 2: 11.7, 3: 16.69, 4: 22.12, 5: 28.78 };
const GRIP_T = { 1: 7.31, 2: 13.71, 3: 18.41, 4: 23.86, 5: 30.62 };
const CMP_T = { 1: 8.7, 2: 14.54, 3: 19.59, 4: 24.86, 5: 32.03 };
const DOT_T = { 1: 9.3, 2: 15.64, 3: 20.6, 4: 25.4, 5: 32.3 };

// initial state (popped elements are hidden by pop() itself; do not pre-hide them)
gsap.set("#blG,#flick", { opacity: 0 });
Object.values(DEL).flat().forEach((o) => gsap.set(`#bl${o.id}`, { x: R0, y: R1, opacity: 0, transformOrigin: "0 0" }));
gsap.set("#blG", { x: R0, y: R1, transformOrigin: "0 0" });
gsap.set("#blRef", { x: R0, y: R1, opacity: 1, transformOrigin: "0 0" });
gsap.set("#t0b", { opacity: 0 });
gsap.set("#t1,#t2,#t3,#t4,#t5", { opacity: 1 });

// captions (burned in, one style)
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// kraft swipe between sections
gsap.set("#wipe", { x: -1700 });
WIPES.forEach((t, i) => {
  const dir = i % 2 ? -1 : 1;
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18);
});
const show = (sel, t, d = 0.3) => tl.to(sel, { opacity: 1, duration: d, ease: "power2.out" }, t);
const hide = (sel, t, d = 0.2) => tl.to(sel, { opacity: 0, duration: d, ease: "power2.in" }, t);
const revealPath = (id, t, d) => tl.fromTo(`#${id}`, { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: d, ease: "none" }, t);
// a ball travels release -> pitching point -> stumps; path draws with it
const flight = (ball, pathId, dy, t, total = 1.6) => {
  const l1 = PX - R0, l2 = Math.hypot(XE - PX, dy), d1 = (total * l1) / (l1 + l2);
  tl.set(`#${ball}`, { opacity: 1 }, t);
  tl.to(`#${ball}`, { x: PX, y: R1, duration: d1, ease: "none" }, t);
  tl.to(`#${ball}`, { x: XE, y: R1 + dy, duration: total - d1, ease: "none" }, t + d1);
  tl.to(`#${ball}`, { opacity: 0, duration: 0.15 }, t + total + 0.05);
  revealPath(pathId, t, total);
  tl.fromTo("#pmk", { scale: 1.6 }, { scale: 1, duration: 0.3, ease: "power2.out", transformOrigin: CC, immediateRender: false }, t + d1);
  return d1;
};

// ===== HOOK 0-5.2: the myth
tl.set("#blRef", { opacity: 1 }, 0);
tl.to("#blRef", { x: XE, y: R1, duration: 1.1, ease: "none" }, 0.3); // a plain straight ball
tl.to("#blRef", { opacity: 0, duration: 0.2 }, 1.45);
flight("blG", "solG", 95, 1.3, 1.0);
pop("#gtag", 2.3, { y: 20, d: 0.4 });
pop("#myth", 2.45, { y: 0, s: 1.7, d: 0.2, ease: "power3.in" });
shake("#myth", 2.65, 12);
hide("#gtag,#solG", 3.05);
hide("#myth", 3.1);
hide("#t0", 3.15);
show("#t0b", 3.21);
[1, 2, 3, 4, 5].forEach((k, i) => {
  pop(`#rl${k}`, 3.4 + i * 0.35, { y: 18, s: 0.8, d: 0.3 });
});

// ===== slide for each delivery
[1, 2, 3, 4, 5].forEach((k) => {
  const W = WIPES[k - 1], tD = ST[k], arr = DEL[k];
  // content swap under the wipe
  if (k === 1) {
    hide("#t0b", W, 0.01);
    pop("#gc", 5.6, { y: 40, s: 0.9, d: 0.4 });
    pop("#cc", 5.7, { y: 40, s: 0.9, d: 0.4 });
  } else {
    const prev = DEL[k - 1];
    prev.forEach((o) => {
      tl.set(`#sol${o.id}`, { opacity: 0 }, W);
      tl.set(`#dot${o.id}`, { opacity: 0.85 }, W);
      tl.to(`#bd${o.id}`, { opacity: 0.45, scale: 0.8, duration: 0.2, transformOrigin: CC }, W);
    });
    tl.set(`#gr${k - 1},#cm${k - 1},#t${k - 1}`, { opacity: 0 }, W);
  }
  pop(`#t${k}`, NAME_T[k], { y: 14, s: 0.9, d: 0.35 });
  arr.forEach((o) => flight("bl" + o.id, "sol" + o.id, o.dy, tD, 1.6));
  arr.forEach((o) => {
    pop(`#bd${o.id}`, tD + 1.6, { y: 0, s: 0.4, d: 0.35 });
  });
  pop(`#gr${k}`, GRIP_T[k], { y: 24, s: 0.9, d: 0.35 });
  pop(`#cm${k}`, CMP_T[k], { y: 24, s: 0.9, d: 0.35 });
  pop(`#dt${k}`, DOT_T[k], { y: 0, s: 0.2, d: 0.4 });
});
// carrom flick motion + the origin tags in the pitch card
tl.fromTo("#flick", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 31.1);
pop("#tgSaq", 26.64, { y: -16, d: 0.35 }); hide("#tgSaq", 28.55);
pop("#tgIve", 32.99, { y: -16, d: 0.35 }); hide("#tgIve", 34.3);
pop("#tgMen", 34.36, { y: -16, d: 0.35 }); hide("#tgMen", 35.55);

// ===== SUMMARY 35.6: all five paths from the same release, then the quiz
const W6 = WIPES[5];
tl.set("#gr5,#cm5,#t5,#tgMen", { opacity: 0 }, W6);
Object.values(DEL).flat().forEach((o) => {
  tl.set(`#dot${o.id}`, { opacity: 0 }, W6);
  tl.set(`#sol${o.id}`, { opacity: o.id[0] === "5" ? 0.55 : 1 }, W6);
  tl.to(`#bd${o.id}`, { opacity: 1, scale: 1, duration: 0.2, transformOrigin: CC }, W6);
});
tl.set("#gc,#cc", { opacity: 0 }, W6);
tl.fromTo("#hd2", { scale: 1 }, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: CC }, 36.7);
tl.fromTo("#pmk", { scale: 1.8 }, { scale: 1, duration: 0.4, ease: "power2.out", transformOrigin: CC, immediateRender: false }, 36.68);
pop("#qz", 37.71, { y: 50, s: 0.92, d: 0.45 });
// the graph card sits under the quiz layer: hide its contents at that point
[1, 2, 3, 4, 5].forEach((k, i) => {
  tl.fromTo(`#qh${k}`, { opacity: 0 }, { opacity: 0.85, duration: 0.12 }, 40.08 + i * 0.36);
  tl.to(`#qh${k}`, { opacity: 0, duration: 0.2 }, 40.08 + i * 0.36 + 0.34);
});

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
