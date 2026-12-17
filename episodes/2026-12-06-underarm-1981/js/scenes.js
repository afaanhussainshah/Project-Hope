// ---------- cast ----------
const AUS = { cap: C.green, band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#C9A25E", hair: "#3A2616" };
const GRG = { ...AUS, skin: "#E9B990", stubble: true };
const TRV = { ...AUS, skin: "#E2AE84", hair: "#5A3A22" };
const NZK = { cap: "#1B1B1B", band: "#000", btn: C.paper, shirt: "#2B2B2B", collar: "#555", hair: "#2A1A10", skin: "#E9B990" };

const stadium = (grassY = 1180) =>
  `<rect width="1080" height="1920" fill="${C.sky}"/>${cloud(200, 380, 1)}${cloud(860, 470, 0.8)}${crowd(grassY - 300, 4)}${grass(grassY)}`;
const batP = (id) =>
  `<g id="${id}" class="cut"><rect x="-26" y="-250" width="52" height="150" rx="12" fill="${C.ink}"/><rect x="-62" y="-120" width="124" height="360" rx="26" fill="#D9B27A"/><rect x="-62" y="-120" width="124" height="24" fill="#B98E52"/><line x1="0" y1="-100" x2="0" y2="220" stroke="#B98E52" stroke-width="7"/></g>`;
const strip = (x, y, w, s) => `<rect x="${x}" y="${y}" width="${w}" height="${s}" fill="#C9B77A"/>`;

// A 0 - 3.3  scoreboard: 6 to tie, 1 ball
put("sA", svg(stadium(1250) +
  `<g id="sbA">${board(130, 330, 820, 640, C.ink, "#000")}${tx(540, 470, 100, "NEW ZEALAND", C.paper)}${tw(540, 560, 44, "NEED TO TIE", C.gold)}${tx(540, 850, 250, "6", C.gold)}${tw(540, 930, 48, "OFF 1 BALL", C.paper)}${tape(470, 316, 140)}</g>` +
  `<g id="ballA">${at(540, 1130, 1, ballP("bA", 80))}</g>`, C.sky));

// B 3.3 - 6.2  australia: can't hit it
put("sB", svg(stadium(1150) + strip(0, 1180, 1080, 8) +
  `<g id="batB" transform="translate(300 800) rotate(-12)">${batP("batBp")}</g>` +
  `<g id="xB"><line x1="130" y1="480" x2="470" y2="1120" stroke="${C.stamp}" stroke-width="40" stroke-linecap="round"/><line x1="470" y1="480" x2="130" y2="1120" stroke="${C.stamp}" stroke-width="40" stroke-linecap="round"/></g>` +
  `<g id="ballB">${at(0, 1240, 1, ballP("bB", 70))}</g><g id="trailB">${[0, 1, 2, 3].map((i) => `<rect x="${60 + i * 70}" y="${1236 + (i % 2) * 14}" width="${40}" height="10" fill="${C.paper}" opacity=".7"/>`).join("")}</g>`, C.sky));

// C 6.2 - 9.3  Melbourne, February 1981
put("sC", svg(stadium(1150) +
  `<g id="cardC">${board(120, 430, 840, 520, C.kraft2, C.kraftD)}${tape(470, 416, 140)}${tx(540, 640, 150, "MELBOURNE", C.ink)}${tw(540, 760, 60, "FEBRUARY 1981", C.stamp)}${tw(540, 850, 42, "THE MCG", C.ink)}</g>`, C.sky));

// D 9.3 - 11.1  one-day final
put("sD", svg(`<rect width="1080" height="1920" fill="${C.dgreen}"/>` + rays("rD", 540, 780, 24, "#1A4A3B") +
  `<g id="cupD" class="cut" transform="translate(540 760)"><path d="M-170 -220 L170 -220 Q170 40 0 90 Q-170 40 -170 -220Z" fill="${C.gold}"/><path d="M-170 -170 Q-280 -170 -240 -60 Q-210 0 -150 10" stroke="${C.gold}" stroke-width="30" fill="none"/><path d="M170 -170 Q280 -170 240 -60 Q210 0 150 10" stroke="${C.gold}" stroke-width="30" fill="none"/><rect x="-30" y="80" width="60" height="150" fill="#B98A1F"/><rect x="-130" y="220" width="260" height="60" rx="8" fill="#B98A1F"/></g>` +
  "", C.dgreen));

// E 11.1 - 15.3  Greg walks to Trevor
put("sE", svg(stadium(1150) +
  `<g id="gregE">${at(300, 880, 0.95, guy("gregE", { ...GRG, m: "flat", arms: arm("gArm", 190, 290, 190, -20, "#C9A25E", "#E9B990") }))}</g>` +
  `<g id="trevE">${at(790, 880, 0.95, guy("trevE", { ...TRV, m: "flat" }))}</g>` +
  `<g id="tagG">${tagChip(110, 1370, "GREG CHAPPELL")}</g><g id="tagT">${tagChip(640, 1370, "BROTHER TREVOR")}</g>`, C.sky));

// F 15.3 - 16.95  Bowl it underarm
put("sF", svg(`<rect width="1080" height="1920" fill="${C.kraft}"/>` + rays("rF", 540, 1000, 24, "#CDA967") +
  at(540, 1000, 1.15, guy("gregF", { ...GRG, m: "smirk" })) +
  `<g id="bubF">${bubble("bF", 100, 330, 880, 300, ["BOWL IT", "UNDERARM"], "left")}</g>`, C.kraft));

// G 16.95 - 19.05  the ball rolls
put("sG", svg(stadium(900) + strip(0, 1140, 1080, 8) +
  at(250, 620, 0.55, guy("trevG", { ...TRV, m: "flat" })) +
  `<g id="ballG">${at(0, 1130, 1, ballP("bG", 62))}</g>` +
  [0, 1, 2, 3, 4].map((i) => `<ellipse class="dustG" cx="${300 + i * 150}" cy="1200" rx="30" ry="16" fill="#E9DFC4" opacity="0"/>`).join(""), C.sky));

// H 19.05 - 22.85  McKechnie blocks, throws the bat
put("sH", svg(stadium(1150) +
  at(540, 800, 1.1, guy("mckH", { ...NZK, m: "flat" })) +
  `<g id="batH" transform="translate(760 1010) rotate(10)">${batP("batHp")}</g>` +
  `<g id="ballH">${at(0, 1330, 1, ballP("bH", 58))}</g>`, C.sky));

// I 22.85 - 25.95  legal + scandal
put("sI", svg(`<rect width="1080" height="1920" fill="${C.kraft}"/>` +
  `<g id="stL" transform="translate(540 650) rotate(-6)">${stampP("sL", "LEGAL", 640, 230, C.green)}</g>` +
  `<g id="stS" transform="translate(540 1000) rotate(5)">${stampP("sS", "SCANDAL", 760, 230, C.stamp)}</g>`, C.kraft));

// J 25.95 - 30.4  the PM's quote
put("sJ", svg(`<rect width="1080" height="1920" fill="#8FA3AE"/>` +
  `<g id="paperJ">${board(110, 330, 860, 760, C.paper, C.kraftD)}${tape(470, 316, 140)}${tw(540, 420, 36, "NEW ZEALAND PRIME MINISTER", C.ink)}${tx(540, 580, 118, "&ldquo;AN ACT OF", C.ink)}${tx(540, 710, 150, "TRUE", C.stamp)}${tx(540, 850, 150, "COWARDICE&rdquo;", C.stamp)}${tw(540, 1010, 44, "ROBERT MULDOON", C.ink)}</g>`, "#8FA3AE"));

// K 30.4 - 34.3  underarm banned in one-day cricket
put("sK", svg(`<rect width="1080" height="1920" fill="${C.dgreen}"/>` +
  `<g id="lawK">${board(130, 340, 820, 760, C.paper, C.kraftD)}${tx(540, 470, 90, "LAWS OF CRICKET", C.ink)}<rect x="200" y="510" width="680" height="8" fill="${C.ink}"/>${tw(540, 640, 52, "UNDERARM BOWLING", C.ink)}${tw(540, 730, 40, "ONE-DAY CRICKET", C.ink)}${[0, 1, 2].map((i) => `<rect x="200" y="${800 + i * 60}" width="${680 - i * 90}" height="12" fill="#C9C0A8"/>`).join("")}</g>` +
  `<g id="banK" transform="translate(540 960) rotate(-10)">${stampP("sBan", "BANNED", 640, 220, C.stamp)}</g>`, C.dgreen));

// L 34.3 - 36.6  one ball, one new law
put("sL", svg(`<rect width="1080" height="1920" fill="${C.kraft}"/>` +
  `<g id="ballL">${at(540, 720, 2.2, ballP("bL", 80))}</g>` +
  `<g id="lawL">${board(150, 1020, 780, 200, C.paper, C.kraftD)}${tx(540, 1160, 120, "ONE NEW LAW", C.ink)}</g>`, C.kraft));

// M 36.75 - 40.7  the question
put("sM", svg(`<rect width="1080" height="1920" fill="${C.dgreen}"/>` +
  `<g id="qA">${board(110, 400, 860, 280, C.gold, C.kraftD)}${tape(470, 386, 140)}${tx(540, 580, 112, "SMART CAPTAINCY", C.ink)}</g>` +
  tx(540, 770, 60, "OR", C.paper) +
  `<g id="qB">${board(110, 820, 860, 300, C.stamp, "#7A1812")}${tape(470, 806, 140)}${tx(540, 940, 92, "WORST MOMENT", C.paper)}${tx(540, 1050, 92, "IN CRICKET", C.paper)}</g>`, C.dgreen));
