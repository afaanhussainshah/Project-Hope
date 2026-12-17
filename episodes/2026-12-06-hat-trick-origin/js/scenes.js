// ---------- B4 The Hat in Hat-Trick: props ----------
const hatP = (id) => `<g id="${id}" class="cut"><ellipse cx="0" cy="44" rx="160" ry="36" fill="#1B1B1B"/><rect x="-100" y="-150" width="200" height="195" fill="#1B1B1B"/><ellipse cx="0" cy="-150" rx="100" ry="26" fill="#2E2E2E"/><rect x="-100" y="2" width="200" height="34" fill="${C.stamp}"/></g>`;
const capP = (id) => `<g id="${id}" class="cut"><path d="M-120 30 Q-120 -90 0 -90 Q120 -90 120 30Z" fill="${C.blue}"/><path d="M-40 30 Q80 10 200 40 Q210 62 100 66 Q0 66 -40 30Z" fill="#1F3E73"/><circle cx="0" cy="-90" r="14" fill="${C.paper}"/></g>`;
const coinsP = (id) => `<g id="${id}" class="cut">${[0, 1, 2, 3].map((i) => `<ellipse cx="${i % 2 ? 14 : -10}" cy="${40 - i * 26}" rx="92" ry="30" fill="${C.gold}" stroke="#B88A1E" stroke-width="7"/>`).join("")}${tx(0, -22, 80, "£", "#7A5A10")}</g>`;
const footP = (id, r = 130) => {
  let p = "";
  for (let k = 0; k < 5; k++) {
    const a = ((-90 + 72 * k) * Math.PI) / 180, a2 = ((-90 + 72 * k + 36) * Math.PI) / 180;
    p += `<line x1="${(r * 0.36 * Math.cos(a)).toFixed(1)}" y1="${(r * 0.36 * Math.sin(a)).toFixed(1)}" x2="${(r * 0.8 * Math.cos(a2)).toFixed(1)}" y2="${(r * 0.8 * Math.sin(a2)).toFixed(1)}" stroke="${C.ink}" stroke-width="7"/>`;
    p += `<polygon points="${[0, 1, 2].map((q) => { const b = ((-90 + 72 * k + 36 + (q - 1) * 24) * Math.PI) / 180; return (r * (q === 1 ? 0.98 : 0.86) * Math.cos(b)).toFixed(1) + "," + (r * (q === 1 ? 0.98 : 0.86) * Math.sin(b)).toFixed(1); }).join(" ")}" fill="${C.ink}"/>`;
  }
  const pent = [0, 1, 2, 3, 4].map((k) => { const a = ((-90 + 72 * k) * Math.PI) / 180; return (r * 0.36 * Math.cos(a)).toFixed(1) + "," + (r * 0.36 * Math.sin(a)).toFixed(1); }).join(" ");
  return `<g id="${id}" class="cut"><circle r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>${p}<polygon points="${pent}" fill="${C.ink}"/></g>`;
};
const puckP = (id) => `<g id="${id}" class="cut"><ellipse cy="34" rx="130" ry="40" fill="#0E0E0E"/><rect x="-130" y="-34" width="260" height="68" fill="#0E0E0E"/><ellipse cy="-34" rx="130" ry="40" fill="#2C2C2C"/></g>`;
const stumpsP = (id) => `<g id="${id}" class="cut">${[-58, 0, 58].map((x, i) => `<rect class="${i === 1 ? "mid" : "sd"}" x="${x - 12}" y="-130" width="24" height="260" rx="6" fill="#EBDDB0" stroke="#A67C44" stroke-width="5"/>`).join("")}<rect class="bl" x="-62" y="-146" width="58" height="14" rx="5" fill="${C.gold}"/><rect class="bl" x="4" y="-146" width="58" height="14" rx="5" fill="${C.gold}"/></g>`;
const ballS = (id, r = 34) => `<g id="${id}" class="cut"><circle r="${r}" fill="${C.red}"/><path d="M${-r * 0.8} -4 Q0 ${r * 0.5} ${r * 0.8} -4" stroke="${C.paper}" stroke-width="4" fill="none" stroke-dasharray="7 6"/></g>`;
const pitchBg = (sky = C.sky2) => `<rect width="1080" height="1920" fill="${sky}"/>${cloud(220, 480, 1)}${cloud(860, 560, 0.8)}${grass(1040)}`;

// ---------- cast ----------
const FAN = { cap: C.stamp, band: "#7E1018", btn: C.paper, shirt: C.stamp, collar: C.paper, hair: "#2A1A10", stubble: 1 };
const STE = { cap: C.paper, band: "#D6CAA6", btn: C.blue, shirt: "#EFE8D6", collar: "#DDD5C0", hair: "#5A3A22", beard: 1, skin: "#E2AE84" };
const CR1 = { cap: C.navy, band: "#101A24", shirt: "#8A5A33", collar: "#6B4426", hair: "#3A2616" };
const CR2 = { cap: C.green, band: "#0F3B2C", shirt: C.gold, collar: "#B88A1E", hair: "#1B1B1B", skin: "#C98F62", sk2: "#B27A4F" };
const CR3 = { cap: C.paper, band: "#D6CAA6", shirt: "#EFE8D6", hair: "#5A3A22", beard: 1, skin: "#E2AE84" };
const HIS = { cap: "#8A8A86", band: "#6C6C68", btn: "#8A8A86", shirt: "#5B6B7A", collar: "#3E4C59", hair: "#C9C4B8", bigNose: 1, stubble: 1 };

// ---------- scenes ----------
// A  0-4.4  football fan, title
put("sA", svg(pitchBg() +
  `<g id="ttl">${board(90, 330, 900, 230, C.paper, "#D6CAA6")}${tape(480, 316, 140)}${tx(540, 490, 118, "WHERE'S THE HAT?", C.ink)}</g>
   <g id="chipA">${tagChip(70, 590, "SOUNDS LIKE A MYTH", C.gold)}</g>` +
  at(540, 930, 0.8, guy("fanA", { ...FAN, m: "smile" })) + `<g id="ftA" transform="translate(190 1150)">${footP("ftAb", 110)}</g>`));

// B  4.4-7.6  1858
put("sB", svg(pitchBg("#E8D9B4") +
  `<g id="yr">${board(110, 420, 860, 520, C.paper, "#D6CAA6")}${tape(470, 404, 140)}${tx(540, 760, 330, "1858", C.stamp)}${tw(540, 860, 52, "HYDE PARK · SHEFFIELD", C.ink)}</g>
   <g id="nm">${board(190, 1000, 700, 150, C.kraft, C.kraftD)}${tx(540, 1105, 100, "H.H. STEPHENSON", C.ink)}</g>`));

// C  7.6-11.3  Stephenson bowls
put("sC", svg(pitchBg() +
  `<g id="sbC">${board(110, 320, 860, 250, C.navy, "#101A24")}${tx(540, 450, 112, "ALL-ENGLAND XI", C.paper)}${tw(540, 530, 46, "HYDE PARK, SHEFFIELD", C.gold)}</g>` +
  at(300, 880, 0.78, guy("steC", { ...STE, m: "smile" })) +
  `<g id="stmC" transform="translate(810 1090) scale(0.95)">${stumpsP("stC")}</g><g id="flyC">${ballS("flyCb", 30)}</g>`));

// D  11.3-13.6  three balls, three wickets
put("sD", svg(pitchBg("#E8D9B4") + [0, 1, 2].map((i) => {
  const x = 70 + i * 335;
  return `<g id="wk${i}">${board(x, 470, 270, 640, C.paper, "#D6CAA6")}${tape(x + 70, 456, 120)}<g transform="translate(${x + 135} 780) scale(0.78)">${stumpsP("stD" + i)}</g>${tx(x + 135, 1010, 130, String(i + 1), C.stamp)}${tw(x + 135, 1068, 36, "WICKET", C.ink)}</g>`;
}).join("")));

// E  13.6-17.7  the collection
put("sE", svg(pitchBg() + `<g id="stoE">${tw(540, 380, 56, "(so the story goes)", C.ink)}</g>` +
  at(190, 900, 0.45, guy("crE1", { ...CR1, m: "smile" })) + at(540, 900, 0.45, guy("crE2", { ...CR2, m: "smile" })) + at(870, 900, 0.45, guy("crE3", { ...CR3, m: "smile" })) +
  `<g id="hatE"><g transform="scale(0.6)">${hatP("hE")}</g></g>` +
  [0, 1, 2, 3, 4].map((i) => `<g class="coinE" id="cnE${i}">${at(0, 0, 0.32, coinsP("cE" + i))}</g>`).join("")));

// F  17.7-19.6  the hat in hat-trick
put("sF", svg(pitchBg("#E8D9B4") + `<g id="bigHat" transform="translate(540 760) scale(2)">${hatP("hF")}</g>
  <g id="htx">${board(120, 1010, 840, 220, C.paper, "#D6CAA6")}${tx(540, 1182, 150, "<tspan fill=\"#C1121F\">HAT</tspan>-TRICK", C.ink)}</g>`));

// G  19.6-22.2  hat -> football -> puck
put("sG", svg(pitchBg() +
  `<g id="morph" transform="translate(540 780)"><g id="mHat" transform="scale(1.7)">${hatP("hG")}</g><g id="mFoot">${footP("fG", 230)}</g><g id="mPuck" transform="scale(1.8)">${puckP("pG")}</g></g>
   <g id="lblF">${board(300, 1090, 480, 120, C.paper, "#D6CAA6")}${tx(540, 1180, 84, "FOOTBALL", C.ink)}</g><g id="lblH">${board(300, 1090, 480, 120, C.paper, "#D6CAA6")}${tx(540, 1180, 84, "HOCKEY", C.ink)}</g>`));

// H  22.2-26.6  the twist, historians argue
put("sH", svg(pitchBg("#E8D9B4") +
  `<g id="twB">${board(120, 330, 840, 220, C.stamp, "#7E1018")}${tx(540, 490, 150, "THE TWIST", C.paper)}</g>` +
  at(540, 900, 0.8, guy("hisH", { ...HIS, m: "flat" })) +
  `<g id="q1">${tx(170, 700, 240, "?", C.gold, "middle", 'stroke="#1B1B1B" stroke-width="6"')}</g><g id="q2">${tx(910, 640, 280, "?", C.gold, "middle", 'stroke="#1B1B1B" stroke-width="6"')}</g>
   <g id="dispH" transform="translate(540 1170) rotate(-5)">${stampP("dispS", "DISPUTED", 560, 140)}</g>`));

// I  26.6-29.3  hat? cap? cash?
put("sI", svg(pitchBg("#E8D9B4") + [["HAT?", 0], ["CAP?", 1], ["CASH?", 2]].map(([w, i]) => {
  const x = 65 + i * 330;
  return `<g id="pz${i}">${board(x, 480, 240, 560, C.paper, "#D6CAA6")}${tape(x + 60, 466, 120)}<g transform="translate(${x + 120} 740) scale(${i === 0 ? 0.62 : i === 1 ? 0.7 : 0.8})">${[hatP, capP, coinsP][i]("pzp" + i)}</g>${tx(x + 120, 980, 90, w, C.stamp)}</g>`;
}).join("") + `<g id="dsp2" transform="translate(540 1170) rotate(-4)">${stampP("dispS2", "DISPUTED", 560, 140)}</g>`));

// J  29.3-33.1  the newspaper
put("sJ", svg(pitchBg("#E8D9B4").replace(grass(1040), "") +
  `<g id="paperJ" transform="rotate(-3 540 760)">${board(130, 340, 820, 800, "#EDE3C6", "#C9B98F")}${tape(470, 326, 140)}${tw(540, 440, 56, "· A NEWSPAPER · 1858 ·", C.ink)}<rect x="170" y="470" width="740" height="8" fill="${C.ink}"/>
   ${[0, 1, 2].map((i) => `<rect x="170" y="${510 + i * 36}" width="${i === 2 ? 480 : 740}" height="14" fill="#9C9078"/>`).join("")}
   <rect id="hl" x="160" y="650" width="760" height="190" fill="${C.gold}" opacity=".9"/>${tx(540, 790, 150, "???", C.stamp)}
   ${[0, 1, 2, 3].map((i) => `<rect x="170" y="${880 + i * 40}" width="${i === 3 ? 420 : 740}" height="14" fill="#9C9078"/>`).join("")}</g>
   <g id="maybe">${board(150, 1160, 780, 110, C.paper, "#D6CAA6")}${tx(540, 1245, 70, "MAY SAY SOMETHING ELSE", C.stamp)}</g>`));

// K  33.1-35.5  the word is cricket's
put("sK", svg(pitchBg() +
  `<g id="wordK">${board(110, 480, 860, 300, C.paper, "#D6CAA6")}${tape(470, 466, 140)}${tx(540, 690, 190, "HAT-TRICK", C.ink)}</g>
   <g id="ckS" transform="translate(540 930) rotate(-6)">${stampP("ckSt", "CRICKET'S ✔", 620, 150, C.green)}</g><g id="ballK" transform="translate(860 1100)">${ballS("bK", 56)}</g>`));

// L  35.5-38.0  the hat might be a myth
put("sL", svg(pitchBg("#E8D9B4") +
  `<g id="hatL" transform="translate(540 760) scale(1.9)">${hatP("hL")}</g><g id="mythS" transform="translate(540 1090) rotate(-7)">${stampP("mythSt", "MIGHT BE A MYTH", 760, 150)}</g>`));

// M  38.0-40.6  closing question
put("sM", svg(pitchBg() +
  `<g id="qB">${board(120, 380, 840, 380, C.paper, "#D6CAA6")}${tape(470, 366, 140)}${tx(540, 580, 130, "BEST HAT-TRICK", C.ink)}${tx(540, 710, 130, "EVER SEEN?", C.stamp)}</g>
   ${[0, 1, 2].map((i) => `<g transform="translate(${290 + i * 250} 1000) scale(0.62)">${stumpsP("stM" + i)}</g>`).join("")}
   <g id="hatM" transform="translate(540 935) scale(0.75)">${hatP("hM")}</g>`));
