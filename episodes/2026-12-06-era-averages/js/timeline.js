// ---------- timeline: cut to assets/voiceover.mp3 (32.91s, word timings from transcription) ----------
gsap.set("#ov1,#ov2,#ov3,#hl1,#hl2,#hl3,#b50l,#b00l,#b20l,#src,#cardL,#cardR,#neq,#stumps,#yq,#qm,#qc", { transformOrigin: CC });
gsap.utils.toArray(".cap span").forEach((el) => {
  const t = +el.parentNode.dataset.start;
  tl.fromTo(el, { scale: 0.94, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.26, ease: SPRING, transformOrigin: "50% 100%" }, t);
});
// A hook
pop("#cardL", 0.1, { y: 60 }); pop("#cardR", 0.7, { y: 60 }); stampIn("#neq", 1.95, 0);
shake("#sA .cam", 1.95, 12);
// B yardstick
pop("#stumps", 4.25, { y: 60 }); pop("#yq", 5.76, { y: 60 }); pop("#qm", 8.0, { s: 0.6 });
push("sB", 4.2, 4.8, 1, 1.05, "50% 50%");
// C chart
[["#b50", "#b50l", 9.3, 250], ["#b00", "#b00l", 12.6, 530], ["#b20", "#b20l", 15.1, 810]].forEach(([b, l, t, ox]) => {
  tl.fromTo(b, { scaleY: 0, opacity: 1, svgOrigin: ox + " 1070" }, { scaleY: 1, duration: 0.5, ease: "back.out(1.1)", svgOrigin: ox + " 1070" }, t);
  pop(l, t, { y: 10 });
});
tl.from("#src", { opacity: 0, duration: 0.4 }, 9.2);
const flash = (hl, a, b) => { tl.fromTo(hl, { opacity: 0 }, { opacity: 1, duration: 0.15 }, a); tl.to(hl, { opacity: 0, duration: 0.2 }, b); };
tl.set("#ov1,#ov2,#ov3,#hl1,#hl2,#hl3", { opacity: 0 }, 0);
const show = (id, a, b) => { tl.fromTo(id, { opacity: 0, y: -40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: SPRING }, a); tl.to(id, { opacity: 0, duration: 0.2 }, b); };
show("#ov1", 18.24, 22.6); flash("#hl1", 18.3, 22.6); flash("#hl2", 20.6, 22.6);
show("#ov2", 22.72, 26.7); flash("#hl2", 22.8, 26.7); flash("#hl3", 25.1, 26.7);
tl.fromTo("#ov3", { opacity: 0, scale: 1.6, rotation: -12 }, { opacity: 1, scale: 1, rotation: -6, duration: 0.18, ease: "power3.in" }, 28.3);
shake("#sC .cam", 28.3, 12);
tl.to("#ctag", { opacity: 0, duration: 0.1 }, 18.2); tl.to("#ctag", { opacity: 1, duration: 0.2 }, 26.8);
// D question
pop("#qc", 30.15, { y: 80 });
push("sD", 30.1, 2.9, 1, 1.05, "50% 50%");
// tag slap on each scene
["a", "b", "c", "d"].forEach((s, i) => pop("#" + s + "tag", [0, 4.2, 9.0, 30.1][i] + 0.02, { y: -20, d: 0.3 }));

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
