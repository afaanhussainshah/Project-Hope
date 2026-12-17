// ---------- Left-Arm Pacers: scenes ----------
// View: behind the batter, looking down the pitch. Bowler runs in from the far end, the ball swings toward camera.
const PAK = { cap: C.pak, band: "#1F5A24", btn: C.paper, shirt: C.pak, collar: "#1F5A24", skin: "#D9A877", sk2: "#C28F5E", hair: "#1B1B1B", long: 1 };
const AUS1 = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#B0804C", stubble: 1 };
const AUS2 = { cap: "#174D3A", band: "#0F3B2C", btn: C.gold, shirt: C.gold, collar: "#174D3A", hair: "#5A3A22", stubble: 1 };
const NZ = { cap: "#1B1B1B", band: "#000", btn: C.paper, shirt: "#1B1B1B", collar: C.paper, hair: "#5A3A22", beard: 1 };
const GEN = { cap: C.navy, band: "#101A24", btn: C.gold, shirt: C.blue, collar: "#1F3E73", hair: "#3A2616" };

const SX = [470, 540, 610], SY = 1330; // stump base positions
const stage = () => {
  const pitch = "505,690 575,690 975,1440 105,1440";
  return `<rect width="1080" height="1920" fill="${C.sky}"/>${cloud(200, 300, 1.1)}${cloud(870, 230, 0.9)}${crowd(560, 2)}${grass(690)}
<polygon points="${pitch}" transform="translate(0 12)" fill="${C.kraftD}"/><polygon points="${pitch}" fill="${C.kraft2}"/>
<rect x="520" y="702" width="40" height="5" fill="${C.paper}"/><rect x="190" y="1326" width="700" height="9" fill="${C.paper}"/>`;
};
const stumpsSvg = (id) =>
  SX.map((x, i) => `<g id="${id}s${i}" class="cut"><rect x="-17" y="-262" width="34" height="262" rx="7" fill="${C.paper}"/><rect x="-17" y="-262" width="9" height="262" fill="#DDD5C0"/></g>`).join("") +
  [0, 1].map((i) => `<g id="${id}b${i}" class="cut"><rect x="-36" y="-9" width="72" height="18" rx="6" fill="${C.gold}"/></g>`).join("");

// bowler: bust rig + left bowling arm (viewer's right) holding a ball
const bowler = (id, team, held = true) =>
  `<g id="${id}bw"><g class="bob">${guy(id + "g", { ...team, m: "flat", arms: arm(id + "arm", 190, 290, 110, 330, team.shirt, team.skin || "#E9B990", held ? ballP(id + "hb", 46) : "") })}</g></g>`;

const starB = (cls, x, y, r) => star4(cls, x, y, r, C.gold);

// ---------- A  hook: empty crease, bowler far away, big question mark ----------
put("sA", svg(stage() + bowler("hk", GEN) + stumpsSvg("hk") +
  `<g id="hkQ">${board(250, 110, 580, 580, C.kraft, C.kraftD)}${tx(540, 640, 600, "?", C.stamp)}</g>`, C.sky));

// ---------- B  the angle, top-down ----------
(() => {
  const pitchTop = `<polygon points="${torn(380, 110, 320, 1110, 4, 80)}" fill="${C.kraft2}"/>`;
  const stump = (y) => [0, 1, 2].map((i) => `<rect x="${505 + i * 30}" y="${y}" width="16" height="16" fill="${C.paper}"/>`).join("");
  const lines = `<rect x="380" y="200" width="320" height="8" fill="${C.paper}"/><rect x="380" y="1120" width="320" height="8" fill="${C.paper}"/>`;
  const batter = `<g id="bB" class="cut"><circle cx="440" cy="1170" r="36" fill="${C.navy}"/><rect x="448" y="1150" width="14" height="86" rx="6" fill="${C.wood}" transform="rotate(-18 455 1190)"/></g>`;
  const p1 = "M650 170 L505 760", p2 = "M505 760 Q540 900 612 1150";
  put("sB", svg(`<rect width="1080" height="1920" fill="${C.green}"/>
<g class="cut">${pitchTop}</g>${lines}${stump(130)}${stump(1190)}${batter}
<path id="tr1" d="${p1}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${C.gold}" stroke-width="16" fill="none" stroke-linecap="round"/>
<path id="tr2" d="${p2}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${C.stamp}" stroke-width="16" fill="none" stroke-linecap="round"/>
<g id="bRel" class="cut"><circle cx="680" cy="150" r="44" fill="${PAK.cap}"/><rect x="660" y="126" width="40" height="10" fill="${C.paper}"/></g>
<g id="bBall" transform="translate(650 170)">${ballP("bBallP", 30)}</g>
${label("lbIn", 880, 470, "IN", 602, 465)}${label("lbAway", 220, 960, "AWAY", 530, 950)}`, C.green));
})();

// ---------- M1-M5  bowler modules ----------
const MOD = {
  m1: { team: PAK, tag: "1992 FINAL", num: "1", hit: 1,
    pts: [[719, 756, 0.5], [815, 830, 0.6], [845, 975, 0.75], [775, 1110, 0.9], [625, 1215, 1.05], [545, 1245, 1.15]] },
  m2: { team: AUS1, tag: "2013-14 ASHES", num: "2", hit: 2,
    pts: [[719, 756, 0.5], [714, 860, 0.62], [690, 1020, 0.8], [668, 1250, 0.98], [640, 1130, 1.06], [605, 1075, 1.15]] },
  m3: { team: AUS2, tag: "2015 FINAL", num: "3", hit: 1,
    pts: [[719, 756, 0.5], [690, 850, 0.6], [655, 980, 0.75], [620, 1120, 0.95], [575, 1260, 1.1], [545, 1315, 1.15]] },
  m4: { team: NZ, tag: "2015 WORLD CUP", num: "4", hit: 2,
    pts: [[719, 756, 0.5], [650, 850, 0.6], [565, 990, 0.75], [520, 1130, 0.9], [560, 1220, 1.05], [610, 1240, 1.15]] },
  m5: { team: PAK, tag: "2021 T20 WC", num: "5", hit: 0,
    pts: [[719, 756, 0.5], [755, 860, 0.65], [760, 1010, 0.8], [690, 1150, 0.95], [560, 1235, 1.05], [475, 1250, 1.15]] },
};
// Catmull-Rom sample of control points -> n+1 samples
const sample = (pts, n) => {
  const out = [], k = pts.length - 1;
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * k, j = Math.min(Math.floor(u), k - 1), f = u - j;
    const P = (q) => pts[Math.max(0, Math.min(k, q))];
    const r = [0, 1, 2].map((c) => {
      const a = P(j - 1)[c], b = P(j)[c], d = P(j + 1)[c], e = P(j + 2)[c];
      return 0.5 * (2 * b + (-a + d) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (-a + 3 * b - 3 * d + e) * f * f * f);
    });
    out.push(r);
  }
  return out;
};
Object.keys(MOD).forEach((id) => {
  const c = MOD[id];
  c.s = sample(c.pts, 14);
  const d = "M" + c.s.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
  put(id, svg(stage() +
    `<path id="${id}tr" d="${d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="${C.gold}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    bowler(id, c.team) + stumpsSvg(id) +
    `<g id="${id}fb" opacity="0">${ballP(id + "fbb", 36)}</g>` +
    `<g id="${id}tag">${tagChip(60, 110, c.tag)}</g>` +
    `<g id="${id}num">${board(850, 80, 160, 190, C.kraft, C.kraftD)}${tx(930, 225, 150, c.num, C.ink)}</g>` +
    [0, 1, 2].map((i) => starB(id + "fx fx", SX[c.hit] + (i - 1) * 90, 1170 - (i % 2) * 70, 60 + i * 12)).join(""), C.sky));
});

// ---------- P  payoff: three reasons ----------
(() => {
  const crew = [["pA", PAK], ["pB", AUS1], ["pC", AUS2], ["pD", NZ], ["pE", PAK]];
  const busts = crew.map(([id, t], i) => at(150 + i * 195, 330, 0.27, guy(id, { ...t, m: "grin" }))).join("");
  const card = (id, y, n, ic) => `<g id="${id}">${board(130, y, 820, 190, C.kraft, C.kraftD)}${tx(260, y + 150, 150, n, C.ink)}<g id="${id}k" transform="translate(790 ${y + 95})"><path d="M-70 0 L-25 48 L75 -55" stroke="${C.pitchD}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${ic}</g>`;
  const arrowIn = `<path d="M420 ${540 + 95} L600 ${540 + 95}" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><polygon points="640,635 590,605 590,665" fill="${C.ink}"/>`;
  const curve = `<path d="M420 ${810 + 140} Q520 ${810 + 20} 600 ${810 + 120} T680 ${810 + 80}" stroke="${C.ink}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  const glove = `<circle cx="540" cy="${1080 + 95}" r="46" fill="${C.ink}"/><circle cx="660" cy="${1080 + 95}" r="30" fill="none" stroke="${C.ink}" stroke-width="12" stroke-dasharray="12 12"/>`;
  put("sP", svg(`<rect width="1080" height="1920" fill="${C.green}"/>${busts}${card("cd1", 540, "1", arrowIn)}${card("cd2", 810, "2", curve)}${card("cd3", 1080, "3", glove)}`, C.green));
})();

// ---------- Z  close: back to the empty crease (loops into the hook) ----------
put("sZ", svg(stage() + bowler("zk", GEN) + stumpsSvg("zk") + `<g transform="translate(540 400)"><g id="zkS">${stampP("zkSt", "LETHAL", 760, 230)}</g></g>`, C.sky));
