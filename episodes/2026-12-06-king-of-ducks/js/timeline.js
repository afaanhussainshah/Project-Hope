// ---------- timeline: cut to assets/voiceover.mp3 (40.59s, word timings from transcription) ----------
[["walA", "smile"], ["marF", "flat"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#crownA,#crownE,#crownF,#s43,#st36,#st104,#n519,#n185,#n123,#n11", { transformOrigin: CC });
gsap.set(".bar4", { transformOrigin: "0% 50%" });
gsap.set(".b8a,.b8b", { transformOrigin: "50% 100%" });
gsap.set(".dk", { transformOrigin: CC });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// paper swipes between scenes
gsap.set("#wipe", { x: -1700 });
[5.3, 9.4, 13.3, 19.2, 22.9, 28.6, 33.4, 37.4].forEach((t, i) =>
  tl.fromTo("#wipe", { x: i % 2 ? 1300 : -1700 }, { x: i % 2 ? -1700 : 1300, duration: 0.36, ease: "none" }, t - 0.18));

// A hook
face("walA", 0, { look: [0, -10], brow: [-6, 6, -8], eye: 1.04 }, 0.01);
pop("#chipA", 0.05, { y: -30 });
tl.fromTo("#crownA", { y: -220, opacity: 0, rotation: -12 }, { y: 0, opacity: 1, rotation: 0, duration: 0.3, ease: SPRING }, 4.3);
stampIn("#s43", 4.55, -6);
shake("#sA .cam", 4.55, 12);
idle("walA", 0, 5.3, 5);
autoBlink("walA", 0, 5.3);
push("sA", 0, 5.3, 1, 1.05, "50% 60%");

// B 519 wickets
pop("#cardB", 5.35);
tl.from(".stp", { y: 60, opacity: 0, duration: 0.2, stagger: 0.12, ease: SPRING }, 7.0);
stampIn("#n519", 7.04, -3);
shake("#sB .cam", 7.04, 10);

// C 43 ducks
pop("#hdC", 9.45);
tl.from(".dk", { y: -420, opacity: 0, rotation: () => (rnd() - 0.5) * 40, duration: 0.3, stagger: 0.04, ease: "power2.in" }, 9.9);
zoomPunch("sC", 12.0, 1.05);

// D 185 innings
pop("#hdD", 13.4);
tl.from("#sD .cut", { y: 30, opacity: 0, duration: 0.3, ease: SPRING }, 13.5);
tl.fromTo(".bar4", { scaleX: 0.001 }, { scaleX: 1, duration: 2.4, ease: "steps(14)" }, 16.1);
pop("#n185", 17.2);
shake("#sD .cam", 18.56, 10);

// E rate, crown moves
pop("#eq1", 19.5, { y: -30 });
tl.fromTo("#eqL", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out", transformOrigin: CC }, 20.5);
pop("#eq2", 20.6, { y: 30 });
tl.to("#crownE", { x: 760, y: -140, rotation: 28, opacity: 0, duration: 0.5, ease: "power2.in" }, 22.4);

// F Martin
face("marF", 22.9, { look: [0, -10], brow: [-4, 4, -6], eye: 1.04 }, 0.01);
pop("#hdF", 23.0, { y: -30 });
pop("#marF", 23.1, { y: 60 });
tl.fromTo("#crownF", { y: -420, opacity: 0, rotation: -14 }, { y: 0, opacity: 1, rotation: 0, duration: 0.32, ease: SPRING }, 24.4);
stampIn("#st36", 25.9, -5);
stampIn("#st104", 26.9, 4);
shake("#sF .cam", 25.9, 10);
face("marF", 25.2, { m: "o" }, 0.12);
face("marF", 28.0, { m: "flat" }, 0.12);
idle("marF", 22.9, 28.6, 5);
autoBlink("marF", 22.9, 28.6);

// G 123 runs
pop("#cardG", 28.7);
stampIn("#n123", 29.6, -3);
shake("#sG .cam", 29.6, 12);

// H totals vs rates
pop("#hdHa", 33.5);
tl.fromTo(".b8a", { scaleY: 0.001 }, { scaleY: 1, duration: 0.45, ease: "power2.out", stagger: 0.1 }, 34.0);
tl.to("#g8a", { opacity: 0, y: 24, duration: 0.2, ease: "power2.in" }, 35.55);
tl.from("#g8b", { opacity: 0, y: 24, duration: 0.3, ease: SPRING }, 35.75);
tl.fromTo(".b8b", { scaleY: 0.001 }, { scaleY: 1, duration: 0.45, ease: "power2.out", stagger: 0.1 }, 36.0);
shake("#sH .cam", 36.6, 8);

// I number eleven
pop("#shirtI", 37.5);
stampIn("#n11", 38.4, -3);
push("sI", 37.4, 3.2, 1, 1.05, "50% 60%");

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
