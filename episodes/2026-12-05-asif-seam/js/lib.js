// ---------- Asif: "paper diorama" rig. Warm golden-hour palette, dusk for the fall. ----------
let seed = 27;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// one palette. every colour has a darker "lip" twin for card thickness.
const P = {
  ink: "#2B1E16", paper: "#F7EEDC", paperD: "#DCCBAA",
  sky: "#F4C9A0", sky2: "#F7D9B6", sun: "#F2B35E", cloud: "#FBEBD3",
  terra: "#C8553D", terraD: "#9C3F2C", mustard: "#E1A140", mustardD: "#B87F2A",
  olive: "#7C8A3E", oliveD: "#5F6B2C", bottle: "#2F4B3A", bottleD: "#203628",
  straw: "#D9B77E", strawD: "#B8955C", grass: "#8E9A48", grassD: "#6F7A35",
  red: "#B8322A", redD: "#8A231D", steel: "#4E5A63",
  skin: "#C68B5E", skinD: "#9E6744", hair: "#2B1E16",
  navy: "#34405A", navyD: "#252E42", proteaG: "#3F6B3E",
  plum: "#5B3A4A", plumD: "#43293A", dusk: "#8C5A6B", duskL: "#B27A7E", brick: "#A9573F", brickD: "#7F3F2D",
  night: "#2E2A3D", nightL: "#4A4058",
};
const svg = (inner, bg) =>
  `<svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"><rect x="-400" y="-400" width="1880" height="2720" fill="${bg}"/>${inner}</svg>`;
const put = (id, html) => (document.querySelector("#" + id + " .cam").innerHTML = html);
const tx = (x, y, s, str, fill, anc = "middle", ex = "") =>
  `<text x="${x}" y="${y}" font-family="Anton" font-size="${s}" fill="${fill}" text-anchor="${anc}" ${ex}>${str}</text>`;
const tw = (x, y, s, str, fill, anc = "middle", ex = "") =>
  `<text x="${x}" y="${y}" font-family="Special Elite" font-size="${s}" fill="${fill}" text-anchor="${anc}" ${ex}>${str}</text>`;
const G = (id, inner, tr = "") => `<g id="${id}"${tr ? ` transform="${tr}"` : ""}>${inner}</g>`;
const at = (x, y, s, inner, id = "") => `<g ${id ? `id="${id}" ` : ""}transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;

function torn(x, y, w, h, j = 9, step = 46) {
  const p = [];
  for (let i = 0; i <= w; i += step) p.push([x + Math.min(i, w), y + (rnd() - 0.5) * j]);
  for (let i = step; i <= h; i += step) p.push([x + w + (rnd() - 0.5) * j, y + Math.min(i, h)]);
  for (let i = w - step; i >= 0; i -= step) p.push([x + Math.max(i, 0), y + h + (rnd() - 0.5) * j]);
  for (let i = h - step; i > 0; i -= step) p.push([x + (rnd() - 0.5) * j, y + i]);
  return p.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ");
}
// any shape as a card: darker lip offset under it, then the face
const cardP = (pts, f, l, dx = 5, dy = 7) => `<polygon points="${pts}" transform="translate(${dx} ${dy})" fill="${l}"/><polygon points="${pts}" fill="${f}"/>`;
const cardD = (d, f, l, dx = 5, dy = 7) => `<path d="${d}" transform="translate(${dx} ${dy})" fill="${l}"/><path d="${d}" fill="${f}"/>`;
const slab = (x, y, w, h, f, l, j = 9, cls = "cut") => `<g class="${cls}">${cardP(torn(x, y, w, h, j), f, l)}</g>`;
// a wavy horizon band (hills / grass) as a torn card
const band = (y, amp, f, l, seedK = 1) => {
  let d = `M-80 ${y}`;
  for (let x = -80; x <= 1160; x += 60) d += ` L${x} ${(y + Math.sin(x * 0.006 * seedK + seedK) * amp + (rnd() - 0.5) * 8).toFixed(1)}`;
  d += " L1160 2100 L-80 2100Z";
  return `<g class="cut">${cardD(d, f, l, 0, -9)}</g>`;
};
const tape = (x, y, w = 120, r = -3) =>
  `<polygon points="${x},${y} ${x + w},${y + 6} ${x + w - 4},${y + 38} ${x + 4},${y + 32}" fill="${P.mustard}" opacity=".95" transform="rotate(${r} ${x + w / 2} ${y + 20})"/>`;
const cloud = (x, y, s, fill = P.cloud, lip = P.sky2) =>
  `<g class="cut" transform="translate(${x} ${y}) scale(${s})">${cardD("M-150 40 Q-190 40 -190 0 Q-190 -42 -140 -44 Q-130 -100 -70 -96 Q-30 -140 30 -108 Q90 -120 110 -66 Q170 -64 170 -10 Q170 40 120 40Z", fill, lip, 0, 10)}</g>`;
const sunDisc = (x, y, r, f = P.sun) => `<g class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="${P.mustard}" opacity=".55"/></g>`;
// typewriter tag (one label style)
const tag = (x, y, str, w, r = -2, id = "") =>
  `<g ${id ? `id="${id}" ` : ""}class="cut" transform="rotate(${r} ${x} ${y})">${cardP(torn(x - w / 2, y - 40, w, 74, 6, 40), P.straw, P.strawD, 4, 6)}${tw(x, y + 12, 40, str, P.ink)}${tape(x - 50, y - 58, 100, 4)}</g>`;
// red ink stamp
const stamp = (id, x, y, str, w, size = 92, r = -8, col = P.red) =>
  `<g id="${id}" transform="translate(${x} ${y})"><g transform="rotate(${r})" opacity=".92"><rect x="${-w / 2}" y="-72" width="${w}" height="128" rx="10" fill="none" stroke="${col}" stroke-width="12"/>${tx(0, size * 0.33, size, str, col)}</g></g>`;
// crowd strip: rows of tiny paper heads
const crowd = (y, rows, cols, palette) => {
  let s = "";
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = -40 + c * (1160 / cols) + (r % 2) * 18 + (rnd() - 0.5) * 8;
      s += `<circle cx="${x.toFixed(0)}" cy="${(y + r * 34 + (rnd() - 0.5) * 6).toFixed(0)}" r="${13 + rnd() * 3}" fill="${palette[Math.floor(rnd() * palette.length)]}"/>`;
    }
  return s;
};
const grassTufts = (y, n, f, l, h = 80, spread = 1160) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = -40 + (i * spread) / n + rnd() * 30, hh = h * (0.7 + rnd() * 0.6);
    s += cardP(`${x},${y} ${x + 14},${y - hh} ${x + 26},${y} ${x + 34},${y - hh * 0.8} ${x + 50},${y} `, f, l, 3, 4);
  }
  return `<g class="cut">${s}</g>`;
};
const ball = (r = 30, seamRot = 90) =>
  `<g class="cut"><circle r="${r}" fill="${P.red}"/><circle r="${r}" cx="${r * 0.08}" cy="${r * 0.1}" fill="${P.redD}" opacity=".35"/><g transform="rotate(${seamRot})"><rect x="${-r}" y="${-r * 0.07}" width="${r * 2}" height="${r * 0.14}" fill="${P.paper}"/></g></g>`;
