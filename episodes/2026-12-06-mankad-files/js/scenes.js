// ---------- The Mankad Files: scenes ----------
const WHITES = { shirt: C.paper, collar: "#DDD5C0" };
const MANK = { ...K.IND, ...WHITES, cap: C.navy, band: "#101A24", btn: C.paper };
const BROWN = { ...K.AUS, ...WHITES };
const BRAD = { ...K.AUS, ...WHITES };
const ASH = { cap: C.stamp, band: "#8F1D18", btn: C.gold, shirt: C.stamp, collar: "#8F1D18", skin: "#B98258", sk2: "#A06E48", hair: C.ink };
const BUT = { cap: "#254AA5", band: "#E0457B", btn: "#E0457B", shirt: "#254AA5", collar: "#E0457B" };
const DEEP = { ...K.IND, long: true };
const DEAN = { cap: C.navy, band: C.stamp, btn: C.paper, shirt: C.navy, collar: C.stamp, hair: "#9C6B3C", long: true };
const SKY = "#BFD9E6";

// stumps: three cream stumps, two bails (ids p+"b1", p+"b2")
const stumps = (p, x, top, bot) =>
  `<g class="cut">${[-30, 0, 30].map((d) => `<rect x="${x + d - 10}" y="${top}" width="20" height="${bot - top}" rx="6" fill="#F2E6C9" stroke="${C.ink}" stroke-width="4"/>`).join("")}</g>` +
  `<rect id="${p}b1" x="${x - 40}" y="${top - 14}" width="38" height="14" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>` +
  `<rect id="${p}b2" x="${x + 2}" y="${top - 14}" width="38" height="14" rx="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>`;

// two players at the bowler's-end crease: bowler left, non-striker right (already past the line)
const creaseSet = (p, L, R, bg) => {
  const hand = (kit, held) => arm(p + "A", 175, 250, 60, -420, kit.shirt, skinOf(kit), held);
  return svg(bg + stumps(p, 500, 860, 1100) +
    at(290, 900, 0.62, guy(p + "L", { ...L.kit, m: "flat", arms: hand(L.kit, L.ball ? ballP(p + "ball", 34) : "") })) +
    at(790, 900, 0.62, guy(p + "R", { ...R.kit, m: "flat" })) +
    `<g class="cut"><rect y="1080" width="1080" height="200" fill="${C.pitch}"/><rect y="1080" width="1080" height="12" fill="${C.pitchD}"/></g>` +
    `<polygon points="575,1092 605,1092 585,1280 555,1280" fill="#fff"/>` +
    `<g id="${p}nL">${tagChip(70, 1120, L.name)}</g><g id="${p}nR">${tagChip(1010 - (R.name.length * 22 + 36), 1120, R.name)}</g>`, SKY);
};
const fieldBg = (sky = SKY) => flat(sky) + cloud(220, 420, 0.9) + cloud(880, 560, 0.7) + grass(980);

// hook / loop frame: the non-striker's boot at the crease, CHEAT? stamp hovering
const hookSet = (p, withBoard) => {
  const pad = `<g class="cut"><rect x="-75" y="-360" width="150" height="320" rx="44" fill="#F4EFE2"/></g>${[-38, 0, 38].map((d) => `<rect x="${d - 6}" y="-330" width="12" height="270" rx="6" fill="#DDD5C0"/>`).join("")}<rect x="-75" y="-250" width="150" height="22" fill="#2B2B2B"/>`;
  const boot = `<g class="cut"><path d="M-90 -60 L60 -60 Q140 -50 150 0 L150 18 L-90 18Z" fill="#F4EFE2"/></g><rect x="-94" y="14" width="250" height="16" rx="6" fill="${C.ink}"/>${[-60, -10, 40, 90, 130].map((x) => `<rect x="${x}" y="28" width="10" height="12" fill="${C.ink}"/>`).join("")}<path d="M-40 -60 L10 -20 M0 -60 L50 -20" stroke="#C9BFA6" stroke-width="8"/>`;
  return svg(flat(SKY) + cloud(230, 650, 0.7) +
    `<rect y="1170" width="1080" height="750" fill="${C.pitch}"/><rect y="1170" width="1080" height="14" fill="${C.pitchD}"/>` +
    `<polygon points="560,1176 610,1176 570,1520 520,1520" fill="#fff"/>` +
    stumps(p, 210, 830, 1190) +
    `<g transform="translate(400 1150)"><g id="${p}Leg">${pad}${boot}</g></g>` +
    `<g transform="translate(0 0)"><g id="${p}Hand">${arm(p + "Hd", -160, 640, 330, 200, C.navy, "#E9B990")}</g></g>` +
    `<g transform="translate(820 790) scale(0.9)"><g id="${p}Bk"><g class="cut"><rect x="-150" y="-190" width="300" height="380" rx="16" fill="${C.navy}"/></g><rect x="-150" y="-190" width="34" height="380" fill="#101A24"/><rect x="-96" y="-150" width="216" height="300" rx="8" fill="none" stroke="${C.gold}" stroke-width="5"/>${tw(12, -50, 40, "LAWS", C.gold)}${tw(12, 6, 40, "OF", C.gold)}${tw(12, 62, 40, "CRICKET", C.gold)}</g></g>` +
    `<g transform="translate(720 760) rotate(-8)"${withBoard ? "" : " data-layout-ignore"}><g id="${p}St">${stampP(p + "Stp", "CHEAT?", 440, 150)}</g></g>` +
    (withBoard ? hookBoard("hkB", "CHEATING? NO.", "RUN-OUT.", 285, 300) : ""), SKY);
};
put("sA", hookSet("hk", true));
put("sX", hookSet("hk2", false));

// evidence desk: three bags in a row, exhibit n lifts out and grows
const BAGS = [["SYDNEY", "1947"], ["JAIPUR", "2019"], ["LORD'S", "2022"]];
const ROWX = [240, 540, 840];
const desk = (p, n) =>
  svg(flat(C.kraft2) + `<rect y="1240" width="1080" height="30" fill="${C.kraftD}"/>` +
    `<g id="${p}t">${tx(540, 430, 130, `EXHIBIT <tspan fill="${C.stamp}">${n}</tspan>`, C.ink)}</g>` +
    BAGS.map(([l, y], i) => `<g id="${p}r${i + 1}" data-layout-ignore><g transform="translate(${ROWX[i]} 1110) rotate(${[-4, 2, -2][i]}) scale(0.38)">${bag(p + "rb" + i, l, y)}</g></g>`).join("") +
    placeTag(540, 700, bag(p + "big", BAGS[n - 1][0], BAGS[n - 1][1], 700, 370)), C.kraft2);
put("sB", desk("d1", 1));
put("sE", desk("d2", 2));
put("sH", desk("d3", 3));

// Sydney 1947: Mankad warns Brown, then takes the bails
put("sC", creaseSet("c", { kit: MANK, name: "V. MANKAD · IND", ball: true }, { kit: BROWN, name: "B. BROWN · AUS" }, fieldBg()) );
document.querySelector("#sC svg").insertAdjacentHTML("beforeend",
  `<g id="cWarn">${bubble("cWb", 300, 470, 260, 170, ["OI!"], "left")}</g>` +
  `<g id="cOut">${label("cOl", 720, 560, "OUT OF CREASE", 640, 1060)}</g>`);

// Bradman's verdict
put("sD", svg(fieldBg() + at(540, 800, 0.78, guy("brd", { ...BRAD, m: "flat" })) +
  `<g id="brN">${tagChip(90, 1150, "D. BRADMAN · AUSTRALIA CAPTAIN")}</g>` +
  `<g transform="translate(540 420) rotate(-6)"><g id="brSt">${stampP("brStp", "LEGITIMATE", 720, 160)}</g></g>`, SKY));

// Jaipur 2019: Ashwin stops at the crease, Buttler out on 69
const night = flat(C.navy) + `<rect x="120" y="300" width="40" height="420" fill="#2B3B4C"/><rect x="60" y="270" width="160" height="70" rx="10" fill="#E9E1CC"/><rect x="920" y="300" width="40" height="420" fill="#2B3B4C"/><rect x="860" y="270" width="160" height="70" rx="10" fill="#E9E1CC"/>` + grass(980);
put("sF", creaseSet("f", { kit: ASH, name: "R. ASHWIN", ball: true }, { kit: BUT, name: "J. BUTTLER" }, night));
document.querySelector("#sF svg").insertAdjacentHTML("beforeend",
  `<g id="fP"><g transform="translate(290 520)"><g class="cut"><circle r="70" fill="${C.paper}"/></g><rect x="-30" y="-36" width="20" height="72" rx="4" fill="${C.ink}"/><rect x="10" y="-36" width="20" height="72" rx="4" fill="${C.ink}"/></g></g>` +
  `<g id="f69">${board(620, 380, 330, 220)}${tape(720, 362, 120)}${tw(785, 450, 40, "BUTTLER", C.ink)}${tx(785, 570, 120, "69", C.stamp)}</g>`);

// the IPL loses its mind
put("sG", svg(flat(C.navy) + crowd(1150, 6) +
  bubble("g1", 90, 320, 520, 170, ["SHAMEFUL!"], "left") + bubble("g2", 360, 560, 600, 170, ["IT'S THE LAW!"], "right") +
  bubble("g3", 90, 800, 470, 170, ["SPIRIT?!"], "left") + bubble("g4", 430, 1010, 530, 170, ["FAIR PLAY!"], "right"), C.navy));

// Lord's 2022: Deepti runs out Dean in Jhulan's farewell match
put("sI", creaseSet("i", { kit: DEEP, name: "D. SHARMA · IND", ball: true }, { kit: DEAN, name: "C. DEAN · ENG" }, fieldBg()));
document.querySelector("#sI svg").insertAdjacentHTML("beforeend",
  `<g transform="translate(540 300)"><g id="banW"><g id="ban" transform="rotate(0)"><line x1="-300" y1="-40" x2="-300" y2="20" stroke="${C.ink}" stroke-width="5"/><line x1="300" y1="-40" x2="300" y2="20" stroke="${C.ink}" stroke-width="5"/>${board(-390, 10, 780, 230)}${tx(0, 110, 70, "JHULAN GOSWAMI'S", C.ink)}${tx(0, 200, 80, "FAREWELL MATCH", C.stamp)}</g></g></g>`);

// the crowd boos
put("sJ", svg(pavilion() + crowd(1040, 8) +
  bubble("bo1", 80, 330, 400, 170, ["BOO!"], "left") + bubble("bo2", 560, 480, 400, 170, ["BOO!"], "right") + bubble("bo3", 250, 700, 460, 170, ["BOOO!"], "left"), SKY));

// seven days later: a tear-off calendar, SEP 24 to OCT 1
const DAYS = [24, 25, 26, 27, 28, 29, 30, 1];
put("sK", svg(flat(C.kraft2) + DAYS.map((d, k) => k).reverse().map((k) =>
  `<g id="pg${k}" data-layout-ignore>${card(240, 420, 600, 660)}<rect x="240" y="420" width="600" height="150" rx="18" fill="${C.stamp}"/><rect x="240" y="500" width="600" height="70" fill="${C.stamp}"/>${tx(540, 530, 86, k === 7 ? "OCT 2022" : "SEP 2022", C.paper)}${tx(540, 960, 330, DAYS[k], C.ink)}</g>`).join("") +
  `<rect x="360" y="396" width="30" height="64" rx="10" fill="${C.ink}"/><rect x="690" y="396" width="30" height="64" rx="10" fill="${C.ink}"/>`, C.kraft2));

// the law moves: the non-striker line tears out of UNFAIR PLAY and lands in RUN OUT
const page = (y, head, col) => `${card(110, y, 860, 380)}${tw(540, y + 62, 34, "LAWS OF CRICKET", C.stamp)}${tx(540, y + 160, 96, head, col)}<rect x="180" y="${y + 205}" width="720" height="140" rx="10" fill="none" stroke="${C.kraftD}" stroke-width="5" stroke-dasharray="16 10"/>`;
put("sN", svg(flat(C.kraft2) + `<g id="lp1">${page(290, "UNFAIR PLAY", C.ink)}</g><g id="lp2">${page(760, "RUN OUT", C.stamp)}</g>` +
  `<g id="lAr"><polygon points="520,680 560,680 560,707 585,707 540,744 495,707 520,707" fill="${C.stamp}"/></g>` +
  `<g id="strip">${card(180, 495, 720, 140, C.gold, 10)}${tx(540, 588, 64, "NON-STRIKER RUN-OUT", C.ink)}</g>`, C.kraft2));

// sounds like a myth. it happened.
put("sM", svg(labBg() + hookBoard("hmB", "SOUNDS LIKE", "A MYTH.", 330, 330, C.ink) +
  `<g transform="translate(540 870) rotate(-8)"><g id="ihSt">${stampP("ihStp", "IT HAPPENED", 720, 170)}</g></g>`, "#E9E1CC"));

// quiz: Mankad, fair or not cricket
put("sQ", svg(flat(C.green) + nameChip("quN", 90, 300, "V. MANKAD · INDIA") +
  at(250, 840, 0.72, guy("mk2", { ...MANK, m: "smile" })) +
  quizCard("qc1", 470, 560, 480, 170, 1, "FAIR", 70) + quizCard("qc2", 470, 770, 480, 170, 2, "NOT CRICKET", 62), C.green));
