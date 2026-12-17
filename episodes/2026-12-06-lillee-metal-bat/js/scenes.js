// ---------- Lillee's Metal Bat: scenes ----------
const SKY = "#BFD9E6";
const WHITES = { shirt: C.paper, collar: "#DDD5C0" };
const LHAIR = "#4A3322";
// Lillee: curls, headband, moustache (the rig's cap and brim are painted as hair)
const curls = [[-128, -178], [-94, -228], [-46, -254], [2, -262], [50, -252], [98, -226], [130, -176], [-158, -62], [158, -62]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="${LHAIR}"/>`).join("");
const LIL = {
  ...WHITES, cap: LHAIR, band: LHAIR, btn: LHAIR, hair: LHAIR, long: true,
  extra: curls + `<path d="M-150 -110 Q0 -136 150 -110 L150 -80 Q0 -104 -150 -80Z" fill="${C.paper}" stroke="#C9BFA6" stroke-width="4"/><path d="M-74 108 Q-38 72 0 90 Q38 72 74 108 Q36 96 0 106 Q-36 96 -74 108Z" fill="${LHAIR}"/>`,
};
const BREA = { ...K.ENG, ...WHITES, beard: true, hair: "#6B5B4A" };
const ENGW = { ...K.ENG, ...WHITES };
const WIW = { ...K.WI, ...WHITES };

// bats: handle at the top, toe at the bottom (local y -320..262)
const BLADE = "M-22 -180 L22 -180 L60 -128 L60 236 Q60 262 34 262 L-34 262 Q-60 262 -60 236 L-60 -128Z";
const handle = (grip) => `<rect x="-20" y="-320" width="40" height="150" rx="14" fill="${grip}"/>${[0, 1, 2].map((i) => `<rect x="-20" y="${-292 + i * 40}" width="40" height="7" fill="#6B6B6B"/>`).join("")}`;
const aluBat = (id) =>
  `<g id="${id}"><g class="cut">${handle(C.ink)}<path d="${BLADE}" fill="#AEB7BF" stroke="#66727C" stroke-width="8"/></g><rect x="-32" y="-118" width="18" height="346" rx="9" fill="#DDE3E8"/><rect x="26" y="-110" width="9" height="330" rx="4" fill="#8E99A3"/></g>`;
const woodBat = (id) =>
  `<g id="${id}"><g class="cut">${handle(C.stamp)}<path d="${BLADE}" fill="#E3C58E" stroke="${C.wood}" stroke-width="8"/></g><path d="M-26 -110 Q-34 60 -24 228 M4 -140 Q12 40 2 236 M30 -100 Q24 80 34 220" stroke="#C7A266" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
// a bat gripped in a rig hand, turned `rot` degrees (180 = blade straight up)
const gripped = (rot, bat) => `<g transform="rotate(${rot})"><g transform="translate(0 255)">${bat}</g></g>`;

// numbered beat: a gold tag hung on two strings, swings once (ids id+"W" to move, id to swing)
const hangTag = (id, n, title) =>
  `<g transform="translate(540 -60)"><g id="${id}W"><g id="${id}" transform="rotate(0)"><path d="M-300 -140 V380 M300 -140 V380" stroke="${C.ink}" stroke-width="6"/>${board(-420, 350, 840, 142, C.gold, "#B8892A")}<circle cx="-332" cy="421" r="50" fill="${C.stamp}"/>${tx(-332, 446, 70, n, C.paper)}${tx(50, 449, 78, title, C.ink)}</g></g></g>`;
const stampCard = (id, text, w, h = 140) =>
  `<g id="${id}">${card(-w / 2 - 14, -h / 2 - 12, w + 28, h + 24, C.paper, 14)}${stampP(id + "p", text, w, h)}</g>`;

// hook / loop frame: worm's-eye, Lillee walks out with a flat grey bat
const tower = (x, dir) =>
  `<polygon points="${x},1180 ${x + 54},1180 ${x + dir * 120 + 36},690 ${x + dir * 120 + 16},690" fill="#7C8790"/><g class="cut"><rect x="${x + dir * 120 - 50}" y="620" width="152" height="86" rx="10" fill="#5A6770"/></g>${[0, 1, 2].map((i) => `<circle cx="${x + dir * 120 - 18 + i * 44}" cy="663" r="15" fill="${C.paper}"/>`).join("")}`;
const boot = (id, x, y, flip) =>
  `<g transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}"><g id="${id}"><g class="cut"><path d="M-80 -70 Q-20 -96 62 -70 L74 -10 Q80 50 30 58 L-120 58 Q-156 40 -136 4 Q-118 -26 -80 -34Z" fill="#F4EFE2"/></g><rect x="-142" y="46" width="196" height="24" rx="12" fill="${C.ink}"/><path d="M-54 -52 L20 -30 M-62 -26 L14 -4" stroke="#C9BFA6" stroke-width="10" stroke-linecap="round"/></g></g>`;
const worm = (p, withBoard) =>
  svg(
    flat(SKY) + cloud(190, 760, 0.62) + cloud(920, 800, 0.55) + tower(30, 1) + tower(996, -1) +
      grass(1136) + `<rect y="1136" width="1080" height="14" fill="#4E7A34"/>` +
      `<g transform="translate(0 -24)"><g id="${p}Lil"><g class="cut"><polygon points="468,925 540,925 508,1135 372,1135" fill="#F4EFE2"/><polygon points="540,925 612,925 708,1145 572,1145" fill="#E6DFCB"/></g>` +
      boot(p + "BL", 440, 1165, false) + boot(p + "BR", 645, 1180, true) +
      at(540, 790, 0.43, guy(p + "G", { ...LIL, m: "smirk" })) +
      `<g class="cut"><line x1="608" y1="897" x2="676" y2="912" stroke="${C.paper}" stroke-width="42" stroke-linecap="round"/><line x1="676" y1="908" x2="716" y2="950" stroke="${C.ink}" stroke-width="26" stroke-linecap="round"/><polygon points="704,952 738,932 902,1150 880,1186 790,1196 764,1176" fill="#AEB7BF" stroke="#66727C" stroke-width="8" stroke-linejoin="round"/></g><polygon points="722,956 732,950 850,1160 822,1170" fill="#DDE3E8"/><circle cx="682" cy="914" r="26" fill="#E9B990"/></g></g>` +
      (withBoard ? hookBoard("hkB", "A BAT MADE OF", "METAL", 280, 306) : ""),
    SKY
  );
put("sA", worm("hk", true));
put("sX", worm("hk2", false));
document.querySelector("#sA svg").insertAdjacentHTML("beforeend",
  `<g id="u80">${board(78, 680, 290, 220)}${tape(158, 662, 130)}${tx(223, 768, 78, "UNTIL", C.ink)}${tx(223, 870, 100, "1980", C.stamp)}</g>` +
  `<g transform="translate(250 1015) rotate(-8)">${stampCard("nlSt", "NO LAW", 300, 112)}</g>`);

// 1 · Perth: Lillee walks out against England
put("sB", svg(wacaBg() +
  `<g id="bF1">${at(190, 1050, 0.36, guy("bE1", { ...ENGW, m: "o" }))}</g><g id="bF2">${at(385, 1075, 0.32, guy("bE2", { ...ENGW, m: "flat" }))}</g>` +
  `<g id="bLm">${at(655, 975, 0.6, guy("bL", { ...LIL, m: "smirk", arms: arm("bLA", 175, 250, 85, 40, C.paper, "#E9B990", gripped(192, aluBat("bBat"))) }))}</g>` +
  `<g id="bEng">${tagChip(110, 1160, "ENGLAND")}</g><g id="bNm">${tagChip(610, 1160, "D. LILLEE")}</g>` +
  hangTag("t1", 1, "THE WALK-OUT") + `<g id="bPl">${tagChip(332, 480, "PERTH · DEC 1979")}</g>`, SKY));

// the bat itself
const grid = () => {
  let s = flat("#1F3E73");
  for (let x = 60; x < 1080; x += 120) s += `<rect x="${x}" width="4" height="1920" fill="#33548C"/>`;
  for (let y = 60; y < 1920; y += 120) s += `<rect y="${y}" width="1080" height="4" fill="#33548C"/>`;
  return s;
};
put("sC", svg(grid() +
  `<g id="bigBat">${at(330, 770, 1.25, `<g transform="rotate(14)">${aluBat("cBat")}</g>`)}</g>` +
  `<g id="cAl">${card(480, 330, 480, 150, C.paper, 12)}${tx(720, 442, 96, "ALUMINIUM", C.stamp)}<path d="M560 482 L396 720" stroke="${C.paper}" stroke-width="9"/><circle cx="396" cy="720" r="16" fill="${C.paper}"/></g>` +
  `<g id="cName">${tagChip(560, 520, "THE 'COMBAT'", C.gold)}</g>` +
  `<g id="cLm">${at(745, 900, 0.5, guy("cL", { ...LIL, m: "grin" }))}</g>` +
  `<g transform="translate(700 1145) rotate(-4)">${stampCard("cInv", "CO-INVENTOR", 420, 104)}</g>`, "#1F3E73"));

// 2 · twelve days earlier, against the West Indies: not a murmur
put("sD", svg(flat(SKY) + grass(900) +
  at(215, 840, 0.45, guy("dW1", { ...WIW, m: "flat" })) + at(540, 840, 0.45, guy("dW2", { ...WIW, m: "flat" })) + at(865, 840, 0.45, guy("dU", { ...K.UMP, m: "flat" })) +
  board(60, 1005, 960, 200) +
  `<g id="dBat">${at(480, 1068, 0.72, `<g transform="rotate(90)">${aluBat("dB")}</g>`)}</g>` +
  hangTag("t2", 2, "NOBODY BLINKED") +
  `<g id="dCal">${card(190, 475, 700, 170)}<rect x="190" y="475" width="700" height="60" rx="18" fill="${C.stamp}"/><rect x="190" y="505" width="700" height="30" fill="${C.stamp}"/>${tw(540, 519, 36, "v WEST INDIES", C.paper)}<g id="dDays">${tx(540, 622, 80, "12 DAYS EARLIER", C.ink)}</g></g>` +
  `<g transform="translate(765 1182) rotate(-6)">${stampCard("dNf", "NO FUSS", 330, 96)}</g>`, SKY));

// 3 · the clang
const rings = (id, cx, cy, col) =>
  `<g id="${id}">${[110, 165, 220].map((r) => `<path d="M${cx - r * 0.5} ${cy - r * 0.87} A${r} ${r} 0 0 1 ${cx + r * 0.5} ${cy - r * 0.87} M${cx - r * 0.5} ${cy + r * 0.87} A${r} ${r} 0 0 0 ${cx + r * 0.5} ${cy + r * 0.87}" stroke="${col}" stroke-width="14" fill="none" stroke-linecap="round"/>`).join("")}</g>`;
put("sE", svg(wacaBg() +
  `<g id="eLm">${at(700, 920, 0.58, guy("eL", { ...LIL, m: "flat", arms: arm("eLA", -175, 250, -150, 160, C.paper, "#E9B990", gripped(96, aluBat("eBat"))) }))}</g>` +
  rings("eRg", 300, 1030, C.ink) +
  `<g id="eBall">${ballP("eBallB", 34)}</g>` +
  hangTag("t3", 3, "THE CLANG"), SKY));

// blink gag: it's a frying pan
const tiles = () => {
  let s = flat("#E9E1CC");
  for (let x = 0; x < 1080; x += 180) s += `<rect x="${x}" width="8" height="1920" fill="#D6CBAA"/>`;
  for (let y = 0; y < 1920; y += 180) s += `<rect y="${y}" width="1080" height="8" fill="#D6CBAA"/>`;
  return s;
};
put("g1", svg(tiles() +
  `<g transform="translate(800 1210)"><g id="pan" transform="rotate(0)"><g class="cut"><line x1="-110" y1="-110" x2="40" y2="40" stroke="${C.wood}" stroke-width="78" stroke-linecap="round"/><circle cx="-340" cy="-340" r="300" fill="#2B2B2B"/></g><circle cx="-340" cy="-340" r="238" fill="#454B52"/><path d="M-520 -400 A190 190 0 0 1 -400 -522" stroke="#6B737C" stroke-width="24" fill="none" stroke-linecap="round"/></g></g>` +
  `<g id="pBall">${ballP("pBallB", 66)}</g>` +
  `<g id="pTx">${tx(540, 480, 230, "CLANK!", C.stamp, "middle", "data-layout-ignore")}</g>`, "#E9E1CC"));

// England's captain complains
put("sF", svg(wacaBg() +
  `<g id="fBm">${at(320, 975, 0.6, guy("fB", { ...BREA, m: "frown", arms: arm("fBA", 175, 250, 120, -90, C.paper, "#E9B990", `<circle r="56" fill="${C.red}"/><path d="M-12 -54 Q22 0 -12 54 M12 -54 Q46 0 12 54" stroke="${C.paper}" stroke-width="4" fill="none" stroke-dasharray="8 6"/>`) }))}</g>` +
  `<g id="fMag"><line x1="850" y1="860" x2="935" y2="975" stroke="${C.ink}" stroke-width="40" stroke-linecap="round"/><g class="cut"><circle cx="750" cy="730" r="180" fill="#DCEBF2" stroke="${C.ink}" stroke-width="22"/></g>${at(750, 730, 1, ballP("magB", 130))}<path d="M690 690 l62 30 M726 770 l58 -16 M688 742 l30 40 M782 668 l34 44" stroke="${C.paper}" stroke-width="10" stroke-linecap="round"/></g>` +
  `<g id="fSay"><g class="cut"><rect x="120" y="290" width="800" height="250" rx="40" fill="${C.paper}"/><path d="M230 530 L300 730 L400 530Z" fill="${C.paper}"/></g>${tx(520, 400, 90, "IT'S DAMAGING", C.ink)}${tx(520, 496, 90, "THE BALL!", C.stamp)}</g>` +
  `<g id="fNm">${tagChip(80, 1150, "M. BREARLEY · ENGLAND CAPTAIN")}</g>`, SKY));

// the huddle: ten minutes gone
put("sG", svg(wacaBg() +
  `<g id="gU1w">${at(250, 960, 0.5, guy("gU1", { ...K.UMP, m: "flat" }))}</g><g id="gU2w">${at(830, 960, 0.5, guy("gU2", { ...K.UMP, m: "o", hair: "#8C8479" }))}</g><g id="gBw">${at(540, 1000, 0.54, guy("gB", { ...BREA, m: "talk" }))}</g>` +
  `<g id="gClk">${board(110, 295, 860, 300)}${tape(475, 277, 130)}<circle cx="280" cy="448" r="108" fill="${C.paper}" stroke="${C.ink}" stroke-width="12"/><path d="M280 448 L280 352 A96 96 0 0 1 363 400Z" fill="${C.gold}" id="gWedge"/><g transform="translate(280 448)"><g id="gHand" transform="rotate(0)"><line x1="0" y1="14" x2="0" y2="-88" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/></g></g><circle cx="280" cy="448" r="16" fill="${C.stamp}"/>${[0, 3, 5, 8].map((n) => `<g id="gN${n}">${tx(665, 500, 138, "+" + n + " MIN", C.ink, "middle", "data-layout-ignore")}</g>`).join("")}<g id="gTen">${tx(665, 500, 138, "+10 MIN", C.stamp)}</g></g>`, SKY));

// the swap: the metal bat goes spinning, wood comes in
const SWAP = { x: 430, y: 975, s: 0.68, hx: 105, hy: -150 };
const handX = SWAP.x + (175 + SWAP.hx) * SWAP.s, handY = SWAP.y + (250 + SWAP.hy) * SWAP.s;
put("sH", svg(flat(C.brick) + rays("hRays", 540, 800, 24, "#BF6049") +
  `<g id="hLm">${at(SWAP.x, SWAP.y, SWAP.s, guy("hL", { ...LIL, m: "wide", arms: arm("hLA", 175, 250, SWAP.hx, SWAP.hy, C.paper, "#E9B990", `<g id="hAlu">${gripped(192, aluBat("hA"))}</g><g id="hWd">${gripped(192, woodBat("hW"))}</g>`) }))}</g>` +
  `<g id="hFly"><g transform="translate(${handX} ${handY}) scale(${SWAP.s}) rotate(192) translate(0 255)">${aluBat("hF")}</g></g>` +
  `<g id="hMad"><path d="M150 560 l50 40 l-52 22 l58 44 M232 470 l16 66 l50 -34 l8 74" stroke="${C.gold}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` +
  `<g id="hNm">${tagChip(80, 1205, "D. LILLEE · FURIOUS")}</g>`, C.brick));

// 4 · the laws get rewritten (no law number on screen)
const lines = (y, n, w = 700) => Array.from({ length: n }, (_, i) => `<rect x="190" y="${y + i * 40}" width="${i % 2 ? w - 150 : w}" height="12" rx="6" fill="#C9BFA6"/>`).join("");
put("sI", svg(flat(C.kraft2) +
  `<g id="pg"><g class="cut"><rect x="130" y="488" width="820" height="712" rx="14" fill="${C.navy}"/></g>${card(150, 480, 780, 700, C.paper, 12)}${tw(540, 548, 38, "THE LAWS OF CRICKET", C.stamp)}${tx(540, 668, 104, "THE BAT", C.ink)}${lines(706, 3)}<g id="gap"><rect x="186" y="840" width="708" height="180" rx="14" fill="#EDE7D3" stroke="${C.ink}" stroke-width="5" stroke-dasharray="18 12"/>${tw(540, 944, 42, "MADE OF: ________", C.ink, "middle", "data-layout-ignore")}</g>${lines(1054, 3)}</g>` +
  `<g id="pen"><g transform="translate(700 940) rotate(38)"><g class="cut"><rect x="-22" y="-230" width="44" height="190" fill="${C.gold}"/><rect x="-22" y="-262" width="44" height="34" rx="8" fill="${C.stamp}"/><polygon points="-22,-40 22,-40 0,6" fill="#E3C58E"/></g><polygon points="-8,-8 8,-8 0,6" fill="${C.ink}"/></g></g>` +
  `<g id="yr">${tagChip(760, 505, "1980", C.gold)}</g>` +
  `<g transform="translate(540 930) rotate(-6)">${stampCard("mbw", "MUST BE WOOD", 690, 150)}</g>` +
  hangTag("t4", 4, "THE REWRITE"), C.kraft2));

// sounds like a myth. it happened.
put("sJ", svg(labBg(1170) + hookBoard("hmB", "SOUNDS LIKE", "A MYTH.", 320, 320, C.ink) +
  `<g id="jA">${at(360, 1045, 0.5, `<g transform="rotate(34)">${aluBat("jAb")}</g>`)}</g><g id="jW">${at(720, 1045, 0.5, `<g transform="rotate(-34)">${woodBat("jWb")}</g>`)}</g>` +
  `<g transform="translate(540 785) rotate(-7)"><g id="ihSt">${stampP("ihStp", "IT HAPPENED", 700, 160)}</g></g>`, "#E9E1CC"));

// quiz: genius or gimmick
put("sQ", svg(flat(C.green) + `<g id="qT">${board(120, 290, 840, 170)}${tape(475, 272, 130)}${tx(540, 412, 96, "THE METAL BAT?", C.ink)}</g>` +
  `<g id="qLm">${at(450, 720, 0.45, guy("qL", { ...LIL, m: "grin", arms: arm("qLA", 175, 250, 150, 20, C.paper, "#E9B990", gripped(196, aluBat("qB"))) }))}</g>` +
  quizCard("qc1", 170, 915, 740, 135, 1, "GENIUS", 78) + quizCard("qc2", 170, 1068, 740, 135, 2, "GIMMICK", 78), C.green));
