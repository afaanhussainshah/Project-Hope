// ---------- timeline: cut to assets/voiceover.mp3 (40.6s, word timings from transcription) ----------
["fanA", "steC", "crE1", "crE2", "crE3", "hisH"].forEach((id) => prep(id, { m: "smile" }));
prep("hisH", { m: "flat" });
gsap.set("#wipe", { x: -1700 });
gsap.set("#flyC", { x: 420, y: 800 });
gsap.set("#hatE", { x: 190, y: 1090 });
gsap.set(".coinE", { opacity: 0 });
gsap.set("#morph > g", { transformOrigin: CC });
gsap.set("#stC .mid,[id^=stD] .mid,[id^=stM] .mid", { transformOrigin: "50% 100%" });
gsap.set("#bigHat,#hatL", { transformOrigin: CC });

// captions (torn cream card, one idea per card, key word highlighted)
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// torn-paper swipes between scenes
[[4.4, 1], [7.6, -1], [13.6, 1], [19.6, -1], [22.2, 1], [26.6, -1], [29.3, 1], [33.1, -1], [38.0, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-4.4  football fan
pop("#ttl", 0.05, { y: -40, d: 0.4 });
pop("#chipA", 0.35, { y: 20, s: 0.9 });
pop("#fanA", 0.15, { y: 40, origin: "50% 100%" });
face("fanA", 0.2, { look: [0, -10], brow: [-6, 6, -8], m: "smile" });
pop("#ftA", 0.7, { y: 40, d: 0.45 });
tl.to("#ftA", { y: -30, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, 1.2);
face("fanA", 2.6, { look: [20, 6], brow: [-12, 12, -4], m: "o" });
zoomPunch("sA", 2.6, 1.07);
blink("fanA", 1.5); blink("fanA", 3.6);
idle("fanA", 0, 4.4, 5);
push("sA", 0, 4.4, 1, 1.05, "50% 60%");

// ===== B 4.4-7.6  1858
pop("#yr", 4.5, { y: -50, d: 0.45 });
stampIn("#yr text:nth-of-type(1)", 4.62, -2);
pop("#nm", 6.0, { y: 50, d: 0.42 });
shake("#sB .cam", 6.05, 8);
push("sB", 4.4, 3.2, 1, 1.05);

// ===== C 7.6-11.3  Stephenson bowls at Hyde Park
pop("#sbC", 7.7, { y: -50, d: 0.45 });
pop("#steC", 7.85, { y: 40, origin: "50% 100%" });
pop("#stmC", 8.1, { y: 40, d: 0.4 });
face("steC", 8.4, { look: [24, 0], brow: [-6, 6, -6], m: "smirk" });
tl.fromTo("#flyC", { x: 440, y: 800, opacity: 0 }, { opacity: 1, duration: 0.01 }, 9.95);
tl.to("#flyC", { x: 790, duration: 0.5, ease: "none" }, 10.0);
tl.to("#flyC", { y: 1060, duration: 0.5, ease: "power1.in" }, 10.0);
tl.to("#stC .mid", { rotation: 40, duration: 0.2, ease: "power2.out" }, 10.5);
tl.to("#stC .bl", { y: -90, rotation: 50, duration: 0.3, ease: "power2.out" }, 10.5);
shake("#sC .cam", 10.5, 10);
tl.to("#steC .headg", { rotation: -5, duration: 0.2 }, 9.9);
face("steC", 10.5, { m: "grin", look: [20, 0] });
blink("steC", 9.0);
idle("steC", 7.6, 11.3, 4);
push("sC", 7.6, 3.7, 1, 1.05);

// ===== D 11.3-13.6  three balls, three wickets
[[0, 11.45], [1, 12.0], [2, 12.7]].forEach(([i, t]) => {
  pop("#wk" + i, t, { y: 50, d: 0.4 });
  tl.to(`#stD${i} .mid`, { rotation: 38, duration: 0.18, ease: "power2.out" }, t + 0.3);
  tl.to(`#stD${i} .bl`, { y: -80, rotation: 40, duration: 0.28, ease: "power2.out" }, t + 0.3);
  shake("#sD .cam", t + 0.3, 8);
});
push("sD", 11.3, 2.3, 1, 1.04);

// ===== E 13.6-17.7  a collection, a hat
pop("#stoE", 13.7, { y: -20, d: 0.4 });
pop("#crE1", 13.75, { y: 40, origin: "50% 100%" }); pop("#crE2", 13.85, { y: 40, origin: "50% 100%" }); pop("#crE3", 13.95, { y: 40, origin: "50% 100%" });
tl.from("#hatE", { opacity: 0, duration: 0.2 }, 13.8);
tl.to("#hatE", { x: 540, y: 1090, duration: 0.5, ease: "power1.inOut" }, 14.4);
[0, 1, 2, 3, 4].forEach((i) => {
  const t = 15.2 + i * 0.22;
  tl.fromTo("#cnE" + i, { x: 520 + (i - 2) * 24, y: 700, opacity: 1 }, { y: 1080, duration: 0.28, ease: "power1.in" }, t);
  tl.to("#cnE" + i, { opacity: 0, duration: 0.05 }, t + 0.27);
  tl.to("#hatE", { y: 1100, duration: 0.07, yoyo: true, repeat: 1 }, t + 0.27);
});
tl.to("#hatE", { x: 870, y: 1090, duration: 0.5, ease: "power1.inOut" }, 16.2);
tl.to("#hatE", { y: 745, duration: 0.4, ease: "back.out(1.4)" }, 16.9);
face("crE3", 16.9, { m: "grin", brow: [-6, 6, -10] });
face("crE1", 15.0, { look: [30, 0] }); face("crE2", 15.0, { look: [-10, 14] });
idle("crE1", 13.6, 17.7, 4); idle("crE2", 13.6, 17.7, 4); idle("crE3", 13.6, 17.7, 4);
push("sE", 13.6, 4.1, 1, 1.04);

// ===== F 17.7-19.6  hat in hat-trick
pop("#bigHat", 17.8, { y: -60, s: 0.7, d: 0.5 });
pop("#htx", 18.3, { y: 60, d: 0.42 });
stampIn("#htx text", 18.5, -1);
shake("#sF .cam", 18.55, 10);
tl.to("#bigHat", { rotation: 6, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, 18.6);
push("sF", 17.7, 1.9, 1, 1.05);

// ===== G 19.6-22.2  hat -> football -> hockey puck
tl.set("#mFoot,#mPuck,#lblF,#lblH", { opacity: 0 }, 0);
pop("#mHat", 19.7, { y: 30, s: 0.8, d: 0.4 });
tl.to("#mHat", { scale: 0.2, rotation: 90, opacity: 0, duration: 0.2, ease: "power2.in" }, 20.5);
tl.fromTo("#mFoot", { scale: 0.2, rotation: -90, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.4, ease: SPRING }, 20.6);
pop("#lblF", 20.75, { y: 40, d: 0.35 });
tl.to("#mFoot", { y: -30, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, 21.0);
tl.to("#mFoot,#lblF", { scale: 0.2, opacity: 0, duration: 0.18, ease: "power2.in" }, 21.38);
tl.fromTo("#mPuck", { scale: 0.2, rotation: 90, opacity: 0 }, { scale: 1.8, rotation: 0, opacity: 1, duration: 0.4, ease: SPRING }, 21.5);
tl.fromTo("#lblH", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: SPRING }, 21.6);
push("sG", 19.6, 2.6, 1, 1.05);

// ===== H 22.2-26.6  twist, historians argue about the prize
pop("#twB", 22.3, { y: -50, d: 0.45 });
tl.to("#twB", { opacity: 0, y: -30, duration: 0.2 }, 23.65);
stampIn("#twB text", 22.4, -2);
pop("#hisH", 23.7, { y: 40, origin: "50% 100%" });
face("hisH", 23.8, { look: [-18, 4], brow: [-8, 8, -4], m: "flat", lid: 0.25 });
pop("#q1", 24.3, { y: 20, s: 0.6 }); pop("#q2", 24.8, { y: 20, s: 0.6 });
tl.to("#hisH .headg", { rotation: -6, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, 24.4);
face("hisH", 25.5, { look: [18, 0], brow: [10, -10, -6], m: "wobble" });
stampIn("#dispH", 25.85, -5);
shake("#sH .cam", 25.85, 10);
blink("hisH", 24.0);
idle("hisH", 22.2, 26.6, 4);
push("sH", 22.2, 4.4, 1, 1.05);

// ===== I 26.6-29.3  hat? cap? cash?
[[0, 26.75], [1, 27.6], [2, 28.4]].forEach(([i, t]) => { pop("#pz" + i, t, { y: -70, s: 0.9, d: 0.35 }); shake("#sI .cam", t + 0.2, 8); });
stampIn("#dsp2", 28.9, -4);
push("sI", 26.6, 2.7, 1, 1.04);

// ===== J 29.3-33.1  one newspaper, something else
pop("#paperJ", 29.4, { y: 70, s: 0.9, d: 0.5 });
tl.fromTo("#hl", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out", transformOrigin: "0% 50%" }, 31.0);
tl.fromTo("#paperJ text:last-of-type", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: SPRING, transformOrigin: "50% 50%" }, 31.4);
pop("#maybe", 32.2, { y: 50, d: 0.4 });
shake("#sJ .cam", 32.25, 8);
push("sJ", 29.3, 3.8, 1, 1.05);

// ===== K 33.1-35.5  the word is cricket's
pop("#wordK", 33.2, { y: -50, d: 0.45 });
stampIn("#ckS", 34.15, -6);
shake("#sK .cam", 34.15, 12);
pop("#ballK", 34.5, { y: -80, s: 0.7, d: 0.45 });
push("sK", 33.1, 2.4, 1, 1.05);

// ===== L 35.5-38.0  the hat might be a myth
pop("#hatL", 35.55, { y: -50, s: 0.7, d: 0.5 });
tl.to("#hatL", { rotation: -5, duration: 0.2, yoyo: true, repeat: 3, ease: "sine.inOut" }, 36.1);
stampIn("#mythS", 36.7, -7);
shake("#sL .cam", 36.7, 12);
tl.to("#hatL", { opacity: 0.45, duration: 0.5 }, 37.0);
push("sL", 35.5, 2.5, 1, 1.05);

// ===== M 38.0-40.6  closing question, loops back to the hat
pop("#qB", 38.05, { y: -50, d: 0.45 });
[0, 1, 2].forEach((i) => tl.from(`#stM${i}`, { y: 60, opacity: 0, duration: 0.35, ease: SPRING }, 38.5 + i * 0.25));
pop("#hatM", 39.4, { y: -80, s: 0.7, d: 0.5 });
push("sM", 38.0, 2.6, 1, 1.04);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
