// ---------- The Six That Was Five: scenes ----------
const ENG19 = { cap: "#1F4E9B", band: "#163A75", btn: C.paper, shirt: "#4F93CF", collar: "#1F4E9B" };
const NZ19 = { ...K.NZ };
const STOKES = { ...ENG19, hair: "#A4561F", stubble: true };
const TAU = { ...K.UMP, hair: "#8C8479" };
const SKY = "#BFD9E6";
const TAN = "#D8BF86";

// World Cup trophy cutout (local: top -148, base +110)
const trophy = (id) =>
  `<g id="${id}"><g class="cut"><rect x="-74" y="76" width="148" height="34" rx="8" fill="#5A3A22"/><rect x="-56" y="56" width="112" height="22" rx="6" fill="${C.gold}"/>${[-32, 0, 32].map((d) => `<rect x="${d - 7}" y="-34" width="14" height="92" rx="5" fill="#C9D0D6"/>`).join("")}<rect x="-52" y="-48" width="104" height="18" rx="6" fill="${C.gold}"/><circle cy="-96" r="52" fill="${C.gold}"/></g><path d="M-50 -96 H50 M0 -146 V-46 M-36 -132 Q0 -102 36 -132 M-36 -60 Q0 -90 36 -60" stroke="#B8892A" stroke-width="5" fill="none"/></g>`;

// numbered beat strip across the top
const beatStrip = (id, n, title) =>
  `<g id="${id}">${board(90, 290, 840, 150)}${tape(445, 272, 130)}<circle cx="178" cy="366" r="52" fill="${C.stamp}"/>${tx(178, 392, 72, n, C.paper)}${tx(570, 394, 80, title, C.ink)}</g>`;

// stamp on its own cream card, so red ink reads on any background
const stampCard = (id, text, w, h = 140) =>
  `<g id="${id}">${card(-w / 2 - 14, -h / 2 - 12, w + 28, h + 24, C.paper, 14)}${stampP(id + "p", text, w, h)}</g>`;

// Lord's: brick pavilion with turrets, the white media centre, grass
const lords = () => {
  let s = flat(SKY) + cloud(190, 650, 0.65) + cloud(540, 610, 0.5);
  [[110, 650], [600, 650]].forEach(([x, y]) => (s += `<g class="cut"><rect x="${x - 55}" y="${y + 40}" width="110" height="130" fill="${C.brick}"/><polygon points="${x - 68},${y + 44} ${x},${y - 36} ${x + 68},${y + 44}" fill="#8E3B2B"/></g><rect x="${x - 18}" y="${y + 56}" width="36" height="46" rx="16" fill="#E9DFC4"/>`));
  s += `<g class="cut"><polygon points="190,752 355,668 520,752" fill="#8E3B2B"/><rect x="30" y="778" width="660" height="240" fill="${C.brick}"/><rect x="30" y="748" width="660" height="32" fill="#E9DFC4"/></g><circle cx="355" cy="722" r="17" fill="#E9DFC4"/>`;
  for (let i = 0; i < 7; i++) s += `<rect x="${52 + i * 92}" y="810" width="52" height="86" rx="24" fill="#7C6A52" stroke="#E9DFC4" stroke-width="7"/><rect x="${52 + i * 92}" y="924" width="52" height="70" fill="#7C6A52" stroke="#E9DFC4" stroke-width="7"/>`;
  s += `<g class="cut"><rect x="800" y="780" width="30" height="230" fill="#DDD5C0"/><rect x="940" y="780" width="30" height="230" fill="#DDD5C0"/><rect x="712" y="628" width="360" height="176" rx="88" fill="#F4EFE2"/><rect x="736" y="668" width="320" height="64" rx="32" fill="#5FA8C9"/></g>`;
  return s + grass(1000) + `<rect y="1000" width="1080" height="14" fill="#4E7A34"/>`;
};
const HERO_SB = board(175, 668, 730, 244, C.green, "#0F3B2C");
const hero = (p, withBoard) =>
  svg(
    lords() +
      `<g id="${p}Sc"${withBoard ? "" : " data-layout-ignore"}>${HERO_SB}<g id="${p}L">${tx(345, 818, 146, "241", C.paper)}${tw(345, 888, 36, "ENGLAND", C.gold)}</g><g id="${p}Eq">${tx(540, 814, 146, "=", C.gold)}</g><g id="${p}R">${tx(735, 818, 146, "241", C.paper)}${tw(735, 888, 36, "NEW ZEALAND", C.gold)}</g></g>` +
      at(540, 1024, 0.8, trophy(p + "Tr")) +
      (withBoard ? hookBoard("hkB", "WON WITHOUT", "MORE RUNS", 285, 300) : ""),
    SKY
  );
put("sA", hero("hk", true));
put("sX", hero("hk2", false));

// 1 · the final: both make 241
const flipNum = (p, x) =>
  `<g id="${p}F">${card(x - 135, 550, 270, 180)}${tx(x, 695, 150, "?", C.kraftD)}</g><g id="${p}B">${card(x - 135, 550, 270, 180, C.green)}${tx(x, 695, 150, "241", C.paper)}</g>`;
put("sB", svg(flat(SKY) + grass(1010) + beatStrip("b1", 1, "THE FINAL") +
  `<g id="bPl">${tagChip(420, 470, "LORD'S, 2019")}</g>` +
  `<g id="bEn">${at(300, 985, 0.6, guy("bE", { ...ENG19, m: "flat" }))}</g><g id="bNz">${at(780, 985, 0.6, guy("bN", { ...NZ19, m: "flat" }))}</g>` +
  board(70, 1140, 940, 120) + tagChip(205, 1156, "ENGLAND", C.gold) + tagChip(642, 1156, "NEW ZEALAND", C.gold) +
  flipNum("bL", 300) + flipNum("bR", 780) +
  `<g id="bEq"><circle cx="540" cy="640" r="72" fill="${C.gold}"/><rect x="502" y="612" width="76" height="18" fill="${C.ink}"/><rect x="502" y="650" width="76" height="18" fill="${C.ink}"/></g>`, SKY));

// 2 · the last over: Stokes dives, the throw hits his bat
const stumpsAt = (x, top, bot) =>
  `<g class="cut">${[-28, 0, 28].map((d) => `<rect x="${x + d - 9}" y="${top}" width="18" height="${bot - top}" rx="6" fill="#F2E6C9" stroke="${C.ink}" stroke-width="4"/>`).join("")}<rect x="${x - 40}" y="${top - 12}" width="80" height="12" rx="5" fill="${C.gold}"/></g>`;
const rope = `<g id="rope"><rect x="-20" y="772" width="1120" height="20" rx="10" fill="${C.paper}"/>${Array.from({ length: 12 }, (_, i) => `<polygon points="${i * 96 + 10},772 ${i * 96 + 40},726 ${i * 96 + 70},772" fill="${i % 2 ? C.paper : C.stamp}"/>`).join("")}</g>`;
const grille = `<g fill="none" stroke="#C9D0D6" stroke-width="12" stroke-linecap="round"><path d="M-150 62 Q0 96 150 62M-140 112 Q0 150 140 112M-52 76 V132M52 76 V132"/></g>`;
const diver =
  `<g class="cut"><line x1="665" y1="1030" x2="905" y2="985" stroke="#1F4E9B" stroke-width="60" stroke-linecap="round"/><line x1="660" y1="1062" x2="912" y2="1092" stroke="#4F93CF" stroke-width="60" stroke-linecap="round"/><ellipse cx="934" cy="978" rx="40" ry="30" fill="${C.paper}"/><ellipse cx="944" cy="1098" rx="40" ry="30" fill="${C.paper}"/></g>` +
  `<g transform="translate(500 955) rotate(-66) scale(0.5)">${guy("stk", { ...STOKES, m: "wide", extra: grille })}</g>` +
  `<g class="cut"><line x1="590" y1="1075" x2="372" y2="1112" stroke="#4F93CF" stroke-width="46" stroke-linecap="round"/><line x1="360" y1="1114" x2="296" y2="1116" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><rect x="110" y="1094" width="200" height="46" rx="12" fill="#E3C58E" stroke="${C.wood}" stroke-width="6"/><circle cx="358" cy="1114" r="27" fill="#E9B990"/></g>`;
put("sC", svg(flat(SKY) + crowd(540, 4) + grass(780) + rope +
  `<rect y="1000" width="1080" height="190" fill="${TAN}"/><rect y="1000" width="1080" height="10" fill="#C3A86E"/><polygon points="258,1004 276,1004 236,1188 218,1188" fill="#fff"/>` +
  stumpsAt(105, 900, 1085) +
  `<g id="stkMv">${diver}</g>` +
  `<g id="stkN">${tagChip(560, 1146, "B. STOKES · ENGLAND")}</g>` +
  `<g id="cBall">${ballP("cBallB", 32)}</g>` +
  beatStrip("b2", 2, "THE LAST OVER"), SKY));

// blink gag: the bat is a pinball flipper
const bumper = (x, y, r) => `<g class="cut"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.stamp}"/><circle cx="${x}" cy="${y}" r="${r * 0.68}" fill="${C.paper}"/><circle cx="${x}" cy="${y}" r="${r * 0.34}" fill="${C.gold}"/></g>`;
const flipper = `<line x1="0" y1="0" x2="270" y2="0" stroke="${C.stamp}" stroke-width="92" stroke-linecap="round"/><line x1="0" y1="0" x2="270" y2="0" stroke="#E4575E" stroke-width="26" stroke-linecap="round"/><circle r="22" fill="${C.paper}"/>`;
put("g1", svg(flat(C.navy) + `<g class="cut"><rect x="60" y="270" width="960" height="1200" rx="90" fill="${C.steel}"/></g>` +
  bumper(260, 520, 112) + bumper(800, 500, 98) + bumper(500, 760, 84) + star4("", 880, 820, 54, C.gold) + star4("", 180, 800, 44, C.gold) +
  `<g transform="translate(250 1200)"><g id="flpL" transform="rotate(26)" class="cut">${flipper}</g></g><g transform="translate(830 1200) rotate(154)"><g class="cut">${flipper}</g></g>` +
  `<g id="pbBall">${ballP("pbB", 52)}</g>` +
  `<g id="pbTx">${tx(540, 1050, 200, "PING!", C.gold, "middle", "data-layout-ignore")}</g>`, C.navy));

// the umpires give six
const upArms = (kit) => arm("umL", -175, 250, -20, 190, kit.shirt, "#E9B990") + arm("umR", 175, 250, 20, 190, kit.shirt, "#E9B990");
put("sD", svg(flat(SKY) + crowd(1080, 5) + grass(1388) +
  at(540, 1000, 0.62, guy("ump", { ...K.UMP, m: "flat", arms: upArms(K.UMP) })) +
  `<g id="six">${board(350, 300, 380, 350)}${tape(475, 282, 130)}${tx(540, 590, 320, "6", C.stamp)}</g>`, SKY));

// freeze frame: throw released, batters not crossed
const corner = (x, y, sx, sy) => `<path d="M${x} ${y + 90 * sy} V${y} H${x + 90 * sx}" fill="none" stroke="#fff" stroke-width="18"/>`;
const mini = (id, x, y, kit, o = {}) => at(x, y, 0.27, guy(id, { ...kit, ...o }));
put("sE", svg(grass(0, 1920) +
  `<g class="cut"><rect x="370" y="300" width="360" height="890" fill="${TAN}"/></g><rect x="370" y="420" width="360" height="12" fill="#fff"/><rect x="370" y="1090" width="360" height="12" fill="#fff"/>` +
  [-30, 0, 30].map((d) => `<circle cx="${550 + d}" cy="1135" r="11" fill="#F2E6C9" stroke="${C.ink}" stroke-width="4"/>`).join("") +
  `<g id="runA">${mini("ba1", 480, 575, ENG19, { m: "o", extra: grille })}</g><g id="runB">${mini("ba2", 620, 935, ENG19, { m: "o", extra: grille })}</g>` +
  at(180, 700, 0.27, guy("fld", { ...NZ19, m: "flat", arms: arm("fldA", 175, 250, 80, -430, NZ19.shirt, "#E9B990", `<circle r="64" fill="${C.red}"/>`) })) +
  `<g id="fldN">${tagChip(80, 835, "FIELDER")}</g>` +
  `<g id="thr"><line x1="268" y1="655" x2="520" y2="1100" stroke="#fff" stroke-width="8" stroke-dasharray="4 22" stroke-linecap="round"/></g>` +
  `<g id="eBall">${ballP("eBallB", 22)}</g>` +
  `<g id="nc"><path d="M480 718 V768 M464 750 L480 770 L496 750 M620 838 V788 M604 806 L620 786 L636 806" stroke="${C.stamp}" stroke-width="10" fill="none"/>${card(748, 698, 212, 160)}${tx(854, 766, 62, "NOT", C.ink)}${tx(854, 836, 54, "CROSSED", C.stamp)}</g>` +
  `<g id="frz">${corner(76, 292, 1, 1)}${corner(944, 292, -1, 1)}${corner(76, 1190, 1, -1)}${corner(944, 1190, -1, -1)}</g>` +
  `<g transform="translate(540 352) rotate(-3)">${stampCard("trSt", "THROW RELEASED", 660, 120)}</g>`, C.pitch));

// Taufel: five, not six, and not the decider
const notEq = (cx, cy) => `<rect x="${cx - 62}" y="${cy - 40}" width="124" height="28" fill="${C.stamp}"/><rect x="${cx - 62}" y="${cy + 14}" width="124" height="28" fill="${C.stamp}"/><line x1="${cx - 38}" y1="${cy + 84}" x2="${cx + 38}" y2="${cy - 84}" stroke="${C.stamp}" stroke-width="24"/>`;
put("sF", svg(labBg(1180) +
  `<g id="fiveSix">${board(170, 300, 740, 270)}${tape(475, 282, 130)}${tx(330, 515, 220, "5", C.ink)}${notEq(540, 437)}${tx(750, 515, 220, "6", C.ink)}</g>` +
  at(290, 915, 0.68, guy("tau", { ...TAU, m: "flat" })) +
  `<g id="unf">${card(522, 640, 438, 450)}<rect x="522" y="640" width="438" height="90" rx="18" fill="${C.stamp}"/><rect x="522" y="690" width="438" height="40" fill="${C.stamp}"/>${tx(741, 706, 50, "BUT HE SAYS", C.paper)}${tx(741, 845, 112, "UNFAIR", C.stamp)}${tx(741, 925, 56, "TO CALL THAT", C.ink)}${tx(741, 995, 56, "THE DECIDING", C.ink)}${tx(741, 1065, 56, "MOMENT", C.ink)}</g>` +
  `<g id="tauN">${tagChip(80, 1130, "SIMON TAUFEL · UMPIRE")}</g>`, "#E9E1CC"));

// 3 · the super over: 15 each
const soCard = (id, x, team) =>
  `<g id="${id}">${card(x, 660, 360, 370)}${tw(x + 180, 730, 40, team, C.stamp)}${tx(x + 180, 975, 240, "15", C.ink)}</g>`;
put("sG", svg(flat(C.green) + beatStrip("b3", 3, "SUPER OVER") +
  [0, 1, 2, 3, 4, 5].map((i) => `<g id="ov${i}">${at(180 + i * 138, 560, 1, ballP("ovb" + i, 40))}</g>`).join("") +
  soCard("so1", 90, "ENGLAND") + soCard("so2", 600, "NEW ZEALAND") +
  `<g id="soEq"><circle cx="525" cy="850" r="62" fill="${C.gold}"/><rect x="491" y="825" width="68" height="17" fill="${C.ink}"/><rect x="491" y="858" width="68" height="17" fill="${C.ink}"/></g>` +
  `<g transform="translate(540 1125) rotate(-4)">${stampCard("tdSt", "TIED AGAIN", 540, 120)}</g>`, C.green));

// 4 · the tie-break: boundary count (bars only, no totals)
put("sH", svg(flat(C.kraft2) + beatStrip("b4", 4, "THE TIE-BREAK") +
  `<g id="sheet">${card(150, 478, 780, 642)}${tx(540, 558, 64, "BOUNDARY COUNT", C.ink)}<rect x="190" y="582" width="700" height="8" fill="${C.kraftD}"/>` +
  `<rect id="barE" x="255" y="790" width="220" height="248" fill="#4F93CF"/><rect id="barN" x="605" y="912" width="220" height="126" fill="${C.ink}"/>` +
  `<rect x="200" y="1035" width="680" height="10" fill="${C.ink}"/>${tw(365, 1094, 40, "ENGLAND", C.ink)}${tw(715, 1094, 36, "NEW ZEALAND", C.ink)}</g>` +
  `<g id="moreT">${tx(365, 945, 84, "MORE", C.paper)}</g>` +
  at(365, 706, 0.76, trophy("hTr")), C.kraft2));

// three months later: the tally sheet goes through the shredder
const SH = { x: 260, y: 500, w: 560, h: 300, n: 10 };
const shArt =
  `<rect x="${SH.x}" y="${SH.y}" width="${SH.w}" height="${SH.h}" fill="${C.paper}"/>${tx(540, 562, 52, "BOUNDARY COUNT", C.ink, "middle", "data-layout-ignore")}<rect x="290" y="580" width="500" height="7" fill="${C.kraftD}"/>` +
  `<rect x="340" y="610" width="150" height="150" fill="#4F93CF"/><rect x="590" y="682" width="150" height="78" fill="${C.ink}"/><rect x="300" y="758" width="480" height="8" fill="${C.ink}"/>`;
const sw = SH.w / SH.n;
put("sI", svg(flat(C.steel) +
  `<defs><g id="shSheet">${shArt}</g><clipPath id="shTop"><rect width="1080" height="812"/></clipPath><clipPath id="shBot"><rect y="912" width="1080" height="1008"/></clipPath>${Array.from({ length: SH.n }, (_, k) => `<clipPath id="stc${k}"><rect x="${SH.x + k * sw + 2}" y="0" width="${sw - 4}" height="1920"/></clipPath>`).join("")}</defs>` +
  `<g id="dt">${board(150, 290, 780, 180)}${tape(475, 272, 130)}${tx(540, 390, 92, "3 MONTHS LATER", C.ink)}${tw(540, 446, 40, "OCTOBER 2019 · ICC", C.stamp)}</g>` +
  `<g clip-path="url(#shTop)"><g id="shFeed"><use href="#shSheet"/></g></g>` +
  `<g clip-path="url(#shBot)" data-layout-ignore><g id="shOut">${Array.from({ length: SH.n }, (_, k) => `<g id="stp${k}"><g clip-path="url(#stc${k})"><use href="#shSheet"/></g></g>`).join("")}</g></g>` +
  `<g id="shred" class="cut"><rect x="160" y="800" width="760" height="114" rx="26" fill="${C.ink}"/><rect x="230" y="806" width="620" height="16" rx="8" fill="#000"/><circle cx="855" cy="868" r="18" fill="${C.stamp}"/><rect x="215" y="856" width="170" height="24" rx="6" fill="#3A3A3A"/></g>` +
  `<g transform="translate(540 650) rotate(-9)">${stampCard("scr", "SCRAPPED", 600, 160)}</g>`, C.steel));

// sounds like a myth. it happened.
put("sJ", svg(labBg(1170) + hookBoard("hmB", "SOUNDS LIKE", "A MYTH.", 320, 320, C.ink) +
  at(540, 1070, 0.9, trophy("hmTr")) +
  `<g transform="translate(540 790) rotate(-7)"><g id="ihSt">${stampP("ihStp", "IT HAPPENED", 700, 160)}</g></g>`, "#E9E1CC"));

// quiz: who really won
put("sQ", svg(flat(C.green) + `<g id="qT">${board(120, 290, 840, 170)}${tape(475, 272, 130)}${tx(540, 412, 100, "WHO REALLY WON?", C.ink)}</g>` +
  `<g id="qEn">${at(255, 690, 0.45, guy("qE", { ...ENG19, m: "smile" }))}</g><g id="qNz">${at(825, 690, 0.45, guy("qN", { ...NZ19, m: "flat" }))}</g>` +
  at(540, 735, 0.95, trophy("qTr")) +
  quizCard("qc1", 170, 900, 740, 140, 1, "ENGLAND", 72) + quizCard("qc2", 170, 1060, 740, 140, 2, "NEW ZEALAND", 72), C.green));
