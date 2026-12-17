// ---------- explainer kit: kits, cutout props, motion extras (loaded after lib.js + props.js) ----------
const K = {
  GEN: { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.blue, collar: "#1F3E73" },
  IND: { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: C.ink },
  AUS: { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#C9971F" },
  PAK: { cap: C.pak, band: "#1F5A24", btn: C.paper, shirt: C.pak, collar: "#1F5A24", skin: "#D9A877", sk2: "#C28F5E", hair: C.ink },
  ENG: { cap: C.navy, band: "#101A24", btn: C.kraft, shirt: "#EFE8D6", collar: "#DDD5C0" },
  SL: { cap: "#22418F", band: "#16306B", btn: C.gold, shirt: "#22418F", collar: "#16306B", skin: "#A9764F", sk2: "#916342", hair: C.ink },
  NZ: { cap: C.ink, band: "#000", btn: C.paper, shirt: C.ink, collar: "#3A3A3A" },
  SA: { cap: C.saf, band: C.gold, btn: C.gold, shirt: C.saf, collar: C.gold },
  WI: { cap: C.brickD, band: "#6E2F22", btn: C.gold, shirt: C.brickD, collar: "#6E2F22", skin: "#9A6A45", sk2: "#82573A", hair: C.ink },
  BAN: { cap: "#1E6B3A", band: C.stamp, btn: C.stamp, shirt: "#1E6B3A", collar: C.stamp, skin: "#B98258", sk2: "#A06E48", hair: C.ink },
  ZIM: { cap: C.stamp, band: "#8F1D18", btn: C.gold, shirt: C.stamp, collar: "#8F1D18", skin: "#7A5236", sk2: "#65432B", hair: C.ink },
  UMP: { cap: "#EFE8D6", band: C.ink, btn: C.ink, shirt: C.navy, collar: "#EFE8D6" },
};
const skinOf = (t) => t.skin || "#E9B990";
const f1 = (n) => (+n).toFixed(1);
const pt = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];

// ---------- sets ----------
const labBg = (floor = 1250) =>
  `<rect width="1080" height="1920" fill="#E9E1CC"/><rect y="${floor}" width="1080" height="${1920 - floor}" fill="${C.kraft2}"/><rect y="${floor}" width="1080" height="14" fill="${C.kraftD}"/>`;
const flat = (col) => `<rect width="1080" height="1920" fill="${col}"/>`;

// ---------- cards ----------
// file tag: red header strip + typewriter label (God's Toolkit evidence tag)
const fileTag = (id, head, l1, l2 = "", w = 640, h = 300) =>
  `<g id="${id}" class="cut"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="24" fill="#EDE7D3"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="62" rx="24" fill="${C.stamp}"/><rect x="${-w / 2}" y="${-h / 2 + 30}" width="${w}" height="32" fill="${C.stamp}"/>${tx(0, -h / 2 + 48, 38, head, C.paper, "middle", 'letter-spacing="8"')}<rect x="${-w / 2 + 36}" y="${-h / 2 + 92}" width="${w - 72}" height="${h - 128}" rx="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="4" stroke-dasharray="14 8"/>${tw(0, l2 ? 10 : 34, 48, l1, C.ink)}${l2 ? tw(0, 66, 38, l2, C.stamp) : ""}</g>`;
const placeTag = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
// hook card: kraft board, tape, two Anton lines (second red)
const hookBoard = (id, l1, l2, y = 285, h = 330, col2 = C.stamp) => {
  const fs = (s, m) => Math.min(m, Math.floor(700 / (s.length * 0.46)));
  return `<g id="${id}">${board(140, y, 800, h)}${tape(475, y - 18, 130)}${tx(540, y + h * 0.43, fs(l1, 120), l1, C.ink)}${tx(540, y + h * 0.86, fs(l2, 150), l2, col2)}</g>`;
};
const card = (x, y, w, h, fill = C.paper, r = 18) => `<g class="cut"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/></g>`;
const COLN = { 1: "#2F5DA8", 2: "#D9822B", 3: "#2E7D32", 4: "#C1121F", 5: "#6B4C9A" };
const chip = (x, y, n, r = 42) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${COLN[n]}"/>${tx(x, y + r * 0.43, r * 1.3, n, C.paper)}`;
const quizCard = (id, x, y, w, h, n, text, fs = 74) =>
  `<g id="${id}">${card(x, y, w, h)}${chip(x + 62, y + h / 2, n)}${tx(x + 124, y + h / 2 + fs * 0.36, fs, text, C.ink, "start")}</g>`;
const nameChip = (id, x, y, str) => `<g id="${id}">${tagChip(x, y, str)}</g>`;

// ---------- protractor ----------
const wedge = (cx, cy, r, a0, a1, fill, ex = "") => {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  return `<path ${ex} d="M${cx} ${cy} L${f1(x0)} ${f1(y0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${f1(x1)} ${f1(y1)}Z" fill="${fill}"/>`;
};
// cream half-disc, flat edge down, 0° on the right, degrees counter-clockwise
function protractor(cx, cy, R, o = {}) {
  let s = `<g class="cut"><path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}Z" fill="${o.fill || C.paper}" stroke="${C.ink}" stroke-width="${R > 200 ? 5 : 3}"/></g>`;
  s += `<path d="M${cx - R * 0.3} ${cy} A${R * 0.3} ${R * 0.3} 0 0 1 ${cx + R * 0.3} ${cy}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  const step = o.step || 5, num = o.num || 30, fs = o.fs || Math.max(18, R * 0.065), sw = R > 200 ? 4 : 2.5;
  for (let d = 0; d <= 180; d += step) {
    const L = d % 30 === 0 ? R * 0.11 : d % 10 === 0 ? R * 0.075 : R * 0.045;
    const [x0, y0] = pt(cx, cy, R - 2, d), [x1, y1] = pt(cx, cy, R - L, d);
    s += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${C.ink}" stroke-width="${sw}"/>`;
    if (d % num === 0 && d > 0 && d < 180) {
      const [a, b] = pt(cx, cy, R - L - fs * 0.9, d);
      s += tw(f1(a), f1(b + fs * 0.35), fs, d, C.ink, "middle", "data-layout-ignore");
    }
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${Math.max(4, R * 0.015)}" fill="${C.ink}"/>`;
}

// ---------- two-piece arm on a gold split-pin brad ----------
// shoulder at (x,y) in the parent space, upper arm along -y before `rot`. Forearm group `${id}fa` rotates about the elbow.
const WEDGE = {};
function bendArm(id, x, y, o = {}) {
  const L1 = o.L1 || 270, L2 = o.L2 || 250, w = o.w || 74, skin = o.skin || "#E9B990", sl = o.sleeve || C.blue, sf = o.sf == null ? 0.6 : o.sf;
  const dot = (cx, cy) => `<circle cx="${cx}" cy="${f1(cy)}" r="${f1(w * 0.2)}" fill="#fff" stroke="${C.ink}" stroke-width="${f1(w * 0.06)}"/>`;
  const wr = o.wedgeR || L2 * 0.6, circ = 2 * Math.PI * (wr / 2);
  WEDGE[id] = circ;
  const wd = o.wedge
    ? `<circle id="${id}wd" r="${f1(wr / 2)}" fill="none" stroke="${o.wedgeCol || C.stamp}" stroke-width="${f1(wr)}" stroke-dasharray="0 ${f1(circ)}" transform="rotate(-90)${o.wedge === "ccw" ? " scale(1 -1)" : ""}"/>`
    : "";
  const fs = o.fsleeve ? `<line x1="0" y1="0" x2="0" y2="${-L2 * 0.55}" stroke="${o.fsleeve}" stroke-width="${w + 2}" stroke-linecap="round"/>` : "";
  return `<g transform="translate(${x} ${y}) rotate(${o.rot || 0})"><g id="${id}">
<g class="cut"><line x1="0" y1="0" x2="0" y2="${-L1}" stroke="${skin}" stroke-width="${w}" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="${f1(-L1 * sf)}" stroke="${sl}" stroke-width="${w + 10}" stroke-linecap="round"/></g>
<g transform="translate(0 ${-L1})">${wd}
<g id="${id}fa" transform="rotate(${o.bend || 0})"><g class="cut"><line x1="0" y1="0" x2="0" y2="${-L2}" stroke="${skin}" stroke-width="${w - 6}" stroke-linecap="round"/>${fs}<ellipse cx="0" cy="${-L2 - 8}" rx="${f1(w * 0.56)}" ry="${f1(w * 0.62)}" fill="${skin}"/></g>${o.held ? `<g transform="translate(0 ${f1(-L2 - w * 0.75)})">${o.held}</g>` : ""}${o.dots ? dot(0, -L2 + w * 0.45) : ""}</g>
${o.dots ? `<circle r="${f1(w * 0.44)}" fill="none" stroke="#fff" stroke-width="${f1(w * 0.1)}"/>` : ""}<circle r="${f1(w * 0.3)}" fill="${C.gold}" stroke="#B8892A" stroke-width="${f1(w * 0.08)}"/><circle r="${f1(w * 0.08)}" fill="#B8892A"/>${o.tag || ""}
</g>${o.dots ? dot(0, -w * 0.55) : ""}</g></g>`;
}
// M10 hinge: forearm rotates about the elbow brad; the angle wedge follows
const hingeTo = (id, t, deg, d = 0.34, ease = "back.out(1.3)") => {
  tl.to(`#${id}fa`, { attr: { transform: `rotate(${deg})` }, duration: d, ease }, t);
  if (document.getElementById(id + "wd")) tl.to(`#${id}wd`, { attr: { "stroke-dasharray": `${f1((Math.abs(deg) / 360) * WEDGE[id])} ${f1(WEDGE[id])}` }, duration: d, ease }, t);
};

// ---------- other props ----------
const camTripod = (id, x, y, flip = false) =>
  `<g transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}"><g id="${id}"><g class="cut">
<path d="M0 70 L-80 330 M0 70 L0 340 M0 70 L80 330" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" fill="none"/>
<rect x="-110" y="-60" width="200" height="130" rx="16" fill="${C.steel}"/><rect x="-80" y="-92" width="90" height="40" rx="8" fill="#3D5763"/>
<rect x="88" y="-36" width="46" height="82" rx="8" fill="#3D5763"/><circle cx="-62" cy="-28" r="12" fill="${C.stamp}"/></g></g></g>`;
const glasses = `<g fill="none" stroke="${C.ink}" stroke-width="9"><circle cx="-62" cy="5" r="50"/><circle cx="62" cy="5" r="50"/><path d="M-12 0 Q0 -10 12 0"/></g>`;
const clipboard = (x, y) => `<g class="cut" transform="translate(${x} ${y}) rotate(-8)"><rect x="-110" y="-140" width="220" height="290" rx="14" fill="${C.wood}"/><rect x="-90" y="-110" width="180" height="240" fill="${C.paper}"/><rect x="-40" y="-156" width="80" height="40" rx="8" fill="${C.steel}"/>${[0, 1, 2, 3].map((i) => `<rect x="-70" y="${-70 + i * 46}" width="${i % 2 ? 100 : 140}" height="10" fill="#B8AE96"/>`).join("")}</g>`;
function giantEye(id, cx, cy, w, h, iris = "#5FA8C9") {
  const al = `M${cx - w / 2} ${cy} Q${cx} ${cy - h * 1.15} ${cx + w / 2} ${cy} Q${cx} ${cy + h * 1.15} ${cx - w / 2} ${cy}Z`;
  return `<g id="${id}"><clipPath id="${id}c"><path d="${al}"/></clipPath><g class="cut"><path d="${al}" fill="#fff"/></g>
<g clip-path="url(#${id}c)"><g id="${id}p"><circle cx="${cx}" cy="${cy}" r="${h * 0.42}" fill="${iris}"/><circle cx="${cx}" cy="${cy}" r="${h * 0.2}" fill="${C.ink}"/><circle cx="${cx - h * 0.1}" cy="${cy - h * 0.1}" r="${h * 0.06}" fill="#fff"/></g>
<rect id="${id}l" x="${cx - w / 2}" y="${cy - h * 0.62}" width="${w}" height="${h * 1.24}" fill="${C.kraft2}"/></g>
<path d="${al}" fill="none" stroke="${C.ink}" stroke-width="12"/></g>`;
}
const readout = (id, x, y, s, str, col = C.stamp) => `<g id="${id}">${tx(x, y, s, str, col)}</g>`;

// ---------- motion extras (ideas/papercut-motion.md) ----------
// M3 follow-through: a hanging piece (attr rotate about its own origin) swings once and settles
const swingTo = (sel, t, base = 0, amp = 6) => {
  tl.to(sel, { attr: { transform: `rotate(${base + amp})` }, duration: 0.1, ease: "power2.out" }, t);
  tl.to(sel, { attr: { transform: `rotate(${base})` }, duration: 0.36, ease: "back.out(1.6)" }, t + 0.1);
};
// M9 flat card flip
const flipCard = (front, back, t, d = 0.28) => {
  gsap.set([front, back], { transformOrigin: CC });
  gsap.set(back, { scaleX: 0 });
  tl.to(front, { scaleX: 0, duration: d * 0.45, ease: "power2.in" }, t);
  tl.to(back, { scaleX: 1, duration: d * 0.55, ease: "back.out(1.3)" }, t + d * 0.45);
};
// M12 lay-down stagger
const layDown = (sel, t, each = 0.06, y = 28) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.from(sel, { scale: 0.92, opacity: 0, y: "+=" + y, duration: 0.38, ease: SPRING, stagger: each }, t);
};
// M6 heavy drop: falls from above, small give on landing, neighbours hop
const heavyDrop = (sel, t, near = null) => {
  gsap.set(sel, { opacity: 0, transformOrigin: "50% 100%" });
  tl.set(sel, { opacity: 1 }, t);
  tl.fromTo(sel, { y: -300, scale: 1.05 }, { y: 0, scale: 1, duration: 0.22, ease: "power3.in", immediateRender: false }, t);
  tl.to(sel, { scaleY: 0.97, scaleX: 1.02, duration: 0.067, ease: "power2.out" }, t + 0.22);
  tl.to(sel, { scaleY: 1, scaleX: 1, duration: 0.2, ease: SPRING }, t + 0.287);
  if (near) tl.to(near, { y: -8, duration: 0.06, ease: "power1.out", yoyo: true, repeat: 1 }, t + 0.22);
};
// M5 card slap: falls flat onto the desk, 1-frame hold, tiny settle
const slap = (sel, t, h = 60, r0 = -4) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.fromTo(sel, { y: -h, rotation: r0, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.14, ease: "power3.in" }, t);
  tl.to(sel, { y: -3, duration: 0.05, ease: "power1.out" }, t + 0.173);
  tl.to(sel, { y: 0, duration: 0.08, ease: "power1.in" }, t + 0.223);
};
// M8 table slide
const slideIn = (sel, t, from = -1200, d = 0.38) => tl.from(sel, { x: from, rotation: from < 0 ? -2 : 2, duration: d, ease: "power3.out" }, t);
// M11 thrown arc: steady x, up then down, constant spin
const toss = (sel, t, dx, peak, dy, d = 0.6, spin = 540) => {
  gsap.set(sel, { transformOrigin: CC });
  tl.to(sel, { x: "+=" + dx, rotation: "+=" + spin, duration: d, ease: "none" }, t);
  tl.to(sel, { y: "-=" + peak, duration: d / 2, ease: "power2.out" }, t);
  tl.to(sel, { y: "+=" + (peak + dy), duration: d / 2, ease: "power2.in" }, t + d / 2);
};
// M14c tear-apart: two halves slide off in opposite directions
const tearApart = (left, right, t) => {
  tl.to(left, { x: -760, rotation: -5, duration: 0.32, ease: "power2.in" }, t);
  tl.to(right, { x: 760, rotation: 5, duration: 0.32, ease: "power2.in" }, t + 0.03);
};
// keeps a puppet alive across its shot
const alive = (id, t0, t1, amp = 4) => { idle(id, t0, t1, amp); autoBlink(id, t0, t1); };
// camera move on a scene: framing point (px,py) lands at (qx,qy) at scale s
const frameTo = (sid, t, s, px, py, qx = 540, qy = 820, d = 0, ease = "power2.inOut") => {
  const v = { scale: s, x: qx - px * s, y: qy - py * s, transformOrigin: "0 0" };
  return d ? tl.to(`#${sid} .cam`, { ...v, duration: d, ease }, t) : tl.set(`#${sid} .cam`, v, t);
};
