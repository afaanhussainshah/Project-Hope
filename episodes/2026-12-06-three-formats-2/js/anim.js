// ---------- animation kit (seek-safe: no randomness at runtime, absolute fromTo for camera) ----------
const tl = gsap.timeline({ paused: true });
const CC = "50% 50%";
// "on twos": quantise an ease to 15 steps per second so motion reads hand-animated
const twos = (dur, base = "power2.inOut") => {
  const f = gsap.parseEase(base), n = Math.max(1, Math.round(dur * 15));
  return (t) => f(Math.min(1, Math.floor(t * n + 1e-6) / n));
};
const Q = (s) => document.querySelector(s);
const QA = (s) => document.querySelectorAll(s);

// ---- multiplane camera. Each scene has layers <g id="sidL0..L3">: far, mid, actors, foreground.
const PF = [0.12, 0.42, 1, 1.75]; // parallax per layer (truck/crane)
const ZF = [0.3, 0.6, 1, 1.5]; // zoom response per layer
const DZ = [1, 0.55, 0, -0.3]; // dolly-zoom: bg swells while the actor layer holds
function camLayer(st, i) {
  return { x: -st.x * PF[i], y: -st.y * PF[i], scale: (1 + (st.z - 1) * ZF[i]) * (1 + st.dz * DZ[i]), rotation: st.r || 0 };
}
function cam(sid, init = {}) {
  const st = { x: 0, y: 0, z: 1, dz: 0, r: 0, ...init };
  const L = [0, 1, 2, 3].map((i) => "#" + sid + "L" + i).filter((s) => Q(s));
  L.forEach((s) => gsap.set(s, { svgOrigin: "540 960", ...camLayer(st, +s.slice(-1)) }));
  const C = {
    st,
    to(t, d, tgt, ease = "sine.inOut") {
      const from = { ...st };
      Object.assign(st, tgt);
      L.forEach((s) => { const i = +s.slice(-1); tl.fromTo(s, camLayer(from, i), { ...camLayer(st, i), duration: d, ease }, t); });
      return C;
    },
    // whip: fast truck on twos with a little overshoot
    whip(t, d, tgt) { return C.to(t, d, tgt, twos(d, "back.out(1.4)")); },
  };
  return C;
}
// screen shake on the scene's camera div
const shake = (sid, t, a = 12) => {
  const s = `#${sid} .cam`;
  tl.fromTo(s, { x: 0, y: 0 }, { x: a, y: -a * 0.6, duration: 0.04 }, t).to(s, { x: -a * 0.7, y: a * 0.5, duration: 0.04 }, t + 0.04).to(s, { x: a * 0.3, y: a * 0.2, duration: 0.04 }, t + 0.08).to(s, { x: 0, y: 0, duration: 0.05 }, t + 0.12);
};

// ---- theatre entrances
// hung prop drops in on its string and keeps swaying
function dropIn(id, t, fromY = -700, sw = 3) {
  const el = Q("#" + id);
  if (!el) return;
  const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(el.getAttribute("transform"));
  const x = +m[1], y = +m[2];
  el.removeAttribute("transform");
  gsap.set(el, { x, y: y + fromY });
  tl.to(el, { y, duration: 0.42, ease: twos(0.42, "back.out(1.6)") }, t);
  sway("#" + id, t + 0.2, t + 8, sw, 1.3);
}
function sway(sel, t0, t1, amp = 2.5, period = 1.4) {
  QA(sel + " > .sw").forEach((el, k) => {
    gsap.set(el, { svgOrigin: "0 0", rotation: -amp });
    const n = Math.max(1, Math.floor((t1 - t0) / period));
    tl.fromTo(el, { rotation: -amp }, { rotation: amp, duration: period, ease: "sine.inOut", yoyo: true, repeat: n - 1 }, t0 + k * 0.17);
  });
}
// rod puppet / card rises from below the stage line
const rise = (sel, t, dy = 420, d = 0.36) => { gsap.set(sel, { opacity: 0 }); tl.set(sel, { opacity: 1 }, t); tl.fromTo(sel, { y: dy }, { y: 0, duration: d, ease: twos(d, "back.out(1.3)") }, t); };
// rod fans bounce
function bounce(sel, t0, t1, h = 16, per = 0.34) {
  QA(sel).forEach((el, i) => {
    const n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo(el, { y: 0 }, { y: -h * (0.6 + ((i * 7) % 5) * 0.12), duration: per / 2, ease: "sine.out", yoyo: true, repeat: n * 2 - 1 }, t0 + ((i * 37) % 9) * 0.03);
  });
}
// placard value flip (card turns on its string)
function flipVal(id, t, to, from = 0) {
  const card = `#${id} .sw`;
  gsap.set(card, { transformOrigin: "50% 50%" });
  tl.to(card, { scaleX: 0, duration: 0.09, ease: "power2.in" }, t);
  tl.set(`#${id} .v${from}`, { opacity: 0 }, t + 0.09);
  tl.set(`#${id} .v${to}`, { opacity: 1 }, t + 0.09);
  tl.to(card, { scaleX: 1, duration: 0.14, ease: twos(0.14, "back.out(2)") }, t + 0.09);
}
// rubber stamp tool presses the print on
function stampPress(id, t) {
  gsap.set("#" + id, { opacity: 0 });
  tl.fromTo(`#${id}T .tl`, { y: -520, opacity: 1 }, { y: 40, duration: 0.2, ease: twos(0.2, "power3.in") }, t - 0.2);
  tl.set("#" + id, { opacity: 1 }, t);
  tl.to(`#${id}T .tl`, { y: -700, duration: 0.3, ease: twos(0.3, "power2.in") }, t + 0.12);
  tl.set(`#${id}T .tl`, { opacity: 0 }, t + 0.44);
}
// tile/card slap from a slight height with a settle (new: lands on twos with a 2-step settle)
const land = (sel, t, r = -6) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.fromTo(sel, { scale: 1.35, rotation: r * 2, opacity: 0 }, { scale: 1, rotation: r * 0.3, opacity: 1, duration: 0.18, ease: twos(0.18, "power3.in") }, t);
  tl.to(sel, { rotation: 0, duration: 0.14, ease: twos(0.14, "sine.out") }, t + 0.18);
};

// ---- puppets
const J = (pid, cls) => `#${pid} .${cls}`;
function rigF(pid) {
  const o = (c, v) => Q(J(pid, c)) && gsap.set(J(pid, c), { svgOrigin: v });
  o("aL", "-88 -192"); o("aL .fo", "-88 -80"); o("aR", "88 -192"); o("aR .fo", "88 -80");
  o("lL", "-36 2"); o("lL .sh", "-36 128"); o("lR", "36 2"); o("lR .sh", "36 128");
  o("hd", "0 -232"); o("up", "0 0");
  faceSetup(pid);
  poseNow(pid, { aL: [8, 0], aR: [-8, 0] });
}
function rigS(pid) {
  const o = (c, v) => Q(J(pid, c)) && gsap.set(J(pid, c), { svgOrigin: v });
  ["aF", "aB"].forEach((a) => { o(a, "0 -192"); o(a + " .fo", "0 -80"); });
  ["lF", "lB"].forEach((a) => { o(a, "0 2"); o(a + " .sh", "0 128"); });
  o("hd", "0 -232"); o("up", "0 0");
  faceSetup(pid);
  poseNow(pid, { aF: [-6, -10], aB: [8, -6], lF: [-4, 4], lB: [6, 4] });
}
function faceSetup(pid) {
  ["bL", "bR", "eyes", "bk", "mth"].forEach((c) => Q(J(pid, c)) && gsap.set(J(pid, c), { transformOrigin: CC }));
}
const LIMBS = { aF: 1, aB: 1, lF: 1, lB: 1, aL: 1, aR: 1, lL: 1, lR: 1 };
const sub = (k) => (k[0] === "a" ? ".fo" : ".sh");
function poseNow(pid, o) {
  for (const k in o) {
    if (!LIMBS[k]) gsap.set(J(pid, k), { rotation: o[k] });
    else { gsap.set(J(pid, k), { rotation: o[k][0] }); gsap.set(J(pid, k + " " + sub(k)), { rotation: o[k][1] }); }
  }
}
function pose(pid, t, d, o, base = "power2.inOut") {
  const ease = twos(d, base);
  for (const k in o) {
    if (!LIMBS[k]) tl.to(J(pid, k), { rotation: o[k], duration: d, ease }, t);
    else {
      tl.to(J(pid, k), { rotation: o[k][0], duration: d, ease }, t);
      tl.to(J(pid, k + " " + sub(k)), { rotation: o[k][1], duration: d, ease }, t);
    }
  }
}
// expressions: mouth card, brows (rot,y for left/right), eye scale, pupil offset
const FACES = {
  calm: { m: 0, b: [0, 0, 0, 0], e: 1 },
  happy: { m: 1, b: [0, -8, 0, -8], e: 1 },
  smile: { m: 0, b: [0, -4, 0, -4], e: 1 },
  ooh: { m: 2, b: [0, -12, 0, -12], e: 1.08 },
  shock: { m: 5, b: [0, -20, 0, -20], e: 1.22 },
  bored: { m: 3, b: [0, 6, 0, 6], e: 0.5 },
  sad: { m: 4, b: [-16, -4, 16, -4], e: 0.9 },
  angry: { m: 4, b: [16, 4, -16, 4], e: 0.9 },
  smug: { m: 6, b: [0, 2, -10, -12], e: 0.8 },
  grit: { m: 1, b: [16, 4, -16, 4], e: 0.85 },
  flat: { m: 3, b: [0, 0, 0, 0], e: 0.85 },
  wow: { m: 1, b: [0, -18, 0, -18], e: 1.18 },
};
function face(pid, t, name, d = 0.12) {
  const f = FACES[name];
  tl.set(J(pid, "mth > g"), { opacity: 0 }, t);
  tl.set(J(pid, "mth .m" + f.m), { opacity: 1 }, t);
  tl.fromTo(J(pid, "mth"), { scale: 0.7 }, { scale: 1, duration: 0.12, ease: "back.out(2)" }, t);
  if (Q(J(pid, "bL"))) tl.to(J(pid, "bL"), { rotation: f.b[0], y: f.b[1], duration: d, ease: twos(d) }, t);
  if (Q(J(pid, "bR"))) tl.to(J(pid, "bR"), { rotation: f.b[2], y: f.b[3], duration: d, ease: twos(d) }, t);
  tl.to(J(pid, "eyes"), { scale: f.e, duration: d, ease: twos(d) }, t);
}
const look = (pid, t, dx, dy = 0, d = 0.14) => tl.to(J(pid, "pu"), { x: dx, y: dy, duration: d, ease: twos(d) }, t);
const blink = (pid, t) => tl.to(J(pid, "bk"), { scaleY: 0.08, duration: 0.05, yoyo: true, repeat: 1, ease: "none" }, t);
// life: blinks on a per-puppet rhythm + breathing torso + micro head tilt
function alive(pid, t0, t1, k = 0, breath = true) {
  for (let t = t0 + 0.5 + (k % 5) * 0.23; t < t1 - 0.2; t += 1.9 + (k % 3) * 0.45) blink(pid, t);
  if (breath) {
    const per = 0.9 + (k % 3) * 0.15, n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo(J(pid, "up"), { y: 0 }, { y: -6, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1 }, t0);
  }
}
// whole-puppet hop (place group id)
// hop: works on an inner wrapper so the place group's own transform is untouched
const hop = (sel, t, h = 60, d = 0.36) => {
  tl.fromTo(sel, { y: 0 }, { y: -h, duration: d / 2, ease: "power2.out" }, t).to(sel, { y: 0, duration: d / 2, ease: "power2.in" }, t + d / 2);
};
// front walk/run cycle in place
function walkF(pid, t0, t1, step = 0.26, amp = 1) {
  let k = 0;
  for (let t = t0; t < t1 - 0.05; t += step, k++) {
    const a = k % 2 ? 1 : -1;
    pose(pid, t, step, { lL: [6 * a * amp, (a > 0 ? 34 : 0) * amp], lR: [-6 * a * amp, (a < 0 ? -34 : 0) * amp], aL: [8 + 14 * a * amp, 10], aR: [-8 + 14 * a * amp, -10] }, "sine.inOut");
  }
}
// side run cycle
function runS(pid, t0, t1, step = 0.2, amp = 1) {
  let k = 0;
  for (let t = t0; t < t1 - 0.05; t += step, k++) {
    const a = k % 2 ? 1 : -1;
    pose(pid, t, step, { lF: [-36 * a * amp, a > 0 ? 70 : 12], lB: [36 * a * amp, a < 0 ? 70 : 12], aF: [40 * a * amp, -60], aB: [-40 * a * amp, -60], up: -8 }, "sine.inOut");
  }
}
// side delivery: release at t (bowling arm aF goes over the top)
function bowlS(pid, t) {
  pose(pid, t - 0.4, 0.22, { aF: [60, -10], aB: [-150, -10], lF: [-46, 30], lB: [24, 40], up: 8 });
  pose(pid, t - 0.18, 0.18, { aF: [190, 0], aB: [-40, -30], lF: [-30, 0], lB: [40, 60], up: -6 }, "power2.in");
  pose(pid, t, 0.26, { aF: [330, -10], aB: [20, -40], up: -22, lB: [50, 80] }, "power2.out");
  pose(pid, t + 0.32, 0.3, { aF: [360, -10], aB: [8, -6], lF: [-4, 4], lB: [6, 4], up: 0 });
}
// arms-up cheer with shakes
function cheerF(pid, t0, t1) {
  pose(pid, t0, 0.16, { aL: [150, 20], aR: [-150, -20] });
  for (let t = t0 + 0.16; t < t1 - 0.2; t += 0.24) pose(pid, t, 0.12, { aL: [(t * 10) % 2 > 1 ? 160 : 140, 30], aR: [(t * 10) % 2 > 1 ? -140 : -160, -30] }, "sine.inOut");
}
const shrugF = (pid, t) => { pose(pid, t, 0.18, { aL: [36, 110], aR: [-36, -110], hd: -8 }); };
const restF = (pid, t, d = 0.2) => pose(pid, t, d, { aL: [8, 0], aR: [-8, 0], hd: 0, lL: [0, 0], lR: [0, 0] });
const nod = (pid, t, n = 2) => { for (let i = 0; i < n; i++) pose(pid, t + i * 0.24, 0.12, { hd: i % 2 ? 0 : 7 }); pose(pid, t + n * 0.24, 0.12, { hd: 0 }); };
const headShake = (pid, t, n = 3) => { for (let i = 0; i < n; i++) pose(pid, t + i * 0.16, 0.08, { hd: i % 2 ? 6 : -6 }); pose(pid, t + n * 0.16, 0.1, { hd: 0 }); };

// ---- foreground sweep transitions (the reference's lens-wiping foliage). kind: grass | trunk | pillar
function fgSweep(kind, t, dir = 1) {
  const s = "#fg-" + kind;
  tl.set(s, { visibility: "visible" }, t - 0.2);
  tl.fromTo(s, { x: dir > 0 ? 1180 : -1900 }, { x: dir > 0 ? -1900 : 1180, duration: 0.42, ease: "none" }, t - 0.21);
  tl.set(s, { visibility: "hidden" }, t + 0.22);
}
// captions: torn card drops a few px, lands rotated, settles straight (on twos)
function captions() {
  gsap.utils.toArray(".cap span").forEach((el, i) => {
    const t = +el.parentNode.dataset.start, r = i % 2 ? 1.6 : -1.6;
    tl.fromTo(el, { y: -26, rotation: r * 2.2, opacity: 0 }, { y: 0, rotation: r, opacity: 1, duration: 0.16, ease: twos(0.16, "power3.in"), transformOrigin: "50% 100%" }, t);
    tl.to(el, { rotation: r * 0.35, duration: 0.2, ease: twos(0.2, "sine.out") }, t + 0.16);
  });
}
