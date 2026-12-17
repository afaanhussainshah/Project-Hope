// ---------- The Fab Four, Away From Home: timeline (assets/voiceover.mp3, 38.43s; word times from assets/transcript.json) ----------
[["aK", "smile"], ["aS", "smile"], ["aR", "smile"], ["aW", "smile"], ["eW", "flat"], ["fS", "smile"], ["fR", "smile"], ["fK", "smile"], ["fW", "smile"]].forEach(([id, m]) => prep(id, { m }));

const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
// chart rows: name plate pops, bar grows, value lands
const rowIn = (p, k, t) => {
  pop(`#${p}p${k}`, t, { y: 20 });
  gsap.set(`#${p}b${k}`, { attr: { width: 0 } });
  tl.to(`#${p}b${k}`, { attr: { width: bw(AVG[k][0]) }, duration: 0.45, ease: "power2.out" }, t + 0.1);
  pop(`#${p}v${k}`, t + 0.42, { y: 10, s: 0.9, d: 0.3 });
};
// away value: bar shrinks to the away average, the number swaps
const shrink = (p, k, t) => {
  tl.to(`#${p}b${k}`, { attr: { width: bw(AVG[k][1]) }, duration: 0.5, ease: "power2.inOut" }, t);
  tl.to(`#${p}v${k}`, { opacity: 0, duration: 0.12 }, t);
  tl.to(`#${p}w${k}`, { opacity: 1, duration: 0.2 }, t + 0.42);
};
const slot = (p, k, t, y) => tl.to(`#${p}r${k}`, { y, duration: 0.5, ease: "back.out(1.2)" }, t);

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[5.92, 1], [14.4, -1], [25.5, 1], [36.1, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.92  hook: the four, ranked by career, then the order flips when it's away only
pop("#hkB", 0.08, { y: -30 });
[["K", 0.48], ["S", 1.12], ["R", 1.6], ["W", 2.24]].forEach(([k, t], i) => {
  pop(`#hk${k}`, t, { y: 40 });
  pop(`#hkC .rc:nth-child(${i + 1})`, t, { y: -14, s: 0.8, d: 0.3 });
  alive("a" + k, t, 5.92);
});
pop("#hkDa", 3.0, { y: 14 });
pop("#hkDb", 3.4, { y: 14 });
[["K", 450], ["S", -225], ["R", -225]].forEach(([k, dx]) => {
  tl.to(`#hk${k}`, { x: dx, duration: 0.55, ease: "power2.inOut" }, 4.3);
  tl.to(`#hk${k}`, { y: -26, duration: 0.27, ease: "power2.out", yoyo: true, repeat: 1 }, 4.3);
});
shake("#sA .cam", 4.88, 6);

// ===== B 5.92-14.4  1: career averages
pop("#bTg", 6.0, { y: -20 });
[["S", 7.68], ["W", 9.36], ["R", 11.12], ["K", 12.48]].forEach(([k, t]) => rowIn("b", k, t));
pop("#bD", 6.4, { y: 12 });

// ===== C 14.4-16.7  2: remove every home Test
pop("#cTg", 14.5, { y: -20 });
pop("#cHome", 14.6, { y: 30 });
drawOn("#cX", 15.1, 0.4, "power2.out");
pop("#cD", 14.85, { y: 12 });
toss("#cHome", 15.7, 900, 140, 220, 0.7, 360);
tl.to("#cX", { opacity: 0, duration: 0.2 }, 15.9);

// ===== D 16.7-25.5  3: away only: Smith barely moves, Root climbs, Kohli drops, Williamson hidden
pop("#dTg", 16.8, { y: -20 });
layDown("#dSr,#dWr,#dRr,#dKr", 16.8, 0.05, 10);
pop("#dD", 17.0, { y: 12 });
pop("#dQ", 17.2, { y: -20 });
shrink("d", "S", 17.45);
shrink("d", "R", 19.85);
slot("d", "R", 21.95, -ROWH);
slot("d", "W", 21.95, ROWH);
shrink("d", "K", 23.5);
slot("d", "K", 24.2, -ROWH);
slot("d", "W", 24.2, 2 * ROWH);
zoomPunch("sD", 22.1, 1.04);

// ===== E 25.5-32.3  4: Williamson, home 66 vs away 41, second to last
pop("#eW", 25.55, { y: 30 });
alive("eW", 25.5, 32.3);
pop("#eTg", 25.6, { y: -20 });
slap("#eH", 26.8, 60, -3);
face("eW", 26.9, { m: "smile" }, 0.1);
slap("#eA", 28.4, 60, 3);
face("eW", 28.9, { m: "frown", brow: [8, -8, -2] }, 0.12);
gsap.set("#eAh", { opacity: 0 });
pop("#eR1", 30.0, { y: 14 });
drawOn("#eAr", 30.4, 0.5, "power2.out");
tl.to("#eAh", { opacity: 1, duration: 0.1 }, 30.88);
pop("#eR2", 31.25, { y: 14, s: 0.8 });
shake("#sE .cam", 31.3, 8);

// ===== F 32.3-36.1  the away order on a podium
layDown("#fbS,#fbR,#fbK,#fbW", 32.4, 0.12, 40);
layDown("#fwS,#fwR,#fwK,#fwW", 32.55, 0.12, 40);
["S", "R", "K", "W"].forEach((k) => alive("f" + k, 32.5, 36.1));
gsap.set("#fSt", { transformOrigin: CC });
stampIn("#fSt", 35.2, 0);
shake("#sF .cam", 35.36, 8);

// ===== Q 36.1-38.5  who travels best
pop("#quH", 36.2, { y: -20 });
layDown("#qc1,#qc2,#qc3,#qc4", 36.35, 0.06);
zoomPunch("sQ", 37.3, 1.04);

// ===== X 38.6-38.9  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
