// ---------- timeline: cut to assets/voiceover.mp3 (44.43s, word timings from transcript) ----------
[["jarE", "smirk"], ["braE", "flat"], ["batH", "flat"], ["jarN", "smirk"], ["braN", "flat"]].forEach(([id, m]) => prep(id, { m }));
gsap.set(".fd,#hBall,#hBurst,#urn", { transformOrigin: CC });

gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[2.88, 1], [5.18, -1], [9.84, 1], [13.28, -1], [18.4, 1], [25.36, -1], [27.84, 1], [33.76, -1], [37.76, 1], [41.5, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

const dots = (sel, t, gap = 0.08) => gsap.utils.toArray(sel).forEach((el, i) => tl.from(el, { scale: 0.3, opacity: 0, duration: 0.32, ease: SPRING, transformOrigin: CC }, t + i * gap));

// A 0-2.88
dots("#sA .fd", 0.1, 0.1);
stampIn("#aIll", 1.5, -12);
shake("#sA .cam", 1.5, 12);
push("sA", 0, 2.88, 1, 1.05);

// B 2.88-5.18  cable + flags
pop("#tg1", 3.0, { y: -60, d: 0.45 });
pop("#flagA", 3.5, { y: 60 }); pop("#flagE", 3.7, { y: 60 });
tl.to("#flagA", { x: "+=50", rotation: 6, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 4.0);
tl.to("#flagE", { x: "-=50", rotation: -6, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 4.0);
push("sB", 2.88, 2.3, 1, 1.05);

// C 5.18-9.84  count
dots("#sC .fd", 5.3, 0.08);
tl.from("#cZone, #czone", { opacity: 0, duration: 0.4 }, 6.9);
tl.fromTo("#czone", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 7.1);
pop("#cn1", 8.4, { y: 20, d: 0.3 }); pop("#cn2", 8.9, { y: 20, d: 0.3 });
pop("#cLim", 9.1, { y: 30, d: 0.4 });
push("sC", 5.18, 4.66, 1, 1.05);

// D 9.84-13.28
pop("#sD svg > g:first-of-type", 9.95, { y: 70, d: 0.45 });
push("sD", 9.84, 3.44, 1, 1.05);

// E 13.28-18.4
face("jarE", 13.3, { look: [10, 4], brow: [-14, 14, -2] }, 0.2);
face("braE", 13.3, { look: [-20, 4], brow: [8, -8, 0] }, 0.2);
pop("#jarE", 13.4, { y: 60, origin: "50% 100%" }); pop("#braE", 13.6, { y: 60, origin: "50% 100%" });
pop("#eJ", 14.4, { y: 20, d: 0.3 }); pop("#eB", 17.3, { y: 20, d: 0.3 });
stampIn("#eStop", 17.0, -6); shake("#sE .cam", 17.0, 12);
face("jarE", 17.0, { m: "grin", brow: [-20, 20, -6] }, 0.1);
face("braE", 17.4, { m: "o", eye: 1.1, brow: [10, -10, -4] }, 0.1);
blink("jarE", 15.6); blink("braE", 16.0);
idle("jarE", 13.3, 18.4, 4); idle("braE", 13.3, 18.4, 4);
push("sE", 13.28, 5.12, 1, 1.05);

// F 18.4-23.44  ball to body, ring of catchers
tl.fromTo("#fBall", { y: 0 }, { y: 250, duration: 0.5, ease: "power1.in" }, 20.0);
tl.fromTo("#fLine", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 19.8);
dots("#fRing .fd", 20.9, 0.18);
shake("#sF .cam", 20.5, 10);
push("sF", 18.4, 5.04, 1, 1.05);

// G 23.44-25.36
stampIn("#gS", 24.32, -6); shake("#sG .cam", 24.32, 14);
pop("#sG svg > g:first-of-type", 23.5, { y: 60, d: 0.4 });
push("sG", 23.44, 1.92, 1, 1.05);

// H 25.36-27.84  batter hit
gsap.set("#hBall", { x: 300, y: 1500 });
face("batH", 25.4, { look: [-14, 10], brow: [-6, 6, 0] }, 0.2);
pop("#batH", 25.5, { y: 70, origin: "50% 100%" });
tl.to("#hBall", { x: 560, y: 900, duration: 0.5, ease: "power1.in" }, 26.4);
face("batH", 27.0, { m: "wide", eye: 1.15, brow: [14, -14, -6], head: [-8, 0] }, 0.06);
tl.to("#batH .bodyg", { y: 18, rotation: -4, duration: 0.1 }, 27.0);
stampIn("#hBurst", 27.0, -8); shake("#sH .cam", 27.0, 16);
tl.to("#hBall", { x: 380, y: 1200, duration: 0.5, ease: "power1.out" }, 27.12);
push("sH", 25.36, 2.48, 1, 1.05);

// I 27.84-32.16  cable
pop("#tgI", 27.95, { y: -70, d: 0.45 });
tl.from("#uns", { opacity: 0, scale: 1.4, duration: 0.2, ease: "power3.in", transformOrigin: CC }, 30.64);
shake("#sI .cam", 30.64, 10);
push("sI", 27.84, 4.32, 1, 1.05);

// J 32.16-33.76
pop("#jL", 32.25, { y: 60, d: 0.35 }); pop("#jR", 32.4, { y: 60, d: 0.35 });
stampIn("#jS", 33.04, -5); shake("#sJ .cam", 33.04, 12);

// K 33.76-35.84
pop("#urn", 33.85, { y: 80, d: 0.45 }); pop("#kScore", 34.5, { y: 40, d: 0.4 });
tl.to("#urn", { rotation: 4, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, 35.0);
push("sK", 33.76, 2.08, 1, 1.05);

// L 35.84-37.76
pop("#lawB", 35.95, { y: 60, d: 0.45 });
stampIn("#lawS", 36.9, -8); shake("#sL .cam", 36.9, 12);

// M 37.76-41.5  third fielder illegal
dots("#sM .fd", 37.85, 0.08);
tl.from("#mX", { scale: 0.3, opacity: 0, duration: 0.2, ease: SPRING, transformOrigin: "450px 1190px" }, 40.0);
stampIn("#mIll", 40.56, -12); shake("#sM .cam", 40.56, 14);
push("sM", 37.76, 3.74, 1, 1.05);

// N 41.5-44.43  question
face("jarN", 41.5, { look: [8, 0], brow: [-10, 10, -2] }, 0.2);
face("braN", 41.5, { look: [-10, 0], brow: [8, -8, 0] }, 0.2);
pop("#jarN", 41.6, { y: 60, origin: "50% 100%" }); pop("#braN", 41.8, { y: 60, origin: "50% 100%" });
pop("#nQ", 42.4, { y: 40, d: 0.4 });
blink("jarN", 43.0); blink("braN", 43.5);
idle("jarN", 41.5, 44.43, 4); idle("braN", 41.5, 44.43, 4);
push("sN", 41.5, 2.93, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
