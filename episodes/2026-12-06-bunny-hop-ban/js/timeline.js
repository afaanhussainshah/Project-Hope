// ---------- The Bunny Hop Ban: timeline (Parakeet word times, assets/voiceover.mp3 42.45s) ----------
const MINI = ["bP1f", "bP2f", "bP3f", "bP4f", "fP1f", "fP2f", "fP3f", "fP4f", "cP3f"];
[["sAF", "smile"], ["g1F", "grin"], ["sQF", "smile"], ["cOff", "flat"], ["dF", "flat"], ["eF", "smile"]].forEach(([id, m]) => prep(id, { m }));
MINI.forEach((id) => prep(id, { m: id.endsWith("4f") ? "smile" : "o" }));
["sAF", "sQF", "g1F"].forEach((id) => gsap.set(`#${id} .pupil`, { x: -18, y: -14 }));
MINI.forEach((id) => gsap.set(`#${id} .pupil`, { x: id.includes("P1") || id.includes("P4") ? 14 : -16, y: -14 }));
gsap.set("#dF .pupil,#eF .pupil", { y: -16 });

gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  if (t < 0.05) return;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[5.12, 16.0, 21.2, 29.04, 34.32, 36.96].forEach((t, i) => swipeEased(t, i % 2 ? -1 : 1));
const hover = (sel, t0, t1) => {
  const n = Math.max(1, Math.round((t1 - t0) / 1.0));
  tl.to(sel, { y: -14, duration: (t1 - t0) / (n * 2), ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1 }, t0);
};

// ===== HOOK 0-5.12 (+ bunny gag 3.84)
hover("#sAFW", 0, 5.12); autoBlink("sAF", 0, 5.12, [2.64]);
stampIn("#sASt", 2.64, 0); shake("#sA .cam", 2.8, 6);
face("sAF", 2.64, { m: "o", eye: 1.1, brow: [-12, 12, -12] }, 0.08);
tl.set("#sASt", { opacity: 0 }, 3.9);
face("sAF", 4.12, { m: "smirk", eye: 1, brow: [0, 0, 0], look: [-18, -14] }, 0.1);
zoomPunch("sA", 4.24, 1.05);

// ===== 1 · NESER 5.12-16.0
pop("#bHd", 5.2);
slap("#b2023", 6.88);
[9.28, 10.48, 11.84, 13.92].forEach((t, i) => layDown(`#bP${i + 1}`, t, 0));
stampIn("#bOut", 15.12, 0); shake("#sB .cam", 15.28, 6);

// ===== 2 · THE MCC 16.0-21.2
pop("#cHd", 16.1);
slap("#cCard", 16.8, { h: 70 });
pop("#cPol", 17.7, { y: 40 });
idle("cOff", 16.0, 21.2, 4); autoBlink("cOff", 16.0, 21.2);
gsap.set("#cOff .pupil", { x: 16, y: -14 });
pop("#cFar", 19.76, { s: 0.9, d: 0.4 });
face("cOff", 19.76, { m: "smirk", brow: [-10, 10, -8] }, 0.1);
punchAt("sC", 20.16, 1.06, "50% 38%");

// ===== 3 · NEW LAW 21.2-29.04
pop("#dHdn", 21.3); pop("#dHdt", 22.08);
const JP = qPts(J0, J1, J2, 14);
gsap.set("#dFW", { x: J0[0], y: J0[1] });
tl.to("#dFW", { opacity: 1, duration: 0.2 }, 23.04);
pop("#dTake", 23.04);
revealPath("dArc", 23.1, 0.6);
for (let i = 1; i <= 7; i++) tl.to("#dFW", { x: JP[i][0], y: JP[i][1], duration: 1.3 / 7, ease: "none" }, 23.7 + ((i - 1) * 1.3) / 7);
gsap.set("#dBall", { x: 690, y: 470 });
tl.to("#dBall", { opacity: 1, duration: 0.15 }, 24.6);
tl.to("#dBall", { x: 380, y: 640, duration: 0.5, ease: "power2.out" }, 25.28);
pop("#d1t", 25.2);
for (let i = 8; i <= 14; i++) tl.to("#dFW", { x: JP[i][0], y: JP[i][1], duration: 0.9 / 7, ease: "none" }, 26.32 + ((i - 8) * 0.9) / 7);
pop("#dTick", 27.28);
face("dF", 27.28, { m: "smile", look: [0, 0] }, 0.1);
idle("dF", 27.3, 29.04, 4);
pop("#dStay", 27.6);

// ===== 4 · STILL A CATCH 29.04-34.32
pop("#eHd", 29.1);
gsap.set("#eFW", { x: 420, y: 801 }); gsap.set("#eBall", { x: 440, y: 650 });
idle("eF", 29.04, 31.4, 4);
tl.to("#eBall", { y: 500, duration: 0.45, ease: "power2.out" }, 30.72);
pop("#e1t", 30.8);
tl.to("#eFW", { x: 760, duration: 0.5, ease: "power2.inOut" }, 31.44);
tl.to("#eBall", { x: 500, y: 470, duration: 0.8, ease: "sine.inOut" }, 31.2);
tl.to("#eFW", { x: 430, duration: 0.7, ease: "power1.inOut" }, 32.24);
tl.to("#eFW", { y: 720, duration: 0.35, ease: "power2.out" }, 32.24);
tl.to("#eFW", { y: 801, duration: 0.35, ease: "power2.in" }, 32.59);
tl.to("#eBall", { x: 512, y: 728, duration: 0.7, ease: "power2.in" }, 32.24);
pop("#eTick", 33.76);
face("eF", 33.76, { m: "grin", brow: [-8, 8, -8], look: [0, 0] }, 0.1);

// ===== NESER'S CATCH TODAY 34.32-36.96
pop("#fHd", 34.4);
stampIn("#fX", 34.7, 0);
stampIn("#fBnd", 36.0, 0); shake("#sF .cam", 36.16, 7);

// ===== SAME CATCH / QUIZ / LOOP 36.96-42.70
hover("#sQFW", 36.96, 42.7); autoBlink("sQF", 36.96, 42.2);
flip("#sQCard", "#sQQz", 39.04);
[[1, 41.2], [2, 41.6]].forEach(([n, t]) => {
  tl.fromTo(`#sQqh${n}`, { opacity: 0 }, { opacity: 0.85, duration: 0.1, immediateRender: false }, t);
  tl.to(`#sQqh${n}`, { opacity: 0, duration: 0.15 }, t + 0.3);
});
tl.to("#sQQz", { scaleX: 0, duration: 0.126, ease: "power2.in" }, 42.25);
tl.fromTo("#sQCard", { scaleX: 0 }, { scaleX: 1, duration: 0.154, ease: "back.out(1.3)", immediateRender: false }, 42.376);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
