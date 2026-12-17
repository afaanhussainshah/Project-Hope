// ---------- timeline: cut to assets/voiceover.mp3 (35.63s) ----------
[["capB", "flat"], ["batF", "smile"], ["capN", "flat"]].forEach(([id, m]) => prep(id, { m }));
gsap.set(".qm,.aSp,.tr,.jd,.coin,#ePost,#mChips,#mX,#lWk,#bB,#dQ,#fHeart", { transformOrigin: CC, opacity: 0 });
gsap.set("#eBall", { x: 420, y: 955 });
gsap.set("#hBall", { x: 110, y: 1100 });
gsap.set("#iBall", { x: 540, y: 420 });
gsap.set("#jBall", { x: 100, y: 1100 });
gsap.set("#lBall", { x: 260, y: 640 });
gsap.set("#aBall", { y: 220 });
gsap.set("#eBat", { svgOrigin: "250 1100", rotation: -60 });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[3.7, 1], [5.68, -1], [11.84, 1], [17.26, -1], [23.68, 1], [29.44, -1], [32.5, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A 0-3.7
pop("#aTag", 0.05, { y: -20 }); pop("#aBoard", 0.1, { y: 40 }); pop("#aBox", 0.5, { y: 50 });
tl.to("#aBall", { y: 0, duration: 0.5, ease: "back.out(1.4)" }, 2.5);
tl.to(".aSp", { opacity: 1, scale: 1.1, duration: 0.2, stagger: 0.1 }, 2.9);
tl.to(".aSp", { rotation: 45, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: 1 }, 3.0);
zoomPunch("sA", 2.56, 1.06); push("sA", 0, 3.7, 1, 1.04);

// B 3.7-5.68
face("capB", 3.7, { look: [0, 0], brow: [8, -8, -4], m: "flat" }, 0.01);
tl.to("#capB .headg", { rotation: -8, duration: 0.12 }, 4.55).to("#capB .headg", { rotation: 8, duration: 0.16 }, 4.67).to("#capB .headg", { rotation: -6, duration: 0.16 }, 4.83).to("#capB .headg", { rotation: 0, duration: 0.14 }, 4.99);
pop("#bB", 5.1, { y: 20, s: 0.9, origin: "50% 100%" }); face("capB", 5.1, { m: "frown", brow: [-12, 12, -8] });
idle("capB", 3.7, 5.68, 4); blink("capB", 4.2); push("sB", 3.7, 1.98, 1, 1.05);

// C 5.68-10.28
pop("#cBall", 5.75, { y: 40, d: 0.45 });
[["#fc1", 6.88], ["#fc2", 7.68], ["#fc3", 8.76], ["#fc4", 9.44]].forEach(([s, t]) => { pop(s, t - 0.1, { y: 60, s: 0.85, d: 0.38 }); zoomPunch("sC", t, 1.04); });

// D 10.28-11.84
pop("#dTick", 10.32, { y: 40, s: 0.6, d: 0.4 });
tl.to("#dQ", { opacity: 1, scale: 1, duration: 0.2, ease: SPRING }, 11.36); tl.from("#dQ", { scale: 0.3, duration: 0.2 }, 11.36);

// E 11.84-15.26
stampIn("#eHard", 12.72, -8); shake("#sE .cam", 12.72, 12);
tl.to("#ePre", { opacity: 0, duration: 0.12 }, 13.4);
tl.set("#ePost", { opacity: 1 }, 13.44);
tl.to("#eBat", { rotation: 55, duration: 0.2, ease: "power3.in" }, 14.05);
tl.to("#eBall", { x: 860, y: 480, scale: 0.7, duration: 0.55, ease: "power2.out" }, 14.25);
tl.to(".tr", { opacity: 0.9, duration: 0.1, stagger: 0.06 }, 14.3);
pop("#eFour", 14.7, { y: 20, s: 0.7 }); shake("#sE .cam", 14.25, 10);

// F 15.26-17.26
pop("#fChip", 15.3, { y: -20 });
face("batF", 15.3, { look: [0, 0], brow: [0, 0, 0], m: "smile" }, 0.01);
face("batF", 16.48, { m: "grin", brow: [-10, 10, -10], eye: 1.05 });
tl.to("#fHeart", { opacity: 1, scale: 1, duration: 0.3, ease: SPRING }, 16.6); tl.from("#fHeart", { scale: 0.3, duration: 0.3, ease: SPRING }, 16.6);
idle("batF", 15.26, 17.26, 4); blink("batF", 15.9); push("sF", 15.26, 2, 1, 1.05);

// G 17.26-20.0
pop("#gChip", 17.3, { y: -20 }); pop("#gBall", 17.4, { y: 40, d: 0.45 });
tl.to(".qm", { opacity: 1, scale: 1, duration: 0.2, stagger: 0.28, ease: SPRING }, 18.7); tl.from(".qm", { scale: 0.3, duration: 0.2, stagger: 0.28, ease: SPRING }, 18.7);
tl.to("#gBall", { rotation: 360, duration: 2.6, ease: "none", transformOrigin: CC }, 17.3);

// H 20.0-21.02
tl.fromTo("#hPath", { opacity: 0 }, { opacity: 1, duration: 0.01 }, 20.0);
tl.to("#hBall", { keyframes: { x: [110, 330, 520, 720, 900], y: [1100, 960, 800, 722, 900], easeEach: "none" }, duration: 0.9 }, 20.05);
stampIn("#hLab", 20.55, -4);

// I 21.02-22.62
tl.to("#iBall", { y: 900, duration: 0.7, ease: "power1.in" }, 21.05);
tl.to("#iBall", { x: 270, y: 1120, duration: 0.45, ease: "power2.out" }, 21.77);
tl.fromTo("#iPath", { opacity: 0 }, { opacity: 1, duration: 0.05 }, 21.77);
pop("#iLab", 21.9, { y: 20 }); shake("#sI .cam", 21.77, 10);

// J 22.62-23.68
tl.fromTo("#jBat", { y: -420 }, { y: 70, duration: 0.3, ease: "power3.in" }, 22.66);
tl.to("#jBall", { x: 960, duration: 0.8, ease: "none" }, 22.7);
tl.to(".jd", { opacity: 0.9, x: -40, duration: 0.3, stagger: 0.08 }, 22.9);
shake("#sJ .cam", 22.96, 12);

// K 23.68-26.54
pop("#kChip", 23.72, { y: -20 }); pop("#kBall", 23.8, { y: 40 });
[["#kc1", 24.9], ["#kc2", 25.3], ["#kc3", 25.6]].forEach(([s, t]) => { pop(s, t, { y: 70, s: 0.8, d: 0.34 }); shake("#sK .cam", t + 0.1, 8); });
tl.fromTo(".coin", { y: -320, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "bounce.out" }, 25.65);

// L 26.54-29.44
pop("#lChip", 26.58, { y: -20 }); pop("#lStumps", 26.6, { y: 40 });
tl.to("#lBall", { keyframes: { x: [260, 400, 560, 720], y: [640, 700, 780, 900], easeEach: "none" }, duration: 1.45, rotation: 540 }, 26.8);
tl.to("#lStumps", { rotation: 14, x: 40, transformOrigin: "50% 100%", duration: 0.2 }, 28.25);
tl.to("#lBail1", { x: -120, y: -200, rotation: -200, duration: 0.5, ease: "power2.out" }, 28.25);
tl.to("#lBail2", { x: 160, y: -240, rotation: 240, duration: 0.5, ease: "power2.out" }, 28.25);
stampIn("#lWk", 28.72, -8); tl.set("#lWk", { opacity: 1 }, 28.72); shake("#sL .cam", 28.25, 12);

// M 29.44-32.5
pop("#mGift", 29.5, { y: 50 });
tl.to("#mX", { opacity: 1, duration: 0.01 }, 30.9); stampIn("#mX", 30.9, 0); tl.set("#mX", { opacity: 1 }, 31.06);
tl.to("#mGift,#mX", { opacity: 0, y: 40, duration: 0.2 }, 31.3);
tl.to("#mChips", { opacity: 1, duration: 0.01 }, 31.36); tl.from("#mChips", { y: 120, scale: 0.9, duration: 0.4, ease: SPRING }, 31.36);

// N 32.5-35.63
pop("#nChip", 32.55, { y: -20 });
face("capN", 32.5, { look: [0, -10], brow: [-6, 6, -10], m: "flat" }, 0.01);
face("capN", 33.8, { look: [-20, 0], m: "wobble", brow: [10, -10, -4], head: [-5, 0] });
pop("#nB1", 32.9, { y: 50, s: 0.85 }); pop("#nB2", 33.2, { y: 50, s: 0.85 });
idle("capN", 32.5, 35.63, 4); blink("capN", 33.2); push("sN", 32.5, 3.13, 1, 1.04);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
