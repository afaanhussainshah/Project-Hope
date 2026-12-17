// ---------- Part 2 timeline. assets/voiceover.mp3 = 66.85s; word times from assets/transcript.json ----------
buildScenes();
captions();

[["grass", 7.84, 1], ["pillar", 18.08, -1], ["grass", 29.2, 1], ["trunk", 40.24, -1], ["pillar", 52.08, 1], ["grass", 62.55, -1]].forEach(([k, t, d]) => fgSweep(k, t, d));
[["s1", 0, 4.32], ["s2", 4.32, 7.84], ["s3", 7.84, 15.28], ["s4", 15.28, 18.08], ["s5", 18.08, 26], ["s6", 26, 29.2], ["s8", 33.92, 40.24], ["s9", 40.24, 42.72],
  ["s10", 42.72, 48.08], ["s11", 48.08, 52.08], ["s12", 52.08, 57.12], ["s13", 57.12, 60.15], ["s14", 60.15, 62.55], ["s15", 62.55, 66.85]].forEach(([s, a, b]) => {
  ["sun", "c1", "c2", "c3", "moon"].forEach((p) => Q(`#${s}${p}`) && sway(`#${s}${p}`, a, b, 2.2, 1.5));
});
const rodsBounce = (sid, a, b, h = 14, per = 0.38) => bounce(`#${sid} .rod`, a, b, h, per);
const wiggle = (pid, t0, t1, key, a, b, per = 0.24) => { for (let t = t0, k = 0; t < t1 - 0.05; t += per, k++) pose(pid, t, per / 2, { [key]: k % 2 ? a : b }, "sine.inOut"); };

// ===== 1 · hook 0–4.32: crane down, two balls drop on strings, one at each end
{
  const C = cam("s1", { y: -260, z: 1.04 });
  C.to(0, 0.9, { y: 0, z: 1 }, "power2.out");
  C.to(0.9, 3.42, { z: 1.1, x: -10 });
  land("#s1ser", 0.05, -3);
  dropIn("s1sg", 0.3, -600, 1.5);
  dropIn("s1b1", 1.6, -700, 2.5); dropIn("s1b2", 1.84, -700, 2.5);
  ["s1P", "s1Q"].forEach((p, k) => { rigS(p); alive(p, 0, 4.32, k + 1, false); face(p, 0.2, "smile"); });
  pose("s1P", 0.4, 0.2, { aF: [-40, -60] }); pose("s1Q", 0.5, 0.2, { aF: [-40, -60] });
  look("s1P", 1.6, 4, -10); look("s1Q", 1.84, 4, -10); face("s1P", 1.65, "ooh"); face("s1Q", 1.9, "ooh");
  pose("s1P", 2.88, 0.2, { aF: [-160, -10], up: -6 }); face("s1P", 2.9, "happy");
  tl.fromTo("#s1tb1", { y: 0 }, { y: -90, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }, 3.0);
  pose("s1Q", 3.36, 0.2, { aF: [-160, -10], up: -6 }); face("s1Q", 3.38, "happy");
  tl.fromTo("#s1tb2", { y: 0 }, { y: -90, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }, 3.46);
  look("s1P", 3.8, 8, 0); look("s1Q", 3.8, 8, 0); face("s1P", 3.85, "grit"); face("s1Q", 3.9, "smug");
}

// ===== 2 · after over 34 4.32–7.84: captain weighs two balls, tosses one
{
  const C = cam("s2", { z: 1.0, x: 30 });
  C.to(4.32, 3.52, { z: 1.12, x: 0 });
  dropIn("s2ov", 4.36, -600, 1.5);
  flipVal("s2ov", 4.9, 1, 0); flipVal("s2ov", 5.8, 2, 1);
  land("#s2tag", 5.0, -3);
  rigF("s2P"); alive("s2P", 4.32, 7.84, 2); rigF("s2UP"); alive("s2UP", 4.32, 7.84, 4);
  pose("s2P", 4.4, 0.24, { aL: [128, 30], aR: [-128, -30] }); face("s2P", 4.45, "smile");
  look("s2P", 5.9, -10, -6); face("s2P", 5.95, "ooh"); pose("s2P", 5.9, 0.16, { hd: -6 });
  look("s2P", 6.3, 10, -6); pose("s2P", 6.3, 0.16, { hd: 6 });
  face("s2P", 6.72, "smug"); look("s2P", 6.72, 0, 0); pose("s2P", 6.72, 0.16, { hd: 0 });
  pose("s2P", 6.92, 0.12, { aL: [175, 20] });
  tl.to("#s2t", { x: -760, y: -980, rotation: -540, duration: 0.5, ease: "power1.out" }, 7.02);
  pose("s2P", 7.1, 0.2, { aL: [8, 0] });
  pose("s2P", 7.24, 0.18, { aR: [-168, -8] }); hop("#s2P", 7.28, 40, 0.3); face("s2P", 7.3, "happy");
  face("s2UP", 4.5, "calm"); look("s2UP", 4.5, 8, -6); nod("s2UP", 5.0, 2);
  look("s2UP", 7.05, -6, -12); face("s2UP", 7.1, "ooh");
}

// ===== 3 · three brands 7.84–15.28: wide on three cartons, then truck along them
{
  const C = cam("s3", { x: 420, z: 0.6 });
  C.to(7.84, 2.2, { z: 0.63, x: 441 });
  C.to(10.04, 0.5, { x: 0, z: 1 }, twos(0.5, "power2.inOut"));
  C.to(11.7, 0.5, { x: 700 }, twos(0.5, "power2.inOut"));
  C.to(13.38, 0.5, { x: 1400 }, twos(0.5, "power2.inOut"));
  C.to(13.88, 1.4, { z: 1.05 });
  ["s3k1", "s3k2", "s3k3"].forEach((k, i) => sway("#" + k, 7.84 + i * 0.2, 15.28, 1.8, 1.6));
  dropIn("s3sg", 8.0, -600, 1.5);
  land("#s3t1", 10.96, -3); land("#s3t2", 12.64, 2); land("#s3t3", 14.24, -2);
  rise("#s3r", 10.2, 520, 0.34);
  rigS("s3P"); alive("s3P", 10.2, 15.28, 3, false);
  face("s3P", 10.3, "ooh"); look("s3P", 10.3, 4, -10);
  pose("s3P", 10.6, 0.2, { aF: [-150, -20] }); nod("s3P", 11.0, 2); face("s3P", 11.0, "smile");
  pose("s3P", 11.6, 0.1, { aF: [-6, -10] });
  runS("s3P", 11.7, 12.2, 0.2, 0.8); tl.to("#s3A", { x: 990, duration: 0.5, ease: "power1.inOut" }, 11.7);
  pose("s3P", 12.2, 0.16, { lF: [-4, 4], lB: [6, 4], aB: [8, -6], up: 0 });
  face("s3P", 12.66, "wow"); pose("s3P", 12.66, 0.2, { aF: [-150, -20] }); hop("#s3P", 12.7, 34, 0.3);
  pose("s3P", 13.3, 0.1, { aF: [-6, -10] });
  runS("s3P", 13.38, 13.88, 0.2, 0.8); tl.to("#s3A", { x: 1690, duration: 0.5, ease: "power1.inOut" }, 13.38);
  pose("s3P", 13.88, 0.16, { lF: [-4, 4], lB: [6, 4], aB: [8, -6], up: 0 });
  face("s3P", 14.26, "smug"); pose("s3P", 14.26, 0.2, { aF: [-70, -80], hd: -6 }); look("s3P", 14.26, 4, 0);
}

// ===== 4 · all Kookaburra 15.28–18.08: white balls rain into one crate
{
  const C = cam("s4", { y: -120, z: 1.05 });
  C.to(15.28, 2.8, { y: 0, z: 1.08 });
  dropIn("s4sg", 15.32, -600, 1.5); land("#s4tag", 15.6, -2);
  for (let i = 0; i < 9; i++) {
    const y = i > 4 ? 868 : 905;
    gsap.set("#s4b" + i, { opacity: 0 });
    tl.set("#s4b" + i, { opacity: 1 }, 16.7 + i * 0.07);
    tl.fromTo("#s4b" + i, { y: -500 - i * 30 }, { y, duration: 0.42, ease: twos(0.42, "bounce.out") }, 16.7 + i * 0.07);
  }
  ["s4P1", "s4P2"].forEach((p, k) => { rigF(p); alive(p, 15.28, 18.08, k + 2); });
  face("s4P1", 15.4, "ooh"); face("s4P2", 15.5, "ooh"); look("s4P1", 15.4, 8, 4); look("s4P2", 15.5, -8, 4);
  look("s4P1", 16.6, 4, -12); look("s4P2", 16.6, -4, -12);
  pose("s4P1", 17.2, 0.2, { aR: [-70, -30] }); face("s4P1", 17.2, "happy"); nod("s4P1", 17.4, 2);
  face("s4P2", 17.15, "wow"); cheerF("s4P2", 17.15, 18.08);
}

// ===== 5 · new batter 18.08–26.00: walk from the pavilion; clock; timed out (dolly zoom)
{
  const C = cam("s5", { z: 1.0 });
  C.to(18.08, 6.6, { z: 1.08, y: -10 });
  C.to(24.95, 0.9, { dz: 0.38 }, twos(0.9, "power2.inOut"));
  dropIn("s5clk", 18.3, -600, 1.5); flipVal("s5clk", 22.24, 1, 0);
  land("#s5ta", 19.3, -3); gsap.set("#s5tb", { opacity: 0 }); tl.set("#s5ta", { opacity: 0 }, 22.24); land("#s5tb", 22.3, 3);
  gsap.set("#s5bw", { opacity: 0 }); tl.set("#s5bw", { opacity: 1 }, 18.3); hop("#s5bw", 18.3, 20, 0.24);
  tl.fromTo("#s5A", { x: 540, y: 960, scale: 0.4 }, { x: 470, y: 1060, scale: 0.86, duration: 4.9, ease: "none" }, 19.2);
  rigF("s5P"); alive("s5P", 18.08, 26, 1, false);
  face("s5P", 18.35, "ooh"); look("s5P", 18.35, 6, -6);
  walkF("s5P", 19.2, 24.1, 0.24, 1.1);
  face("s5P", 19.3, "grit");
  face("s5P", 22.3, "shock"); look("s5P", 22.3, 0, -12);
  restF("s5P", 24.12, 0.16); face("s5P", 24.5, "ooh"); look("s5P", 24.5, 10, 0);
  face("s5P", 25.1, "shock"); pose("s5P", 25.1, 0.2, { aL: [30, 120], aR: [-30, -120] });
  rigF("s5UP"); alive("s5UP", 18.08, 26, 3);
  face("s5UP", 19.2, "flat"); look("s5UP", 19.2, -8, 0);
  pose("s5UP", 19.4, 0.2, { aR: [-30, -110] }); tl.to("#s5UP .aL", { rotation: 30, duration: 0.2 }, 19.4);
  for (let i = 0; i < 4; i++) pose("s5UP", 19.7 + i * 0.3, 0.12, { aR: [-30, i % 2 ? -110 : -96] });
  restF("s5UP", 21.0, 0.2); face("s5UP", 22.3, "smug");
  pose("s5UP", 24.5, 0.2, { aR: [-172, -6] }); face("s5UP", 24.55, "angry");
  stampPress("s5st", 25.52); shake("s5", 25.52, 10);
}

// ===== 6 · slow over rate 26.00–29.20: the snail beats the bowler, a point comes off
{
  const C = cam("s6", { x: -40, z: 1.04 });
  C.to(26, 3.2, { x: 40, z: 1.1 });
  dropIn("s6pt", 26.05, -600, 1.5); land("#s6tag", 26.3, -2);
  flipVal("s6pt", 28.08, 1, 0); stampPress("s6st", 28.2);
  tl.to("#s6sun", { x: 900, duration: 3.2, ease: "none" }, 26);
  rigS("s6P"); alive("s6P", 26, 29.2, 2, false);
  runS("s6P", 26.0, 28.0, 0.5, 0.4); tl.to("#s6A", { x: 400, duration: 2.0, ease: "none" }, 26);
  pose("s6P", 28.0, 0.2, { lF: [-4, 4], lB: [6, 4], aF: [-6, -10], aB: [8, -6], up: 0 });
  face("s6P", 26.1, "calm"); face("s6P", 28.2, "shock"); look("s6P", 28.2, 4, -12); face("s6P", 28.7, "sad");
  tl.to("#s6sn", { x: 640, duration: 3.2, ease: "none" }, 26);
  rigF("s6BP"); alive("s6BP", 26, 29.2, 4);
  face("s6BP", 26.3, "bored"); face("s6BP", 26.9, "ooh"); pose("s6BP", 26.9, 0.2, { hd: 8 }); face("s6BP", 27.5, "bored"); pose("s6BP", 27.5, 0.2, { hd: 0 });
  face("s6BP", 28.3, "smug");
}

// ===== 7 · pay mid-match 29.20–33.92: overhead, rotating; one fielder yanked inside
{
  const C = cam("s7", { r: -5, z: 1.0 });
  C.to(29.2, 4.72, { r: 4, z: 1.06 });
  dropIn("s7sg", 29.25, -600, 1.5);
  QA("#s7 .tb").forEach((el, i) => { gsap.set(el, { transformOrigin: CC }); tl.fromTo(el, { scale: 1 }, { scale: 1.06, duration: 0.3 + (i % 3) * 0.05, yoyo: true, repeat: 14, ease: "sine.inOut" }, 29.2 + (i % 5) * 0.07); });
  tl.to("#s7hl", { opacity: 1, duration: 0.08 }, 31.84);
  tl.to("#s7hl", { opacity: 0, duration: 0.08 }, 32.5);
  tl.to("#s7y", { x: 700, y: 676, duration: 0.34, ease: twos(0.34, "back.out(1.4)") }, 32.48);
  land("#s7tag", 31.9, -3);
  rodsBounce("s7", 29.2, 33.92, 8, 0.4);
}

// ===== 8 · 12 Test nations 33.92–40.24: velvet rope, then crane back to every member
{
  const C = cam("s8", { z: 1.0 });
  C.to(33.92, 2.5, { z: 1.05 });
  C.to(36.48, 1.6, { z: 0.6 }, twos(1.6, "power2.inOut"));
  C.to(38.08, 2.16, { z: 0.56 });
  dropIn("s8sg", 33.96, -600, 1.5); flipVal("s8sg", 36.6, 1, 0);
  for (let i = 0; i < 12; i++) rise("#s8f" + i, 34.1 + i * 0.06, 300, 0.3);
  QA("#s8 .wrow").forEach((el, i) => rise(el, 36.55 + (i % 21) * 0.06, 260, 0.3));
  rigF("s8P"); alive("s8P", 33.92, 40.24, 1);
  poseNow("s8P", { aL: [-34, -104], aR: [34, 104] });
  face("s8P", 34.0, "smug"); nod("s8P", 34.9, 2);
  face("s8P", 36.6, "shock"); restF("s8P", 36.7, 0.2); look("s8P", 36.8, -10, -6); look("s8P", 37.3, 10, -6);
  face("s8P", 38.3, "happy"); look("s8P", 38.3, 0, 0); shrugF("s8P", 38.3);
}

// ===== 9 · born by accident 40.24–42.72
{
  const C = cam("s9", { y: -60 });
  C.to(40.24, 2.48, { y: 0, z: 1.06 });
  dropIn("s9pO", 40.5, -600, 2); dropIn("s9pX", 40.8, -600, 2);
  ["s9P1", "s9P2"].forEach((p, k) => { rigF(p); alive(p, 40.24, 42.72, k + 1); });
  face("s9P1", 40.5, "ooh"); look("s9P1", 40.5, 0, -12); face("s9P2", 40.8, "ooh"); look("s9P2", 40.8, 0, -12);
  shrugF("s9P1", 41.44); shrugF("s9P2", 41.54); face("s9P1", 41.44, "smile"); face("s9P2", 41.54, "smile");
  stampPress("s9st", 42.0);
  face("s9P1", 42.1, "smug"); face("s9P2", 42.1, "wow"); hop("#s9P2", 42.1, 34, 0.3);
}

// ===== 10 · Melbourne 1971 42.72–48.08: crane down through rain, TEST becomes ONE DAY
{
  const C = cam("s10", { y: -520 });
  C.to(42.72, 1.3, { y: 0 }, "power2.out");
  C.to(44.02, 3.3, { z: 1.06 });
  C.to(47.36, 0.72, { z: 1.0, y: -30 });
  QA("#s10 .rn").forEach((el, i) => tl.fromTo(el, { y: -160 + i * 60 }, { y: 160 + i * 60, duration: 0.32, ease: "none", repeat: 14 }, 42.72));
  tl.to("#s10 .rn", { opacity: 0, duration: 0.2 }, 47.3);
  gsap.set("#s10sun", { opacity: 0 }); tl.set("#s10sun", { opacity: 1 }, 47.36); dropIn("s10sun", 47.36, -700, 2);
  tl.to(["#s10c1", "#s10c2", "#s10c3"], { y: -1100, duration: 0.5, ease: twos(0.5, "power2.in") }, 47.3);
  dropIn("s10sg", 42.9, -600, 1.5); flipVal("s10sg", 46.72, 1, 0);
  land("#s10tag", 43.76, -2);
  ["s10P1", "s10P2"].forEach((p, k) => { rigF(p); alive(p, 42.72, 48.08, k + 3); face(p, 43.1, "sad"); });
  look("s10P1", 43.2, 0, -12); look("s10P2", 43.2, 0, -12);
  headShake("s10P1", 44.4, 3);
  face("s10P1", 46.75, "ooh"); face("s10P2", 46.8, "wow"); look("s10P1", 46.75, 8, 0); look("s10P2", 46.8, -8, 0);
  tl.to("#s10cv", { x: -1500, duration: 0.42, ease: twos(0.42, "power2.in") }, 47.4);
  face("s10P1", 47.4, "happy"); hop("#s10P1", 47.5, 40, 0.3); face("s10P2", 47.4, "happy"); hop("#s10P2", 47.6, 40, 0.3);
}

// ===== 11 · 46,000 came 48.08–52.08: the stands fill row by row
{
  const C = cam("s11", { y: 80, z: 1.02 });
  C.to(48.08, 2.4, { y: -40, z: 1.08 });
  C.to(50.48, 1.6, { z: 1.12 });
  for (let r = 0; r < 4; r++) rise("#s11row" + r, 48.12 + r * 0.14, 360, 0.3);
  dropIn("s11sg", 48.1, -600, 1.5);
  flipVal("s11sg", 48.4, 1, 0); flipVal("s11sg", 48.8, 2, 1); flipVal("s11sg", 49.2, 3, 2);
  rodsBounce("s11", 48.9, 52.08, 14, 0.36);
  stampPress("s11st", 50.64); land("#s11tag", 49.5, -3);
  ["s11P1", "s11P2"].forEach((p, k) => { rigF(p); alive(p, 48.08, 52.08, k + 1); });
  face("s11P1", 48.2, "ooh"); face("s11P2", 48.3, "ooh"); look("s11P1", 48.2, 0, -12); look("s11P2", 48.3, 0, -12);
  face("s11P1", 49.3, "wow"); face("s11P2", 49.3, "happy"); cheerF("s11P2", 49.3, 50.4); restF("s11P2", 50.4);
  pose("s11P1", 49.4, 0.2, { aR: [-150, -20] }); hop("#s11P1", 49.5, 36, 0.3);
  face("s11P1", 50.7, "smug"); face("s11P2", 50.7, "smile");
}

// ===== 12 · 2005 52.08–57.12: night push-in, the joke game
{
  const C = cam("s12", { z: 1.0, x: -30 });
  C.to(52.08, 3.5, { z: 1.12, x: 0 });
  C.to(55.6, 1.52, { z: 1.16 }, "power2.out");
  land("#s12tag", 52.3, -2); dropIn("s12sg", 52.5, -600, 1.5);
  rodsBounce("s12", 52.08, 57.12, 10, 0.4);
  ["s12P1", "s12P2"].forEach((p, k) => { rigF(p); alive(p, 52.08, 57.12, k + 2); });
  face("s12P1", 52.2, "smile"); face("s12P2", 52.3, "smug");
  wiggle("s12P1", 52.4, 55.6, "hd", 7, -7, 0.32);
  pose("s12P2", 53.0, 0.2, { aL: [40, 100] }); for (let i = 0; i < 6; i++) pose("s12P2", 53.2 + i * 0.2, 0.1, { aL: [40, i % 2 ? 100 : 120] }); // twirls the fake tache
  restF("s12P2", 54.6);
  face("s12P1", 55.92, "happy"); face("s12P2", 55.92, "happy");
  pose("s12P1", 55.92, 0.2, { aL: [30, 100], aR: [-30, -100] }); pose("s12P2", 55.92, 0.2, { aL: [30, 100], aR: [-30, -100] });
  hop("#s12P1", 56.0, 36, 0.3); hop("#s12P2", 56.15, 36, 0.3);
  wiggle("s12P1", 56.3, 57.1, "up", 4, -4, 0.16); wiggle("s12P2", 56.3, 57.1, "up", -4, 4, 0.16);
}

// ===== 13 · fake underarm 57.12–60.15: the roll along the ground, camera trucks with it
{
  const C = cam("s13", { z: 1.06 });
  C.to(57.12, 2.0, { z: 1.1 });
  C.to(59.2, 0.9, { x: 120 }, "sine.inOut");
  land("#s13tag", 57.3, -2);
  rigS("s13P"); rigS("s13Q"); alive("s13P", 57.12, 60.15, 1, false); alive("s13Q", 57.12, 60.15, 3, false);
  face("s13P", 57.2, "smug"); face("s13Q", 57.2, "calm");
  pose("s13Q", 57.3, 0.2, { aF: [-20, -40], up: 10, lF: [-14, 20], lB: [16, 20] });
  pose("s13P", 58.7, 0.26, { aF: [70, -10], up: 16, lF: [-40, 40], lB: [30, 60] });
  pose("s13P", 59.12, 0.14, { aF: [-60, 0], up: 24 }, "power2.in");
  tl.set("#s13hb", { opacity: 0 }, 59.2); tl.set("#s13ball", { opacity: 1 }, 59.2);
  tl.fromTo("#s13ball", { x: 330, rotation: 0 }, { x: 860, rotation: 900, duration: 0.8, ease: "power1.out" }, 59.2);
  face("s13Q", 59.3, "shock"); look("s13Q", 59.3, 2, 12);
  face("s13Q", 59.75, "happy"); headShake("s13Q", 59.8, 2);
  face("s13P", 59.6, "happy"); pose("s13P", 59.7, 0.2, { aF: [-150, -20], up: 0, lF: [-4, 4], lB: [6, 4] });
}

// ===== 14 · red card 60.15–62.55: whip pan to the umpire
{
  const C = cam("s14", { x: -420, z: 1.08 });
  C.whip(60.15, 0.36, { x: 0 });
  C.to(60.6, 1.95, { z: 1.16 });
  rigF("s14UP"); alive("s14UP", 60.15, 62.55, 2);
  gsap.set("#s14UP .aR .prop", { opacity: 0 });
  face("s14UP", 60.2, "flat");
  pose("s14UP", 60.45, 0.14, { aR: [14, 40] });
  tl.set("#s14UP .aR .prop", { opacity: 1 }, 60.7);
  pose("s14UP", 60.71, 0.14, { aR: [-170, -6] }, "power3.out"); face("s14UP", 60.72, "angry"); hop("#s14UP", 60.72, 26, 0.24);
  for (let i = 0; i < 4; i++) pose("s14UP", 61.0 + i * 0.12, 0.06, { aR: [i % 2 ? -170 : -160, -6] });
  face("s14UP", 61.9, "smug"); blink("s14UP", 62.1);
  land("#s14tag", 60.95, -2);
  rigS("s14BP"); alive("s14BP", 60.15, 62.55, 3, false);
  face("s14BP", 60.8, "shock"); pose("s14BP", 60.8, 0.18, { aF: [-160, -20], aB: [-150, -10] });
  face("s14BP", 61.6, "happy"); pose("s14BP", 61.6, 0.2, { aF: [-30, -90], aB: [20, -80] }); hop("#s14BP", 61.7, 30, 0.3);
}

// ===== 15 · finale 62.55–66.85: checklist under the moon, a paper plane goes out
{
  const C = cam("s15", { y: -40, z: 1.04 });
  C.to(62.55, 4.3, { y: 0, z: 1.0 });
  tl.fromTo("#s15board", { y: -900 }, { y: 0, duration: 0.42, ease: twos(0.42, "back.out(1.4)") }, 62.6);
  for (let i = 0; i < 8; i++) { land("#s15r" + i, 62.95 + i * 0.08, i % 2 ? 1 : -1); land("#s15k" + i, 63.5 + i * 0.1, -10); }
  ["s15P1", "s15P2", "s15P3", "s15P4"].forEach((p, k) => { rigF(p); alive(p, 62.55, 66.85, k); face(p, 62.7, "smile"); look(p, 62.7, 0, -12); });
  face("s15P1", 63.6, "smug"); face("s15P2", 63.7, "happy"); face("s15P4", 63.8, "ooh");
  pose("s15P3", 64.07, 0.18, { aR: [-150, -40] }); face("s15P3", 64.07, "wow");
  gsap.set("#s15pl", { opacity: 0 }); tl.set("#s15pl", { opacity: 1 }, 64.3);
  tl.fromTo("#s15pl", { x: 720, y: 820, rotation: -10 }, { x: 1250, y: 260, rotation: -28, duration: 1.0, ease: "power1.in" }, 64.3);
  ["s15P1", "s15P2", "s15P4"].forEach((p) => look(p, 64.4, 10, -10));
  pose("s15P3", 64.5, 0.2, { aR: [-100, -30] }); face("s15P3", 64.6, "happy");
  face("s15P1", 65.4, "happy"); face("s15P2", 65.4, "smug"); face("s15P4", 65.4, "smile");
  ["s15P1", "s15P2", "s15P3", "s15P4"].forEach((p) => look(p, 65.4, 0, 0));
  cheerF("s15P3", 65.9, 66.85); pose("s15P2", 65.9, 0.18, { aL: [150, 40] });
}

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
