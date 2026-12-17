// ---------- props (all centred on 0,0; place with at()) ----------
const ballP = (id, r = 60, bite = false) => {
  const m = bite ? `<mask id="${id}-mk"><rect x="${-r * 2}" y="${-r * 2}" width="${r * 4}" height="${r * 4}" fill="#fff"/><circle cx="${r * 0.95}" cy="${-r * 0.35}" r="${r * 0.3}" fill="#000"/><circle cx="${r * 0.82}" cy="${r * 0.12}" r="${r * 0.28}" fill="#000"/><circle cx="${r * 0.55}" cy="${r * 0.5}" r="${r * 0.26}" fill="#000"/></mask>` : "";
  return `<g id="${id}" class="cut">${m}<g ${bite ? `mask="url(#${id}-mk)"` : ""}><circle r="${r}" fill="${C.red}"/><path d="M${-r * 0.62} ${-r * 0.5} A${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.1} ${-r * 0.82}" stroke="#D9574A" stroke-width="${r * 0.09}" fill="none" stroke-linecap="round"/>${[-0.09, 0.09].map((k) => `<path d="M${r * k} ${-r * 0.98} Q${r * (k + 0.34)} 0 ${r * k} ${r * 0.98}" stroke="${C.paper}" stroke-width="${r * 0.035}" fill="none" stroke-dasharray="${r * 0.07} ${r * 0.06}"/>`).join("")}</g></g>`;
};
const lozenge = (id, r = 34) =>
  `<g id="${id}" class="cut"><circle r="${r}" fill="#7FB35A"/><circle r="${r * 0.62}" fill="none" stroke="#B5D98E" stroke-width="${r * 0.14}"/><rect x="${-r * 0.1}" y="${-r}" width="${r * 0.2}" height="${r * 2}" fill="#5E9640" opacity=".0"/></g>`;
const mint = (id, r = 60) => {
  let s = `<g id="${id}" class="cut"><circle r="${r}" fill="${C.paper}"/>`;
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3;
    s += `<path d="M0 0 L${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)} A${r} ${r} 0 0 1 ${(r * Math.cos(a + 1.05)).toFixed(1)} ${(r * Math.sin(a + 1.05)).toFixed(1)}Z" fill="${C.stamp}"/>`;
  }
  return s + `<circle r="${r * 0.18}" fill="${C.paper}"/></g>`;
};
const sandSq = (id, w = 150, h = 120) => {
  let s = `<g id="${id}" class="cut"><polygon points="${torn(-w / 2, -h / 2, w, h, 10, 38)}" fill="${C.gold}"/>`;
  for (let i = 0; i < Math.round((w * h) / 1900); i++)
    s += `<circle cx="${(-w / 2 + 10 + rnd() * (w - 20)).toFixed(0)}" cy="${(-h / 2 + 10 + rnd() * (h - 20)).toFixed(0)}" r="${(2 + rnd() * 2.6).toFixed(1)}" fill="${rnd() > 0.5 ? "#B98A1F" : "#F2CE6B"}"/>`;
  return s + "</g>";
};
const dirtPile = (id, s = 1) =>
  `<g id="${id}" class="cut" transform="scale(${s})"><path d="M-120 40 Q-100 -20 -50 -10 Q-20 -70 30 -40 Q70 -60 100 -10 Q130 0 130 40Z" fill="#7A5230"/><circle cx="-60" cy="10" r="10" fill="#5E3E22"/><circle cx="30" cy="-10" r="12" fill="#5E3E22"/><circle cx="80" cy="14" r="9" fill="#9A6E44"/><circle cx="-20" cy="22" r="8" fill="#9A6E44"/></g>`;
const zipP = (id) => {
  let t = "";
  for (let i = 0; i < 14; i++) t += `<rect x="-22" y="${-160 + i * 24}" width="18" height="10" fill="#9AA3AB"/><rect x="4" y="${-148 + i * 24}" width="18" height="10" fill="#9AA3AB"/>`;
  return `<g id="${id}" class="cut"><rect x="-120" y="-190" width="240" height="380" rx="14" fill="#E9DFC4"/><rect x="-30" y="-190" width="60" height="380" fill="#D6CBAA"/>${t}<rect x="-26" y="-140" width="52" height="44" rx="10" fill="#6B7780"/><rect x="-10" y="-100" width="20" height="60" rx="8" fill="#C9D0D6"/></g>`;
};
// evidence bag: clear bag with red strip and a typewriter tag
const bag = (id, label, year, w = 620, h = 330) =>
  `<g id="${id}" class="cut"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#EDE7D3"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="64" rx="26" fill="${C.stamp}"/><rect x="${-w / 2}" y="${-h / 2 + 30}" width="${w}" height="34" fill="${C.stamp}"/>${tx(0, -h / 2 + 50, 40, "EVIDENCE", C.paper, "middle", 'letter-spacing="10"')}<rect x="${-w / 2 + 40}" y="${-h / 2 + 100}" width="${w - 80}" height="${h - 160}" rx="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="4" stroke-dasharray="14 8"/>${tw(0, -h / 2 + 100 + (h - 160) / 2 - 6, 50, label, C.ink)}${tw(0, -h / 2 + 100 + (h - 160) / 2 + 52, 40, year, C.stamp)}</g>`;
const stampP = (id, text, w = 420, h = 130, col = C.stamp) =>
  `<g id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10" fill="none" stroke="${col}" stroke-width="12"/><rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="4" fill="none" stroke="${col}" stroke-width="4"/>${tx(0, h * 0.2, h * 0.7, text, col)}</g>`;
const bubble = (id, x, y, w, h, lines, tail = "left") => {
  const t = tail === "left" ? `M${x + 50} ${y + h - 4} L${x - 10} ${y + h + 80} L${x + 150} ${y + h - 4}Z` : `M${x + w - 150} ${y + h - 4} L${x + w + 10} ${y + h + 80} L${x + w - 50} ${y + h - 4}Z`;
  return `<g id="${id}" class="cut"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="40" fill="${C.paper}"/><path d="${t}" fill="${C.paper}"/>${lines.map((l, i) => tx(x + w / 2, y + 100 + i * 96, 90, l, C.ink)).join("")}</g>`;
};
const tagChip = (x, y, str, col = C.paper) =>
  `<g class="cut"><rect x="${x}" y="${y}" width="${str.length * 22 + 36}" height="52" fill="${col}"/>${tw(x + 18, y + 38, 32, str, C.ink, "start")}</g>`;
const label = (id, x, y, str, ax, ay) =>
  `<g id="${id}"><line x1="${x}" y1="${y}" x2="${ax}" y2="${ay}" stroke="${C.ink}" stroke-width="7"/><polygon points="${ax},${ay} ${ax - 22},${ay + 8} ${ax - 8},${ay + 24}" fill="${C.ink}" transform="rotate(${(Math.atan2(ay - y, ax - x) * 180) / Math.PI - 135} ${ax} ${ay})"/><g class="cut"><rect x="${x - str.length * 14 - 20}" y="${y - 30}" width="${str.length * 28 + 40}" height="60" fill="${C.paper}"/>${tw(x, y + 14, 40, str, C.stamp)}</g></g>`;

// ---------- backgrounds (flat colour only) ----------
const grass = (y, h = 1920 - y) => {
  let s = `<rect x="0" y="${y}" width="1080" height="${h}" fill="${C.pitch}"/>`;
  for (let i = 0; i < 8; i++) s += `<rect x="${i * 270 - 60}" y="${y}" width="135" height="${h}" fill="${C.pitchD}" opacity=".7"/>`;
  return s;
};
const crowd = (y, rows = 5) => {
  let s = `<rect y="${y}" width="1080" height="${rows * 56 + 30}" fill="#39424E"/>`;
  const cols = [C.paper, C.gold, C.red, C.green, "#5FA8C9", "#F2CE6B"];
  for (let r = 0; r < rows; r++) for (let c = 0; c < 19; c++) s += `<circle cx="${(c * 60 + (r % 2 ? 30 : 0) + rnd() * 10).toFixed(0)}" cy="${y + 40 + r * 56}" r="21" fill="${cols[Math.floor(rnd() * 6)]}"/>`;
  return s;
};
const brickBg = (id = "") => {
  let s = `<rect width="1080" height="1920" fill="${C.brick}"/>`;
  for (let r = 0; r < 26; r++) {
    s += `<rect y="${r * 76 + 66}" width="1080" height="8" fill="${C.brickD}"/>`;
    for (let c = -1; c < 7; c++) s += `<rect x="${c * 190 + (r % 2 ? 95 : 0) + 180}" y="${r * 76}" width="8" height="76" fill="${C.brickD}"/>`;
  }
  return s;
};
const pavilion = () =>
  `<rect y="0" width="1080" height="1920" fill="#BFD9E6"/>${cloud(200, 520, 1.1)}${cloud(860, 640, 0.9)}<polygon points="40,900 540,700 1040,900" fill="#8E3B2B"/><rect x="60" y="900" width="960" height="420" fill="#E9DFC4"/><rect x="60" y="1236" width="960" height="84" fill="#D6CAA6"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${110 + i * 130}" y="950" width="70" height="150" fill="#7C6A52"/><rect x="${118 + i * 130}" y="958" width="54" height="64" fill="#A9C8D8"/>`).join("")}<rect x="480" y="760" width="120" height="140" fill="#E9DFC4"/><polygon points="470,760 540,690 610,760" fill="#8E3B2B"/>${grass(1320)}`;
const wacaBg = () => {
  let s = `<rect width="1080" height="1920" fill="#BFD9E6"/>${cloud(240, 480, 1)}${cloud(820, 560, 0.8)}`;
  [150, 930].forEach((x) => (s += `<rect x="${x - 14}" y="520" width="28" height="560" fill="#7C8790"/><rect x="${x - 90}" y="440" width="180" height="110" fill="#5A6770"/>${[0, 1, 2].map((i) => `<circle cx="${x - 55 + i * 55}" cy="495" r="18" fill="${C.paper}"/>`).join("")}`));
  return s + crowd(960, 4) + grass(1220);
};
const dubaiBg = () => {
  let s = `<rect width="1080" height="1920" fill="#E6D3A6"/>`;
  const b = [[40, 520, 110], [160, 380, 90], [260, 300, 120], [400, 260, 40], [450, 120, 60], [520, 380, 100], [640, 460, 110], [760, 340, 100], [880, 500, 120], [1000, 420, 90]];
  b.forEach(([x, y, w]) => (s += `<rect x="${x}" y="${y}" width="${w}" height="900" fill="#9A8F7A"/>`));
  s += `<polygon points="440,900 478,120 500,120 540,900" fill="#8B806C"/>`;
  return s;
};
const hobartBg = () => `<rect width="1080" height="1920" fill="#B8D2DF"/><polygon points="0,380 260,160 520,320 780,120 1080,360 1080,900 0,900" fill="#5F8872"/><polygon points="0,520 300,360 620,500 900,330 1080,480 1080,900 0,900" fill="#4E7660"/>${grass(660, 1260)}`;
const newlandsBg = () => `<rect width="1080" height="1920" fill="#B9D4E0"/>${cloud(860, 440, 0.9)}<polygon points="0,900 140,520 260,470 820,470 940,540 1080,900" fill="#6E8C9A"/><polygon points="0,900 260,760 520,820 820,720 1080,830 1080,1000 0,1000" fill="#5F8872"/>${grass(980)}<polygon points="380,1920 450,980 630,980 700,1920" fill="#D8BF86"/>`;
const heavenBg = () => `<rect width="1080" height="1920" fill="#A9C8D8"/>${rays("rays", 540, 760, 24, "#B7D2E0")}${cloud(170, 330, 1.2)}${cloud(900, 250, 1)}${cloud(930, 760, 0.8)}${cloud(120, 880, 0.9)}${grass(1230)}<rect x="0" y="1230" width="1080" height="14" fill="#4E7A34"/>`;
const wheelbarrow = (id) =>
  `<g id="${id}" class="cut"><polygon points="-260,-120 220,-150 150,60 -190,90" fill="${C.steel}"/><polygon points="-260,-120 220,-150 214,-120 -250,-86" fill="#3B5560"/><circle cx="-250" cy="150" r="76" fill="${C.ink}"/><circle cx="-250" cy="150" r="30" fill="#9AA3AB"/><line x1="-190" y1="90" x2="320" y2="210" stroke="${C.wood}" stroke-width="26" stroke-linecap="round"/><line x1="120" y1="40" x2="150" y2="230" stroke="${C.wood}" stroke-width="22" stroke-linecap="round"/></g>`;
const sparks = (cls, n, r0, r1, seedOff = 0) => {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + seedOff, r = r0 + rnd() * (r1 - r0), w = 18 + rnd() * 24;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    s += `<polygon class="${cls}" points="${x.toFixed(0)},${y.toFixed(0)} ${(x + Math.cos(a + 0.3) * w * 2).toFixed(0)},${(y + Math.sin(a + 0.3) * w * 2).toFixed(0)} ${(x + Math.cos(a - 0.4) * w).toFixed(0)},${(y + Math.sin(a - 0.4) * w).toFixed(0)}" fill="${i % 2 ? "#F29D38" : "#F7D358"}"/>`;
  }
  return s;
};
const star4 = (cls, x, y, r, fill = C.paper) => `<polygon class="${cls}" points="${x},${y - r} ${x + r * 0.28},${y - r * 0.28} ${x + r},${y} ${x + r * 0.28},${y + r * 0.28} ${x},${y + r} ${x - r * 0.28},${y + r * 0.28} ${x - r},${y} ${x - r * 0.28},${y - r * 0.28}" fill="${fill}"/>`;
