// ---------- USA vs Canada 1844: scenes ----------
const SKY1 = "#BFD9E6", WATER = "#7FB0C9", CREAM = "#E9E1CC", WOOD = "#8A5A33";
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;
const R0 = (n) => Math.round(n);

// ---------- hook / loop frame: three names crossed out ----------
const NATS = [["ENGLAND", C.paper, C.stamp], ["AUSTRALIA", C.gold, C.navy], ["INDIA", "#D9822B", C.paper]];
const hookSet = (p, withBoard) => {
  let s = flat(SKY1) + cloud(180, 700, 0.7) + cloud(900, 1180, 0.6);
  if (withBoard) NATS.forEach(([nm, fill, ink], i) => {
    const y = 650 + i * 170;
    s += `<g id="${p}${i}">${card(190, y, 700, 150, fill)}${tx(440, y + 110, 104, nm, ink)}</g>`;
    s += `<g transform="translate(790 ${y + 78}) rotate(-10)"><g id="${p}S${i}">${stampP(p + "Sp" + i, "NO", 230, 120)}</g></g>`;
  });
  if (withBoard) s += hookBoard("hkB", "FIRST INTERNATIONAL", "NOT WHERE YOU THINK", 285, 300);
  return svg(s, SKY1);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// ---------- 1: Manhattan, September 1844 ----------
const ISLAND = "M600 470 L690 490 L700 570 L655 720 L605 860 L550 990 L495 1100 L440 1180 L390 1160 L415 1070 L460 960 L505 840 L545 720 L565 600Z";
let waves = "";
[[120, 600], [180, 880], [820, 1120], [880, 760], [140, 1100]].forEach(([x, y]) => (waves += `<path d="M${x} ${y} q30 -22 60 0 t60 0" fill="none" stroke="#9CC4D8" stroke-width="8" stroke-linecap="round"/>`));
put("sB", svg(flat(WATER) + waves +
  `<g id="mIs"><g class="cut"><path d="${ISLAND}" fill="${C.kraft}"/></g><path d="M605 860 L550 990 L495 1100 L440 1180" fill="none" stroke="${C.kraftD}" stroke-width="10" stroke-dasharray="26 16" opacity=".6"/></g>` +
  `<g transform="translate(490 1020)"><g id="mPin"><g class="cut"><polygon points="-22,-46 22,-46 0,0" fill="${C.stamp}"/><circle cx="0" cy="-72" r="36" fill="${C.stamp}"/></g><circle cx="0" cy="-72" r="13" fill="${C.paper}"/></g></g>` +
  `<g id="mLb">${tagChip(130, 880, "MANHATTAN")}</g>` +
  `<g id="mCal">${card(620, 930, 370, 240)}<rect x="620" y="930" width="370" height="64" rx="18" fill="${C.stamp}"/><rect x="620" y="970" width="370" height="24" fill="${C.stamp}"/>${tx(805, 1075, 84, "SEPT", C.ink)}<g id="mYr">${tx(805, 1152, 84, "1844", C.stamp)}</g></g>` +
  beatTag("mTg", 1, "THE PLACE"), WATER));

// ---------- the ground, near 30th and Broadway ----------
let fence = "";
for (let i = 0; i < 18; i++) fence += `<rect x="${i * 62 + 10}" y="772" width="14" height="52" fill="${WOOD}"/>`;
const tent = (x) => {
  let s = `<g class="cut"><rect x="${x}" y="770" width="220" height="130" fill="${C.paper}"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${x + i * 55}" y="770" width="28" height="130" fill="${C.stamp}"/>`;
  return s + `<polygon points="${x - 20},770 ${x + 110},690 ${x + 240},770" fill="${C.stamp}"/></g>`;
};
put("sC", svg(flat(SKY1) + cloud(820, 520, 0.8) + grass(820) + `<rect y="772" width="1080" height="10" fill="${WOOD}"/>` + fence +
  `<g class="cut"><polygon points="450,905 630,905 880,1700 200,1700" fill="#D8C08A"/></g>` +
  `<g id="gTn">${tent(90)}</g>` +
  `<g class="cut"><rect x="528" y="830" width="8" height="75" fill="#F2E6C9"/><rect x="540" y="830" width="8" height="75" fill="#F2E6C9"/><rect x="552" y="830" width="8" height="75" fill="#F2E6C9"/></g>` +
  `<g id="gPole"><g class="cut"><rect x="838" y="880" width="26" height="350" fill="${C.navy}"/></g></g>` +
  `<g id="gB1"><g class="cut"><rect x="590" y="900" width="340" height="96" rx="10" fill="${C.pak}"/></g>${tx(760, 970, 74, "30TH ST", C.paper)}</g>` +
  `<g id="gB2"><g class="cut"><rect x="630" y="1020" width="340" height="96" rx="10" fill="${C.pak}"/></g>${tx(800, 1090, 74, "BROADWAY", C.paper)}</g>` +
  `<g id="gN">${tagChip(90, 300, "ST GEORGE'S CRICKET CLUB")}</g>`, SKY1));

// ---------- 2: United States v Canada, crowds, a thousand dollars ----------
const HEADS = [C.paper, C.gold, C.stamp, "#5FA8C9", "#F2CE6B", "#D9822B"];
const crowdRow = (i) => {
  let s = "";
  for (let c = 0; c < 10; c++) s += `<circle cx="${R0(100 + c * 98 + (i % 2 ? 48 : 0) + rnd() * 14)}" cy="${830 + i * 52}" r="26" fill="${HEADS[Math.floor(rnd() * 6)]}"/>`;
  return `<g id="dCr${i}">${s}</g>`;
};
put("sD", svg(flat(C.green) +
  `<g id="dUS">${card(80, 450, 440, 250, C.blue)}${tx(300, 600, 170, "USA", C.paper)}${tw(300, 660, 36, "UNITED STATES", C.paper)}</g>` +
  `<g id="dCA">${card(560, 450, 440, 250, C.stamp)}${tx(780, 590, 118, "CANADA", C.paper)}</g>` +
  `<g id="dVs"><circle cx="540" cy="590" r="56" fill="${C.gold}"/>${tx(540, 612, 66, "VS", C.ink)}</g>` +
  crowdRow(0) + crowdRow(1) + crowdRow(2) + crowdRow(3) +
  `<g transform="translate(540 1110)"><g id="dBag"><g class="cut"><path d="M-110 90 Q-175 -10 -85 -62 L-55 -112 Q0 -88 55 -112 L85 -62 Q175 -10 110 90 Q0 130 -110 90Z" fill="${C.kraft}"/></g><rect x="-62" y="-92" width="124" height="18" rx="9" fill="${C.kraftD}"/>${tx(0, 60, 82, "$1,000", C.ink)}</g></g>` +
  beatTag("dTg", 2, "THE MATCH"), C.green));

// ---------- Canada won by 23 runs ----------
put("sE", svg(flat(C.green) +
  `<g id="eCd">${card(100, 430, 880, 660)}</g>` +
  `<g id="eCa"><rect x="300" y="470" width="480" height="130" rx="14" fill="${C.stamp}"/>${tx(540, 568, 104, "CANADA", C.paper)}</g>` +
  `<g id="eBy">${tw(540, 665, 56, "WON BY", C.ink)}</g>` +
  `<g id="e23">${tx(540, 950, 320, "23", C.stamp)}</g>` +
  `<g id="eRu">${tx(540, 1050, 90, "RUNS", C.ink)}</g>`, C.green));

// ---------- 3: cricket was huge, then baseball took over ----------
const batC = `<g transform="translate(520 740) rotate(-35)"><g class="cut"><rect x="-56" y="-240" width="112" height="330" rx="16" fill="#E0B676"/><rect x="-15" y="90" width="30" height="150" rx="10" fill="${WOOD}"/></g><rect x="-15" y="150" width="30" height="18" fill="${C.stamp}"/></g>` +
  `<g transform="translate(650 900)"><g class="cut"><circle r="54" fill="${C.red}"/></g><path d="M-38 -38 Q0 -6 -38 38" fill="none" stroke="${C.paper}" stroke-width="6"/><path d="M38 -38 Q0 -6 38 38" fill="none" stroke="${C.paper}" stroke-width="6"/></g>`;
const batB = `<g transform="translate(520 740) rotate(35)"><g class="cut"><path d="M-28 -250 Q0 -268 28 -250 L42 -20 L18 230 L-18 230 L-42 -20Z" fill="#C79A5A"/></g><rect x="-20" y="170" width="40" height="22" fill="${C.navy}"/></g>` +
  `<g transform="translate(650 900)"><g class="cut"><circle r="54" fill="${C.paper}"/></g><path d="M-36 -34 Q-6 0 -36 34" fill="none" stroke="${C.stamp}" stroke-width="6" stroke-dasharray="8 6"/><path d="M36 -34 Q6 0 36 34" fill="none" stroke="${C.stamp}" stroke-width="6" stroke-dasharray="8 6"/></g>`;
put("sF", svg(flat(CREAM) +
  `<g id="fCr">${card(260, 430, 560, 700)}${batC}${tx(540, 1085, 100, "CRICKET", C.ink)}<g transform="translate(720 520) rotate(-8)"><g id="fHg">${stampP("fHgp", "HUGE", 300, 120)}</g></g></g>` +
  `<g id="fBa">${card(260, 430, 560, 700)}${batB}${tx(540, 1085, 100, "BASEBALL", C.ink)}</g>` +
  beatTag("fTg", 3, "THE FALL"), CREAM));

// ---------- 4: the same spot today ----------
let bl = "";
const tower = (x, w, h, col) => {
  let s = `<g class="cut"><rect x="${x}" y="${960 - h}" width="${w}" height="${h}" fill="${col}"/></g>`;
  for (let r = 0; r < Math.floor((h - 30) / 62); r++) for (let c = 0; c < Math.floor((w - 20) / 52); c++) s += `<rect x="${x + 16 + c * 52}" y="${960 - h + 24 + r * 62}" width="28" height="38" fill="${(r * 3 + c * 5) % 4 ? "#F2CE6B" : "#D9E3E8"}"/>`;
  return s;
};
bl += tower(560, 150, 380, "#8F3F2E") + tower(0, 230, 650, C.brick) + tower(230, 150, 430, "#5E6E7A") + tower(700, 200, 640, "#4F6D7A") + tower(900, 180, 500, C.brick) + tower(400, 170, 330, "#7C5E4A");
const walker = (id, x0, shirt, q) =>
  `<g transform="translate(${x0} 1010)"><g id="${id}"><g class="cut"><rect x="-30" y="-56" width="24" height="56" rx="8" fill="${C.navy}"/><rect x="6" y="-56" width="24" height="56" rx="8" fill="${C.navy}"/><rect x="-40" y="-170" width="80" height="124" rx="30" fill="${shirt}"/><circle cx="0" cy="-208" r="34" fill="#E9B990"/></g><g transform="translate(0 -300)"><g class="gq"><circle r="40" fill="${C.paper}"/>${tx(0, 26, 70, "?", C.stamp)}</g></g></g></g>`;
put("sG", svg(flat(SKY1) + cloud(200, 440, 0.7) + bl + `<rect y="960" width="1080" height="50" fill="#C8C2B0"/><rect y="1010" width="1080" height="320" fill="#4A5560"/><rect x="60" y="1228" width="960" height="14" fill="${C.gold}" opacity=".0"/>` +
  `<path id="yGh" d="M100 1110 a440 100 0 1 0 880 0 a440 100 0 1 0 -880 0" fill="none" stroke="${C.gold}" stroke-width="12" stroke-dasharray="30 18"/>` +
  `<g id="yGf"><ellipse cx="540" cy="1110" rx="440" ry="100" fill="${C.gold}" fill-opacity=".22"/></g>` +
  walker("gW1", 0, C.stamp) + walker("gW2", 0, "#2E7D32") + walker("gW3", 0, C.blue) +
  `<g id="yTag">${tagChip(60, 1085, "1844 · USA v CANADA")}</g>` +
  `<g transform="translate(540 1110)"><g id="yPin"><g class="cut"><polygon points="-22,-46 22,-46 0,0" fill="${C.stamp}"/><circle cx="0" cy="-72" r="36" fill="${C.stamp}"/></g><circle cx="0" cy="-72" r="13" fill="${C.paper}"/></g></g>` +
  beatTag("yTg", 4, "TODAY"), SKY1));

// ---------- send it to someone in New York ----------
let sk = "";
[[560, 90, 300, C.brick], [660, 110, 440, "#4F6D7A"], [780, 90, 340, C.paper], [880, 100, 400, "#D9822B"]].forEach(([x, w, h, col], i) => {
  let w2 = `<g class="cut"><rect x="${x}" y="${1140 - h}" width="${w}" height="${h}" fill="${col}"/></g>`;
  for (let r = 0; r < Math.floor((h - 20) / 56); r++) w2 += `<rect x="${x + 18}" y="${1140 - h + 20 + r * 56}" width="${w - 36}" height="26" fill="#F2CE6B" opacity=".8"/>`;
  sk += `<g>${w2}</g>`;
});
put("sQ", svg(flat(C.green) + nameChip("qN", 90, 300, "USA v CANADA · 1844") +
  `<g id="qSk">${sk}</g>` +
  bubble("qBu", 90, 450, 430, 290, ["DID YOU", "KNOW?"]) +
  `<g id="qPl"><g class="cut"><polygon points="-70,0 90,-46 -10,22" fill="${C.paper}"/><polygon points="-10,22 90,-46 24,66" fill="#DDD5C0"/></g></g>`, C.green));
