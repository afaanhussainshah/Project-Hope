// ---------- timeline: cut to assets/voiceover.mp3 (40.44s) ----------
[["batA", "flat"], ["batJ", "frown"], ["bowK", "grin"], ["capL", "smirk"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#sunB,#sunH,#sunN,#pbC,#pbF,#pbG,#pbJ,#pbK,#rbD,#wbE,#tinF,#hourM,#sunStamp,#qC,#qD,.dayC,#decL,#hotL,#batN,#bowN", { transformOrigin: CC });
gsap.set("#gB", { x: 120, y: 1100 });

gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[3.2, 1], [5.8, -1], [10.3, 1], [13.2, -1], [19.0, 1], [26.5, -1], [33.0, 1], [36.5, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A 0-3.2
pop("#ser", 0.1, { y: -30, d: 0.4 });
pop("#clockA", 0.5, { y: -30, d: 0.4 });
face("batA", 1.5, { look: [-16, 6], brow: [-10, 10, -4], lid: 0.2, m: "frown" });
blink("batA", 2.3);
idle("batA", 0, 3.2, 5);
push("sA", 0, 3.2, 1, 1.06, "50% 55%");
// B 3.2-5.8
tl.fromTo("#sunB", { y: -80 }, { y: 160, duration: 2.6, ease: "none" }, 3.2);
stampIn("#sunStamp", 4.25, -6);
shake("#sB .cam", 4.25, 12);
pop("#sB .cut:last-child", 3.4, { d: 0.3 });
// C 5.8-7.4
pop("#pbC", 5.95, { s: 0.7, d: 0.45 });
pop("#qC", 6.3, { s: 0.5, y: -30, d: 0.4 });
tl.to("#rC", { rotation: 8, duration: 1.6, ease: "none", transformOrigin: "540px 780px" }, 5.8);
// D 7.4-10.3
pop("#tgD", 7.5, { y: -30, d: 0.4 });
pop("#rbD", 7.6, { s: 0.7, d: 0.45 });
tl.to("#rbD", { opacity: 0.35, duration: 0.5 }, 9.0);
tl.fromTo("#qD", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: SPRING, transformOrigin: CC }, 9.3);
zoomPunch("sD", 9.2, 1.07);
// E 10.3-13.2
pop("#shE", 10.4, { y: 60, d: 0.45 });
pop("#wbE", 10.7, { s: 0.6, y: -40, d: 0.4 });
pop("#tgE", 10.5, { y: -30, d: 0.4 });
tl.to("#wbE", { opacity: 0.12, duration: 0.7, ease: "power1.inOut" }, 12.0);
zoomPunch("sE", 12.1, 1.06);
// F 13.2-16.7
pop("#pbF", 13.35, { s: 0.7, d: 0.45 });
pop("#tgF", 13.4, { y: -30, d: 0.4 });
pop("#tinF", 14.6, { y: 60, d: 0.45 });
tl.fromTo("#shineF", { x: 0 }, { x: 1250, duration: 1.1, ease: "power1.inOut" }, 15.1);
tl.to("#pbF", { rotation: 6, duration: 0.3, ease: "power2.out" }, 15.2).to("#pbF", { rotation: 0, duration: 0.3 }, 15.5);
push("sF", 13.2, 3.5, 1, 1.04);
// G 16.7-19.0
pop("#tgG", 16.85, { y: -30, d: 0.4 });
[[0.12, 280, 1010], [0.3, 450, 860], [0.5, 640, 780], [0.72, 800, 700], [1, 960, 640]].forEach(([u, x, y], i) =>
  tl.to("#gB", { x, y, duration: 0.42, ease: "none" }, 17.0 + i * 0.42));
tl.to("#swP", { opacity: 1, duration: 0.01 }, 16.7);
// H 19.0-20.9
tl.fromTo("#sunH", { y: -60 }, { y: 120, duration: 1.9, ease: "none" }, 19.0);
stampIn("#tgH", 19.4, -3);
// I 20.9-23.8
tl.to("#dkI rect", { opacity: 0.85, duration: 2.2, ease: "none" }, 21.0);
pop("#tgI", 22.3, { y: -30, d: 0.4 });
gsap.utils.toArray("#sI .lampI").forEach((el, i) => {
  if (i % 3 === 0) tl.to(el, { attr: { fill: "#F6E7A3" }, duration: 0.01 }, 23.3 + i * 0.08);
});
push("sI", 20.9, 2.9, 1, 1.05);
// J 23.8-26.5
pop("#tgJ", 23.9, { y: -30, d: 0.4 });
pop("#batJ", 23.9, { y: 40, origin: "50% 100%" });
face("batJ", 24.0, { look: [30, -14], brow: [-12, 12, 0], lid: 0.55 });
tl.fromTo("#gJ", { x: 0, y: 0 }, { x: -120, y: 40, duration: 2.4, ease: "none" }, 24.0);
tl.to("#pbJ", { opacity: 0.18, duration: 1.4, ease: "none" }, 24.8);
idle("batJ", 23.8, 26.5, 4);
// K 26.5-28.3
pop("#bowK", 26.6, { y: 40, origin: "50% 100%" });
pop("#tgK", 26.65, { y: -30, d: 0.4 });
pop("#gK", 26.9, { s: 0.5, y: 0, d: 0.4 });
tl.to("#gK", { y: -40, rotation: 360, duration: 1.2, ease: "power1.inOut", transformOrigin: CC }, 27.0);
zoomPunch("sK", 27.5, 1.08);
idle("bowK", 26.5, 28.3, 5);
// L 28.3-33.0
pop("#capL", 28.4, { y: 40, origin: "50% 100%" });
pop("#decL", 28.7, { y: -30, d: 0.45 });
stampIn("#decL", 29.2, -3);
pop("#stripL", 30.0, { y: 40, d: 0.45 });
pop("#hotL", 30.5, { s: 0.7, y: 0, d: 0.45 });
tl.to("#hotL", { scale: 1.05, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, 31.4);
idle("capL", 28.3, 33.0, 4);
// M 33.0-36.5
gsap.utils.toArray(".dayC").forEach((el, i) => pop(el, 33.1 + i * 0.2, { y: -30, d: 0.35 }));
tl.to("#daysM", { opacity: 0.25, y: -40, duration: 0.3 }, 34.3);
pop("#hourM", 34.4, { s: 0.6, d: 0.5 });
zoomPunch("sM", 35.2, 1.08);
// N 36.5-40.44
tl.fromTo("#sunN", { y: -60 }, { y: 80, duration: 4, ease: "none" }, 36.5);
pop("#batN", 37.3, { y: -40, d: 0.4 });
pop("#bowN", 37.6, { y: -40, d: 0.4 });

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
