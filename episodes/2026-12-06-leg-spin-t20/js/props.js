// ---------- props (local space, place with at()) ----------
const ballP = (id, r = 40) =>
  `<g id="${id}" class="cut"><circle r="${r}" fill="${C.red}"/><path d="M${-r * 0.7} ${-r * 0.5} Q${-r * 0.2} 0 ${-r * 0.7} ${r * 0.5}" stroke="${C.paper}" stroke-width="${r * 0.09}" fill="none" stroke-dasharray="${r * 0.16} ${r * 0.12}"/><path d="M${r * 0.7} ${-r * 0.5} Q${r * 0.2} 0 ${r * 0.7} ${r * 0.5}" stroke="${C.paper}" stroke-width="${r * 0.09}" fill="none" stroke-dasharray="${r * 0.16} ${r * 0.12}"/></g>`;
const crownP = () =>
  `<g class="cut"><polygon points="-70,0 -70,-70 -35,-30 0,-90 35,-30 70,-70 70,0" fill="${C.gold}"/><rect x="-70" y="0" width="140" height="22" fill="${C.kraftD}"/></g>`;
const snailP = (id, crown) =>
  `<g id="${id}"><g class="cut"><path d="M-230 85 Q-240 20 -150 20 L150 10 Q215 -10 215 40 Q215 85 150 85Z" fill="${C.kraft2}"/>
<path d="M175 20 L160 -70 M205 22 L235 -66" stroke="${C.kraft2}" stroke-width="14" stroke-linecap="round"/><circle cx="160" cy="-74" r="14" fill="${C.ink}"/><circle cx="235" cy="-70" r="14" fill="${C.ink}"/></g>
<g transform="translate(-30 -70)">${ballP(id + "B", 120)}</g>${crown ? `<g id="${id}K" transform="translate(-30 -205)">${crownP()}</g>` : ""}</g>`;
const stumpsP = (x, y, s = 1) =>
  `<g class="cut" transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-60" width="14" height="80" fill="${C.paper}"/><rect x="-7" y="-60" width="14" height="80" fill="${C.paper}"/><rect x="26" y="-60" width="14" height="80" fill="${C.paper}"/></g>`;
// top-down pitch: bowler end y~330, batter end y~1090
const pitchP = () =>
  `<g class="cut"><polygon points="${torn(390, 290, 300, 860, 10, 60)}" fill="${C.kraft}"/></g>
<rect x="390" y="390" width="300" height="10" fill="${C.paper}"/><rect x="390" y="1040" width="300" height="10" fill="${C.paper}"/>${stumpsP(540, 360)}${stumpsP(540, 1110)}`;
const pathDots = (cls, dx, col, y0 = 410, y1 = 1020) => {
  let s = "";
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    s += `<circle class="${cls}" cx="${(540 + dx * u * u * u).toFixed(1)}" cy="${(y0 + u * (y1 - y0)).toFixed(1)}" r="12" fill="${col}"/>`;
  }
  return s;
};
const stampBox = (id, str, col, w, size, tr) =>
  `<g id="${id}" transform="${tr}"><rect x="${-w / 2}" y="${-size * 0.75}" width="${w}" height="${size * 1.1}" rx="10" fill="none" stroke="${col}" stroke-width="14"/>${tx(0, size * 0.05, size, str, col)}</g>`;
