// ---------- timeline: cut to assets/mix.wav (36.0s; VO + presser snippets laid by tools/build_audio.py) ----------
[["gamA", "smirk"], ["gamB", "talk"], ["kohE", "smirk"], ["gavG", "flat"], ["kapH", "flat"], ["gamI", "talk"], ["kapI", "flat"], ["gamJ", "flat"],
 ["kohG", "wide"], ["gavB", "flat"], ["gamR", "wide"], ["kapR", "frown"],
 ...["a", "w", "v", "u", "j"].flatMap((p) => [0, 1, 2].map((i) => [`${p}P${i}`, "flat"]))].forEach(([id, m]) => prep(id, { m }));
armPrep("kArm", 120, -200);
gsap.set("#soK,#soG,#soXi,#wonS,#tB,#tT,#bonk,#genB,#brb,#chE,#chN,#cK1,#cK2,#cG1,#cG2,#cP", { transformOrigin: CC });
gsap.set("#gamR .legL,#gamR .legR,#kapR .legL,#kapR .legR", { transformOrigin: "50% 0%" });
gsap.set("#kBat", { transformOrigin: "50% 100%" });

// mouth flaps while a presser snippet plays
const talk = (id, t0, t1) => {
  for (let t = t0, k = 0; t < t1; t += 0.11, k++) {
    const m = k % 3 === 2 ? "flat" : k % 2 ? "o" : "talk";
    tl.set(`#${id} .m`, { opacity: 0 }, t); tl.set(`#${id} .m-${m}`, { opacity: 1 }, t + 0.001);
  }
  tl.set(`#${id} .m`, { opacity: 0 }, t1); tl.set(`#${id} .m-flat`, { opacity: 1 }, t1 + 0.001);
};
const ripBag = (sel, t) => {
  gsap.set(sel, { transformOrigin: "50% 0%" });
  tl.to(sel, { y: -60, rotation: -6, duration: 0.08, ease: "power2.out" }, t).to(sel, { y: -900, rotation: 24, x: 160, duration: 0.32, ease: "power2.in" }, t + 0.08);
};

// ---- captions ----
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});

// ---- card swipes ----
gsap.set("#wipe", { x: -1700 });
[[6.15, 1], [12.25, -1], [19.55, 1], [25.5, -1], [32.9, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-6.15  "Gambhir just roasted India's greatest captains. Without naming a single one."
pop("#gamA", 0.02, { y: 40, origin: "50% 100%" });
face("gamA", 0.1, { look: [0, 0], brow: [-10, 10, -4], m: "smirk" });
zoomPunch("sA", 1.12, 1.08);
[0, 1, 2].forEach((i) => pop(`#aF${i}`, 1.9 + i * 0.15, { y: -40 }));
face("gamA", 2.0, { look: [-22, -26], head: [-5, 0] });
face("gamA", 3.0, { look: [22, -26], head: [5, 0] });
face("gamA", 3.95, { look: [0, 0], head: [0, 0], lid: 0.35, brow: [8, -8, -6], m: "smirk" });
tl.to("#gamA .headg", { rotation: -6, duration: 0.12, yoyo: true, repeat: 3 }, 4.9);
blink("gamA", 1.5); blink("gamA", 5.6);
idle("gamA", 0, 6.15, 4);
push("sA", 0, 6.15, 1, 1.06, "50% 60%");

// ===== B 6.15-9.38  presser clip
talk("gamB", 6.2, 8.2); talk("gamB", 8.22, 9.3);
face("gamB", 6.2, { brow: [-12, 12, -4], look: [-10, 0] });
tl.to("#gamB .headg", { rotation: 4, duration: 0.25, yoyo: true, repeat: 5, ease: "sine.inOut" }, 6.3);
pop("#chE", 8.3, { y: -30 }); pop("#chN", 8.55, { y: -30 });
idle("gamB", 6.15, 9.38, 3);
push("sB", 6.15, 3.23, 1, 1.07);

// ===== W1 9.38-12.25  "Let's name them." + "So-called great captains" -> Kohli
pop("#sW1 .cam svg", 9.38, { s: 0.98, y: 0, d: 0.3 });
ripBag("#wB0", 10.75);
stampIn("#soK", 11.0, -12);
shake("#sW1 .cam", 11.0, 12);
face("wP0", 11.1, { look: [10, -10], brow: [-12, 12, 0], m: "frown" });
tl.to("#sW1 svg", { scale: 1.35, duration: 1.0, ease: "power2.inOut", transformOrigin: "24% 32%" }, 10.6);

// ===== E 12.25-16.55  Kohli: lost in NZ, lost in England
pop("#kohE", 12.3, { y: 40, origin: "50% 100%" });
face("kohE", 12.35, { look: [0, 0], brow: [-14, 14, -8], m: "smirk" });
tl.fromTo("#cK1", { y: -700, rotation: -20 }, { y: 0, rotation: -3, duration: 0.28, ease: "power3.in" }, 13.46);
shake("#sE .cam", 13.74, 10);
face("kohE", 13.8, { look: [-20, -24], brow: [10, -10, 0], m: "flat" });
tl.fromTo("#cK2", { y: -700, rotation: 20 }, { y: 0, rotation: 4, duration: 0.28, ease: "power3.in" }, 14.98);
shake("#sE .cam", 15.26, 10);
face("kohE", 15.3, { look: [20, -24], brow: [14, -14, 4], m: "wobble" });
gsap.utils.toArray("#kohE .sw").forEach((el, i) => tl.fromTo(el, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.1 }, 15.6 + i * 0.12).to(el, { y: 100, opacity: 0, duration: 0.5, ease: "power1.in" }, 15.8 + i * 0.12));
blink("kohE", 12.9);
idle("kohE", 12.25, 16.55, 4);
push("sE", 12.25, 4.3, 1, 1.05);

// ===== g1 16.55-17.95  Kohli roars... cards bonk his head
face("kohG", 16.55, { brow: [-22, 22, -10], eye: 1.12, look: [0, 0], m: "wide" }, 0.01);
shake("#g1 .cam", 16.6, 16); shake("#g1 .cam", 16.75, 12);
tl.fromTo("#g1 svg", { scale: 1 }, { scale: 1.08, duration: 0.5, ease: "power2.out", transformOrigin: "50% 50%" }, 16.55);
tl.fromTo("#bk1", { y: 0 }, { y: 950, rotation: 16, duration: 0.5, ease: "power2.in" }, 16.65);
tl.fromTo("#bk2", { y: 0 }, { y: 930, rotation: -14, duration: 0.5, ease: "power2.in" }, 16.68);
face("kohG", 17.15, { brow: [16, -16, 6], eye: 0.9, look: [-14, -20], m: "wobble", head: [-6, 18] }, 0.05);
tl.fromTo("#bonk", { scale: 0.3, opacity: 0, rotation: 0 }, { scale: 1, opacity: 1, rotation: 90, duration: 0.35, ease: SPRING }, 17.15);
tl.to("#bonk", { rotation: 180, duration: 0.45, ease: "none" }, 17.5);
shake("#g1 .cam", 17.15, 14);

// ===== W2 17.95-19.55  "So-called great captains" -> Gavaskar
ripBag("#vB1", 18.05);
stampIn("#soG", 18.3, 8);
shake("#sW2 .cam", 18.3, 12);
face("vP1", 18.4, { look: [0, -10], brow: [-10, 10, 0], m: "o" });
tl.fromTo("#sW2 svg", { scale: 1 }, { scale: 1.35, duration: 1.0, ease: "power2.inOut", transformOrigin: "50% 32%" }, 18.0);

// ===== G 19.55-24.08  Gavaskar: lost in NZ, lost in England
pop("#gavG", 19.6, { y: 40, origin: "50% 100%" });
face("gavG", 19.65, { look: [0, -6], brow: [-6, 6, -6], m: "flat" });
tl.fromTo("#cG1", { y: -700, rotation: -20 }, { y: 0, rotation: -3, duration: 0.28, ease: "power3.in" }, 20.92);
shake("#sG .cam", 21.2, 10);
face("gavG", 21.25, { look: [-20, -24], m: "frown" });
tl.fromTo("#cG2", { y: -700, rotation: 20 }, { y: 0, rotation: 4, duration: 0.28, ease: "power3.in" }, 22.36);
shake("#sG .cam", 22.64, 10);
face("gavG", 22.7, { look: [0, 10], lid: 0.45, brow: [10, -10, 4], m: "wobble" });
blink("gavG", 20.4); blink("gavG", 23.4);
idle("gavG", 19.55, 24.08, 4);
push("sG", 19.55, 4.53, 1, 1.05);

// ===== g2 24.08-25.50  Gavaskar sinks out of the commentary box (slide whistle)
face("gavB", 24.1, { look: [0, 0], eye: 1.1, brow: [-8, 8, -12], m: "o" }, 0.01);
face("gavB", 24.4, { look: [-30, 0], lid: 0.4, m: "flat" });
face("gavB", 24.55, { look: [30, 0] });
tl.to("#gavSink", { y: 700, duration: 0.85, ease: "power2.in" }, 24.55);
pop("#brb", 24.7, { y: 20 });

// ===== W3 25.50-27.00  "And Kapil Dev?" -> unbagged, stamp bounces off
ripBag("#uB2", 25.9);
face("uP2", 26.0, { look: [0, 0], brow: [-10, 10, -6], m: "smirk" });
tl.fromTo("#soXi", { scale: 1.6, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.16, ease: "power3.in" }, 26.14);
tl.to("#soXi", { y: -120, x: 200, rotation: 60, duration: 0.25, ease: "power2.out" }, 26.32).to("#soXi", { y: 1500, x: 420, rotation: 200, duration: 0.5, ease: "power2.in" }, 26.57);
tl.fromTo("#sW3 svg", { scale: 1 }, { scale: 1.3, duration: 1.0, ease: "power2.inOut", transformOrigin: "76% 32%" }, 25.55);

// ===== H 27.00-29.35  went to England... and won
pop("#kapH", 27.02, { y: 40, origin: "50% 100%" });
face("kapH", 27.05, { look: [0, -6], brow: [-6, 6, -4], m: "flat" });
tl.fromTo("#cP", { y: -700, rotation: -16 }, { y: 0, rotation: -2, duration: 0.28, ease: "power3.in" }, 27.22);
shake("#sH .cam", 27.5, 8);
stampIn("#wonS", 28.35, -10);
shake("#sH .cam", 28.35, 14);
face("kapH", 28.4, { m: "grin", brow: [-14, 14, -12], eye: 1.06, look: [0, 0] });
tl.to("#raysH", { rotation: 30, duration: 2.35, ease: "none", transformOrigin: "540px 900px" }, 27.0);
blink("kapH", 27.8);
idle("kapH", 27.0, 29.35, 4);
push("sH", 27.0, 2.35, 1, 1.05);

// ===== I 29.35-30.80  "So you've got to give it to them." ... Kapil turns
talk("gamI", 29.4, 30.75);
pop("#kapSt", 29.45, { y: 40 });
face("kapI", 29.5, { look: [0, 0], m: "flat" });
face("kapI", 30.1, { look: [-30, -8], brow: [-16, 16, 0], lid: 0.35, m: "flat" }, 0.3);
idle("gamI", 29.35, 30.8, 3);
push("sI", 29.35, 1.45, 1, 1.06);

// ===== g3 30.80-32.90  THE CHASE
tl.fromTo("#runG", { x: -300 }, { x: 1420, duration: 1.95, ease: "none" }, 30.85);
tl.fromTo("#runK", { x: -620 }, { x: 1100, duration: 1.95, ease: "none" }, 30.85);
["#runG", "#runK"].forEach((s, j) => tl.fromTo(s, { y: 0 }, { y: -36, duration: 0.11, yoyo: true, repeat: 17, ease: "sine.inOut" }, 30.85 + j * 0.05));
["gamR", "kapR"].forEach((id) => {
  tl.fromTo(`#${id} .legL`, { rotation: 30 }, { rotation: -30, duration: 0.11, yoyo: true, repeat: 17, ease: "none" }, 30.85);
  tl.fromTo(`#${id} .legR`, { rotation: -30 }, { rotation: 30, duration: 0.11, yoyo: true, repeat: 17, ease: "none" }, 30.85);
});
face("gamR", 30.85, { look: [-30, -10], eye: 1.12, brow: [16, -16, -14], m: "wide" }, 0.01);
face("kapR", 30.85, { look: [30, 0], brow: [-22, 22, 4], m: "frown" }, 0.01);
tl.fromTo("#kBat", { rotation: -30 }, { rotation: 25, duration: 0.18, yoyo: true, repeat: 9, ease: "sine.inOut" }, 30.9);
gsap.utils.toArray("#g3 .puff").forEach((el, i) => tl.fromTo(el, { x: 80 + i * 170, opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 1.4, y: -60, duration: 0.45, ease: "power1.out" }, 31.0 + i * 0.24));
tl.fromTo("#genB", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: SPRING }, 31.1);
tl.to("#genB", { rotation: -2, duration: 0.1, yoyo: true, repeat: 9 }, 31.4);

// ===== J 32.90-36.00  brave or bitter (loop)
face("gamJ", 32.95, { look: [0, -4], brow: [-8, 8, -6], m: "flat" });
pop("#tB", 33.03, { y: -60, s: 0.8 });
face("gamJ", 33.1, { look: [-26, -24], head: [-5, 0] });
pop("#tT", 33.7, { y: -60, s: 0.8 });
face("gamJ", 33.75, { look: [26, -24], head: [5, 0] });
face("gamJ", 34.7, { look: [0, 0], head: [0, 0], m: "smirk", lid: 0.3 });
tl.to("#tB,#tT", { rotation: 3, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, 34.6);
blink("gamJ", 35.3);
idle("gamJ", 32.9, 36.0, 4);
push("sJ", 32.9, 3.1, 1, 1.05, "50% 60%");

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
