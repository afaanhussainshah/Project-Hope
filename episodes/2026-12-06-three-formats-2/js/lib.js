// ---------- Three Formats: "paper puppet theatre" kit ----------
// Flat card stock, darker lips for thickness, brass brads, props hung on strings,
// layered hills (multiplane), rod-puppet crowds. No glows, grades or textures.
let seed = 71;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const P = {
  ink: "#2A2024", paper: "#F6EDD9", paperD: "#DCCDAE",
  // day stage
  sky: "#E4E3B6", skyL: "#EFEDCB", sun: "#F3C552", sunD: "#D9A43A", cloud: "#FBF6E4", cloudD: "#DCD8B8",
  hill: "#D9A441", hillD: "#B9862E", hill2: "#C98F3A", hill2D: "#A8732A", hill3: "#E7BC5E", hill3D: "#C99A43",
  grass: "#8E8A3C", grassD: "#6C6A2C", olive: "#A3A04A", oliveD: "#7E7B35", leaf: "#6F7A3A", leafD: "#525B2A",
  // dusk / night stage
  dusk: "#E7A98A", duskD: "#C98A70", mauve: "#B07A8C", mauveD: "#8A5A6E", plum: "#5E4766", plumD: "#463452",
  night: "#3B3254", nightD: "#2B2440", nightL: "#56497A", moon: "#F4D976", moonD: "#D8B85A", star: "#F6EBC4",
  stone: "#8F98AE", stoneD: "#6D7590",
  // kit + balls
  red: "#C8402E", redD: "#97301F", pink: "#E7859E", pinkD: "#BE5F79", white: "#F8F4EA", whiteD: "#D6CFBE",
  bottle: "#2F5A45", bottleD: "#20402F", maroon: "#8E2F3A", maroonD: "#6A2029",
  blue: "#2F67B1", blueD: "#214C86", yellow: "#F2C14E", yellowD: "#C99A2E",
  orange: "#EE7A2B", orangeD: "#BF5A18", teal: "#1E8C8A", tealD: "#14605F",
  beige: "#D8C39A", beigeD: "#B49E73", canary: "#F1D64A", canaryD: "#C6AE2D",
  wood: "#B07A45", woodD: "#86592F", steel: "#5B6470", steelD: "#3F4650",
  skin1: "#E8BB92", skin1D: "#C99872", skin2: "#C68B5E", skin2D: "#9E6744", skin3: "#99643F", skin3D: "#744A2D",
  hair: "#2A2024", hairB: "#6B4428", hairG: "#B8B2A6",
  field: "#7FA34E", fieldD: "#62853A", field2: "#8DB15A", pitch: "#D9C08A", pitchD: "#B8A06C",
};
const W = 1080, H = 1920;
const svg = (inner, bg) =>
  `<svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><rect x="-1200" y="-1200" width="3480" height="4320" fill="${bg}"/>${inner}</svg>`;
const put = (id, html) => (document.querySelector("#" + id + " .cam").innerHTML = html);
const tx = (x, y, s, str, fill, anc = "middle", ex = "") =>
  `<text x="${x}" y="${y}" font-family="Anton" font-size="${s}" fill="${fill}" text-anchor="${anc}" ${ex}>${str}</text>`;
const tw = (x, y, s, str, fill, anc = "middle", ex = "") =>
  `<text x="${x}" y="${y}" font-family="Special Elite" font-size="${s}" fill="${fill}" text-anchor="${anc}" ${ex}>${str}</text>`;
const G = (id, inner, tr = "") => `<g${id ? ` id="${id}"` : ""}${tr ? ` transform="${tr}"` : ""}>${inner}</g>`;
const at = (x, y, s, inner, id = "", r = 0) => `<g ${id ? `id="${id}" ` : ""}transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
const f1 = (n) => (+n).toFixed(1);

function torn(x, y, w, h, j = 8, step = 44) {
  const p = [];
  for (let i = 0; i <= w; i += step) p.push([x + Math.min(i, w), y + (rnd() - 0.5) * j]);
  for (let i = step; i <= h; i += step) p.push([x + w + (rnd() - 0.5) * j, y + Math.min(i, h)]);
  for (let i = w - step; i >= 0; i -= step) p.push([x + Math.max(i, 0), y + h + (rnd() - 0.5) * j]);
  for (let i = h - step; i > 0; i -= step) p.push([x + (rnd() - 0.5) * j, y + i]);
  return p.map((q) => f1(q[0]) + "," + f1(q[1])).join(" ");
}
const cardP = (pts, f, l, dx = 5, dy = 7) => `<polygon points="${pts}" transform="translate(${dx} ${dy})" fill="${l}"/><polygon points="${pts}" fill="${f}"/>`;
const cardD = (d, f, l, dx = 5, dy = 7) => `<path d="${d}" transform="translate(${dx} ${dy})" fill="${l}"/><path d="${d}" fill="${f}"/>`;
const cardR = (x, y, w, h, f, l, rx = 10, dx = 5, dy = 7) => `<rect x="${x + dx}" y="${y + dy}" width="${w}" height="${h}" rx="${rx}" fill="${l}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const cardC = (x, y, r, f, l, dx = 4, dy = 6) => `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="${l}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const slab = (x, y, w, h, f, l, j = 8) => `<g class="cut">${cardP(torn(x, y, w, h, j), f, l)}</g>`;
const brad = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#B8862E"/><circle cx="${x - 2}" cy="${y - 2}" r="${r * 0.38}" fill="#F0CF7A"/>`;

// rolling hill: a smooth hump card spanning x0..x1 with crest height h above base y
function hill(x0, x1, y, h, f, l, id = "") {
  const m = (x0 + x1) / 2, w = x1 - x0;
  const d = `M${x0} ${y + 900} L${x0} ${y} C${x0 + w * 0.22} ${y - h} ${m - w * 0.12} ${y - h} ${m} ${y - h} C${m + w * 0.18} ${y - h} ${x1 - w * 0.2} ${y - h * 0.4} ${x1} ${y} L${x1} ${y + 900}Z`;
  return `<g ${id ? `id="${id}" ` : ""}class="cut">${cardD(d, f, l, 0, -10)}</g>`;
}
// silhouette grass blades along y (reference: tall foreground grass)
function blades(x0, x1, y, n, h, f, l, lean = 0) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / n + rnd() * 18, hh = h * (0.55 + rnd() * 0.7), k = lean + (rnd() - 0.5) * 30, w = 9 + rnd() * 10;
    s += `<path d="M${f1(x - w)} ${y} Q${f1(x + k * 0.3)} ${f1(y - hh * 0.55)} ${f1(x + k)} ${f1(y - hh)} Q${f1(x + k * 0.2 + 4)} ${f1(y - hh * 0.5)} ${f1(x + w)} ${y}Z" fill="${rnd() < 0.5 ? f : l}"/>`;
  }
  return s;
}
// a tuft clump card (bushes in the reference)
const bush = (x, y, s, f, l) =>
  `<g class="cut" transform="translate(${x} ${y}) scale(${s})">${cardD("M-120 0 Q-140 -70 -90 -90 Q-90 -150 -30 -150 Q0 -200 50 -160 Q110 -170 110 -100 Q160 -80 130 0Z", f, l, 0, 8)}<path d="M-60 -10 Q-50 -80 -30 -110 M20 -10 Q20 -90 40 -130 M80 -10 Q90 -60 100 -80" stroke="${l}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
const flower = (x, y, s = 1, f = P.white) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L0 -34" stroke="${P.grassD}" stroke-width="4"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-48" rx="7" ry="13" fill="${f}" transform="rotate(${a} 0 -36)"/>`).join("")}<circle cx="0" cy="-36" r="6" fill="${P.yellow}"/></g>`;

// ---- things hung on strings (puppet theatre). The g is rotated about its top (string anchor) to sway.
const strung = (id, x, top, len, inner) =>
  `<g id="${id}" transform="translate(${x} ${top})"><g class="sw"><line x1="0" y1="0" x2="0" y2="${len}" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><g transform="translate(0 ${len})">${inner}</g></g></g>`;
const sunCard = (r = 110) => {
  const rays = Array.from({ length: 12 }, (_, i) => `<polygon points="-16,${-r - 8} 16,${-r - 8} 0,${-r - 56}" fill="${P.sun}" transform="rotate(${i * 30})"/>`).join("");
  return `<g class="cut"><g class="rays">${rays}</g>${cardC(0, 0, r, P.sun, P.sunD)}<circle r="${r * 0.6}" fill="${P.yellow}" opacity=".5"/></g>`;
};
const moonCard = (r = 120) => `<g class="cut">${cardD(`M${r * 0.2} ${-r} A${r} ${r} 0 1 0 ${r * 0.2} ${r} A${r * 0.78} ${r * 0.78} 0 1 1 ${r * 0.2} ${-r}Z`, P.moon, P.moonD, 4, 6)}<circle cx="${-r * 0.45}" cy="${-r * 0.1}" r="${r * 0.12}" fill="${P.moonD}"/><circle cx="${-r * 0.3}" cy="${r * 0.4}" r="${r * 0.08}" fill="${P.moonD}"/></g>`;
const cloudCard = (s = 1, f = P.cloud, l = P.cloudD) =>
  `<g class="cut" transform="scale(${s})">${cardD("M-150 40 Q-196 40 -194 2 Q-192 -40 -140 -44 Q-128 -104 -66 -98 Q-28 -142 32 -110 Q94 -122 112 -66 Q172 -64 170 -8 Q170 40 120 40Z", f, l, 0, 10)}</g>`;
const starDot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${P.star}"/>`;
const stars = (n, x0, x1, y0, y1) => { let s = ""; for (let i = 0; i < n; i++) s += starDot(f1(x0 + rnd() * (x1 - x0)), f1(y0 + rnd() * (y1 - y0)), f1(2 + rnd() * 3.5)); return s; };
const rain = (n, x0, x1, y0, y1, col = P.cloud) => { let s = ""; for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), l = 40 + rnd() * 50; s += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - l * 0.25)}" y2="${f1(y + l)}" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`; } return s; };

// ---- cricket kit
const ballC = { red: [P.red, P.redD, P.paper], pink: [P.pink, P.pinkD, P.paper], white: [P.white, P.whiteD, P.ink] };
const ball = (r = 30, kind = "red", seamRot = 70) => {
  const [f, l, s] = ballC[kind];
  return `<g class="cut"><circle r="${r}" cx="3" cy="5" fill="${l}"/><circle r="${r}" fill="${f}"/><g transform="rotate(${seamRot})"><rect x="${-r}" y="${-r * 0.08}" width="${r * 2}" height="${r * 0.16}" fill="${s}" opacity="${kind === "white" ? 0.35 : 0.9}"/>${[...Array(7)].map((_, i) => `<rect x="${-r * 0.8 + i * r * 0.27}" y="${-r * 0.2}" width="${r * 0.06}" height="${r * 0.12}" fill="${s}" opacity=".6"/>`).join("")}</g></g>`;
};
const stumps = (x, y, s = 1, bails = true) =>
  `<g class="cut" transform="translate(${x} ${y}) scale(${s})">${[-34, 0, 34].map((dx) => cardR(dx - 9, -230, 18, 230, P.paper, P.paperD, 6, 3, 4)).join("")}${bails ? cardR(-42, -244, 40, 12, P.wood, P.woodD, 5, 2, 3) + cardR(2, -244, 40, 12, P.wood, P.woodD, 5, 2, 3) : ""}</g>`;
const batC = (len = 230) => `${cardR(-9, -len * 0.32, 18, len * 0.36, P.ink, P.ink, 8, 2, 3)}${cardR(-24, 0, 48, len, P.wood, P.woodD, 12, 3, 4)}<rect x="-24" y="${len * 0.08}" width="48" height="10" fill="${P.woodD}" opacity=".5"/>`;

// ---- placard: a hanging sign card. Used for the TEST | ODI | T20 header row.
const FMT = { TEST: [P.paper, P.paperD, P.maroon], ODI: [P.blue, P.blueD, P.white], T20: [P.orange, P.orangeD, P.white] };
// value can be a string or an array of strings (flip between them with flipVal)
function placard(id, x, top, len, label, value, w = 270, vsize = 50) {
  const [f, l, tc] = FMT[label];
  const vals = Array.isArray(value) ? value : [value];
  const inner = `<g class="cut">${cardP(torn(-w / 2, 0, w, 168, 6, 38), f, l, 5, 7)}</g>${brad(-w / 2 + 22, 22, 8)}${brad(w / 2 - 22, 22, 8)}
${tx(0, 70, 54, label, tc)}<rect x="${-w / 2 + 24}" y="86" width="${w - 48}" height="5" fill="${tc}" opacity=".35"/>
${vals.map((v, i) => `<g class="val v${i}"${i ? ' opacity="0"' : ""}>${tx(0, 146, vsize, v, tc)}</g>`).join("")}`;
  return `<g id="${id}" transform="translate(${x} ${top})"><g class="sw"><line x1="${-w / 2 + 22}" y1="${-len}" x2="${-w / 2 + 22}" y2="22" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/><line x1="${w / 2 - 22}" y1="${-len}" x2="${w / 2 - 22}" y2="22" stroke="${P.ink}" stroke-width="2.5" opacity=".55"/>${inner}</g></g>`;
}
// the three-placard row, hung across the top of the safe zone
const row3 = (sid, vals, top = 300, vsize = 50) =>
  `<g id="${sid}row">${placard(sid + "pT", 225, top, 400, "TEST", vals[0], 270, vsize)}${placard(sid + "pO", 540, top + 14, 414, "ODI", vals[1], 270, vsize)}${placard(sid + "pX", 855, top, 400, "T20", vals[2], 270, vsize)}</g>`;

// red rubber stamp
const stamp = (id, x, y, str, w, size = 100, r = -8, col = P.red) =>
  `<g id="${id}" transform="translate(${x} ${y})"><g transform="rotate(${r})" opacity=".94"><rect x="${-w / 2}" y="${-size * 0.72}" width="${w}" height="${size * 1.32}" rx="12" fill="none" stroke="${col}" stroke-width="12"/><rect x="${-w / 2 + 14}" y="${-size * 0.72 + 14}" width="${w - 28}" height="${size * 1.32 - 28}" rx="6" fill="none" stroke="${col}" stroke-width="4"/>${tx(0, size * 0.34, size, str, col)}</g></g>`;
// typewriter kraft tag
const tag = (x, y, str, w, r = -2, id = "", size = 40) =>
  `<g ${id ? `id="${id}" ` : ""}transform="translate(${x} ${y}) rotate(${r})"><g class="cut">${cardP(torn(-w / 2, -42, w, 78, 6, 40), P.hill3, P.hill3D, 4, 6)}</g>${tw(0, 12, size, str, P.ink)}</g>`;
// number tile (flip-board digit card)
const tile = (x, y, w, h, str, f = P.ink, tc = P.paper, size = 90, id = "") =>
  `<g ${id ? `id="${id}" ` : ""}transform="translate(${x} ${y})"><g class="cut">${cardR(-w / 2, -h / 2, w, h, f, P.ink, 10, 4, 6)}</g><rect x="${-w / 2}" y="-2" width="${w}" height="4" fill="${P.ink}" opacity=".35"/>${tx(0, size * 0.36, size, str, tc)}</g>`;

// flat flags (simple, generic)
const FLAG = {
  ENG: (w, h) => `<rect width="${w}" height="${h}" fill="${P.white}"/><rect x="${w * 0.42}" width="${w * 0.16}" height="${h}" fill="${P.red}"/><rect y="${h * 0.4}" width="${w}" height="${h * 0.2}" fill="${P.red}"/>`,
  IND: (w, h) => `<rect width="${w}" height="${h / 3}" fill="${P.orange}"/><rect y="${h / 3}" width="${w}" height="${h / 3}" fill="${P.white}"/><rect y="${(2 * h) / 3}" width="${w}" height="${h / 3}" fill="#2E8B3E"/><circle cx="${w / 2}" cy="${h / 2}" r="${h * 0.11}" fill="none" stroke="${P.blueD}" stroke-width="3"/>`,
  BAR: (c1, c2, c3) => (w, h) => `<rect width="${w / 3}" height="${h}" fill="${c1}"/><rect x="${w / 3}" width="${w / 3}" height="${h}" fill="${c2}"/><rect x="${(2 * w) / 3}" width="${w / 3}" height="${h}" fill="${c3}"/>`,
  HBAR: (c1, c2, c3) => (w, h) => `<rect width="${w}" height="${h / 3}" fill="${c1}"/><rect y="${h / 3}" width="${w}" height="${h / 3}" fill="${c2}"/><rect y="${(2 * h) / 3}" width="${w}" height="${h / 3}" fill="${c3}"/>`,
  DOT: (bg, dot) => (w, h) => `<rect width="${w}" height="${h}" fill="${bg}"/><circle cx="${w * 0.45}" cy="${h / 2}" r="${h * 0.26}" fill="${dot}"/>`,
  CROSS: (bg, c) => (w, h) => `<rect width="${w}" height="${h}" fill="${bg}"/><rect x="${w * 0.3}" width="${w * 0.14}" height="${h}" fill="${c}"/><rect y="${h * 0.43}" width="${w}" height="${h * 0.14}" fill="${c}"/>`,
  STAR: (bg, c) => (w, h) => `<rect width="${w}" height="${h}" fill="${bg}"/><polygon points="${w * 0.5},${h * 0.2} ${w * 0.58},${h * 0.42} ${w * 0.8},${h * 0.42} ${w * 0.62},${h * 0.56} ${w * 0.7},${h * 0.8} ${w * 0.5},${h * 0.65} ${w * 0.3},${h * 0.8} ${w * 0.38},${h * 0.56} ${w * 0.2},${h * 0.42} ${w * 0.42},${h * 0.42}" fill="${c}"/>`,
  DIAG: (c1, c2) => (w, h) => `<rect width="${w}" height="${h}" fill="${c1}"/><polygon points="0,${h} ${w},0 ${w},${h}" fill="${c2}"/>`,
};
const flagMakers = [
  FLAG.BAR(P.blue, P.white, P.red), FLAG.HBAR(P.red, P.white, P.blue), FLAG.DOT("#2E8B3E", P.red), FLAG.CROSS(P.blue, P.yellow), FLAG.STAR(P.red, P.yellow),
  FLAG.DIAG(P.teal, P.yellow), FLAG.HBAR(P.yellow, P.teal, P.red), FLAG.BAR("#2E8B3E", P.white, P.orange), FLAG.CROSS(P.red, P.white), FLAG.STAR(P.blue, P.white),
  FLAG.HBAR(P.white, P.red, P.white), FLAG.DOT(P.white, P.red), FLAG.DIAG(P.maroon, P.white), FLAG.BAR(P.ink, P.yellow, P.red), FLAG.STAR("#2E8B3E", P.yellow),
];
const flagOn = (x, y, w, h, mk, pole = 70) =>
  `<g transform="translate(${x} ${y})"><rect x="-3" y="${-pole}" width="6" height="${pole + 10}" fill="${P.woodD}"/><g class="cut" transform="translate(3 ${-pole})"><rect x="3" y="5" width="${w}" height="${h}" fill="${P.ink}" opacity=".25"/>${mk(w, h)}</g></g>`;

// rod-puppet fan: head + shoulders card on a stick (reference style crowd)
const ROD_SHIRTS = [P.blue, P.orange, P.yellow, P.teal, P.maroon, P.paper, P.pink, P.bottle];
const SKINS = [[P.skin1, P.skin1D], [P.skin2, P.skin2D], [P.skin3, P.skin3D]];
function rodFan(x, y, s, k, cls = "rod") {
  const sh = ROD_SHIRTS[k % ROD_SHIRTS.length], [sk, skD] = SKINS[k % 3], hairC = [P.hair, P.hairB, P.hairG][k % 3];
  const hat = k % 4 === 1 ? `<path d="M-40 -118 Q-38 -160 0 -160 Q38 -160 40 -118Z" fill="${ROD_SHIRTS[(k + 3) % 8]}"/><rect x="-54" y="-124" width="108" height="10" rx="5" fill="${ROD_SHIRTS[(k + 3) % 8]}"/>` : `<path d="M-40 -110 Q-40 -156 0 -156 Q40 -156 40 -110 Q20 -128 -40 -110Z" fill="${hairC}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}"><rect x="-5" y="-10" width="10" height="160" fill="${P.woodD}"/>
<g class="cut">${cardD("M-60 0 Q-60 -56 -20 -62 L20 -62 Q60 -56 60 0Z", sh, P.ink, 3, 4)}${cardC(0, -108, 44, sk, skD, 3, 4)}</g>${hat}
<circle cx="-14" cy="-108" r="5" fill="${P.ink}"/><circle cx="14" cy="-108" r="5" fill="${P.ink}"/><path d="M-12 -88 Q0 -78 12 -88" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;
}
// stadium stand of rod fans: rows of puppets, each its own <g class="rod"> so they can bounce
function stand(x0, x1, y, rows, gap, s, kOff = 0, cls = "rod") {
  let out = "";
  for (let r = rows - 1; r >= 0; r--) {
    const n = Math.floor((x1 - x0) / gap);
    for (let i = 0; i <= n; i++) out += rodFan(f1(x0 + i * gap + (r % 2) * gap * 0.5 + (rnd() - 0.5) * 10), y + r * 70 * s * 1.6, s * (1 - r * 0.06), i * 3 + r * 5 + kOff, cls);
  }
  return out;
}
// floodlight tower (lights are flat cards; "on" = lamps turn cream)
const flood = (x, y, s, id = "") =>
  `<g ${id ? `id="${id}" ` : ""}class="cut" transform="translate(${x} ${y}) scale(${s})">${cardP("-14,0 14,0 8,-520 -8,-520", P.steel, P.steelD)}${cardR(-90, -640, 180, 130, P.steel, P.steelD, 8)}${[0, 1].map((r) => [0, 1, 2].map((c) => `<rect class="lamp" x="${-74 + c * 52}" y="${-626 + r * 56}" width="42" height="44" rx="6" fill="${P.stoneD}"/>`).join("")).join("")}</g>`;
// wooden scoreboard hut
const boardHut = (x, y, w, h, inner = "") =>
  `<g transform="translate(${x} ${y})"><g class="cut">${cardR(-w / 2, -h / 2, w, h, P.bottle, P.bottleD, 12)}</g>${cardR(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, P.ink, P.ink, 8, 0, 0)}${inner}</g>`;

// rubber stamp: the print (id) plus a wooden stamp tool (id+"T") that presses it on
const inkStamp = (id, x, y, str, w, size = 100, r = -8, col = P.red) =>
  `${stamp(id, x, y, str, w, size, r, col)}<g id="${id}T" transform="translate(${x} ${y})"><g class="tl" opacity="0"><g transform="rotate(${r})"><g class="cut">${cardR(-w / 2 - 6, -size * 0.8 - 40, w + 12, 44, P.wood, P.woodD, 8)}${cardR(-28, -size * 0.8 - 150, 56, 116, P.woodD, P.ink, 20)}${cardC(0, -size * 0.8 - 170, 46, P.red, P.redD)}</g><rect x="${-w / 2 - 6}" y="${-size * 0.8 + 4}" width="${w + 12}" height="10" fill="${col}"/></g></g></g>`;
