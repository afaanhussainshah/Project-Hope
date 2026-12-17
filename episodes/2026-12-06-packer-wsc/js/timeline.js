// ---------- timeline: cut to assets/voiceover.mp3 (46.45s, word timings from transcription) ----------
[["brdB", "frown"], ["pakB", "grin"], ["packC", "smirk"], ["brdD", "flat"], ["packE", "smirk"], ["e1", "smile"], ["e2", "smile"], ["e3", "smile"], ["e4", "smile"], ["e5", "smile"],
 ["plG", "frown"], ["kw1", "smile"], ["kw2", "smile"], ["kw3", "smile"], ["kc1", "grin"], ["kc2", "grin"], ["kc3", "grin"], ["brdJ", "frown"], ["packJ", "smirk"],
 ["packK", "grin"], ["pl1", "grin"], ["pl2", "grin"], ["pl3", "grin"], ["packM", "smirk"]].forEach(([id, m]) => prep(id, { m }));
gsap.set(".lamp", { transformOrigin: CC });
gsap.set("#starB .st,#wscStamp,#noS,#signed,#gaveS,#bigWhite,#lock", { transformOrigin: CC });
gsap.set("#kcg1,#kcg2,#kcg3", { opacity: 0, transformOrigin: "50% 100%" });

// ---- captions ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// ---- card swipes (kraft panel, 0.36s) ----
gsap.set("#wipe", { x: -1700 });
[[6.9, 1], [13.4, -1], [19.1, 1], [25.3, -1], [30.5, 1], [36.0, -1], [40.9, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-3.8  TV: kits, white ball, lights
pop("#tvA", 0.02, { y: 60, d: 0.5 });
tl.to("#k1 .kit", { fill: C.gold, duration: 0.2 }, 0.45);
tl.to("#k2 .kit", { fill: C.blue, duration: 0.2 }, 0.6);
tl.to("#k3 .kit", { fill: C.stamp, duration: 0.2 }, 0.75);
["#k1", "#k2", "#k3"].forEach((s, i) => tl.fromTo(s, { y: "+=0" }, { y: "-=14", duration: 0.14, yoyo: true, repeat: 1, ease: "power1.out" }, 0.45 + i * 0.15));
tl.fromTo("#wBall", { scale: 0, transformOrigin: CC }, { scale: 1, duration: 0.3, ease: SPRING }, 1.25);
tl.to("#wBall", { x: 140, y: 60, duration: 0.7, ease: "power1.inOut" }, 1.7);
tl.set(".lamp", { fill: "#7C8790" }, 0);
tl.to("#tvLamps .lamp", { fill: "#FFE98A", duration: 0.12, stagger: 0.12 }, 2.5);
zoomPunch("sA", 2.6, 1.07);
push("sA", 0, 3.8, 1, 1.05, "50% 55%");

// ===== B 3.8-6.9  tug of war
face("brdB", 3.85, { brow: [-14, 14, -4], m: "wide" });
face("pakB", 3.85, { brow: [-12, 12, -4], m: "wide" });
[0, 1, 2, 3, 4].forEach((i) => {
  tl.to("#tvB", { x: i % 2 ? 60 : -60, duration: 0.2, ease: "power1.inOut" }, 4.0 + i * 0.4);
  tl.to("#brdB", { x: i % 2 ? 24 : -8, duration: 0.2, ease: "power1.inOut" }, 4.0 + i * 0.4);
  tl.to("#pakB", { x: i % 2 ? 8 : -24, duration: 0.2, ease: "power1.inOut" }, 4.0 + i * 0.4);
});
tl.fromTo("#starB", { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 0.22, ease: SPRING }, 5.3);
tl.to("#starB", { opacity: 0, duration: 0.2 }, 5.9);
pop("#rightsTag", 5.7, { y: 50, d: 0.4 });
shake("#sB .cam", 5.3, 12);
idle("brdB", 3.8, 6.9, 4);
push("sB", 3.8, 3.1, 1, 1.05);

// ===== C 6.9-11.8  Packer, TV owner
pop("#nameC", 7.0, { y: -50, d: 0.45 });
pop("#packC", 7.15, { y: 40, origin: "50% 100%" });
face("packC", 8.5, { brow: [0, -8, -4], m: "smirk", head: [-3, 0] });
pop("#tvC", 9.5, { y: 60, s: 0.8, d: 0.45 });
face("packC", 9.9, { look: [18, 4], lid: 0.2, brow: [0, -10, -6], head: [3, 0] });
face("packC", 10.8, { look: [0, 0], lid: 0.3, m: "grin" });
blink("packC", 8.0);
idle("packC", 6.9, 11.8, 5);
push("sC", 6.9, 4.9, 1, 1.04);

// ===== D 11.8-13.4  the board says no
pop("#brdD", 11.85, { y: 40, origin: "50% 100%" });
face("brdD", 11.9, { brow: [10, -10, 4], lid: 0.35 });
pop("#bubD", 12.45, { y: 20, d: 0.3 });
face("brdD", 12.8, { m: "frown", head: [-4, 0], brow: [14, -14, 2] });
stampIn("#noS", 12.95, -10);
shake("#sD .cam", 12.95, 10);

// ===== E 13.4-19.1  1977, secret signings
pop("#cal", 13.5, { y: -50, d: 0.45 });
pop("#packE", 13.6, { y: 40, origin: "50% 100%" });
face("packE", 15.7, { look: [20, 0], lid: 0.45, brow: [0, -10, -4], m: "smirk" });
face("packE", 17.0, { look: [30, 0], lid: 0.2, head: [3, 0] });
["#e1", "#e2", "#e3", "#e4", "#e5"].forEach((s, i) => pop(s, 16.4 + i * 0.4, { y: 40, d: 0.36, origin: "50% 100%" }));
stampIn("#signed", 18.3, -8);
shake("#sE .cam", 18.3, 9);
blink("packE", 16.0);
idle("packE", 13.4, 19.1, 4);
push("sE", 13.4, 5.7, 1, 1.04);

// ===== F 19.1-23.4  World Series Cricket
pop("#wscCard", 19.3, { y: 70, s: 0.88, d: 0.5 });
tl.fromTo("#wscCard", { rotation: 0 }, { rotation: -1.5, duration: 0.6, ease: "sine.inOut", transformOrigin: CC }, 21.6);
stampIn("#wscStamp", 22.7, -9);
shake("#sF .cam", 22.7, 10);
zoomPunch("sF", 21.6, 1.07);
push("sF", 19.1, 4.3, 1, 1.04);

// ===== G 23.4-25.3  locked out
pop("#plG", 23.5, { y: 40, origin: "50% 100%" });
face("plG", 23.6, { brow: [12, -12, 2], m: "frown" });
pop("#lock", 23.8, { y: -60, s: 0.7, d: 0.4 });
pop("#noEntry", 24.2, { y: -40, d: 0.4 });
tl.to("#lock", { rotation: 6, duration: 0.1, yoyo: true, repeat: 3, transformOrigin: "50% 20%" }, 24.5);
shake("#sG .cam", 24.3, 9);
push("sG", 23.4, 1.9, 1, 1.05);

// ===== H1 25.3-27.1  football stadium
pop("#ftSign", 25.5, { y: 50, d: 0.4 });
push("sH1", 25.3, 1.8, 1, 1.06);

// ===== H2 27.1-29.2  greenhouse
pop("#gh", 27.2, { y: 60, s: 0.88, d: 0.5 });
pop("#tag2", 27.9, { y: 40, d: 0.4 });
push("sH2", 27.1, 2.1, 1, 1.05);

// ===== H3 29.2-30.5  drop
tl.fromTo("#slab", { y: -700 }, { y: 0, duration: 0.55, ease: "power2.in" }, 29.35);
tl.fromTo("#slab", { scaleY: 1, transformOrigin: "50% 100%" }, { scaleY: 0.95, duration: 0.08, yoyo: true, repeat: 1 }, 29.9);
tl.fromTo("#dust .pf", { opacity: 0.95, scale: 0.4, y: 0, transformOrigin: CC }, { opacity: 0, scale: 1.6, y: -40, duration: 0.5, stagger: 0.03, ease: "power1.out" }, 29.9);
shake("#sH3 .cam", 29.9, 14);

// ===== I1 30.5-33.3  night cricket + white ball
tl.set("#lt1 .lamp,#lt2 .lamp", { fill: "#7C8790" }, 0);
tl.to("#lt1 .lamp", { fill: "#FFE98A", duration: 0.1, stagger: 0.1 }, 30.7);
tl.to("#lt2 .lamp", { fill: "#FFE98A", duration: 0.1, stagger: 0.1 }, 31.0);
gsap.utils.toArray("#sI1 .tw").forEach((el, i) => tl.fromTo(el, { scale: 0.8, opacity: 0.6, transformOrigin: CC }, { scale: 1.1, opacity: 1, duration: 0.4, yoyo: true, repeat: 3, ease: "sine.inOut" }, 30.6 + i * 0.1));
pop("#bigBall", 31.4, { y: -40, d: 0.4 });
tl.fromTo("#bigWhite", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.22, ease: SPRING }, 32.4);
tl.fromTo("#bigBall", { rotation: 0 }, { rotation: -40, duration: 0.3, transformOrigin: "50% 40%" }, 32.3);
zoomPunch("sI1", 32.4, 1.07);
push("sI1", 30.5, 2.8, 1, 1.04);

// ===== I2 33.3-34.5  coloured clothing
["#kw1", "#kw2", "#kw3"].forEach((s, i) => pop(s, 33.35 + i * 0.05, { y: 30, d: 0.3, origin: "50% 100%" }));
[1, 2, 3].forEach((n, i) => {
  tl.to("#kcg" + n, { opacity: 1, duration: 0.01 }, 33.55 + i * 0.22);
  tl.fromTo("#kcg" + n, { scale: 0.92 }, { scale: 1, duration: 0.3, ease: SPRING }, 33.55 + i * 0.22);
});
push("sI2", 33.3, 1.2, 1, 1.04);

// ===== I3 34.5-36.0  more cameras
pop("#cam1", 34.55, { y: 50, d: 0.35, origin: "50% 100%" });
pop("#cam2", 34.85, { y: 50, d: 0.35, origin: "50% 100%" });
pop("#cam3", 35.15, { y: 50, d: 0.35, origin: "50% 100%" });
shake("#sI3 .cam", 35.2, 8);

// ===== J 36.0-39.0  1979
pop("#brdJ", 36.05, { y: 40, origin: "50% 100%" });
pop("#packJ", 36.15, { y: 40, origin: "50% 100%" });
pop("#dealJ", 36.4, { y: -50, d: 0.45 });
face("brdJ", 37.7, { brow: [8, -8, 2], lid: 0.4, m: "flat", head: [4, 0] });
stampIn("#gaveS", 38.0, -8);
shake("#sJ .cam", 38.0, 10);
face("packJ", 38.3, { m: "grin", look: [-14, 0], head: [-3, 0] });
idle("packJ", 36.0, 39.0, 4);
push("sJ", 36.0, 3.0, 1, 1.04);

// ===== K 39.0-40.9  rights won
pop("#rightsK", 39.1, { y: -50, d: 0.45 });
pop("#packK", 39.15, { y: 40, origin: "50% 100%" });
pop("#tvK", 39.7, { y: 60, s: 0.8, d: 0.4 });
face("packK", 40.1, { brow: [-8, 8, -8], eye: 1.05 });
zoomPunch("sK", 40.1, 1.07);
idle("packK", 39.0, 40.9, 5);

// ===== L 40.9-44.2  IPL night game
tl.set("#lt3 .lamp,#lt4 .lamp", { fill: "#7C8790" }, 0);
tl.to("#lt3 .lamp,#lt4 .lamp", { fill: "#FFE98A", duration: 0.1, stagger: 0.07 }, 41.0);
pop("#ipl", 41.1, { y: -50, d: 0.45 });
["#pl1", "#pl2", "#pl3"].forEach((s, i) => pop(s, 41.6 + i * 0.15, { y: 30, d: 0.35, origin: "50% 100%" }));
pop("#since", 43.1, { y: 40, d: 0.4 });
push("sL", 40.9, 3.3, 1, 1.04);

// ===== M 44.2-46.45  the question
pop("#packM", 44.25, { y: 40, origin: "50% 100%" });
pop("#qm", 44.5, { y: 40, s: 0.6, d: 0.45 });
pop("#goodC", 44.6, { y: 40, d: 0.35 });
pop("#badC", 44.8, { y: 40, d: 0.35 });
face("packM", 45.6, { brow: [-10, 10, -10], look: [0, -8], head: [3, 0] });
blink("packM", 45.0);
idle("packM", 44.2, 46.45, 5);
push("sM", 44.2, 2.25, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
