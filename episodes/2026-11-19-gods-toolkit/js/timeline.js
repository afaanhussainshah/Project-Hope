// ---------- timeline: cut to assets/voiceover.mp3 (39.82s, word timings from transcription) ----------
[["patA", "smile"], ["athC", "frown"], ["athD", "smirk"], ["draE", "smirk"], ["draF", "flat"], ["afrG", "smile"], ["afrH", "o"], ["patH", "smile"],
 ["fafI", "smirk"], ["fafJ", "flat"], ["fafK", "grin"], ["banK", "flat"], ["banL", "flat"], ["banM", "flat"], ["patN", "o"], ["patP", "smile"],
 ["afrN", "grin"], ["fafG", "o"], ["banG", "wide"]].forEach(([id, m]) => prep(id, { m }));
armPrep("athArm", 150, -90); armPrep("draArm", -55, -60); armPrep("afArm", -70, 130); armPrep("banLArm", -20, 120); armPrep("banMArm", -10, 125);
gsap.set(".halo", { transformOrigin: CC });
gsap.set("#flyBall,#glue", { transformOrigin: CC });
gsap.set("#flyBall", { x: 640, y: 1330 });
gsap.set("#glue", { x: 300, y: 700, opacity: 0 });
gsap.set("#zBall", { x: 770, y: 300, transformOrigin: CC });
gsap.set(".spk,.spk2", { transformOrigin: CC, opacity: 0 });
gsap.set("#fined1,#fined2,#itHap,#rec,#bubN,#denyB,#lbNose,#lbBall,#paddle,#dLoz,#mintBig,.crumb,.dust,.sw,.clod,.sp4,.gst", { transformOrigin: CC });
gsap.set("#paper,#g3 #ice,.cbL,.cbR,.ce", { transformOrigin: CC });
gsap.set("#wbTilt", { transformOrigin: CC });
gsap.set("#liveBug,#g4 #spk4", { transformOrigin: "0% 50%" });

// ---- captions (burned in, one idea per card, key word highlighted) ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// ---- card swipes between exhibits (kraft panel, 0.36s) ----
gsap.set("#wipe", { x: -1700 });
[[2.88, 1], [4.98, -1], [11.38, 1], [16.24, -1], [22.08, 1], [26.1, -1], [33.0, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-2.88  "Pat Cummins thinks the swing was God. Fine."
face("patA", 0, { look: [0, -15], brow: [-8, 8, -12], eye: 1.04 }, 0.01);
tl.fromTo("#patA .halo", { opacity: 0, y: -50, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: SPRING }, 1.5);
zoomPunch("sA", 1.5, 1.07);
push("sA", 0, 2.88, 1, 1.05, "50% 60%");
idle("patA", 0, 2.88, 5);
blink("patA", 0.9);
face("patA", 2.3, { look: [24, 2], lid: 0.5, brow: [10, -6, 0], m: "flat", head: [4, 0], eye: 1 }, 0.1);
tl.to("#patA .halo", { y: 10, rotation: 8, duration: 0.2, ease: "power2.out" }, 2.3);

// ===== B 2.88-4.98  mugshot
pop("#cloudG", 2.95, { y: -40, d: 0.45 });
pop("#plac", 3.3, { y: 50, d: 0.42 });
tl.to("#cloudG .cbL", { rotation: 8, duration: 0.15 }, 3.6);
tl.to("#cloudG .ce", { scaleY: 0.1, duration: 0.06, yoyo: true, repeat: 1 }, 3.5);
stampIn("#rec", 3.86, -10);
shake("#sB .cam", 3.86, 12);
push("sB", 2.88, 2.1, 1, 1.05);

// ===== C 4.98-8.98  Atherton, Exhibit 1
pop("#bagC", 5.1, { y: -50, d: 0.45 });
pop("#athC", 5.35, { y: 40, origin: "50% 100%" });
face("athC", 5.4, { look: [-18, 6], brow: [-12, 12, 0], lid: 0.2, m: "frown" });
blink("athC", 6.3);
face("athC", 7.34, { look: [26, 24], brow: [-16, 16, -2], head: [-5, 0], m: "wobble", lid: 0.1 });
zoomPunch("sC", 7.34, 1.1);
gsap.utils.toArray("#athC .dust").forEach((el, i) => tl.fromTo(el, { opacity: 0.9, y: 0, scale: 0.5 }, { opacity: 0, y: -70 - i * 12, x: (i - 2) * 14, scale: 1.5, duration: 0.5, ease: "power1.out" }, 7.9 + i * 0.03));
gsap.utils.toArray("#athC .crumb").forEach((el, i) => tl.fromTo(el, { opacity: 1, y: 0 }, { opacity: 0, y: 90 + i * 14, duration: 0.45, ease: "power1.in" }, 7.95 + i * 0.05));
idle("athC", 4.98, 8.98, 4);
face("athC", 8.42, { look: [0, 0], brow: [6, -6, -8], head: [0, 0], m: "smile", lid: 0 });
push("sC", 4.98, 4, 1, 1.04);

// ===== D 8.98-11.38  Atherton judges from the commentary box
pop("#athD", 9.0, { y: 40, origin: "50% 100%" });
face("athD", 9.02, { lid: 0.45, brow: [0, -10, -6], head: [-5, 0], m: "smirk", look: [0, -4] });
pop("#paddle", 9.45, { y: 70, s: 0.9, origin: "50% 100%" });
tl.to("#athArm", { rotation: -3, duration: 0.18, ease: "power2.inOut", yoyo: true, repeat: 3 }, 9.9);
face("athD", 10.1, { head: [-2, 6], look: [14, 0] });
face("athD", 10.9, { head: [-6, 0], look: [-10, -4] });
blink("athD", 10.2);
idle("athD", 8.98, 11.38, 4);
push("sD", 8.98, 2.4, 1, 1.05);

// ===== E 11.38-14.30  Dravid, Exhibit 2
pop("#bagE", 11.45, { y: -50, d: 0.45 });
pop("#draE", 11.7, { y: 40, origin: "50% 100%" });
face("draE", 11.75, { lid: 0.25, brow: [0, -5, 0], look: [0, -4], m: "smirk" });
face("draE", 12.34, { look: [-14, 14], brow: [4, -4, -6], lid: 0.1 });
pop("#dLoz", 13.22, { y: -40, s: 0.4, d: 0.4 });
face("draE", 13.24, { brow: [0, -14, -8], look: [-10, 18], m: "smirk" });
face("draE", 13.7, { look: [0, 0], lid: 0.3, brow: [0, -8, 0], m: "smirk", head: [3, 0] });
tl.to("#draArm .held", { y: -82, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 12.4);
blink("draE", 12.0); blink("draE", 13.9);
idle("draE", 11.38, 14.3, 4);
push("sE", 11.38, 2.9, 1, 1.05);

// ===== F 14.30-16.24  the wall is sticky
pop("#draF", 14.35, { y: 40, origin: "50% 100%" });
face("draF", 14.4, { look: [-24, -6], lid: 0.2, brow: [0, -8, -4], m: "flat" });
tl.to("#flyBall", { x: 300, duration: 0.55, ease: "none" }, 14.43);
tl.to("#flyBall", { y: 700, duration: 0.55, ease: "power1.out" }, 14.43);
tl.to("#flyBall", { rotation: 540, duration: 0.55, ease: "none" }, 14.43);
tl.to("#flyBall", { scaleX: 1.35, scaleY: 0.7, rotation: 560, duration: 0.07, ease: "power2.out" }, 14.98);
tl.to("#flyBall", { scaleX: 1, scaleY: 1, duration: 0.45, ease: "elastic.out(1,0.4)" }, 15.05);
tl.fromTo("#glue", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: SPRING }, 15.0);
shake("#sF .cam", 14.98, 10);
face("draF", 15.35, { look: [10, -12], lid: 0.45, brow: [0, 10, -4], head: [7, 0], m: "flat" }, 0.18);
tl.to("#draF .bodyg", { y: -24, duration: 0.18, ease: "power2.out" }, 15.4).to("#draF .bodyg", { y: 0, duration: 0.3, ease: "power2.inOut" }, 15.8);
blink("draF", 15.1);
push("sF", 14.3, 1.94, 1, 1.05);

// ===== G1 16.24-18.46  Afridi, Exhibit 3
pop("#bagG", 16.36, { y: -50, d: 0.45 });
pop("#afrG", 16.5, { y: 40, origin: "50% 100%" });
face("afrG", 16.55, { m: "smile", look: [0, 0], brow: [0, 0, -4] });
face("afrG", 17.2, { look: [-14, 16], brow: [10, -10, 2], m: "smirk", lid: 0.1 });
tl.set("#afArm", { opacity: 0 }, 17.5);
tl.set("#mouthBall", { opacity: 1 }, 17.5);
face("afrG", 17.5, { look: [-24, 10], brow: [10, -10, -2], m: "wide", head: [-5, 6] }, 0.02);
face("afrG", 17.98, { m: "grin" }, 0.02);
face("afrG", 18.1, { m: "wide" }, 0.02);
face("afrG", 18.24, { m: "grin", brow: [-6, 6, -6], look: [0, -10] }, 0.02);
tl.to("#mouthBall", { x: -78, duration: 0.08, yoyo: true, repeat: 3, ease: "none" }, 17.9);
shake("#sG1 .cam", 17.98, 10);
idle("afrG", 16.24, 18.46, 4);
push("sG1", 16.24, 2.22, 1, 1.05);

// ===== G2 18.46-19.98  "I was trying to smell it"
face("afrH", 18.5, { m: "o", look: [0, -20], brow: [-14, 14, -8], eye: 1.04, lid: 0 });
blink("afrH", 19.3);
pop("#lbNose", 19.1, { y: 20, s: 0.9 });
pop("#lbBall", 19.45, { y: 20, s: 0.9 });
face("afrH", 19.6, { look: [-20, 8], m: "o" });
idle("afrH", 18.46, 19.98, 4);
push("sG2", 18.46, 1.52, 1, 1.05);

// ===== H 19.98-22.08  Pat nods, "God works in mysterious mouths"
face("patH", 19.98, { look: [0, -14], brow: [-8, 8, -10], m: "smile" }, 0.01);
[[20.3, 20.6], [21.0, 21.35]].forEach(([a, b]) => {
  tl.to("#patH .headg", { y: 16, rotation: 3, duration: 0.22, ease: "power2.out" }, a);
  tl.to("#patH .headg", { y: 0, rotation: 0, duration: 0.3, ease: "power2.inOut" }, b - 0.08);
});
tl.to("#patH .halo", { y: -12, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 20.0);
blink("patH", 21.6);
idle("patH", 19.98, 22.08, 5);
push("sH", 19.98, 2.1, 1.02, 1.07, "50% 60%");

// ===== I 22.08-24.98  Faf: zip (Dubai) and mint (Hobart)
pop("#panT", 22.18, { y: 40, d: 0.45 });
face("fafI", 22.3, { look: [20, 8], brow: [4, -4, -6], m: "smirk" });
[[22.6, 300, 480], [22.9, 480, 300], [23.2, 300, 470]].forEach(([t, y0, y1]) => tl.fromTo("#zBall", { y: y0 }, { y: y1, duration: 0.3, ease: "sine.inOut" }, t));
tl.to("#zBall", { x: 776, duration: 0.15, yoyo: true, repeat: 5, ease: "none" }, 22.6);
pop("#panB", 22.3, { y: 40, d: 0.45 });
face("fafJ", 23.5, { look: [26, 8], brow: [-6, 6, -8], m: "smile" });
pop("#mintBig", 23.5, { y: 0, s: 0.6, d: 0.45 });
stampIn("#fined1", 24.02, -10);
shake("#sI .cam", 24.02, 12);
stampIn("#fined2", 24.24, 8);
shake("#sI .cam", 24.24, 12);
blink("fafI", 23.3); blink("fafJ", 24.4);

// ===== J 24.98-26.10  Faf, fresh breath
pop("#fafK", 25.0, { y: 24, s: 0.96, d: 0.35, origin: "50% 100%" });
face("fafK", 25.02, { m: "grin", brow: [-4, 4, -14], look: [0, 0], eye: 1.03 });
tl.fromTo("#sJ .spk", { scale: 0, rotation: -30, opacity: 1 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.3, ease: SPRING }, 25.28);
tl.fromTo("#sJ .spk2", { scale: 0, rotation: 30, opacity: 1 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.3, ease: SPRING }, 25.42);
tl.to("#sJ .spk,#sJ .spk2", { opacity: 0, scale: 0.6, duration: 0.2 }, 25.9);
tl.to("#fafK .eyeR .lid", { scaleY: 1, duration: 0.07 }, 25.55).to("#fafK .eyeR .lid", { scaleY: 0.001, duration: 0.1 }, 25.85);
push("sJ", 24.98, 1.12, 1, 1.06);

// ===== K 26.10-28.86  Newlands, Exhibit 6
tl.fromTo("#bagK", { y: -520 }, { y: 0, duration: 0.3, ease: "power3.in" }, 26.25);
tl.to("#bagK", { y: -8, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.out" }, 26.55);
shake("#sK .cam", 26.55, 14);
pop("#banK", 27.0, { y: 40, origin: "50% 100%" });
face("banK", 27.05, { look: [-22, 0], brow: [-14, 14, 0], m: "wobble", eye: 1.06 });
face("banK", 27.4, { look: [22, 2] });
face("banK", 27.7, { look: [0, -22], brow: [-16, 16, -6] });
gsap.utils.toArray("#banK .sw").forEach((el, i) => tl.fromTo(el, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.1 }, 27.9 + i * 0.12).to(el, { y: 100, opacity: 0, duration: 0.5, ease: "power1.in" }, 28.1 + i * 0.12));
idle("banK", 26.1, 28.86, 4);
blink("banK", 27.2);
push("sK", 26.1, 2.76, 1, 1.05);

// ===== L 28.86-30.66  Bancroft and the sandpaper (gag 4 at 29.58)
face("banL", 28.88, { look: [-24, 0], brow: [-12, 12, 0], m: "flat", eye: 1.04 });
face("banL", 29.2, { look: [24, 0] });
face("banL", 29.86, { look: [0, 10], brow: [-18, 18, 0], m: "wobble" });
gsap.utils.toArray("#banL .sw").forEach((el, i) => tl.fromTo(el, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.1 }, 30.05 + i * 0.12).to(el, { y: 100, opacity: 0, duration: 0.5, ease: "power1.in" }, 30.25 + i * 0.12));
tl.to("#sandL", { rotation: -6, duration: 0.2, yoyo: true, repeat: 2, ease: "sine.inOut" }, 28.9);
idle("banL", 28.86, 30.66, 4);
push("sL", 28.86, 1.8, 1, 1.05);

// ===== M 30.66-33.00  down the trousers, on live TV
face("banM", 30.7, { look: [-14, 22], brow: [-14, 14, 0], m: "wobble" });
armTo("banMArm", 30.95, 0.6, -170, 215);
tl.to("#sandM", { scale: 0.35, opacity: 0, duration: 0.2 }, 31.45);
face("banM", 31.3, { look: [0, 18], brow: [-6, 6, -4], m: "flat" });
tl.to("#liveDot", { opacity: 0.1, duration: 0.01 }, 31.0).to("#liveDot", { opacity: 1, duration: 0.01 }, 31.35).to("#liveDot", { opacity: 0.1, duration: 0.01 }, 31.7);
face("banM", 32.0, { look: [0, 0], pup: 0.6, eye: 1.18, brow: [-14, 14, -14], m: "o", head: [0, -4] }, 0.08);
zoomPunch("sM", 32.02, 1.09);
tl.to("#liveBug", { scale: 1.12, duration: 0.12, yoyo: true, repeat: 1 }, 32.02);
tl.to("#liveDot", { opacity: 1, duration: 0.01 }, 32.0);
idle("banM", 30.66, 33.0, 3);
push("sM", 30.66, 2.34, 1, 1.04);

// ===== N 33.00-35.92  Bancroft claims, Pat denies
tl.fromTo("#paper", { rotation: -200, scale: 0.3, opacity: 0 }, { rotation: -4, scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" }, 33.05);
pop("#patN", 33.9, { y: 40, origin: "50% 100%" });
face("patN", 33.95, { look: [-22, 0], brow: [-12, 12, -6], m: "o", eye: 1.04 });
pop("#denyB", 34.9, { y: 20, s: 0.9 });
face("patN", 34.92, { look: [0, 0], m: "flat", brow: [-10, 10, -6] });
tl.to("#patN .headg", { rotation: -7, duration: 0.1 }, 35.2).to("#patN .headg", { rotation: 7, duration: 0.14 }, 35.3).to("#patN .headg", { rotation: -4, duration: 0.14 }, 35.44).to("#patN .headg", { rotation: 0, duration: 0.14 }, 35.58);
idle("patN", 33.9, 35.92, 4);
blink("patN", 35.0);
push("sN", 33.0, 2.9, 1, 1.04);

// ===== O 35.92-37.90  the toolkit
pop("#tbox", 35.95, { y: 80, d: 0.45 });
["#it1", "#it2", "#it3", "#it4", "#it5", "#it6"].forEach((s, i) => tl.fromTo(s, { y: -260, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: SPRING }, 36.0 + i * 0.1));
stampIn("#itHap", 37.06, -8);
shake("#sO .cam", 37.06, 14);

// ===== P 37.90-40.10  back to Pat, loop frame
face("patP", 37.9, { look: [0, -15], brow: [-8, 8, -12], m: "smile", eye: 1.04 }, 0.01);
tl.to("#patP .halo", { y: -14, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 38.2);
blink("patP", 39.2);
idle("patP", 37.9, 40.1, 5);
push("sP", 37.9, 2.2, 1, 1.05, "50% 60%");

// ===== blink gags: hard cuts, 7-8 frames, motion inside the cut =====
tl.fromTo("#wbTilt", { rotation: 0 }, { rotation: -34, duration: 0.12, ease: "power2.out", }, 8.12);
gsap.utils.toArray("#g1 .clod").forEach((el, i) => tl.fromTo(el, { y: 0 }, { y: 420 + i * 20, duration: 0.25, ease: "power1.in" }, 8.14));
face("afrN", 17.48, { brow: [-8, 8, -16], eye: 1.08, look: [0, 12] }, 0.01);
tl.fromTo("#g2 #napBib", { y: 14 }, { y: -8, duration: 0.25, ease: "none" }, 17.48);
tl.fromTo("#g3 #gust", { x: -30 }, { x: 40, duration: 0.23, ease: "none" }, 23.6);
tl.fromTo("#g3 #ice", { scale: 0.6, opacity: 0.2 }, { scale: 1, opacity: 1, duration: 0.14, ease: SPRING }, 23.6);
face("banG", 29.58, { brow: [14, -14, -2], eye: 1.1, look: [14, 14] }, 0.01);
tl.fromTo("#g4 #spk4", { scale: 0.3, opacity: 1 }, { scale: 1.15, opacity: 1, duration: 0.25, ease: "power2.out" }, 29.58);
shake("#g4 .cam", 29.58, 12);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
