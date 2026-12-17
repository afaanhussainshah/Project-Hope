// ---------- cast (generic papercut figures, recognised by kit + caption only) ----------
const SKIN = { skin: "#C98F62", sk2: "#B27A4F" };
const stache = (c) => `<path d="M-74 98 Q-34 70 0 86 Q34 70 74 98 Q40 112 0 100 Q-40 112 -74 98Z" fill="${c}"/>`;
const curls = (c) => [-120, -70, -20, 30, 80, 125].map((x, i) => `<circle cx="${x}" cy="${-218 + (i % 2) * 22}" r="46" fill="${c}"/>`).join("");
const GAM = { ...SKIN, cap: "#3A3430", band: "#3A3430", btn: "#3A3430", shirt: C.navy, collar: "#F28C28", hair: "#3A3430", stubble: 1 };
const KOH = { ...SKIN, cap: C.navy, band: "#14202B", btn: C.gold, shirt: C.blue, collar: "#1F3E73", hair: "#1B1B1B", beard: 1 };
const GAV = { ...SKIN, cap: "#7A1F2B", band: "#5A1520", btn: "#7A1F2B", shirt: C.paper, hair: "#2A1A10", extra: stache("#2A1A10") };
const KAP = { ...SKIN, cap: "#1E140C", band: "#1E140C", btn: "#1E140C", shirt: C.paper, hair: "#1E140C", extra: curls("#1E140C") + stache("#1E140C") };

// ---------- props ----------
const pressBg = () => {
  let tiles = "";
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) tiles += `<rect x="${40 + c * 260}" y="${180 + r * 210}" width="220" height="170" rx="10" fill="${(r + c) % 2 ? "#26405A" : "#2D4A66"}"/>`;
  return `<rect width="1080" height="1920" fill="#22384E"/>${tiles}`;
};
const desk = () => `<g class="cut"><rect x="0" y="1180" width="1080" height="740" fill="${C.wood}"/><rect x="0" y="1180" width="1080" height="30" fill="#6E4626"/></g>` +
  [420, 540, 660].map((x, i) => `<g class="cut"><rect x="${x - 8}" y="1150" width="16" height="60" fill="#2B2B2B"/><ellipse cx="${x}" cy="1140" rx="34" ry="46" fill="${[C.stamp, "#2B2B2B", C.gold][i]}"/></g>`).join("");
// framed portrait with a kraft bag over it; inner is drawn in local space centred on (0,0)
const portrait = (id, x, y, w, h, inner, bagId) =>
  `<g id="${id}" transform="translate(${x} ${y})"><g class="cut"><rect x="${-w / 2 - 22}" y="${-h / 2 - 22}" width="${w + 44}" height="${h + 44}" fill="${C.gold}"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#BFD9E6"/></g>
<clipPath id="${id}c"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id}c)">${inner}</g>
${bagId ? `<g id="${bagId}"><g class="cut"><polygon points="${torn(-w / 2 - 34, -h / 2 - 40, w + 68, h + 76, 14, 40)}" fill="${C.kraft}"/></g>${tx(0, h * 0.18, h * 0.5, "?", C.ink)}</g>` : ""}</g>`;
const face3 = (pid, o, s = 0.5) => at(0, 46, s, guy(pid, o));
const wall = (p, bags, y = 620) => {
  const ws = [[256, KOH, "KOHLI"], [540, GAV, "GAVASKAR"], [824, KAP, "KAPIL"]];
  return ws.map(([x, o, nm], i) => portrait(`${p}F${i}`, x, y, 220, 280, face3(`${p}P${i}`, o) , bags[i] ? `${p}B${i}` : "") +
    `<g id="${p}N${i}">${tagChip(x - (nm.length * 22 + 36) / 2, y + 180, nm)}</g>`).join("");
};
const scoreCard = (id, x, y, place, year, res, col) =>
  `<g transform="translate(${x} ${y})"><g id="${id}"><g transform="translate(-190 -120)">${board(0, 0, 380, 240, C.paper, "#CFC5AA")}${tape(125, -18, 130)}${tw(190, 70, 40, place, C.ink)}${tw(190, 116, 34, year, "#6A6A6A")}${tx(190, 210, 84, res, col)}</g></g></g>`;
const tvFrame = (inner, tag) => `<rect width="1080" height="1920" fill="#16212B"/><g class="cut"><rect x="50" y="250" width="980" height="1000" rx="40" fill="#2B2B2B"/></g><clipPath id="scr${tag}"><rect x="90" y="290" width="900" height="920" rx="14"/></clipPath><g clip-path="url(#scr${tag})">${inner}</g>
<g><rect x="120" y="320" width="200" height="76" rx="8" fill="${C.stamp}"/><circle cx="156" cy="358" r="12" fill="${C.paper}"/>${tx(240, 382, 54, "LIVE", C.paper)}</g>`;
const bat = (id) => `<g id="${id}"><g class="cut"><rect x="-12" y="-120" width="24" height="120" rx="8" fill="#3A2616"/><path d="M-38 -120 L38 -120 L34 -470 Q0 -490 -34 -470Z" fill="#E8D2A0"/><rect x="-30" y="-430" width="60" height="16" fill="${C.stamp}"/></g></g>`;
const legs = (col) => `<g class="legL"><rect x="-120" y="400" width="90" height="230" rx="30" fill="${col}"/></g><g class="legR"><rect x="30" y="400" width="90" height="230" rx="30" fill="${col}"/></g>`;
const ticket = (id, x, y, word, fill) => `<g id="${id}" transform="translate(${x} ${y})"><g class="cut"><polygon points="${torn(-200, -120, 400, 240, 12, 40)}" fill="${fill}"/></g><circle cx="-200" cy="0" r="30" fill="#22384E"/><circle cx="200" cy="0" r="30" fill="#22384E"/>${tx(0, 40, 120, word, C.ink)}</g>`;

// ---------- scenes ----------
// A 0-6.15 hook: Gambhir at the presser, three bagged portraits behind
put("sA", svg(pressBg() + wall("a", [1, 1, 1], 440) + at(540, 920, 0.95, guy("gamA", { ...GAM, m: "smirk" })) + desk(), "#22384E"));

// B 6.15-9.38 presser clip on TV
put("sB", svg(tvFrame(pressBg() + at(540, 900, 1.05, guy("gamB", { ...GAM, m: "talk" })) + desk(), "B") +
  tagChip(110, 1180, "PRESSER · 1 DEC 2026") +
  `<g id="chE">${tagChip(110, 430, "ENGLAND · DRAWN", C.gold)}</g><g id="chN">${tagChip(570, 430, "NZ · DRAWN", C.gold)}</g>`, "#16212B"));

// W1 9.38-12.25 the wall; Kohli unbagged + SO-CALLED
put("sW1", svg(pressBg() + tagChip(206, 300, "HE NAMED NO ONE. WE CHECKED.") + wall("w", [1, 1, 1]) +
  `<g id="soK" transform="translate(256 560) rotate(-12)">${stampP("sk", "SO-CALLED", 300, 90)}</g>`, "#22384E"));

// E 12.25-16.55 Kohli + two losses
put("sE", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${crowd(640, 4)}${grass(940)}` +
  scoreCard("cK1", 265, 420, "NEW ZEALAND", "2020", "LOST 0-2", C.stamp) + scoreCard("cK2", 755, 420, "ENGLAND", "2018", "LOST 1-4", C.stamp) +
  at(540, 1020, 1.05, guy("kohE", { ...KOH, m: "smirk" })), "#BFD9E6"));

// W2 17.95-19.55 the wall again: Gavaskar unbagged
put("sW2", svg(pressBg() + wall("v", [0, 1, 1]) +
  `<g transform="translate(256 560) rotate(-12)">${stampP("sk0", "SO-CALLED", 300, 90)}</g>` +
  `<g id="soG" transform="translate(540 560) rotate(8)">${stampP("sg", "SO-CALLED", 300, 90)}</g>`, "#22384E"));

// G 19.55-24.08 Gavaskar + two losses
put("sG", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${crowd(640, 4)}${grass(940)}` +
  scoreCard("cG1", 265, 420, "NEW ZEALAND", "1981", "LOST 0-1", C.stamp) + scoreCard("cG2", 755, 420, "ENGLAND", "1982", "LOST 0-1", C.stamp) +
  at(540, 1090, 0.88, guy("gavG", { ...GAV, m: "flat" })), "#BFD9E6"));

// W3 25.50-27.00 the wall: Kapil unbagged, the stamp bounces off
put("sW3", svg(pressBg() + wall("u", [0, 0, 1]) +
  `<g transform="translate(256 560) rotate(-12)">${stampP("sk1", "SO-CALLED", 300, 90)}</g><g transform="translate(540 560) rotate(8)">${stampP("sg1", "SO-CALLED", 300, 90)}</g>` +
  `<g id="soX" transform="translate(824 560)"><g id="soXi">${stampP("sx", "SO-CALLED", 300, 90)}</g></g>`, "#22384E"));

// H 27.00-29.35 Kapil: went to England... and won
put("sH", svg(`<rect width="1080" height="1920" fill="${C.kraft2}"/>${rays("raysH", 540, 900, 24, "#CF9368")}` +
  scoreCard("cP", 540, 420, "ENGLAND", "1986", "WON 2-0", C.green) +
  `<g id="wonS" transform="translate(760 560) rotate(-10)">${stampP("ws", "WON", 260, 110, C.green)}</g>` +
  at(540, 1030, 1.05, guy("kapH", { ...KAP, m: "flat" })), C.kraft2));

// I 29.35-30.80 "So you've got to give it to them" on TV, Kapil sticker turns
put("sI", svg(tvFrame(pressBg() + at(540, 900, 1.05, guy("gamI", { ...GAM, m: "talk" })) + desk(), "I") +
  `<g id="kapSt">${portrait("kS", 800, 1150, 220, 260, at(0, 46, 0.48, guy("kapI", { ...KAP, m: "flat" })), "")}</g>`, "#16212B"));

// J 32.90-36.00 brave or bitter (loops to frame 1)
put("sJ", svg(pressBg() + ticket("tB", 290, 460, "BRAVE", C.gold) + ticket("tT", 790, 460, "BITTER", "#CFE36A") +
  at(540, 920, 0.95, guy("gamJ", { ...GAM, m: "flat" })) + desk(), "#22384E"));

// ---------- gags (held 1.4-2.1s so they read) ----------
// g1 Kohli roars... and the two LOST cards bonk him
put("g1", svg(`<rect width="1080" height="1920" fill="${C.stamp}"/>${rays("raysg1", 540, 900, 24, "#A8101B")}` +
  at(540, 1000, 1.45, guy("kohG", { ...KOH, m: "wide" })) +
  scoreCard("bk1", 380, -300, "NEW ZEALAND", "2020", "LOST 0-2", C.stamp) + scoreCard("bk2", 700, -300, "ENGLAND", "2018", "LOST 1-4", C.stamp) +
  `<g id="bonk">${star4("bst", 330, 560, 50, C.gold)}${star4("bst", 760, 520, 40, C.gold)}${star4("bst", 560, 470, 34, C.paper)}</g>`, C.stamp));

// g2 Gavaskar in the commentary box quietly sinks out of shot
put("g2", svg(`<rect width="1080" height="1920" fill="#1C2B3A"/><rect x="90" y="300" width="900" height="1000" fill="${C.wood}" class="cut"/><rect x="140" y="350" width="800" height="900" fill="#22384A"/><rect x="140" y="350" width="800" height="400" fill="#7FA3B5"/><polygon points="140,750 140,640 340,600 540,660 740,590 940,660 940,750" fill="${C.pitch}"/>
<clipPath id="boxc"><rect x="140" y="350" width="800" height="860"/></clipPath><g clip-path="url(#boxc)"><g id="gavSink">${at(540, 900, 0.9, guy("gavB", { ...GAV, m: "flat",
  extra: GAV.extra + `<path d="M-156 -80 Q0 -330 156 -80" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="-160" cy="20" rx="30" ry="52" fill="${C.ink}"/><ellipse cx="160" cy="20" rx="30" ry="52" fill="${C.ink}"/>` }))}</g></g>
<rect x="60" y="1150" width="960" height="170" fill="${C.kraft}" class="cut"/><rect x="60" y="1150" width="960" height="22" fill="${C.kraftD}"/>
<g id="brb">${tagChip(250, 1210, "COMMENTARY RESUMES SHORTLY")}</g>`, "#1C2B3A"));

// g3 the chase: Kapil with a bat, Gambhir legging it
put("g3", svg(`<rect width="1080" height="1920" fill="#BFD9E6"/>${cloud(200, 330, 0.9)}${cloud(850, 420, 0.7)}${crowd(640, 4)}${grass(960)}
<g id="runG">${at(0, 980, 0.72, guy("gamR", { ...GAM, m: "wide", body: legs(C.navy) }))}</g>
<g id="runK">${at(0, 980, 0.72, guy("kapR", { ...KAP, m: "frown", body: legs(C.paper),
  arms: arm("kArm", 175, 290, 120, -200, "#E7DFC9", "#C98F62", bat("kBat")) }))}</g>
${[0, 1, 2, 3, 4, 5].map((i) => `<circle class="puff" cx="0" cy="1420" r="${40 + (i % 3) * 14}" fill="#E8E2CF" opacity="0"/>`).join("")}
<g id="genB">${bubble("gb", 90, 300, 900, 250, ["IT WAS A GENERAL", "COMMENT!"], "left")}</g>`, "#BFD9E6"));
