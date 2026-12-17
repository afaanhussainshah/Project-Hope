// ---------- cast ----------
const STAR = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", hair: "#1B1B1B", stubble: 1 };
const TAIL = { cap: C.green, band: "#0F3B2C", btn: C.gold, shirt: C.paper, hair: "#5A3A22" };
const GIL = { cap: "#174D3A", band: C.gold, btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#B0804C", stubble: 1 };
const dusk = () => `<rect width="1080" height="1920" fill="#F2B97A"/><rect y="0" width="1080" height="560" fill="#E58F5B"/><circle cx="540" cy="860" r="190" fill="${C.gold}"/>${cloud(200, 480, 0.9, "#F6D9B0")}${cloud(880, 640, 0.8, "#F6D9B0")}${grass(1100)}`;
const stumps = (x, y, s = 1) => at(x, y, s, `<g class="cut"><rect x="-60" y="-300" width="22" height="300" fill="#E9DFC4"/><rect x="-11" y="-300" width="22" height="300" fill="#E9DFC4"/><rect x="38" y="-300" width="22" height="300" fill="#E9DFC4"/><rect x="-62" y="-316" width="62" height="14" rx="6" fill="${C.gold}"/><rect x="0" y="-316" width="62" height="14" rx="6" fill="${C.gold}"/></g>`);
const chip = (id, x, y, str, col = C.ink, bg = C.paper) => `<g id="${id}" class="cut"><rect x="${x}" y="${y}" width="${str.length * 25 + 44}" height="62" fill="${bg}"/>${tw(x + 22, y + 44, 34, str, col, "start")}</g>`;
const card = (id, x, y, w, h) => `<g id="${id}">${board(x, y, w, h, C.paper, "#CFC6AE")}${tape(x + w / 2 - 75, y - 14, 150)}</g>`;

// A 0-4.1  star batter protected by a tailender
put("sA", svg(dusk() + chip("serA", 70, 290, "STAT WARS · NIGHTWATCHMAN", C.paper, C.stamp) + chip("lateA", 70, 372, "LATE IN THE DAY") +
  `<g id="starA">${at(300, 850, 0.85, guy("starA2", { ...STAR, m: "smile" }))}</g><g id="tailA">${at(760, 880, 0.85, guy("tailA2", { ...TAIL, m: "flat" }))}</g>
  <g id="shieldA"><g class="cut"><rect x="250" y="1190" width="580" height="86" fill="${C.ink}"/></g>${tx(540, 1255, 64, "PROTECT THE STAR", C.paper)}</g>`, "#F2B97A"));

// B 4.1-5.9  does it work?
put("sB", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysB", 540, 800, 24, "#CF9368")}<g id="qB">${board(160, 330, 760, 760, C.paper, "#CFC6AE")}${tape(465, 316, 150)}${tx(540, 930, 700, "?", C.stamp)}</g>`, C.kraft2));

// C 5.9-10.4  survive until stumps
put("sC", svg(dusk() + stumps(830, 1180, 1.1) + chip("jobC", 70, 290, "THE JOB: SURVIVE") +
  `<g id="tailC">${at(400, 880, 1.05, guy("tailC2", { ...TAIL, m: "flat" }))}</g>
  <g id="stumpsC"><g class="cut" transform="translate(690 470)"><rect width="300" height="110" fill="#2B2B2B"/>${tx(150, 82, 74, "STUMPS", C.gold)}</g></g>`, "#F2B97A"));

// D 10.4-14.9  384 of 558
(() => {
  const W = 760, fill = Math.round((W * 384) / 558);
  put("sD", svg(`<rect width="1080" height="1920" fill="#1C2B3A"/><g id="cardD">${board(100, 330, 880, 820, C.paper, "#CFC6AE")}${tape(465, 316, 150)}
${tx(540, 520, 190, "384 / 558", C.ink)}${tw(540, 590, 38, "NIGHTWATCHMAN INNINGS", C.ink)}
<rect x="160" y="650" width="${W}" height="110" fill="#D6CDB4"/><rect id="barD" x="160" y="650" width="${fill}" height="110" fill="${C.green}"/>
${tw(540, 1100, 38, "SURVIVED TO STUMPS", C.ink)}</g><g id="pctD">${tx(540, 990, 200, "~69%", C.stamp)}</g>
${chip("srcD", 100, 1176, "SOURCE: CRICKET MONTHLY, 2018")}`, "#1C2B3A"));
})();

// E 14.9-16.5  the problem
put("sE", svg(`<rect width="1080" height="1920" fill="${C.stamp}"/>${rays("raysE", 540, 780, 24, "#A60F1A")}<g id="probE" transform="translate(540 760) rotate(-5)">${board(-400, -230, 800, 460, C.paper, "#CFC6AE")}${tx(0, -20, 150, "BUT HERE'S", C.ink)}${tx(0, 140, 190, "THE PROBLEM", C.stamp)}</g>`, C.stamp));

// F1 16.5-23.7  78 of 107 finished below expected
(() => {
  let dots = "";
  for (let i = 0; i < 107; i++) {
    const c = i % 11, r = Math.floor(i / 11);
    dots += `<circle class="dotF" cx="${190 + c * 70}" cy="${480 + r * 56}" r="24" fill="${i < 78 ? C.stamp : C.green}"/>`;
  }
  put("sF1", svg(`<rect width="1080" height="1920" fill="#1C2B3A"/><g id="cardF">${board(100, 330, 880, 860, C.paper, "#CFC6AE")}${tape(465, 316, 150)}</g>${dots}
<g id="tF">${tx(540, 1120, 110, "78 OF 107", C.stamp)}${tw(540, 1168, 32, "TEAMS FINISHED BELOW EXPECTED", C.ink)}</g>
${chip("srcF", 100, 1205, "SPORTSTATS · TESTS 1980–98")}`, "#1C2B3A"));
})();

// F2 23.7-26.2  25+ runs short
put("sF2", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/><g id="cardF2">${board(100, 330, 880, 880, C.paper, "#CFC6AE")}${tape(465, 316, 150)}
${tw(160, 450, 38, "EXPECTED SCORE", C.ink, "start")}<rect x="160" y="480" width="760" height="120" fill="${C.green}"/>
${tw(160, 700, 38, "ACTUAL, WITH A NIGHTWATCHMAN", C.ink, "start")}<rect id="actF" x="160" y="730" width="540" height="120" fill="${C.stamp}"/></g>
<g id="gapF"><rect x="700" y="730" width="220" height="120" fill="none" stroke="${C.stamp}" stroke-width="8" stroke-dasharray="18 12"/></g>
<g id="shortF">${tx(540, 1060, 190, "25+ SHORT", C.stamp)}</g>`, C.kraft2));

// G 26.2-29.2  survive is not help
put("sG", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/><g id="cardG1">${board(120, 330, 840, 300, C.paper, "#CFC6AE")}${tx(540, 530, 180, "SURVIVING", C.green)}</g>
<g id="neqG" transform="translate(540 800)"><g class="cut"><circle r="110" fill="${C.ink}"/></g>${tx(0, 56, 170, "≠", C.paper)}</g>
<g id="cardG2">${board(120, 960, 840, 300, C.paper, "#CFC6AE")}${tx(540, 1160, 180, "HELPING", C.stamp)}</g>`, C.kraft2));

// H 29.2-33.3  Gillespie
put("sH", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysH", 540, 900, 24, "#CF9368")}<g id="gilH">${at(540, 900, 1.25, guy("gilH2", { ...GIL, m: "smirk" }))}</g>
<g id="nameH" transform="translate(540 330)">${board(-440, -50, 880, 150, C.paper, "#CFC6AE")}${tx(0, 70, 120, "JASON GILLESPIE", C.ink)}</g>
${chip("yrH", 70, 450, "THE FAMOUS EXCEPTION", C.paper, C.stamp)}`, C.kraft2));

// I 33.3-38.9  201 not out
put("sI", svg(`<rect width="1080" height="1920" fill="#1C2B3A"/>${crowd(300, 3)}<g id="sbI">${board(90, 520, 900, 700, "#24323F", "#101A24")}
${tw(540, 620, 40, "CHITTAGONG · 2006", C.gold)}<g id="runsI">${tx(540, 990, 340, "201*", C.gold)}</g>${tw(540, 1040, 52, "NOT OUT", C.paper)}${tw(540, 1130, 36, "AS NIGHTWATCHMAN · HIS FINAL TEST", "#B8C0C6")}</g>
<g id="stI" transform="translate(790 1230) rotate(-8)">${stampP("stampI", "FINAL TEST", 400, 120)}</g>`, "#1C2B3A"));

// K 38.9-40.2  would you send one in?
put("sK", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysK", 540, 760, 24, "#CF9368")}<g id="qK">${board(120, 330, 840, 520, C.paper, "#CFC6AE")}${tx(540, 560, 150, "WOULD YOU", C.ink)}${tx(540, 730, 150, "SEND ONE IN?", C.stamp)}</g>
<g id="yesK">${board(120, 940, 400, 170, C.green, "#0F3B2C")}${tx(320, 1060, 84, "SEND HIM", C.paper)}</g><g id="noK">${board(560, 940, 400, 170, C.stamp, "#8E1018")}${tx(760, 1060, 84, "KEEP HIM", C.paper)}</g>`, C.kraft2));
