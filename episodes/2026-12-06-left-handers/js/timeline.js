// ---------- timeline: cut to assets/voiceover.mp3 (36.05s) ----------
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[2.9, 1], [7.4, -1], [13.2, 1], [17.1, -1], [21.8, 1], [24.2, -1], [29.4, 1], [33.2, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));
pop("#series", 0.1, { y: -20, d: 0.4 });

// A 1 in 10
pop("#sA text", 0.15, { y: 30 });
for (let i = 0; i < 10; i++) if (i !== 7) pop("#pA" + i, 0.4 + i * 0.1, { y: 40, d: 0.3, origin: "50% 100%" });
pop("#pA7", 2.0, { y: 40, d: 0.3, origin: "50% 100%" });
pop("#lblA", 2.15, { y: 30 });
zoomPunch("sA", 2.0, 1.06);
push("sA", 0, 2.9, 1, 1.04);
// B 1 in 6
pop("#sB text", 3.0, { y: 30 });
for (let i = 0; i < 6; i++) if (i !== 4) pop("#pB" + i, 3.3 + i * 0.12, { y: 40, d: 0.3, origin: "50% 100%" });
pop("#pB4", 6.55, { y: 40, d: 0.3, origin: "50% 100%" });
zoomPunch("sB", 6.55, 1.07);
push("sB", 2.9, 4.5, 1, 1.04);
// C top 50
pop("#sC text", 7.5, { y: 30 });
gsap.set(".dC", { transformOrigin: CC });
tl.from(".dC", { scale: 0, opacity: 0, duration: 0.2, stagger: 0.03, ease: SPRING }, 8.7);
tl.to(".dL", { fill: C.stamp, scale: 1.12, duration: 0.18, stagger: 0.07, ease: SPRING }, 11.5);
gsap.set("#pctC", { transformOrigin: CC });
stampIn("#pctC", 12.4, 0);
shake("#sC .cam", 12.4, 10);
push("sC", 7.4, 5.8, 1, 1.03);
// D1 practise
pop("#sD1 text", 13.3, { y: 30 });
pop("#bwD", 13.5, { y: 40, origin: "50% 100%" });
["rD0", "rD1", "rD2"].forEach((id, i) => pop("#" + id, 14.4 + i * 0.2, { y: 40, d: 0.3, origin: "50% 100%" }));
pop("#bD", 15.6, { y: 30 });
tl.fromTo("#ballD", { x: 0, y: 0 }, { x: 440, y: 0, duration: 0.5, ease: "power1.in", repeat: 3, repeatDelay: 0.15 }, 15.2);
push("sD1", 13.2, 3.9, 1, 1.04);
// D2 lines
pop("#rtD", 17.2, { y: 40 });
tl.fromTo("#lnR", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, 17.8);
pop("#rtDw", 18.7, { y: 20 });
pop("#lfD", 19.6, { y: 40 });
tl.fromTo("#lnL", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, 20.1);
pop("#lfDw", 20.9, { y: 20 });
shake("#sD2 .cam", 20.9, 10);
// E rarity
pop("#pE", 21.9, { y: 50, origin: "50% 100%" });
pop("#plE", 22.7, { y: 40 });
zoomPunch("sE", 23.1, 1.07);
push("sE", 21.8, 2.4, 1, 1.04);
// F twist
pop("#sF text", 24.3, { y: 30 });
pop("#pF", 24.8, { y: 50, origin: "50% 100%" });
pop("#bF1", 26.2, { y: 40 });
pop("#bF2", 27.5, { y: 40 });
push("sF", 24.2, 5.2, 1, 1.04);
// G Ganguly
pop("#nmG", 29.5, { y: -30 });
pop("#pG", 29.8, { y: 50, origin: "50% 100%" });
pop("#bG1", 30.8, { y: 40 });
pop("#bG2", 31.75, { y: 40 });
shake("#sG .cam", 31.75, 10);
push("sG", 29.4, 3.8, 1, 1.04);
// H question
pop("#sH > .cam text", 33.3, { y: 30 });
pop("#hL", 33.4, { y: 40, origin: "50% 100%" });
pop("#hR", 33.9, { y: 40, origin: "50% 100%" });
push("sH", 33.2, 2.85, 1, 1.04);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
