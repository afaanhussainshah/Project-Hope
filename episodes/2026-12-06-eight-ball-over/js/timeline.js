// swipes between scenes
gsap.set("#wipe", { x: -1700 });
[[4.9, 1], [11.9, -1], [16.9, 1], [22.5, -1], [28.4, 1], [32.8, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

const slap = (sel, t, o = {}) => pop(sel, t, { y: 40, s: 0.88, d: 0.34, ...o });
const seq = (sel, t, gap) => gsap.utils.toArray(sel).forEach((el, i) => pop(el, t + i * gap, { y: 24, s: 0.6, d: 0.3 }));

// A
pop("#sA #aBoard", 0.05); pop("#sA .cut:first-child", 0.0, { y: 10 });
seq("#sA .aB", 0.4, 0.1);
gsap.set("#aSl0, #aSl1", { opacity: 1 });
gsap.set("#aX .aXb", { opacity: 0 });
slap("#a6", 3.0, { s: 0.7 });
tl.fromTo("#a6 line", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 3.4);
gsap.utils.toArray("#aX .aXb").forEach((el, i) => tl.fromTo(el, { y: -200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "bounce.out" }, 4.2 + i * 0.2));
stampIn("#a8", 4.3, -4);
push("sA", 0, 4.9, 1, 1.05);

// B
stampIn("#bStamp", 5.6, -6);
tl.to("#bStamp", { opacity: 0, y: 30, duration: 0.2 }, 8.4);
slap("#bC4", 8.9); seq("#bC4 .bbbC4", 9.2, 0.1);
slap("#bC5", 10.2); seq("#bC5 .bbbC5", 10.45, 0.08);
slap("#bC6", 11.15); seq("#bC6 .bbbC6", 11.3, 0.06);
shake("#bC6", 11.2, 8);

// C
slap("#cCard", 12.1); seq("#sC .cB", 12.5, 0.09);
pop("#cTests", 14.4, { y: 16 });
slap("#c79", 15.45, { s: 0.7 });
shake("#c79", 15.5, 12);
push("sC", 11.9, 5, 1, 1.04);

// D
slap("#dEng", 17.1); seq("#dEng .dBdEng", 17.5, 0.07);
slap("#dNz", 19.9); seq("#dNz .dBdNz", 20.1, 0.07);
slap("#dSa", 20.9); seq("#dSa .dBdSa", 21.1, 0.07);

// E
pop("#eTag", 22.7);
slap("#e6", 23.0); seq("#eB6", 23.3, 0.07);
slap("#e8", 24.6); seq("#eB8", 24.9, 0.06);
stampIn("#eNe", 26.5, -4);
shake("#eNe", 26.55, 14);

// F
slap("#f6", 28.55, { s: 0.6 });
pop("#fTag", 28.8);
tl.to("#f6", { scale: 1.03, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 2, transformOrigin: CC }, 29.3);
stampIn("#fSt", 31.3, -5);
shake("#sF .cam", 31.3, 10);

// G
slap("#gC", 32.9); seq("#gB", 33.3, 0.05);
gsap.utils.toArray("#gB .gB").forEach((el, i) => tl.to(el, { y: -26, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3 }, 34.1 + i * 0.05));
push("sG", 32.8, 2.91, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
