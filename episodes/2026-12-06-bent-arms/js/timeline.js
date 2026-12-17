// ---------- Bent Arms: timeline (assets/voiceover.mp3, 41.64s; word times from assets/transcript.json) ----------
[["hk", "smile"], ["hk2", "smile"], ["bB", "flat"], ["sar", "flat"], ["sci", "flat"], ["mu2", "smile"]].forEach(([id, m]) => prep(id, { m }));
for (let i = 0; i < 23; i++) prep("mb" + i, { m: MOUTH[i % 8] });
gsap.set("#hk .pupil, #hk2 .pupil", { x: 14, y: -14 });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes into each lab file
gsap.set("#wipe", { x: -1700 });
[[5.92, 1], [20.48, -1], [25.68, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.9  hook, "Wrong!", the bend
pop("#hkB", 0.08, { y: -30 });
alive("hk", 0, 5.9);
face("hk", 3.04, { brow: [-10, 10, -14], eye: 1.08, m: "o" }, 0.1);
tl.to("#sA .cam", { scale: 1.1, duration: 0.14, ease: "power2.out", transformOrigin: "64% 46%" }, 3.04);
tl.to("#sA .cam", { scale: 1.06, duration: 0.34, ease: "power2.inOut", transformOrigin: "64% 46%" }, 3.18);
face("hk", 4.5, { look: [26, -22], m: "flat", eye: 1, brow: [0, 0, 0] }, 0.14);
hingeTo("hkArm", 4.9, 16, 0.5, "power2.inOut");
face("hk", 5.5, { brow: [8, -8, 0], m: "smirk" }, 0.12);

// ===== B 5.9-8.06  FILE 1, the cameras
pop("#f1", 6.0, { y: -30 });
pop("#bB", 6.12, { y: 30 });
tl.from("#camL", { x: -280, opacity: 0, duration: 0.42, ease: SPRING }, 6.3);
tl.from("#camR", { x: -280, opacity: 0, duration: 0.42, ease: SPRING }, 6.45);
alive("bB", 5.9, 8.06);

// ===== L 8.06-17.34  the line-up, the 13 red tags, only one left
layDown("#sL .mw", 8.12, 0.03);
for (let i = 0; i < 23; i += 3) autoBlink("mb" + i, 9.2, 15.2);
gsap.set("#sL .md", { transformOrigin: CC });
frameTo("sL", 10.64, 1.1, 540, 800, 540, 800);
tl.from("#sL .md", { scale: 0.3, opacity: 0, duration: 0.26, ease: SPRING, stagger: 0.025 }, 10.68);
frameTo("sL", 12.32, 1, 0, 0, 0, 0);
RED.forEach((i, k) => flipCard(`#m${i} .tf`, `#m${i} .tb`, 12.36 + k * 0.06));
pop("#cnt", 13.12, { y: -24 });
const ORDER = [...Array(23).keys()].filter((i) => i !== 11).sort((a, b) => ((a * 37) % 23) - ((b * 37) % 23));
ORDER.forEach((i, k) => drop(`#m${i}`, 15.3 + k * 0.016, { y: 30 }));
drop("#cnt", 15.3);
frameTo("sL", 15.62, 1.9, MPOS[11][0], MPOS[11][1] + 20, 540, 820, 1.66);
face("mb11", 16.6, { lid: 0.4 }, 0.12);

// ===== S 17.34-20.46  Sarwan, 0°
face("sar", 17.34, { lid: 0.42 }, 0.01);
pop("#sar", 17.4, { y: 30 });
alive("sar", 17.34, 20.46);
pop("#sarN", 17.6, { y: -20 });
pop("#sarTagW", 17.95, { y: -20, d: 0.36 });
swingTo("#sarTag", 18.2, -4, 7);
push("sS", 17.34, 3.12, 1, 1.05, "45% 50%");
face("sar", 19.6, { brow: [6, -6, -6] }, 0.12);

// ===== O 20.46-22.7  FILE 2, the old limits
pop("#f2", 20.55, { y: -30 });
layDown("#oc0,#oc1,#oc2", 20.8, 0.1);
gsap.set("#ocHi", { transformOrigin: CC });
tl.fromTo("#ocHi", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.25, ease: SPRING }, 21.95);

// ===== M 22.7-25.66  Murali's doosra measured 14°
pop("#muN", 22.8, { y: -20 });
hingeTo("muArm", 23.5, -14, 1.4, "power2.inOut");
gsap.set("#mu14", { transformOrigin: CC });
tl.from("#mu14", { scale: 0.6, opacity: 0, duration: 0.3, ease: SPRING }, 24.96);
zoomPunch("sM", 24.96, 1.06);

// ===== F 25.66-27.18  FILE 3, the scientists ask
pop("#f3", 25.75, { y: -30 });
pop("#sci", 25.9, { y: 30 });
alive("sci", 25.66, 27.18);
face("sci", 26.6, { brow: [-12, 6, -10], look: [-10, -6] }, 0.12);

// ===== E 27.18-29.97  the eye can't see it
gsap.set("#eyel", { scaleY: 0.001, transformOrigin: "50% 0%" });
pop("#eye", 27.25, { y: -20, s: 0.9 });
pop("#eArm", 27.45, { y: 20 });
tl.to("#eyep", { y: 70, duration: 0.35, ease: "power2.inOut" }, 27.9);
pop("#eQ", 28.7, { y: -10 });
tl.to("#eyel", { scaleY: 0.42, duration: 0.16, ease: "power2.out" }, 29.44);

// ===== Z 29.97-32.62  under 15° is invisible
gsap.set("#zZ", { opacity: 0 });
tl.to("#zZ", { opacity: 1, duration: 0.25, ease: "power1.out" }, 30.2);
hingeTo("zArm", 30.5, -15, 1.1, "power2.inOut");
pop("#zLb", 30.8, { y: -16 });

// ===== R 32.62-35.5  one 15° for everyone
layDown("#rc0,#rc1,#rc2", 32.66, 0.05);
heavyDrop("#big", 33.62, "#rc0,#rc1,#rc2");
shake("#sR .cam", 33.84, 6);
gsap.set("#evSt", { transformOrigin: CC });
stampIn("#evSt", 34.62, 0);
shake("#sR .cam", 34.78, 8);

// ===== H 35.5-37.9  sounds like a myth. it happened.
pop("#hmB", 35.56, { y: -30 });
gsap.set("#ihSt", { transformOrigin: CC });
stampIn("#ihSt", 36.86, 0);
shake("#sH .cam", 37.02, 8);

// ===== Q 37.9-41.55  Murali: legend or loophole
pop("#mu2", 37.96, { y: 30 });
alive("mu2", 37.9, 42.55);
pop("#quN", 38.1, { y: -20 });
layDown("#qc1,#qc2", 38.88, 0.08);
face("mu2", 39.4, { brow: [6, -6, -6], look: [18, -4] }, 0.12);
zoomPunch("sQ", 40.48, 1.05);

// ===== X 42.55-43.0  back to the first frame (loop)
alive("hk2", 42.55, 43.0);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
