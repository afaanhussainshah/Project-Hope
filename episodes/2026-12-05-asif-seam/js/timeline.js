// ---------- timeline: assets/voiceover.mp3 (62.28s), word times from assets/transcript.json ----------
const tl = gsap.timeline({ paused: true });
const CC = "50% 50%";
const SPRING = "back.out(1.15)";
// "on twos": quantise an ease to 15 steps per second so motion reads hand-animated
const twos = (dur, base = "power2.inOut") => {
  const f = gsap.parseEase(base), n = Math.max(1, Math.round(dur * 15));
  return (t) => f(Math.min(1, Math.floor(t * n + 1e-6) / n));
};
const pop = (sel, t, o = {}) => {
  gsap.set(sel, { transformOrigin: o.origin || CC });
  return tl.from(sel, { scale: o.s || 0.9, opacity: 0, y: "+=" + (o.y == null ? 30 : o.y), duration: o.d || 0.4, ease: o.ease || SPRING }, t);
};
const shake = (sel, t, a = 14) =>
  tl.to(sel, { x: a, y: -a * 0.6, duration: 0.04 }, t).to(sel, { x: -a * 0.8, y: a * 0.5, duration: 0.04 }, t + 0.04).to(sel, { x: a * 0.4, y: a * 0.3, duration: 0.04 }, t + 0.08).to(sel, { x: 0, y: 0, duration: 0.05 }, t + 0.12);
const stampIn = (sel, t, r = -8) => {
  gsap.set(sel + " > g", { transformOrigin: CC });
  tl.fromTo(sel + " > g", { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 0.92, duration: 0.16, ease: "power3.in" }, t);
};
const zoomPunch = (id, t, to = 1.08) => {
  tl.to(`#${id} .cam`, { scale: to, duration: 0.14, ease: "power2.out", transformOrigin: CC }, t);
  tl.to(`#${id} .cam`, { scale: 1 + (to - 1) * 0.4, duration: 0.3, ease: "power2.inOut", transformOrigin: CC }, t + 0.14);
};
const push = (id, t, d, from, to, origin = "50% 50%") =>
  tl.fromTo(`#${id} svg`, { scale: from }, { scale: to, duration: d, ease: "none", transformOrigin: origin }, t);
// paper boil: the puppet card jitters between 3 hand-cut positions every 2 frames
const BOIL = [[0.9, -0.6, 0.35], [-0.7, 0.5, -0.3], [0.2, 0.9, 0.1]];
const boil = (sel, t0, t1) => {
  let k = 0;
  for (let t = t0; t < t1; t += 2 / 30, k++) { const b = BOIL[k % 3]; tl.set(sel, { x: b[0], y: b[1], rotation: b[2], svgOrigin: "0 0" }, t); }
};

// ---- puppet joints ----
const J = (pid, cls) => `#${pid} .${cls}`;
function rigSide(pid) {
  gsap.set([J(pid, "aF"), J(pid, "aB")], { svgOrigin: "0 -190" });
  gsap.set([J(pid, "aF .fo"), J(pid, "aB .fo")], { svgOrigin: "0 -80" });
  gsap.set([J(pid, "lF"), J(pid, "lB"), J(pid, "up")], { svgOrigin: "0 0" });
  gsap.set([J(pid, "lF .sh"), J(pid, "lB .sh")], { svgOrigin: "0 130" });
  gsap.set(J(pid, "hd"), { svgOrigin: "0 -205" });
  poseNow(pid, { aF: [12, -24], aB: [-12, -20], lF: [-4, 4], lB: [6, 6] });
}
function rigFront(pid) {
  gsap.set(J(pid, "aL"), { svgOrigin: "-86 -188" }); gsap.set(J(pid, "aL .fo"), { svgOrigin: "-86 -78" });
  gsap.set(J(pid, "aR"), { svgOrigin: "86 -188" }); gsap.set(J(pid, "aR .fo"), { svgOrigin: "86 -78" });
  gsap.set(J(pid, "lL"), { svgOrigin: "-36 0" }); gsap.set(J(pid, "lL .sh"), { svgOrigin: "-36 130" });
  gsap.set(J(pid, "lR"), { svgOrigin: "36 0" }); gsap.set(J(pid, "lR .sh"), { svgOrigin: "36 130" });
  gsap.set(J(pid, "hd"), { svgOrigin: "0 -230" }); gsap.set(J(pid, "up"), { svgOrigin: "0 0" });
  poseNow(pid, { aL: [10, -8], aR: [-10, 8] });
}
const LIMBS = { aF: ["aF", "aF .fo"], aB: ["aB", "aB .fo"], lF: ["lF", "lF .sh"], lB: ["lB", "lB .sh"], aL: ["aL", "aL .fo"], aR: ["aR", "aR .fo"], lL: ["lL", "lL .sh"], lR: ["lR", "lR .sh"] };
function poseNow(pid, o) {
  for (const k in o) {
    if (k === "hd" || k === "up") gsap.set(J(pid, k), { rotation: o[k] });
    else { gsap.set(J(pid, LIMBS[k][0]), { rotation: o[k][0] }); gsap.set(J(pid, LIMBS[k][1]), { rotation: o[k][1] }); }
  }
}
function pose(pid, t, d, o, base = "power2.inOut") {
  const ease = twos(d, base);
  for (const k in o) {
    if (k === "hd" || k === "up") tl.to(J(pid, k), { rotation: o[k], duration: d, ease }, t);
    else {
      tl.to(J(pid, LIMBS[k][0]), { rotation: o[k][0], duration: d, ease }, t);
      tl.to(J(pid, LIMBS[k][1]), { rotation: o[k][1], duration: d, ease }, t);
    }
  }
}
// side-on run cycle
function runSide(pid, t0, t1, step = 0.2) {
  let k = 0;
  for (let t = t0; t < t1 - 0.05; t += step, k++) {
    const a = k % 2 ? 1 : -1;
    pose(pid, t, step, { lF: [-34 * a, 10 + (a > 0 ? 70 : 10)], lB: [34 * a, 10 + (a < 0 ? 70 : 10)], aF: [36 * a, -50], aB: [-36 * a, -50], up: 8 }, "sine.inOut");
  }
}
// front / back walk or run
function walkFront(pid, t0, t1, step = 0.24, amp = 1) {
  let k = 0;
  for (let t = t0; t < t1 - 0.05; t += step, k++) {
    const a = k % 2 ? 1 : -1;
    pose(pid, t, step, { lL: [4 * a * amp, (a > 0 ? 30 : 0) * amp], lR: [-4 * a * amp, (a < 0 ? -30 : 0) * amp], aL: [10 + 10 * a * amp, -10], aR: [-10 + 10 * a * amp, 10] }, "sine.inOut");
  }
}
// side-on delivery: gather, release at t, follow through
function bowlSide(pid, t) {
  pose(pid, t - 0.42, 0.24, { aF: [80, -10], aB: [-160, -10], lF: [-40, 20], lB: [20, 30], up: -6 });
  pose(pid, t - 0.16, 0.16, { aF: [200, 0], aB: [-60, -30], lF: [-28, 0], lB: [36, 50], up: 10 }, "power2.in");
  pose(pid, t + 0.02, 0.26, { aF: [320, -10], aB: [10, -40], up: 22, lB: [44, 70] }, "power2.out");
}

// ---- captions (one card, key word in terracotta) ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// ---- paper flat slides across between acts ----
gsap.set("#wipe", { x: -1700 });
[[10.45, 1], [17.75, -1], [26.22, 1], [34.22, -1], [43.42, 1], [52.55, -1], [56.95, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.38, ease: "none" }, t - 0.19));

const SC = [["s1", 0, 4.15], ["s2", 4.15, 6.95], ["s3", 6.95, 8.22], ["s4", 8.22, 10.45], ["s5", 10.45, 12.72], ["s6", 12.72, 15.6], ["s7", 15.6, 17.75], ["s8", 17.75, 21.42],
  ["s9", 21.42, 23.2], ["s10", 23.2, 26.22], ["s11", 26.22, 28.75], ["s12", 28.75, 30.55], ["s13", 30.55, 34.22], ["s14", 34.22, 37.65], ["s15", 37.65, 40.95], ["s16", 40.95, 43.42],
  ["s17", 43.42, 46.22], ["s18", 46.22, 49.82], ["s19", 49.82, 52.55], ["s20", 52.55, 56.95], ["s21", 56.95, 59.97], ["s22", 59.97, 62.28]];
SC.forEach(([s, a, b]) => { if (document.querySelector("#" + s + " .boil")) boil("#" + s + " .boil", a, b); });

// ===== 1 / 22  worm's-eye hero + pace dial
function wormBeats(sid, pid, t0, t1, loop) {
  const P_ = pid + "P";
  rigFront(P_);
  gsap.set(`#${pid}Needle`, { svgOrigin: "0 0", rotation: loop ? -62 : -84 });
  push(sid, t0, t1 - t0, 1, 1.06, "50% 70%");
  tl.to(J(P_, "up"), { y: -5, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: Math.floor((t1 - t0) / 0.5) - 1 }, t0);
  if (!loop) {
    tl.to(`#${pid}Needle`, { rotation: 48, duration: 0.9, ease: twos(0.9, "power2.out") }, 0.4);
    tl.to(`#${pid}Needle`, { rotation: 36, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3 }, 1.3);
    tl.to(`#${pid}Needle`, { rotation: -62, duration: 0.3, ease: twos(0.3, "power3.in") }, 2.8);
    shake(`#${pid}Dial`, 3.1, 8);
    pose(P_, 3.3, 0.24, { aL: [70, -90], aR: [-70, 90], hd: -6 });
    zoomPunch(sid, 3.44, 1.06);
  } else {
    pose(P_, 60.3, 0.3, { aR: [-168, 0], hd: 4 }, "back.out(1.4)");
    tl.to(`#${pid}Needle`, { rotation: -40, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 5 }, 60.6);
  }
}
wormBeats("s1", "s1A", 0, 4.15, false);
wormBeats("s22", "s22A", 59.97, 62.28, true);

// ===== 2  wide side-on run-up with parallax (4.15-6.95)
rigSide("s2P");
runSide("s2P", 4.15, 6.95, 0.2);
tl.to("#s2A", { x: 650, duration: 2.8, ease: "none" }, 4.15);
tl.to("#s2crowd", { x: -70, duration: 2.8, ease: "none" }, 4.15);
tl.to("#s2boards", { x: -180, duration: 2.8, ease: "none" }, 4.15);
tl.to("#s2fg", { x: -620, duration: 2.8, ease: "none" }, 4.15);
pop("#s2tag", 4.3);

// ===== 3  skinny as a rake (6.95-8.22)
rigFront("s3P");
tl.from("#s3rake", { y: -1500, duration: 0.3, ease: twos(0.3, "power3.in") }, 6.97);
shake("#s3 .cam", 7.27, 8);
pose("s3P", 7.3, 0.2, { hd: 8, aR: [-40, 60] });
pop("#s3tag", 7.6);
push("s3", 6.95, 1.27, 1, 1.05, "55% 60%");

// ===== 4  never express (8.22-10.45)
rigSide("s4P");
runSide("s4P", 8.22, 10.45, 0.3);
tl.fromTo("#s4train", { x: 0 }, { x: 2700, duration: 1.4, ease: "none" }, 8.4);
pose("s4P", 8.7, 0.2, { hd: -10 });
pose("s4P", 9.8, 0.2, { hd: 0 });
push("s4", 8.22, 2.23, 1, 1.05);

// ===== 5  macro grip (10.45-12.72)
tl.from("#s5hand", { y: 420, duration: 0.45, ease: twos(0.45, "power3.out") }, 10.5);
gsap.set("#s5ball", { svgOrigin: "540 760" });
tl.from("#s5ball", { rotation: -10, duration: 0.6, ease: twos(0.6, "power2.out") }, 10.6);
push("s5", 10.45, 2.27, 1, 1.08, "50% 45%");
zoomPunch("s5", 11.92, 1.08);

// ===== 6  bolt upright (12.72-15.6)
function seamBeats(k, tSnap, tMinis) {
  gsap.set(`#${k}seam`, { svgOrigin: "0 0" });
  gsap.set(`.${k}mini > g`, { transformOrigin: CC });
  if (tSnap != null) {
    tl.to(`#${k}seam`, { rotation: 0, duration: 0.22, ease: twos(0.22, "back.out(2)") }, tSnap);
    tl.to(`#${k}bub`, { attr: { cx: 0 }, duration: 0.3, ease: twos(0.3, "back.out(1.6)") }, tSnap + 0.05);
    zoomPunch(k, tSnap, 1.06);
  } else { gsap.set(`#${k}seam`, { rotation: 0 }); gsap.set(`#${k}bub`, { attr: { cx: 0 } }); }
  if (tMinis != null) gsap.utils.toArray(`.${k}mini > g`).forEach((el, i) => tl.from(el, { scale: 0, opacity: 0, duration: 0.3, ease: SPRING }, tMinis + i * 0.14));
}
seamBeats("s6", 13.36, 14.48);
push("s6", 12.72, 2.88, 1, 1.05);

// ===== 7  lands on the stitches (15.6-17.75)
tl.fromTo("#s7ball", { y: 300 }, { y: 1080, duration: 1.05, ease: twos(1.05, "power2.in") }, 15.7);
gsap.set("#s7sq", { transformOrigin: "50% 100%" });
tl.to("#s7sq", { scaleY: 0.72, scaleX: 1.22, duration: 0.07, yoyo: true, repeat: 1 }, 16.75);
gsap.set("#s7dust .dst", { transformOrigin: CC });
tl.fromTo("#s7dust .dst", { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.2, stagger: 0.02, ease: "power2.out" }, 16.78);
tl.to("#s7dust .dst", { opacity: 0, y: -40, duration: 0.4 }, 17.2);
tl.set("#s7crack", { opacity: 1 }, 16.78);
tl.to("#s7ball", { y: 900, scale: 0.25, duration: 0.6, ease: twos(0.6, "power1.out") }, 17.0);
zoomPunch("s7", 16.96, 1.07);

// ===== 8  drone: either way (17.75-21.42)
pop("#s8q", 18.85, { s: 0.6 });
tl.to("#s8q", { opacity: 0, scale: 0.8, duration: 0.15 }, 20.05);
tl.fromTo("#m8a .mk", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.45, ease: twos(0.45, "power1.out") }, 20.16);
tl.fromTo("#m8b .mk", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.45, ease: twos(0.45, "power1.out") }, 20.72);
pop("#s8tIn", 20.4); pop("#s8tAw", 20.95);
push("s8", 17.75, 3.67, 1, 1.05);

// ===== 9  split screen: same wrist, same action (21.42-23.2)
rigSide("s9PL"); rigSide("s9PR");
bowlSide("s9PL", 21.85); bowlSide("s9PR", 21.85);
bowlSide("s9PL", 22.78); bowlSide("s9PR", 22.78);

// ===== 10  batter POV (23.2-26.22)
rigFront("s10P");
tl.to("#s10A", { scale: 0.5, y: 820, duration: 2.1, ease: "none" }, 23.2);
walkFront("s10P", 23.2, 25.3, 0.16, 1.6);
pose("s10P", 25.3, 0.22, { aR: [-170, 0], aL: [40, -30] }, "power2.out");
pose("s10P", 25.55, 0.2, { aR: [-40, 0] }, "power2.in");
gsap.utils.toArray(".s10q").forEach((el, i) => pop(el, 24.08 + i * 0.2, { s: 0.6 }));
tl.to("#s10helm", { y: 10, duration: 0.5, yoyo: true, repeat: 5, ease: "sine.inOut" }, 23.2);

// ===== 11  behind the stumps (26.22-28.75)
rigFront("s11P");
pose("s11P", 26.5, 0.3, { aR: [-170, 0], aL: [60, -40] }, "power2.out");
pose("s11P", 26.9, 0.2, { aR: [-30, 0], aL: [10, -8] }, "power2.in");
const cnt = { v: 0 };
tl.to(cnt, { v: 106, duration: 1.3, ease: "power1.out", onUpdate: () => { const e = document.getElementById("cntT"); if (e) e.textContent = Math.round(cnt.v); } }, 26.6);
pop("#s11cnt", 26.3);
gsap.set("#st1", { svgOrigin: "380 2080" }); gsap.set("#st3", { svgOrigin: "700 2080" }); gsap.set("#st2", { svgOrigin: "540 2080" });
tl.to("#st1", { rotation: -16, duration: 0.25, ease: "power3.out" }, 27.28);
tl.to("#st3", { rotation: 18, duration: 0.25, ease: "power3.out" }, 27.28);
tl.to("#st2", { rotation: 6, y: -120, duration: 0.3, ease: "power3.out" }, 27.28);
tl.to("#bl1", { x: -520, y: -700, rotation: -220, svgOrigin: "535 771", duration: 0.6, ease: "power2.out" }, 27.28);
tl.to("#bl2", { x: 520, y: -640, rotation: 240, svgOrigin: "695 771", duration: 0.6, ease: "power2.out" }, 27.28);
shake("#s11 .cam", 27.28, 16);

// ===== 12  scoreboard (28.75-30.55)
rigFront("s12P");
["#tl3", "#tl4", "#tl5"].forEach((s) => gsap.set(s + " > g", { transformOrigin: CC }));
["#tl1", "#tl2"].forEach((s, i) => { gsap.set(s, { transformOrigin: "50% 50%" }); tl.from(s, { scaleY: 0, duration: 0.18, ease: twos(0.18, "power2.out") }, 29.2 + i * 0.1); });
pose("s12P", 29.7, 0.25, { aR: [-150, -40], hd: -4 });
push("s12", 28.75, 1.8, 1, 1.04);

// ===== 13  podium (30.55-34.22)
rigFront("s13P"); rigFront("s13S");
tl.fromTo("#s13 svg", { scale: 1.3, x: 270, y: -40 }, { scale: 1.3, x: 270, y: -40, duration: 1.3, ease: "none", transformOrigin: "50% 60%" }, 30.55);
tl.to("#s13 svg", { scale: 1, x: 0, y: 0, duration: 0.6, ease: twos(0.6, "power2.inOut") }, 31.85);
pop("#s13tag", 30.7);
pose("s13S", 32.4, 0.3, { aL: [150, -20], aR: [-150, 20] }, "back.out(1.4)");
pose("s13P", 33.0, 0.3, { hd: 6, aR: [-30, 50] });

// ===== 14  AB, over the shoulder (34.22-37.65)
rigFront("s14P"); rigFront("s14AB");
tl.to("#s14A", { scale: 0.36, y: 700, duration: 2.6, ease: "none" }, 34.22);
walkFront("s14P", 34.22, 36.8, 0.16, 1.6);
pose("s14P", 36.8, 0.22, { aR: [-170, 0] }, "power2.out");
tl.to("#s14AB .sh", { rotation: 5, duration: 0.08, yoyo: true, repeat: 15, ease: "none" }, 35.9);
pop("#s14tag", 34.4);
push("s14", 34.22, 3.43, 1, 1.06, "35% 60%");

// ===== 15  Amla, low angle (37.65-40.95)
rigFront("s15P");
pop("#s15tag", 37.8);
pose("s15P", 39.5, 0.2, { hd: 5 }); pose("s15P", 39.8, 0.2, { hd: -3 }); pose("s15P", 40.1, 0.2, { hd: 0 });
push("s15", 37.65, 3.3, 1, 1.07, "50% 70%");

// ===== 16  Anderson takes notes (40.95-43.42)
rigFront("s16P");
pop("#s16tag", 41.0);
gsap.utils.toArray("#s16draw .dr").forEach((el, i) => pop(el, 41.3 + i * 0.55, { s: 0.8 }));
gsap.set("#s16book", { transformOrigin: CC });
tl.to("#s16book", { rotation: 4, duration: 0.2, yoyo: true, repeat: 9, ease: twos(0.2, "sine.inOut") }, 41.2);
pose("s16P", 41.2, 0.3, { aL: [-40, -100], hd: 8 });
push("s16", 40.95, 2.47, 1, 1.04);

// ===== 17  Lord's, Dutch tilt (43.42-46.22)
rigSide("s17P");
runSide("s17P", 43.42, 46.22, 0.22);
tl.to("#s17A", { x: 640, duration: 2.8, ease: "none" }, 43.42);
gsap.set("#s17tilt", { svgOrigin: "540 900" });
tl.fromTo("#s17tilt", { rotation: -6 }, { rotation: -11, duration: 2.8, ease: "none" }, 43.42);
pop("#s17tag", 44.4);

// ===== 18  the no-ball (46.22-49.82)
tl.fromTo("#s18boot", { y: -500, scale: 1.4 }, { y: 870, scale: 1, duration: 0.32, ease: twos(0.32, "power3.in") }, 46.55);
gsap.set("#s18dust .dst", { transformOrigin: CC });
tl.fromTo("#s18dust .dst", { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.2, stagger: 0.02 }, 46.87);
tl.to("#s18dust .dst", { opacity: 0, y: -30, duration: 0.4 }, 47.3);
shake("#s18 .cam", 46.87, 10);
stampIn("#s18stamp", 47.2, -8);
gsap.utils.toArray("#s18notes .note").forEach((el, i) => {
  tl.to(el, { y: 1650, rotation: (i % 2 ? 1 : -1) * (160 + i * 20), duration: 1.0 + (i % 3) * 0.15, ease: "none" }, 48.8 + (i % 4) * 0.08);
});
push("s18", 46.22, 3.6, 1, 1.06, "50% 55%");

// ===== 19  jail + ban (49.82-52.55)
rigFront("s19P");
pose("s19P", 49.9, 0.3, { hd: -8, aL: [4, -4], aR: [-4, 4] });
tl.from("#s19bars .bar", { y: -1300, duration: 0.3, stagger: 0.03, ease: twos(0.3, "power3.in") }, 50.3);
shake("#s19 .cam", 50.65, 10);
stampIn("#s19stamp", 51.36, -8);
push("s19", 49.82, 2.73, 1, 1.05);

// ===== 20  the walk off, back view (52.55-56.95)
rigFront("s20P");
walkFront("s20P", 52.55, 56.95, 0.34, 1);
tl.to("#s20A", { scale: 0.44, y: 870, duration: 4.4, ease: "none" }, 52.55);
push("s20", 52.55, 4.4, 1.14, 1, "50% 62%");
pop("#s20tag", 54.9);

// ===== 21  seam + IT HAPPENED (56.95-59.97)
seamBeats("s21", null, null);
gsap.set("#s21level", { opacity: 0 });
gsap.set("#s21ball", { svgOrigin: "0 0" });
tl.fromTo("#s21ball", { rotation: -8 }, { rotation: 8, duration: 3.0, ease: "sine.inOut" }, 56.95);
stampIn("#s21stamp", 58.95, -7);
shake("#s21 .cam", 59.1, 10);
push("s21", 56.95, 3.02, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
