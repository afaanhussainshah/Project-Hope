// ---------- timeline: cut to assets/voiceover.mp3 (35.4s, word timings from transcription) ----------
[["surA", "smile"], ["gunB", "smile"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#qm,#ey,#y44,#qa,#ac,#seal,#yr,#gnm", { transformOrigin: CC });
gsap.set("#chB", { svgOrigin: "90 790" }); gsap.set("#chC", { svgOrigin: "90 868" }); gsap.set("#chE", { svgOrigin: "90 750" }); gsap.set("#chG", { svgOrigin: "90 1255" });

gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

gsap.set("#wipe", { x: -1700 });
[[3.5, 1], [10.8, -1], [19.2, 1], [22.7, -1], [29.1, 1], [33.2, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A 0-3.5
face("surA", 0, { look: [10, -8], brow: [-6, 6, -8], eye: 1.03 }, 0.01);
idle("surA", 0, 3.5, 5); blink("surA", 1.1);
pop("#stA2", 0.3, { y: 40 });
stampIn("#qm", 2.64, 10); shake("#sA .cam", 2.64, 10);
face("surA", 2.64, { look: [-20, 12], brow: [10, -4, -4], m: "smirk" }, 0.1);
push("sA", 0, 3.5, 1, 1.05, "50% 50%");

// B1 3.5-7.5
pop("#yr", 3.6, { y: -50, d: 0.45 });
face("gunB", 3.6, { look: [-10, -6], brow: [-6, 6, -6] }, 0.01);
idle("gunB", 3.5, 7.5, 5); blink("gunB", 5.0);
pop("#gnm", 5.0, { y: 40, d: 0.42 });
face("gunB", 6.6, { m: "grin", look: [0, 0], brow: [8, -8, -8] }, 0.1);
zoomPunch("sB1", 5.44, 1.06);
push("sB1", 3.5, 4.0, 1, 1.04);

// B2 7.5-10.8
tl.fromTo("#chB", { scaleX: 0.001 }, { scaleX: 1, duration: 1.0, ease: "steps(24)" }, 7.6);
pop("#d66", 8.0, { y: 24, d: 0.4 });
pop("#d100", 9.6, { y: -24, d: 0.4 });
zoomPunch("sB2", 9.6, 1.06);
push("sB2", 7.5, 3.3, 1, 1.04);

// C 10.8-15.4
pop("#map", 10.9, { y: -40, d: 0.45 });
tl.fromTo("#chC", { scaleX: 0.001 }, { scaleX: 1, duration: 0.8, ease: "steps(20)" }, 12.0);
gsap.utils.toArray("#sC .cb10").forEach((el, i) => tl.from(el, { y: -80, opacity: 0, duration: 0.2, ease: SPRING }, 13.44 + i * 0.1));
pop("#fur", 14.6, { y: 20, d: 0.4 });
push("sC", 10.8, 4.6, 1, 1.04);

// D 15.4-19.2
tl.fromTo("#acre", { scaleX: 0.001 }, { scaleX: 1, duration: 0.6, ease: "steps(14)", svgOrigin: "110 743" }, 15.6);
pop("#dc", 16.5, { d: 0.35 }); pop("#dcl", 16.6, { y: 24, d: 0.4 });
pop("#dw", 17.9, { y: -24, d: 0.4 });
stampIn("#ac", 18.5, -6); shake("#sD .cam", 18.5, 12);
push("sD", 15.4, 3.8, 1, 1.04);

// E 19.2-22.7
tl.fromTo("#chE", { scaleX: 0.001 }, { scaleX: 1, duration: 0.9, ease: "steps(22)" }, 19.84);
tl.fromTo("#chE", { y: -140 }, { y: 0, duration: 0.9, ease: "power2.in" }, 19.84);
stampIn("#ey", 21.44, -5); shake("#sE .cam", 21.44, 14);
push("sE", 19.2, 3.5, 1, 1.04);

// F1 22.7-26.8
pop("#doc", 22.85, { y: -50, d: 0.45 });
stampIn("#y44", 25.52, -8); shake("#sF1 .cam", 25.52, 12);
pop("#seal", 25.8, { d: 0.3 });
push("sF1", 22.7, 4.1, 1, 1.04);

// F2 26.8-29.1
pop("#f2d", 28.3, { y: 20, d: 0.4 });
zoomPunch("sF2", 28.3, 1.06);
push("sF2", 26.8, 2.3, 1, 1.04);

// G 29.1-33.2
pop("#globe", 29.2, { y: -40, d: 0.45 });
gsap.utils.toArray("#sG .pn").forEach((el, i) => tl.from(el, { scale: 0, opacity: 0, duration: 0.2, ease: SPRING, transformOrigin: CC }, 29.9 + i * 0.2));
tl.fromTo("#chG", { scaleX: 0.001 }, { scaleX: 1, duration: 0.8, ease: "steps(20)" }, 31.84);
zoomPunch("sG", 32.64, 1.06);
push("sG", 29.1, 4.1, 1, 1.04);

// H 33.2-35.4
pop("#qb", 33.3, { y: 50, d: 0.45 });
stampIn("#qa", 33.8, -4); shake("#sH .cam", 33.8, 12);
push("sH", 33.2, 2.8, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
