// ---------- Part 1 timeline. assets/voiceover.mp3 = 69.25s; word times from assets/transcript.json ----------
buildScenes();
captions();

// foreground sweeps (lens-wiping foliage / pillars) at the act breaks
[["grass", 6.08, 1], ["pillar", 15.6, -1], ["grass", 24.0, 1], ["pillar", 42.8, -1], ["trunk", 55.12, 1], ["grass", 63.11, -1]].forEach(([k, t, d]) => fgSweep(k, t, d));
// all hung props sway gently in every scene (theatre strings)
[["s1", 0, 2.8], ["s2", 2.8, 6.08], ["s3", 6.08, 10.56], ["s4", 10.56, 13.28], ["s5", 13.28, 15.6], ["s6", 15.6, 18.64], ["s7", 18.64, 24], ["s8", 24, 27.36], ["s9", 27.36, 32.48],
  ["s11", 42.8, 46.48], ["s12", 46.48, 48.48], ["s15", 52.48, 55.12], ["s16", 55.12, 60.15], ["s18", 63.11, 69.25]].forEach(([s, a, b]) => {
  ["sun", "c1", "c2", "moon"].forEach((p) => Q(`#${s}${p}`) && sway(`#${s}${p}`, a, b, 2.2, 1.5));
});
const rodsBounce = (sid, a, b, h = 14, per = 0.38) => bounce(`#${sid} .rod`, a, b, h, per);

// ===== 1 · hook 0–2.80: crane down from the hung sun; formats rise on their names
{
  const C = cam("s1", { y: -760 });
  C.to(0, 1.05, { y: 0 }, "power2.out");
  C.to(1.05, 1.75, { z: 1.04 });
  [["s1r1", "s1pT", 0.16], ["s1r2", "s1pO", 0.8], ["s1r3", "s1pX", 1.68]].forEach(([r, p, t], k) => {
    rise("#" + r, t, 640, 0.36);
    dropIn(p, t + 0.05, -600, 2);
    rigF("s1P" + (k + 1));
    alive("s1P" + (k + 1), t, 2.8, k);
  });
  face("s1P1", 0.5, "smug"); pose("s1P1", 0.45, 0.2, { aR: [-30, -40], hd: -6 });
  face("s1P2", 1.1, "smile"); pose("s1P2", 1.05, 0.2, { aL: [140, 40] }); pose("s1P2", 1.3, 0.16, { aL: [120, 70] }); pose("s1P2", 1.46, 0.16, { aL: [140, 40] });
  face("s1P3", 1.95, "wow"); hop("#s1P3", 2.0, 50, 0.34); pose("s1P3", 1.95, 0.18, { aR: [-120, -30], aL: [60, 30] });
  look("s1P1", 2.0, 8, 0); look("s1P2", 2.0, 8, 0);
}

// ===== 2 · same ball? 2.80–6.08 (slow dolly in, faces react)
{
  const C = cam("s2", { z: 1, x: 0 });
  C.to(2.8, 3.28, { z: 1.12, x: 20 }, "sine.inOut");
  rigF("s2P1"); rigF("s2P2");
  alive("s2P1", 2.8, 6.08, 1); alive("s2P2", 2.8, 6.08, 2);
  look("s2P1", 2.85, 9, 0); look("s2P2", 2.85, -9, 0);
  face("s2P1", 2.9, "ooh"); face("s2P2", 3.0, "ooh");
  pose("s2P1", 3.9, 0.22, { aR: [-150, -30], hd: 4 }); pose("s2P2", 4.05, 0.22, { aL: [150, 30], hd: -4 });
  look("s2P1", 4.5, 9, -8); look("s2P2", 4.5, -9, -8);
  face("s2P1", 4.6, "angry"); face("s2P2", 4.7, "shock");
  headShake("s2P1", 5.0, 3);
  land("#s2neq", 5.28, -8);
  face("s2P2", 5.6, "smug"); look("s2P2", 5.6, 0, 0);
}

// ===== 3 · five days 6.08–10.56: stage-hands swap sun/moon, batter waits
{
  const C = cam("s3");
  C.to(6.08, 4.48, { x: 50, z: 1.05 });
  rigF("s3P"); alive("s3P", 6.08, 10.56, 3);
  dropIn("s3day", 6.2, -600, 2);
  gsap.set("#s3moon", { x: 540, y: -400 - 900 });
  // day/night cycles: sun goes up/down on its string, moon swaps in, sky flips (five days ≈ 6.4–9.6)
  for (let d = 0; d < 5; d++) {
    const t = 6.5 + d * 0.64;
    tl.to("#s3sun", { y: -400 - 900, duration: 0.16, ease: twos(0.16, "power2.in") }, t);
    tl.to("#s3night", { opacity: 1, duration: 0.08 }, t + 0.12); tl.to("#s3stars", { opacity: 1, duration: 0.08 }, t + 0.12);
    tl.to("#s3moon", { y: -400, duration: 0.16, ease: twos(0.16, "back.out(1.5)") }, t + 0.12);
    tl.to("#s3moon", { y: -400 - 900, duration: 0.14, ease: twos(0.14, "power2.in") }, t + 0.36);
    tl.to("#s3night", { opacity: 0, duration: 0.08 }, t + 0.46); tl.to("#s3stars", { opacity: 0, duration: 0.08 }, t + 0.46);
    tl.to("#s3sun", { y: -400, duration: 0.16, ease: twos(0.16, "back.out(1.5)") }, t + 0.46);
    if (d) flipVal("s3day", t + 0.46, d, d - 1);
  }
  gsap.set("#s3sun", { x: 540, y: -400 });
  // the batter: patient → bored → yawn → perks up at "twice"
  face("s3P", 6.4, "calm"); pose("s3P", 6.4, 0.3, { aR: [-4, -10], aL: [20, -30] });
  face("s3P", 7.3, "bored"); pose("s3P", 7.3, 0.3, { hd: 8, up: 3 });
  face("s3P", 7.95, "ooh"); pose("s3P", 7.95, 0.25, { aL: [150, 60] }); face("s3P", 8.4, "bored"); pose("s3P", 8.4, 0.25, { aL: [20, -30], hd: 0, up: 0 });
  land("#s3inn", 9.2, -3);
  face("s3P", 9.25, "happy"); pose("s3P", 9.25, 0.2, { aR: [-150, -20] }); hop("#s3P", 9.3, 40, 0.3);
}

// ===== 4 · ODI 50 overs 10.56–13.28: truck with the runner
{
  const C = cam("s4");
  C.to(10.56, 2.6, { x: 820 }, "sine.inOut");
  rigS("s4P"); alive("s4P", 10.56, 13.28, 4, false);
  runS("s4P", 10.56, 12.9, 0.2);
  tl.fromTo("#s4A", { x: 300 }, { x: 1520, duration: 2.34, ease: "power1.inOut" }, 10.56);
  face("s4P", 10.7, "grit");
  pose("s4P", 12.9, 0.2, { aF: [-70, -20], lF: [-30, 20], lB: [30, 10], up: -14 });
  face("s4P", 12.95, "happy");
  rodsBounce("s4", 10.56, 13.28, 10, 0.42);
}

// ===== 5 · T20 just 20 13.28–15.60: worm's-eye slog, dutch tilt
{
  const C = cam("s5", { r: -6, z: 1.02 });
  C.to(13.28, 2.32, { r: -2, z: 1.1, y: -20 });
  rigF("s5P"); alive("s5P", 13.28, 15.6, 5);
  face("s5P", 13.3, "grit");
  pose("s5P", 13.32, 0.2, { aR: [-150, -40], aL: [-30, -60], hd: 6 });
  pose("s5P", 13.62, 0.14, { aR: [60, 40], aL: [120, 40], hd: -8 }, "power3.in");
  tl.fromTo("#s5ball", { x: 700, y: 980, scale: 1 }, { x: 1250, y: 120, scale: 0.4, duration: 0.6, ease: "power1.out" }, 13.76);
  face("s5P", 13.85, "wow"); look("s5P", 13.85, 10, -10);
  hop("#s5P", 14.3, 50, 0.32);
  land("#s5_20", 14.72, -5);
  rodsBounce("s5", 13.8, 15.6, 14, 0.32);
}

// ===== 6 · red → pink under lights 15.60–18.64
{
  const C = cam("s6", { y: 140, z: 1.06 });
  C.to(15.6, 3.0, { y: 0, z: 1 });
  dropIn("s6bR", 15.7, -800, 3);
  gsap.set("#s6bP", { opacity: 0 });
  rigF("s6P"); alive("s6P", 15.6, 18.64, 6);
  look("s6P", 15.7, 12, -10); face("s6P", 15.9, "ooh");
  land("#s6tR", 16.6, 3);
  gsap.set(["#s6fl1", "#s6fl2"], { y: 900 });
  tl.to(["#s6fl1", "#s6fl2"], { y: 0, duration: 0.3, ease: twos(0.3, "back.out(1.3)"), stagger: 0.08 }, 17.1);
  tl.to("#s6night", { opacity: 1, duration: 0.2, ease: twos(0.2) }, 17.36); tl.to("#s6stars", { opacity: 1, duration: 0.2 }, 17.4);
  QA("#s6 .lamp").forEach((el, i) => tl.set(el, { attr: { fill: P.moon } }, 17.5 + (i % 6) * 0.04));
  // the ball turns on its string: red edge-on, pink comes round
  gsap.set(["#s6bR .flip", "#s6bP .flip"], { transformOrigin: CC });
  tl.to("#s6bR .flip", { scaleX: 0, duration: 0.12, ease: "power2.in" }, 17.42);
  tl.set("#s6bR", { opacity: 0 }, 17.54); tl.set("#s6bP", { opacity: 1 }, 17.54);
  tl.fromTo("#s6bP .flip", { scaleX: 0 }, { scaleX: 1, duration: 0.18, ease: twos(0.18, "back.out(2)") }, 17.54);
  gsap.set("#s6bP", { x: 540, y: -400 }); sway("#s6bP", 17.5, 18.64, 3, 1.3);
  tl.set("#s6tR", { opacity: 0 }, 17.5); land("#s6tP", 17.6, -3);
  face("s6P", 17.7, "wow");
}

// ===== 7 · white ball, whites over the screen, colours come out 18.64–24.00
{
  const C = cam("s7");
  C.to(18.64, 2.6, { z: 1.08, y: -30 }); C.to(21.24, 2.76, { z: 1.0, y: 0 });
  dropIn("s7wb", 18.75, -700, 3);
  ["s7P1", "s7P2", "s7Q1", "s7Q2"].forEach((p, k) => { rigF(p); alive(p, 18.64, 24, k); });
  look("s7P1", 18.9, 10, -10); look("s7P2", 18.9, -10, -10); face("s7P1", 19.0, "ooh"); face("s7P2", 19.1, "ooh");
  face("s7P1", 20.6, "happy"); face("s7P2", 20.7, "happy"); nod("s7P1", 20.6, 2);
  // they dash behind the screen
  walkF("s7P1", 21.2, 21.8, 0.15, 1.2); walkF("s7P2", 21.2, 21.8, 0.15, 1.2);
  tl.to("#s7w1", { x: 230, duration: 0.55, ease: "power1.in" }, 21.2); tl.to("#s7w2", { x: -230, duration: 0.55, ease: "power1.in" }, 21.2);
  tl.set(["#s7w1", "#s7w2"], { opacity: 0 }, 21.78);
  // white shirts fly over the top
  gsap.set(["#s7sh1", "#s7sh2"], { opacity: 0 });
  [["#s7sh1", -1], ["#s7sh2", 1]].forEach(([s, d], i) => {
    const t = 21.85 + i * 0.12;
    tl.set(s, { opacity: 1 }, t);
    tl.fromTo(s, { y: 0, x: 0, rotation: 0 }, { y: -420, x: d * 160, rotation: d * 200, duration: 0.32, ease: "power2.out" }, t);
    tl.to(s, { y: 520, x: d * 320, rotation: d * 400, duration: 0.5, ease: "power2.in" }, t + 0.32);
  });
  shake("s7", 22.0, 6);
  // colours burst out
  tl.set(["#s7c1", "#s7c2"], { opacity: 1 }, 22.55);
  tl.fromTo("#s7c1", { x: 230 }, { x: 0, duration: 0.3, ease: twos(0.3, "back.out(1.4)") }, 22.55);
  tl.fromTo("#s7c2", { x: -230 }, { x: 0, duration: 0.3, ease: twos(0.3, "back.out(1.4)") }, 22.6);
  face("s7Q1", 22.6, "wow"); face("s7Q2", 22.65, "wow");
  cheerF("s7Q1", 22.85, 24); cheerF("s7Q2", 22.9, 24);
  hop("#s7Q1", 23.0, 40, 0.3); hop("#s7Q2", 23.15, 40, 0.3);
}

// ===== 8 · Test: bowl all day 24.00–27.36 (sun dragged across, bowler wilts)
{
  const C = cam("s8", { x: 30 });
  C.to(24.0, 3.36, { x: -50, z: 1.04 });
  gsap.set("#s8sun", { x: 140, y: -400 });
  tl.to("#s8sun", { x: 960, duration: 3.2, ease: "none" }, 24.05);
  tl.to("#s8sun .sw", { rotation: -14, duration: 0.4, ease: "sine.out" }, 24.05);
  tl.to("#s8dusk", { opacity: 0.55, duration: 3.0, ease: "none" }, 24.2);
  rigS("s8P"); rigF("s8UP"); alive("s8UP", 24, 27.36, 2); alive("s8P", 24, 27.36, 1, false);
  face("s8P", 24.1, "grit"); bowlS("s8P", 24.7); bowlS("s8P", 25.7);
  face("s8P", 26.2, "sad"); bowlS("s8P", 26.6);
  pose("s8P", 27.0, 0.3, { up: 14, hd: 10, aF: [10, 0], aB: [16, 0] });
  face("s8P", 27.0, "bored");
  QA("#s8sweat .drop").forEach((el, i) => { tl.fromTo(el, { opacity: 1, y: 0 }, { opacity: 0, y: 160, duration: 0.6, ease: "power1.in" }, 26.0 + i * 0.22); });
  face("s8UP", 25.4, "ooh"); face("s8UP", 25.8, "bored");
  land("#s8tag", 24.4, -2);
}

// ===== 9 · over caps 27.36–32.48: ODI half, whip pan, T20 half
{
  const C = cam("s9");
  C.to(27.36, 3.0, { z: 1.03 });
  C.whip(30.36, 0.36, { x: 1080, z: 1.0 });
  C.to(30.72, 1.76, { z: 1.05 });
  dropIn("s9t1", 27.45, -600, 2); dropIn("s9t2", 30.5, -600, 2);
  ["s9P1", "s9P2"].forEach((p, k) => { rigS(p); alive(p, 27.36, 32.48, k, false); });
  ["s9UP1", "s9UP2"].forEach((p, k) => { rigF(p); alive(p, 27.36, 32.48, k + 2); });
  // ODI: ten quick overs, then the umpire's palm
  QA("#s9t1 .tm").forEach((el, i) => tl.set(el, { opacity: 1 }, 27.7 + i * 0.14));
  [27.75, 28.3, 28.85].forEach((t) => bowlS("s9P1", t));
  face("s9P1", 27.6, "grit");
  pose("s9UP1", 29.3, 0.16, { aR: [-120, -60] }); face("s9UP1", 29.3, "angry");
  tl.set("#s9t1 .mx", { opacity: 1 }, 29.36); land("#s9t1 .mx", 29.36, -6);
  face("s9P1", 29.55, "sad"); pose("s9P1", 29.55, 0.24, { up: 10, hd: 8, aF: [10, 0] });
  // T20: four, done
  QA("#s9t2 .tm").forEach((el, i) => tl.set(el, { opacity: 1 }, 30.8 + i * 0.16));
  [30.85, 31.3].forEach((t) => bowlS("s9P2", t));
  pose("s9UP2", 31.5, 0.16, { aR: [-120, -60] }); face("s9UP2", 31.5, "angry");
  tl.set("#s9t2 .mx", { opacity: 1 }, 31.68); land("#s9t2 .mx", 31.68, 6);
  face("s9P2", 31.8, "shock"); hop("#s9P2", 31.85, 30, 0.24);
}

// ===== 10 · top-down field 32.48–42.80: rotate overhead; fielders herd into the ring
{
  const C = cam("s10", { z: 1.0, r: -6 });
  C.to(32.48, 2.4, { r: 4, z: 1.02 });
  C.to(34.88, 4.96, { r: -3, z: 1.05 });
  C.to(39.84, 2.96, { r: 3, z: 1.02 });
  dropIn("s10ov", 32.55, -600, 1.5);
  // fielders bob (life) all the way
  QA("#s10 .tb").forEach((el, i) => { gsap.set(el, { transformOrigin: CC }); tl.fromTo(el, { scale: 1 }, { scale: 1.06, duration: 0.3 + (i % 3) * 0.05, yoyo: true, repeat: 30, ease: "sine.inOut" }, 32.48 + (i % 5) * 0.07); });
  // Test: spread far, scattered on the boundary, re-placed playfully
  SPOTS_A.forEach(([u, v], i) => {
    const x = FX + u * FR * 0.92, y = FY + v * FR * 0.92;
    gsap.set(`#s10f${i}`, { x, y }); Q("#s10f" + i).removeAttribute("transform"); gsap.set(`#s10f${i}`, { x, y });
  });
  // ODI 1-10: kits turn blue, 7 run inside the ring, 2 stay out
  flipVal("s10ov", 34.88, 1, 0);
  QA("#s10 .kt").forEach((el, i) => tl.set(el, { attr: { fill: P.blue } }, 34.95 + (i % 6) * 0.03));
  QA("#s10 .cp").forEach((el) => tl.set(el, { attr: { fill: P.yellow } }, 35.0));
  SPOTS_B.forEach(([u, v], i) => {
    const out = i < 2, k = out ? 0.92 : 1;
    tl.to(`#s10f${i}`, { x: FX + u * FR * k, y: FY + v * FR * k, duration: 0.7, ease: twos(0.7, "power2.inOut") }, 35.3 + i * 0.06);
  });
  tl.to("#s10ring", { opacity: 1, duration: 0.1 }, 36.2);
  [0, 1].forEach((i) => { gsap.set(`#s10f${i} .tb`, { transformOrigin: CC }); tl.fromTo(`#s10f${i} .tb`, { scale: 1 }, { scale: 1.45, duration: 0.14, yoyo: true, repeat: 3, ease: "sine.inOut" }, 37.36); });
  // T20 1-6: kits orange, the same two stay out
  flipVal("s10ov", 39.95, 2, 1);
  QA("#s10 .kt").forEach((el, i) => tl.set(el, { attr: { fill: P.orange } }, 40.05 + (i % 6) * 0.03));
  QA("#s10 .cp").forEach((el) => tl.set(el, { attr: { fill: P.teal } }, 40.1));
  [0, 1].forEach((i) => tl.fromTo(`#s10f${i} .tb`, { scale: 1 }, { scale: 1.45, duration: 0.14, yoyo: true, repeat: 3, ease: "sine.inOut" }, 41.9));
  rodsBounce("s10", 32.48, 42.8, 8, 0.4);
}

// ===== 11 · bouncers 42.80–46.48: two balls over the head, batter ducks
{
  const C = cam("s11", { z: 1.04, x: 40 });
  C.to(42.8, 3.68, { z: 1.12, x: 80, y: -20 });
  rigS("s11BP"); rigS("s11P"); alive("s11BP", 42.8, 46.48, 1, false); alive("s11P", 42.8, 46.48, 3, false);
  face("s11P", 42.9, "calm");
  [43.3, 44.95].forEach((t, n) => {
    bowlS("s11BP", t);
    tl.fromTo("#s11ball", { x: 210, y: 690, scale: 1 }, { x: 520, y: 1180, duration: 0.22, ease: "power1.in" }, t + 0.02);
    tl.to("#s11ball", { x: 960, y: 560, duration: 0.24, ease: "power1.out" }, t + 0.24);
    tl.to("#s11ball", { x: 1400, y: 380, duration: 0.2, ease: "none" }, t + 0.48);
    pose("s11P", t + 0.12, 0.14, { up: -34, hd: -10, lF: [-30, 50], lB: [20, 40], aF: [-40, -60] }, "power3.out");
    face("s11P", t + 0.14, "shock"); look("s11P", t + 0.14, 0, -12);
    shake("s11", t + 0.24, 6);
    pose("s11P", t + 0.7, 0.24, { up: 0, hd: 0, lF: [-4, 4], lB: [6, 4], aF: [-6, -10] });
    face("s11P", t + 0.75, n ? "angry" : "ooh"); look("s11P", t + 0.75, 0, 0);
  });
}

// ===== 12 · umpire: just one 46.48–48.48
{
  const C = cam("s12", { z: 1.1, y: 60 });
  C.to(46.48, 2.0, { z: 1.0, y: 0 }, "power2.out");
  rigF("s12P"); alive("s12P", 46.48, 48.48, 2);
  dropIn("s12pX", 46.9, -600, 3);
  face("s12P", 46.5, "flat");
  pose("s12P", 46.62, 0.2, { aR: [-168, 0], hd: -5 });
  face("s12P", 47.36, "angry"); nod("s12P", 47.36, 2);
}

// ===== 13 · the overstep 48.48–50.40
{
  const C = cam("s13", { z: 1.0 });
  C.to(48.48, 1.92, { z: 1.14, y: 30 });
  tl.fromTo("#s13boot", { y: -1100 }, { y: 0, duration: 0.3, ease: twos(0.3, "power3.in") }, 48.62);
  shake("s13", 48.92, 12);
  QA("#s13dust .dst").forEach((el, i) => { gsap.set(el, { transformOrigin: CC }); tl.fromTo(el, { scale: 0, opacity: 1 }, { scale: 1.3, opacity: 0, x: (i - 3) * 30, y: -40, duration: 0.5, ease: "power2.out" }, 48.92); });
  rigF("s13UP"); alive("s13UP", 48.48, 50.4, 2);
  face("s13UP", 49.0, "ooh"); pose("s13UP", 49.3, 0.16, { aL: [90, 0], hd: 6 }); face("s13UP", 49.35, "angry");
  land("#s13tag", 49.45, -4);
}

// ===== 14 · free hit 50.40–52.48
{
  const C = cam("s14", { z: 1.0, y: 0 });
  C.to(50.4, 2.08, { z: 1.08, y: -24 });
  rigF("s14P"); alive("s14P", 50.4, 52.48, 4);
  QA("#s14 .lamp").forEach((el) => gsap.set(el, { attr: { fill: P.moon } }));
  face("s14P", 50.5, "ooh"); look("s14P", 50.5, 0, -10);
  stampPress("s14st", 51.55);
  face("s14P", 51.7, "wow"); pose("s14P", 51.7, 0.2, { aR: [-160, -20], aL: [140, 30] }); hop("#s14P", 51.75, 60, 0.36);
  rodsBounce("s14", 51.6, 52.48, 18, 0.3);
}

// ===== 15 · Test: just +1 52.48–55.12
{
  const C = cam("s15", { x: -40 });
  C.to(52.48, 2.64, { x: 20, z: 1.05 });
  rigF("s15P"); rigF("s15UP"); alive("s15P", 52.48, 55.12, 2); alive("s15UP", 52.48, 55.12, 4);
  pose("s15UP", 52.6, 0.2, { aR: [-90, 0] }); face("s15UP", 52.6, "flat");
  face("s15P", 52.7, "ooh"); look("s15P", 52.7, 10, -6);
  land("#s15p1", 53.68, -6);
  face("s15P", 54.0, "flat"); look("s15P", 54.0, 0, 0);
  shrugF("s15P", 54.3); face("s15P", 54.35, "bored");
  land("#s15tag", 54.48, 4);
}

// ===== 16 · the draw 55.12–60.15: sun sinks, handshake, dolly zoom on "nobody wins"
{
  const C = cam("s16", { z: 1.0 });
  C.to(55.12, 3.4, { z: 1.06 });
  C.to(58.6, 1.1, { dz: 0.32 }, twos(1.1, "power2.inOut"));
  C.to(59.7, 0.45, { z: 1.08 });
  gsap.set("#s16sun", { x: 540, y: -400 });
  tl.to("#s16sun", { y: 80, duration: 4.8, ease: "none" }, 55.2);
  rigS("s16P"); rigS("s16Q"); alive("s16P", 55.12, 60.15, 1, false); alive("s16Q", 55.12, 60.15, 3, false);
  face("s16P", 55.3, "calm"); face("s16Q", 55.3, "calm");
  pose("s16P", 56.1, 0.24, { aF: [-80, -10] }); pose("s16Q", 56.1, 0.24, { aF: [-80, -10] });
  for (let i = 0; i < 4; i++) { pose("s16P", 56.4 + i * 0.18, 0.09, { aF: [i % 2 ? -80 : -70, -10] }); pose("s16Q", 56.4 + i * 0.18, 0.09, { aF: [i % 2 ? -80 : -70, -10] }); }
  stampPress("s16st", 57.04);
  face("s16P", 57.3, "flat"); face("s16Q", 57.3, "flat");
  face("s16P", 58.7, "sad"); face("s16Q", 58.75, "sad");
  pose("s16P", 59.0, 0.3, { aF: [-6, -10], hd: 10, up: 8 }); pose("s16Q", 59.0, 0.3, { aF: [-6, -10], hd: 10, up: 8 });
}

// ===== 17 · tied T20 → super over 60.15–63.11
{
  const C = cam("s17", { y: -200, z: 1.1 });
  C.to(60.15, 1.2, { y: 0, z: 1.0 }, "power2.out");
  C.to(61.35, 1.76, { z: 1.05 });
  QA("#s17 .lamp").forEach((el) => gsap.set(el, { attr: { fill: P.moon } }));
  rigF("s17P"); rigF("s17Q"); alive("s17P", 60.15, 63.11, 1); alive("s17Q", 60.15, 63.11, 2);
  face("s17P", 60.3, "shock"); face("s17Q", 60.35, "shock"); look("s17P", 60.3, 6, -12); look("s17Q", 60.3, -6, -12);
  tl.to("#s17 .v0", { opacity: 0, duration: 0.05 }, 61.85); tl.to("#s17 .v1", { opacity: 1, duration: 0.05 }, 61.9);
  shake("s17", 61.9, 8);
  face("s17P", 62.0, "wow"); face("s17Q", 62.05, "wow");
  cheerF("s17P", 62.0, 63.11); cheerF("s17Q", 62.05, 63.11);
  hop("#s17P", 62.1, 50, 0.32); hop("#s17Q", 62.3, 50, 0.32); hop("#s17P", 62.6, 40, 0.3);
  rodsBounce("s17", 61.9, 63.11, 20, 0.28);
}

// ===== 18 · finale 63.11–69.25: board rows land, pull back, save, crane up to the sun
{
  const C = cam("s18", { z: 1.2, y: 260 });
  C.to(63.11, 1.3, { z: 1.0, y: 0 }, "power2.out");
  C.to(64.41, 3.9, { z: 1.03 });
  C.to(68.42, 0.83, { y: -760, z: 1.0 }, "power2.in");
  QA("#s18 .brow").forEach((el, i) => land(el, 63.4 + i * 0.13, i % 2 ? 2 : -2));
  ["s18P1", "s18P2", "s18P3"].forEach((p, k) => { rigF(p); alive(p, 63.11, 69.25, k); face(p, 63.3, "smile"); });
  look("s18P1", 63.5, 6, -12); look("s18P2", 63.5, 0, -12); look("s18P3", 63.5, -6, -12);
  face("s18P1", 64.5, "smug"); face("s18P2", 64.5, "happy"); face("s18P3", 64.5, "wow");
  look("s18P1", 64.6, 0, 0); look("s18P2", 64.6, 0, 0); look("s18P3", 64.6, 0, 0);
  land("#s18p2", 65.6, -4);
  pose("s18P3", 65.6, 0.2, { aL: [100, 20] }); // T20 points at Part 2
  pose("s18P2", 65.9, 0.16, { aL: [150, 40] }); pose("s18P2", 66.1, 0.16, { aL: [130, 70] }); pose("s18P2", 66.3, 0.16, { aL: [150, 40] });
  land("#s18save", 68.23, 6);
  face("s18P1", 68.3, "happy"); cheerF("s18P3", 68.3, 69.25);
}

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
