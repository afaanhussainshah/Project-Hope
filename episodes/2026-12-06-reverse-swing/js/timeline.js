// ---------- Reverse Swing: timeline (assets/voiceover.mp3, 41.33s; word times from assets/transcript.json) ----------
[["lgL", "flat"], ["lgR", "flat"], ["wqL", "flat"], ["wqR", "flat"]].forEach(([id, m]) => prep(id, { m }));
armPrep("pbA", 440, -380);
armPrep("wqLA", 60, -476);
armPrep("wqRA", -60, -476);

// draw a stroked path on; ride an element along a path (both linear so they stay together)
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
const twinkle = (cls, t0, t1) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  const n = Math.max(1, Math.round((t1 - t0) / 0.6));
  tl.to(`.${cls}`, { scale: 0.45, duration: (t1 - t0) / (n * 2), ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1, stagger: 0.15 }, t0);
};
const sparkle = (cls, t) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  tl.fromTo(`.${cls}`, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: SPRING, stagger: 0.08 }, t);
};
const grow = (sel, t, origin) => {
  gsap.set(sel, { transformOrigin: origin });
  tl.from(sel, { scaleX: 0, opacity: 0, duration: 0.36, ease: SPRING }, t);
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes between the three acts
gsap.set("#wipe", { x: -1700 });
[[6.2, 1], [17.6, -1], [28.64, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-6.2  hook: the two-tone ball, it swings the wrong way
pop("#hkB", 0.08, { y: -30 });
twinkle("hktw", 0.2, 6.1);
zoomPunch("sA", 2.56, 1.07);
gsap.set("#hkBall", { transformOrigin: CC });
tl.to("#hkBall", { rotation: 360, duration: 0.42, ease: "power2.inOut" }, 3.84);
drawOn("#hkArcP", 4.72, 0.42, "power1.inOut");
pop("#hkArcH", 5.1, { y: 0, s: 0.5, d: 0.3 });
tl.to("#hkBall, #hkTw", { x: -50, duration: 0.6, ease: "power2.inOut" }, 4.9);

// ===== B 6.2-10.88  1: polish one side, the other goes rough
gsap.set("#pbsh, #pbro, #pbwS, #pbwR", { opacity: 0 });
gsap.set(".pbtw", { opacity: 0 });
pop("#pbTg", 6.3, { y: -20 });
pop("#pbB", 6.36, { y: 30, s: 0.88 });
tl.from("#pbHand", { x: -560, y: 220, duration: 0.45, ease: "power3.out" }, 7.04);
for (let k = 0; k < 6; k++) armTo("pbA", 7.55 + k * 0.22, 0.2, k % 2 ? 470 : 420, k % 2 ? -300 : -470);
tl.to("#pbsh", { opacity: 1, duration: 1.1, ease: "power1.in" }, 7.76);
pop("#pbwS", 8.5, { y: 10 });
sparkle("pbtw", 8.62);
twinkle("pbtw", 9.0, 10.8);
tl.to("#pbHand", { x: -620, y: 260, duration: 0.4, ease: "power2.in" }, 9.0);
tl.to("#pbro", { opacity: 1, duration: 0.3, ease: "power1.out" }, 9.6);
gsap.set("#pbro .sc", { transformOrigin: "0% 50%" });
tl.from("#pbro .sc", { scaleX: 0, opacity: 0, duration: 0.14, ease: "power2.out", stagger: 0.04 }, 9.7);
pop("#pbwR", 10.12, { y: 10 });

// ===== C 10.88-13.76  2: air clings to the rough side
pop("#anTg", 10.95, { y: -20 });
pop("#anB", 11.0, { y: 30, s: 0.85 });
drawOn("#ano1", 11.3, 0.8);
drawOn("#ano2", 11.36, 0.8);
drawOn("#anL", 11.6, 0.8);
drawOn("#anR", 11.7, 1.3);
grow("#anF", 13.2, "0% 50%");
tl.to("#anB", { x: 24, duration: 0.4, ease: "power2.inOut" }, 13.36);

// ===== D 13.76-17.6  drifts towards it: normal swing
layDown("#pncS,#pncR", 13.86, 0.08);
drawOn("#pnP", 14.0, 1.4);
along("#pnB", "#pnP", 14.0, 1.4);
gsap.set("#pnSt", { transformOrigin: CC });
stampIn("#pnSt", 16.32, 0);
shake("#sD .cam", 16.48, 6);

// ===== E 17.6-21.36  3: an old ball, bowled really fast
pop("#obTg", 17.7, { y: -20 });
pop("#ggW", 18.0, { y: 30 });
pop("#obB", 18.9, { y: 30, s: 0.85 });
tl.to("#ggn", { attr: { transform: "rotate(160)" }, duration: 0.9, ease: "power3.in" }, 19.84);
tl.to("#ggn", { attr: { transform: "rotate(154)" }, duration: 0.06, ease: "none", yoyo: true, repeat: 5 }, 20.74);
zoomPunch("sE", 20.72, 1.06);

// ===== F 21.36-26.96  rough on both sides, everything flips, swings to the shine
gsap.set("#arT", { opacity: 0 });
drawOn("#aro1", 21.38, 0.5);
drawOn("#aro2", 21.4, 0.5);
drawOn("#arL", 21.4, 0.5);
drawOn("#arR", 21.44, 0.6);
tl.to("#arS", { opacity: 0, duration: 0.25, ease: "power1.inOut" }, 21.95);
tl.to("#arT", { opacity: 1, duration: 0.25, ease: "power1.inOut" }, 21.95);
tl.to("#arT", { y: -6, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 9 }, 22.2);
gsap.set("#arrib", { svgOrigin: "540 860" });
tl.to("#arrib", { scaleX: 0, duration: 0.14, ease: "power2.in" }, 23.52);
tl.to("#arrib", { scaleX: -1, duration: 0.22, ease: "back.out(1.6)" }, 23.66);
zoomPunch("sF", 23.66, 1.05);
grow("#arF", 24.8, "100% 50%");
tl.to("#arB", { x: -24, duration: 0.4, ease: "power2.inOut" }, 25.28);

// ===== G 26.96-28.64  that's reverse swing
drawOn("#prP", 27.0, 0.8);
along("#prB", "#prP", 27.0, 0.8);
gsap.set("#prSt", { transformOrigin: CC });
stampIn("#prSt", 27.5, 0);
shake("#sG .cam", 27.66, 6);

// ===== H 28.64-32.32  Sarfraz works it out, passes it to Imran
pop("#lgL", 28.7, { y: 30 });
pop("#lgBall", 28.7, { y: 30 });
pop("#lgnL", 28.95, { y: 16 });
alive("lgL", 28.64, 32.32);
face("lgL", 30.0, { brow: [8, -8, 0], m: "smirk" }, 0.12);
sparkle("lgSp", 30.0);
pop("#lgR", 30.68, { y: 30 });
pop("#lgnR", 30.9, { y: 16 });
alive("lgR", 30.64, 32.32);
toss("#lgBall", 31.28, 208.6, 160, 0, 0.5, 540);
face("lgR", 31.8, { m: "smile", brow: [6, -6, 0] }, 0.12);

// ===== I 32.32-35.36  Wasim and Waqar make it terrifying
pop("#wqL", 32.38, { y: 30 });
pop("#wqR", 32.5, { y: 30 });
pop("#wqnL,#wqnR", 32.7, { y: 16 });
alive("wqL", 32.32, 35.36);
alive("wqR", 32.32, 35.36);
toss("#wsb1", 33.84, -60, 120, 260, 0.55, -400);
toss("#wsb2", 33.87, 70, 140, 260, 0.58, 420);
gsap.set("#wss1", { transformOrigin: "50% 100%" });
tl.to("#wss1", { rotation: -24, duration: 0.18, ease: "power3.out" }, 33.84);
shake("#sI .cam", 33.84, 8);
face("wqL", 34.24, { m: "grin", brow: [-8, 8, -6] }, 0.12);
face("wqR", 34.3, { m: "grin", brow: [-8, 8, -6] }, 0.12);

// ===== J 35.36-38.64  same ball, same shine, opposite way
pop("#sbL", 35.4, { y: 30, s: 0.85 });
pop("#sbR", 35.8, { y: 30, s: 0.85 });
sparkle("sbtw", 36.8);
grow("#sbAL", 37.55, "0% 50%");
grow("#sbAR", 37.62, "100% 50%");
layDown("#sbcL,#sbcR", 37.8, 0.07);
tl.to("#sbL", { x: 20, duration: 0.35, ease: "power2.inOut" }, 37.6);
tl.to("#sbR", { x: -20, duration: 0.35, ease: "power2.inOut" }, 37.67);

// ===== Q 38.64-42.2  who reversed it best
pop("#quH", 38.7, { y: -20 });
layDown("#qc1,#qc2,#qc3,#qc4", 39.1, 0.1);
zoomPunch("sQ", 40.2, 1.04);

// ===== X 42.2-42.65  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
