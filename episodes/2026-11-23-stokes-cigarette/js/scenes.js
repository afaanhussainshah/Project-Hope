// ---------- cast (hero puppets) ----------
const NAVY = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: "#EFE8D6", collar: "#CFC6AE" };
const STK = { ...NAVY, hair: "#B0804C", stubble: 1 };
const MOR = { ...NAVY, hair: "#3A2616" };
const BUT = { ...NAVY, hair: "#5A3A22", beard: 1 };
const ARC = { ...NAVY, skin: "#8A5A3C", sk2: "#6F452B", hair: C.ink, long: 1 };
const ROOT = { ...NAVY, hair: "#8A5A33", stubble: 1 };
const BRA = { cap: "#7B1E3A", band: "#4A1223", btn: C.gold, shirt: "#7B1E3A", collar: "#4A1223", skin: "#8A5A3C", sk2: "#6F452B", hair: C.ink };
const NZB = { cap: "#1B1B1B", band: "#000", btn: C.paper, shirt: "#1B1B1B", collar: "#000" };
const GUP = { ...NZB, hair: "#5A3A22" };
const WIL = { ...NZB, hair: "#5A3A22", beard: 1 };
const BOU = { ...NZB, hair: "#8A5A33", stubble: 1 };
const PAK = { cap: C.pak, band: "#1F5A24", btn: C.paper, shirt: C.pak, collar: "#1F5A24", skin: "#D9A877", sk2: "#C28F5E", hair: C.ink, stubble: 1 };
const AUT = { cap: "#3C5560", band: "#2A3C45", btn: C.paper, shirt: "#C9A25E", collar: "#A67C44", hair: "#3A2616", stubble: 1 };
const hero = (id, o, x, y, s, extra = {}) => at(x, y, s, guy(id, { ...o, ...extra }));

// ---------- layout zones (1080x1920, full screen) ----------
// TOP 300-680: scoreboard / tags.  MID 690-950: crowd and extras.  HERO eyeline ~1070 (heads 890-1200).  CAPTION card sits at ~1250-1460.
const batFg = (cls, r = 24) => `<g class="cut ${cls}" transform="translate(205 330)"><g transform="rotate(${r})"><rect x="-24" y="-250" width="48" height="300" rx="16" fill="#E9C98A"/><rect x="-14" y="46" width="28" height="92" rx="8" fill="${C.wood}"/></g></g>`;
const cig = `<g class="cig cut"><rect x="26" y="106" width="130" height="15" rx="4" fill="${C.paper}"/><rect x="142" y="106" width="14" height="15" fill="${C.stamp}"/></g>`;
const dirt = `<g opacity=".55"><rect x="-180" y="300" width="70" height="14" fill="#7A5230"/><rect x="60" y="340" width="110" height="14" fill="#7A5230"/><rect x="-60" y="380" width="60" height="12" fill="#7A5230"/></g>`;
const six = (id, x, y, w = 170, h = 190, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><g id="${id}"><g class="cut"><rect y="12" width="${w}" height="${h}" fill="${C.kraftD}"/><rect width="${w}" height="${h}" fill="${C.paper}"/></g>${tx(w / 2, h * 0.82, h * 0.86, "6", C.stamp)}</g></g>`;
const sbd = (id, x, y, w, h, rows) => {
  let s = `<g id="${id}">${board(x, y, w, h)}<rect x="${x + 28}" y="${y + 28}" width="${w - 56}" height="${h - 56}" fill="#16212B"/>`;
  rows.forEach(([t, sz, col, dy, f]) => (s += (f === "tw" ? tw : tx)(x + w / 2, y + dy, sz, t, col)));
  return s + "</g>";
};
const stall = (x, y) =>
  `<g class="cut"><rect x="${x}" y="${y}" width="190" height="470" fill="${C.steel}"/><rect x="${x}" y="${y}" width="190" height="22" fill="#3C5560"/><rect x="${x + 88}" y="${y + 22}" width="14" height="96" fill="#3C5560"/><path d="M${x + 22} ${y + 118} h146 l-26 44 h-94z" fill="#9AA3AB"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${x + 44 + i * 25}" y="${y + 180 + (i % 2) * 40}" width="8" height="46" rx="4" fill="#9AD0EC"/>`).join("")}</g>`;
const stumps = (x, y) => [-30, 0, 30].map((d) => `<rect x="${x + d - 6}" y="${y}" width="12" height="120" fill="${C.paper}"/>`).join("");
const cupSvg = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}"><g class="cut"><path d="M-170 -200 H170 Q170 40 40 90 V190 H-40 V90 Q-170 40 -170 -200Z" fill="${C.gold}"/><path d="M-170 -150 Q-290 -140 -250 -20 Q-230 40 -150 20" fill="none" stroke="${C.gold}" stroke-width="30"/><path d="M170 -150 Q290 -140 250 -20 Q230 40 150 20" fill="none" stroke="${C.gold}" stroke-width="30"/><rect x="-130" y="190" width="260" height="60" fill="${C.kraftD}"/><rect x="-170" y="250" width="340" height="70" fill="${C.kraft}"/></g></g></g>`;
// stadium: sky, stand band with a waving crowd, grass to the bottom of the frame
const stadiumBg = (sky) => `<rect width="1080" height="1920" fill="${sky}"/>${cloud(130, 400, 0.8)}${cloud(960, 420, 0.7)}<rect y="690" width="1080" height="270" fill="#39424E"/>${mcrowd(700, 10, 0.75, ["mix", "eng", "mix", "nz"], { flag: 1 })}${grass(960)}`;

// ---------- scenes ----------
const hookArt = (sid, gid) =>
  svg(
    burst("#E8793A", "#F2A04C", 540, 900) + stall(70, 600) +
      [0, 1, 2, 3].map((i) => six(`${sid}6${i}`, 170 + i * 190, 300, 170, 190, [-4, 3, -3, 4][i])).join("") +
      minAt(880, 800, 0.9, `${sid}w1`, { cap: "#7B1E3A", shirt: "#7B1E3A", flag: "#7B1E3A", skin: "#8A5A3C" }) +
      minAt(760, 900, 0.75, `${sid}w2`, { cap: "#7B1E3A", shirt: "#7B1E3A", skin: "#8A5A3C" }) +
      hero(gid, STK, 520, 1090, 0.9, { m: "frown" }),
    "#E8793A"
  );
put("sA", hookArt("a", "stkA"));

// B 2016: Eden Gardens at dusk
put("sB", svg(
  `<rect width="1080" height="1920" fill="#3B2F7A"/><circle cx="540" cy="780" r="200" fill="#F4B942"/><circle cx="540" cy="780" r="150" fill="#F7CF6B"/>${flood(110, 330)}${flood(970, 330)}${hillsBg(1000, "#2A2260", "#463A8C")}` +
  mcrowd(770, 9, 0.8, ["wi", "mix", "wi"], { flag: 1 }) + grass(1010) +
  sbd("bdB", 300, 300, 480, 260, [["19", 140, C.gold, 150], ["OFF 6 BALLS", 32, C.paper, 210, "tw"]]) +
  redTag("tgB", 70, 590, "EDEN GARDENS") +
  hero("stkB", STK, 250, 1070, 0.66, { m: "o" }) + hero("braB", BRA, 830, 1070, 0.66, { m: "smirk", fg: batFg("btB", -20) }),
  "#3B2F7A"));

// C 2016: four sixes
put("sC", svg(
  burst("#C0392B", "#E25C3F", 700, 900) + mcrowd(720, 9, 0.8, ["wi", "mix"], { flag: 1 }) + grass(1010) +
  [0, 1, 2, 3].map((i) => six(`sx${i}`, 90 + i * 200, 300, 170, 190, [-3, 4, -4, 3][i])).join("") +
  [0, 1, 2, 3].map((i) => `<g transform="translate(660 1000)"><g id="bl${i}">${ballP("blc" + i, 36)}</g></g>`).join("") +
  hero("stkC", STK, 220, 1100, 0.58, { m: "frown" }) + hero("braC", BRA, 700, 1080, 0.85, { m: "grin", fg: batFg("btC", 35) }) +
  `<g transform="translate(540 585) rotate(-8)">${stampP("stLost", "LOST", 340, 120)}</g>`,
  "#C0392B"));

// D 2017: Cardiff, Pakistan fans
put("sD", svg(
  `<rect width="1080" height="1920" fill="#2C8C6E"/>${rays("rbD", 540, 900, 22, "#38A07F")}${hillsBg(900, "#1F6B53", "#2A8062")}` +
  mcrowd(720, 9, 0.85, ["pak", "mix", "pak"], { flag: 1 }) + grass(1000) +
  sbd("bdD", 220, 300, 640, 250, [["SEMI-FINAL", 100, C.paper, 150], ["CHAMPIONS TROPHY · 2017", 32, C.gold, 210, "tw"]]) +
  redTag("tgD", 70, 585, "CARDIFF") +
  hero("pkD", PAK, 540, 1110, 0.8, { m: "grin", arms: armsUp("pkD", C.pak, "#D9A877") }),
  "#2C8C6E"));

// E 2017: Pakistan win, England out
put("sE", svg(
  `<rect width="1080" height="1920" fill="${C.pak}"/><g class="cut"><polygon points="${torn(-20, -20, 540, 2000, 16, 90)}" fill="${C.navy}"/></g>` +
  `<g class="cut"><circle cx="880" cy="440" r="90" fill="#38A07F"/></g>` +
  hero("pkE1", PAK, 650, 1090, 0.55, { m: "grin", arms: armsUp("pkE1", C.pak, "#D9A877") }) +
  hero("pkE2", { ...PAK, hair: "#3A2616" }, 880, 1090, 0.55, { m: "wide", arms: armsUp("pkE2", C.pak, "#D9A877") }) +
  hero("rootE", ROOT, 260, 1090, 0.8, { m: "frown" }) +
  `<g transform="translate(260 700) rotate(-10)">${stampP("stOut", "OUT", 300, 120)}</g>` + redTag("tgE", 70, 300, "ENGLAND · 211"),
  C.pak));

// F 2019: Lord's, the toss
put("sF", svg(
  burst("#F2C14E", "#F7D57E", 540, 900) +
  `<polygon points="60,640 540,500 1020,640" fill="#8E3B2B"/><rect x="80" y="640" width="920" height="170" fill="#E9DFC4"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${130 + i * 120}" y="670" width="64" height="100" fill="#7C6A52"/>`).join("")}` +
  cupSvg("cupF", 850, 400, 0.4) + redTag("tgF", 70, 300, "LORD'S · 14 JULY 2019") +
  mcrowd(870, 9, 0.7, ["mix", "eng", "nz"], { flag: 1 }) +
  hero("morF", MOR, 250, 1090, 0.66, { m: "smile" }) + hero("wilF", WIL, 830, 1090, 0.66, { m: "smile" }) +
  `<g transform="translate(540 1040)"><g id="coin"><circle r="46" fill="${C.gold}"/><circle r="30" fill="none" stroke="${C.kraftD}" stroke-width="8"/></g></g>`,
  "#F2C14E"));

// G 86/4: England wickets
put("sG", svg(
  burst(C.dgreen, "#1C5A44", 540, 900) +
  sbd("bdG", 300, 300, 480, 280, [["86/4", 170, C.paper, 180], ["24 OVERS", 36, C.gold, 245, "tw"]]) +
  redTag("tgG", 70, 590, "4 DOWN", 3) +
  [0, 1, 2].map((i) => minAt(420 + i * 120, 760, 0.8, `nzc${i}`, { cap: "#1B1B1B", shirt: "#1B1B1B", skin: SKINS[(i + 1) % 4] })).join("") +
  [0, 1, 2, 3].map((i) => minAt(170 + i * 250, 1020 + (i % 2) * 30, 1.05, `wk${i}`, { cap: C.navy, shirt: "#EFE8D6", up: false, sad: true, skin: SKINS[i] })).join(""),
  C.dgreen));

// H Stokes walks in
put("sH", svg(stadiumBg("#7CC4E8") + minAt(850, 1120, 0.9, "butH", { cap: C.navy, shirt: "#EFE8D6", up: false }) + hero("stkH", STK, 380, 1090, 0.8, { m: "flat", fg: batFg("btH", 24) }) + redTag("tgH", 70, 300, "IN COMES STOKES"), "#7CC4E8"));

// I last over
put("sI", svg(
  stadiumBg("#7CC4E8") +
  sbd("bdI", 300, 280, 480, 380, [["15", 190, C.paper, 200], ["NEEDED", 36, C.gold, 255, "tw"]]) +
  [0, 1].map((i) => `<g transform="translate(${470 + i * 140} 600)"><g id="dot${i}"><circle r="26" fill="${C.paper}"/><circle r="8" fill="${C.ink}"/></g></g>`).join("") +
  hero("stkI", STK, 250, 1070, 0.66, { m: "flat", fg: batFg("btI", 24) }) + hero("bouI", BOU, 830, 1070, 0.66, { m: "wide" }),
  "#7CC4E8"));

// K six
put("sK", svg(
  burst("#4FA3D9", "#6BB8E8", 560, 900) + cloud(160, 420, 0.8) + mcrowd(740, 9, 0.9, ["mix", "eng", "mix"], { flag: 1 }) + grass(1010) +
  `<g transform="translate(560 1000)"><g id="ballK">${ballP("ballKi", 40)}</g></g>` +
  `<g transform="translate(700 300) rotate(5)"><g id="bigSix"><g class="cut"><rect y="14" width="250" height="280" fill="${C.kraftD}"/><rect width="250" height="280" fill="${C.paper}"/></g>${tx(125, 232, 250, "6", C.stamp)}</g></g>` +
  hero("stkK", STK, 360, 1100, 0.82, { m: "grin", fg: batFg("btK", 60) }),
  "#4FA3D9"));

// L overthrows
put("sL", svg(
  stadiumBg("#8FD0C0") +
  sbd("bdL", 300, 300, 480, 290, [["4 + 2", 150, C.paper, 175], ["OVERTHROWS", 34, C.gold, 240, "tw"]]) +
  `<g transform="translate(330 1010)"><g id="ballL">${ballP("ballLi", 30)}</g></g>` +
  hero("gupL", GUP, 240, 1070, 0.66, { m: "o" }) + hero("stkL", STK, 830, 1070, 0.66, { m: "wide", fg: batFg("btL", -50) }),
  "#8FD0C0"));

// M tied
put("sM", svg(
  burst("#6C4AB0", "#7F5DC4", 540, 900) + mcrowd(780, 9, 0.75, ["eng", "nz"], { up: false, sad: true }) + grass(1100) +
  sbd("bdM", 300, 300, 480, 280, [["241–241", 120, C.paper, 170]]) +
  hero("morM", MOR, 250, 1090, 0.66, { m: "o" }) + hero("wilM", WIL, 830, 1090, 0.66, { m: "o" }) +
  `<g transform="translate(540 1050) rotate(-6)">${stampP("stTied", "TIED", 320, 120)}</g>`,
  "#6C4AB0"));

// N dressing room huddle
put("sN", svg(
  `<rect width="1080" height="1920" fill="#2F6F5E"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<g class="cut"><rect x="${40 + i * 170}" y="420" width="150" height="620" fill="${i % 2 ? "#3C8A74" : "#2A6454"}"/><rect x="${70 + i * 170}" y="460" width="90" height="220" fill="#245447"/></g>`).join("") +
  `<rect y="1040" width="1080" height="880" fill="#25594B"/><g class="cut"><rect x="40" y="1030" width="1000" height="30" fill="${C.kraft}"/></g>` +
  redTag("tgN", 70, 300, "DRESSING ROOM") +
  hero("morN", MOR, 190, 1010, 0.55, { m: "flat" }) + hero("butN", BUT, 890, 1010, 0.55, { m: "flat" }) +
  hero("stkN", STK, 540, 1100, 0.8, { m: "o", body: dirt }),
  "#2F6F5E"));

// O the book and its authors
put("sO", svg(
  burst("#1E6E80", "#2C8499", 540, 900) +
  `<g transform="translate(540 760) scale(.82)"><g id="book">${board(-260, -330, 520, 660, C.green, C.dgreen)}<rect x="-220" y="-290" width="440" height="20" fill="${C.gold}"/>${tx(0, -90, 100, "MORGAN'S", C.paper)}${tx(0, 30, 118, "MEN", C.gold)}${tw(0, 130, 28, "HOULT · JAMES", C.paper)}<rect x="-220" y="270" width="440" height="20" fill="${C.gold}"/></g></g>` +
  redTag("tgO", 70, 300, "REPORTEDLY · A CLAIM") +
  hero("autO1", AUT, 170, 1120, 0.5, { m: "smirk" }) + hero("autO2", { ...AUT, hair: "#9A9A9A", stubble: 0, beard: 1 }, 910, 1120, 0.5, { m: "smile" }),
  "#1E6E80"));

// P corridor (no brown: sage walls, blue floor)
put("sP", svg(
  `<rect width="1080" height="1920" fill="#8FC1B5"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${i * 160 - 20}" y="0" width="80" height="1100" fill="#7FB0A4"/>`).join("") + `<rect y="1100" width="1080" height="820" fill="#5B6C8F"/><rect y="1100" width="1080" height="14" fill="#3F4E6E"/>` +
  `<g class="cut"><rect x="60" y="400" width="260" height="660" fill="#3C5560"/><rect x="100" y="440" width="180" height="150" fill="#9AD0EC"/></g>` + tx(190, 800, 40, "TACTICS", C.paper) +
  [0, 1, 2].map((i) => `<path class="snd" d="M${340 + i * 30} ${560 - i * 26} q30 -30 0 -60" stroke="${C.stamp}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0"/>`).join("") +
  `<g class="cut"><rect x="660" y="500" width="340" height="560" fill="#C9A25E"/><rect x="690" y="540" width="280" height="140" fill="#B7D2E0"/></g>${zzz(740, 480)}` +
  hero("attP", AUT, 840, 860, 0.45, { m: "flat" }) +
  redTag("tgP", 330, 300, "SHOWERS ➜", 2) +
  hero("stkP", STK, 220, 1110, 0.6, { m: "flat" }),
  "#8FC1B5"));

// Q shower
put("sQ", svg(
  `<rect width="1080" height="1920" fill="#2E8F95"/>` + Array.from({ length: 16 }, (_, i) => `<rect x="0" y="${i * 120}" width="1080" height="8" fill="#237277"/>`).join("") + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 130}" y="0" width="8" height="1920" fill="#237277"/>`).join("") +
  `<g class="cut"><rect x="700" y="300" width="22" height="170" fill="#9AA3AB"/><path d="M640 470 h142 l-26 56 h-90z" fill="#9AA3AB"/></g>` +
  [0, 1, 2, 3, 4, 5].map((i) => `<rect class="drp" x="${664 + i * 20}" y="${560 + (i % 3) * 70}" width="8" height="60" rx="4" fill="#CFEFFA"/>`).join("") +
  hero("stkQ", STK, 400, 1090, 0.85, { m: "smirk", extra: cig }) +
  [0, 1, 2].map((i) => `<path class="smk" id="smk${i}" d="M${545 + i * 26} 1180 q-30 -50 0 -100 q30 -50 0 -100 q-30 -50 0 -100" stroke="${C.paper}" stroke-width="18" fill="none" stroke-linecap="round" opacity="0"/>`).join(""),
  "#2E8F95"));

// R walks out through the Long Room
put("sR", svg(
  `<rect width="1080" height="1920" fill="#3B2F7A"/><rect y="1100" width="1080" height="820" fill="#2A2260"/><rect x="290" y="340" width="500" height="660" rx="250" fill="#7CC4E8"/>${mcrowd(640, 5, 0.5, ["mix"], {})}` +
  [0, 1, 2].map((i) => minAt(110 + i * 20, 1000 - i * 130, 0.85 - i * 0.17, `mcL${i}`, { cap: "#6B3F2A", shirt: "#8A6A4A", skin: SKINS[i] })).join("") +
  [0, 1, 2].map((i) => minAt(970 - i * 20, 1000 - i * 130, 0.85 - i * 0.17, `mcR${i}`, { cap: "#6B3F2A", shirt: "#8A6A4A", skin: SKINS[(i + 2) % 4] })).join("") +
  hero("stkR", STK, 540, 1100, 0.8, { m: "flat", fg: batFg("btR", 20) }),
  "#3B2F7A"));

// S 8 runs
put("sS", svg(
  stadiumBg("#F2C14E") + sbd("bdS", 300, 300, 480, 300, [["15/0", 150, C.paper, 175], ["STOKES 8 · BUTTLER 7", 32, C.gold, 245, "tw"]]) +
  minAt(540, 1110, 0.7, "bowS", { cap: "#1B1B1B", shirt: "#1B1B1B", up: false }) +
  hero("stkS", STK, 250, 1080, 0.64, { m: "grin", fg: batFg("btS", 24) }) + hero("butS", BUT, 830, 1080, 0.64, { m: "grin", fg: batFg("btS2", 24) }),
  "#F2C14E"));

// T needs two
put("sT", svg(
  stadiumBg("#7CC4E8") + sbd("bdT", 310, 300, 460, 250, [["NEED 2", 110, C.paper, 150], ["LAST BALL", 32, C.gold, 215, "tw"]]) +
  hero("arcT", ARC, 250, 1080, 0.66, { m: "wide" }) + hero("gupT", GUP, 830, 1080, 0.66, { m: "o" }) + minAt(540, 1110, 0.7, "neeT", { cap: "#1B1B1B", shirt: "#1B1B1B", up: false }),
  "#7CC4E8"));

// U run-out
put("sU", svg(
  stadiumBg("#F26B5B") + `<rect x="60" y="1190" width="960" height="10" fill="${C.paper}"/>` + stumps(910, 1020) +
  `<g id="bails"><rect x="885" y="1008" width="26" height="9" fill="${C.gold}"/><rect x="918" y="1008" width="26" height="9" fill="${C.gold}"/></g>` +
  `<g transform="translate(170 800)"><g id="ballU">${ballP("ballUi", 30)}</g></g>` +
  minAt(120, 1010, 0.8, "royU", { cap: C.navy, shirt: "#EFE8D6", up: false }) +
  hero("butU", BUT, 700, 1070, 0.64, { m: "wide" }) +
  `<g transform="translate(250 1130) rotate(-14) scale(.52)"><g id="gupUg">${guy("gupU", { ...GUP, m: "o" })}</g></g>` +
  `<g transform="translate(540 590) rotate(-6)">${stampP("stRun", "RUN OUT", 400, 120)}</g>`,
  "#F26B5B"));

// V champions
put("sV", svg(
  burst("#E8793A", "#F2A04C", 540, 900) + confetti(30) +
  cupSvg("cup", 540, 560, 0.7) +
  [0, 1, 2, 3, 4].map((i) => minAt(120 + i * 210, 850 + (i % 2) * 20, 0.8, `cel${i}`, { cap: C.navy, shirt: "#EFE8D6", skin: SKINS[i % 4] })).join("") +
  hero("butV", BUT, 220, 1130, 0.55, { m: "wide", arms: armsUp("butV", "#EFE8D6", "#E9B990") }) +
  hero("stkV", STK, 860, 1130, 0.55, { m: "grin", arms: armsUp("stkV", "#EFE8D6", "#E9B990") }) +
  hero("morV", MOR, 540, 1130, 0.5, { m: "wide", arms: armsUp("morV", "#EFE8D6", "#E9B990") }),
  "#E8793A"));

// W tied again
put("sW", svg(
  burst("#6C4AB0", "#7F5DC4", 540, 900) + mcrowd(780, 9, 0.75, ["nz", "eng"], { up: false, sad: true }) + grass(1100) +
  sbd("bdW", 300, 300, 480, 280, [["15–15", 130, C.paper, 175]]) +
  hero("wilW", WIL, 250, 1090, 0.66, { m: "frown" }) + hero("morW", MOR, 830, 1090, 0.66, { m: "o" }) +
  `<g transform="translate(540 1050) rotate(-5)">${stampP("stTied2", "TIED", 320, 120)}</g>` + tx(860, 640, 130, "?", C.paper, "middle", 'id="qW"'),
  "#6C4AB0"));

// X boundaries
put("sX", svg(
  burst("#E8793A", "#F2A04C", 540, 900) +
  `<g id="cdEng">${board(70, 300, 410, 560, C.navy, "#101A24")}${tx(275, 430, 66, "ENGLAND", C.paper)}${tx(275, 740, 230, "26", C.gold)}</g>` +
  `<g id="cdNz">${board(600, 300, 410, 560, "#1B1B1B", "#000")}${tx(805, 430, 54, "NEW ZEALAND", C.paper)}${tx(805, 740, 230, "17", C.gold)}</g>` +
  hero("morX", MOR, 275, 1130, 0.45, { m: "grin" }) + hero("wilX", WIL, 805, 1130, 0.45, { m: "frown" }),
  "#E8793A"));

// Y never commented
put("sY", svg(
  burst("#B3261E", "#CC3B2F", 540, 900) +
  bubble("bubY", 330, 300, 420, 160, ["..."], "left") +
  [0, 1].map((i) => minAt(140 + i * 800, 940, 0.9, `rep${i}`, { cap: "#3C5560", shirt: "#C9A25E", skin: SKINS[i], up: true })).join("") +
  [0, 1].map((i) => tx(140 + i * 800, 760, 110, "?", C.paper, "middle", `class="qm"`)).join("") +
  hero("stkY", STK, 540, 1090, 0.8, { m: "smirk" }),
  "#B3261E"));

// Z loop frame
put("sZ", hookArt("z", "stkZ"));

// ---------- gags ----------
put("g1", svg(
  burst("#F2C14E", "#F7D57E", 540, 900) + `<g class="cut" transform="translate(300 1000) rotate(-30)"><rect x="-26" y="-290" width="52" height="320" rx="18" fill="#E9C98A"/></g>` +
  `<g transform="translate(560 740)"><g id="ballG">${ballP("ballGi", 56)}</g></g>` +
  [0, 1, 2].map((i) => `<path d="M${620 + i * 40} ${920 + i * 30} L${760 + i * 40} ${1060 + i * 30}" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>`).join("") + redTag("tgG1", 280, 420, "OFF THE BAT"),
  "#F2C14E"));
put("g2", svg(
  burst("#2B3A44", "#37495A", 540, 960) + `<g transform="translate(540 1000) rotate(-14)"><g id="cigG"><g class="cut"><rect x="-340" y="-30" width="560" height="60" rx="8" fill="${C.paper}"/><rect x="170" y="-30" width="50" height="60" fill="${C.stamp}"/><rect x="-340" y="-30" width="120" height="60" fill="${C.kraft}"/></g></g></g>` + tx(540, 700, 340, "?", C.paper),
  "#2B3A44"));

// ---------- foreground fans along the bottom edge (decoration only, below the caption) ----------
const FGS = { sA: ["wi"], sB: ["wi", "mix"], sC: ["wi"], sD: ["pak", "mix"], sE: ["mix"], sF: ["mix", "eng"], sG: ["nz", "eng"], sH: ["mix", "eng"], sI: ["mix", "nz"], sK: ["mix", "eng"], sL: ["mix", "nz"],
  sM: ["eng", "nz"], sN: ["eng"], sO: ["mix"], sR: ["mix"], sS: ["mix", "eng"], sT: ["mix", "nz"], sU: ["mix", "eng"], sV: ["eng", "mix"], sW: ["nz", "eng"], sX: ["mix"], sY: ["mix"], sZ: ["wi"] };
Object.entries(FGS).forEach(([id, kinds]) => {
  const cam = document.querySelector("#" + id + " .cam");
  const sad = ["sG", "sM", "sW"].includes(id);
  cam.innerHTML = cam.innerHTML.replace(/<\/svg>$/, `<g class="fgf">${mcrowd(1800, 7, 1.5, kinds, { up: !sad, sad, flag: id === "sV" || id === "sA" })}</g></svg>`);
});
