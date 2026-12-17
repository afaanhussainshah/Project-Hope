// ---------- timeline: cut to assets/voiceover.mp3 (42.6s, word timings from transcription) ----------
[["barA", "smirk"], ["barA2", "smirk"], ["barB", "smile"], ["barC", "smirk"], ["barD", "frown"], ["barE1", "smile"], ["barE2", "flat"], ["barF", "o"],
 ["barH1", "smile"], ["barI1", "flat"], ["barI2", "frown"], ["barJ1", "grin"], ["barJ2", "smirk"], ["barK", "smirk"]].forEach(([id, m]) => prep(id, { m }));
armPrep("bAarm", -70, 130); armPrep("bKarm", -70, 130);
gsap.set(".dr", { strokeDashoffset: 1, strokeDasharray: 1 });
gsap.set("#stE,#stF,#stI1,#stJ,#bail1,#bail2,#gball,#tick,#needle", { transformOrigin: CC });
gsap.set("#needle", { svgOrigin: "540 900", rotation: -75 });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes
gsap.set("#wipe", { x: -1700 });
[[2.64, 1], [5.04, -1], [8.04, 1], [12.8, -1], [15.2, 1], [19.36, -1], [21.12, 1], [26.56, -1], [32.0, 1], [35.76, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

const hIn = (id, t) => pop("#" + id, t, { y: 40, origin: "50% 100%" });
const calm = (id, t0, t1, a = 4) => { idle(id, t0, t1, a); autoBlink(id, t0, t1); };

// A1 0-2.64
face("barA", 0, { look: [10, -4], lid: 0.25, brow: [0, -8, -4] }, 0.01);
zoomPunch("sA1", 1.3, 1.07); push("sA1", 0, 2.64, 1, 1.05, "50% 55%"); calm("barA", 0, 2.64);
tl.to("#bAarm", { rotation: -8, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0.1);
tl.fromTo("#cA1", { rotation: -1.5 }, { rotation: 1, duration: 2.6, ease: "none", transformOrigin: CC }, 0);

// A2 2.64-5.04
pop("#cA2", 2.72, { y: -40 }); hIn("barA2", 2.85);
tl.fromTo("#xA line", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power3.in", stagger: 0.15, transformOrigin: CC }, 4.05);
shake("#sA2 .cam", 4.05, 10);
face("barA2", 3.3, { look: [-18, 4], lid: 0.3, m: "smirk" }); face("barA2", 4.3, { head: [-7, 0], look: [20, 0], m: "flat", brow: [6, -6, 0] });
calm("barA2", 2.64, 5.04); push("sA2", 2.64, 2.4, 1, 1.04);

// B 5.04-8.04
pop("#cB", 5.08, { y: -50, d: 0.45 }); hIn("barB", 5.4); pop("#tgB", 6.4, { y: 30 });
face("barB", 5.5, { look: [0, -4], brow: [0, -6, -4], head: [3, 0] });
zoomPunch("sB", 5.1, 1.06); calm("barB", 5.04, 8.04); push("sB", 5.04, 3, 1, 1.05);

// C1 8.04-10.94
[["pSw", "lSw", 8.5], ["pCu", "lCu", 9.36], ["pSp", "lSp", 10.16]].forEach(([p, l, t]) => {
  pop("#" + l, t - 0.05, { y: 30 });
  tl.to("#" + p, { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut" }, t);
});
push("sC1", 8.04, 2.9, 1, 1.05);

// C2 10.94-12.8
pop("#sC2 g.cut", 11.0, { y: 30 }); hIn("barC", 11.2);
tl.to("#needle", { rotation: 14, duration: 0.9, ease: "power2.out" }, 11.2);
tl.to("#needle", { rotation: 6, duration: 0.5, ease: "sine.inOut" }, 12.1);
zoomPunch("sC2", 11.2, 1.08); calm("barC", 10.94, 12.8); face("barC", 11.4, { brow: [0, -10, -6], lid: 0.2 });

// D 12.8-15.2
pop("#cD", 12.86, { y: -40 }); hIn("barD", 13.0);
tl.fromTo("#coinD", { y: -420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.in" }, 14.1);
shake("#sD .cam", 14.4, 8);
face("barD", 13.1, { look: [0, 8], lid: 0.3, brow: [-8, 8, -6] }); face("barD", 14.4, { look: [0, 20], lid: 0.45, head: [-3, 6] });
calm("barD", 12.8, 15.2); push("sD", 12.8, 2.4, 1, 1.05);

// E1 15.2-17.0
pop("#cE1", 15.26, { y: -40 }); hIn("barE1", 15.4);
[0, 1, 2, 3, 4].forEach((i) => pop("#cs" + i, 16.2 + i * 0.14, { y: -60, s: 0.85, d: 0.3 }));
face("barE1", 16.2, { m: "grin", brow: [0, -8, -6] }); calm("barE1", 15.2, 17.0); push("sE1", 15.2, 1.8, 1, 1.05);

// E2 17.0-19.36
pop("#cE2", 17.05, { y: -40 });
stampIn("#stE", 18.3, -2); shake("#sE2 .cam", 18.3, 10);
hIn("barE2", 17.4); face("barE2", 18.4, { m: "smirk", brow: [0, -8, -4] }); calm("barE2", 17.0, 19.36); push("sE2", 17.0, 2.36, 1, 1.05);

// F 19.36-21.12
pop("#cF", 19.4, { y: -40 }); hIn("barF", 19.5);
stampIn("#stF", 19.95, -2); shake("#sF .cam", 19.95, 12);
face("barF", 20.4, { m: "grin", brow: [0, -10, -8], eye: 1.04 }); calm("barF", 19.36, 21.12); push("sF", 19.36, 1.76, 1, 1.05);

// G1 21.12-22.88
pop("#cG1", 21.16, { y: 40, s: 0.85, d: 0.4 }); zoomPunch("sG1", 21.2, 1.07); pop("#tgG1", 22.0, { y: 30 }); push("sG1", 21.12, 1.76, 1, 1.05);

// G2 22.88-24.88
pop("#cG2", 22.92, { y: 40, s: 0.85, d: 0.4 }); zoomPunch("sG2", 22.95, 1.07);
gsap.set("#gball", { x: 1000, y: 1180 });
tl.to("#gball", { x: 550, y: 1110, duration: 0.35, ease: "none" }, 23.4);
tl.to("#gball", { x: 380, y: 960, opacity: 0, duration: 0.3, ease: "power1.out" }, 23.75);
tl.to("#bail1", { x: -120, y: -200, rotation: -220, duration: 0.5, ease: "power1.out" }, 23.75);
tl.to("#bail2", { x: 140, y: -230, rotation: 260, duration: 0.5, ease: "power1.out" }, 23.75);
tl.to("#stumps rect:not(#bail1):not(#bail2)", { rotation: 14, duration: 0.2, transformOrigin: "50% 100%", stagger: 0.03 }, 23.78);
shake("#sG2 .cam", 23.75, 10); push("sG2", 22.88, 2, 1, 1.05);

// G3 24.88-26.56
pop("#cG3", 24.92, { y: 40, s: 0.85, d: 0.4 }); zoomPunch("sG3", 24.95, 1.07); pop("#tgG3", 25.9, { y: 30 }); push("sG3", 24.88, 1.68, 1, 1.05);

// H1 26.56-29.04
pop("#cH1", 26.62, { y: -40 }); hIn("barH1", 26.9); pop("#tgH1", 27.84, { y: 30 });
face("barH1", 27.3, { look: [14, -4], brow: [0, -6, -4] }); calm("barH1", 26.56, 29.04); push("sH1", 26.56, 2.5, 1, 1.05);

// H2 29.04-32.0
pop("#cH2", 29.3, { y: 40, s: 0.85, d: 0.4 }); zoomPunch("sH2", 29.5, 1.07);
[0, 1, 2, 3].forEach((i) => pop("#tb" + i, 30.9 + i * 0.2, { y: 40, s: 0.85, d: 0.3 })); push("sH2", 29.04, 2.9, 1, 1.05);

// I1 32.0-33.44
[0, 1, 2, 3, 4].forEach((i) => pop("#sl" + i, i < 4 ? 32.04 + i * 0.06 : 32.86, { y: 30, s: 0.9, d: 0.3 }));
[0, 1, 2, 3].forEach((i) => tl.to("#tk" + i, { strokeDashoffset: 0, duration: 0.22, ease: "power2.out" }, 32.25 + i * 0.12));
stampIn("#stI1", 33.1, -8); shake("#sI1 .cam", 33.1, 12);
hIn("barI1", 32.1); calm("barI1", 32.0, 33.44); push("sI1", 32.0, 1.44, 1, 1.04);

// I2 33.44-35.76
pop("#tgI2", 33.5, { y: 20 }); hIn("barI2", 33.55);
pop("#bubI1", 34.1, { y: 30 }); pop("#bubI2", 34.9, { y: 30 });
face("barI2", 34.2, { look: [10, -4], brow: [-8, 8, -6], m: "frown" });
tl.to("#barI2 .headg", { rotation: -6, duration: 0.1 }, 35.0).to("#barI2 .headg", { rotation: 6, duration: 0.14 }, 35.1).to("#barI2 .headg", { rotation: 0, duration: 0.14 }, 35.24);
calm("barI2", 33.44, 35.76); push("sI2", 33.44, 2.3, 1, 1.05);

// J1 35.76-37.76
pop("#cJ1", 35.82, { y: -40 }); hIn("barJ1", 36.0);
pop("#spJ1", 37.1, { y: 0, s: 0.3, d: 0.3 }); pop("#spJ2", 37.25, { y: 0, s: 0.3, d: 0.3 });
face("barJ1", 36.1, { brow: [0, -10, -8], lid: 0.2 }); calm("barJ1", 35.76, 37.76); push("sJ1", 35.76, 2, 1, 1.05);

// J2 37.76-39.92
pop("#cJ2", 37.98, { y: -40 }); hIn("barJ2", 38.1);
stampIn("#stJ", 38.85, -2); shake("#sJ2 .cam", 38.85, 12);
face("barJ2", 38.9, { m: "grin", brow: [0, -10, -8] }); calm("barJ2", 37.76, 39.92); push("sJ2", 37.76, 2.16, 1, 1.05);

// K 39.92-42.6 (matches A1)
face("barK", 39.92, { look: [10, -4], lid: 0.25, brow: [0, -8, -4] }, 0.01);
zoomPunch("sK", 41.0, 1.07); calm("barK", 39.92, 42.6);
tl.to("#bKarm", { rotation: -8, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3 }, 40.0);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
