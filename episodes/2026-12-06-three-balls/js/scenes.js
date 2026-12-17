// ---------- Three Balls, Three Games: scenes ----------
const CREAM = "#E9E1CC", SKYB = "#BFD9E6", KRAFT2 = "#E3C98F";
const BCOL = { duk: "#8E1F26", kook: "#D7262E", sg: "#C4482A" };

// generic papercut ball (no logos). kind: duk = every row hand-stitched, kook = outer rows stitched / inner plain, sg = fat seam
const ball = (p, r, kind) => {
  const u = r / 200, b = -0.14 * r;
  const row = (dx, st, w, dash = "") =>
    `<path d="M${f1(b + dx)} ${f1(-r * 1.1)} Q${f1(b + dx + r * 0.55)} 0 ${f1(b + dx)} ${f1(r * 1.1)}" fill="none" stroke="${st}" stroke-width="${f1(w)}" ${dash ? `stroke-dasharray="${dash}"` : ""} stroke-linecap="round"/>`;
  const dash = `${f1(12 * u)} ${f1(9 * u)}`, cr = "#F3E7C8";
  let ridge = "", plain = "", st = "";
  if (kind === "duk") {
    ridge = row(0, "#6E1519", 28 * u);
    st = [-46, -24, 24, 46].map((d) => row(d * u, cr, 5 * u, dash)).join("");
  } else if (kind === "kook") {
    ridge = row(0, "#A31B22", 16 * u);
    plain = [-24, 24].map((d) => row(d * u, "#7A1217", 3.5 * u)).join("");
    st = [-46, 46].map((d) => row(d * u, cr, 5 * u, dash)).join("");
  } else {
    ridge = row(0, "#8A2D18", 60 * u) + row(-8 * u, "#E58F6A", 7 * u);
    st = [-44, 44].map((d) => row(d * u, cr, 6.5 * u, `${f1(18 * u)} ${f1(13 * u)}`)).join("");
  }
  let sc = "";
  if (kind === "sg") {
    for (let i = 0; i < 13; i++) {
      const x = r * 0.72 * Math.sin(i * 2.3), y = r * 0.8 * Math.cos(i * 1.7), a = i * 47, l = (14 + (i % 3) * 8) * u;
      sc += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + l * Math.cos(a))}" y2="${f1(y + l * Math.sin(a))}" stroke="${i % 2 ? "#5C1D10" : "#EFA27C"}" stroke-width="${f1(4.5 * u)}" stroke-linecap="round"/>`;
    }
  }
  return `<clipPath id="${p}c"><circle r="${r}"/></clipPath><clipPath id="${p}rv"><rect id="${p}rvR" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}"/></clipPath>` +
    `<g class="cut"><circle r="${r}" fill="${BCOL[kind]}" stroke="${C.ink}" stroke-width="${f1(Math.max(4, 6 * u))}"/></g>` +
    `<g clip-path="url(#${p}c)">${ridge}${plain}<g clip-path="url(#${p}rv)">${st}</g>${sc ? `<g id="${p}Sc">${sc}</g>` : ""}</g>` +
    `<path id="${p}Nd" d="M${f1(b)} ${f1(-r)} Q${f1(b + r * 0.55)} 0 ${f1(b)} ${f1(r)}" fill="none" stroke="none"/>` +
    `<g id="${p}Ndl"><circle r="${f1(12 * u + 4)}" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/></g>`;
};
const beatTag = (id, n, str) => `<g id="${id}">${card(90, 280, 150 + str.length * 37, 110)}${chip(150, 335, n, 40)}${tx(210, 362, 66, str, C.ink, "start")}</g>`;

// movement chart card, y 905..1185
const meter = (p, title, d, chipX, chipStr) =>
  `<g id="${p}M">${card(100, 905, 880, 280)}${tx(150, 972, 46, title, C.ink, "start")}` +
  `<line x1="160" y1="1140" x2="940" y2="1140" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><line x1="160" y1="1140" x2="160" y2="1000" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
  `${tw(940, 1172, 26, "BALL GETS OLDER", C.ink, "end")}</g>` +
  `<path id="${p}Ln" d="${d}" fill="none" stroke="${C.stamp}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<g id="${p}Dot"><circle r="16" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/></g>` +
  `<g id="${p}Ch2">${tagChip(chipX, 1010, chipStr)}</g>`;

// ---------- hook / loop frame ----------
const hookSet = (p, withBoard) => {
  const X = [240, 540, 840], K = ["duk", "kook", "sg"], N = ["DUKES", "KOOKABURRA", "SG"], T = ["ENGLAND", "AUSTRALIA", "INDIA"];
  let s = flat(CREAM) + grass(1500);
  K.forEach((k, i) => {
    s += `<g transform="translate(${X[i]} 890)"><g id="${p}g${i}">${ball(p + i, 120, k)}</g></g>`;
    if (withBoard) s += `<g id="${p}n${i}" transform="translate(${X[i]} 1105)">${card(-120, -52, 240, 130)}${tx(0, 2, i === 1 ? 42 : 52, N[i], C.ink)}${tw(0, 52, 30, T[i], C.stamp)}</g>`;
  });
  if (withBoard) s += hookBoard("hkB", "3 BALLS.", "3 SPORTS.", 285, 300);
  return svg(s, CREAM);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// 1: Dukes
put("sB", svg(flat(C.green) + beatTag("pbT", 1, "DUKES") + `<g id="pbCh">${tagChip(450, 310, "ENGLAND + WEST INDIES")}</g>` +
  `<g transform="translate(540 650)"><g id="pbB">${ball("pb", 200, "duk")}</g><circle id="pbRing" r="232" fill="none" stroke="${C.gold}" stroke-width="12" stroke-linecap="round"/>${[[-205, -150, 0], [212, -60, 1], [150, 190, 2]].map(([x, y]) => star4("pbSp", x, y, 24, C.gold)).join("")}</g>` +
  meter("pb", "SWING", "M170 1130 C 300 965 420 955 930 955", 540, "KEEPS SWINGING"), C.green));

// 2: Kookaburra
put("sC", svg(flat(KRAFT2) + beatTag("pcT", 2, "KOOKABURRA") + `<g id="pcCh">${tagChip(120, 410, "AUSTRALIA + MOST OTHERS")}</g>` +
  `<g transform="translate(540 670)"><g id="pcB">${ball("pc", 195, "kook")}</g></g>` +
  `<g id="pcOut">${tagChip(700, 560, "OUTER ROWS")}<path d="M700 600 L610 640" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/></g>` +
  meter("pc", "SWING", "M170 1130 C 240 950 330 930 460 1020 C 600 1110 760 1125 930 1128", 650, "GOES SOFT"), KRAFT2));

// 3: SG
put("sD", svg(flat(SKYB) + beatTag("pdT", 3, "SG") + `<g id="pdCh">${tagChip(330, 310, "INDIA")}</g>` +
  `<g transform="translate(540 650)"><g id="pdB">${ball("pd", 200, "sg")}</g>` +
  `<g id="pdSp"><path d="M-250 -60 A260 260 0 0 1 -120 -228" fill="none" stroke="${C.gold}" stroke-width="14" stroke-linecap="round"/><polygon points="-96,-244 -150,-262 -128,-208" fill="${C.gold}"/></g></g>` +
  `<g id="pdGr">${tagChip(660, 520, "THICK SEAM")}<path d="M780 575 L640 650" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/></g>` +
  meter("pd", "SPIN GRIP", "M170 1130 C 400 1125 560 1100 930 955", 170, "OLD BALL TAKES OVER"), SKYB));

// touring: new pitch, new ball
put("sE", svg(flat(C.dgreen) +
  `<g id="ePt" class="cut"><rect x="180" y="320" width="720" height="260" rx="22" fill="${C.pitch}"/><rect x="180" y="470" width="720" height="110" rx="22" fill="#D8C08A"/>${tx(540, 450, 86, "NEW PITCHES", C.paper)}</g>` +
  `<g id="eNb">${card(180, 650, 720, 560)}${tx(540, 760, 92, "NEW BALL", C.stamp)}` +
  `<g transform="translate(540 990)"><g id="e1">${ball("e1b", 150, "duk")}</g><g id="e2">${ball("e2b", 150, "kook")}</g><g id="e3">${ball("e3b", 150, "sg")}</g></g></g>`, C.dgreen));

// quiz
put("sQ", svg(flat(C.green) + tx(540, 380, 104, "ONE BALL FOR", C.paper) + `<g id="qH">${tx(540, 500, 124, "EVERY TEST?", C.gold)}</g>` +
  [["duk", "DUKES"], ["kook", "KOOKABURRA"], ["sg", "SG"]].map(([k, n], i) =>
    quizCard("qc" + (i + 1), 120, 600 + i * 190, 780, 160, i + 1, n, 70) + `<g transform="translate(815 ${680 + i * 190})">${ball("q" + i, 56, k)}</g>`).join(""), C.green));
