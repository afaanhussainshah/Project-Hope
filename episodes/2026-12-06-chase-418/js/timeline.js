// ---------- timeline: cut to assets/voiceover.mp3 (40.2s) ----------
[["wiC", "grin"], ["ausD", "frown"], ["sF1g", "grin"], ["sF2g", "smile"], ["sF3g", "grin"], ["sF4g", "grin"], ["batG", "wobble"], ["batJ", "o"], ["batK", "flat"], ["batL", "smirk"]]
  .forEach(([id, m]) => prep(id, { m }));
gsap.set("#rec,#hardS,#hard,.mc,#spBall,.ce,.cp", { transformOrigin: CC });

// captions
gsap.utils.toArray(".cap span").slice(1).forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes
gsap.set("#wipe", { x: -1700 });
[[3.5, 1], [7.1, -1], [12.4, 1], [16.2, -1], [25.0, 1], [31.1, -1], [34.3, 1], [37.8, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));
const heroIn = (id, scene, t) => { pop(`#${id}`, t, { y: 50, origin: "50% 100%" }); idle(id, t, t + 3, 5); autoBlink(id, t, t + 3); };

// A


pop("#yr2", 1.0, { y: 40 });
pop("#arrow", 0.8, { y: 0 });
pop("#big150", 1.6, { y: 40 });
push("sA", 0, 3.5, 1, 1.05);
// B
pop("#sbd", 3.55, { y: 60, d: 0.45 });
tl.from("#sB .cam #asof", { opacity: 0, y: 20, duration: 0.3 }, 4.4);
stampIn("#rec", 5.9, -6); shake("#sB .cam", 5.9, 12);
zoomPunch("sB", 5.4, 1.08);
// C
pop("#antT", 7.15, { y: -40 }); pop("#wiS", 8.0, { y: 40 });
heroIn("wiC", "sC", 7.2);
face("wiC", 7.9, { brow: [-8, 8, -8], eye: 1.05 });
zoomPunch("sC", 8.0, 1.07);
// D
pop("#vsT", 10.85, { y: -40 }); heroIn("ausD", "sD", 10.9);
face("ausD", 10.9, { brow: [12, -12, 0], lid: 0.3, look: [-20, 10] });
tl.to("#ausD .sw", { opacity: 1, y: 14, duration: 0.3 }, 11.3);
// E
pop("#four", 12.45, { y: 50, d: 0.45 }); pop("#fourL", 13.1, { y: 40 });
[0, 1, 2, 3].forEach((i) => tl.from(`#mini .mc:nth-child(${i + 1})`, { scale: 0.2, opacity: 0, duration: 0.3, ease: SPRING }, 14.3 + i * 0.35));
tl.from("#sE #asof", { opacity: 0, y: 20, duration: 0.3 }, 15.4);
push("sE", 12.4, 3.8, 1, 1.05);
// F1-F4
[["sF1", 16.2, 1.8], ["sF2", 18.0, 1.8], ["sF3", 19.8, 2.4], ["sF4", 22.2, 2.8]].forEach(([s, t, d]) => {
  pop(`#${s}b`, t + 0.05, { y: -50, d: 0.4 });
  heroIn(s + "g", s, t + 0.1);
  face(s + "g", t + 0.3, { brow: [-8, 8, -10], eye: 1.05 });
  zoomPunch(s, t + 0.3, 1.06);
});
// G
pop("#qm", 25.05, { y: 40 }); heroIn("batG", "sG", 25.1);
face("batG", 25.2, { brow: [14, -14, -4], lid: 0.25, look: [10, 12] });
tl.to("#batG .sw", { opacity: 1, y: 12, duration: 0.3 }, 25.5);
// H cracks
pop("#pitchH", 26.55, { y: 40 });
tl.from("#cracks path", { opacity: 0, duration: 0.2, stagger: 0.25 }, 27.0);
push("sH", 26.5, 2.4, 1, 1.06);
// I rough + spin
pop("#pitchI", 28.95, { y: 40 });
pop("#rough", 29.2, { y: 0, s: 0.6 });
gsap.set("#spBall", { x: 540, y: 380 });
tl.to("#spBall", { keyframes: [{ x: 558, y: 700 }, { x: 508, y: 800 }, { x: 370, y: 980 }, { x: 250, y: 1090 }], duration: 1.4, ease: "none" }, 29.55);
tl.from("#arc", { opacity: 0, duration: 0.3 }, 29.5);
// J staring scoreboard
pop("#stBoard", 31.15, { y: 50 });
tl.to("#sJ .cp", { x: 0, y: 40, duration: 0.01 }, 31.2);
tl.to("#sJ .cp", { x: -22, y: 46, duration: 0.3 }, 32.0).to("#sJ .cp", { x: 22, y: 46, duration: 0.3 }, 32.6);
tl.from("#batJ", { y: 80, opacity: 0, duration: 0.4, ease: SPRING }, 31.4);
face("batJ", 31.5, { brow: [14, -14, -4], lid: 0.2, look: [0, -18] });
tl.to("#batJ .sw", { opacity: 1, y: 12, duration: 0.3 }, 32.4);
idle("batJ", 31.5, 34, 5);
push("sJ", 31.1, 3.2, 1, 1.06);
// K
pop("#inn", 34.35, { y: -40 }); heroIn("batK", "sK", 34.4);
stampIn("#hard", 35.9, -7); shake("#sK .cam", 35.9, 12);
face("batK", 36.0, { brow: [10, -10, -2], lid: 0.35 });
// L
pop("#nxt", 37.85, { y: 50 }); tl.from("#sL #asof", { opacity: 0, y: 20, duration: 0.3 }, 38.4);
heroIn("batL", "sL", 38.0);
face("batL", 38.9, { brow: [-10, 10, -6], eye: 1.05 });
zoomPunch("sL", 39.1, 1.06);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
