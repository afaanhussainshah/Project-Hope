// ---------- timeline: cut to assets/voiceover.mp3 (37.56s; word timings from transcript) ----------
[["fld", "o"], ["rk", "smirk"], ["bat", "wobble"]].forEach(([id, m]) => prep(id, { m }));
gsap.set("#dBall,#eBall,#fBall,#gB1,#gB2", { x: 540, y: 410, transformOrigin: CC });
gsap.set("#iBall", { x: 200, y: 940, transformOrigin: CC });
gsap.set("#wipe", { x: -1700 });
gsap.set(".pd,.pe,.pf,.pg1,.pg2,.id,.od,.sk,.kq,.nq,.ov", { transformOrigin: CC, opacity: 0 });
gsap.set("#hq1,#hq2,#hq3,#hq4,#aStamp,#cAtk,#iStamp,#mX", { transformOrigin: CC, opacity: 0 });

// captions
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// card swipes
[[3.2, 1], [10.8, -1], [21.28, 1], [30.8, -1], [34.64, 1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));
const dots = (sel, t, gap = 0.04) => gsap.utils.toArray(sel).forEach((el, i) => tl.fromTo(el, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.18, ease: SPRING }, t + i * gap));
const run = (id, t, d, dx, y0 = 410, y1 = 1020, ex = "power3.in") => {
  tl.set("#" + id, { opacity: 1 }, t);
  tl.to("#" + id, { y: y1, duration: d, ease: "none" }, t);
  tl.to("#" + id, { x: 540 + dx, duration: d, ease: ex }, t);
  tl.to("#" + id, { rotation: 720, duration: d, ease: "none", transformOrigin: CC }, t);
};

// A
pop("#aTag", 0.1, { y: -30 }); pop("#aBoard", 0.25, { y: 40 }); pop("#aSnail", 0.7, { y: 60 });
tl.to("#sn1", { x: 18, duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: 2 }, 0.8);
stampIn("#aStamp", 2.2, -12); shake("#sA .cam", 2.2, 12);
push("sA", 0, 3.2, 1, 1.04);
// B
pop("#bBan", 3.45, { y: -40 }); pop("#bSn", 3.55, { y: 60, s: 0.8, d: 0.5 });
tl.from("#sn2K", { y: -160, opacity: 0, rotation: -20, duration: 0.35, ease: "bounce.out", transformOrigin: CC }, 4.0);
tl.to("#sn2", { x: 12, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 4.4);
zoomPunch("sB", 4.96, 1.07); push("sB", 3.2, 2.48, 1, 1.04);
// C
pop("#cBoard", 5.8, { y: -40 }); dots(".od", 6.3, 0.035);
stampIn("#cAtk", 7.1, -6); shake("#sC .cam", 7.1, 14); push("sC", 5.68, 2.96, 1, 1.04);
// D
dots(".pd", 8.85, 0.045); run("dBall", 9.1, 1.1, 0, 410, 1020, "none");
pop("#dTag", 9.9, { y: 30 }); push("sD", 8.64, 2.16, 1, 1.04);
// E
dots(".pe", 11.0, 0.04); run("eBall", 11.2, 1.3, 150);
pop("#eTag", 11.8, { y: 30 }); push("sE", 10.8, 2.08, 1, 1.04);
// F
dots(".pf", 13.5, 0.04); run("fBall", 13.7, 1.3, -150);
pop("#fTag", 13.4, { y: 30 }); push("sF", 12.88, 2.48, 1, 1.04);
// G
tl.fromTo("#gTag", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3 }, 15.4);
dots(".pg1", 15.5, 0.03); dots(".pg2", 15.5, 0.03);
run("gB1", 15.9, 1.3, 170); run("gB2", 15.9, 1.3, -170);
push("sG", 15.36, 2.48, 1, 1.04);
// H
pop("#hWrap", 17.95, { y: 60, s: 0.85, d: 0.5 });
tl.to("#hHand", { rotation: 8, transformOrigin: "50% 100%", duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 7 }, 18.3);
[["#hq1", 18.6], ["#hq2", 19.2], ["#hq3", 19.9], ["#hq4", 20.4]].forEach(([s, t]) => tl.fromTo(s, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: SPRING }, t));
push("sH", 17.84, 3.44, 1, 1.05);
// I
dots(".id", 21.4, 0.08); tl.set("#iBall", { opacity: 1 }, 21.4);
tl.to("#iBall", { x: 620, duration: 0.95, ease: "none" }, 21.7);
tl.to("#iBall", { y: 840, duration: 0.95, ease: "power1.in" }, 21.7);
tl.fromTo("#iBall", { rotation: 0 }, { rotation: 540, duration: 0.95, ease: "none" }, 21.7);
face("fld", 22.7, { m: "smile", brow: [-6, 6, -6] });
stampIn("#iStamp", 23.2, -8); shake("#sI .cam", 23.2, 12); push("sI", 21.28, 2.88, 1, 1.04);
// J
pop("#jPlate", 24.3, { y: -40 }); pop("#jGuy", 24.5, { y: 60, origin: "50% 100%" });
face("rk", 24.9, { m: "smirk", lid: 0.3 }); idle("rk", 24.16, 26.56, 5); blink("rk", 25.7);
push("sJ", 24.16, 2.4, 1, 1.04);
// K
tl.fromTo("#kRun", { x: -620, opacity: 1 }, { x: 0, duration: 0.5, ease: "power3.out" }, 26.62);
tl.to("#kRun", { x: 40, duration: 1.0, ease: "none" }, 27.2);
tl.fromTo(".sk", { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.25, transformOrigin: "100% 50%", stagger: 0.04 }, 26.7);
gsap.utils.toArray(".kq").forEach((el, i) => tl.fromTo(el, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: SPRING }, 27.8 + i * 0.18));
push("sK", 26.56, 2.32, 1, 1.04);
// L
pop("#lTitle", 28.95, { y: -30 });
gsap.utils.toArray(".ov").forEach((el, i) => tl.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, 29.0 + i * 0.02));
gsap.utils.toArray(".mid rect").forEach((el, i) => tl.fromTo(el, { scaleY: 1 }, { scaleY: 1.12, transformOrigin: "50% 100%", duration: 0.12, yoyo: true, repeat: 1 }, 29.65 + i * 0.07));
pop("#lW", 29.6, { y: 40, s: 0.6 }); shake("#lW", 30.0, 10); push("sL", 28.88, 1.92, 1, 1.04);
// M
pop("#mA", 30.95, { y: 40 }); stampIn("#mX", 31.84, -12); shake("#sM .cam", 31.84, 12);
pop("#mB", 33.2, { y: 60, d: 0.5 }); zoomPunch("sM", 33.44, 1.06);
// N
pop("#nTag", 34.75, { y: -30 }); pop("#nGuy", 34.8, { y: 60, origin: "50% 100%" });
face("bat", 35.8, { m: "wobble", brow: [14, -14, -4], eye: 1.1, look: [10, 14] });
blink("bat", 36.3); idle("bat", 34.64, 37.56, 6);
gsap.utils.toArray(".nq").forEach((el, i) => tl.fromTo(el, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: SPRING }, 35.2 + i * 0.35));
push("sN", 34.64, 2.92, 1, 1.05);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
