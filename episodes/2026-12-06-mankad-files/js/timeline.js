// ---------- The Mankad Files: timeline (assets/voiceover.mp3, 48.04s; word times from assets/transcript.json) ----------
[["cL", "flat"], ["cR", "flat"], ["brd", "flat"], ["fL", "flat"], ["fR", "flat"], ["iL", "flat"], ["iR", "flat"], ["mk2", "smile"]].forEach(([id, m]) => prep(id, { m }));

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes into each exhibit
gsap.set("#wipe", { x: -1700 });
[[5.6, 1], [17.84, -1], [26.72, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.6  hook: boot over the line, CHEAT? falls, bails off, the law book
gsap.set("#hk2Hand", { x: -560 });
gsap.set("#hk2Bk", { opacity: 0 });
pop("#hkB", 0.08, { y: -30 });
tl.to("#hkLeg", { x: 190, duration: 2.3, ease: "power1.inOut" }, 0.1);
tl.to("#hkSt", { y: -14, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0);
zoomPunch("sA", 2.48, 1.07);
gsap.set("#hkSt", { transformOrigin: CC });
tl.to("#hkSt", { y: 700, rotation: 28, opacity: 0, duration: 0.5, ease: "power2.in" }, 2.56);
tl.from("#hkHand", { x: -560, duration: 0.3, ease: "power3.out" }, 3.2);
toss("#hkb1", 3.5, -90, 150, 320, 0.6, -420);
toss("#hkb2", 3.53, 70, 190, 320, 0.62, 480);
shake("#sA .cam", 3.5, 6);
tl.to("#hkHand", { x: -560, duration: 0.3, ease: "power2.in" }, 3.9);
slap("#hkBk", 4.4, 80, -6);

// ===== desk scenes: title, row of bags, exhibit n lifts out
const deskAnim = (p, n, t0, tBag, rowIn) => {
  pop(`#${p}t`, t0 + 0.08, { y: -24 });
  if (rowIn) layDown(`#${p}r1,#${p}r2,#${p}r3`, t0 + 0.14, 0.07);
  gsap.set(`#${p}big`, { opacity: 0 });
  tl.set(`#${p}r${n}`, { opacity: 0 }, tBag);
  tl.set(`#${p}big`, { opacity: 1 }, tBag);
  gsap.set(`#${p}big`, { transformOrigin: CC });
  tl.fromTo(`#${p}big`, { x: ROWX[n - 1] - 540, y: 410, scale: 0.54 }, { x: 0, y: 0, scale: 1, duration: 0.42, ease: SPRING, immediateRender: false }, tBag);
};
deskAnim("d1", 1, 5.6, 6.72, true);
deskAnim("d2", 2, 17.84, 18.92, false);
deskAnim("d3", 3, 26.72, 27.96, false);

// ===== C 8.88-14.08  Sydney: the warning, out of his crease, bails off
const crease = (p, t0, t1, tHit) => {
  pop(`#${p}L`, t0 + 0.02, { y: 30 });
  pop(`#${p}R`, t0 + 0.1, { y: 30 });
  pop(`#${p}nL,#${p}nR`, t0 + 0.3, { y: 16 });
  alive(p + "L", t0, t1);
  alive(p + "R", t0, t1);
  gsap.set(`#${p}L .pupil`, { x: 14 });
  gsap.set(`#${p}R .pupil`, { x: -14 });
  armTo(p + "A", tHit - 0.2, 0.2, 170, -300, "power3.in");
  toss(`#${p}b1`, tHit, -40, 110, 240, 0.55, -380);
  toss(`#${p}b2`, tHit + 0.03, 60, 140, 240, 0.58, 420);
  shake(`#${p === "c" ? "sC" : p === "f" ? "sF" : "sI"} .cam`, tHit, 6);
  face(p + "R", tHit + 0.1, { m: "o", eye: 1.1, brow: [-10, 10, -12], look: [-20, 10] }, 0.1);
  face(p + "L", tHit + 0.3, { m: "smirk", brow: [6, -6, 0] }, 0.12);
};
crease("c", 8.88, 14.08, 13.12);
pop("#cWarn", 10.08, { y: 20 });
armTo("cA", 10.08, 0.12, 20, -430);
armTo("cA", 10.22, 0.12, 100, -410);
armTo("cA", 10.36, 0.12, 30, -430);
armTo("cA", 10.5, 0.14, 60, -420);
face("cL", 10.08, { brow: [12, -12, -8], m: "talk" }, 0.1);
face("cL", 10.8, { m: "flat" }, 0.1);
drop("#cWarn", 11.0);
pop("#cOut", 11.5, { y: -16 });
face("cR", 11.6, { look: [-10, 18] }, 0.14);
drop("#cOut", 12.7);

// ===== D 14.08-17.84  Bradman: legitimate
pop("#brd", 14.12, { y: 30 });
alive("brd", 14.08, 17.84);
pop("#brN", 14.5, { y: 16 });
face("brd", 15.84, { brow: [6, -6, -6] }, 0.12);
face("brd", 16.5, { head: [0, 10] }, 0.1);
face("brd", 16.7, { head: [0, 0], m: "smile" }, 0.1);
gsap.set("#brSt", { transformOrigin: CC });
stampIn("#brSt", 16.88, 0);
shake("#sD .cam", 17.04, 8);

// ===== F 20.88-23.92  Jaipur: Ashwin stops, Buttler out, 69
crease("f", 20.88, 23.92, 21.84);
pop("#fP", 21.1, { s: 0.6, y: 0 });
drop("#fP", 21.62);
face("fL", 21.1, { brow: [-8, 8, -6] }, 0.1);
gsap.set("#f69", { transformOrigin: CC });
pop("#f69", 22.96, { y: -20 });
zoomPunch("sF", 22.96, 1.06);

// ===== G 23.92-26.72  the IPL loses its mind
layDown("#g1,#g2,#g3,#g4", 24.16, 0.3);
shake("#sG .cam", 24.96, 8);

// ===== I 29.92-34.64  Lord's: Deepti, Dean, the farewell banner
crease("i", 29.92, 34.64, 31.2);
pop("#banW", 32.3, { y: -260, d: 0.4 });
swingTo("#ban", 32.7, 0, 4);

// ===== J 34.64-36.24  the crowd boos
layDown("#bo1,#bo2,#bo3", 35.36, 0.1);
shake("#sJ .cam", 35.4, 6);

// ===== K 36.24-37.52  seven days: SEP 24 to OCT 1
for (let k = 0; k < 7; k++) {
  gsap.set(`#pg${k}`, { transformOrigin: "50% 0%" });
  tl.to(`#pg${k}`, { y: -240, rotation: k % 2 ? 14 : -14, opacity: 0, duration: 0.14, ease: "power2.in" }, 36.62 + k * 0.1);
}
zoomPunch("sK", 37.27, 1.05);

// ===== N 37.52-41.44  the line tears out of UNFAIR PLAY and lands in RUN OUT
layDown("#lp1,#lp2", 37.56, 0.12);
gsap.set("#strip", { transformOrigin: CC });
pop("#strip", 37.7, { y: 10 });
tl.to("#strip", { y: -26, rotation: -4, duration: 0.16, ease: "power2.out" }, 38.72);
shake("#lp1", 38.72, 5);
pop("#lAr", 39.6, { y: -14 });
tl.to("#strip", { y: 470, rotation: 3, duration: 0.42, ease: "power2.inOut" }, 39.98);
tl.to("#strip", { rotation: 0, duration: 0.1, ease: "power2.out" }, 40.4);
zoomPunch("sN", 40.48, 1.05);

// ===== M 41.44-44.08  sounds like a myth. it happened.
pop("#hmB", 41.5, { y: -30 });
gsap.set("#ihSt", { transformOrigin: CC });
stampIn("#ihSt", 42.96, 0);
shake("#sM .cam", 43.12, 8);

// ===== Q 44.08-48.95  Mankad: fair or not cricket
pop("#mk2", 44.14, { y: 30 });
alive("mk2", 44.08, 48.95);
pop("#quN", 44.3, { y: -20 });
layDown("#qc1,#qc2", 45.12, 0.1);
face("mk2", 45.8, { brow: [6, -6, -6], look: [18, -4] }, 0.12);
zoomPunch("sQ", 46.88, 1.05);

// ===== X 48.95-49.4  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
