// ---------- timeline: cut to assets/voiceover.mp3; grid 127 BPM (beat 0.472s, bar 1.889s) ----------
const MS = { m1: 7.8, m2: 11.58, m3: 15.36, m4: 19.13, m5: 22.91 };
const STAGES = ["hk", "zk", ...Object.keys(MS)];

// static set-up
STAGES.forEach((id) => {
  SX.forEach((x, i) => gsap.set(`#${id}s${i}`, { x, y: SY, transformOrigin: "0 0" }));
  [505, 575].forEach((x, i) => gsap.set(`#${id}b${i}`, { x, y: 1060, transformOrigin: CC }));
  prep(id + "g", { m: "flat" });
  armPrep(id + "arm", 110, 330);
});
["hk", "zk"].forEach((id) => gsap.set(`#${id}bw`, { x: 700, y: 700, scale: 0.17, transformOrigin: "0 0" }));
["pA", "pB", "pC", "pD", "pE"].forEach((id) => prep(id, { m: "grin" }));
gsap.set(".fx", { transformOrigin: CC, opacity: 0 });
gsap.set("#hkQ,#zkS,#bBall,#bRel,#bB,#lbIn,#lbAway,#cd1,#cd2,#cd3,#cd1k,#cd2k,#cd3k", { transformOrigin: CC });
gsap.set("#bBall", { transformOrigin: "0 0" });

// captions (burned in, one style): spring pop-in on each card
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// kraft-panel swipes on every scene boundary
gsap.set("#wipe", { x: -1700 });
[4.03, 7.8, 11.58, 15.36, 19.13, 22.91, 26.69, 30.46].forEach((t, i) => {
  const dir = i % 2 ? -1 : 1;
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18);
});

// ===== A  hook 0-4.03: "Why is a left-arm quick so impossible to face?"
armTo("hkarm", 0.4, 1.2, 150, -300);
face("hkg", 0.1, { brow: [-10, 10, -6], eye: 1.04 }, 0.01);
tl.to("#hkbw", { x: 690, y: 725, scale: 0.2, duration: 3.6, ease: "none" }, 0.1);
tl.to("#hkbw .bob", { y: -34, duration: 0.472, ease: "sine.inOut", yoyo: true, repeat: 7 }, 0.25);
push("sA", 0, 4.03, 1, 1.08, "50% 55%");
pop("#hkQ", 2.3, { y: 60, s: 0.7, d: 0.5 });
shake("#hkQ", 2.3, 10);
zoomPunch("sA", 2.3, 1.06);

// ===== B  the angle 4.03-7.8: in, then away, too late
tl.fromTo("#tr1", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 1.15, ease: "none" }, 4.1);
tl.to("#bBall", { x: 505, y: 760, duration: 1.15, ease: "none" }, 4.1);
tl.fromTo("#tr2", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 1.3, ease: "power1.in" }, 5.4);
tl.to("#bBall", { x: 612, y: 1150, duration: 1.3, ease: "power1.in" }, 5.4);
tl.to("#bBall", { x: 642, y: 1210, duration: 0.5, ease: "none" }, 6.7);
pop("#lbIn", 4.45, { y: 20, d: 0.4 });
pop("#lbAway", 5.7, { y: 20, d: 0.4 });
pop("#bRel", 4.06, { y: -30, d: 0.4 });
shake("#bB", 6.75, 16);
tl.to("#bB", { x: -30, rotation: -14, duration: 0.3, ease: "power2.out" }, 6.85);
push("sB", 4.03, 3.77, 1, 1.06, "50% 50%");

// ===== M1-M5  one bowler per 2 bars: name b1, run-up b2-4, release on bar 2 downbeat, wicket on the next cut
Object.entries(MS).forEach(([id, m]) => {
  const c = MOD[id], Tr = m + 1.89, Th = m + 3.6, D = Th - Tr;
  // cards
  pop(`#${id}tag`, m + 0.12, { y: 24, d: 0.4 });
  pop(`#${id}num`, m + 0.05, { y: -40, s: 0.7, d: 0.45 });
  // run-up: bowler grows toward camera, bobs on every half-beat
  gsap.set(`#${id}bw`, { x: 720, y: 720, scale: 0.17, transformOrigin: "0 0" });
  tl.to(`#${id}bw`, { x: 640, y: 810, scale: 0.36, duration: 1.84, ease: "power1.in" }, m + 0.05);
  tl.to(`#${id}bw .bob`, { y: -34, duration: 0.236, ease: "sine.inOut", yoyo: true, repeat: 7 }, m + 0.05);
  face(id + "g", m + 0.05, { brow: [-10, 10, -6], eye: 1.05 }, 0.01);
  face(id + "g", Tr, { m: "wide", brow: [-16, 16, -10], eye: 1.12, look: [0, 8] }, 0.08);
  face(id + "g", Th + 0.06, { m: "o", brow: [10, -10, -4], eye: 1 }, 0.08);
  // left arm: wind back, whip over the top, release on the downbeat, follow through
  armTo(id + "arm", m + 0.9, 0.55, 150, -300);
  armTo(id + "arm", m + 1.5, Tr - (m + 1.5), 30, -440, "power2.in");
  armTo(id + "arm", Tr, 0.3, 100, 300, "power2.out");
  // camera follows the run-up, punches at release, then rides the ball in
  push(id, m, Tr - m, 1, 1.1, "50% 45%");
  zoomPunch(id, Tr, 1.07);
  tl.fromTo(`#${id} svg`, { scale: 1.1 }, { scale: 1.2, duration: D, ease: "none", transformOrigin: "50% 62%" }, Tr);
  // release -> long exaggerated flight along the swing path, with a gold trail
  tl.set(`#${id}hb`, { opacity: 0 }, Tr);
  const s0 = c.s[0];
  gsap.set(`#${id}fb`, { x: s0[0], y: s0[1], scale: s0[2], opacity: 0, transformOrigin: "0 0" });
  tl.set(`#${id}fb`, { opacity: 1 }, Tr);
  const n = c.s.length - 1;
  for (let i = 1; i <= n; i++) tl.to(`#${id}fb`, { x: c.s[i][0], y: c.s[i][1], scale: c.s[i][2], duration: D / n, ease: "none" }, Tr + ((i - 1) * D) / n);
  tl.fromTo(`#${id}tr`, { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: D, ease: "none" }, Tr);
  // wicket
  const dir = c.hit === 0 ? -1 : c.hit === 2 ? 1 : (id === "m1" ? -1 : 1);
  [0, 1, 2].forEach((i) => {
    const hitI = i === c.hit, k = hitI ? 1 : 0.55, sd = i === c.hit ? dir : i < c.hit ? -1 : 1;
    tl.to(`#${id}s${i}`, { x: "+=" + sd * 230 * k, y: "-=" + 190 * k, rotation: sd * 220 * k, duration: 0.24, ease: "power2.out" }, Th);
    tl.to(`#${id}s${i}`, { y: "+=" + 330 * k, duration: 0.4, ease: "power2.in" }, Th + 0.24);
  });
  [0, 1].forEach((i) => {
    const sd = i ? 1 : -1;
    tl.to(`#${id}b${i}`, { x: "+=" + sd * 260, y: "-=" + 320, rotation: sd * 540, duration: 0.45, ease: "power2.out" }, Th);
  });
  tl.to(`#${id}fb`, { x: "+=" + dir * 150, y: "+=" + 60, scale: 1.5, duration: 0.3, ease: "power2.out" }, Th);
  tl.fromTo(`#${id} .fx`, { scale: 0.2, opacity: 1 }, { scale: 1.5, opacity: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, Th);
  shake(`#${id} .cam`, Th, 16);
});

// ===== P  payoff 26.69-30.46: three reasons on the words, five bowlers pop on the beats
["pA", "pB", "pC", "pD", "pE"].forEach((id, i) => {
  pop(`#${id}`, 26.69 + 0.472 * i * 1.5, { y: 40, s: 0.6, d: 0.4 });
  blink(id, 28.9 + i * 0.1);
});
[["cd1", 26.72], ["cd2", 27.5], ["cd3", 28.54]].forEach(([id, t]) => {
  pop("#" + id, t, { y: 60, s: 0.8, d: 0.4 });
  shake("#" + id, t + 0.06, 9);
  stampIn(`#${id}k`, t + 0.5, 0);
});

// ===== Z  close 30.46-33: back to the empty crease, LETHAL stamp slams on the last word
armTo("zkarm", 30.5, 1.2, 150, -300);
tl.to("#zkbw", { x: 690, y: 725, scale: 0.2, duration: 2.4, ease: "none" }, 30.5);
tl.to("#zkbw .bob", { y: -34, duration: 0.472, ease: "sine.inOut", yoyo: true, repeat: 4 }, 30.5);
gsap.set("#zkS", { opacity: 0 });
tl.fromTo("#zkS", { scale: 1.9, opacity: 0, rotation: -14 }, { scale: 1, opacity: 1, rotation: -7, duration: 0.18, ease: "power3.in", transformOrigin: CC, immediateRender: false }, 31.6);

zoomPunch("sZ", 31.6, 1.08);
push("sZ", 30.46, 2.54, 1, 1.05, "50% 50%");

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
