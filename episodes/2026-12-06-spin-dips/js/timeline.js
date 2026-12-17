// ---------- Spin Dips: timeline (assets/voiceover.mp3, 37.41s; word times from assets/transcript.json) ----------
[["sp", "smile"], ["sp2", "smile"]].forEach(([id, m]) => prep(id, { m }));
armPrep("spA", -140, 260);

const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const along = (sel, pathSel, t, d, n = 16) => {
  const P0 = document.querySelector(pathSel), L = P0.getTotalLength(), p0 = P0.getPointAtLength(0), kf = [];
  gsap.set(sel, { x: p0.x, y: p0.y });
  for (let i = 1; i <= n; i++) { const q = P0.getPointAtLength((L * i) / n); kf.push({ x: q.x, y: q.y, duration: d / n, ease: "none" }); }
  tl.to(sel, { keyframes: kf }, t);
};
const dotsIn = (cls, t, each = 0.08) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  tl.from(`.${cls}`, { scale: 0, opacity: 0, duration: 0.22, ease: SPRING, stagger: each }, t);
};
const burst = (sel, t) => {
  gsap.set(sel, { transformOrigin: CC, opacity: 0 });
  tl.fromTo(sel, { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 1, duration: 0.12, ease: "power2.out" }, t);
  tl.to(sel, { scale: 0.6, opacity: 0, duration: 0.3, ease: "power2.in" }, t + 0.3);
};
const showAt = (sel, t) => { gsap.set(sel, { opacity: 0 }); tl.set(sel, { opacity: 1 }, t); };

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[3.4, 1], [14.0, -1], [26.2, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-3.4  hook: the best spin happens before it lands
pop("#hkBd", 0.08, { y: -30 });
drawOn("#hkGh", 0.3, 0.9);
pop("#hkGx", 1.2, { y: 0, s: 0.4, d: 0.3 });
pop("#hkCg", 1.35, { y: 12 });
drawOn("#hkRe", 1.5, 1.0);
showAt("#hkB", 1.5);
along("#hkB", "#hkRe", 1.5, 1.0, 20);
burst("#hkLn", 2.5);
shake("#sA .cam", 2.5, 8);
pop("#hkCa", 2.6, { y: 12 });

// ===== B 3.4-8.5  1: the spinner rips it, the air goes round unevenly
pop("#sbTg", 3.46, { y: -20 });
gsap.set("#sbBall", { transformOrigin: CC });
tl.to("#sbBall", { rotation: 900, duration: 2.8, ease: "power2.out" }, 3.6);
pop("#sbSpG", 3.7, { y: 0, s: 0.6 });
dotsIn("sbTw", 3.8, 0.1);
[0, 1, 2, 3, 4].forEach((i) => drawOn(`#sbR${i}`, 5.5 + i * 0.14, 1.0));
pop("#sbAr", 7.7, { y: -40 });
pop("#sbPs", 7.95, { y: 14 });

// ===== C 8.5-14.0  2: topspin drags it down, it lands short
pop("#scTg", 8.56, { y: -20 });
drawOn("#scGh", 8.75, 0.8);
pop("#scGx", 9.55, { y: 0, s: 0.4, d: 0.3 });
drawOn("#scRe", 9.4, 1.56);
showAt("#scB", 9.4);
along("#scB", "#scRe", 9.4, 1.56, 22);
pop("#scAr", 10.2, { y: -30 });
tl.to("#scAr", { opacity: 0, duration: 0.2, ease: "power1.in" }, 11.0);
burst("#scLn", 10.96);
shake("#sC .cam", 10.96, 8);
pop("#scBr", 12.16, { y: 0, s: 0.8 });

// ===== D 14.0-21.2  3: sidespin, drifts in, turns away
pop("#sdTg", 14.06, { y: -20 });
pop("#sdBigG", 14.3, { y: 20 });
gsap.set("#sdBig", { transformOrigin: CC });
tl.to("#sdBig", { rotation: -720, duration: 2.2, ease: "power2.out" }, 14.5);
drawOn("#sdGh", 15.0, 0.9);
{
  const L1 = document.querySelector("#sdP1").getTotalLength(), L2 = document.querySelector("#sdP2").getTotalLength(), T = 4.34, d1 = (T * L1) / (L1 + L2);
  drawOn("#sdP1", 16.56, d1);
  drawOn("#sdP2", 16.56 + d1, T - d1);
  showAt("#sdB", 16.56);
  along("#sdB", "#sdAll", 16.56, T, 26);
  burst("#sdBn", 16.56 + d1);
  tl.to("#sdGh", { opacity: 0.35, duration: 0.3 }, 16.56);
}
pop("#sdCi", 17.5, { y: 12 });
pop("#sdCt", 19.68, { y: 12 });

// ===== E 21.2-26.2  4: one ball in the air, another off the ground
pop("#seTg", 21.26, { y: -20 });
pop("#seP1", 21.3, { y: 40 });
drawOn("#se1Pa", 21.9, 1.0);
swingTo("#se1Bt", 22.1, 30, -14);
pop("#seP2", 24.0, { y: 40 });
drawOn("#se2Pa", 24.3, 0.7);
tl.to("#se2Bt", { attr: { transform: "rotate(80)" }, duration: 0.3, ease: "power2.in" }, 24.95);
gsap.set("#seSt", { transformOrigin: CC });
stampIn("#seSt", 25.4, 0);
shake("#sE .cam", 25.55, 8);

// ===== F 26.2-30.3  the Magnus effect, same as a free kick
pop("#sfBd", 26.26, { y: -30 });
pop("#sfGl", 26.9, { y: 20 });
layDown("#sfW > g", 27.5, 0.1);
showAt("#sfB", 28.8);
drawOn("#sfP", 28.8, 1.15);
along("#sfB", "#sfP", 28.8, 1.15, 22);
tl.to("#sfW > g", { y: -16, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.06 }, 29.1);
burst("#sfGo", 29.95);

// ===== G 30.3-33.9  great spinners beat you in the air first
pop("#sp", 30.36, { y: 30 });
alive("sp", 30.3, 33.9);
armTo("spA", 31.0, 0.25, -60, -470, "power3.out");
pop("#sgBb", 31.3, { y: 20, s: 0.9 });
face("sp", 31.3, { m: "talk" }, 0.08);
face("sp", 33.0, { m: "smirk", brow: [-6, 6, -6] }, 0.12);
zoomPunch("sG", 32.88, 1.05);

// ===== Q 33.9-37.55  who fooled batters best
pop("#sp2", 33.98, { y: 30 });
alive("sp2", 33.9, 37.55);
pop("#quH", 34.0, { y: -20 });
layDown("#qc1,#qc2,#qc3,#qc4", 34.5, 0.12);
face("sp2", 35.9, { brow: [6, -6, -6], look: [18, -4] }, 0.12);
zoomPunch("sQ", 36.0, 1.05);

// ===== X 37.55-37.9  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
