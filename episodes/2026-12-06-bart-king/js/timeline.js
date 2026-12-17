// ---------- Bart King: timeline (assets/voiceover.mp3, 37.15s; word times from assets/transcript.json) ----------
prep("bk", { m: "smile" });

const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const along = (sel, pathSel, t, d, n = 16) => {
  const P = document.querySelector(pathSel), L = P.getTotalLength(), p0 = P.getPointAtLength(0), kf = [];
  gsap.set(sel, { x: 0, y: 0 });
  for (let i = 1; i <= n; i++) { const q = P.getPointAtLength((L * i) / n); kf.push({ x: q.x - p0.x, y: q.y - p0.y, duration: d / n, ease: "none" }); }
  tl.to(sel, { keyframes: kf }, t);
};
const dotsIn = (cls, t, each = 0.08) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  tl.from(`.${cls}`, { scale: 0, opacity: 0, duration: 0.22, ease: SPRING, stagger: each }, t);
};
const bob = (sel, t0, t1, a = 7) => tl.to(sel, { y: -a, duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.round((t1 - t0) / 0.8) - 1) }, t0);
const windmill = (id, t, d, a0 = 160, a1 = 380) => {
  tl.fromTo(`#${id}A`, { attr: { transform: `rotate(${a0} 20 -230)` } }, { attr: { transform: `rotate(${a1} 20 -230)` }, duration: d, ease: "power2.inOut", immediateRender: false }, t);
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[4.54, 1], [10.9, -1], [18.9, 1], [27.0, -1], [30.95, 1], [34.4, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-4.54  hook: England's best bowler was American (name held back)
pop("#hkB", 0.08, { y: -30 });
if (document.getElementById("hkTg")) pop("#hkTg", 0.02, { y: -14 });
pop("#hkb", 0.5, { y: 30 });
pop("#hkQ", 0.9, { y: 10, s: 0.5, d: 0.3 });
slap("#hkFe", 1.0, 50, -3);
slap("#hkFu", 1.3, 50, 3);
windmill("hkb", 1.5, 0.9);
tl.set("#hkbBl", { opacity: 0 }, 2.4);
tl.set("#hkbT", { opacity: 1 }, 2.4);
toss("#hkbT", 2.4, 340, 150, 120, 0.8, 360);
tl.set("#hkbT", { opacity: 0 }, 3.22);
tl.to("#hkbA", { attr: { transform: "rotate(440 20 -230)" }, duration: 0.3, ease: "power1.out" }, 2.4);
swingTo("#hkFu", 3.22, 0, 0);
tl.fromTo("#hkFuF", { rotation: 0 }, { rotation: 5, duration: 0.08, yoyo: true, repeat: 3, transformOrigin: CC }, 3.24);
zoomPunch("sA", 3.76, 1.06);
swingTo("#hkFe", 2.2, 0, 0);

// ===== B 4.54-10.9  1: Philadelphia, a serious cricket city; clubs toured England and met the counties
pop("#pbTg", 4.62, { y: -20 });
pop("#pbSk", 4.8, { y: 40 });
pop("#pbC1", 5.3, { y: -14 });
pop("#pbBt", 6.4, { y: 20 });
pop("#pbBl", 6.7, { y: -40, s: 0.4 });
tl.to("#pbBt", { rotation: 8, duration: 0.2, yoyo: true, repeat: 3, transformOrigin: "50% 100%" }, 7.0);
tl.to(["#pbBt", "#pbBl"], { opacity: 0, y: -20, duration: 0.2, ease: "power2.in" }, 7.8);
pop("#pbEn", 7.9, { y: 40 });
pop("#pbC2", 8.2, { y: -14 });
pop("#pbSh", 8.0, { y: 0, s: 0.6, d: 0.3 });
tl.to("#pbSh", { x: 540, duration: 1.8, ease: "power1.inOut" }, 8.16);
tl.to("#pbSh", { y: -9, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 5 }, 8.2);
tl.from(".sm", { y: 14, scale: 0.4, opacity: 0, duration: 0.5, stagger: 0.2, ease: "power1.out", transformOrigin: CC }, 8.3);
swingTo("#pbEnFl", 9.9, 0, 0);
gsap.set("#pbVs", { transformOrigin: CC });
stampIn("#pbVs", 10.2, 0);
shake("#sB .cam", 10.32, 7);

// ===== C 10.9-18.9  2: tall, fast, late swing on purpose
pop("#cbTg", 11.0, { y: -20 });
pop("#cb", 11.12, { y: 40 });
pop("#cbQ", 11.8, { y: 10, s: 0.5, d: 0.3 });
drawOn("#cbRuP", 12.24, 0.7, "power2.out");
tl.from("#cbRu path:not(#cbRuP)", { opacity: 0, duration: 0.2 }, 12.3);
layDown(".cbSk", 12.72, 0.12, 10);
tl.to(".cbSk", { x: -26, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 13.2);
slap("#cbDg", 14.3, 60, 2);
gsap.set("#cbBall", { opacity: 0 });
windmill("cb", 15.2, 0.85);
tl.set("#cbbBl, #cbBl", { opacity: 0 }, 16.05);
tl.set("#cbBall", { opacity: 1 }, 16.05);
drawOn("#cbPath", 16.0, 1.4, "power1.in");
along("#cbBall", "#cbPath", 16.0, 1.4);
pop("#cbLate", 17.28, { y: 10, s: 0.6, d: 0.3 });
tl.to("#cbBall", { opacity: 0, duration: 0.15 }, 17.6);
gsap.set("#cbSt", { transformOrigin: CC });
stampIn("#cbSt", 17.8, 0);
shake("#sC .cam", 17.96, 7);

// ===== D 18.9-27.0  3: 1908, age 35, 87 wickets at 11, top of the averages
pop("#dTg", 19.0, { y: -20 });
slap("#dY", 19.4, 60, -3);
slap("#dA", 20.64, 60, 3);
slap("#dW", 22.4, 60, -2);
zoomPunch("sD", 22.5, 1.05);
slap("#dR", 23.8, 60, 2);
zoomPunch("sD", 23.9, 1.05);
pop("#dL", 25.2, { y: 40 });
gsap.set("#dTop", { transformOrigin: CC });
stampIn("#dTop", 25.78, -8);
shake("#sD .cam", 25.94, 7);
tl.to("#dL1", { scale: 1.03, duration: 0.2, yoyo: true, repeat: 3, transformOrigin: CC }, 26.1);

// ===== E 27.0-31.1  4: American cricket faded, and he faded with it
pop("#eTg", 27.1, { y: -20 });
pop("#eCh", 27.3, { y: -14 });
layDown("#eB0,#eB1,#eB2,#eB3,#eB4", 27.3, 0.07, 40);
pop("#eFW", 27.6, { y: 30 });
[286, 189, 134, 84].forEach((h, i) => {
  tl.to(`#eB${i + 1} rect:nth-child(1)`, { attr: { y: 1100 - h, height: h }, duration: 0.5, ease: "power2.in" }, 28.8 + i * 0.12);
  tl.to(`#eB${i + 1} rect:nth-child(2)`, { attr: { y: 1100 - h }, duration: 0.5, ease: "power2.in" }, 28.8 + i * 0.12);
});
// he hops along the shrinking bars while fading out
[[1, 134], [2, 231], [3, 286], [4, 336]].forEach(([k, dy], i) => {
  const t = 29.6 + i * 0.36;
  tl.to("#eFW", { x: 170 * k, duration: 0.34, ease: "none" }, t);
  tl.to("#eFW", { y: dy, duration: 0.34, ease: "power1.inOut" }, t);
  tl.to("#eFW", { opacity: 1 - 0.22 * (i + 1), duration: 0.34 }, t);
});
tl.to("#eFW", { opacity: 0.1, duration: 0.3 }, 30.9);

// ===== F 31.1-34.3  his name was Bart King
pop("#sfQ", 31.05, { y: 30 });
gsap.set("#sfSp", { opacity: 1 });
flipCard("#sfQ", "#sfR", 32.08, 0.28);
pop("#sfN", 32.1, { y: 40, d: 0.36 });
dotsIn("sfd", 32.3, 0.06);
shake("#sF .cam", 32.12, 6);
alive("bk", 32.08, 34.3);
zoomPunch("sF", 32.64, 1.06);
tl.to("#sfN", { scale: 1.03, duration: 0.25, yoyo: true, repeat: 1, transformOrigin: CC }, 33.3);

// ===== Q 34.3-37.6  quiz
pop("#qTg", 34.5, { y: -14 });
pop("#qS", 34.5, { y: 30 });
pop("#qQ", 34.9, { y: 10, s: 0.5, d: 0.3 });
layDown("#qb1,#qb2,#qb3", 35.2, 0.28);
pop("#qCm", 36.4, { y: 12 });
zoomPunch("sQ", 36.4, 1.05);

// ===== X 37.6-38.05  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
