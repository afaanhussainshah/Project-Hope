// ---------- timeline: assets/voiceover.mp3 (40.67s, word timings from transcript) ----------
gsap.set("#wipe", { x: -1700 });
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
[[3.8, 1], [5.5, -1], [7.8, 1], [10.7, -1], [12.3, 1], [16.3, -1], [21.9, 1], [28.6, -1], [33.5, 1], [36.6, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));
gsap.set("#sA svg g, #sB svg g, #sC svg g, #sD svg g, #sE svg g, #sF svg g, #sG svg g, #sH svg g, #sI svg g, #sJ svg g, #sK svg g", { transformOrigin: "50% 50%" });
const bump = (sel, t, o = {}) => tl.from(sel, { scale: o.s || 0.9, opacity: 0, y: o.y == null ? 24 : o.y, duration: 0.4, ease: SPRING, transformOrigin: "50% 50%" }, t);
const FAfs = (p) => FA.map((_, i) => `#${p}f${i}`);
const slide = (sel, t, x, y, d = 0.5) => tl.to(sel, { x, y, duration: d, ease: "power2.inOut" }, t);

// A 0-3.8: field set, captain tries to move a fielder, blocked
bump("#aH", 0.05); bump("#aT", 0.4, { y: 40 });
tl.to("#aArr", { opacity: 0.001, duration: 0.01 }, 0).from("#aArr", { opacity: 0, duration: 0.2 }, 1.6);
slide("#af3", 1.7, 70, 80, 0.5); slide("#af3", 2.4, 0, 0, 0.18);
tl.fromTo("#aX", { scale: 1.6, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.16, ease: "power3.in" }, 2.45);
shake("#sA .cam", 2.45, 10);
push("sA", 0, 3.8, 1, 1.04);

// B 3.8-5.5
bump("#bT", 3.9);
tl.to("#bS", { y: -620, duration: 0.7, ease: "power2.inOut" }, 4.4).to("#bN", { y: 620, duration: 0.7, ease: "power2.inOut" }, 4.4);
tl.from("#bA1", { opacity: 0, duration: 0.2 }, 3.95).from("#bA2", { opacity: 0, duration: 0.2 }, 3.95);

// C 5.5-7.8
bump("#cBall", 5.6, { y: -80 });
tl.fromTo("#cNo", { y: -300, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power3.in" }, 5.7);
tl.fromTo("#sC text:nth-of-type(1)", { opacity: 0 }, { opacity: 1, duration: 0.01 }, 5.9);
tl.set("#sC text:nth-of-type(2)", { opacity: 0 }, 0).set("#sC text:nth-of-type(2)", { opacity: 1 }, 6.95);
tl.from("#cArr", { opacity: 0, y: -20, duration: 0.25 }, 6.7);
tl.fromTo("#cFH", { y: 300, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: "power3.in" }, 6.95);
shake("#sC .cam", 7.0, 12);

// D 7.8-10.7
bump("#dL", 7.95); bump("#dR", 8.1);
tl.from("#dBall", { y: -240, opacity: 0, duration: 0.3, ease: "power2.in" }, 8.55);
tl.to("#dBall", { x: 80, y: 280, rotation: 200, duration: 0.3, ease: "power1.out" }, 8.9);
tl.fromTo("#dX1", { scale: 1.8, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.16, ease: "power3.in" }, 9.2);
tl.fromTo("#dX2", { scale: 1.8, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.16, ease: "power3.in" }, 9.95);

// E 10.7-12.3
tl.fromTo("#eT1", { x: -1200 }, { x: 0, duration: 0.35, ease: "power2.out" }, 10.75).fromTo("#eT2", { x: 1200 }, { x: 0, duration: 0.35, ease: "power2.out" }, 10.85);
stampIn("#eSt", 11.45, -6);
shake("#sE .cam", 11.45, 14);

// F 12.3-16.3
bump("#fT", 12.4); tl.from("#fRing", { scale: 2, opacity: 0, transformOrigin: "540px 930px", duration: 0.25, ease: "power3.in" }, 13.0);
tl.to(FAfs("f").map((s) => s + " .fc").join(","), { attr: { fill: "#9AD0EC" }, duration: 0.3 }, 14.5);
bump("#fFz", 14.7);
shake("#sF .cam", 14.9, 8);
tl.to(FAfs("f").slice(0, 3).join(","), { x: 12, duration: 0.05, yoyo: true, repeat: 3 }, 16.0);

// G 16.3-21.9
bump("#gT1", 17.6);
tl.from("#gPath", { opacity: 0, duration: 0.25 }, 18.2);
tl.fromTo("#gPath circle", { y: -250 }, { y: 0, duration: 0.5, ease: "power1.in" }, 18.4);
bump("#gT2", 20.0);
push("sG", 16.3, 5.6, 1, 1.05);

// H 21.9-28.6
tl.set("#hT2,#hT3", { opacity: 0 }, 0);
tl.from("#hT", { scale: 0.9, opacity: 0, y: 24, duration: 0.4, ease: SPRING, transformOrigin: "50% 50%" }, 22.0);
tl.to("#hS", { y: -258, duration: 0.7, ease: "power2.inOut" }, 22.9).to("#hN", { x: -40, y: 258, duration: 0.7, ease: "power2.inOut" }, 22.9);
tl.to("#hT", { opacity: 0, duration: 0.1 }, 24.0).to("#hT2", { opacity: 1, duration: 0.1 }, 24.0);
tl.fromTo("#hN circle", { attr: { fill: C.paper } }, { attr: { fill: C.gold }, duration: 0.2 }, 24.4);
tl.to("#hT2", { opacity: 0, duration: 0.1 }, 26.0).to("#hT3", { opacity: 1, duration: 0.1 }, 26.0);
FA.forEach((q, i) => tl.to(`#hf${i}`, { x: FB[i][0] - q[0], y: FB[i][1] - q[1], duration: 0.9, ease: "power2.inOut" }, 26.3 + i * 0.03));

// I 28.6-33.5
tl.from("#iBall", { opacity: 0, duration: 0.1 }, 28.7);
tl.to("#iBall", { x: 320, y: 760, duration: 0.7, ease: "power1.in" }, 29.2);
tl.from("#iPath", { opacity: 0, duration: 0.3 }, 29.3);
bump("#iT1", 29.8); tl.from("#iLand", { scale: 2, opacity: 0, transformOrigin: "860px 1180px", duration: 0.25, ease: "power3.in" }, 30.4);
bump("#iT2", 30.7); tl.from("#iNo", { opacity: 0, duration: 0.2 }, 31.4);
shake("#sI .cam", 31.7, 8);

// J 33.5-36.6
tl.from("#jB", { scale: 0.92, opacity: 0, y: 40, duration: 0.4, ease: SPRING, transformOrigin: "540px 700px" }, 33.6);
["#jP1", "#jP2", "#jP3", "#jK"].forEach((s, i) => tl.from(s, { y: -300, opacity: 0, duration: 0.35, ease: SPRING }, 34.0 + i * 0.25));
tl.to("#jP1", { x: 130, y: -130, duration: 0.5, ease: "power2.inOut" }, 35.4);
tl.to("#jP3", { x: 130, duration: 0.5, ease: "power2.inOut" }, 35.7);
push("sJ", 33.5, 3.1, 1, 1.04);

// K 36.6-40.67
bump("#kT", 36.7); bump("#kA", 37.5); bump("#kB", 38.4);
tl.from("#kOr", { scale: 0, duration: 0.3, ease: SPRING, transformOrigin: "540px 760px" }, 38.2);
tl.from("#kQ", { scale: 0.5, opacity: 0, duration: 0.3, ease: SPRING, transformOrigin: "540px 1135px" }, 40.0);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
