// ---------- timeline: cut to assets/voiceover.mp3 (43.73s) ----------
[["ste1", "grin"], ["ste5", "smile"], ["and6", "flat"], ["and8", "smile"], ["ste9", "grin"], ["ste10", "smirk"], ["and10", "smirk"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#gt,#drawS,#q,#nb", { transformOrigin: CC });
gsap.set("#wipe", { x: -1700 });
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
[[3.92, 1], [6.48, -1], [10.48, 1], [16.24, -1], [21.92, 1], [27.12, -1], [30.32, 1], [34.8, -1], [40.32, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// 1
pop("#ste1", 0.02, { y: 40, origin: "50% 100%" }); pop("#c1", 0.3, { y: 50 }); pop("#n1", 1.1, { s: 0.6, y: 0 });
stampIn("#n1", 2.3, -4); shake("#s1 .cam", 2.3, 10);
face("ste1", 0.1, { look: [14, 0], brow: [-8, 8, -8] }); idle("ste1", 0, 3.9, 5); autoBlink("ste1", 0, 3.9); push("s1", 0, 3.92, 1, 1.05);
// 2
pop("#c2a", 4.0, { y: 50 }); pop("#gt", 4.9, { s: 0.5, y: 0 }); pop("#c2b", 5.3, { y: 30 });
tl.to("#c2b", { scale: 0.88, transformOrigin: CC, duration: 0.5, ease: "power2.out" }, 5.6);
// 3
pop("#c3", 6.55, { y: 50 }); gsap.utils.toArray("#b3 > g").forEach((g, i) => pop(g, 8.9 + i * 0.1, { y: 40, d: 0.3 }));
// 4
for (let i = 0; i < 5; i++) pop("#day" + i, 10.6 + i * 0.5, { y: 50, d: 0.35 });
gsap.utils.toArray(".wkd").forEach((c, i) => tl.from(c, { scale: 0, opacity: 0, transformOrigin: CC, duration: 0.2, ease: SPRING }, 13.3 + i * 0.08));
stampIn("#drawS", 15.2, -6); shake("#s4 .cam", 15.2, 12);
// 5
pop("#ste5", 16.3, { y: 40, origin: "50% 100%" }); pop("#c5", 18.9, { y: 50 });
face("ste5", 16.4, { look: [-12, 0], brow: [-6, 6, -6] }); idle("ste5", 16.3, 21.9, 5); autoBlink("ste5", 16.3, 21.9); push("s5", 16.24, 5.68, 1, 1.05);
// 6
pop("#and6", 22.0, { y: 40, origin: "50% 100%" }); pop("#c6", 23.1, { y: 50 });
face("and6", 22.1, { look: [12, 0], brow: [-10, 10, -8] }); face("and6", 24.6, { m: "o", brow: [8, -8, -14], eye: 1.05 }); idle("and6", 22, 27.1, 5); autoBlink("and6", 22, 27.1); push("s6", 21.92, 5.2, 1, 1.05);
// 7
pop("#bS", 27.2, { y: 0, d: 0.4 }); pop("#bA", 28.0, { y: 0, d: 0.4 });
tl.from("#bS", { x: -400, duration: 0.4, ease: "power3.out" }, 27.2); tl.from("#bA", { x: -700, duration: 0.5, ease: "power3.out" }, 28.0);
stampIn("#gap", 28.9, -2); shake("#s7 .cam", 28.9, 10);
// 8
pop("#and8", 30.4, { y: 40, origin: "50% 100%" }); pop("#c8", 30.8, { y: 50 }); pop("#n8", 32.6, { s: 0.6, y: 0 });
face("and8", 30.5, { look: [14, 0] }); idle("and8", 30.3, 34.8, 5); autoBlink("and8", 30.3, 34.8); push("s8", 30.32, 4.48, 1, 1.05);
// 9
pop("#ste9", 34.9, { y: 40, origin: "50% 100%" }); pop("#c9", 35.3, { y: 50 }); pop("#n9", 36.8, { s: 0.6, y: 0 });
face("ste9", 35.0, { look: [14, 0], brow: [-8, 8, -8] }); idle("ste9", 34.8, 40.3, 5); autoBlink("ste9", 34.8, 40.3); push("s9", 34.8, 5.52, 1, 1.05);
// 10
pop("#ste10", 40.4, { y: 40, origin: "50% 100%" }); pop("#and10", 40.5, { y: 40, origin: "50% 100%" });
pop("#nb", 41.2, { s: 0.5, y: 0 }); pop("#q", 42.3, { s: 0.4, y: 0 });
face("ste10", 42.3, { look: [30, 20] }); face("and10", 42.3, { look: [-30, 20] });
tl.to("#nb", { rotation: 360, duration: 3, ease: "none", transformOrigin: CC }, 40.4);
idle("ste10", 40.3, 43.7, 5); idle("and10", 40.3, 43.7, 5);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
