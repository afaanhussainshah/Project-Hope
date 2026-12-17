// ---------- Three Balls: timeline (assets/voiceover.mp3, 37.8s) ----------
const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const along = (sel, pathSel, t, d, n = 18) => {
  const P = document.querySelector(pathSel), L = P.getTotalLength(), p0 = P.getPointAtLength(0), kf = [];
  gsap.set(sel, { x: p0.x, y: p0.y });
  for (let i = 1; i <= n; i++) { const q = P.getPointAtLength((L * i) / n); kf.push({ x: q.x, y: q.y, duration: d / n, ease: "none" }); }
  tl.to(sel, { keyframes: kf }, t);
};
const dotsIn = (cls, t, each = 0.08) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  tl.from(`.${cls}`, { scale: 0, opacity: 0, duration: 0.22, ease: SPRING, stagger: each }, t);
};
const bob = (sel, t0, t1, amp = 9) => {
  const per = 1.3, n = Math.max(2, Math.round((t1 - t0) / per / 1) * 1), n2 = n % 2 ? n + 1 : n;
  tl.to(sel, { y: "-=" + amp, duration: (t1 - t0) / n2, ease: "sine.inOut", yoyo: true, repeat: n2 - 1 }, t0);
};
// needle wipes the stitches in down the seam
const stitchIn = (p, r, t, d) => {
  tl.fromTo(`#${p}rvR`, { attr: { height: 0 } }, { attr: { height: 2 * r }, duration: d, ease: "none" }, t);
  const P = document.querySelector("#" + p + "Nd"), L = P.getTotalLength(), p0 = P.getPointAtLength(0), kf = [];
  gsap.set(`#${p}Ndl`, { x: p0.x, y: p0.y, opacity: 0 });
  tl.set(`#${p}Ndl`, { opacity: 1 }, t);
  for (let i = 1; i <= 14; i++) { const q = P.getPointAtLength((L * i) / 14); kf.push({ x: q.x, y: q.y, duration: d / 14, ease: "none" }); }
  tl.to(`#${p}Ndl`, { keyframes: kf }, t);
  tl.set(`#${p}Ndl`, { opacity: 0 }, t + d + 0.05);
};
const hideNeedles = () => gsap.set("#hk0Ndl,#hk1Ndl,#hk2Ndl,#hk20Ndl,#hk21Ndl,#hk22Ndl,#q0Ndl,#q1Ndl,#q2Ndl,#e1bNdl,#e2bNdl,#e3bNdl", { opacity: 0 });
hideNeedles();

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[4.8, 1], [13.6, -1], [22.56, 1], [30.16, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-4.8  hook: three balls, three sports
pop("#hkB", 0.08, { y: -30 });
[0, 1, 2].forEach((i) => {
  pop(`#hkg${i}`, 0.5 + i * 0.32, { y: 40, s: 0.6, d: 0.4 });
  layDown(`#hkn${i}`, 1.7 + i * 0.2, 0.06);
});
// each ball plays its own sport: Dukes swings, Kookaburra bounces, SG spins
tl.to("#hkg0", { x: 36, rotation: 14, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1, transformOrigin: CC }, 2.9);
tl.to("#hkg1", { y: -70, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }, 3.3).to("#hkg1", { scaleY: 0.9, duration: 0.07, yoyo: true, repeat: 1, transformOrigin: "50% 100%" }, 3.7);
tl.to("#hkg2", { rotation: 360, duration: 0.7, ease: "power2.inOut", transformOrigin: CC }, 3.7);
shake("#sA .cam", 2.64, 5);

// ===== B 4.8-13.6  1: Dukes
pop("#pbT", 4.9, { y: -20 });
pop("#pbCh", 5.1, { y: -14 });
pop("#pbB", 5.2, { y: 30, s: 0.8 });
bob("#pbB", 5.8, 13.4, 8);
layDown("#pbM", 6.0);
gsap.set("#pbDot", { opacity: 0 });
stitchIn("pb", 200, 7.8, 1.6);
drawOn("#pbRing", 8.3, 1.2, "power1.inOut");
tl.to("#pbRing", { opacity: 0, duration: 0.3 }, 9.8);
dotsIn("pbSp", 9.84, 0.12);
tl.to(".pbSp", { opacity: 0, scale: 0.4, duration: 0.3, transformOrigin: CC }, 10.7);
zoomPunch("sB", 10.0, 1.05);
tl.to("#pbB", { x: 30, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: 3 }, 11.3);
tl.set("#pbDot", { opacity: 1 }, 11.3);
drawOn("#pbLn", 11.3, 1.8, "power1.inOut");
along("#pbDot", "#pbLn", 11.3, 1.8);
pop("#pbCh2", 12.9, { y: 12 });
gsap.set("#pbLn", { opacity: 1 });

// ===== C 13.6-22.56  2: Kookaburra
pop("#pcT", 13.7, { y: -20 });
pop("#pcCh", 13.9, { y: -14 });
pop("#pcB", 14.0, { y: 30, s: 0.8 });
bob("#pcB", 14.6, 22.3, 8);
layDown("#pcM", 15.0);
gsap.set("#pcDot", { opacity: 0 });
pop("#pcOut", 16.9, { y: 10 });
stitchIn("pc", 195, 17.0, 1.7);
shake("#sC .cam", 18.8, 4);
tl.set("#pcDot", { opacity: 1 }, 19.8);
drawOn("#pcLn", 19.8, 2.5, "none");
along("#pcDot", "#pcLn", 19.8, 2.5);
tl.to("#pcB", { scaleY: 0.88, y: "+=14", duration: 0.5, ease: "sine.inOut", transformOrigin: "50% 100%" }, 21.3);
pop("#pcCh2", 21.5, { y: 12 });
tl.to("#pcOut", { opacity: 0, duration: 0.2 }, 19.6);

// ===== D 22.56-30.16  3: SG
pop("#pdT", 22.65, { y: -20 });
pop("#pdCh", 22.85, { y: -14 });
pop("#pdB", 22.9, { y: 30, s: 0.8 });
bob("#pdB", 23.5, 30.0, 8);
layDown("#pdM", 23.7);
gsap.set("#pdDot", { opacity: 0 });
pop("#pdGr", 25.0, { y: 10 });
stitchIn("pd", 200, 24.9, 1.0);
gsap.set("#pdSp", { opacity: 0 });
tl.set("#pdSp", { opacity: 1 }, 26.5);
tl.to("#pdB", { rotation: 360, duration: 0.8, ease: "power2.inOut", transformOrigin: CC }, 26.5);
tl.to("#pdSp", { opacity: 0, duration: 0.3 }, 27.3);
tl.to("#pdGr", { opacity: 0, duration: 0.2 }, 27.1);
gsap.set("#pdSc", { opacity: 0 });
[0, 0.3, 0.6, 0.9, 1.2].forEach((o, i) => tl.to("#pdSc", { opacity: 0.2 + i * 0.2, duration: 0.2 }, 27.4 + o));
shake("#sD .cam", 27.5, 5);
tl.set("#pdDot", { opacity: 1 }, 27.4);
drawOn("#pdLn", 27.4, 2.4, "none");
along("#pdDot", "#pdLn", 27.4, 2.4);
pop("#pdCh2", 28.4, { y: 12 });

// ===== E 30.16-33.98  touring: new pitch, new ball
slap("#ePt", 30.35, 70, -3);
tl.to("#ePt", { x: -30, opacity: 0.55, duration: 0.3, ease: "power2.in" }, 32.5);
slap("#eNb", 32.72, 70, 3);
gsap.set("#e2, #e3", { opacity: 1 });
flipCard("#e1", "#e2", 33.1);
flipCard("#e2", "#e3", 33.46);
zoomPunch("sE", 32.9, 1.05);

// ===== Q 33.98-40.1  one ball for every test?
pop("#qH", 34.1, { y: -24 });
layDown("#qc1", 34.6, 0.1);
layDown("#qc2", 35.0, 0.1);
layDown("#qc3", 35.4, 0.1);
zoomPunch("sQ", 36.72, 1.05);
bob("#qc1", 36.9, 39.9, 4);

// ===== X loop frame
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
