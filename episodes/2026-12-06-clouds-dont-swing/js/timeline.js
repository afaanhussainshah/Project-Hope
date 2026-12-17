// ---------- Clouds Don't Swing It: timeline (Parakeet word times, assets/voiceover.mp3 45.87s) ----------
[["sACap", "smile"], ["sASci", "smile"], ["bSci", "smile"], ["fSci", "flat"], ["sQCap", "smile"]].forEach(([id, m]) => prep(id, { m }));
const lookUp = (id) => {
  gsap.set(`#${id} .pupil`, { x: 14, y: -16 });
  gsap.set(`#${id} .browL`, { rotation: -6, y: -8 });
  gsap.set(`#${id} .browR`, { rotation: 6, y: -8 });
};
lookUp("sACap"); lookUp("sQCap");
gsap.set("#sASci .pupil", { x: -18 });
gsap.set("#bSci .pupil", { x: 18, y: -6 });
gsap.set("#fSci .pupil", { x: -18, y: -12 });

// ---- captions (the first one is already on frame 1) ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  if (t < 0.05) return;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[6.4, 13.92, 19.84, 25.6, 34.0, 39.2, 42.56].forEach((t, i) => swipeEased(t, i % 2 ? -1 : 1));

// ===== HOOK 0-6.40
idle("sACap", 0, 6.4, 5); autoBlink("sACap", 0, 6.4, [3.92]);
tl.fromTo("#sABub", { scale: 1 }, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: CC, immediateRender: false }, 0.8);
tl.to("#sACloud", { x: -18, duration: 1.6, ease: "sine.inOut" }, 1.84);
revealPath("sASw", 2.64, 0.8);
along("#sABall", qPts(SA_P0, SA_P1, SA_P2), 2.64, 0.8);
stampIn("#sASt", 3.92, 0); shake("#sA .cam", 4.08, 6);
face("sACap", 3.92, { m: "o", eye: 1.12, brow: [-14, 14, -14] }, 0.08);
gsap.set("#sASciW", { opacity: 0 });
drop("#sASt", 4.5, { y: -20 }); tl.to("#sASw,#sABall", { opacity: 0, duration: 0.2 }, 4.5);
tl.fromTo("#sASciW", { x: 240, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: SPRING, immediateRender: false }, 4.64);
idle("sASci", 5.1, 6.4, 4); autoBlink("sASci", 5.0, 6.4);
face("sACap", 4.85, { m: "smile", look: [22, 4], eye: 1, brow: [0, 0, 0] }, 0.14);
zoomPunch("sA", 5.36, 1.06);

// ===== 1 · WEATHER CHAMBER 6.40-13.92
pop("#bHd", 6.5);
slap("#b2012", 7.44);
idle("bSci", 6.4, 13.92, 4); autoBlink("bSci", 6.4, 13.92);
layDown(".bBall", 9.2, 0.08);
gsap.set("#bDoor", { scaleX: 0.05, transformOrigin: "0% 50%" });
tl.to("#bDoor", { scaleX: 1, duration: 0.32, ease: "back.out(1.3)" }, 10.36);
push("sB", 10.88, 3.04, 1, 1.1, "78% 38%");
gsap.set("#bNeedle", { rotation: -120, svgOrigin: "775 690" });
tl.to("#bNeedle", { rotation: 120, duration: 2.0, ease: "power2.inOut" }, 11.1);
layDown(".bDrop", 11.3, 0.2);
flip("#bR0", "#bR100", 12.64);
face("bSci", 12.7, { m: "o", brow: [-10, 10, -8] }, 0.1);

// ===== 2 · LASER SCAN 13.92-19.84
pop("#cHd", 13.98);
layDown(".cBall", 14.15, 0.08);
gsap.set("#cBig", { svgOrigin: "330 810" });
tl.to("#cBig", { rotation: 360, duration: 1.6, ease: "none" }, 14.8);
tl.set("#cLaser", { opacity: 1 }, 14.8);
tl.fromTo("#cLaser", { y: 0 }, { y: 390, duration: 0.72, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, 14.8);
tl.set("#cLaser", { opacity: 0 }, 16.28);
layDown(".cTick", 16.16, 0.12);
pop("#cCmp", 17.12);
gsap.set("#cDry", { x: -90 }); gsap.set("#cHum", { x: 90 });
tl.to("#cDry,#cHum", { x: 0, duration: 0.6, ease: "power2.inOut" }, 17.7);
stampIn("#cSt", 19.04, 0); shake("#sC .cam", 19.2, 6);

// ===== 3 · THE SWING 19.84-25.60
pop("#dHd", 19.9);
revealPath("dPB", 20.64, 0.9); along("#dBB", qPts(D0, D1, DD), 20.64, 0.9); tl.to("#dBB", { opacity: 0, duration: 0.15 }, 21.6);
revealPath("dPH", 21.6, 0.9); along("#dBH", qPts(D0, D1, DH), 21.6, 0.9); tl.to("#dBH", { opacity: 0, duration: 0.15 }, 22.55);
pop("#dLess", 23.12);
punchAt("sD", 24.24, 1.08, "84% 32%");
slap("#dRuler", 24.2);

// ===== THE SEAM 25.60-34.00
pop("#eQ1", 25.85); pop("#eQ2", 26.1); drop("#eQ1", 27.4); drop("#eQ2", 27.4);
punchAt("sE", 27.76, 1.06, "37% 40%");
tl.to("#eSeamG", { opacity: 1, duration: 0.15 }, 27.76);
gsap.set("#eBall", { svgOrigin: "400 760" });
tl.to("#eBall", { rotation: 20, duration: 0.36, ease: "back.out(1.3)" }, 28.56);
tl.to("#eRef", { opacity: 1, duration: 0.15 }, 28.56);
pop("#eAng", 29.44);
pop("#eDial", 30.4, { y: 40 });
gsap.set("#eNeedle", { rotation: -90, svgOrigin: "805 860" });
tl.to("#eNeedle", { rotation: 36, duration: 0.5, ease: "back.out(1.3)" }, 30.75);
pop("#e70", 31.12);
drop("#eDial", 32.15);
gsap.set(".eRib", { x: -950 });
tl.to(".eRib", { x: 0, duration: 0.7, ease: "power2.out", stagger: 0.07 }, 32.32);
tl.to("#eBallW", { y: 26, duration: 0.8, ease: "power2.inOut" }, 32.64);

// ===== THEORY 34.00-39.20
idle("fSci", 34.0, 39.2, 4); autoBlink("fSci", 34.0, 39.2, [38.1]);
pop("#fTh", 34.8);
tl.to(".fRib", { x: 18, duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: 2 }, 34.0);
[1, 2, 3].forEach((i) => tl.to(`#fRib${i}`, { attr: { d: waveD(140, 700, 690 + i * 70, 0, 6) }, duration: 0.6, ease: "power2.inOut" }, 36.48 + i * 0.05));
tl.to("#fCloudW", { y: -10, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, 34.2);
stampIn("#fSt", 38.08, 0); shake("#sF .cam", 38.24, 6);
face("fSci", 38.1, { m: "flat", brow: [10, -10, 0], look: [-10, 10] }, 0.1);
flip("#fCloud", "#fCloudQ", 38.45);

// ===== ON TV 39.20-42.56 (+ gag 39.84)
tl.to("#gCloud", { x: 16, duration: 1.6, ease: "sine.inOut" }, 39.3);
slap("#gBall", 41.04, { h: 80 });
pop("#gTag", 41.22);
gsap.set("#gagAL", { transformOrigin: "100% 90%" }); gsap.set("#gagAR", { transformOrigin: "0% 90%" });
tl.fromTo("#gagAL", { rotation: -25 }, { rotation: 12, duration: 0.14, ease: "power2.out" }, 39.84);
tl.fromTo("#gagAR", { rotation: 25 }, { rotation: -12, duration: 0.14, ease: "power2.out" }, 39.84);

// ===== QUIZ + LOOP 42.56-46.10
idle("sQCap", 42.56, 46.1, 5); autoBlink("sQCap", 42.56, 45.4);
layDown(".sQRow", 42.75, 0.1);
[[1, 44.72], [2, 45.28]].forEach(([n, t]) => {
  tl.fromTo(`#sQqh${n}`, { opacity: 0 }, { opacity: 0.85, duration: 0.1, immediateRender: false }, t);
  tl.to(`#sQqh${n}`, { opacity: 0, duration: 0.15 }, t + 0.3);
});
flip("#sQQz", "#sQCard", 45.55);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
