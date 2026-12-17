// ---------- timeline: assets/vo_a.mp3 (0-35.97), clip.mp3 (36.0-40.8), vo_b.mp3 (40.85-47.74) ----------
[["stkA", "frown"], ["stkB", "o"], ["braB", "smirk"], ["stkC", "frown"], ["braC", "grin"], ["pkD", "grin"], ["pkE1", "grin"], ["pkE2", "grin"], ["pkE3", "wide"], ["rootE", "frown"],
 ["morF", "smile"], ["wilF", "smile"], ["stkH", "flat"], ["stkI", "flat"], ["bouI", "wide"], ["stkK", "grin"], ["gupL", "o"], ["stkL", "wide"], ["morM", "o"], ["wilM", "o"],
 ["stkN", "o"], ["morN", "flat"], ["butN", "flat"], ["rootN", "flat"], ["autO1", "smirk"], ["autO2", "smile"], ["attP", "flat"], ["stkP", "flat"], ["stkQ", "smirk"], ["stkR", "flat"],
 ["stkS", "grin"], ["butS", "grin"], ["arcT", "wide"], ["gupT", "o"], ["butU", "wide"], ["gupU", "o"], ["butV", "wide"], ["stkV", "grin"], ["morV", "wide"], ["wilW", "frown"],
 ["morW", "o"], ["morX", "grin"], ["wilX", "frown"], ["stkY", "smirk"], ["stkZ", "frown"]].forEach(([id, m]) => prep(id, { m }));
gsap.set(".cig,.qm,#qW,.zz", { transformOrigin: CC });
gsap.set("#stLost,#stOut,#stTied,#stTied2,#stRun,#bigSix,#cup,#cupF,#coin,#book,#cigG,.smk,[id^=bl],#ballL,#ballU,#ballK", { transformOrigin: CC });
gsap.set("#sA [id^=a6],#sZ [id^=z6],#sC [id^=sx]", { transformOrigin: CC });
gsap.set("[id^=bl]", { opacity: 0 });
gsap.set("#stkL,#stkI,#stkK,#bouI", { transformOrigin: "50% 100%" });

// ---- captions (burned in, one idea per card, key word highlighted) ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// ---- card swipes between sections (kraft panel, 0.36s) ----
gsap.set("#wipe", { x: -1700 });
[[4.87, 1], [10.57, -1], [14.26, 1], [19.06, -1], [24.97, 1], [31.9, -1], [40.85, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

const sixes = (sel, ts) => ts.forEach((t, i) => stampIn(`${sel}${i}`, t, [-4, 3, -3, 4][i]));
const blinks = (id, a, b, avoid) => { idle(id, a, b, 5); autoBlink(id, a, b, avoid || []); };
// crowd / extras bounce, each puppet offset so the row ripples
const bounce = (sel, t0, t1, amp = 14, per = 0.3) =>
  gsap.utils.toArray(sel).forEach((el, i) => {
    const off = (i * 0.083) % per;
    tl.to(el, { y: -amp, duration: per, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor((t1 - t0 - off) / per) - 1) }, t0 + off);
  });
// slow camera push on every scene so nothing sits still
[["sA", 0, 4.87], ["sB", 4.87, 2.33], ["sC", 7.2, 3.37], ["sD", 10.57, 1.83], ["sE", 12.4, 1.86], ["sF", 14.26, 2.14], ["sG", 16.4, 1.5], ["sH", 17.9, 1.16], ["sI", 19.06, 2.49],
 ["sK", 21.55, 1.55], ["sL", 23.1, 0.95], ["sM", 24.05, 0.92], ["sN", 24.97, 1.38], ["sO", 26.35, 1.65], ["sP", 28.0, 1.25], ["sQ", 29.25, 2.65], ["sR", 31.9, 1.1], ["sS", 33.0, 1.7],
 ["sT", 34.7, 1.3], ["sU", 36.0, 2.3], ["sV", 38.3, 2.55], ["sW", 40.85, 1.0], ["sX", 41.85, 1.7], ["sY", 43.55, 1.95], ["sZ", 45.5, 2.3]].forEach(([id, t, d], i) =>
  push(id, t, d, 1, i % 2 ? 1.05 : 1.04, i % 2 ? "30% 55%" : "70% 55%"));

// ===== A 0-4.87  hook
sixes("#a6", [1.1, 1.3, 1.5, 1.7]);
face("stkA", 0, { brow: [-10, 10, -10], lid: 0.45, look: [0, 18] }, 0.01);
face("stkA", 3.3, { m: "smirk", brow: [0, 0, 0], lid: 0.2, look: [-20, 4] }, 0.2);
tl.to("#stkA .sw", { opacity: 1, y: 60, duration: 0.6, stagger: 0.2 }, 0.3);
blinks("stkA", 0, 4.85);
bounce("#sA .mb", 0, 4.85, 12, 0.28);

// ===== B 4.87-7.2  2016, 19 needed
pop("#bdB", 4.95); pop("#tgB", 5.3, { y: 20 });
pop("#stkB", 5.1); pop("#braB", 5.25);
face("stkB", 6.0, { brow: [-12, 12, -10], eye: 1.06, look: [20, 0] }, 0.12);
face("braB", 6.2, { brow: [8, -8, -4], look: [-18, 0] }, 0.12);
tl.fromTo(".btB", { rotation: -10 }, { rotation: 8, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 5.3);
blinks("stkB", 4.9, 7.2); blinks("braB", 4.9, 7.2);
bounce("#sB .mb", 4.87, 7.2, 12, 0.3);

// ===== C 7.2-10.57  four sixes
sixes("#sx", [8.55, 8.75, 8.95, 9.15]);
[0, 1, 2, 3].forEach((i) => {
  const t = 8.5 + i * 0.2;
  tl.set(`#bl${i}`, { opacity: 1, x: 0, y: 0 }, t);
  tl.to(`#bl${i}`, { x: 360 + i * 40, y: -820 - i * 50, duration: 0.8, ease: "power1.out" }, t);
  tl.fromTo(".btC", { rotation: -10 }, { rotation: 70, duration: 0.12, ease: "power2.in" }, t);
  shake("#sC .cam", t + 0.04, 8);
});
face("stkC", 8.6, { brow: [-14, 14, -12], lid: 0.55, look: [0, 18], head: [0, 14] }, 0.2);
stampIn("#stLost", 9.55, -8);
blinks("stkC", 7.2, 10.5, [8.6]); blinks("braC", 7.2, 10.5);
bounce("#sC .mb", 8.5, 10.5, 22, 0.25);

// ===== D 10.57-12.4  Cardiff, Pakistan fans
pop("#bdD", 10.65); pop("#tgD", 10.9, { y: 20 }); pop("#pkD", 10.7);
armTo("pkDL", 11.0, 0.25, -70, -200); armTo("pkDR", 11.0, 0.25, 70, -280); armTo("pkDL", 11.35, 0.25, -70, -280); armTo("pkDR", 11.35, 0.25, 70, -200);
armTo("pkDL", 11.7, 0.25, -70, -200); armTo("pkDR", 11.7, 0.25, 70, -280);
blinks("pkD", 10.57, 12.4);
bounce("#sD .mb", 10.57, 12.4, 18, 0.26);

// ===== E 12.4-14.26  Pakistan win, England out
pop("#pkE1", 12.45); pop("#pkE2", 12.55);
["pkE1", "pkE2"].forEach((id, i) => tl.to(`#${id}`, { y: -34, duration: 0.24, ease: "sine.inOut", yoyo: true, repeat: 5 }, 12.7 + i * 0.07));
tl.to("#rootE", { x: -50, duration: 1.7, ease: "power1.inOut" }, 12.5);
face("rootE", 12.6, { brow: [-14, 14, -10], lid: 0.5, look: [-10, 18], head: [0, 12] }, 0.2);
pop("#tgE", 12.8, { y: 20 }); stampIn("#stOut", 13.9, -10); shake("#sE .cam", 13.9, 10);
blinks("rootE", 12.4, 14.26);

// ===== F 14.26-16.4  2019 final, the toss
pop("#tgF", 14.4, { y: 20 }); pop("#cupF", 14.5, { y: 40 }); pop("#morF", 14.5); pop("#wilF", 14.6);
tl.fromTo("#coin", { y: 0 }, { y: -300, duration: 0.55, ease: "power2.out", yoyo: true, repeat: 1 }, 15.0);
tl.fromTo("#coin", { scaleX: 1 }, { scaleX: 0.08, duration: 0.07, yoyo: true, repeat: 15, ease: "none" }, 15.0);
blinks("morF", 14.26, 16.4); blinks("wilF", 14.26, 16.4);
bounce("#sF .mb", 14.26, 16.4, 14, 0.3);

// ===== G 16.4-17.9  86/4
pop("#bdG", 16.5); pop("#tgG", 16.7, { y: 20 }); zoomPunch("sG", 17.0);
[0, 1, 2, 3].forEach((i) => tl.to(`#wk${i}`, { x: -70, duration: 1.4, ease: "none" }, 16.45));
bounce("#sG .mb", 16.4, 17.9, 7, 0.4);

// ===== H 17.9-19.06  Stokes walks in
tl.fromTo("#stkH", { x: -430 }, { x: 0, duration: 1.0, ease: "power1.out" }, 17.9);
pop("#butH", 17.95); pop("#tgH", 18.1, { y: 20 });
face("stkH", 18.3, { brow: [6, -6, -4], look: [18, 0] }, 0.12);
blinks("stkH", 17.9, 19.0);
bounce("#sH .mb", 17.9, 19.06, 16, 0.28);

// ===== I 19.06-21.55  last over
pop("#bdI", 19.12); pop("#dot0", 20.9, { s: 0.6 }); pop("#dot1", 21.2, { s: 0.6 });
tl.fromTo("#bouI", { x: 160, scale: 0.9 }, { x: 0, scale: 1, duration: 0.9, ease: "power1.out" }, 19.2);
face("stkI", 19.4, { brow: [-8, 8, -10], eye: 1.05, look: [14, 0] }, 0.12);
tl.fromTo(".btI", { rotation: 0 }, { rotation: 12, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 5 }, 19.3);
blinks("stkI", 19.06, 21.55); blinks("bouI", 19.06, 21.55);
bounce("#sI .mb", 19.06, 21.55, 12, 0.3);

// ===== K 21.55-23.1  six
face("stkK", 21.7, { brow: [8, -8, -8], eye: 1.1, look: [14, -8] }, 0.1);
tl.fromTo(".btK", { rotation: 70 }, { rotation: -60, duration: 0.18, ease: "power2.in" }, 21.8);
tl.fromTo("#ballK", { x: 0, y: 0 }, { x: 380, y: -560, duration: 0.8, ease: "power1.out" }, 21.85);
stampIn("#bigSix", 21.95, 5); zoomPunch("sK", 21.85, 1.1);
blinks("stkK", 21.55, 23.1, [21.8]);
bounce("#sK .mb", 21.85, 23.1, 26, 0.24);

// ===== g1 gag 22.5  deflection
tl.fromTo("#ballG", { x: 0, y: 0 }, { x: 150, y: -150, duration: 0.25, ease: "power1.out" }, 22.5);
shake("#g1 .cam", 22.5, 12);

// ===== L 23.1-24.05  overthrows
pop("#bdL", 23.15);
tl.to("#ballL", { x: 450, y: 30, duration: 0.3, ease: "power1.in" }, 23.2);
tl.to("#ballL", { x: 600, y: -260, duration: 0.4, ease: "power1.out" }, 23.5);
tl.fromTo("#stkL", { rotation: 0 }, { rotation: -14, duration: 0.25, ease: "power2.out" }, 23.4);
face("gupL", 23.3, { brow: [-10, 10, -10], eye: 1.1 }, 0.1);
bounce("#sL .mb", 23.1, 24.0, 8, 0.3);

// ===== M 24.05-24.97  tied
pop("#bdM", 24.1); stampIn("#stTied", 24.3, -6); shake("#sM .cam", 24.3, 10);
face("morM", 24.2, { brow: [10, -10, -10], eye: 1.1 }, 0.1); face("wilM", 24.2, { brow: [10, -10, -10], eye: 1.1 }, 0.1);
bounce("#sM .mb", 24.05, 24.97, 4, 0.5);

// ===== N 24.97-26.35  heartbeat in the dressing room
face("stkN", 25.1, { brow: [-8, 8, -14], eye: 1.08, look: [0, 10] }, 0.12);
tl.to("#stkN .sw", { opacity: 1, y: 70, duration: 0.6, stagger: 0.15, ease: "power1.in" }, 25.1);
pop("#tgN", 25.1, { y: 20 }); pop("#morN", 25.1); pop("#butN", 25.2);
zoomPunch("sN", 25.35, 1.06); zoomPunch("sN", 25.75, 1.06);
blinks("stkN", 24.97, 26.3); blinks("morN", 24.97, 26.3); blinks("butN", 24.97, 26.3);

// ===== O 26.35-28.0  the book and its authors
tl.from("#book", { scale: 0.9, rotation: -8, opacity: 0, y: 60, duration: 0.5, ease: SPRING }, 26.4);
pop("#tgO", 26.6, { y: 20 }); pop("#autO1", 26.6); pop("#autO2", 26.7);
blinks("autO1", 26.35, 28.0); blinks("autO2", 26.35, 28.0);

// ===== P 28.0-29.25  corridor, tiptoe past the sleeping attendant
tl.fromTo("#stkP", { x: 0 }, { x: 430, duration: 1.2, ease: "none" }, 28.0);
face("stkP", 28.2, { look: [18, 0], brow: [6, -6, -6] }, 0.12);
idle("stkP", 28.0, 29.2, 8);
face("attP", 28.0, { lid: 1 }, 0.01);
tl.fromTo(".snd", { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.15, yoyo: true, repeat: 3 }, 28.1);
tl.fromTo(".zz", { y: 0, opacity: 1 }, { y: -60, opacity: 0, duration: 0.9, stagger: 0.3 }, 28.0);
pop("#tgP", 28.1, { y: 20 });

// ===== Q 29.25-31.9  lights up, alone
face("stkQ", 29.3, { m: "smirk", lid: 0.5, look: [-16, 0] }, 0.2);
pop("#stkQ .cig", 29.3, { s: 0.6, y: 10, origin: "0% 50%" });
[0, 1, 2].forEach((i) => {
  tl.fromTo(`#smk${i}`, { opacity: 0, y: 30 }, { opacity: 1, y: -50, duration: 0.5, ease: "power1.out" }, 29.5 + i * 0.35);
  tl.to(`#smk${i}`, { opacity: 0, y: -150, duration: 0.6, ease: "power1.in" }, 30.2 + i * 0.35);
});
tl.fromTo("#sQ .drp", { y: 0 }, { y: 90, duration: 0.5, ease: "none", repeat: 4 }, 29.25);
blinks("stkQ", 29.25, 31.9, [29.5]);

// ===== g2 gag 29.7  big cigarette, question mark
tl.fromTo("#cigG", { scale: 0.9 }, { scale: 1.06, duration: 0.25, ease: "none" }, 29.7);
shake("#g2 .cam", 29.7, 10);

// ===== R 31.9-33.0  the walk out through the Long Room
tl.fromTo("#stkR", { y: 40, scale: 0.9 }, { y: 0, scale: 1, duration: 1.0, ease: "power1.out" }, 31.9);
face("stkR", 32.0, { brow: [6, -6, -6], look: [0, -6] }, 0.12);
idle("stkR", 31.9, 33.0, 7);
bounce("#sR .mb", 31.9, 33.0, 8, 0.24);

// ===== S 33.0-34.7  8 runs, between the wickets
pop("#bdS", 33.05); zoomPunch("sS", 33.35, 1.06);
tl.to("#stkS", { x: 70, duration: 0.45, ease: "power1.inOut" }, 33.2); tl.to("#butS", { x: -70, duration: 0.45, ease: "power1.inOut" }, 33.2);
tl.to("#stkS", { x: 0, duration: 0.45, ease: "power1.inOut" }, 33.8); tl.to("#butS", { x: 0, duration: 0.45, ease: "power1.inOut" }, 33.8);
blinks("stkS", 33.0, 34.7); blinks("butS", 33.0, 34.7);
bounce("#sS .mb", 33.0, 34.7, 16, 0.26);

// ===== T 34.7-36.0  last ball
pop("#bdT", 34.75);
tl.fromTo("#arcT", { x: -120 }, { x: 0, duration: 0.8, ease: "power1.out" }, 34.75);
face("gupT", 35.3, { brow: [-10, 10, -10], eye: 1.1 }, 0.1);
blinks("gupT", 34.7, 36.0, [35.3]); blinks("arcT", 34.7, 36.0);
bounce("#sT .mb", 34.7, 36.0, 10, 0.3);

// ===== U 36.0-38.3  run out
tl.to("#ballU", { x: 470, y: 260, duration: 0.45, ease: "power1.in" }, 36.0);
tl.fromTo("#gupUg", { x: -160 }, { x: 0, duration: 0.45, ease: "power2.out" }, 36.0);
tl.to("#bails", { y: -90, rotation: 40, duration: 0.3, ease: "power2.out" }, 36.45);
tl.to("#bails", { opacity: 0, duration: 0.1 }, 36.8);
stampIn("#stRun", 36.55, -6); shake("#sU .cam", 36.45, 12);
face("butU", 36.4, { eye: 1.1, brow: [10, -10, -10] }, 0.1);
bounce("#sU .mb", 36.0, 38.3, 12, 0.28);

// ===== V 38.3-40.85  champions
pop("#cup", 38.35, { y: 50 });
tl.fromTo("#cup", { rotation: -4 }, { rotation: 4, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 3 }, 38.5);
["butV", "stkV", "morV"].forEach((id, i) => {
  tl.to(`#${id}`, { y: -40, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 8 }, 38.4 + i * 0.08);
  armTo(`${id}L`, 38.5, 0.25, -70, -200); armTo(`${id}R`, 38.5, 0.25, 70, -280);
  armTo(`${id}L`, 38.9, 0.25, -70, -280); armTo(`${id}R`, 38.9, 0.25, 70, -200);
  armTo(`${id}L`, 39.3, 0.25, -70, -200); armTo(`${id}R`, 39.3, 0.25, 70, -280);
});
gsap.utils.toArray(".cf").forEach((el, i) => tl.fromTo(el, { y: 0 }, { y: 2300, duration: 2.2 + (i % 5) * 0.2, ease: "none" }, 38.3 + (i % 7) * 0.12));
bounce("#sV .mb", 38.3, 40.8, 30, 0.24);

// ===== W 40.85-41.85  tied again
pop("#bdW", 40.9); stampIn("#stTied2", 41.1, -5);
tl.from("#qW", { scale: 0.3, opacity: 0, duration: 0.3, ease: SPRING }, 41.2);
bounce("#sW .mb", 40.85, 41.85, 4, 0.5);

// ===== X 41.85-43.55  boundaries
pop("#cdEng", 41.9); pop("#cdNz", 42.15); pop("#morX", 42.1); pop("#wilX", 42.3);
blinks("morX", 41.85, 43.5); blinks("wilX", 41.85, 43.5);

// ===== Y 43.55-45.5  never commented
pop("#bubY", 43.65);
gsap.utils.toArray(".qm").forEach((el, i) => tl.from(el, { scale: 0.2, opacity: 0, y: 40, duration: 0.3, ease: SPRING }, 43.7 + i * 0.15));
face("stkY", 43.7, { brow: [10, -10, -8], look: [0, -8], head: [-4, 0] }, 0.2);
blinks("stkY", 43.55, 45.5, [43.7]);
bounce("#sY .mb", 43.55, 45.5, 8, 0.3);

// ===== Z 45.5-47.8  loop frame
sixes("#z6", [45.6, 45.75, 45.9, 46.05]);
face("stkZ", 45.5, { brow: [-10, 10, -10], lid: 0.45, look: [0, 18] }, 0.01);
blinks("stkZ", 45.5, 47.8);
bounce("#sZ .mb", 45.5, 47.8, 12, 0.28);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
