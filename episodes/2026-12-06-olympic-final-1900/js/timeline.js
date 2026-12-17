// ---------- Olympic Final 1900: timeline (assets/voiceover.mp3, 38.35s; word times from assets/transcript.json) ----------
[["wg", "flat"], ["fg", "flat"]].forEach(([id, m]) => prep(id, { m }));

const twinkle = (cls, t, t1) => {
  gsap.set(`.${cls}`, { transformOrigin: CC });
  tl.from(`.${cls}`, { scale: 0, opacity: 0, duration: 0.25, ease: SPRING, stagger: 0.12 }, t);
  tl.to(`.${cls}`, { scale: 0.55, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.round((t1 - t) / 0.7)), stagger: 0.18 }, t + 0.9);
};
const bob = (sel, t0, t1, amp = 8) => {
  const n = Math.max(1, Math.round((t1 - t0) / 1.4));
  tl.to(sel, { y: -amp, duration: (t1 - t0) / (n * 2), ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1 }, t0);
};

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[6.0, 1], [18.7, -1], [28.8, 1], [36.4, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-6.0  hook: one Olympic final, both teams basically British
pop("#hkB", 0.08, { y: -30 });
pop("#hkM", 0.3, { y: 40, s: 0.7, d: 0.5 });
twinkle("hkTw", 0.8, 5.8);
bob("#hkM", 1.4, 5.6, 8);
zoomPunch("sA", 1.92, 1.05);
slap("#hkA1", 3.52, 60, -3);
slap("#hkB1", 3.96, 60, 3);
stampIn("#hkSt", 5.12, -9);
shake("#hkB1", 5.28, 6);

// ===== B 6.0-10.0  Paris 1900, only two teams
pop("#pbTag", 6.1, { y: -24 });
pop("#pbCard", 6.1, { y: -30 });
heavyDrop("#pbT", 6.3);
zoomPunch("sB", 6.88, 1.05);
layDown(".pbS", 8.1, 0.2, 40);
shake("#pbSl", 9.6, 5);

// ===== C 10.0-18.7  touring club vs "French" side
pop("#pcTag", 10.05, { y: -24 });
pop("#wg", 10.1, { y: 40 });
pop("#fg", 10.3, { y: 40 });
alive("wg", 10.0, 18.7);
alive("fg", 10.0, 18.7, 3);
slap("#wTc", 11.6, 60, -3);
pop("#vsB", 13.84, { y: 0, s: 0.4, d: 0.3 });
slap("#fTc", 14.3, 60, 3);
stampIn("#bSt", 16.7, -8);
shake("#fTc", 16.86, 7);
face("fg", 16.7, { brow: [8, -8, -6], look: [-14, 0] }, 0.12);
zoomPunch("sC", 16.56, 1.05);

// ===== D 18.7-21.4  two days at a velodrome
pop("#pdTag", 18.8, { y: -24 });
slap("#vD1", 18.95, 60, -3);
slap("#vD2", 19.35, 60, 3);
pop("#vTag", 19.68, { y: 20 });
(() => {
  const kf = [];
  gsap.set("#vCy", { x: 905, y: 700 });
  for (let i = 1; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; kf.push({ x: 540 + Math.cos(a) * 365, y: 700 + Math.sin(a) * 222, duration: 2.7 / 24, ease: "none" }); }
  tl.to("#vCy", { keyframes: kf }, 18.7);
})();

// ===== E 21.4-28.8  26 all out, won by 158
pop("#peTag", 21.5, { y: -24 });
slap("#e1", 21.6, 70, -2);
pop("#e26", 23.44, { y: 0, s: 1.7, d: 0.3 });
shake("#e1", 23.5, 8);
stampIn("#eSt", 24.3, -10);
slap("#e2", 25.5, 70, 2);
pop("#e158", 26.88, { y: 0, s: 1.7, d: 0.3 });
shake("#e2", 26.95, 8);
zoomPunch("sE", 26.88, 1.04);

// ===== F 28.8-32.8  128 years
pop("#pfTag", 28.9, { y: -24 });
pop("#fC", 29.0, { y: 30 });
pop("#fL", 29.36, { y: 20 });
gsap.set("#fFill", { scaleX: 0, transformOrigin: "0% 50%" });
tl.to("#fFill", { scaleX: 1, duration: 2.8, ease: "none" }, 29.4);
gsap.set(".yT", { transformOrigin: CC });
tl.from(".yT", { scaleY: 0, opacity: 0, duration: 0.2, ease: SPRING, stagger: 0.16 }, 29.4);
gsap.set("#fM", { x: 0 });
tl.to("#fM", { x: 800, duration: 2.8, ease: "none" }, 29.4);
zoomPunch("sF", 30.88, 1.05);
pop("#fR", 31.4, { y: 20 });
pop("#fNo", 31.7, { y: 16 });

// ===== G 32.8-36.4  LA 2028, it's back
pop("#gSun", 32.9, { y: 60, s: 0.7, d: 0.5 });
pop("#gP1", 33.0, { y: 50 });
pop("#gP2", 33.2, { y: 50 });
slap("#gB", 33.15, 70, -2);
zoomPunch("sG", 34.24, 1.05);
heavyDrop("#gMd", 35.3);
stampIn("#gSt", 35.55, -8);
bob("#gSun", 33.6, 36.0, 6);

// ===== Q 36.4-38.6  quiz
pop("#qH", 36.5, { y: -20 });
layDown("#qc1,#qc2,#qc3", 36.5, 0.1);
pop("#qMed", 36.8, { y: 20, s: 0.6 });
tl.to("#qMed", { rotation: 8, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3, transformOrigin: CC }, 37.2);
zoomPunch("sQ", 37.6, 1.05);

// ===== X 38.75-38.9  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
