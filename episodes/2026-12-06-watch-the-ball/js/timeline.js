// ---------- You Never Watch the Ball: timeline (assets/voiceover.mp3, 37.07s; word times in assets/transcript.json) ----------
prep("bt", { m: "flat" });
const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const alongF = (sel, pathSel, t, d, frac = 1, n = 18) => {
  const P = document.querySelector(pathSel), L = P.getTotalLength(), p0 = P.getPointAtLength(0), kf = [], m = Math.max(2, Math.round(n * frac));
  gsap.set(sel, { x: p0.x, y: p0.y });
  for (let i = 1; i <= m; i++) { const q = P.getPointAtLength((L * frac * i) / m); kf.push({ x: q.x, y: q.y, duration: d / m, ease: "none" }); }
  tl.to(sel, { keyframes: kf }, t);
};
const dotsIn = (cls, t, each = 0.08) => { gsap.set(`.${cls}`, { transformOrigin: CC }); tl.from(`.${cls}`, { scale: 0, opacity: 0, duration: 0.22, ease: SPRING, stagger: each }, t); };
const blinkE = (id, t) => { tl.to(`#${id}l`, { scaleY: 1, duration: 0.08, ease: "power2.in" }, t); tl.to(`#${id}l`, { scaleY: 0.001, duration: 0.12, ease: "power2.out" }, t + 0.1); };
const jump = (sel, t, x, y) => tl.to(sel, { x, y, duration: 0.16, ease: "power4.out" }, t);
const pulse = (sel, t, n) => { gsap.set(sel, { transformOrigin: "0 0" }); tl.to(sel, { scale: 1.2, duration: 0.3, yoyo: true, repeat: n, ease: "sine.inOut" }, t); };

gsap.set("#hkEl, #hk2El, #qEl, #eE0l, #eE1l, #eE2l", { scaleY: 0.001, transformOrigin: "50% 0%" });
gsap.set("#hkEp, #hk2Ep", { x: 62 });
gsap.set("#qEp", { x: 0 });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[5.4, 1], [18.1, -1], [29.9, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.4  hook: the gaze line stops short of the bat
pop("#hkB", 0.08, { y: -30 });
pop("#hkE", 0.2, { y: 20 });
dotsIn("hkDot", 0.95, 0.09);
tl.to("#hkBall", { x: 84, duration: 0.7, ease: "power1.in" }, 1.0);
swingTo("#hkBat", 1.72, 6, -7);
tl.to("#hkBall", { x: 60, y: 30, duration: 0.3, ease: "power2.out" }, 1.74);
blinkE("hkE", 2.3);
stampIn("#hkSt", 3.12, 0);
shake("#sA .cam", 3.3, 7);
blinkE("hkE", 4.5);

// ===== B 5.4-11.3  1. the 2000 eye-tracking study
pop("#tB", 5.56, { y: -20 });
tl.from("#bmM", { x: -600, rotation: -2, duration: 0.4, ease: "power3.out" }, 5.7);
pop("#bt", 6.0, { y: 40 });
alive("bt", 5.4, 11.3);
tl.to("#bRec", { opacity: 0.15, duration: 0.35, yoyo: true, repeat: 14, ease: "steps(1)" }, 6.4);
pop("#bLab", 8.4, { y: -12 });
zoomPunch("sB", 8.72, 1.05);
toss("#bmB", 10.0, 250, 90, 50, 0.9, 360);

// ===== C 11.3-18.1  2. the eyes jump ahead to the bounce and wait
pop("#tC", 11.4, { y: -20 });
pop("#cRel", 11.5, { y: -14 });
gsap.set("#cG", { x: 160, y: 620 });
pop("#cG", 11.55, { y: 0, s: 0.4, d: 0.3 });
pop("#cSlow", 11.7, { y: -12 });
alongF("#cB", "#cP1", 12.3, 5.3);
drawOn("#cJ", 14.28, 0.18, "power2.out");
jump("#cG", 14.3, 640, 1010);
pop("#cX", 14.36, { y: 0, s: 0.3, d: 0.25 });
tl.to("#cJ", { opacity: 0, duration: 0.4 }, 15.3);
pop("#cWait", 15.0, { y: 12 });
pulse("#cG", 15.2, 5);
shake("#sC .cam", 14.36, 6);

// ===== D 18.1-24.8  3. tracked a fifth of a second at most, the rest a guess
pop("#tD", 18.2, { y: -20 });
tl.to("#dB", { scaleY: 0.8, scaleX: 1.15, transformOrigin: "50% 100%", duration: 0.07 }, 18.62);
tl.to("#dB", { scaleY: 1, scaleX: 1, duration: 0.2, ease: SPRING }, 18.69);
pop("#dX", 18.3, { y: 0, s: 0.5, d: 0.2 });
(() => {
  const el = document.querySelector("#dPg"), L = el.getTotalLength(), a = L * 0.32;
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(a)} ${f1(L + 20)}`, "stroke-dashoffset": f1(a) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: 1.1, ease: "none" }, 18.8);
})();
alongF("#dB", "#dP2", 18.75, 4.0);
alongF("#dG", "#dP2", 18.8, 1.1, 0.32);
slap("#dR", 21.2, 50, -3);
shake("#sD .cam", 21.36, 6);
pop("#dCl", 22.9, { y: 30, s: 0.7, d: 0.4 });
tl.to("#dG", { opacity: 0.35, duration: 0.3 }, 22.5);

// ===== E 24.8-29.9  4. the best batter's eyes jump first
pop("#tE", 24.9, { y: -20 });
layDown("#eRow0,#eRow1,#eRow2", 25.2, 0.2);
[0, 1, 2].forEach((i) => blinkE("eE" + i, 25.9 + i * 0.5));
[[27.0, 0], [27.85, 1], [28.3, 2]].forEach(([t, i]) => {
  jump("#eG" + i, t, 530, 0);
  tl.to(`#eE${i}p`, { x: 38, duration: 0.2, ease: "power2.out" }, t);
});
pop("#eStar", 27.3, { y: -10, s: 0.3, d: 0.3 });
zoomPunch("sE", 28.4, 1.04);

// ===== F 29.9-34.3  payoff: late swing beats the guess
pop("#fT1", 30.1, { y: 14 });
drawOn("#fG", 30.4, 0.9, "power1.out");
pop("#fR", 31.3, { y: 0, s: 0.4, d: 0.3 });
pulse("#fR", 31.8, 3);
alongF("#fB", "#fP", 30.4, 3.3, 1, 28);
drawOn("#fP", 30.4, 3.3);
pop("#fT2", 33.2, { y: 12 });
shake("#fR", 33.76, 8);

// ===== Q 34.3-38.3  the question
pop("#qB", 34.4, { y: -30 });
pop("#qE", 34.7, { y: 24 });
blinkE("qE", 36.2);
blinkE("qE", 37.4);
tl.to("#qEp", { x: 50, duration: 0.3, ease: "power2.inOut" }, 35.6);
zoomPunch("sQ", 35.4, 1.05);

// ===== X 38.3-38.8  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
