// ---------- timeline: cut to assets/voiceover.mp3 (40.67s, word timings from transcription) ----------
[["gregE", "flat"], ["trevE", "flat"], ["gregF", "smirk"], ["trevG", "flat"], ["mckH", "flat"]].forEach(([id, m]) => prep(id, { m }));
armPrep("gArm", 190, -20);

gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
gsap.set("#wipe", { x: -1700 });
[[3.3, 1], [6.2, -1], [9.3, 1], [11.1, -1], [15.3, 1], [16.95, -1], [19.05, 1], [22.85, -1], [25.95, 1], [30.4, -1], [34.3, 1], [36.75, -1]].forEach(([t, dir]) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.36, ease: "none" }, t - 0.18));

// A  scoreboard
pop("#sbA", 0.1, { y: -60, d: 0.45 });
tl.fromTo("#ballA", { y: -400, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: SPRING }, 1.9);
zoomPunch("sA", 1.1, 1.06);
push("sA", 0, 3.3, 1, 1.05);

// B  can't hit it
tl.fromTo("#ballB", { x: 1200 }, { x: 100, duration: 1.6, ease: "none" }, 3.5);
tl.fromTo("#trailB", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 3.7);
pop("#batB", 3.45, { y: -80, d: 0.4 });
stampIn("#xB", 5.12, 0);
shake("#sB .cam", 5.12, 12);

// C  Melbourne
pop("#cardC", 6.3, { y: 60, d: 0.45 });
zoomPunch("sC", 8.1, 1.07);
push("sC", 6.2, 3.1, 1, 1.04);

// D  final
pop("#cupD", 9.4, { y: 80, d: 0.45 });
push("sD", 9.3, 1.8, 1, 1.05);

// E  Greg walks over
tl.fromTo("#gregE", { x: -560 }, { x: 0, duration: 2.4, ease: "power2.out" }, 11.2);
pop("#trevE", 11.3, { y: 40, origin: "50% 100%" });
pop("#tagG", 11.9, { y: 30 }); pop("#tagT", 13.7, { y: 30 });
face("gregE", 14.4, { brow: [-12, 12, -4], m: "smirk" });
armTo("gArm", 14.4, 0.3, 150, -110);
idle("gregE", 11.2, 15.3, 4); idle("trevE", 11.2, 15.3, 4);
blink("trevE", 13.2);
face("trevE", 14.9, { look: [-14, 4], brow: [8, -8, -6], m: "wobble" });
push("sE", 11.1, 4.2, 1, 1.04);

// F  bowl it underarm
pop("#bubF", 15.45, { y: 40, d: 0.35 });
face("gregF", 15.45, { brow: [-12, 12, -6], m: "talk" });
face("gregF", 16.7, { m: "smirk" });
zoomPunch("sF", 16.08, 1.08);
idle("gregF", 15.3, 16.95, 4);

// G  ball rolls along the ground
tl.fromTo("#ballG", { x: 160, rotation: 0 }, { x: 940, rotation: 560, duration: 1.9, ease: "none" }, 17.05);
gsap.utils.toArray(".dustG").forEach((el, i) => tl.fromTo(el, { opacity: 0.8, scale: 0.5 }, { opacity: 0, scale: 1.4, duration: 0.5 }, 17.3 + i * 0.3));
face("trevG", 17.0, { head: [6, 2], m: "flat" });
idle("trevG", 16.95, 19.05, 4);

// H  McKechnie blocks, throws the bat
tl.fromTo("#ballH", { x: 1200, rotation: 0 }, { x: 560, rotation: -480, duration: 1.2, ease: "none" }, 19.1);
tl.to("#batH", { rotation: -6, y: -10, duration: 0.1 }, 20.35);
tl.to("#ballH", { x: 640, duration: 0.3, ease: "power2.out" }, 20.45);
face("mckH", 20.7, { brow: [-14, 14, -4], m: "frown", lid: 0.35 });
tl.to("#batH", { x: -1100, y: -900, rotation: -900, duration: 0.9, ease: "power1.in" }, 21.44);
face("mckH", 21.5, { m: "wide", brow: [14, -14, -10], eye: 1.1 });
shake("#sH .cam", 21.44, 10);
idle("mckH", 19.05, 22.85, 4);
blink("mckH", 19.8);

// I  legal, scandal
stampIn("#stL", 23.4, -6); shake("#sI .cam", 23.4, 12);
stampIn("#stS", 25.3, 5); shake("#sI .cam", 25.3, 16);

// J  quote
pop("#paperJ", 26.1, { y: 70, d: 0.45 });
zoomPunch("sJ", 28.96, 1.07);
push("sJ", 25.95, 4.4, 1, 1.04);

// K  banned
pop("#lawK", 30.5, { y: 60, d: 0.45 });
stampIn("#banK", 32.64, -10); shake("#sK .cam", 32.64, 14);

// L  one ball, one new law
pop("#ballL", 34.45, { y: 80, d: 0.4 });
pop("#lawL", 35.55, { y: 50, d: 0.35 });
zoomPunch("sL", 35.55, 1.07);

// M  question
pop("#qA", 36.85, { y: 60, d: 0.4 });
pop("#qB", 38.25, { y: 60, d: 0.4 });
tl.to("#qA", { y: -8, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 37.4);
tl.to("#qB", { y: -8, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3 }, 39.0);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
