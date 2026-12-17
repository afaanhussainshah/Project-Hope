// ---------- Before and After Gilchrist: timeline (assets/voiceover.mp3, 33.57s; word times from assets/transcript.json) ----------
["dK", "gK"].forEach((id) => prep(id, { m: id === "gK" ? "smile" : "flat" }));
gsap.set(["[id$='c0']", "[id$='c1']", "[id$='c2']", "[id$='c3']", "[id$='c4']"], { transformBox: "fill-box", transformOrigin: "50% 100%" });
const grow = (sel, t, d = 0.45) => tl.fromTo(sel, { scaleY: 0.001 }, { scaleY: 1, duration: d, ease: "power2.out" }, t);
const num = (sel, t) => pop(sel, t, { y: 14, s: 0.85, d: 0.3 });
const hold = (p, i) => {}; // earlier columns simply stay static in later scenes

gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[5.2, 1], [9.6, -1], [18.5, 1], [22.3, -1], [26.7, 1], [30.9, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A 0-5.2: 1980s
pop("#aT", 3.0, { y: 14 });
tl.fromTo("#ac0", { scaleY: 1 }, { scaleY: 1.05, duration: 0.15, yoyo: true, repeat: 1 }, 3.4);
// B 5.2-9.6: 1990s
pop("#bH", 5.28, { y: -30 });
grow("#bc1", 7.7); num("#bv1", 8.2); pop("#bl1", 7.7, { y: 10 }); pop("#bT", 6.0, { y: 14 });
// C 9.6-18.5: Gilchrist
pop("#cH", 9.68, { y: -30 });
grow("#cc2", 10.5, 0.6); pop("#cl2", 10.5, { y: 10 }); num("#cv2", 12.6);
shake("#sC .cam", 12.7, 8);
pop("#cK1", 13.8, { y: 40 }); pop("#cK2", 16.6, { y: 40 });
// D 18.5-22.3
pop("#dH", 18.6, { y: -30 }); pop("#dP", 18.7, { y: 60, d: 0.45 });
face("dK", 18.8, { brow: [-10, 10, -6], m: "flat", look: [10, 8] });
pop("#dB", 19.6, { y: 50 }); tl.fromTo("#dB path", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 20.8);
stampIn("#dS", 21.1, -8);
alive("dK", 18.5, 22.3); push("sD", 18.5, 3.8, 1, 1.04);
// E 22.3-26.7
pop("#eH", 22.4, { y: -30 });
grow("#ec3", 22.5); num("#ev3", 22.9); pop("#el3", 22.5, { y: 10 });
grow("#ec4", 24.4); pop("#el4", 24.4, { y: 10 }); num("#ev4", 25.6);
pop("#eT", 23.0, { y: 14 });
// F 26.7-30.9
pop("#fH", 26.8, { y: -30 });
tl.fromTo("#fL", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 27.6);
tl.to("#fc2", { scaleY: 1.04, duration: 0.15, ease: "power2.out", yoyo: true, repeat: 3 }, 29.4);
shake("#sF .cam", 29.9, 10);
stampIn("#fG", 30.0, -4);
// G 30.9-33.57
pop("#gH", 31.0, { y: -30 }); pop("#gP", 31.05, { y: 60, d: 0.45 });
face("gK", 31.1, { brow: [-6, 6, -8], look: [0, -10] });
stampIn("#gQ", 32.0, -4);
alive("gK", 30.9, 33.57); push("sG", 30.9, 2.67, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
