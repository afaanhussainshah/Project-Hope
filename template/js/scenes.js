// ---------- cast ----------
const PAT = { cap: "#174D3A", band: "#0F3B2C", shirt: C.paper, hair: "#3A2616" };
const ATH = { cap: C.navy, band: "#101A24", btn: "#C9A25E", shirt: "#EFE8D6", hair: "#6A4A2A", bigNose: 1 };
const DRA = { cap: C.blue, band: "#1F3E73", btn: C.paper, shirt: C.blue, collar: "#1F3E73", skin: "#C98F62", sk2: "#B27A4F", hair: "#1B1B1B", stubble: 1 };
const AFR = { cap: C.pak, band: "#1F5A24", btn: C.paper, shirt: C.pak, collar: "#1F5A24", skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B", long: 1 };
const FAF = { cap: C.saf, band: C.gold, btn: C.gold, shirt: C.saf, collar: C.gold, hair: "#B0804C", stubble: 1 };
const BAN = { cap: "#174D3A", band: "#0F3B2C", shirt: C.paper, hair: "#5A3A22", beard: 1 };

const halo = `<g class="halo cut"><ellipse cx="0" cy="-318" rx="120" ry="28" fill="none" stroke="${C.gold}" stroke-width="22"/></g>`;
const clasped = `<g class="cut"><path d="M-185 300 Q-205 395 -40 402" stroke="#E7DFC9" stroke-width="82" fill="none" stroke-linecap="round"/><path d="M185 300 Q205 395 40 402" stroke="#E7DFC9" stroke-width="82" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="398" rx="84" ry="54" fill="#E9B990"/><path d="M-34 372V424M0 366V428M34 372V424" stroke="#D69E73" stroke-width="6" stroke-linecap="round"/></g>`;
const heavenPat = (id, withHalo) => at(540, 800, 1.25, guy(id, { ...PAT, extra: withHalo ? halo : "", fg: clasped, m: "smile" }));

// ---------- scenes ----------
// A  0 - 2.88  Pat, heaven corner
put("sA", svg(heavenBg() + heavenPat("patA", true), C.sky));

// B  2.88 - 4.98  mugshot of God
(() => {
  let ruler = `<rect x="0" y="260" width="150" height="1080" fill="#C9D3D9"/>`;
  for (let i = 0; i < 16; i++) ruler += `<rect x="${i % 5 === 0 ? 0 : 60}" y="${300 + i * 64}" width="${i % 5 === 0 ? 150 : 90}" height="8" fill="${C.ink}"/>`;
  const ce = (x) => `<g class="ce"><circle cx="${x}" cy="0" r="30" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle class="cp" cx="${x}" cy="4" r="13" fill="${C.ink}"/></g>`;
  const inner = `<rect y="240" width="1080" height="1100" fill="#8FA3AE"/>${ruler}
<g id="cloudG"><g class="cut"><g transform="translate(540 560) scale(2.5)"><path d="M-150 40 Q-190 40 -190 0 Q-190 -42 -140 -44 Q-130 -100 -70 -96 Q-30 -140 30 -108 Q90 -120 110 -66 Q170 -64 170 -10 Q170 40 120 40Z" fill="#EEF3F6"/></g></g>
<g transform="translate(540 540)">${ce(-86)}${ce(86)}<rect class="cb cbL" x="-132" y="-70" width="92" height="14" rx="6" fill="${C.ink}" transform="rotate(14 -86 -63)"/><rect class="cb cbR" x="40" y="-70" width="92" height="14" rx="6" fill="${C.ink}" transform="rotate(-14 86 -63)"/><rect x="-46" y="70" width="92" height="12" rx="6" fill="#7A2E22"/></g>
<g class="halo cut"><ellipse cx="540" cy="250" rx="150" ry="34" fill="none" stroke="${C.gold}" stroke-width="26"/></g></g>
<g id="plac">${board(200, 760, 680, 420, C.kraft2, C.kraftD)}${tape(470, 746, 140)}${tx(540, 940, 170, "GOD", C.ink)}${tw(540, 1030, 46, "CASE 1994 – 2018", C.ink)}${tw(540, 1110, 40, "No. 0001", C.stamp)}</g>
<g id="rec">${stampP("recS", "RECORD", 430, 140)}</g>`;
  put("sB", svg(inner.replace('<g id="rec">', '<g id="rec" transform="translate(830 1200) rotate(-10)">'), "#6E8591"));
})();

// C  4.98 - 8.98  Atherton at Lord's (Exhibit 1)
put("sC", svg(pavilion() + at(540, 300, 1, bag("bagC", "EXHIBIT 1", "LORD'S · 1994")) +
  at(540, 900, 1.2, guy("athC", { ...ATH, m: "frown",
    body: `<g class="pocket"><rect x="108" y="296" width="96" height="74" rx="8" fill="#D6CDB4"/><rect x="108" y="296" width="96" height="14" rx="4" fill="#BFB598"/>${[0, 1, 2, 3].map((i) => `<circle class="crumb" cx="${130 + i * 20}" cy="${384 + (i % 2) * 8}" r="${7 - (i % 2) * 2}" fill="#7A5230" opacity="0"/>`).join("")}${[0, 1, 2, 3, 4].map((i) => `<circle class="dust" cx="${150 + i * 10}" cy="300" r="${20 + i * 4}" fill="#B08C62" opacity="0"/>`).join("")}</g>` })), "#BFD9E6"));

// D  8.98 - 11.38  Atherton in the commentary box
put("sD", svg(`<rect width="1080" height="1920" fill="#1C2B3A"/><rect x="90" y="440" width="900" height="900" fill="${C.wood}" class="cut"/><rect x="140" y="490" width="800" height="800" fill="#22384A"/><rect x="140" y="490" width="800" height="360" fill="#7FA3B5"/><polygon points="140,850 140,740 340,700 540,760 740,690 940,760 940,850" fill="${C.pitch}"/>
${at(540, 970, 1, guy("athD", { ...ATH, m: "smirk",
  extra: `<path d="M-156 -80 Q0 -330 156 -80" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="-160" cy="20" rx="30" ry="52" fill="${C.ink}"/><ellipse cx="160" cy="20" rx="30" ry="52" fill="${C.ink}"/><path d="M160 60 Q150 150 70 150" stroke="${C.ink}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="62" cy="150" r="20" fill="${C.red}"/>`,
  arms: arm("athArm", 190, 290, 150, -90, "#E3DAC3", "#E9B990", `<g id="paddle"><rect x="-8" y="-210" width="16" height="190" fill="${C.wood}"/><g class="cut"><rect x="-120" y="-420" width="240" height="220" rx="10" fill="${C.paper}"/>${tx(0, -250, 150, "2/10", C.stamp)}</g></g>`) }))}
<rect x="60" y="1200" width="960" height="150" fill="${C.kraft}" class="cut"/><rect x="60" y="1200" width="960" height="22" fill="${C.kraftD}"/>`, "#1C2B3A"));

// E  11.38 - 14.30  Dravid + lozenge (Exhibit 2)
put("sE", svg(brickBg() + at(540, 300, 1, bag("bagE", "EXHIBIT 2", "BRISBANE · 2004")) +
  at(540, 900, 1.2, guy("draE", { ...DRA, m: "smirk", lid: 0,
    arms: arm("draArm", -175, 290, -55, -60, "#2A5296", "#C98F62", `<g id="dBall" transform="translate(0 -48)">${ballP("dB", 62)}<g id="dLoz" transform="translate(0 -30)">${lozenge("dL", 30)}</g></g>`) })), C.brick));

// F  14.30 - 16.24  the wall is sticky
put("sF", svg(brickBg() + `<g id="glue"><path d="M-84 -20 Q-110 40 -70 70 Q-60 140 -20 90 Q40 150 70 80 Q120 40 84 -20Z" fill="#F4E3A0" class="cut"/></g>` +
  `<g id="flyBall">${ballP("fB", 62)}</g>` + at(720, 1010, 1.05, guy("draF", { ...DRA, m: "flat" })), C.brick));

// G1  16.24 - 18.46  Afridi at the WACA (Exhibit 3)
put("sG1", svg(wacaBg() + at(540, 300, 1, bag("bagG", "EXHIBIT 3", "PERTH · 2010")) +
  at(540, 900, 1.2, guy("afrG", { ...AFR, m: "smile",
    arms: arm("afArm", -175, 290, -70, 130, "#2F8A35", "#D9A877", `<g id="afBall" transform="translate(0 -50)">${ballP("aB", 62)}</g>`),
    fg: `<g id="mouthBall" opacity="0" transform="translate(-86 126)">${ballP("aB2", 66, true)}<g class="cut"><ellipse cx="-30" cy="70" rx="40" ry="44" fill="#D9A877"/></g></g>` })), "#BFD9E6"));

// G2  18.46 - 19.98  "I was trying to smell it"
put("sG2", svg(wacaBg() + at(540, 880, 1.25, guy("afrH", { ...AFR, m: "o",
  fg: `<g transform="translate(-86 126)">${ballP("aB3", 66, true)}<g class="cut"><ellipse cx="-30" cy="70" rx="40" ry="44" fill="#D9A877"/></g></g>` })) +
  label("lbNose", 250, 640, "NOSE", 550, 968) + label("lbBall", 215, 1180, "NOT NOSE", 380, 1075), "#BFD9E6"));

// H  19.98 - 22.08  Pat nods (halo on)
put("sH", svg(heavenBg() + heavenPat("patH", true), C.sky));

// I  22.08 - 24.98  Faf split: zip (Dubai) / mint (Hobart)
put("sI", svg(`<rect width="1080" height="1920" fill="${C.dgreen}"/>
<clipPath id="clipT"><rect x="60" y="60" width="960" height="620"/></clipPath><clipPath id="clipB"><rect x="60" y="740" width="960" height="500"/></clipPath>
<g id="panT">${board(40, 40, 1000, 660, C.kraft2, C.kraftD)}<g clip-path="url(#clipT)">${dubaiBg()}<rect y="540" width="1080" height="200" fill="#C9A25E"/>${at(300, 520, 0.8, guy("fafI", { ...FAF, m: "smirk" }))}${at(780, 380, 1, zipP("zipI"))}<g id="zBall">${ballP("zB", 52)}</g></g>${tagChip(76, 76, "EXHIBIT 4 · DUBAI 2013")}<g id="fined1" transform="translate(790 560) rotate(-10)">${stampP("f1", "FINED", 320, 110)}</g></g>
<g id="panB">${board(40, 720, 1000, 540, C.kraft2, C.kraftD)}<g clip-path="url(#clipB)">${hobartBg()}${at(300, 1050, 0.62, guy("fafJ", { ...FAF, m: "flat" }))}<g id="mintBig" transform="translate(790 1000)">${mint("mt", 110)}</g></g>${tagChip(76, 756, "EXHIBIT 5 · HOBART 2016")}<g id="fined2" transform="translate(800 1170) rotate(8)">${stampP("f2", "FINED", 320, 110)}</g></g>`, C.dgreen));

// J  24.98 - 26.10  Faf close-up
put("sJ", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysJ", 540, 900, 24, "#CF9368")}${at(540, 960, 1.5, guy("fafK", { ...FAF, m: "grin" }))}${star4("spk", 596, 1128, 46)}${star4("spk2", 470, 1070, 24)}`, C.kraft2));

// K  26.10 - 28.86  Newlands (Exhibit 6)
put("sK", svg(newlandsBg() + tagChip(60, 24, "CAPE TOWN · 2018") + at(540, 372, 1, bag("bagK", "EXHIBIT 6", "NEWLANDS · 2018", 760, 400)) +
  at(540, 1020, 1.1, guy("banK", { ...BAN, m: "flat" })), "#B9D4E0"));

// L  28.86 - 30.66  Bancroft with the sandpaper
put("sL", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${crowd(640, 7)}${grass(1080)}` +
  at(540, 940, 1.2, guy("banL", { ...BAN, m: "flat",
    arms: arm("banLArm", 175, 290, -20, 120, "#E7DFC9", "#E9B990", `<g id="sandL" transform="translate(0 -88) rotate(-12)">${sandSq("sq", 150, 118)}</g>`) })), "#BFD9E6"));

// M  30.66 - 33.00  live TV, down the trousers
put("sM", svg(`<rect width="1080" height="1920" fill="#16212B"/><g class="cut"><rect x="30" y="180" width="1020" height="1100" rx="40" fill="#2B2B2B"/></g><clipPath id="scr"><rect x="70" y="220" width="940" height="1020" rx="14"/></clipPath>
<g clip-path="url(#scr)"><rect x="70" y="220" width="940" height="1020" fill="#BFD9E6"/>${crowd(300, 4)}${grass(620, 640)}
${at(540, 640, 0.78, guy("banM", { ...BAN, m: "flat",
  body: `<g><rect x="-215" y="430" width="430" height="300" fill="#EFE8D6"/><rect x="-215" y="430" width="430" height="26" fill="#9AA3AB"/><line x1="0" y1="456" x2="0" y2="730" stroke="#C9BFA2" stroke-width="8"/><rect x="-12" y="470" width="24" height="46" rx="6" fill="#6B7780"/></g>`,
  arms: arm("banMArm", 175, 290, -10, 125, "#E7DFC9", "#E9B990", `<g id="sandM" transform="translate(0 -84) rotate(-12)">${sandSq("sq2", 130, 104)}</g>`) }))}</g>
<g id="rec1"><path d="M90 240 h70 M90 240 v70 M990 240 h-70 M990 240 v70 M90 1220 h70 M90 1220 v-70 M990 1220 h-70 M990 1220 v-70" stroke="${C.paper}" stroke-width="10" fill="none"/></g>
<g id="liveBug"><rect x="100" y="260" width="200" height="76" rx="8" fill="${C.stamp}"/><circle id="liveDot" cx="136" cy="298" r="12" fill="${C.paper}"/>${tx(220, 322, 54, "LIVE", C.paper)}</g>
<g id="recTag">${tw(940, 320, 40, "REC", C.stamp, "end")}</g>`, "#16212B"));

// N  33.00 - 35.92  newspaper + Pat denies
put("sN", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/><g id="paper" transform="rotate(-4 540 560)"><g class="cut"><rect x="130" y="130" width="820" height="900" fill="#EFE8D6"/></g>${tx(540, 230, 76, "THE DAILY BOUNCER", C.ink)}<rect x="160" y="252" width="760" height="8" fill="${C.ink}"/>${tw(540, 300, 30, "NOVEMBER 2026", "#6A6A6A")}${tx(540, 420, 112, "BANCROFT", C.ink)}${tx(540, 530, 112, "CLAIMS", C.stamp)}${tx(540, 640, 88, "WHOLE TEAM KNEW", C.ink)}<rect x="170" y="700" width="330" height="250" fill="#B7B0A0"/><circle cx="335" cy="800" r="56" fill="#8D8677"/><path d="M225 950 Q335 830 445 950Z" fill="#8D8677"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="530" y="${706 + i * 42}" width="${i % 3 === 2 ? 250 : 380}" height="14" fill="#9A9486"/>`).join("")}</g>` +
  `<g id="denyB">${bubble("bubN", 60, 960, 470, 150, ["I DIDN'T."], "right")}</g>` + at(790, 1090, 0.9, guy("patN", { ...PAT, m: "o" })), C.kraft2));

// O  35.92 - 37.90  God's Toolkit
(() => {
  const items = [
    ["it1", dirtPile("d1", 1), 270, 450], ["it2", lozenge("l1", 56), 540, 450], ["it3", ballP("b1", 66, true), 810, 450],
    ["it4", `<g transform="scale(.52)">${zipP("z1")}</g>`, 270, 680], ["it5", mint("m1", 62), 540, 680], ["it6", sandSq("s1", 190, 150), 810, 680],
  ];
  put("sO", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysO", 540, 1000, 24, "#CF9368")}${items.map(([id, h, x, y]) => `<g id="${id}">${at(x, y, 1, h)}</g>`).join("")}
<g transform="translate(0 -110)"><g id="tbox"><g class="cut"><path d="M150 940 Q150 880 210 880 L870 880 Q930 880 930 940 L930 1290 L150 1290Z" fill="${C.stamp}"/><rect x="150" y="1090" width="780" height="26" fill="#8E1018"/></g><rect x="150" y="880" width="780" height="40" fill="#8E1018"/><path d="M370 880 Q370 780 540 780 Q710 780 710 880" fill="none" stroke="#6B7780" stroke-width="30" class="cut"/><g class="cut"><rect x="260" y="1140" width="560" height="110" fill="${C.paper}"/></g>${tx(540, 1228, 92, "GOD'S TOOLKIT", C.ink)}<rect x="500" y="1056" width="80" height="60" rx="8" fill="#B8C0C6"/></g></g>
<g id="itHap" transform="translate(540 250) rotate(-8)">${stampP("hap", "IT HAPPENED", 700, 150, "#8E1018")}</g>`, C.kraft2));
})();

// P  37.90 - 40.10  Pat, loop frame
put("sP", svg(heavenBg() + heavenPat("patP", true), C.sky));

// ---------- blink gags (7-8 frames each, hard cut) ----------
// 1  Atherton: a wheelbarrow of dirt out of the pocket
put("g1", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${grass(1100)}<g id="wb" transform="translate(540 1000)"><g id="wbTilt">${wheelbarrow("wbx")}</g></g>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle class="clod" cx="${380 + i * 48}" cy="${860 + (i % 3) * 20}" r="${26 + (i % 4) * 8}" fill="${i % 2 ? "#7A5230" : "#5E3E22"}"/>`).join("")}<g id="dpile">${at(520, 1330, 2.6, dirtPile("dp", 1))}</g>`, "#BFD9E6"));
// 2  Afridi: napkin, knife and fork, ball on a plate
put("g2", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/><rect y="1180" width="1080" height="740" fill="${C.kraft}"/>
<g id="napBib">${at(540, 760, 1.2, guy("afrN", { ...AFR, m: "grin", look: 0,
  body: `<g class="cut"><path d="M-130 215 L130 215 L0 420Z" fill="${C.paper}"/><path d="M-100 240 L100 240 M-72 290 L72 290 M-46 340 L46 340" stroke="${C.stamp}" stroke-width="12"/></g>`,
  fg: `<g class="cut"><g transform="translate(-300 190) rotate(-14)"><rect x="-9" y="-10" width="18" height="260" rx="8" fill="#B8C0C6"/><path d="M-30 -120 h60 v120 h-60Z M-30 -120 v-40 M-10 -120 v-40 M10 -120 v-40 M30 -120 v-40" stroke="#B8C0C6" stroke-width="10" fill="#B8C0C6"/></g><g transform="translate(300 190) rotate(14)"><rect x="-9" y="-10" width="18" height="260" rx="8" fill="#B8C0C6"/><path d="M-4 -150 Q40 -140 30 0 L-4 0Z" fill="#B8C0C6"/></g><ellipse cx="-300" cy="300" rx="42" ry="46" fill="#D9A877"/><ellipse cx="300" cy="300" rx="42" ry="46" fill="#D9A877"/></g>` }))}</g>
<g class="cut"><ellipse cx="540" cy="1500" rx="360" ry="90" fill="${C.paper}"/><ellipse cx="540" cy="1488" rx="260" ry="60" fill="#E4DDC8"/></g>${at(540, 1440, 1, ballP("gB", 78))}`, C.kraft2));
// 3  Faf: minty breath freezes the ball
put("g3", svg(`<rect width="1080" height="1920" fill="#CDE8DD"/>${at(330, 900, 1.0, guy("fafG", { ...FAF, m: "o" }))}
<g id="gust">${[0, 1, 2].map((i) => `<path class="gst" d="M520 ${940 + i * 54 - 54} q90 -40 180 0 t180 0" stroke="#7FD1B0" stroke-width="22" fill="none" stroke-linecap="round"/>`).join("")}</g>
<g id="ice" transform="translate(830 960)"><g class="cut"><rect x="-150" y="-150" width="300" height="300" rx="34" fill="#BFE3F2"/><rect x="-150" y="100" width="300" height="50" rx="20" fill="#8CC3DC"/><rect x="-118" y="-118" width="26" height="150" rx="10" fill="#EAF6FB"/></g>${at(0, 0, 1, ballP("iB", 76))}<polygon points="-150,-110 -200,-150 -150,-70" fill="#BFE3F2"/><polygon points="150,-90 206,-120 150,-40" fill="#BFE3F2"/><polygon points="40,-150 60,-210 90,-150" fill="#BFE3F2"/></g>`, "#CDE8DD"));
// 4  Bancroft: angle grinder and sparks
put("g4", svg(`<rect width="1080" height="1920" fill="#39424E"/>${at(500, 820, 1.2, guy("banG", { ...BAN, m: "wide" }))}
<g transform="translate(700 1130)"><g class="cut"><rect x="-190" y="-40" width="340" height="110" rx="30" fill="${C.gold}"/><rect x="-250" y="-26" width="90" height="84" rx="14" fill="${C.ink}"/><rect x="140" y="-18" width="90" height="70" rx="10" fill="#6B7780"/><circle cx="270" cy="16" r="84" fill="#B8C0C6"/><circle cx="270" cy="16" r="22" fill="${C.ink}"/></g><g id="spk4" transform="translate(300 16)">${sparks("sp4", 24, 70, 280)}</g></g>${at(780, 1250, 1, ballP("gB4", 66))}`, "#39424E"));
