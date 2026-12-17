// Bat sweet spot: one world (deep-green mat, cream paper, willow cutouts), all motion on twos.
// Colour meaning: GOLD = the sweet spot, RED = wrong / miss, CREAM = paper + type.
// Type: Anton headline (one per chapter, top-left) + Special Elite tag/labels. Nothing else.

const K = {
  bg: "#1A4A3A", mat: "#143D30", cream: "#EFE8D6", ink: "#1B1B1B", gold: "#F2CE6B", goldD: "#C9A13E",
  red: "#C1121F", redD: "#8E1C16", willow: "#EBD5A3", willowS: "#DCC08A", willowD: "#B8955A", navy: "#1C2B3A",
};

// ---------- motion on twos ----------
const FPS2 = 15;
const Q = (name, dur) => {
  const f = gsap.parseEase(name);
  const n = Math.max(1, Math.round(dur * FPS2));
  return (p) => f(Math.round(p * n) / n);
};
const pop2 = (sel, t, o = {}) => {
  const d = o.d || 0.4;
  gsap.set(sel, { transformOrigin: o.origin || "50% 50%" });
  return tl.from(sel, { scale: o.s == null ? 0.9 : o.s, opacity: 0, y: "+=" + (o.y == null ? 30 : o.y), rotation: o.r || 0, duration: d, ease: Q(o.ease || "back.out(1.4)", d) }, t);
};
const out2 = (sel, t, o = {}) => tl.to(sel, { opacity: 0, y: "+=" + (o.y == null ? 30 : o.y), scale: 0.94, duration: 0.24, ease: Q("power2.in", 0.24) }, t);
const mv2 = (sel, t, d, vars, ease = "power2.inOut") => tl.to(sel, { ...vars, duration: d, ease: Q(ease, d) }, t);
const grow2 = (sel, t, origin, axis = "scaleX", d = 0.4) => {
  gsap.set(sel, { transformOrigin: origin });
  return tl.from(sel, { [axis]: 0, duration: d, ease: Q("power2.out", d) }, t);
};
// hand-made "boil": every 0.2s each cut piece shifts a hair, like replaced paper in stop-motion
const boil = (sel, t0, t1, a = 0.3, p = 1.2) =>
  gsap.utils.toArray(sel).forEach((el) => {
    gsap.set(el, { transformOrigin: "50% 50%" });
    for (let t = t0; t < t1; t += 0.2) tl.set(el, { rotation: (rnd() - 0.5) * 2 * a, x: (rnd() - 0.5) * 2 * p, y: (rnd() - 0.5) * 2 * p }, +t.toFixed(3));
  });

// ---------- shared paper pieces ----------
const tp = (x, y, w = 130, r = -3) =>
  `<polygon points="${x},${y} ${x + w},${y + 6} ${x + w - 4},${y + 40} ${x + 4},${y + 34}" fill="${K.gold}" opacity=".95" transform="rotate(${r} ${x + w / 2} ${y + 20})"/>`;
seed = 77;
const MAT = torn(40, 600, 1000, 1220, 14, 60);
const bg = () =>
  `<rect width="1080" height="1920" fill="${K.bg}"/><g class="cut"><polygon points="${MAT}" fill="${K.mat}" transform="rotate(-1.2 540 1200)"/></g>${tp(70, 590, 150, -8)}${tp(860, 582, 150, 6)}`;
const tagC = (x, y, str) => {
  const w = str.length * 21 + 46;
  return `<g class="cuts"><polygon points="${torn(x, y, w, 58, 5, 30)}" fill="${K.cream}"/></g>${tw(x + 23, y + 41, 36, str, K.ink, "start")}`;
};
const hdr = (id, tag, title) =>
  `<g id="${id}"><g id="${id}t"><g class="bo">${tagC(86, 290, tag)}</g></g><g id="${id}h"><g class="bo cuts">${tx(84, 478, 112, title, K.cream, "start", 'letter-spacing="2"')}</g></g></g>`;
const hdrIn = (id, t) => { pop2(`#${id}t`, t, { y: 20 }); pop2(`#${id}h`, t + 0.13, { y: 26 }); };
const hdrOut = (id, t) => out2(`#${id}`, t, { y: -20 });

const ballG = (id, r) =>
  `<g id="${id}"><g class="cuts"><circle r="${r}" fill="${K.red}"/>
<path d="M${-r} ${-r * 0.12} Q0 ${r * 0.22} ${r} ${-r * 0.12}" stroke="${K.cream}" stroke-width="${Math.max(3, r * 0.08)}" fill="none"/>
<path d="M${-r * 0.92} ${r * 0.1} Q0 ${r * 0.44} ${r * 0.92} ${r * 0.1}" stroke="${K.redD}" stroke-width="${Math.max(2, r * 0.05)}" stroke-dasharray="${r * 0.12} ${r * 0.1}" fill="none"/>
<path d="M${-r * 0.92} ${-r * 0.34} Q0 ${0} ${r * 0.92} ${-r * 0.34}" stroke="${K.redD}" stroke-width="${Math.max(2, r * 0.05)}" stroke-dasharray="${r * 0.12} ${r * 0.1}" fill="none"/></g></g>`;
const ringG = (id, cx, cy, r) => `<g id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K.gold}" stroke-width="10"/></g>`;
const ringBurst = (sel, t) => {
  gsap.set(sel, { transformOrigin: "50% 50%", opacity: 0 });
  tl.set(sel, { opacity: 1, scale: 0.6 }, t);
  tl.to(sel, { scale: 1.5, duration: 0.53, ease: Q("power2.out", 0.53) }, t);
  tl.to(sel, { opacity: 0, duration: 0.2, ease: Q("none", 0.2) }, t + 0.4);
};

// ---------- bat, front view (face) ----------
function batFront(id, cx, toe, k) {
  const bw = 10.8 * k, bh = 56 * k, hw = 3.4 * k, hl = 29 * k, sh = 3.5 * k;
  const x0 = cx - bw / 2, ys = toe - bh;
  const blade = torn(x0, ys, bw, bh, 4, 36);
  const shoulder = `${x0},${ys + 2} ${cx - hw / 2},${ys - sh} ${cx + hw / 2},${ys - sh} ${x0 + bw},${ys + 2}`;
  let rings = "";
  for (let y = ys - sh - 30; y > ys - sh - hl + 24; y -= 26) rings += `<rect x="${cx - hw / 2 - 3}" y="${y}" width="${hw + 6}" height="5" fill="${K.redD}"/>`;
  return `<g id="${id}"><g class="bo"><g class="cut">
<polygon points="${blade}" transform="translate(0 10)" fill="${K.willowD}"/>
<rect x="${cx - hw / 2 + 4}" y="${ys - sh - 40}" width="${hw - 8}" height="60" fill="${K.willowS}"/>
<rect x="${cx - hw / 2 - 3}" y="${ys - sh - hl}" width="${hw + 6}" height="${hl - 34}" rx="${hw / 2}" fill="${K.red}"/>${rings}
<rect x="${cx - hw / 2 - 7}" y="${ys - sh - hl - 8}" width="${hw + 14}" height="26" rx="10" fill="${K.ink}"/>
<polygon points="${shoulder}" fill="${K.willowS}"/>
<polygon points="${blade}" fill="${K.willow}"/>
<rect x="${x0 + 16}" y="${ys + 3 * k}" width="${bw - 32}" height="${6.5 * k}" fill="${K.navy}"/>
<rect x="${x0 + 16}" y="${ys + 9.5 * k - 18}" width="${bw - 32}" height="9" fill="${K.gold}"/>
</g></g></g>`;
}

// ---------- bat, side profile (thickness) + first bending mode ----------
const BETA = 4.7300408, SIG = 0.9825022; // free-free beam, first mode: nodes at 22.4% and 77.6%
const modeW = (x) => Math.cosh(BETA * x) + Math.cos(BETA * x) - SIG * (Math.sinh(BETA * x) + Math.sin(BETA * x));
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const prof = (xi, bulge = 0.24, amp = 2.5) => {
  const bl = smooth(0.6, 0.7, xi);
  const T = 3.9 + amp * Math.exp(-(((xi - bulge) / 0.17) ** 2));
  return [-1.0 + 1.0 * bl, -1.0 + T + (3.3 - (-1.0 + T)) * bl]; // [face, back] in cm
};
const TH = 1.5; // thickness drawn 1.5x so the bulge reads

// horizontal bat (scene H): toe left, handle right, face up
const HX0 = 100, HL = 840, HK = HL / 85, HCY = 1080, U = 12;
const hPts = (lev, i0, i1, n = 90) => {
  const top = [], bot = [];
  for (let i = 0; i <= n; i++) {
    const xi = i0 + ((i1 - i0) * i) / n, [a, b] = prof(xi), d = (lev * U * modeW(xi)) / 2, x = (HX0 + xi * HL).toFixed(1);
    top.push(`${x},${(HCY + a * HK * TH + d).toFixed(1)}`);
    bot.push(`${x},${(HCY + b * HK * TH + d).toFixed(1)}`);
  }
  return top.concat(bot.reverse()).join(" ");
};
const hFaceY = (xi) => HCY + prof(xi)[0] * HK * TH;
function hState(lev) {
  let rings = "";
  for (let xi = 0.74; xi < 0.97; xi += 0.032) {
    const [a, b] = prof(xi), d = (lev * U * modeW(xi)) / 2, x = HX0 + xi * HL;
    rings += `<rect x="${x.toFixed(1)}" y="${(HCY + a * HK * TH + d).toFixed(1)}" width="5" height="${((b - a) * HK * TH).toFixed(1)}" fill="${K.redD}"/>`;
  }
  return `<g class="cut"><polygon points="${hPts(lev, 0, 0.6)}" transform="translate(0 8)" fill="${K.willowD}"/>
<polygon points="${hPts(lev, 0, 0.72)}" fill="${K.willow}"/><polygon points="${hPts(lev, 0.7, 0.985, 30)}" fill="${K.red}"/>${rings}
<polygon points="${hPts(lev, 0.982, 1, 4)}" fill="${K.ink}"/></g>`;
}

// vertical side profile (scene P): face left, spine right
function sideV(id, cx, toe, k, bulge) {
  const pts = (i0, i1, n = 80) => {
    const L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const xi = i0 + ((i1 - i0) * i) / n, [a, b] = prof(xi, bulge, 2.9), y = (toe - xi * 85 * k).toFixed(1);
      L.push(`${(cx + a * k * TH).toFixed(1)},${y}`);
      R.push(`${(cx + b * k * TH).toFixed(1)},${y}`);
    }
    return L.concat(R.reverse()).join(" ");
  };
  const yb = toe - bulge * 85 * k;
  const [a, b] = prof(bulge, bulge, 2.9);
  return `<g id="${id}"><g class="bo"><g class="cut"><polygon points="${pts(0, 0.6)}" transform="translate(7 0)" fill="${K.willowD}"/>
<polygon points="${pts(0, 0.72)}" fill="${K.willow}"/><polygon points="${pts(0.7, 0.985, 30)}" fill="${K.red}"/><polygon points="${pts(0.982, 1, 4)}" fill="${K.ink}"/></g>
<g id="${id}d"><line x1="${cx + a * k * TH - 50}" y1="${yb}" x2="${cx + b * k * TH + 14}" y2="${yb}" stroke="${K.gold}" stroke-width="6" stroke-dasharray="14 9"/>
<g class="cuts"><circle cx="${cx + a * k * TH - 50}" cy="${yb}" r="16" fill="${K.gold}"/></g></g></g></g>`;
}

// ---------- ruler ----------
function ruler(id, x, yOf, c0, c1, w, ns) {
  const yA = yOf(c1) - 16, yB = yOf(c0) + 16;
  let s = `<g id="${id}"><g class="bo"><g class="cuts"><polygon points="${torn(x, yA, w, yB - yA, 3, 40)}" fill="${K.cream}"/></g>`;
  for (let c = Math.ceil(c0); c <= c1; c++) {
    const y = yOf(c), L = c % 5 === 0 ? w * 0.46 : w * 0.24;
    s += `<rect x="${x + w - L}" y="${y - 2}" width="${L}" height="4" fill="${K.ink}"/>`;
    if (c % 5 === 0) s += tw(x + 9, y + ns * 0.34, ns, c, K.ink, "start");
  }
  return s + `</g></g>`;
}

// ---------- the wipe: a torn cream sheet, also on twos ----------
seed = 91;
document.getElementById("wipe").innerHTML = `<svg width="1500" height="2300" viewBox="0 0 1500 2300"><polygon points="${torn(20, 0, 1460, 2300, 34, 70)}" transform="translate(-14 0)" fill="${K.goldD}"/><polygon points="${torn(20, 0, 1460, 2300, 34, 70)}" fill="${K.cream}"/></svg>`;
gsap.set("#wipe", { x: -1700 });
const wipeAt = (tc) => { for (let i = 0; i <= 8; i++) tl.set("#wipe", { x: -1600 + i * 362.5 }, +(tc + (i - 4) / FPS2).toFixed(4)); };

// =====================================================================
// V  0 - 14.25   the myth, then the ruler (front view)
// =====================================================================
const VX = 730, TOE = 1420, KV = 15.36, yV = (c) => TOE - c * KV;
const Y_MID = yV(28), Y_SS = yV(17.5), Y_3 = yV(56 / 3);
(() => {
  const x0 = VX - 83, sock = (() => {
    const sx = x0 - 9, sw = 166 + 18, sy = 1318, shh = 118;
    let s = `<clipPath id="sockC"><rect x="${sx}" y="${sy}" width="${sw}" height="${shh}" rx="24"/></clipPath><g clip-path="url(#sockC)">`;
    for (let i = 0; i < 8; i++) s += `<rect x="${sx}" y="${sy + i * 16}" width="${sw}" height="16" fill="${i % 2 ? K.cream : K.red}"/>`;
    return `<g id="sockV"><g class="cut">${s}</g></g></g>`;
  })();
  put("sV", svg(bg() +
    hdr("hV1", "myth check", "THE MIDDLE?") +
    hdr("hV2", "from the toe", `<tspan fill="${K.gold}">17</tspan> CM`) +
    ruler("rulV", 520, yV, 0, 30, 74, 28) +
    batFront("batV", VX, TOE, KV) +
    `<g id="midV"><line x1="610" y1="${Y_MID}" x2="850" y2="${Y_MID}" stroke="${K.cream}" stroke-width="6" stroke-dasharray="20 12"/></g>` +
    `<g id="g17"><line x1="624" y1="${Y_SS}" x2="852" y2="${Y_SS}" stroke="${K.gold}" stroke-width="6" stroke-dasharray="20 12"/></g>` +
    `<g id="mk"><g class="cuts"><polygon points="594,0 628,-18 628,18" fill="${K.gold}"/></g></g>` +
    `<g id="spotV"><g class="cuts"><circle cx="${VX}" cy="${Y_SS}" r="28" fill="${K.gold}"/></g></g>` +
    `<g id="brk"><path d="M846 ${Y_3} H872 V${TOE} H846" stroke="${K.cream}" stroke-width="8" fill="none" stroke-linejoin="round"/>${tw(888, (Y_3 + TOE) / 2 + 12, 40, "1/3", K.cream, "start")}</g>` +
    sock +
    ballG("ballV", 55) +
    `<g id="xV"><g class="cut"><g transform="translate(${VX} ${Y_MID}) rotate(45)"><rect x="-130" y="-20" width="260" height="40" rx="6" fill="${K.red}" stroke="${K.cream}" stroke-width="7"/><rect x="-20" y="-130" width="40" height="260" rx="6" fill="${K.red}" stroke="${K.cream}" stroke-width="7"/><rect x="-14" y="-14" width="28" height="28" fill="${K.red}"/></g></g></g>`,
    K.bg));
})();
gsap.set("#ballV", { x: VX, y: Y_MID });
gsap.set("#mk", { y: TOE });

grow2("#midV", 1.3, "0% 50%");
pop2("#xV", 3.62, { s: 1.6, y: 0, d: 0.2, ease: "power3.in" });
shake("#sV .cam", 3.82, 10);
out2("#xV", 5.25); out2("#ballV", 5.3); out2("#midV", 5.35, { y: 0 });
pop2("#rulV", 5.55, { y: 460, s: 1, d: 0.5, ease: "power2.out" });
hdrOut("hV1", 6.6); pop2("#hV2t", 6.85, { y: 20 });
gsap.set("#mk", { opacity: 0 });
tl.set("#mk", { opacity: 1 }, 7.45);
mv2("#mk", 7.5, 0.73, { y: Y_SS }, "power2.out");
pop2("#hV2h", 8.13, { y: 26 });
grow2("#g17", 8.3, "0% 50%");
pop2("#spotV", 8.55, { s: 0.4, y: 0 });
pop2("#brk", 11.05, { y: 0, s: 0.96 });
pop2("#sockV", 13.12, { y: 90, s: 1, d: 0.33, ease: "power2.out" });
boil("#sV .bo", 0, 14.25);

// =====================================================================
// H  14.25 - 30.45   why there: the wobble, the node, the miss (side view)
// =====================================================================
const XI_N = 0.2242, X_N = HX0 + XI_N * HL; // node
const XG1 = 785, XG2 = 875, GY = HCY + 1.65 * HK * TH;
const glove = (id, x) =>
  `<g id="${id}"><g class="cut"><path d="M${x} ${GY + 40} L${x + 130} ${GY + 560}" stroke="${K.navy}" stroke-width="86" stroke-linecap="round"/>
<rect x="${x - 44}" y="${GY - 52}" width="88" height="118" rx="34" fill="${K.cream}"/>
<rect x="${x - 40}" y="${GY + 40}" width="80" height="34" rx="10" fill="${K.gold}"/>
<path d="M${x - 44} ${GY - 18} H${x + 44} M${x - 44} ${GY + 10} H${x + 44}" stroke="${K.willowS}" stroke-width="6"/></g></g>`;
const bolt = (x, y, s, r, col) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><polygon points="0,-60 22,-14 6,-12 26,40 -4,2 12,0 -10,-60" fill="${col}"/></g>`;
(() => {
  let states = "";
  for (let lv = -8; lv <= 8; lv++) states += `<g id="bs${lv + 8}" opacity="${lv === 0 ? 1 : 0}">${hState(lv)}</g>`;
  const env = (lv) => `<polygon points="${hPts(lv, 0, 1)}" fill="none" stroke="${K.cream}" stroke-width="4" stroke-dasharray="14 10"/>`;
  let str = "";
  for (let lv = -4; lv <= 4; lv++) {
    let p = "";
    for (let i = 0; i <= 40; i++) p += `${(170 + (740 * i) / 40).toFixed(1)},${(740 + lv * 11 * Math.sin((Math.PI * i) / 40)).toFixed(1)} `;
    str += `<polyline id="gs${lv + 4}" opacity="${lv === 0 ? 1 : 0}" points="${p}" fill="none" stroke="${K.cream}" stroke-width="7" stroke-linecap="round"/>`;
  }
  put("sH", svg(bg() +
    hdr("hH1", "why there?", "THE NODE") +
    hdr("hH2", "off the node", `THE <tspan fill="${K.red}">STING</tspan>`) +
    `<g id="gtr"><g class="bo">${str}<g class="cuts"><circle cx="170" cy="740" r="20" fill="${K.gold}"/><circle cx="910" cy="740" r="20" fill="${K.gold}"/></g></g></g>` +
    `<g id="ghosts">${env(-6)}${env(6)}</g>` +
    `<g class="bo">${states}</g>` +
    glove("glv1", XG1) + glove("glv2", XG2) +
    `<g id="pinN"><g class="cuts"><rect x="${X_N - 4}" y="${hFaceY(XI_N) - 86}" width="8" height="96" fill="${K.ink}"/><circle cx="${X_N}" cy="${hFaceY(XI_N) - 96}" r="28" fill="${K.gold}"/></g></g>` +
    `<g id="streaks"><g class="cuts"><path d="M250 960 L70 690 M300 955 L150 720 M210 1000 L80 820" stroke="${K.cream}" stroke-width="12" stroke-linecap="round"/></g></g>` +
    `<g id="stA" opacity="0">${bolt(735, 990, 1, -20, K.red)}${bolt(930, 980, 0.9, 18, K.gold)}${bolt(700, 1170, 0.8, -60, K.gold)}${bolt(940, 1180, 0.85, 50, K.red)}</g>` +
    `<g id="stB" opacity="0">${bolt(745, 975, 1.05, -8, K.gold)}${bolt(925, 995, 0.95, 28, K.red)}${bolt(712, 1185, 0.85, -48, K.red)}${bolt(935, 1165, 0.8, 38, K.gold)}</g>` +
    ballG("b1", 38) + ballG("b2", 38) + ballG("b3", 38),
    K.bg));
})();

// oscillation by swapping pre-cut states (replacement animation)
const machine = (prefix, min, max, onSet) => {
  let cur = 0;
  return (lev, t) => {
    lev = Math.max(min, Math.min(max, lev));
    if (lev === cur) return;
    tl.set(`#${prefix}${cur - min}`, { opacity: 0 }, t);
    tl.set(`#${prefix}${lev - min}`, { opacity: 1 }, t);
    if (onSet) onSet(lev, t);
    cur = lev;
  };
};
const setBat = machine("bs", -8, 8, (lev, t) => {
  tl.set("#glv1", { y: (lev * U * modeW((XG1 - HX0) / HL)) / 2 }, t);
  tl.set("#glv2", { y: (lev * U * modeW((XG2 - HX0) / HL)) / 2 }, t);
});
const setStr = machine("gs", -4, 4);
const osc = (set, t0, t1, A, f, dec) => {
  for (let t = t0; t < t1 - 1e-6; t += 1 / FPS2) { const e = t - t0; set(Math.round(A * Math.exp(-dec * e) * Math.sin(2 * Math.PI * f * e)), +t.toFixed(4)); }
  set(0, +t1.toFixed(4));
};

pop2("#hH1t", 14.4, { y: 20 });
pop2("#hH1h", 19.45, { y: 26 });

// hit 1: anywhere on the blade -> it wobbles
["#b1", "#b2", "#b3"].forEach((b) => gsap.set(b, { opacity: 0 }));
gsap.set("#b1", { x: 300, y: 600 });
tl.set("#b1", { opacity: 1 }, 15.5);
mv2("#b1", 15.53, 0.45, { x: 478, y: hFaceY(0.45) - 38 }, "power1.in");
mv2("#b1", 15.98, 0.6, { x: 360, y: 640 }, "power2.out");
out2("#b1", 16.45, { y: 0 });
osc(setBat, 15.98, 21.66, -6, 1.5, 0.22);
// like a guitar string
pop2("#gtr", 17.55, { y: 20 });
osc(setStr, 17.75, 19.3, 4, 1.5, 0.3);
out2("#gtr", 19.3, { y: -20 });
// one spot hardly moves
gsap.set("#ghosts", { opacity: 0 });
tl.to("#ghosts", { opacity: 0.8, duration: 0.27, ease: Q("none", 0.27) }, 19.55);
pop2("#pinN", 20.1, { y: -70, s: 1, d: 0.33, ease: "power2.in" });
tl.to("#ghosts", { opacity: 0, duration: 0.2, ease: Q("none", 0.2) }, 21.45);
// hit 2: on the node -> all into the ball
gsap.set("#b2", { x: 520, y: 600 });
tl.set("#b2", { opacity: 1 }, 21.5);
mv2("#b2", 21.5, 0.38, { x: X_N, y: hFaceY(XI_N) - 38 }, "power1.in");
mv2("#b2", 21.88, 0.33, { x: -140, y: 360 }, "power2.out");
zoomPunch("sH", 21.88, 1.06);
pop2("#streaks", 21.95, { y: 0, s: 0.7 });
out2("#streaks", 23.0, { y: 0 });
// hit 3: near the toe -> shudder, dead ball, stinging hands
hdrOut("hH1", 24.9); hdrIn("hH2", 25.05);
gsap.set("#b3", { x: 330, y: 600 });
tl.set("#b3", { opacity: 1 }, 25.1);
mv2("#b3", 25.1, 0.42, { x: 136, y: hFaceY(0.04) - 38 }, "power1.in");
osc(setBat, 25.52, 30.4, 8, 2.6, 0.3);
mv2("#b3", 25.52, 0.33, { x: 175, y: 960 }, "power2.out");
mv2("#b3", 25.85, 0.67, { x: 215, y: 1380 }, "power2.in");
mv2("#b3", 26.52, 0.27, { y: 1350 }, "power2.out");
mv2("#b3", 26.79, 0.27, { y: 1380 }, "power2.in");
mv2("#b3", 27.06, 1.0, { x: 250, rotation: 50 }, "power2.out");
for (let t = 28.9, i = 0; t < 30.4; t += 2 / FPS2, i++) {
  tl.set("#stA", { opacity: i % 2 ? 0 : 1 }, +t.toFixed(4));
  tl.set("#stB", { opacity: i % 2 ? 1 : 0 }, +t.toFixed(4));
}
boil("#sH .bo", 14.25, 30.45);

// =====================================================================
// Z  30.45 - 35.70   how big (close-up of the face, 40 px per cm)
// =====================================================================
const ZK = 40, ZC = 1000, yZ = (c) => ZC - (c - 17.5) * ZK;
(() => {
  let grain = "";
  [[372, 0.6], [430, 1], [488, 0.5], [600, 0.8], [668, 1], [720, 0.6]].forEach(([x, o]) => (grain += `<rect x="${x}" y="560" width="7" height="1400" fill="${K.willowS}" opacity="${o}"/>`));
  put("sZ", svg(bg() +
    hdr("hZ", "the sweet zone", "SMALL") +
    `<g class="bo"><g class="cut"><polygon points="${torn(324, 560, 432, 1420, 4, 40)}" transform="translate(0 10)" fill="${K.willowD}"/><polygon points="${torn(324, 560, 432, 1420, 4, 40)}" fill="${K.willow}"/>${grain}</g></g>` +
    ruler("rulZ", 206, yZ, 7, 28, 92, 34) +
    `<g id="lnZ"><line x1="300" y1="${ZC}" x2="540" y2="${ZC}" stroke="${K.gold}" stroke-width="6" stroke-dasharray="20 12"/></g>` +
    `<g id="zone"><g class="cuts"><rect x="460" y="${ZC - 180}" width="160" height="360" rx="10" fill="${K.gold}"/></g></g>` +
    `<g id="arH"><path d="M540 ${ZC} H612 M598 ${ZC - 12} L614 ${ZC} L598 ${ZC + 12}" stroke="${K.ink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tw(634, ZC + 14, 40, "2 cm", K.ink, "start")}</g>` +
    `<g id="arV"><path d="M540 ${ZC} V${ZC - 172} M528 ${ZC - 158} L540 ${ZC - 174} L552 ${ZC - 158}" stroke="${K.ink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${tw(560, ZC - 196, 40, "4.5 cm", K.ink, "start")}</g>` +
    `<g id="dotZ"><g class="cuts"><circle cx="540" cy="${ZC}" r="15" fill="${K.ink}"/></g></g>`,
    K.bg));
})();
hdrIn("hZ", 30.6);
grow2("#lnZ", 30.7, "0% 50%");
pop2("#dotZ", 30.9, { y: 0, s: 0.4 });
gsap.set("#zone", { transformOrigin: "50% 50%" });
tl.fromTo("#zone", { scaleX: 0, scaleY: 0.06, opacity: 0 }, { scaleX: 1, scaleY: 0.06, opacity: 1, duration: 0.4, ease: Q("power2.out", 0.4) }, 31.95);
tl.to("#zone", { scaleY: 1, duration: 0.47, ease: Q("back.out(1.3)", 0.47) }, 33.85);
pop2("#arH", 32.05, { y: 0, s: 0.9 });
pop2("#arV", 33.95, { y: 0, s: 0.9 });
boil("#sZ .bo", 30.45, 35.7);

// =====================================================================
// P  35.70 - 41.40   low / mid / high middle (side profiles)
// =====================================================================
put("sP", svg(bg() +
  hdr("hP", "bat profiles", `<tspan id="tL" fill-opacity=".3">LOW</tspan> · <tspan id="tM" fill-opacity=".3">MID</tspan> · <tspan id="tH" fill-opacity=".3">HIGH</tspan>`) +
  sideV("pL", 250, 1400, 10, 0.2) + sideV("pM", 540, 1400, 10, 0.31) + sideV("pH", 830, 1400, 10, 0.42) +
  ringG("rM", 475, 1400 - 0.31 * 850, 30),
  K.bg));
hdrIn("hP", 35.85);
const lit = (w, t) => tl.set(w, { attr: { fill: K.gold, "fill-opacity": 1 } }, t);
pop2("#pL", 35.95, { y: 60 }); pop2("#pM", 36.08, { y: 60 }); pop2("#pH", 36.21, { y: 60 });
lit("#tL", 37.2); pop2("#pLd", 37.2, { y: 0, s: 0.6 });
lit("#tH", 38.18); pop2("#pHd", 38.18, { y: 0, s: 0.6 });
lit("#tM", 39.9); pop2("#pMd", 39.9, { y: 0, s: 0.6 });
ringBurst("#rM", 40.85);
boil("#sP .bo", 35.7, 41.4);

// =====================================================================
// E  41.40 - 47.60   verdict (front view again, loops back to frame 1)
// =====================================================================
put("sE", svg(bg() +
  hdr("hE", "verdict", `IT’S <tspan fill="${K.gold}">PHYSICS</tspan>`) +
  batFront("batE", VX, TOE, KV) +
  `<g class="cuts"><circle cx="${VX}" cy="${Y_SS}" r="28" fill="${K.gold}"/></g>` +
  ringG("rE", VX, Y_SS, 74) +
  ballG("ballE", 55) +
  `<g id="plane"><g class="cut"><polygon points="0,0 -130,-34 -96,0" fill="${K.cream}"/><polygon points="0,0 -96,0 -130,36" fill="${K.willowS}"/><polygon points="-96,0 -112,14 -130,36" fill="${K.willowD}"/></g></g>`,
  K.bg));
gsap.set("#ballE", { x: VX, y: 640, opacity: 0 });
tl.set("#ballE", { opacity: 1 }, 41.55);
mv2("#ballE", 41.55, 0.4, { y: Y_SS }, "power2.in");
mv2("#ballE", 41.95, 0.2, { y: Y_SS - 26 }, "power2.out");
mv2("#ballE", 42.15, 0.2, { y: Y_SS }, "power2.in");
pop2("#hEt", 41.6, { y: 20 });
pop2("#hEh", 43.05, { y: 26 });
ringBurst("#rE", 43.45);
zoomPunch("sE", 43.45, 1.05);
gsap.set("#plane", { x: 60, y: 1560, rotation: -24, opacity: 0 });
tl.set("#plane", { opacity: 1 }, 44.75);
mv2("#plane", 44.75, 1.27, { x: 1220, y: 860, rotation: -30 }, "power1.in");
mv2("#ballE", 46.55, 0.2, { y: Y_SS - 40 }, "power2.out");
mv2("#ballE", 46.75, 0.2, { y: Y_SS }, "power2.in");
boil("#sE .bo", 41.4, 47.6);

// ---------- scene changes ----------
[14.25, 30.45, 35.7, 41.4].forEach(wipeAt);

window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
