// ---------- Umpire's Call: timeline (assets/voiceover.mp3, 39.16s; word times from assets/transcript.json) ----------
[["ump", "flat"], ["inv", "flat"], ["ump2", "smile"]].forEach(([id, m]) => prep(id, { m }));
armPrep("uA", -140, 260);

const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const along = (sel, pathSel, t, d, n = 16) => {
  const P = document.querySelector(pathSel), L = P.getTotalLength(), p0 = P.getPointAtLength(0), kf = [];
  gsap.set(sel, { x: p0.x, y: p0.y });
  for (let i = 1; i <= n; i++) { const q = P.getPointAtLength((L * i) / n); kf.push({ x: q.x, y: q.y, duration: d / n, ease: "none" }); }
  tl.to(sel, { keyframes: kf }, t);
};
const dotsIn = (cls, t, each = 0.08) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  tl.from(`.${cls}`, { scale: 0, opacity: 0, duration: 0.22, ease: SPRING, stagger: each }, t);
};
const burst = (sel, t) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.fromTo(sel, { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.12, ease: "power2.out" }, t);
  tl.to(sel, { scale: 0.6, opacity: 0, duration: 0.3, ease: "power2.in" }, t + 0.3);
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[5.92, 1], [16.72, -1], [24.72, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.92  hook: tracker says hitting, the call says not out, half a ball decides it
pop("#hkB", 0.08, { y: -30 });
drawOn("#hkTube", 0.3, 0.7);
burst("#hkHit", 1.0);
dotsIn("hkDot", 1.05, 0.1);
pop("#hkBall", 1.6, { y: 0, s: 0.4, d: 0.3 });
pop("#hkChip", 1.92, { y: 12 });
gsap.set("#hkSt", { transformOrigin: CC });
stampIn("#hkSt", 3.28, 0);
shake("#sA .cam", 3.44, 8);
gsap.set("#hkZn, #hkHl", { opacity: 0 });
tl.to("#hkB, #hkSt, #hkChip", { opacity: 0, y: -40, duration: 0.25, ease: "power2.in" }, 3.86);
frameTo("sA", 4.0, 3.2, 548, 885, 540, 860, 0.7);
tl.to("#hkZn", { opacity: 1, duration: 0.2 }, 4.5);
tl.to("#hkHl", { opacity: 1, duration: 0.25, ease: "power1.out" }, 4.88);

// ===== B 5.92-11.84  1: tracked to the pad, a prediction after it
pop("#pbTg", 6.0, { y: -20 });
gsap.set("#pbB", { opacity: 0 });
layDown("#pbFog > g", 7.84, 0.12);
tl.set("#pbB", { opacity: 1 }, 8.6);
drawOn("#pbTube", 8.6, 0.76);
along("#pbB", "#pbTube", 8.6, 0.76);
burst("#pbHit", 9.36);
shake("#sB .cam", 9.36, 6);
pop("#pbcT", 9.5, { y: 14 });
dotsIn("pbDot", 10.08, 0.08);
pop("#pbcP", 10.88, { y: -14 });

// ===== C 11.84-16.72  2: half the ball has to hit the zone
pop("#zcTg", 11.9, { y: -20 });
gsap.set("#zchl", { opacity: 0 });
tl.from("#zcB", { x: 460, rotation: 200, duration: 0.5, ease: "power3.out" }, 12.8);
pop("#zcZg", 14.2, { y: 0, s: 0.94 });
tl.to("#zchl", { opacity: 0.85, duration: 0.25, ease: "power1.out" }, 14.9);
pop("#zcR", 15.04, { y: -14 });
zoomPunch("sC", 15.04, 1.05);

// ===== D 16.72-19.84  3: less than half, the call stands
pop("#zdTg", 16.8, { y: -20 });
gsap.set("#zdhl", { opacity: 0.85 });
tl.to("#zdB, #zdhl", { x: 44, duration: 0.45, ease: "power2.inOut" }, 17.04);
pop("#zdR", 17.4, { y: -14 });
gsap.set("#zdSt", { transformOrigin: CC });
stampIn("#zdSt", 19.04, 0);
shake("#sD .cam", 19.2, 8);

// ===== E 19.84-24.72  out stays out, not out stays not out, umpire's call
pop("#ump", 19.86, { y: 30 });
alive("ump", 19.84, 24.72);
gsap.set("#uFg", { opacity: 0 });
armTo("uA", 20.0, 0.22, -60, -470, "power3.out");
tl.set("#uFg", { opacity: 1 }, 20.1);
face("ump", 20.0, { brow: [-8, 8, -6] }, 0.1);
pop("#ccO", 20.32, { y: -20 });
armTo("uA", 21.28, 0.22, -140, 260);
tl.set("#uFg", { opacity: 0 }, 21.36);
flipCard("#ccO", "#ccN", 21.3);
face("ump", 21.6, { head: [-12, 0] }, 0.1);
face("ump", 21.8, { head: [12, 0] }, 0.12);
face("ump", 22.0, { head: [0, 0], brow: [6, -6, -4] }, 0.1);
gsap.set("#ucSt", { transformOrigin: CC });
stampIn("#ucSt", 23.44, 0);
shake("#sE .cam", 23.6, 8);
face("ump", 23.7, { m: "smirk" }, 0.12);

// ===== F 24.72-28.88  4: 2021, the zone grows to the top of the bails
pop("#zfTg", 24.8, { y: -20 });
gsap.set("#zfY", { transformOrigin: CC });
stampIn("#zfY", 25.76, 0);
tl.to("#zfTg, #zfY", { opacity: 0, duration: 0.2, ease: "power1.in" }, 26.5);
frameTo("sF", 26.6, 1.5, 540, 600, 540, 700, 0.6);
tl.to("#zfZ", { attr: { y: 530, height: 690 }, duration: 0.4, ease: "back.out(1.6)" }, 27.2);
pop("#zfL", 27.76, { y: 12 });
tl.to("#zfb1, #zfb2", { y: -8, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1 }, 28.24);

// ===== G 28.88-33.52  the inventor: up to 10 mm
pop("#inv", 28.95, { y: 30 });
alive("inv", 28.88, 33.52);
pop("#gN", 29.1, { y: -16 });
face("inv", 30.32, { m: "talk" }, 0.08);
face("inv", 30.8, { m: "flat", brow: [-6, 6, -6] }, 0.1);
pop("#gBall", 29.8, { y: 30, s: 0.85 });
layDown("#gRu", 30.1);
gsap.set("#gGh", { opacity: 0 });
tl.to("#gGh", { opacity: 1, duration: 0.15 }, 31.36);
tl.to("#gGh", { x: 42, duration: 0.5, ease: "power2.inOut" }, 31.4);
pop("#gBr", 32.08, { y: -12 });
zoomPunch("sG", 32.08, 1.05);

// ===== H 33.52-35.68  same replay, two answers
slap("#srL", 33.56, 60, -3);
slap("#srR", 33.92, 60, 3);
gsap.set("#srLs, #srRs", { transformOrigin: CC });
stampIn("#srLs", 34.72, 0);
stampIn("#srRs", 35.0, 0);
shake("#sH .cam", 35.1, 6);

// ===== Q 35.68-40.1  keep it or scrap it
pop("#ump2", 35.74, { y: 30 });
alive("ump2", 35.68, 40.3);
pop("#quN", 35.9, { y: -20 });
layDown("#qc1,#qc2", 36.4, 0.1);
face("ump2", 37.2, { brow: [6, -6, -6], look: [18, -4] }, 0.12);
zoomPunch("sQ", 38.08, 1.05);

// ===== X 40.3-40.75  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
