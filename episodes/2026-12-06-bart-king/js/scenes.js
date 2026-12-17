// ---------- Bart King: scenes ----------
const BG1 = "#E9E1CC", SKYB = "#BFD9E6", KRAFTB = "#D8C08A", NAVYB = "#1C3A5E", SIL = "#1F2A3A", FADEB = "#B8C4CC";
const USA_R = "#B22234", USA_B = "#3C3B6E";

// flat-cut bowler silhouette, ~(-175..175, -450..310), faces right. arm pivots at (20,-230); id+"A" arm, id+"T" thrown ball (hidden)
const sil = (id, a = 25, col = SIL) => `<g id="${id}" class="cut">
<g fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">
<path d="M-10 -50 L-100 130 L-150 290" stroke-width="58"/><path d="M10 -50 L110 110 L100 290" stroke-width="58"/>
<path d="M0 -245 L0 -40" stroke-width="110"/><path d="M-20 -225 L-130 -300 L-120 -420" stroke-width="34"/></g>
<ellipse cx="-142" cy="298" rx="48" ry="16" fill="${col}"/><ellipse cx="118" cy="298" rx="48" ry="16" fill="${col}"/>
<circle cx="0" cy="-330" r="56" fill="${col}"/>
<g id="${id}A" transform="rotate(${a} 20 -230)"><path d="M20 -230 L20 -430" fill="none" stroke="${col}" stroke-width="34" stroke-linecap="round"/><g id="${id}Bl"><circle cx="20" cy="-448" r="26" fill="${C.stamp}" stroke="${C.ink}" stroke-width="4"/><path d="M6 -460 Q20 -448 6 -436" stroke="${C.paper}" stroke-width="4" fill="none"/></g></g>
<g transform="translate(92 -427)"><g id="${id}T" opacity="0"><circle r="26" fill="${C.stamp}" stroke="${C.ink}" stroke-width="4"/><path d="M-14 -12 Q0 0 -14 12" stroke="${C.paper}" stroke-width="4" fill="none"/></g></g>
</g>`;
const qMark = (id, x, y, r = 56) => `<g id="${id}"><g class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.gold}"/></g>${tx(x, y + r * 0.42, r * 1.3, "?", C.ink)}</g>`;
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;

const flagUS = (id) => {
  let s = `<g id="${id}" class="cut"><rect x="-150" y="-100" width="300" height="200" fill="${C.paper}"/>`;
  [0, 2, 4, 6].forEach((i) => (s += `<rect x="-150" y="${f1(-100 + i * 28.57)}" width="300" height="28.57" fill="${USA_R}"/>`));
  s += `<rect x="-150" y="-100" width="130" height="114" fill="${USA_B}"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += `<circle cx="${-128 + c * 30}" cy="${-76 + r * 30}" r="6" fill="${C.paper}"/>`;
  return s + `</g>`;
};
const flagEN = (id) => `<g id="${id}" class="cut"><rect x="-110" y="-73" width="220" height="146" fill="${C.paper}"/><rect x="-110" y="-17" width="220" height="34" fill="${C.stamp}"/><rect x="-17" y="-73" width="34" height="146" fill="${C.stamp}"/></g>`;

const hookSet = (p, withBoard) => {
  let s = flat(BG1) + grass(1160);
  s += `<g transform="translate(180 800) rotate(-6)"><g id="${p}Fe">${flagEN(p + "FeF")}${tape(-65, -92, 130, 2)}</g></g>`;
  s += `<g transform="translate(870 790) rotate(5)"><g id="${p}Fu">${flagUS(p + "FuF")}${tape(-65, -118, 130, -3)}</g></g>`;
  s += at(540, 985, 0.72, sil(p + "b", 160));
  s += qMark(p + "Q", 440, 700, 46);
  if (withBoard) s += `<g id="${p}Tg">${tagChip(313, 276, "SOUNDS LIKE A MYTH")}</g>`;
  if (withBoard) s += hookBoard("hkB", "ENGLAND'S BEST BOWLER", "WAS AMERICAN", 345, 300);
  return svg(s, BG1);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// 1: Philadelphia, the tour, the counties
const skyline = (id) => `<g id="${id}" class="cut"><rect x="70" y="640" width="70" height="160" fill="${C.brick}"/><rect x="150" y="540" width="62" height="260" fill="${C.brickD}"/><polygon points="150,540 212,540 181,480" fill="${C.steel}"/><circle cx="181" cy="590" r="19" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/><path d="M181 590 V578 M181 590 L190 594" stroke="${C.ink}" stroke-width="4" fill="none"/><rect x="222" y="660" width="100" height="140" fill="${C.steel}"/>${[[85, 665], [105, 665], [85, 705], [105, 705], [238, 685], [268, 685], [238, 730], [268, 730]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="22" fill="${C.paper}"/>`).join("")}</g>`;
const pav = (id) => `<g id="${id}" class="cut"><rect x="760" y="650" width="230" height="150" fill="#EDE7D3"/><polygon points="745,650 875,590 1005,650" fill="${C.brickD}"/><rect x="852" y="720" width="46" height="80" fill="${C.ink}"/>${[782, 928].map((x) => `<rect x="${x}" y="685" width="34" height="38" fill="${C.sky}" stroke="${C.ink}" stroke-width="4"/>`).join("")}<line x1="875" y1="590" x2="875" y2="505" stroke="${C.ink}" stroke-width="6"/><g id="${id}Fl"><rect x="878" y="505" width="70" height="46" fill="${C.paper}"/><rect x="878" y="522" width="70" height="12" fill="${C.stamp}"/><rect x="906" y="505" width="12" height="46" fill="${C.stamp}"/></g></g>`;
const sea = () => `<rect x="0" y="800" width="1080" height="270" fill="#4F86A8"/>` + [850, 960].map((y, r) => [...Array(9)].map((_, i) => `<path d="M${i * 140 - 40 + r * 60} ${y} q35 -28 70 0 q35 28 70 0" stroke="${C.paper}" stroke-width="7" fill="none" opacity=".7"/>`).join("")).join("");
const ship = (id) => `<g id="${id}" class="cut"><path d="M-95 0 L95 0 L72 52 L-72 52Z" fill="${C.navy}"/><rect x="-80" y="14" width="160" height="10" fill="${C.stamp}"/><rect x="-44" y="-42" width="88" height="42" fill="${C.paper}"/>${[-26, 0, 26].map((x) => `<circle cx="${x}" cy="-20" r="7" fill="${C.steel}"/>`).join("")}<rect x="-12" y="-86" width="28" height="46" fill="${C.brick}"/><rect x="-12" y="-86" width="28" height="12" fill="${C.ink}"/><circle class="sm" cx="4" cy="-112" r="14" fill="${C.paper}"/><circle class="sm" cx="22" cy="-138" r="18" fill="${C.paper}"/></g>`;
const bat = (id) => `<g id="${id}" class="cut"><rect x="-12" y="-150" width="24" height="100" rx="8" fill="${C.wood}"/><rect x="-34" y="-62" width="68" height="170" rx="14" fill="#D9B27A"/><rect x="-34" y="-62" width="68" height="14" fill="#B8925A"/></g>`;
put("sB", svg(flat(SKYB) + cloud(520, 520, 0.7) + cloud(880, 440, 0.5) + sea() +
  beatTag("pbTg", 1, "PHILADELPHIA") + skyline("pbSk") + `<g id="pbC1">${tagChip(60, 410, "PHILADELPHIA")}</g>` + pav("pbEn") + `<g id="pbC2">${tagChip(790, 410, "ENGLAND")}</g>` +
  `<g transform="translate(540 625) rotate(28)"><g id="pbBt">${bat("pbBat")}</g></g>` + `<g transform="translate(610 705)"><g id="pbBl">${ballP("pbBall", 36)}</g></g>` +
  `<g transform="translate(160 925)"><g id="pbSh">${ship("pbShip")}</g></g>` +
  `<g transform="translate(540 640) rotate(-5)"><g id="pbVs">${stampP("pbVsp", "VS", 220, 140)}</g></g>`, SKYB));

// 2: the star, tall and fast, swinging it late on purpose
put("sC", svg(flat(KRAFTB) + beatTag("cbTg", 2, "THE STAR") +
  [[50, 790, 130], [70, 840, 100], [50, 890, 150]].map(([x, y, w], i) => `<g class="cbSk"><rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${C.paper}"/></g>`).join("") +
  at(290, 880, 0.62, sil("cb", 160)) + qMark("cbQ", 180, 600, 46) +
  `<g id="cbRu"><path id="cbRuP" d="M520 1066 V610" stroke="${C.ink}" stroke-width="7" fill="none"/><path d="M500 1066 H540 M500 610 H540" stroke="${C.ink}" stroke-width="7"/><path d="M520 1066 V610" stroke="${C.gold}" stroke-width="0"/></g>` +
  `<g id="cbDg"><g class="cut"><rect x="620" y="410" width="360" height="710" rx="26" fill="${C.paper}"/></g><rect x="680" y="440" width="240" height="650" fill="${C.pitch}"/><rect x="680" y="480" width="240" height="6" fill="${C.paper}"/><rect x="680" y="1040" width="240" height="6" fill="${C.paper}"/>${[-22, 0, 22].map((d) => `<rect x="${800 + d - 5}" y="1046" width="10" height="34" fill="#F2E6C9" stroke="${C.ink}" stroke-width="3"/>`).join("")}<path id="cbPath" d="M800 500 L800 820 Q800 950 730 1036" stroke="${C.stamp}" stroke-width="10" fill="none" stroke-linecap="round"/></g>` +
  `<g transform="translate(800 500)"><g id="cbBall"><circle r="20" fill="${C.stamp}" stroke="${C.ink}" stroke-width="4"/></g></g>` +
  `<g id="cbLate">${tagChip(838, 730, "LATE", C.gold)}</g>` +
  `<g transform="translate(780 640) rotate(-8)"><g id="cbSt">${stampP("cbStp", "ON PURPOSE", 360, 110)}</g></g>`, KRAFTB));

// 3: 1908 in numbers
const stat = (id, x, y, w, h, big, small, bs, ss) => `<g id="${id}">${card(x, y, w, h)}${tx(x + w / 2, y + (small ? h * 0.62 : h * 0.72), bs, big, C.ink)}${small ? tx(x + w / 2, y + h - 26, ss, small, C.stamp) : ""}</g>`;
put("sD", svg(flat(NAVYB) + beatTag("dTg", 3, "THE SEASON") +
  stat("dY", 90, 420, 420, 150, "1908", "", 110) + stat("dA", 570, 420, 420, 150, "AGE 35", "", 100) +
  stat("dW", 90, 590, 420, 210, "87", "WICKETS", 150, 52) + stat("dR", 570, 590, 420, 210, "11", "RUNS EACH", 150, 52) +
  `<g id="dL">${card(90, 830, 900, 310)}${tx(540, 888, 46, "ENGLISH AVERAGES, 1908", C.ink)}` +
  `<g id="dL1"><rect x="130" y="915" width="820" height="80" rx="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>${chip(190, 955, 1, 32)}${tx(260, 973, 56, "? ? ? ? ?", C.ink, "start")}</g>` +
  `<rect x="130" y="1010" width="700" height="50" rx="12" fill="#D9D2BC"/>${chip(180, 1035, 2, 22)}<rect x="130" y="1074" width="560" height="50" rx="12" fill="#D9D2BC"/>${chip(180, 1099, 3, 22)}</g>` +
  `<g transform="translate(850 955) rotate(-8)"><g id="dTop">${stampP("dTopp", "TOP", 190, 96)}</g></g>`, NAVYB));

// 4: the fade
const BARX = [100, 270, 440, 610, 780], BARH = [420, 420, 420, 420, 420];
put("sE", svg(flat(FADEB) + beatTag("eTg", 4, "THE FADE") + `<g id="eCh">${tagChip(520, 420, "AMERICAN CRICKET")}</g>` +
  `<rect x="60" y="1100" width="900" height="12" fill="${C.ink}"/>` +
  BARX.map((x, i) => `<g id="eB${i}" class="cut"><rect x="${x}" y="${1100 - BARH[i]}" width="130" height="${BARH[i]}" fill="${C.kraft}"/><rect x="${x}" y="${1100 - BARH[i]}" width="130" height="18" fill="${C.kraftD}"/></g>`).join("") +
  `<g id="eFW"><g transform="translate(165 590) scale(0.3)">${sil("ef", 25)}</g></g>`, FADEB));

// reveal
put("sF", svg(flat(KRAFTB) + board(170, 400, 740, 640, C.paper, "#DDD5C0") + tape(475, 382, 130) +
  `<g id="sfQ">${at(540, 730, 0.62, sil("sfS", 25))}${qMark("sfQm", 770, 560, 70)}</g>` +
  `<g id="sfR">${at(540, 760, 0.82, guy("bk", { cap: C.navy, band: C.stamp, btn: C.gold, shirt: C.paper, collar: "#DDD5C0", hair: "#3A2616", extra: `<path d="M-52 98 Q0 76 52 98 Q0 116 -52 98Z" fill="#3A2616"/>` }))}</g>` +
  `<g id="sfN"><g class="cut"><rect x="150" y="990" width="780" height="170" rx="16" fill="${C.gold}"/></g>${tx(540, 1115, 140, "BART KING", C.ink)}</g>` +
  `<g id="sfSp">${[[220, 520], [880, 480], [250, 940], [870, 930]].map(([x, y]) => `<circle class="sfd" cx="${x}" cy="${y}" r="16" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>`).join("")}</g>`, KRAFTB));

// quiz
const bub = (id, y, col) => `<g id="${id}">${card(520, y, 440, 150)}<circle cx="590" cy="${y + 75}" r="36" fill="${col}"/><rect x="650" y="${y + 40}" width="260" height="20" rx="10" fill="#D9D2BC"/><rect x="650" y="${y + 80}" width="190" height="20" rx="10" fill="#D9D2BC"/></g>`;
put("sQ", svg(flat(C.green) + `<g id="qTg">${tagChip(90, 300, "SOUNDS LIKE A MYTH")}</g>` +
  at(270, 900, 0.58, sil("qS", 25, "#EFE8D6")) + qMark("qQ", 190, 640, 50) +
  bub("qb1", 440, COLN[1]) + bub("qb2", 620, COLN[2]) + bub("qb3", 800, COLN[3]) + `<g id="qCm">${tagChip(520, 980, "COMMENT YOUR PICK", C.gold)}</g>`, C.green));
