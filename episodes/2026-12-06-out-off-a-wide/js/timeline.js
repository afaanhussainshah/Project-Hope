// ---------- Out Off a Wide: timeline (assets/voiceover.mp3, 34.52s; word times from assets/transcript.json) ----------
[["hku", "flat"], ["hxu", "flat"]].forEach(([id, m]) => prep(id, { m }));
armPrep("hkL", -140, 260); armPrep("hkR", 140, 260); armPrep("hxL", -140, 260); armPrep("hxR", 140, 260);

const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const lit = (p, i, t) => {
  gsap.set(`#${p}h${i}`, { opacity: 0 });
  tl.to(`#${p}h${i}`, { opacity: 1, duration: 0.12 }, t);
  pop(`#${p}k${i}`, t, { y: 0, s: 0.2, d: 0.3 });
  tl.fromTo(`#${p}t${i}`, { scale: 1 }, { scale: 1.06, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: CC }, t);
};
const out = (p, idx, t, each = 0.1) => {
  idx.forEach((i, n) => {
    const tt = t + n * each;
    gsap.set(`#${p}d${i}`, { opacity: 0 });
    tl.to(`#${p}d${i}`, { opacity: 0.4, duration: 0.15 }, tt);
    pop(`#${p}x${i}`, tt, { y: 0, s: 0.3, d: 0.24, ease: "back.out(2)" });
  });
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[3.04, 1], [9.4, -1], [15.8, 1], [21.3, -1], [27.4, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-3.04  hook: umpire signals wide, batter is out anyway
pop("#hkB", 0.08, { y: -30 });
pop("#hku", 0.1, { y: 30 });
alive("hku", 0, 3.04);
armTo("hkL", 0.3, 0.3, -300, -20, "power3.out");
armTo("hkR", 0.3, 0.3, 300, -20, "power3.out");
tl.from("#hkBall", { x: 400, y: -120, rotation: 140, duration: 0.7, ease: "power3.out" }, 0.4);
tl.to("#hkBall", { x: -40, y: -40, duration: 1.6, ease: "none" }, 1.1);
gsap.set("#hkSt", { transformOrigin: CC });
stampIn("#hkSt", 1.9, 0);
shake("#sA .cam", 2.05, 8);

// ===== B 3.04-9.4  1: the wide is not one of the six
pop("#wbTg", 3.1, { y: -20 });
pop("#wbSix", 3.2, { y: 24 });
tl.from(".six", { scale: 0, opacity: 0, duration: 0.22, ease: SPRING, stagger: 0.12, transformOrigin: CC }, 3.4);
pop("#wbBall", 4.4, { y: -40, s: 0.6, d: 0.4 });
pop("#wbChip", 4.7, { y: 12 });
tl.to(".six", { y: -14, duration: 0.1, yoyo: true, repeat: 1, stagger: 0.1, ease: "power2.out" }, 5.7);
tl.to("#wbBall", { x: 40, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }, 6.1);
gsap.set("#wbOut", { transformOrigin: CC });
stampIn("#wbOut", 7.92, 0);
shake("#sB .cam", 8.05, 8);
pop("#wbFour", 8.24, { y: 14 });

// ===== C 9.4-15.8  wide: four ways left
pop("#mwH", 9.42, { y: -20 });
layDown("#mwb .tile", 9.5, 0.05);
lit("mw", 3, 9.7);
pop("#mwC", 10.48, { y: 14 });
drop("#mwC", 12.0);
lit("mw", 4, 12.2);
lit("mw", 5, 13.4);
lit("mw", 7, 14.36);
out("mw", [0, 1, 2, 6, 8], 15.0, 0.1);

// ===== D 15.8-21.3  2: no-ball, only three
pop("#mnTg", 15.86, { y: -20 });
pop("#mnH", 15.9, { y: -20 });
layDown("#mnb .tile", 15.95, 0.04);
out("mn", [0, 1, 2, 3, 5, 8], 16.9, 0.12);
lit("mn", 4, 18.2);
lit("mn", 7, 18.92);
lit("mn", 6, 19.8);
zoomPunch("sD", 19.8, 1.04);

// ===== E 21.3-27.4  3: handled the ball is gone since 2017
pop("#hdTg", 21.34, { y: -20 });
pop("#hdT", 21.4, { y: 28 });
gsap.set("#hdGn", { transformOrigin: CC });
stampIn("#hdGn", 23.12, 0);
shake("#sE .cam", 23.3, 8);
pop("#obT", 23.6, { y: 28 });
gsap.set("#hdY", { transformOrigin: CC });
stampIn("#hdY", 24.24, 0);
drawOn("#hdArp", 24.7, 0.4);
tl.from("#hdAr", { opacity: 0, duration: 0.2 }, 24.7);
tl.to("#hdT", { y: 420, scale: 0.55, opacity: 0, duration: 0.5, ease: "power2.in", transformOrigin: CC }, 25.5);
tl.to("#hdGn, #hdAr, #hdY", { opacity: 0, duration: 0.2 }, 25.5);
tl.fromTo("#obT", { scale: 1 }, { scale: 1.07, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: CC }, 26.05);

// ===== F 27.4-31.9  4: ten ways become nine
pop("#tnTg", 27.46, { y: -20 });
tl.from(".tenc", { scale: 0, opacity: 0, duration: 0.2, ease: SPRING, stagger: 0.07, transformOrigin: CC }, 27.8);
pop("#tnNum", 28.7, { y: 20, s: 0.7 });
gsap.set("#tnNine", { transformOrigin: CC });
tl.set("#tnNine", { opacity: 0 }, 0);
drawOn("#tnLnp", 29.9, 0.25);
tl.from("#tnLn", { opacity: 0, duration: 0.05 }, 29.9);
tl.to("#tc9", { y: 40, opacity: 0.25, duration: 0.3, ease: "power2.in", transformOrigin: CC }, 30.05);
shake("#sF .cam", 30.1, 8);
tl.to("#tnNum, #tnLn", { opacity: 0, duration: 0.15 }, 31.1);
tl.fromTo("#tnNine", { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "power3.in" }, 31.2);
shake("#sF .cam", 31.36, 10);

// ===== Q 31.9-34.7  quiz: name all nine
pop("#qzH", 31.95, { y: -20 });
layDown("#qzb .tile", 32.1, 0.07);
zoomPunch("sQ", 33.0, 1.04);

// ===== X 34.7-35.0  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
