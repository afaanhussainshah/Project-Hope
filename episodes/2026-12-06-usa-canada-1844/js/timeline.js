// ---------- USA vs Canada 1844: timeline (assets/voiceover.mp3, 37.64s; word times from assets/transcript.json) ----------
const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${L.toFixed(1)} ${(L + 20).toFixed(1)}`, "stroke-dashoffset": L.toFixed(1) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[5.68, 1], [14.88, -1], [24.0, 1], [35.68, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.68  hook: no England, no Australia, no India
pop("#hkB", 0.08, { y: -30 });
pop("#hk0", 0.5, { y: 30 });
pop("#hk1", 0.7, { y: 30 });
pop("#hk2", 0.9, { y: 30 });
[0, 1, 2].forEach((i) => gsap.set(`#hkS${i}`, { transformOrigin: CC }));
[[0, 2.56], [1, 3.6], [2, 4.8]].forEach(([i, t]) => {
  stampIn(`#hkS${i}`, t, 0);
  shake("#sA .cam", t + 0.16, 8);
  tl.to(`#hk${i}`, { opacity: 0.55, duration: 0.2 }, t + 0.2);
});
tl.to("#hk0, #hk1, #hk2", { y: "-=6", duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, 1.3);

// ===== B 5.68-9.92  1: Manhattan, September 1844
pop("#mTg", 5.74, { y: -20 });
pop("#mIs", 5.85, { y: 30, s: 0.9 });
heavyDrop("#mPin", 6.6, "#mIs");
pop("#mLb", 6.9, { y: 12 });
slap("#mCal", 7.7, 60, 3);
gsap.set("#mYr", { transformOrigin: CC });
stampIn("#mYr", 8.56, 0);
shake("#sB .cam", 8.72, 6);

// ===== C 9.92-14.88  the ground near 30th and Broadway
pop("#gN", 10.0, { y: -16 });
layDown("#gTn", 10.4);
pop("#gPole", 12.5, { y: 40, s: 0.96 });
slap("#gB1", 12.88, 50, -3);
shake("#sC .cam", 13.04, 6);
slap("#gB2", 14.08, 50, 3);
shake("#sC .cam", 14.24, 6);

// ===== D 14.88-21.44  2: billed USA v Canada, crowds, a thousand dollars
pop("#dTg", 14.95, { y: -20 });
slap("#dUS", 15.76, 60, -3);
slap("#dCA", 16.72, 60, 3);
pop("#dVs", 17.2, { y: 0, s: 0.5, d: 0.3 });
[0, 1, 2, 3].forEach((i) => pop(`#dCr${i}`, 18.0 + i * 0.14, { y: 30 }));
heavyDrop("#dBag", 19.4);
shake("#sD .cam", 19.62, 8);
zoomPunch("sD", 20.8, 1.04);

// ===== E 21.44-24.0  Canada won by 23 runs
slap("#eCd", 21.5, 60, -3);
pop("#eCa", 21.62, { y: 14 });
pop("#eBy", 22.0, { y: -10 });
gsap.set("#e23", { transformOrigin: CC });
stampIn("#e23", 22.56, 0);
shake("#sE .cam", 22.72, 10);
pop("#eRu", 23.28, { y: 10 });
zoomPunch("sE", 22.56, 1.04);

// ===== F 24.0-28.8  3: cricket was huge, then baseball took over
pop("#fTg", 24.05, { y: -20 });
slap("#fCr", 24.5, 60, -3);
gsap.set("#fHg", { transformOrigin: CC });
stampIn("#fHg", 25.6, 0);
shake("#sF .cam", 25.76, 8);
tl.to("#fCr", { y: "-=8", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1 }, 25.9);
toss("#fCr", 27.0, -950, 150, 500, 0.7, -300);
slideIn("#fBa", 27.14, 1300, 0.36);
shake("#sF .cam", 27.5, 10);
zoomPunch("sF", 27.5, 1.04);

// ===== G 28.8-35.68  4: the same spot today, walkers with no idea
pop("#yTg", 28.9, { y: -20 });
gsap.set(".gq", { transformOrigin: CC, opacity: 0 });
[["#gW1", 28.8, 34.2, -150, 1230, 0.5], ["#gW2", 29.3, 34.6, 1230, -150, 0.9], ["#gW3", 30.4, 35.6, -150, 1230, 1.3]].forEach(([id, t0, t1, xa, xb, ph]) => {
  tl.fromTo(id, { x: xa }, { x: xb, duration: t1 - t0, ease: "none" }, t0);
  tl.to(id, { y: -8, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: Math.floor((t1 - t0) / 0.3) - 1 }, t0);
});
[["#gW1 .gq", 32.5], ["#gW2 .gq", 32.65], ["#gW3 .gq", 32.8]].forEach(([s, t]) => {
  tl.fromTo(s, { scale: 0.4, opacity: 0, y: 14 }, { scale: 1, opacity: 1, y: 0, duration: 0.3, ease: SPRING }, t);
  tl.to(s, { opacity: 0, duration: 0.2 }, 33.5);
});
gsap.set("#yGf", { opacity: 0 });
drawOn("#yGh", 33.55, 0.8);
tl.to("#yGf", { opacity: 1, duration: 0.3 }, 34.3);
pop("#yTag", 34.7, { y: 12 });
heavyDrop("#yPin", 35.1);
shake("#sG .cam", 35.32, 8);

// ===== Q 35.68-39.2  send it to someone in New York
pop("#qN", 35.8, { y: -20 });
layDown("#qSk > g", 35.85, 0.08);
pop("#qBu", 36.1, { y: 20 });
gsap.set("#qPl", { x: 150, y: 1050, rotation: -12, transformOrigin: CC });
tl.to("#qPl", { keyframes: [{ x: 330, y: 930, rotation: -22, duration: 0.45 }, { x: 520, y: 880, rotation: -14, duration: 0.4 }, { x: 640, y: 820, rotation: -8, duration: 0.4 }], ease: "power1.inOut" }, 36.45);
zoomPunch("sQ", 37.45, 1.05);
tl.to("#qPl", { y: "-=10", duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 37.85);

// ===== X 39.2-39.65  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
