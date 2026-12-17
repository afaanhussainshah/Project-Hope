// ---------- The Test Stopped for a Boat: scenes ----------
const CREAM = "#E9E1CC", SEA = "#3F7F9C", SEAD = "#2F6683", SKYB = "#BFD9E6", NAVY = "#1C2B3A";

// ship, bottom of the hull at y 0, centred on x 0
const shipP = (id) => `<g id="${id}"><g class="cut">
<polygon points="-270,-44 270,-44 215,48 -215,48" fill="${NAVY}"/><rect x="-262" y="-60" width="524" height="24" fill="${C.stamp}"/>
<rect x="-190" y="-130" width="380" height="74" fill="${C.paper}"/><rect x="-120" y="-196" width="240" height="70" fill="#EDE7D3"/>
<rect x="-60" y="-300" width="62" height="108" fill="${C.stamp}"/><rect x="-60" y="-300" width="62" height="26" fill="${C.ink}"/>
<rect x="30" y="-280" width="56" height="90" fill="${C.stamp}"/><rect x="30" y="-280" width="56" height="24" fill="${C.ink}"/>
${[-150, -90, -30, 30, 90, 150].map((x) => `<circle cx="${x}" cy="-92" r="13" fill="${SEAD}"/>`).join("")}
${[-70, 0, 70].map((x) => `<circle cx="${x}" cy="-160" r="11" fill="${SEAD}"/>`).join("")}</g>
<circle class="${id}sm" cx="-26" cy="-330" r="26" fill="${C.paper}" opacity="0"/><circle class="${id}sm" cx="-10" cy="-372" r="34" fill="${C.paper}" opacity="0"/><circle class="${id}sm" cx="14" cy="-420" r="40" fill="${C.paper}" opacity="0"/></g>`;
const waves = (id, y, col, n = 9) => {
  let p = `M-60 ${y}`;
  for (let i = 0; i < n; i++) p += ` q60 -34 120 0 t120 0`;
  return `<g id="${id}"><path d="${p} V${y + 400} H-60Z" fill="${col}"/></g>`;
};

// ----- hook / loop frame
const hookSet = (p, withBoard) =>
  svg(flat(C.dgreen) +
    (withBoard ? hookBoard(p + "B", "42 SHORT.", "BOAT LEAVING.", 285, 330) : "") +
    `<g id="${p}S">${card(150, 690, 780, 330)}${tw(540, 745, 40, "ENGLAND", C.ink)}${tx(540, 925, 170, "654/5", C.ink)}${tw(540, 985, 40, "TARGET 696", C.stamp)}</g>` +
    `<g id="${p}C"><circle cx="880" cy="700" r="98" fill="${C.stamp}" class="cut"/>${tx(880, 738, 120, "42", C.paper)}</g>` +
    `<rect x="0" y="1080" width="1080" height="130" fill="${SEAD}"/>` +
    `<g id="${p}Sh"><g transform="translate(${withBoard ? 230 : 230} 1150) scale(.5)">${shipP(p + "ship")}</g></g>` +
    `<rect x="0" y="1150" width="1080" height="60" fill="${SEA}"/>`, C.dgreen);
put("sA", hookSet("hk", true));
put("sX", hookSet("hx", true));
document.querySelectorAll("#sX text").forEach((t) => t.setAttribute("data-layout-ignore", ""));

// ----- durban
put("sB", svg(flat(CREAM) + `<rect y="1250" width="1080" height="670" fill="${C.kraft2}"/><rect y="1250" width="1080" height="14" fill="${C.kraftD}"/>` +
  `<g id="dbBoard">${board(140, 700, 800, 260)}${tape(475, 682, 130)}${tx(540, 880, 190, "DURBAN", C.ink)}</g>` +
  `<g transform="translate(540 650)"><g id="dbPin"><g class="cut"><path d="M0 0 C-90 -120 -150 -190 -150 -260 A150 150 0 1 1 150 -260 C150 -190 90 -120 0 0Z" fill="${C.stamp}"/></g><circle cx="0" cy="-260" r="52" fill="${C.paper}"/></g></g>` +
  `<g id="dbDate">${card(240, 1010, 600, 120)}${tw(540, 1090, 64, "MARCH 1939", C.ink)}</g>`, CREAM));

// ----- 1. timeless test: clock crossed out, then trophy
const clockFace = () => {
  let s = `<g class="cut"><circle r="250" fill="${C.paper}" stroke="${C.ink}" stroke-width="16"/></g>`;
  for (let i = 0; i < 12; i++) { const [a, b] = pt(0, 0, 215, i * 30), [c, d] = pt(0, 0, 175, i * 30); s += `<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>`; }
  return s + `<g id="clMin"><line x1="0" y1="0" x2="0" y2="-170" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/></g><line x1="0" y1="0" x2="${f1(pt(0, 0, 110, 150)[0])}" y2="${f1(-pt(0, 0, 110, 150)[1])}" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/><circle r="18" fill="${C.stamp}"/>`;
};
const trophy = () => `<g class="cut"><path d="M-150 -170 H150 V-60 Q150 60 0 100 Q-150 60 -150 -60Z" fill="${C.gold}"/><path d="M-150 -140 Q-250 -140 -230 -50 Q-210 20 -120 30" fill="none" stroke="${C.gold}" stroke-width="30" stroke-linecap="round"/><path d="M150 -140 Q250 -140 230 -50 Q210 20 120 30" fill="none" stroke="${C.gold}" stroke-width="30" stroke-linecap="round"/><rect x="-30" y="95" width="60" height="100" fill="#C9971F"/><rect x="-120" y="190" width="240" height="50" rx="8" fill="${C.wood}"/></g><polygon points="-70,-120 -40,-120 -90,40 -120,20" fill="#F3D78A"/>`;
put("sC", svg(flat(C.kraft2) +
  `<g id="tlH">${chip(150, 350, 1, 46)}${tx(222, 384, 76, "TIMELESS TEST", C.ink, "start")}</g>` +
  `<g transform="translate(540 790)"><g id="tro">${trophy()}</g></g>` +
  `<g transform="translate(540 790)"><g id="clk">${clockFace()}<g id="clx"><path id="clx1" d="M-190 -190 L190 190" stroke="${C.stamp}" stroke-width="44" stroke-linecap="round" fill="none"/><path id="clx2" d="M190 -190 L-190 190" stroke="${C.stamp}" stroke-width="44" stroke-linecap="round" fill="none"/></g></g></g>` +
  `<g transform="translate(540 1060)">${stampP("clSt", "NO TIME LIMIT", 760, 110)}</g>`, C.kraft2));

// ----- 2. day after day: calendar, rain, big scores
const dayCells = () => Array.from({ length: 12 }, (_, i) => {
  const x = 90 + (i % 6) * 152, y = 400 + Math.floor(i / 6) * 190;
  return `<g class="dcell">${card(x, y, 140, 172, C.paper, 12)}${tw(x + 70, y + 54, 28, "DAY", "#7A6F58")}${tx(x + 70, y + 136, 84, i + 1, C.ink)}</g>`;
}).join("");
const scoreCard = (id, x, y, side, n, col) => `<g id="${id}">${card(x, y, 400, 170)}<rect x="${x}" y="${y}" width="400" height="48" rx="18" fill="${col}"/><rect x="${x}" y="${y + 24}" width="400" height="24" fill="${col}"/>${tw(x + 200, y + 36, 32, side, C.paper)}${tx(x + 200, y + 142, 100, n, C.ink)}</g>`;
put("sD", svg(flat(CREAM) +
  `<g id="dyH">${chip(150, 330, 2, 46)}${tx(222, 364, 76, "DAY AFTER DAY", C.ink, "start")}</g>` +
  `<g id="dyGrid">${dayCells()}</g>` +
  `<g id="dyCloud" transform="translate(540 900)">${G("dyCl", cloud(0, 0, 1.4, "#B7C4CC"))}</g>` +
  [0, 1, 2, 3, 4, 5, 6].map((i) => `<line class="rain" x1="${190 + i * 120}" y1="960" x2="${170 + i * 120}" y2="1030" stroke="${SEAD}" stroke-width="10" stroke-linecap="round" opacity="0"/>`).join("") +
  `<g id="dyRest" transform="translate(540 770)">${stampP("dyRs", "REST DAYS", 520, 110, C.blue)}</g>` +
  scoreCard("dsA", 80, 870, "SOUTH AFRICA", "530", C.green) + scoreCard("dsB", 600, 870, "ENGLAND", "316", C.navy) +
  scoreCard("dsC", 80, 1060, "SOUTH AFRICA", "481", C.green) + scoreCard("dsD", 600, 1060, "ENGLAND", "654/5", C.navy), CREAM));

// ----- 3. the chase: target, bar, 654/5
put("sE", svg(flat(NAVY) +
  `<g id="tgH">${chip(150, 320, 3, 46)}${tx(222, 354, 76, "THE TARGET", C.paper, "start")}</g>` +
  `<g transform="translate(540 650)"><g id="tgF">${card(-380, -200, 760, 400)}${tw(0, -140, 46, "ENGLAND NEEDED", C.ink)}${tx(0, 130, 250, "696", C.ink)}</g><g id="tgB">${card(-380, -200, 760, 400)}${tw(0, -140, 46, "ENGLAND GOT TO", C.ink)}${tx(0, 120, 200, "654/5", C.ink)}</g></g>` +
  `<g id="tgBar">${card(100, 930, 880, 100, C.paper, 24)}<rect x="130" y="956" width="820" height="48" rx="12" fill="#CFC7B0"/><rect id="tgFill" x="130" y="956" width="0" height="48" rx="12" fill="${C.pak}"/>` +
  `<g id="tgGap"><rect x="${130 + 770}" y="948" width="52" height="64" fill="none" stroke="${C.stamp}" stroke-width="8" stroke-dasharray="10 8"/></g></g>` +
  `<g id="tgLeft">${card(330, 1060, 420, 120, C.stamp)}${tx(540, 1148, 100, "42 TO GO", C.paper)}</g>`, NAVY));

// ----- 4. ship sails, handshake
put("sF", svg(flat(SKYB) + `<circle cx="860" cy="470" r="110" fill="${C.gold}"/>` +
  `<g id="shH">${chip(150, 330, 4, 46)}${tx(222, 364, 76, "THE SHIP", C.ink, "start")}</g>` +
  `<g transform="translate(150 960)"><g id="shShip"><g transform="scale(1.2)">${shipP("shp")}</g></g></g>` +
  waves("wvB", 960, SEAD) + `<g transform="translate(0 40)">${waves("wvF", 960, SEA)}</g>` +
  `<g id="shClk" transform="translate(850 700)"><g id="shClkI">${card(-110, -110, 220, 220, C.paper, 110)}<line x1="0" y1="0" x2="0" y2="-70" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><g id="shMin"><line x1="0" y1="0" x2="60" y2="0" stroke="${C.stamp}" stroke-width="12" stroke-linecap="round"/></g></g></g>`, SKYB));
const hand = (sx, col, skin) => `<g transform="scale(${sx} 1)"><g class="cut"><rect x="-520" y="-70" width="420" height="140" rx="40" fill="${col}"/><rect x="-140" y="-80" width="60" height="160" rx="16" fill="${col === C.paper ? "#DDD5C0" : "#145A33"}"/><rect x="-100" y="-56" width="250" height="112" rx="48" fill="${skin}"/></g><path d="M20 -56 q20 40 0 80 M60 -56 q20 40 0 80 M100 -56 q20 40 0 80" fill="none" stroke="#B27A4F" stroke-width="5"/></g>`;
put("sG", svg(flat(C.dgreen) +
  `<g id="hsGrp"><g transform="translate(540 760)"><g id="hsShake"><g transform="translate(-30 0)">${hand(1, C.paper, "#E9B990")}</g><g transform="translate(30 0)">${hand(-1, C.saf, "#C98F62")}</g></g></g></g>` +
  `<g transform="translate(540 1050) rotate(-5)">${stampP("hsSt", "DRAW", 420, 150, C.paper)}</g>`, C.dgreen));

// ----- 5. twelve days
put("sH", svg(flat(CREAM) +
  `<g id="tvBoard">${board(220, 310, 640, 250)}${tape(475, 292, 130)}${tx(540, 490, 190, "12 DAYS", C.ink)}</g>` +
  `<g id="tvL">${card(90, 660, 360, 300)}<rect x="90" y="660" width="360" height="80" rx="18" fill="${C.stamp}"/><rect x="90" y="700" width="360" height="40" fill="${C.stamp}"/>${tw(270, 718, 40, "MARCH", C.paper)}${tx(270, 900, 170, "3", C.ink)}</g>` +
  `<g id="tvR">${card(630, 660, 360, 300)}<rect x="630" y="660" width="360" height="80" rx="18" fill="${C.stamp}"/><rect x="630" y="700" width="360" height="40" fill="${C.stamp}"/>${tw(810, 718, 40, "MARCH", C.paper)}${tx(810, 900, 170, "14", C.ink)}</g>` +
  `<g id="tvAr"><path d="M470 810 H590" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><polygon points="580,760 640,810 580,860" fill="${C.ink}"/></g>`, CREAM));

// ----- 6. no test since
put("sI", svg(flat(C.kraft2) +
  `<g id="nsLoop"><path d="M540 600 C440 480 260 500 260 640 C260 780 440 800 540 680 C640 560 820 500 820 640 C820 780 640 800 540 680" fill="none" stroke="${C.ink}" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/></g>` +
  `<circle id="nsBan" cx="540" cy="640" r="270" fill="none" stroke="${C.stamp}" stroke-width="46"/><line id="nsSl" x1="350" y1="450" x2="730" y2="830" stroke="${C.stamp}" stroke-width="46" stroke-linecap="round"/>` +
  `<g id="nsCard">${card(150, 980, 780, 200)}${tw(540, 1030, 38, "TIMELESS TESTS SINCE 1939", C.ink)}${tx(540, 1160, 120, "NONE", C.stamp)}</g>`, C.kraft2));

// ----- quiz
put("sQ", svg(flat(C.green) +
  `<g id="quH">${tx(540, 370, 84, "SHOULD TESTS GO", C.paper)}${tx(540, 470, 100, "TIMELESS AGAIN?", C.gold)}</g>` +
  quizCard("qc1", 120, 590, 840, 190, 1, "YES, BRING IT BACK", 62) + quizCard("qc2", 120, 830, 840, 190, 2, "NO. NEVER AGAIN", 62), C.green));
