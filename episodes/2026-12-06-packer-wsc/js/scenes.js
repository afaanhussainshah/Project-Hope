// ---------- cast ----------
const PACK = { cap: "#8C8C8C", band: "#8C8C8C", btn: "#8C8C8C", shirt: "#1C2B3A", collar: C.paper, hair: "#5C5C5C", skin: "#E3AE86", bigNose: 1 };
const BRD = { cap: "#CFCFCF", band: "#CFCFCF", btn: "#CFCFCF", shirt: "#4A3F36", collar: C.paper, hair: "#8A8A8A", skin: "#E9B990" };
const P1 = { cap: C.gold, band: "#B98A1F", btn: C.paper, shirt: C.gold, collar: "#B98A1F", hair: "#3A2616" };
const P2 = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const P3 = { cap: C.stamp, band: "#8F1A14", btn: C.paper, shirt: C.stamp, collar: "#8F1A14", skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B" };
const WH = (o) => ({ ...o, cap: C.paper, band: "#DDD5C0", btn: "#DDD5C0", shirt: C.paper, collar: "#DDD5C0" });

// ---------- props ----------
const tvSet = (id, x, y, s, screen) => {
  const clip = id + "-clip";
  return at(x, y, s, `<g id="${id}"><path d="M-40 -250 L-110 -380 M40 -250 L110 -380" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
<g class="cut"><polygon points="${torn(-330, -250, 660, 500, 8, 60)}" fill="${C.wood}"/><rect x="-290" y="-210" width="580" height="420" rx="26" fill="${C.ink}"/>
<rect x="-250" y="250" width="70" height="40" fill="${C.kraftD}"/><rect x="180" y="250" width="70" height="40" fill="${C.kraftD}"/></g>
<clipPath id="${clip}"><rect x="-270" y="-190" width="540" height="380" rx="14"/></clipPath><g clip-path="url(#${clip})">${screen}</g></g>`);
};
const kitMini = (id, x, y, col) =>
  `<g id="${id}" transform="translate(${x} ${y})"><circle r="17" cy="-36" fill="#E9B990"/><rect class="kit" x="-20" y="-20" width="40" height="56" rx="9" fill="${col}"/></g>`;
const lamps = (x, y, id) =>
  `<g id="${id}"><rect x="${x - 10}" y="${y}" width="20" height="560" fill="#7C8790"/><g class="cut"><rect x="${x - 80}" y="${y - 70}" width="160" height="90" fill="#5A6770"/></g>${[0, 1, 2].map((i) => `<circle class="lamp" cx="${x - 52 + i * 52}" cy="${y - 25}" r="19" fill="#FFE98A"/>`).join("")}</g>`;
const oval = (cx, cy, rx, ry, strip = true) =>
  `<g class="cut"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.pitch}"/></g><ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.78}" ry="${ry * 0.78}" fill="none" stroke="${C.paper}" stroke-width="8" opacity=".8"/>${strip ? `<rect x="${cx - rx * 0.1}" y="${cy - ry * 0.4}" width="${rx * 0.2}" height="${ry * 0.8}" fill="#D9C79A"/>` : ""}`;
const camP = (id) =>
  `<g id="${id}" class="cut"><path d="M-70 120 L0 10 L70 120" stroke="${C.ink}" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="-100" y="-80" width="200" height="110" rx="16" fill="${C.steel}"/><rect x="-60" y="-120" width="120" height="50" rx="10" fill="#3B5560"/><rect x="100" y="-60" width="70" height="70" rx="8" fill="${C.ink}"/><circle cx="170" cy="-25" r="34" fill="#9AD0EC" stroke="${C.ink}" stroke-width="8"/><circle cx="-70" cy="-60" r="12" fill="${C.stamp}"/></g>`;
const goal = (x, y, s = 1) =>
  `<g class="cut" transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-150" width="16" height="150" fill="${C.paper}"/><rect x="-90" y="-250" width="12" height="110" fill="${C.paper}"/><rect x="78" y="-250" width="12" height="110" fill="${C.paper}"/><rect x="-90" y="-150" width="180" height="12" fill="${C.paper}"/></g>`;
const glasshouse = (id) => {
  let plants = "";
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) plants += `<circle cx="${-210 + c * 84}" cy="${40 + r * 80}" r="24" fill="${r ? "#4E8B3A" : "#6FA85A"}"/>`;
  return `<g id="${id}"><g class="cut"><rect x="-300" y="-160" width="600" height="400" fill="#CFE8E0"/><polygon points="-330,-160 0,-320 330,-160" fill="#9FC9BE"/></g><rect x="-270" y="-120" width="540" height="320" fill="#E1F1EC"/>${plants}<rect x="-250" y="-10" width="500" height="50" fill="#D9C79A"/><path d="M-90 -120 V200 M90 -120 V200 M-270 40 H270" stroke="#7C9D94" stroke-width="10"/></g>`;
};

// ---------- scenes ----------
// A 0-3.8  TV with a cricket ground inside: kits, ball, lights
put("sA", svg(rays("rA", 540, 800, 20, "#EE9350") + tvSet("tvA", 540, 800, 1.2,
  `<rect x="-270" y="-190" width="540" height="380" fill="#6FA85A"/><rect x="-24" y="-150" width="48" height="300" fill="#D9C79A"/>
${kitMini("k1", -150, 10, C.paper)}${kitMini("k2", 150, 10, C.paper)}${kitMini("k3", 0, 100, C.paper)}
<circle id="wBall" cx="0" cy="-60" r="20" fill="${C.paper}" stroke="#bbb" stroke-width="3"/>
<g id="tvLamps">${[0, 1, 2].map((i) => `<circle class="lamp" cx="${160 + i * 38}" cy="-150" r="14" fill="#FFE98A"/>`).join("")}<rect x="150" y="-136" width="100" height="10" fill="#7C8790"/></g>`), "#E8833A"));

// B 3.8-6.9  tug of war over the TV
put("sB", svg(`<rect y="1130" width="1080" height="790" fill="#256A72"/>` + at(210, 880, 0.78, guy("brdB", { ...BRD, m: "frown" })) + at(870, 880, 0.78, guy("pakB", { ...PACK, m: "grin" })) +
  tvSet("tvB", 540, 830, 0.52, `<rect x="-270" y="-190" width="540" height="380" fill="#6FA85A"/><rect x="-24" y="-150" width="48" height="300" fill="#D9C79A"/>`) +
  G("starB", star4("st", 540, 700, 120, C.gold) + star4("st", 540, 700, 70, C.paper)) +
  `<g id="rightsTag"><g class="cut">${board(320, 1090, 440, 130, C.paper, "#DDD5C0")}</g>${tx(540, 1190, 96, "TV RIGHTS", C.stamp)}</g>`, "#2F7F86"));

// C 6.9-11.8  Kerry Packer, TV owner
put("sC", svg(`<rect y="1230" width="1080" height="690" fill="#B5523B"/>` +
  `<g id="nameC">${board(160, 300, 760, 250, C.paper, "#DDD5C0")}${tape(450, 286, 150)}${tx(540, 420, 130, "KERRY PACKER", C.ink)}${tw(540, 500, 46, "TV OWNER · AUSTRALIA", C.stamp)}</g>` +
  at(400, 900, 1.05, guy("packC", { ...PACK, m: "smirk" })) +
  tvSet("tvC", 790, 1090, 0.46, `<rect x="-270" y="-190" width="540" height="380" fill="#6FA85A"/><rect x="-24" y="-150" width="48" height="300" fill="#D9C79A"/><rect x="-120" y="-60" width="240" height="90" fill="${C.stamp}"/>${tx(0, 14, 80, "TEST", C.paper)}`), "#E3B23C"));

// D 11.8-13.4  the board says no
put("sD", svg(`<rect y="1230" width="1080" height="690" fill="#1F4F57"/>` + at(540, 880, 1.05, guy("brdD", { ...BRD, m: "flat" })) +
  bubble("bubD", 560, 330, 380, 190, ["NO."], "left") + `<g id="noS" transform="translate(300 1130) rotate(-10)">${stampP("noSt", "REFUSED", 420, 130)}</g>`, "#2F7F86"));

// E 13.4-19.1  1977, secret signings
put("sE", svg(`<rect y="1250" width="1080" height="670" fill="#256A72"/>` +
  `<g id="cal">${board(300, 290, 480, 190, C.paper, "#DDD5C0")}${tape(470, 276, 130)}${tx(540, 430, 150, "1977", C.stamp)}</g>` +
  at(250, 960, 0.85, guy("packE", { ...PACK, m: "smirk" })) +
  [[600, 700, P1, "e1"], [740, 700, P2, "e2"], [880, 700, P3, "e3"], [670, 960, P3, "e4"], [810, 960, P1, "e5"]].map(([x, y, o, id]) => at(x, y, 0.4, guy(id, { ...o, m: "smile" }))).join("") +
  `<g id="signed" transform="translate(690 1150) rotate(-8)">${stampP("sgS", "SIGNED", 360, 110, C.stamp)}</g>`, "#2F7F86"));

// F 19.1-23.4  World Series Cricket
put("sF", svg(rays("rF", 540, 800, 24, "#EE9350") +
  `<g id="wscCard">${board(100, 560, 880, 500, C.paper, "#DDD5C0")}${tape(450, 546, 180)}${tx(540, 760, 170, "WORLD SERIES", C.ink)}${tx(540, 940, 190, "CRICKET", C.stamp)}${tw(540, 1020, 44, "1977 · A RIVAL COMPETITION", C.ink)}</g>` +
  `<g id="wscStamp" transform="translate(790 1130) rotate(-9)">${stampP("wscS", "WSC", 300, 120, "#1B1B1B")}</g>`, "#E8833A"));

// G 23.4-25.3  locked out
put("sG", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${cloud(240, 420, 1)}<rect x="60" y="480" width="960" height="760" fill="#8F3F2E" class="cut"/>` +
  [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${110 + i * 100}" y="520" width="26" height="700" fill="${C.ink}"/>`).join("") +
  `<rect x="90" y="700" width="900" height="26" fill="${C.ink}"/><rect x="90" y="1000" width="900" height="26" fill="${C.ink}"/>` +
  `<g id="lock" class="cut"><path d="M470 840 V780 Q540 700 610 780 V840" stroke="${C.steel}" stroke-width="30" fill="none"/><rect x="450" y="830" width="180" height="150" rx="18" fill="${C.gold}"/><circle cx="540" cy="900" r="20" fill="${C.ink}"/></g>` +
  `<g id="noEntry">${board(340, 300, 400, 130, C.paper, "#DDD5C0")}${tx(540, 395, 90, "NO ENTRY", C.stamp)}</g>` +
  at(540, 1080, 0.55, guy("plG", { ...P1, m: "frown" })), "#BFD9E6"));

// H1 25.3-27.1  football stadium
put("sH1", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${crowd(440, 4)}<rect y="694" width="1080" height="20" fill="${C.kraftD}"/>` + oval(540, 960, 460, 330) + goal(150, 1000, 1.1) + goal(930, 1000, 1.1) +
  `<g id="ftSign">${board(240, 280, 600, 110, C.paper, "#DDD5C0")}${tx(540, 365, 80, "FOOTBALL STADIUM", C.ink)}</g>`, "#BFD9E6"));

// H2 27.1-29.2  greenhouse pitches
put("sH2", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${cloud(200, 420, 0.9)}${cloud(860, 380, 0.8)}${grass(1180)}` + at(540, 880, 1.25, glasshouse("gh")) +
  `<g id="tag2">${board(300, 1130, 480, 100, C.paper, "#DDD5C0")}${tx(540, 1205, 70, "PITCH NURSERY", C.green)}</g>`, "#BFD9E6"));

// H3 29.2-30.5  dropped into place
put("sH3", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${crowd(330, 3)}${oval(540, 1000, 470, 340, false)}` +
  `<g id="slab"><line x1="380" y1="0" x2="540" y2="420" stroke="${C.ink}" stroke-width="8"/><line x1="700" y1="0" x2="540" y2="420" stroke="${C.ink}" stroke-width="8"/><g class="cut"><rect x="500" y="400" width="80" height="50" rx="10" fill="${C.steel}"/><rect x="450" y="450" width="180" height="560" fill="#D9C79A"/></g><rect x="460" y="500" width="160" height="8" fill="${C.paper}"/><rect x="460" y="940" width="160" height="8" fill="${C.paper}"/></g>` +
  `<g id="dust">${[0, 1, 2, 3, 4].map((i) => `<circle class="pf" cx="${360 + i * 90}" cy="1010" r="44" fill="${C.paper}" opacity="0"/>`).join("")}</g>`, "#BFD9E6"));

// I1 30.5-33.3  night cricket, white ball
put("sI1", svg(`<rect width="1080" height="1920" fill="${C.navy}"/>` + [[160, 300], [520, 240], [900, 340], [300, 520], [770, 500]].map(([x, y]) => star4("tw", x, y, 14, "#DDE6EE")).join("") +
  lamps(170, 520, "lt1") + lamps(880, 520, "lt2") + oval(540, 1080, 400, 250, true) +
  `<g id="bigBall"><g class="cut"><circle cx="540" cy="760" r="150" fill="${C.stamp}"/></g><path d="M440 700 A170 170 0 0 1 520 640" stroke="#D9574A" stroke-width="12" fill="none"/></g>` +
  `<g id="bigWhite"><g class="cut"><circle cx="540" cy="760" r="150" fill="${C.paper}"/></g><path d="M440 700 A170 170 0 0 1 520 640" stroke="#bbb" stroke-width="12" fill="none"/></g>`, C.navy));

// I2 33.3-34.5  coloured clothing
put("sI2", svg(`<rect width="1080" height="1920" fill="#E8833A"/>${rays("rI2", 540, 900, 20, "#EE9350")}` +
  [[220, P1, 1], [540, P2, 2], [860, P3, 3]].map(([x, o, n]) => at(x, 900, 0.58, guy("kw" + n, { ...WH(o), m: "smile" })) + `<g id="kcg${n}">` + at(x, 900, 0.58, guy("kc" + n, { ...o, m: "grin" })) + `</g>`).join(""), "#E8833A"));

// I3 34.5-36.0  more cameras
put("sI3", svg(`<rect width="1080" height="1920" fill="#256A72"/><rect y="1230" width="1080" height="690" fill="#1F4F57"/>` +
  at(250, 880, 1.0, camP("cam1")) + at(780, 760, 0.8, camP("cam2")) + at(520, 1030, 0.9, camP("cam3")), "#256A72"));

// J 36.0-39.0  1979, the board gives in
put("sJ", svg(`<rect y="1230" width="1080" height="690" fill="#1F4F57"/>` + at(230, 900, 0.78, guy("brdJ", { ...BRD, m: "frown" })) + at(850, 900, 0.78, guy("packJ", { ...PACK, m: "smirk" })) +
  `<g id="dealJ">${board(310, 440, 460, 250, C.paper, "#DDD5C0")}${tape(450, 426, 180)}${tx(540, 560, 150, "1979", C.stamp)}${tw(540, 640, 42, "PEACE DEAL", C.ink)}</g>` +
  `<g id="gaveS" transform="translate(540 1150) rotate(-8)">${stampP("gvS", "GAVE IN", 440, 130, C.stamp)}</g>`, "#2F7F86"));

// K 39.0-40.9  Packer gets his rights
put("sK", svg(rays("rK", 540, 820, 20, "#EE9350") + at(380, 900, 1.05, guy("packK", { ...PACK, m: "grin" })) +
  tvSet("tvK", 800, 1060, 0.5, `<rect x="-270" y="-190" width="540" height="380" fill="#6FA85A"/><rect x="-24" y="-150" width="48" height="300" fill="#D9C79A"/>${kitMini("kk1", -120, 40, C.gold)}${kitMini("kk2", 120, 40, C.blue)}`) +
  `<g id="rightsK">${board(200, 330, 680, 170, C.paper, "#DDD5C0")}${tape(450, 316, 160)}${tx(540, 450, 110, "TV RIGHTS: WON", C.green)}</g>`, "#E8833A"));

// L 40.9-44.2  IPL night game
put("sL", svg(`<rect width="1080" height="1920" fill="${C.navy}"/>` + [[140, 330], [520, 280], [930, 360]].map(([x, y]) => star4("tw", x, y, 12, "#DDE6EE")).join("") +
  lamps(150, 500, "lt3") + lamps(890, 500, "lt4") + crowd(780, 3) + oval(540, 1130, 430, 200, true) +
  [[330, P1, 1], [540, P2, 2], [750, P3, 3]].map(([x, o, n]) => at(x, 1000, 0.34, guy("pl" + n, { ...o, m: "grin" }))).join("") +
  `<g id="ipl">${board(190, 310, 700, 200, C.paper, "#DDD5C0")}${tx(540, 440, 100, "IPL NIGHT GAME", C.blue)}</g>` +
  `<g id="since" transform="translate(0 650) rotate(-3)">${board(260, 0, 560, 100, C.gold, "#B98A1F")}${tx(540, 76, 70, "BORN IN 1977", C.ink)}</g>`, C.navy));

// M 44.2-46.45  the closing question
put("sM", svg(rays("rM", 540, 800, 20, "#EE9350") + at(540, 880, 1.0, guy("packM", { ...PACK, m: "smirk" })) +
  `<g id="qm">${tx(540, 520, 300, "?", C.paper)}</g><g id="goodC">${board(60, 1130, 380, 110, C.pitch, C.pitchD)}${tx(250, 1215, 80, "GOOD", C.paper)}</g><g id="badC">${board(580, 1130, 380, 110, C.stamp, "#8F1A14")}${tx(770, 1215, 80, "BAD", C.paper)}</g>`, "#E8833A"));
