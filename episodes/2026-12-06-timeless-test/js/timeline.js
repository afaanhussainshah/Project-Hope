// ---------- The Test Stopped for a Boat: timeline (assets/voiceover.mp3, 39.0s; word times from assets/transcript.json) ----------
const drawOn = (sel, t, d, ease = "none") => {
  const el = document.querySelector(sel), L = el.getTotalLength();
  gsap.set(el, { attr: { "stroke-dasharray": `${f1(L)} ${f1(L + 20)}`, "stroke-dashoffset": f1(L) } });
  tl.to(el, { attr: { "stroke-dashoffset": 0 }, duration: d, ease }, t);
};
const bob = (sel, t0, t1, amp = 6, each = 0.7) => {
  const n = Math.max(1, Math.round((t1 - t0) / each));
  tl.to(sel, { y: "+=" + amp, duration: (t1 - t0) / (n * 2), ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1 }, t0);
};
const smoke = (cls, t0, t1) => {
  gsap.set(`.${cls}`, { transformOrigin: CC, scale: 0.5, opacity: 0 });
  tl.to(`.${cls}`, { opacity: 0.9, scale: 1, y: -50, duration: 0.7, ease: "power1.out", stagger: 0.35, repeat: Math.floor((t1 - t0) / 1.4), repeatDelay: 0 }, t0);
};

// card swipes between acts
gsap.set("#wipe", { x: -1700 });
[[5.0, 1], [18.1, -1], [30.5, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// ===== A 0-5.0  hook: 42 short, boat leaving
pop("#hkB", 0.06, { y: -30 });
slap("#hkS", 0.4);
stampIn("#hkC", 0.8, -10);
bob("#hkSh", 0.5, 3.3, 5);
smoke("hkshipsm", 0.6, 4.6);
zoomPunch("sA", 0.82, 1.05);
tl.to("#hkSh", { x: 1100, duration: 1.5, ease: "power2.in" }, 3.4);
shake("#hkC", 3.5, 6);

// ===== B 5.0-8.1  Durban, March 1939
gsap.set("#dbPin", { transformOrigin: "50% 100%" });
slap("#dbBoard", 5.1, 50);
tl.fromTo("#dbPin", { y: -420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power3.in" }, 5.3);
tl.to("#dbPin", { scaleY: 0.9, duration: 0.07 }, 5.58).to("#dbPin", { scaleY: 1, duration: 0.25, ease: SPRING }, 5.65);
pop("#dbDate", 6.1, { y: 24 });
zoomPunch("sB", 6.6, 1.05);

// ===== C 8.1-13.0  1. timeless test
pop("#tlH", 8.15, { y: -20 });
pop("#clk", 8.3, { y: 40 });
tl.to("#clMin", { rotation: 360, svgOrigin: "540 790", duration: 1.6, ease: "none" }, 8.4);
drawOn("#clx1", 9.85, 0.18);
drawOn("#clx2", 10.05, 0.18);
shake("#sC .cam", 10.2, 8);
stampIn("#clSt", 10.2, -2);
tl.to("#clk", { y: 80, opacity: 0, scale: 0.9, duration: 0.3, ease: "power2.in" }, 11.3);
tl.to("#clSt", { opacity: 0, duration: 0.2 }, 11.5);
tl.fromTo("#tro", { y: -300, scale: 1.1, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.25, ease: "power3.in" }, 11.6);
tl.to("#tro", { scaleY: 0.96, duration: 0.07 }, 11.85).to("#tro", { scaleY: 1, duration: 0.22, ease: SPRING }, 11.92);
bob("#tro", 12.2, 13.0, 8, 0.8);

// ===== D 13.0-18.2  2. day after day
pop("#dyH", 13.05, { y: -20 });
gsap.set(".dcell", { transformOrigin: CC });
tl.from(".dcell", { scale: 0.9, opacity: 0, y: 24, duration: 0.3, ease: SPRING, stagger: 0.11 }, 13.2);
gsap.set("#dyCl", { opacity: 0 });
tl.fromTo("#dyCl", { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: SPRING }, 14.55);
tl.to(".rain", { opacity: 1, y: 40, duration: 0.5, ease: "none", stagger: 0.05, repeat: 2, yoyo: false }, 14.8);
tl.to("#dyCl", { opacity: 0, y: -40, duration: 0.25 }, 15.45);
tl.set(".rain", { opacity: 0 }, 15.5);
stampIn("#dyRs", 15.5, -4);
tl.to("#dyRs", { opacity: 0, duration: 0.2 }, 16.5);
layDown("#dsA,#dsB,#dsC,#dsD", 16.75, 0.28);
zoomPunch("sD", 17.4, 1.04);

// ===== E 18.2-26.0  3. the target
pop("#tgH", 18.25, { y: -20 });
slap("#tgF", 18.5, 80);
gsap.set("#tgB", { opacity: 0 });
tl.from("#tgBar", { opacity: 0, y: 30, duration: 0.35, ease: SPRING }, 20.6);
tl.to("#tgFill", { attr: { width: 770 }, duration: 1.5, ease: "power2.inOut" }, 22.0);
flipCard("#tgF", "#tgB", 23.5, 0.32);
tl.fromTo("#tgB", { opacity: 0 }, { opacity: 1, duration: 0.01 }, 23.5);
zoomPunch("sE", 23.7, 1.05);
gsap.set("#tgGap", { transformOrigin: CC });
tl.fromTo("#tgGap", { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power3.in" }, 24.4);
stampIn("#tgLeft", 24.6, -3);
tl.to("#tgGap", { opacity: 0.4, duration: 0.25, yoyo: true, repeat: 5, ease: "none" }, 25.0);

// ===== F 26.0-28.3  4. the ship
pop("#shH", 26.05, { y: -20 });
smoke("shpsm", 26.2, 28.3);
bob("#wvB", 26.0, 28.3, 10, 0.6);
bob("#wvF", 26.0, 28.3, -12, 0.5);
bob("#shShip", 26.1, 28.3, 8, 0.6);
pop("#shClkI", 26.3, { y: 20, s: 0.85 });
tl.to("#shMin", { rotation: 300, svgOrigin: "850 700", duration: 1.6, ease: "none" }, 26.5);
tl.to("#shShip", { x: 180, duration: 2.2, ease: "power1.in" }, 26.1);

// ===== G 28.3-30.6  handshake and a draw
tl.from("#hsShake", { x: 0, opacity: 0, duration: 0.01 }, 28.35);
tl.from("#hsShake > g:first-child", { x: -700, duration: 0.36, ease: "power3.out" }, 28.4);
tl.from("#hsShake > g:last-child", { x: 700, duration: 0.36, ease: "power3.out" }, 28.4);
tl.to("#hsShake", { y: 22, duration: 0.11, ease: "sine.inOut", yoyo: true, repeat: 7 }, 28.9);
shake("#sG .cam", 28.76, 6);
stampIn("#hsSt", 29.8, -5);
zoomPunch("sG", 29.8, 1.05);

// ===== H 30.6-33.0  twelve days
slap("#tvBoard", 30.7, 70);
pop("#tvL", 31.0, { y: 30 });
tl.from("#tvAr", { scaleX: 0, opacity: 0, transformOrigin: "0% 50%", duration: 0.3, ease: SPRING }, 31.4);
pop("#tvR", 31.7, { y: 30 });
zoomPunch("sH", 31.9, 1.05);

// ===== I 33.0-36.1  no test since
gsap.set("#nsLoop", { opacity: 0 });
tl.fromTo("#nsLoop", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, transformOrigin: CC, duration: 0.35, ease: SPRING }, 33.1);
drawOn("#nsBan", 34.5, 0.4, "power2.out");
drawOn("#nsSl", 34.85, 0.2, "power2.in");
shake("#sI .cam", 35.0, 8);
pop("#nsCard", 34.7, { y: 30 });

// ===== Q 36.1-39.0  quiz
pop("#quH", 36.15, { y: -20 });
layDown("#qc1,#qc2", 36.8, 0.14);
zoomPunch("sQ", 37.6, 1.04);

// ===== X 40.3-40.75  back to the first frame (loop)

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
