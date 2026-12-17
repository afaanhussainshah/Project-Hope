// ---------- timeline: cut to assets/voiceover.mp3 (40.2s) ----------
[["starA2", "smile"], ["tailA2", "flat"], ["tailC2", "flat"], ["gilH2", "smirk"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#wipe", { x: -1700 });
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
[[4.1, 1], [5.9, -1], [10.4, 1], [14.9, -1], [16.5, 1], [23.7, -1], [26.2, 1], [29.2, -1], [33.3, 1], [38.9, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A
pop("#starA", 0.1, { y: 40, origin: "50% 100%" }); pop("#tailA", 0.3, { y: 40, origin: "50% 100%" });
face("starA2", 1.0, { look: [-10, 0], brow: [-6, 6, -4] }); face("tailA2", 2.6, { look: [-30, 0], m: "smile", brow: [8, -8, -4] });
tl.to("#starA", { x: -40, duration: 1, ease: "power2.inOut" }, 2.6); tl.to("#tailA", { x: -120, duration: 1.1, ease: "power2.inOut" }, 2.6);
pop("#shieldA", 3.3, { y: 20 });
idle("starA2", 0, 4.1, 4); idle("tailA2", 0, 4.1, 4); blink("tailA2", 1.7); push("sA", 0, 4.1, 1, 1.05);
// B
pop("#qB", 4.2, { y: 60, d: 0.45 }); zoomPunch("sB", 4.9, 1.08); push("sB", 4.1, 1.8, 1, 1.05);
// C
pop("#tailC", 6.0, { y: 40, origin: "50% 100%" }); pop("#stumpsC", 6.2, { y: -40 });
face("tailC2", 6.3, { look: [30, 0], brow: [-10, 10, 0] }); face("tailC2", 8.5, { brow: [8, -8, -6], m: "smile" }); blink("tailC2", 7.6);
idle("tailC2", 5.9, 10.4, 5); zoomPunch("sC", 9.5, 1.07); push("sC", 5.9, 4.5, 1, 1.04);
// D
pop("#cardD", 10.5, { y: 60, d: 0.4 });
tl.fromTo("#barD", { attr: { width: 0 } }, { attr: { width: Math.round((760 * 384) / 558) }, duration: 1.2, ease: "power2.out" }, 11.2);
tl.fromTo("#pctD", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "power3.out" }, 12.6); shake("#sD .cam", 12.62, 10); push("sD", 10.4, 4.5, 1, 1.04);
// E
pop("#probE", 15.0, { y: 50, d: 0.4 }); shake("#sE .cam", 15.2, 10); push("sE", 14.9, 1.6, 1, 1.06);
// F1
pop("#cardF", 16.6, { y: 60, d: 0.4 });
gsap.set(".dotF", { transformOrigin: CC });
tl.from(".dotF", { scale: 0, opacity: 0, duration: 0.2, ease: SPRING, stagger: 0.03 }, 17.2);
tl.fromTo("#tF", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "power3.out" }, 20.8); shake("#sF1 .cam", 20.82, 8); push("sF1", 16.5, 7.2, 1, 1.04);
// F2
pop("#cardF2", 23.8, { y: 50, d: 0.4 });
tl.fromTo("#actF", { attr: { width: 0 } }, { attr: { width: 540 }, duration: 0.8, ease: "power2.out" }, 24.0);
tl.fromTo("#gapF", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 24.9); tl.fromTo("#shortF", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, ease: "power3.out" }, 25.0); shake("#sF2 .cam", 25.02, 10);
// G
pop("#cardG1", 26.3, { y: 50 }); pop("#neqG", 27.1, { s: 0.6 }); pop("#cardG2", 28.0, { y: 50 }); shake("#sG .cam", 28.35, 8);
// H
pop("#gilH", 29.3, { y: 50, origin: "50% 100%" }); pop("#nameH", 30.6, { y: -30, d: 0.4 }); face("gilH2", 29.5, { look: [0, -10], brow: [-6, 6, -8] });
blink("gilH2", 31.2); idle("gilH2", 29.2, 33.3, 5); zoomPunch("sH", 30.7, 1.07); push("sH", 29.2, 4.1, 1, 1.04);
// I
pop("#sbI", 33.4, { y: 50, d: 0.45 });
tl.fromTo("#runsI", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power3.out" }, 35.3);
shake("#sI .cam", 35.32, 14); zoomPunch("sI", 35.3, 1.1); stampIn("#stI", 37.9, -8); push("sI", 33.3, 5.6, 1, 1.04);
// K
pop("#qK", 39.0, { y: 50, d: 0.4 }); pop("#yesK", 39.1, { y: 40 }); pop("#noK", 39.2, { y: 40 }); push("sK", 38.9, 1.3, 1, 1.04);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
