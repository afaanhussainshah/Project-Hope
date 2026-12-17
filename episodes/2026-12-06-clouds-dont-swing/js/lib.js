// ---------- deterministic helpers ----------
let seed = 11;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const C = {
  paper: "#F6F1E4", ink: "#1B1B1B", gold: "#E3B23C", red: "#B3261E", stamp: "#C1121F",
  kraft: "#C9A25E", kraft2: "#D69E73", kraftD: "#A67C44", green: "#174D3A", dgreen: "#143D30",
  sky: "#A9C8D8", sky2: "#B8D2DF", pitch: "#6F9A4B", pitchD: "#628C42", blue: "#2F5DA8", navy: "#1C2B3A",
  pak: "#2E7D32", saf: "#1E6B3A", brick: "#B5523B", brickD: "#8F3F2E", steel: "#4F6D7A", wood: "#8A5A33",
};
const svg = (inner, bg) =>
  `<svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><rect width="1080" height="1920" fill="${bg}"/>${inner}</svg>`;
const put = (id, html) => (document.querySelector("#" + id + " .cam").innerHTML = html);
const tx = (x, y, s, str, fill, anc = "middle", ex = "") =>
  `<text x="${x}" y="${y}" font-family="Anton" font-size="${s}" fill="${fill}" text-anchor="${anc}" ${ex}>${str}</text>`;
const tw = (x, y, s, str, fill, anc = "middle", ex = "") =>
  `<text x="${x}" y="${y}" font-family="Special Elite" font-size="${s}" fill="${fill}" text-anchor="${anc}" ${ex}>${str}</text>`;
const G = (id, inner, tr = "") => `<g id="${id}"${tr ? ` transform="${tr}"` : ""}>${inner}</g>`;
const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;

function torn(x, y, w, h, j = 8, step = 50) {
  const p = [];
  for (let i = 0; i <= w; i += step) p.push([x + Math.min(i, w), y + (rnd() - 0.5) * j]);
  for (let i = step; i <= h; i += step) p.push([x + w + (rnd() - 0.5) * j, y + Math.min(i, h)]);
  for (let i = w - step; i >= 0; i -= step) p.push([x + Math.max(i, 0), y + h + (rnd() - 0.5) * j]);
  for (let i = h - step; i > 0; i -= step) p.push([x + (rnd() - 0.5) * j, y + i]);
  return p.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ");
}
// cardboard slab: torn top face + darker thickness lip
const board = (x, y, w, h, fill = C.kraft, lip = C.kraftD, id = "") => {
  const p = torn(x, y, w, h);
  return `<g ${id ? `id="${id}" ` : ""}class="cut"><polygon points="${p}" transform="translate(0 14)" fill="${lip}"/><polygon points="${p}" fill="${fill}"/></g>`;
};
const tape = (x, y, w = 130, r = -3) =>
  `<polygon points="${x},${y} ${x + w},${y + 6} ${x + w - 4},${y + 40} ${x + 4},${y + 34}" fill="${C.gold}" opacity=".96" transform="rotate(${r} ${x + w / 2} ${y + 20})"/>`;
const rays = (id, cx, cy, n, c) => {
  let s = `<g id="${id}">`;
  for (let i = 0; i < n; i += 2) {
    const a = (i * 2 * Math.PI) / n, b = ((i + 1) * 2 * Math.PI) / n;
    s += `<polygon points="${cx},${cy} ${(cx + 1900 * Math.cos(a)).toFixed(0)},${(cy + 1900 * Math.sin(a)).toFixed(0)} ${(cx + 1900 * Math.cos(b)).toFixed(0)},${(cy + 1900 * Math.sin(b)).toFixed(0)}" fill="${c}"/>`;
  }
  return s + "</g>";
};
const cloud = (x, y, s, fill = C.paper) =>
  `<g class="cut" transform="translate(${x} ${y}) scale(${s})"><path d="M-150 40 Q-190 40 -190 0 Q-190 -42 -140 -44 Q-130 -100 -70 -96 Q-30 -140 30 -108 Q90 -120 110 -66 Q170 -64 170 -10 Q170 40 120 40Z" fill="${fill}"/></g>`;
const sweatDrop = (cls, x, y, s = 1) =>
  `<path class="${cls}" d="M${x} ${y - 34 * s} Q${x + 24 * s} ${y + 4 * s} ${x} ${y + 22 * s} Q${x - 24 * s} ${y + 4 * s} ${x} ${y - 34 * s}Z" fill="#9AD0EC" opacity="0"/>`;

// ---------- character rig: expressive eyes (lids, pupils, brows), mouths, arms ----------
// local space: head top ~-262, chin ~185, torso to 430. Place with at(x,y,scale,guy(...)).
function guy(id, o = {}) {
  const skin = o.skin || "#E9B990", sk2 = o.sk2 || "#D69E73", hair = o.hair || "#3A2616";
  const cap = o.cap, band = o.band, btn = o.btn || C.gold, shirt = o.shirt || C.paper, collar = o.collar || "#DDD5C0";
  const eye = (S, x) =>
    `<g class="eye eye${S}"><clipPath id="${id}-c${S}"><circle cx="${x}" cy="5" r="38"/></clipPath>
<circle cx="${x}" cy="5" r="38" fill="#fff"/>
<g clip-path="url(#${id}-c${S})"><g class="pupil"><circle cx="${x}" cy="5" r="17" fill="${C.ink}"/><circle cx="${x - 6}" cy="-2" r="5.5" fill="#fff"/></g>
<g class="lid"><rect x="${x - 44}" y="-44" width="88" height="90" fill="${skin}"/><rect x="${x - 44}" y="40" width="88" height="6" fill="${C.ink}"/></g>
<g class="lidB"><rect x="${x - 44}" y="-40" width="88" height="86" fill="${skin}"/><rect x="${x - 44}" y="-40" width="88" height="6" fill="${C.ink}"/></g></g></g>`;
  const mo = (n, h) => `<g class="m m-${n}" opacity="0">${h}</g>`;
  const nose = o.bigNose
    ? `<path d="M-14 14 Q-10 92 38 78" stroke="${sk2}" stroke-width="14" fill="none" stroke-linecap="round"/>`
    : `<path d="M-10 30 Q-4 72 22 62" stroke="${sk2}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const sleeve = (sx) => `M${sx} 280 Q${sx * 1.12} 360 ${sx * 0.9} 430`;
  return `<g id="${id}">
<g class="bodyg"><g class="cut">
<path d="M-250 430 Q-255 255 -105 218 L105 218 Q255 255 250 430Z" fill="${shirt}"/>
<path d="M-62 218 L0 305 L62 218 L38 200 L-38 200Z" fill="${collar}"/>
<rect x="-46" y="150" width="92" height="95" rx="20" fill="${sk2}"/></g>${o.body || ""}</g>
${o.arms || ""}
<g class="headg"><g class="cut">
<ellipse cx="-148" cy="15" rx="26" ry="40" fill="${sk2}"/><ellipse cx="148" cy="15" rx="26" ry="40" fill="${sk2}"/>
<rect x="-145" y="-160" width="290" height="345" rx="135" fill="${skin}"/>
${o.long ? `<path d="M-150 -90 L-172 80 Q-150 108 -118 76 L-124 -40Z M150 -90 L172 80 Q150 108 118 76 L124 -40Z" fill="${hair}"/>` : `<path d="M-150 -60 L-150 -95 L-118 -95 L-128 -20Z M150 -60 L150 -95 L118 -95 L128 -20Z" fill="${hair}"/>`}
${o.beard ? `<path d="M-145 30 Q-150 190 0 187 Q150 190 145 30 Q118 150 0 152 Q-118 150 -145 30Z" fill="${hair}"/>` : ""}
${o.stubble ? `<path d="M-140 50 Q-140 185 0 183 Q140 185 140 50 Q110 150 0 150 Q-110 150 -140 50Z" fill="${hair}" opacity=".38"/>` : ""}
<path d="M-158 -92 Q-160 -262 0 -262 Q160 -262 158 -92Z" fill="${cap}"/>
<path d="M-176 -96 Q0 -132 176 -96 Q196 -62 0 -72 Q-196 -62 -176 -96Z" fill="${band}"/>
<circle cx="0" cy="-185" r="30" fill="${btn}"/></g>
${eye("L", -62)}${eye("R", 62)}
<rect class="brow browL" x="-102" y="-62" width="80" height="17" rx="6" fill="${hair}"/><rect class="brow browR" x="22" y="-62" width="80" height="17" rx="6" fill="${hair}"/>
${nose}
${mo("flat", '<rect x="-44" y="112" width="88" height="13" rx="6" fill="#7A2E22"/>')}
${mo("smile", '<path d="M-48 112 Q0 146 48 112" stroke="#7A2E22" stroke-width="13" fill="none" stroke-linecap="round"/>')}
${mo("smirk", '<path d="M-48 116 Q14 150 62 98" stroke="#7A2E22" stroke-width="13" fill="none" stroke-linecap="round"/>')}
${mo("frown", '<path d="M-48 138 Q0 98 48 138" stroke="#7A2E22" stroke-width="13" fill="none" stroke-linecap="round"/>')}
${mo("grin", '<rect x="-58" y="96" width="116" height="46" rx="14" fill="#fff" stroke="#7A2E22" stroke-width="9"/><path d="M-20 98V140M20 98V140" stroke="#C9B9A8" stroke-width="4"/>')}
${mo("o", '<ellipse cx="0" cy="118" rx="26" ry="30" fill="#4A1410"/>')}
${mo("talk", '<ellipse cx="0" cy="120" rx="34" ry="20" fill="#4A1410"/>')}
${mo("wide", '<path d="M-60 96 Q0 100 60 96 Q56 168 0 168 Q-56 168 -60 96Z" fill="#4A1410"/><rect x="-44" y="96" width="88" height="22" rx="6" fill="#fff"/>')}
${mo("wobble", '<path d="M-52 128 Q-34 110 -16 128 Q2 146 20 128 Q38 110 54 128" stroke="#7A2E22" stroke-width="12" fill="none" stroke-linecap="round"/>')}
${o.extra || ""}
${sweatDrop("sw", 150, -60, 1)}${sweatDrop("sw", -150, -20, 0.8)}
</g>
${o.fg || ""}
</g>`;
}
// arm: pivot at the shoulder (0,0); hand at (hx,hy) relative to the pivot
// held items are drawn relative to the hand centre; armTo() moves sleeve, hand and held item together
const arm = (id, sx, sy, hx, hy, sleeveCol, skin, held = "") =>
  `<g transform="translate(${sx} ${sy})"><g id="${id}"><line class="sl" x1="0" y1="0" x2="${hx}" y2="${hy}" stroke="${sleeveCol}" stroke-width="78" stroke-linecap="round"/><g class="held">${held}</g><ellipse class="hd cut" cx="${hx}" cy="${hy}" rx="40" ry="44" fill="${skin}"/></g></g>`;
const armPrep = (id, hx, hy) => gsap.set(`#${id} .held`, { x: hx, y: hy });
const armTo = (id, t, d, hx, hy, ease = "power2.inOut") => {
  tl.to(`#${id} .sl`, { attr: { x2: hx, y2: hy }, duration: d, ease }, t);
  tl.to(`#${id} .hd`, { attr: { cx: hx, cy: hy }, duration: d, ease }, t);
  tl.to(`#${id} .held`, { x: hx, y: hy, duration: d, ease }, t);
};

// ---------- timeline helpers ----------
const tl = gsap.timeline({ paused: true });
const CC = "50% 50%";
const SPRING = "back.out(1.15)";
const faceLog = {};
const lidAt = (id, t) => {
  let v = 0;
  (faceLog[id] || []).forEach(([tt, val]) => { if (tt <= t) v = val; });
  return v;
};
function prep(id, o = {}) {
  const q = (s) => `#${id} ${s}`;
  gsap.set(q(".lid"), { scaleY: 0.001, transformOrigin: "50% 0%" });
  gsap.set(q(".lidB"), { scaleY: 0.001, transformOrigin: "50% 100%" });
  gsap.set(q(".eye"), { transformOrigin: CC });
  gsap.set(q(".pupil"), { transformOrigin: CC });
  gsap.set(q(".brow"), { transformOrigin: CC });
  gsap.set(q(".headg"), { transformOrigin: "50% 100%" });
  gsap.set(q(".bodyg"), { transformOrigin: "50% 100%" });
  gsap.set(q(".m"), { opacity: 0 });
  gsap.set(q(".m-" + (o.m || "flat")), { opacity: 1 });
  faceLog[id] = [[0, 0]];
}
// face(id, t, {m, brow:[rotL,rotR,y], lid, lidB, look:[x,y], pup, eye, head:[rot,y]})
function face(id, t, o, d = 0.12) {
  const q = (s) => `#${id} ${s}`;
  if (o.m) { tl.set(q(".m"), { opacity: 0 }, t); tl.set(q(".m-" + o.m), { opacity: 1 }, t + 0.001); }
  if (o.brow) {
    tl.to(q(".browL"), { rotation: o.brow[0], y: o.brow[2] || 0, duration: d, ease: "power2.out" }, t);
    tl.to(q(".browR"), { rotation: o.brow[1], y: o.brow[2] || 0, duration: d, ease: "power2.out" }, t);
  }
  if (o.browY != null) tl.to(q(".brow"), { y: o.browY, duration: d, ease: "power2.out" }, t);
  if (o.lid != null) { tl.to(q(".lid"), { scaleY: Math.max(o.lid, 0.001), duration: d, ease: "power2.out" }, t); (faceLog[id] = faceLog[id] || []).push([t, o.lid]); }
  if (o.lidB != null) tl.to(q(".lidB"), { scaleY: Math.max(o.lidB, 0.001), duration: d, ease: "power2.out" }, t);
  if (o.look) tl.to(q(".pupil"), { x: o.look[0], y: o.look[1], duration: d, ease: "power2.out" }, t);
  if (o.pup != null) tl.to(q(".pupil"), { scale: o.pup, duration: d, ease: "power2.out" }, t);
  if (o.eye != null) tl.to(q(".eye"), { scale: o.eye, duration: d, ease: "power2.out" }, t);
  if (o.head) tl.to(q(".headg"), { rotation: o.head[0], y: o.head[1] || 0, duration: d * 1.6, ease: "power2.out" }, t);
}
// quick blink back to the current resting lid
const blink = (id, t) => {
  const rest = lidAt(id, t);
  tl.to(`#${id} .lid`, { scaleY: 1, duration: 0.05, ease: "none" }, t);
  tl.to(`#${id} .lid`, { scaleY: Math.max(rest, 0.001), duration: 0.09, ease: "power1.out" }, t + 0.06);
};
const autoBlink = (id, t0, t1, avoid = []) => {
  let t = t0 + 0.7 + rnd() * 0.5;
  while (t < t1 - 0.3) {
    if (!avoid.some((a) => Math.abs(a - t) < 0.4)) blink(id, t);
    t += 1.2 + rnd() * 1.1;
  }
};
// subtle breathing bob for the torso and a tiny head counter-motion
const idle = (id, t0, t1, amp = 5) => {
  const n = Math.max(1, Math.round((t1 - t0) / 0.9));
  tl.to(`#${id} .bodyg`, { y: -amp, duration: (t1 - t0) / (n * 2) / 1, ease: "sine.inOut", yoyo: true, repeat: n * 2 - 1 }, t0);
};
// Apple-style settle: from 92% size, small offset, <=3% overshoot, no wobble
const pop = (sel, t, o = {}) => {
  gsap.set(sel, { transformOrigin: o.origin || CC }); // origin is set once, before the tween, so no offset is left behind
  return tl.from(sel, { scale: o.s || 0.92, opacity: 0, y: "+=" + (o.y == null ? 28 : o.y), duration: o.d || 0.42, ease: o.ease || SPRING }, t);
};
const drop = (sel, t, o = {}) => tl.to(sel, { opacity: 0, y: o.y == null ? 24 : o.y, scale: 0.96, duration: 0.2, ease: "power2.in" }, t);
const shake = (sel, t, a = 14) =>
  tl.to(sel, { x: a, y: -a * 0.6, duration: 0.04 }, t).to(sel, { x: -a * 0.8, y: a * 0.5, duration: 0.04 }, t + 0.04).to(sel, { x: a * 0.4, y: a * 0.3, duration: 0.04 }, t + 0.08).to(sel, { x: 0, y: 0, duration: 0.05 }, t + 0.12);
const stampIn = (sel, t, r = -8) =>
  tl.fromTo(sel, { scale: 1.6, opacity: 0, rotation: r - 6 }, { scale: 1, opacity: 1, rotation: r, duration: 0.16, ease: "power3.in" }, t);
// quick push on a key word, then settle most of the way back (acts on .cam so it can combine with push())
const zoomPunch = (id, t, to = 1.09, from = 1) => {
  tl.to(`#${id} .cam`, { scale: to, duration: 0.14, ease: "power2.out", transformOrigin: "50% 50%" }, t);
  tl.to(`#${id} .cam`, { scale: from + (to - from) * 0.45, duration: 0.3, ease: "power2.inOut", transformOrigin: "50% 50%" }, t + 0.14);
};
const push = (id, t, d, from, to, origin = "50% 50%") =>
  tl.fromTo(`#${id} svg`, { scale: from }, { scale: to, duration: d, ease: "none", transformOrigin: origin }, t);

// ---------- papercut motion extras (ideas/papercut-motion.md: M5 slap, M9 flip, M12 lay-down, M14a eased swipe) ----------
const slap = (sel, t, o = {}) => {
  tl.fromTo(sel, { y: -(o.h ?? 60), rotation: o.r0 ?? -4, opacity: 0 }, { y: 0, rotation: o.r ?? 0, opacity: 1, duration: 0.14, ease: "power3.in", transformOrigin: CC }, t);
  tl.to(sel, { y: -3, duration: 0.05, ease: "power1.out" }, t + 0.173);
  tl.to(sel, { y: 0, duration: 0.08, ease: "power1.in" }, t + 0.223);
};
const flip = (front, back, t, d = 0.28) => {
  gsap.set([front, back], { transformOrigin: CC });
  tl.to(front, { scaleX: 0, duration: d * 0.45, ease: "power2.in" }, t);
  tl.fromTo(back, { scaleX: 0 }, { scaleX: 1, duration: d * 0.55, ease: "back.out(1.3)" }, t + d * 0.45);
};
const layDown = (sel, t, each = 0.06) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.from(sel, { scale: 0.92, opacity: 0, y: "+=28", duration: 0.38, ease: SPRING, stagger: each }, t);
};
const swipeEased = (t, dir = 1) =>
  tl.fromTo("#wipe", { x: dir > 0 ? -1700 : 1300 }, { x: dir > 0 ? 1300 : -1700, duration: 0.42, ease: "power2.inOut", immediateRender: false }, t - 0.21);
const punchAt = (id, t, to, origin) => {
  tl.to(`#${id} .cam`, { scale: to, duration: 0.14, ease: "power2.out", transformOrigin: origin }, t);
  tl.to(`#${id} .cam`, { scale: 1 + (to - 1) * 0.45, duration: 0.3, ease: "power2.inOut", transformOrigin: origin }, t + 0.14);
};
const along = (sel, pts, t, d) => {
  gsap.set(sel, { x: pts[0][0], y: pts[0][1] });
  tl.set(sel, { opacity: 1 }, t);
  const n = pts.length - 1;
  for (let i = 1; i <= n; i++) tl.to(sel, { x: pts[i][0], y: pts[i][1], duration: d / n, ease: "none" }, t + ((i - 1) * d) / n);
};
const revealPath = (id, t, d) => tl.fromTo(`#${id}`, { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: d, ease: "power1.inOut", immediateRender: false }, t);
