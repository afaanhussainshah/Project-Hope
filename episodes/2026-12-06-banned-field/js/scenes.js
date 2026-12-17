// ---------- cast ----------
const JAR = { cap: "#B3261E", band: C.gold, btn: C.gold, shirt: C.paper, collar: "#DDD5C0", hair: "#3A2616", bigNose: 1 };
const BRA = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.paper, hair: "#5A3A22" };
const BAT = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B" };

// ---------- field map (top-down, batter at bottom, leg side on the left) ----------
const dot = (id, x, y, col = C.paper) =>
  `<g id="${id}" class="fd"><g class="cut"><circle cx="${x}" cy="${y}" r="30" fill="${col}"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${C.ink}" stroke-width="6"/></g></g>`;
const fieldMap = (pre, extra = "", zone = true) => `
<g class="cut"><ellipse cx="540" cy="780" rx="420" ry="460" fill="#4F7F3A"/></g>
<ellipse cx="540" cy="780" rx="400" ry="440" fill="${C.pitch}"/>
<ellipse cx="540" cy="780" rx="400" ry="440" fill="none" stroke="${C.paper}" stroke-width="10" stroke-dasharray="26 18"/>
<g class="cut"><rect x="500" y="610" width="80" height="360" fill="#D9C08A"/></g>
<rect x="490" y="925" width="100" height="8" fill="${C.paper}"/><rect x="490" y="640" width="100" height="8" fill="${C.paper}"/>
<line x1="150" y1="930" x2="930" y2="930" stroke="${C.paper}" stroke-width="5" stroke-dasharray="14 14" opacity=".8"/>
${tw(930, 915, 30, "SQUARE", C.paper, "end")}
${zone ? `<g id="${pre}zone"><polygon points="540,930 150,930 175,1130 390,1228 540,1236" fill="#C1121F" opacity=".32"/><polygon points="540,930 150,930 175,1130 390,1228 540,1236" fill="none" stroke="${C.stamp}" stroke-width="8" stroke-dasharray="22 12"/>${tw(300, 960, 28, "LEG SIDE", C.paper, "middle")}${tw(300, 992, 28, "BEHIND SQUARE", C.paper, "middle")}</g>` : ""}
<g class="cut"><circle cx="540" cy="945" r="26" fill="${C.blue}"/></g>
${dot(pre + "k", 540, 1040, "#E9B990")}
${dot(pre + "o1", 760, 760)}${dot(pre + "o2", 330, 600)}${dot(pre + "o3", 800, 980)}${dot(pre + "o4", 700, 520)}
${extra}`;

const telegram = (id, w, h, lines, big) =>
  `<g id="${id}" class="cut"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#EFE3B8"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="90" fill="${C.ink}"/>${tx(0, -h / 2 + 66, 58, "CABLEGRAM", C.paper, "middle", 'letter-spacing="8"')}${lines.map((l, i) => tw(0, -h / 2 + 170 + i * 56, 40, l, C.ink)).join("")}${big ? tx(0, h / 2 - 90, 92, big, C.stamp) : ""}</g>`;

const ballS = (cls, x, y, r = 40) => `<g class="${cls}"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.stamp}" stroke="${C.ink}" stroke-width="6"/><path d="M${x - r * .8} ${y - r * .3} Q${x} ${y + r * .1} ${x + r * .8} ${y - r * .3}" stroke="${C.paper}" stroke-width="5" fill="none" stroke-dasharray="10 7"/></g>`;

// ---------- scenes ----------
// A  0 - 2.88  one field is banned
put("sA", svg(fieldMap("a") + `<g class="cut" transform="translate(120 330)"><rect width="330" height="52" fill="${C.paper}"/>${tw(165, 38, 30, "MYTH CHECK", C.ink)}</g>` +
  dot("aX", 440, 1160, C.stamp) + G("aIll", stampP("aIllS", "ILLEGAL", 460, 140), "translate(690 1140) rotate(-12)"), "#2F5B3C"));

// B  2.88 - 5.18  diplomatic crisis
put("sB", svg(`<g transform="translate(540 660)"><g id="tg1">${telegram("tgB", 800, 620, ["TO: LONDON", "FROM: ADELAIDE", "", "THIS IS A MATTER", "FOR GOVERNMENTS"], "")}</g></g>${tape(440, 360, 200)}
<g transform="translate(250 1120)"><g id="flagA"><g class="cut"><rect x="-110" y="-70" width="220" height="140" fill="${C.pak.replace("2E7D32", "1F3E73")}"/><circle cx="-40" cy="-16" r="18" fill="${C.paper}"/><circle cx="20" cy="30" r="14" fill="${C.paper}"/><circle cx="46" cy="-30" r="12" fill="${C.paper}"/></g>${tx(0, 130, 46, "AUSTRALIA", C.paper)}</g></g>
<g transform="translate(830 1120)"><g id="flagE"><g class="cut"><rect x="-110" y="-70" width="220" height="140" fill="${C.paper}"/><rect x="-14" y="-70" width="28" height="140" fill="${C.stamp}"/><rect x="-110" y="-14" width="220" height="28" fill="${C.stamp}"/></g>${tx(0, 130, 46, "ENGLAND", C.paper)}</g></g>`, "#A8473A"));

// C  5.18 - 9.84  count the fielders
put("sC", svg(fieldMap("c", dot("c1", 270, 1030, C.gold) + dot("c2", 360, 1120, C.gold) +
  `<g id="cn1">${tx(270, 1000, 54, "1", C.ink)}</g><g id="cn2">${tx(360, 1090, 54, "2", C.ink)}</g>` +
  `<g id="cLim" transform="translate(790 1150)"><g class="cut"><rect x="-150" y="-80" width="300" height="160" fill="${C.paper}"/></g>${tw(0, -20, 34, "LIMIT", C.ink)}${tx(0, 54, 96, "TWO", C.stamp)}</g>`), "#2F5B3C"));

// D  9.84 - 13.28  Australia 1932
put("sD", svg(`${board(120, 470, 840, 640, C.kraft, C.kraftD)}${tape(440, 450, 200)}${tw(540, 580, 52, "THE ASHES", C.ink)}${tx(540, 810, 260, "1932", C.ink)}${tw(540, 930, 52, "AUSTRALIA", C.stamp)}
`, "#5C7E8C"));

// E  13.28 - 18.4  Jardine vs Bradman
put("sE", svg(brickBg() +
  at(300, 800, 0.95, guy("jarE", { ...JAR, m: "smirk" })) + at(790, 840, 0.95, guy("braE", { ...BRA, m: "flat" })) +
  `<g id="eJ">${label("lbJ", 300, 400, "JARDINE", 300, 520).replace("<g id=\"lbJ\">", "<g>")}</g><g id="eB">${label("lbB", 790, 400, "BRADMAN", 790, 540).replace("<g id=\"lbB\">", "<g>")}</g>
<g id="eStop" transform="translate(540 1130) rotate(-6)"><g class="cut"><rect x="-300" y="-70" width="600" height="140" fill="${C.stamp}"/></g>${tx(0, 44, 110, "STOP HIM", C.paper)}</g>`, "#C8B58A"));

// F  18.4 - 23.44  aimed at the body, ring of catchers
put("sF", svg(fieldMap("f", `<g id="fRing">${dot("f1", 380, 880, C.gold)}${dot("f2", 300, 960, C.gold)}${dot("f3", 330, 1090, C.gold)}${dot("f4", 440, 1150, C.gold)}${dot("f5", 400, 770, C.gold)}${dot("f6", 250, 840, C.gold)}</g>
<g id="fLine"><path d="M540 640 L540 920" stroke="${C.stamp}" stroke-width="10" stroke-dasharray="20 14" fill="none"/></g>${ballS("fBall", 540, 660, 34)}`), "#2F5B3C"));

// G  23.44 - 25.36  bodyline stamp
put("sG", svg(`${board(100, 640, 880, 520, C.kraft2, C.kraftD)}${tape(430, 620, 220)}<g id="gS" transform="translate(540 900) rotate(-6)">${stampP("gSt", "BODYLINE", 780, 220)}</g>${tw(540, 1090, 40, "a.k.a. leg theory", C.ink)}`, "#7A3B30"));

// H  25.36 - 27.84  Adelaide, batter hit
put("sH", svg(`<rect y="1250" width="1080" height="670" fill="${C.pitch}"/><rect y="1180" width="1080" height="80" fill="#4F7F3A"/>${tw(540, 360, 60, "ADELAIDE OVAL", C.paper)}` +
  at(540, 860, 1.15, guy("batH", { ...BAT, m: "flat" })) +
  `<g id="hBall">${ballS("hb", 0, 0, 44)}</g><g id="hBurst" transform="translate(760 640)"><polygon points="0,-110 30,-40 100,-70 60,-8 120,40 46,44 40,110 0,56 -40,110 -46,44 -120,40 -60,-8 -100,-70 -30,-40" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>${tx(0, 20, 54, "OOF", C.ink)}</g>`, "#3E6F8C"));

// I  27.84 - 32.16  cable calls it unsportsmanlike
put("sI", svg(`<g transform="translate(540 790)"><g id="tgI">${telegram("tgI2", 880, 900, ["TO: LONDON (MCC)", "", "BODYLINE BOWLING IS", "HAZARDOUS TO LIFE.", "IT IS CALLING IT:"], "")}<g id="uns">${tx(0, 250, 104, "UNSPORTSMANLIKE", C.stamp)}<rect x="-390" y="268" width="780" height="10" fill="${C.stamp}"/></g></g></g>${tape(440, 300, 200)}`, "#6C5C86"));

// J  32.16 - 33.76  governments
put("sJ", svg(`<g id="jL" transform="translate(300 780)"><g class="cut"><rect x="-210" y="-300" width="420" height="600" fill="${C.paper}"/></g>${tx(0, -150, 70, "CANBERRA", C.ink)}${tw(0, -80, 34, "PRIME MINISTER", C.ink)}${tw(0, 10, 34, "\"PROTEST\"", C.stamp)}</g>
<g id="jR" transform="translate(780 780)"><g class="cut"><rect x="-210" y="-300" width="420" height="600" fill="${C.paper}"/></g>${tx(0, -150, 70, "LONDON", C.ink)}${tw(0, -80, 34, "COLONIAL OFFICE", C.ink)}${tw(0, 10, 34, "\"APOLOGISE\"", C.stamp)}</g>
<g id="jS" transform="translate(540 1130) rotate(-5)">${stampP("jSt", "GOVERNMENTS", 700, 150)}</g>`, "#4C6A5A"));

// K  33.76 - 35.84  England won the Ashes
put("sK", svg(`<g id="urn" transform="translate(540 820)"><g class="cut"><path d="M-100 -300 L100 -300 L80 -230 L120 -150 L100 100 Q90 220 -90 220 Q-100 100 -100 100 L-120 -150 L-80 -230Z" fill="${C.kraft2}" stroke="${C.kraftD}" stroke-width="10"/><path d="M-120 -140 Q-210 -140 -190 -40 Q-170 40 -110 20M120 -140 Q210 -140 190 -40 Q170 40 110 20" fill="none" stroke="${C.kraftD}" stroke-width="22" stroke-linecap="round"/></g>${tx(0, 40, 66, "ASHES", C.ink)}</g>
<g id="kScore" transform="translate(540 1180)"><g class="cut"><rect x="-300" y="-80" width="600" height="160" fill="${C.ink}"/></g>${tx(0, 38, 110, "ENGLAND 4–1", C.paper)}</g>`, "#7B5A3B"));

// L  35.84 - 37.76  lawmakers move
put("sL", svg(`<g id="lawB" transform="translate(540 820)"><g class="cut"><rect x="-300" y="-340" width="600" height="680" rx="18" fill="${C.green}"/><rect x="-270" y="-310" width="540" height="620" rx="8" fill="none" stroke="${C.gold}" stroke-width="8"/></g>${tx(0, -150, 110, "THE LAWS", C.gold)}${tx(0, -40, 110, "OF CRICKET", C.gold)}${tw(0, 80, 40, "MCC · Lord's", C.paper)}</g>
<g id="lawS" transform="translate(560 1130) rotate(-8)">${stampP("lawSt", "REVISED", 560, 150, C.stamp)}</g>`, "#4A5C7A"));

// M  37.76 - 41.5  third fielder illegal
put("sM", svg(fieldMap("m", dot("m1", 270, 1030, C.gold) + dot("m2", 360, 1120, C.gold) + dot("m3", 450, 1190, C.stamp) +
  `<g id="mX"><line x1="410" y1="1150" x2="490" y2="1230" stroke="${C.paper}" stroke-width="16" stroke-linecap="round"/><line x1="490" y1="1150" x2="410" y2="1230" stroke="${C.paper}" stroke-width="16" stroke-linecap="round"/></g>` +
  `<g id="mIll" transform="translate(720 1130) rotate(-12)">${stampP("mIllS", "ILLEGAL", 400, 130)}</g>`), "#2F5B3C"));

// N  41.5 - 44.43  the question
put("sN", svg(brickBg() + at(300, 860, 1.0, guy("jarN", { ...JAR, m: "smirk" })) + at(790, 880, 1.0, guy("braN", { ...BRA, m: "flat" })) +
  `<g id="nQ" transform="translate(540 440)"><g class="cut"><rect x="-340" y="-90" width="680" height="180" fill="${C.paper}"/></g>${tx(0, 40, 100, "YES OR NO?", C.ink)}</g>`, "#C8B58A"));
