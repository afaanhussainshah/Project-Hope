// ---------- timeline: cut to assets/voiceover.mp3 (32.84s, word timings from transcription) ----------
[["mA", "grin"], ["mF", "flat"], ["mG", "grin"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#stM,#stW,#winTag,#qB", { transformOrigin: CC });
gsap.set(".sw", { opacity: 0 });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes
gsap.set("#wipe", { x: -1700 });
[[3.92, 1], [7.84, -1], [14.8, 1], [20.0, -1], [22.96, 1], [25.84, -1], [30.24, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A  0-3.92
face("mA", 0, { look: [0, -10], brow: [-6, 6, -10], eye: 1.04 }, 0.01);
pop("#bd800", 0.1, { y: -50, d: 0.45 });
zoomPunch("sA", 1.84, 1.07);
shake("#bd800", 1.9, 10);
idle("mA", 0, 3.92, 5); blink("mA", 1.2); blink("mA", 3.0);
push("sA", 0, 3.92, 1, 1.05, "50% 60%");

// B  3.92-7.84
pop("#bdB", 4.0, { y: 50, d: 0.45 });
pop("#qB", 6.8, { y: 20, d: 0.4 });
zoomPunch("sB", 5.76, 1.06);
push("sB", 3.92, 3.92, 1, 1.04);

// C  7.84-14.8
pop("#bdC", 7.9, { y: 40, d: 0.4 });
pop("#srcC", 8.2, { y: 14, d: 0.3 });
gsap.utils.toArray("#sC .tm").forEach((el, i) => tl.from(el, { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.22, ease: SPRING }, 10.0 + i * 0.03));
stampIn("#stM", 11.5, -6);
shake("#sC .cam", 11.5, 8);
gsap.utils.toArray("#sC .tmx").forEach((el, i) => tl.from(el, { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.25, ease: SPRING }, 13.4 + i * 0.1));
stampIn("#winTag", 13.4, 3);
push("sC", 7.84, 6.96, 1, 1.03);

// D  14.8-20
pop("#bdD", 14.86, { y: 40, d: 0.4 });
pop("#srcD", 15.2, { y: 14, d: 0.3 });
gsap.utils.toArray("#sD .tw").forEach((el, i) => tl.from(el, { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.22, ease: SPRING }, 17.84 + i * 0.035));
stampIn("#stW", 19.0, -6);
shake("#sD .cam", 19.0, 8);
push("sD", 14.8, 5.2, 1, 1.03);

// E  20-22.96
[20.64, 21.36, 22.32].forEach((t, i) => { tl.fromTo(`#nm${i}`, { x: i % 2 ? 900 : -900, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: "power3.out" }, t - 0.3); shake(`#nm${i}`, t, 8); });
push("sE", 20, 2.96, 1, 1.03);

// F  22.96-25.84
[0, 1, 2].forEach((i) => pop(`#em${i}`, 23.0 + i * 0.12, { y: 20, d: 0.3 }));
face("mF", 22.96, { look: [0, -8], brow: [8, -8, -6], lid: 0.2 }, 0.01);
pop("#mF", 24.6, { y: 30, d: 0.4, s: 0.96 });
face("mF", 24.72, { m: "smirk", brow: [-8, 8, -12], eye: 1.04 }, 0.12);
zoomPunch("sF", 24.72, 1.08);
idle("mF", 22.96, 25.84, 5); blink("mF", 23.9);
push("sF", 22.96, 2.88, 1, 1.05, "50% 60%");

// G  25.84-30.24
face("mG", 25.84, { look: [0, -10], brow: [-6, 6, -10], eye: 1.04 }, 0.01);
pop("#sgn", 26.2, { y: -60, d: 0.5 });
tl.to("#sgn", { y: -14, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 5 }, 28.0);
zoomPunch("sG", 28.24, 1.08);
face("mG", 28.24, { m: "grin", brow: [-10, 10, -14], eye: 1.06 }, 0.12);
idle("mG", 25.84, 30.24, 5); blink("mG", 27.4); blink("mG", 29.4);
push("sG", 25.84, 4.4, 1, 1.04, "50% 60%");

// H  30.24-32.84
pop("#bdH", 30.3, { y: 40, d: 0.4 });
pop("#rM", 30.5, { y: 16, d: 0.3 });
pop("#rW", 30.6, { y: 16, d: 0.3 });
push("sH", 30.24, 2.6, 1, 1.03);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
