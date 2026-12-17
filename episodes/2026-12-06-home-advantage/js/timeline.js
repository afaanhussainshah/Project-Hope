// ---------- Home Advantage Is Shrinking: timeline (assets/voiceover.mp3, 33.72s) ----------
const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
// gentle flag wave about the pole top
const wave = (id, x, y, t0, t1, amp = 4) => {
  const n = Math.max(1, Math.floor((t1 - t0) / 0.9));
  gsap.set(`#${id}`, { attr: { transform: `translate(${x} ${y}) rotate(${-amp})` } });
  tl.to(`#${id}`, { attr: { transform: `translate(${x} ${y}) rotate(${amp})` }, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1 }, t0);
};
const barGrow = (sel, t, d = 0.5) => {
  gsap.set(sel, { transformOrigin: "50% 100%" });
  tl.from(sel, { scaleY: 0, duration: d, ease: "back.out(1.1)" }, t);
};
// old bar height shrinks to the new one, number comes down with it
const barDrop = (p, t, k, delta, d = 0.55) => {
  gsap.set(`#${p}Hb`, { transformOrigin: "50% 100%", scaleY: k });
  gsap.set(`#${p}Hn`, { y: -delta, opacity: 0 });
  tl.to(`#${p}Hb`, { scaleY: 1, duration: d, ease: "power3.in" }, t);
  tl.to(`#${p}Hn`, { y: 0, duration: d, ease: "power3.in" }, t);
  tl.to(`#${p}Hn`, { opacity: 1, duration: 0.12 }, t + d * 0.6);
  tl.to(`#${p}Hb`, { scaleY: 1.05, duration: 0.07, ease: "power1.out" }, t + d);
  tl.to(`#${p}Hb`, { scaleY: 1, duration: 0.18, ease: SPRING }, t + d + 0.07);
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[5.9, 1], [19.0, -1], [26.2, 1], [30.4, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.9  hook: everyone says impossible, numbers say the opposite
pop("#hkB", 0.08, { y: -30 });
pop("#hkSw", 0.5, { y: -14 });
wave("hkFh", 540, 760, 0.1, 5.9);
zoomPunch("sA", 3.92, 1.04);
drawOn("#hkCr", 4.4, 0.55);
drawOn("#hkCr2", 4.8, 0.4);
shake("#sA .cam", 4.4, 7);
tl.to("#hkBr", { y: 460, x: -30, rotation: 80, duration: 0.7, ease: "power2.in" }, 5.0);
tl.to("#hkBr", { opacity: 0, duration: 0.2 }, 5.5);

// ===== B 5.9-11.7  2013-19: wins twice the losses
pop("#bPer", 6.0, { y: -30 });
pop("#bSrc", 6.4, { y: -14 });
pop("#bLab", 7.0, { y: 14 });
barGrow("#bHb", 8.8, 0.55);
pop("#bHn", 9.35, { y: 10, d: 0.3 });
barGrow("#bLb", 10.7, 0.4);
pop("#bLn", 11.05, { y: 10, d: 0.3 });
push("sB", 5.9, 5.8, 1, 1.03);

// ===== C 11.7-15.2  2019-25: down to ~1.5 (bar starts at the old height)
const dC = LH * (2.0 - 1.49);
pop("#cPer", 11.8, { y: -30 });
pop("#cSrc", 12.2, { y: -14 });
pop("#cBars", 11.85, { y: 0, s: 0.97, d: 0.3 });
pop("#cLab", 12.3, { y: 14 });
pop("#cLn", 12.6, { y: 10, d: 0.3 });
tl.fromTo(".cGh", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 13.3);
barDrop("c", 13.5, 2.0 / 1.49, dC);
push("sC", 11.7, 3.5, 1, 1.03);

// ===== D 15.2-19.0  WTC 2023-25: barely above the losses
const dD = LH * (1.49 - 1.17);
pop("#dPer", 15.3, { y: -30 });
pop("#dSrc", 15.7, { y: -14 });
pop("#dBars", 15.35, { y: 0, s: 0.97, d: 0.3 });
pop("#dLab", 15.8, { y: 14 });
pop("#dLn", 16.1, { y: 10, d: 0.3 });
tl.fromTo(".dGh", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 17.3);
barDrop("d", 17.6, 1.49 / 1.17, dD);
zoomPunch("sD", 18.36, 1.05);
push("sD", 15.2, 3.8, 1, 1.03);

// ===== E 19.0-22.5  11 series won, 10 lost: the see-saw barely tips
pop("#ePl", 19.2, { y: -20 });
slap("#eW", 19.96, 70, -3);
tl.to("#ePl", { attr: { transform: "rotate(-5)" }, duration: 0.2, ease: "power2.out" }, 20.12);
slap("#eL", 21.6, 70, 3);
tl.to("#ePl", { attr: { transform: "rotate(-1.5)" }, duration: 0.4, ease: "back.out(1.6)" }, 21.76);
shake("#sE .cam", 21.78, 5);

// ===== F 22.5-26.2  why
layDown("#fa", 22.62, 0.06, 40);
tl.fromTo("#fX", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.in", transformOrigin: CC }, 23.0);
layDown("#fb", 23.7, 0.06, 40);
tl.to("#fHand", { attr: { transform: "rotate(720)" }, duration: 1.0, ease: "power2.inOut" }, 23.95);
layDown("#fc", 24.88, 0.06, 40);
drawOn("#fCr", 25.1, 0.5);

// ===== G 26.2-30.4  visitors win, the fortress cracks
wave("gFh", 540, 760, 26.2, 28.4, 4);
pop("#gFai", 27.0, { y: -40, s: 0.6, d: 0.35 });
pop("#gFbi", 27.45, { y: -40, s: 0.6, d: 0.35 });
wave("gFa", 230, 640, 27.4, 30.4, 5);
wave("gFb", 800, 640, 27.8, 30.4, 5);
zoomPunch("sG", 28.18, 1.04);
tl.to("#gFh", { attr: { transform: "translate(540 760) rotate(14)" }, duration: 0.3, ease: "power2.out" }, 28.9);
drawOn("#gCr", 29.3, 0.55);
drawOn("#gCr2", 29.6, 0.4);
shake("#sG .cam", 29.3, 8);
tl.to("#gBr", { y: 480, x: -30, rotation: 80, duration: 0.7, ease: "power2.in" }, 29.75);
tl.to("#gBr", { opacity: 0, duration: 0.2 }, 30.25);

// ===== Q 30.4-34.2  quiz
pop("#qB", 30.5, { y: -30 });
pop("#qChip", 31.9, { y: -12 });
wave("qFa", 230, 640, 30.5, 34.2, 5);
wave("qFb", 800, 640, 30.7, 34.45, 5);
gsap.set(".qS1", { transformOrigin: CC });
tl.from(".qS1", { scale: 0, opacity: 0, duration: 0.25, ease: SPRING, stagger: 0.12 }, 32.0);
tl.to(".qS1", { scale: 1.25, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3, stagger: 0.12 }, 32.3);
zoomPunch("sQ", 32.56, 1.04);

// ===== X 34.2-34.45  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
