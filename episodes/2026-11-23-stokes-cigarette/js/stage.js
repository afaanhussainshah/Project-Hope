// ---------- stage: vibrant flat backdrops + small crowd puppets (flat colour only) ----------
let _bn = 0;
const burst = (c1, c2, cx, cy, n = 22) => `<rect width="1080" height="1920" fill="${c1}"/>${rays("rb" + _bn++, cx, cy, n, c2)}`;
const hillsBg = (y, c1, c2) =>
  `<polygon points="0,${y} 220,${y - 150} 460,${y - 40} 700,${y - 190} 1080,${y - 30} 1080,1920 0,1920" fill="${c2}"/><polygon points="0,${y + 90} 300,${y - 20} 620,${y + 60} 1080,${y - 40} 1080,1920 0,1920" fill="${c1}"/>`;
const flood = (x, y) =>
  `<g class="cut"><rect x="${x - 10}" y="${y}" width="20" height="520" fill="#6B7780"/><rect x="${x - 70}" y="${y - 110}" width="140" height="120" fill="#4A5560"/>${[0, 1, 2].map((i) => [0, 1].map((j) => `<circle cx="${x - 38 + i * 38}" cy="${y - 76 + j * 52}" r="14" fill="${C.paper}"/>`).join("")).join("")}</g>`;
const redTag = (id, x, y, str, r = -3) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><g id="${id}"><g class="cut"><rect width="${str.length * 27 + 56}" height="76" fill="${C.stamp}"/></g>${tx(28, 56, 50, str, C.paper, "start")}</g></g>`;

// small puppet: head, cap, torso, raised or lowered arms, optional flag. Origin = head centre area.
function mini(id, o = {}) {
  const cap = o.cap || C.navy, shirt = o.shirt || C.paper, skin = o.skin || "#E9B990", up = o.up !== false;
  const arm = (s) => `<path d="M${s * 26} 24 L${s * 52} ${up ? -34 : 50}" stroke="${shirt}" stroke-width="15" stroke-linecap="round"/><circle cx="${s * 52}" cy="${up ? -38 : 54}" r="9" fill="${skin}"/>`;
  const flag = o.flag ? `<line x1="52" y1="-36" x2="52" y2="-136" stroke="${C.ink}" stroke-width="5"/><polygon points="52,-136 118,-116 52,-96" fill="${o.flag}"/>` : "";
  const mouth = o.sad ? `<path d="M-10 14 Q0 4 10 14" stroke="#7A2E22" stroke-width="5" fill="none"/>` : `<path d="M-10 6 Q0 20 10 6" stroke="#7A2E22" stroke-width="5" fill="none"/>`;
  return `<g ${id ? `id="${id}" ` : ""}class="mini"><g class="mb">${flag}${arm(-1)}${arm(1)}<path d="M-30 84 Q-32 26 -12 16 H12 Q32 26 30 84Z" fill="${shirt}"/><circle cy="-14" r="32" fill="${skin}"/><path d="M-33 -18 Q-33 -58 0 -58 Q33 -58 33 -18Z" fill="${cap}"/><rect x="-26" y="-22" width="64" height="9" rx="4" fill="${cap}"/><circle cx="-11" cy="-10" r="4.5" fill="${C.ink}"/><circle cx="11" cy="-10" r="4.5" fill="${C.ink}"/>${mouth}</g></g>`;
}
const SKINS = ["#E9B990", "#C98F62", "#8A5A3C", "#D9A877"];
const TEAM = { eng: [C.navy, "#EFE8D6"], wi: ["#7B1E3A", "#7B1E3A"], pak: [C.pak, C.pak], nz: ["#1B1B1B", "#1B1B1B"], mix: [C.gold, C.blue] };
// a row of minis across the frame
const mcrowd = (y, n, s, kinds, o = {}) => {
  let h = "";
  for (let i = 0; i < n; i++) {
    const k = TEAM[kinds[i % kinds.length]];
    h += at(60 + (960 / (n - 1)) * i, y + (i % 2 ? 40 : 0), s, mini("", { cap: k[0], shirt: k[1], skin: SKINS[i % 4], flag: o.flag && i % 3 === 0 ? k[0] : null, up: o.up !== false, sad: o.sad }));
  }
  return h;
};
const minAt = (x, y, s, id, o) => at(x, y, s, mini(id, o));
// big arms-up pair for celebrating heroes
const armsUp = (id, shirt, skin) => arm(id + "L", -200, 300, -70, -260, shirt, skin) + arm(id + "R", 200, 300, 70, -260, shirt, skin);
const confetti = (n = 26) => {
  const cols = [C.gold, C.stamp, C.paper, C.blue, C.pitch];
  let s = "";
  for (let i = 0; i < n; i++) s += `<rect class="cf" x="${60 + rnd() * 960}" y="${-60 - rnd() * 200}" width="${16 + rnd() * 16}" height="${10 + rnd() * 12}" fill="${cols[i % 5]}" transform="rotate(${Math.floor(rnd() * 90)})"/>`;
  return s;
};
const zzz = (x, y) => tx(x, y, 70, "Z", C.paper, "middle", 'class="zz"') + tx(x + 44, y - 50, 52, "Z", C.paper, "middle", 'class="zz"');
