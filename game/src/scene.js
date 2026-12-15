// Painted bakery scene, drawn twice: MASTER (dawn) and TWIN (tonight).
// variant 0 = master, 1 = twin with the 14 changed details applied.
import { DIFFS } from "./data.js";

const loaf = (x, y, s = 1, c = "#e8a856") =>
  `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="17" ry="9" fill="${c}"/><path d="M-10,-4 q4,-4 8,0 M-2,-6 q4,-4 8,0 M6,-4 q4,-4 8,0" stroke="#b9772e" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
const croissant = (x, y) =>
  `<path d="M${x - 13},${y} q13,-13 26,0 q-6,7 -13,7 q-7,0 -13,-7" fill="#d98e3a"/><path d="M${x - 5},${y - 6} v9 M${x + 4},${y - 6} v9" stroke="#a8641f" stroke-width="2"/>`;
const jar = (x, label, c) =>
  `<g><rect x="${x}" y="206" width="34" height="46" rx="6" fill="${c}"/><rect x="${x + 3}" y="200" width="28" height="9" rx="3" fill="#7a4a21"/><rect x="${x + 4}" y="220" width="26" height="17" rx="2" fill="#fff6e3"/><text x="${x + 17}" y="233" font-size="11" font-weight="700" text-anchor="middle" fill="#5b3a17">${label}</text></g>`;

export function scene(variant, found, opts = {}) {
  const t = variant === 1;
  const night = opts.night;
  const THEMES = {
    flour: ["#f7dfae", "#f3cd8b", "FLOUR"],
    kiln: ["#f2c9a0", "#e0a878", "KILN"],
    night: ["#3d3358", "#57497c", "NIGHT"],
    harbour: ["#cfe8dd", "#a8d0bc", "HARBOUR"],
  };
  const theme = THEMES[opts.theme] || THEMES.flour;
  const wall = night ? "#3d3358" : theme[0];
  const wall2 = night ? "#57497c" : theme[1];
  const rings = DIFFS.filter(d => found.includes(d.id)).map(d =>
    `<g><circle cx="${d.x}" cy="${d.y}" r="27" fill="none" stroke="#1e9e62" stroke-width="4.5"/><circle cx="${d.x + 24}" cy="${d.y - 24}" r="11" fill="#1e9e62"/><text x="${d.x + 24}" y="${d.y - 20}" font-size="12" font-weight="800" text-anchor="middle" fill="#fff">${d.id}</text></g>`).join("");
  const flags = ["#c94f42", "#e9b44c", "#3e7d6b", "#e9b44c", t ? "#2a9d8f" : "#e9b44c", "#c94f42", "#3e7d6b"]
    .map((c, i) => `<path d="M${150 + i * 34},70 l15,0 l-7.5,20 z" fill="${c}"/>`).join("");
  return `<svg viewBox="0 0 486 360" preserveAspectRatio="none" width="486" height="360" role="img">
  <defs><linearGradient id="w${variant}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${wall}"/><stop offset="1" stop-color="${wall2}"/></linearGradient>
  <radialGradient id="sun${variant}"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffb35c"/></radialGradient></defs>
  <rect width="486" height="360" fill="url(#w${variant})"/>
  <rect y="318" width="486" height="42" fill="${night ? "#4a3a2c" : "#c98d54"}"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${i * 90},360 l34,-42" stroke="${night ? "#3a2c20" : "#a96f3a"}" stroke-width="3"/>`).join("")}
  <!-- window with sunrise -->
  <g><rect x="356" y="26" width="104" height="86" rx="10" fill="${night ? "#232038" : "#bfe3f2"}" stroke="#8a5a2b" stroke-width="5"/>
  ${night ? `<circle cx="428" cy="52" r="13" fill="#f4ecd8"/><circle cx="380" cy="44" r="2.4" fill="#fff"/><circle cx="402" cy="70" r="2" fill="#fff"/><circle cx="444" cy="84" r="2.2" fill="#fff"/>`
    : `<circle cx="408" cy="96" r="26" fill="url(#sun${variant})"/><path d="M356,96 q26,-18 52,0 q26,-14 52,0 v16 h-104 z" fill="#7fb069"/>`}
  <path d="M408,26 v86 M356,69 h104" stroke="#8a5a2b" stroke-width="4"/></g>
  ${t ? `<g transform="translate(390,102)"><ellipse rx="11" ry="7" fill="#6b8cae"/><circle cx="10" cy="-5" r="5.5" fill="#87aacd"/><path d="M15,-5 l7,2 l-7,3 z" fill="#e9b44c"/><path d="M-10,0 l-11,-6 M-10,2 l-12,2" stroke="#4a6a8a" stroke-width="3" stroke-linecap="round"/><circle cx="11" cy="-6" r="1.6" fill="#122"/></g>` : ""}
  <!-- sign -->
  <g><rect x="148" y="26" width="196" height="46" rx="12" fill="#fff6e3" stroke="#a33b2e" stroke-width="4"/>
  <text x="246" y="59" font-size="31" font-weight="800" letter-spacing="1" text-anchor="middle" fill="#7a2d20" font-family="Georgia,serif">${theme[2]} ${t ? "LANF" : "LANE"}</text></g>
  <path d="M140,66 q106,26 212,0" stroke="#8a5a2b" stroke-width="2.5" fill="none"/>${flags}
  <!-- oven -->
  <g><path d="M26,252 v-96 a48,48 0 0 1 96,0 v96 z" fill="#9c4a2f"/><path d="M26,252 v-96 a48,48 0 0 1 96,0 v96" fill="none" stroke="#6e3018" stroke-width="5"/>
  <path d="M44,238 v-62 a30,30 0 0 1 60,0 v62 z" fill="#2b1a12"/>
  ${t ? `<ellipse cx="74" cy="228" rx="22" ry="7" fill="#4a4a4a"/><path d="M60,220 q4,-12 -2,-20 M82,220 q5,-14 -1,-24" stroke="#9a9a9a" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<path d="M74,238 q-20,-22 -8,-44 q4,10 10,12 q-2,-16 8,-26 q16,20 8,40 q-4,14 -18,18z" fill="#f28c28"/><path d="M74,238 q-10,-12 -4,-26 q8,8 12,2 q8,14 -8,24z" fill="#ffd23f"/>`}
  <rect x="18" y="248" width="112" height="12" rx="4" fill="#6e3018"/>
  ${[0, 1, 2].map(i => `<rect x="${34 + i * 30}" y="262" width="24" height="9" rx="4" fill="#8a5a2b" transform="rotate(${i % 2 ? 6 : -5} ${46 + i * 30} 266)"/>`).join("")}</g>
  <!-- shelves of bread -->
  ${[150, 196].map((y, r) => `<g><rect x="330" y="${y + 12}" width="142" height="7" rx="3" fill="#8a5a2b"/>
    ${[0, 1, 2, 3].map(i => (r === 0 && i === 2 && t) ? "" : loaf(352 + i * 36, y + 4, 0.95, r ? "#eec27a" : "#e8a856")).join("")}
    ${croissant(362, y - 16)}${croissant(436, y - 16)}</g>`).join("")}
  <!-- clock -->
  <g><circle cx="424" cy="96" r="0" fill="none"/><circle cx="70" cy="52" r="24" fill="#fff6e3" stroke="#7a4a21" stroke-width="4"/>
  <path d="M70,52 L70,${t ? 66 : 38} M70,52 L${t ? 82 : 60},${t ? 44 : 60}" stroke="#333" stroke-width="3.5" stroke-linecap="round"/><circle cx="70" cy="52" r="3.5" fill="#a33b2e"/></g>
  <!-- baker -->
  <g><ellipse cx="238" cy="316" rx="46" ry="9" fill="#00000022"/>
  <path d="M204,316 v-74 a34,30 0 0 1 68,0 v74 z" fill="#fdf8ee"/>
  <path d="M204,262 h68 v54 h-68 z" fill="#c94f42"/><path d="M204,262 h68" stroke="#8f2f24" stroke-width="5"/>
  ${t ? `<rect x="252" y="196" width="9" height="26" rx="4" fill="#c0c8d0"/><ellipse cx="256" cy="194" rx="7" ry="9" fill="#dfe6ec"/>` : `<rect x="222" y="282" width="32" height="24" rx="4" fill="#a83a2e"/>`}
  <circle cx="238" cy="176" r="27" fill="#f2b98a"/>
  <path d="M210,168 a28,24 0 0 1 56,0 l0,8 h-56 z" fill="#fff"/>${t ? `<path d="M210,160 h56 v9 h-56 z" fill="#c94f42"/>` : ""}
  <circle cx="228" cy="178" r="3" fill="#333"/><circle cx="248" cy="178" r="3" fill="#333"/>
  <path d="M228,192 q10,8 20,0" stroke="#8a4a2b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="216" cy="188" r="6" fill="#f49b7a" opacity=".7"/><circle cx="260" cy="188" r="6" fill="#f49b7a" opacity=".7"/>
  <path d="M206,238 q-24,14 -34,34 M270,238 q24,14 34,34" stroke="#f2b98a" stroke-width="13" fill="none" stroke-linecap="round"/>
  <rect x="168" y="268" width="140" height="10" rx="5" fill="#8a5a2b"/>${loaf(196, 262, 1.05)}${loaf(238, 260, 1.15, "#eec27a")}${loaf(280, 262, 1.05)}</g>
  <!-- jars + plant + menu -->
  ${jar(96, "JAM", "#c94f42")}${jar(134, t ? "HAM" : "JAM", "#e9b44c")}${jar(172, "EGG", "#7a4a8c")}
  <g><path d="M438,150 h40 l-5,30 h-30 z" fill="#b5651d"/>
  ${[-14, -5, 4, 13].map(dx => `<path d="M458,150 q${dx},-20 ${dx * 1.6},-27" stroke="#3e7d6b" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}
  ${t ? [[446, 126], [460, 118], [472, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ef7aa5"/><circle cx="${x}" cy="${y}" r="2.4" fill="#ffd23f"/>`).join("") : ""}</g>
  <g><rect x="18" y="252" width="68" height="62" rx="6" fill="#274d43"/>
  <text x="27" y="272" font-size="12.5" fill="#eaf5ee" font-weight="700">SOUR 3</text>
  <text x="27" y="290" font-size="12.5" fill="#eaf5ee" font-weight="700">RYE ${t ? 9 : 2}</text>
  <text x="27" y="308" font-size="12.5" fill="#eaf5ee" font-weight="700">BUN1 PIE4</text></g>
  <!-- counter, scale, sack, cat -->
  <rect x="96" y="282" width="300" height="44" rx="8" fill="#a96f3a"/><rect x="96" y="282" width="300" height="10" rx="5" fill="#c98d54"/>
  ${loaf(140, 300, 1.25)}${t ? "" : loaf(196, 302, 1.2, "#eec27a")}${loaf(238, 300, 1.25)}
  <g><rect x="306" y="252" width="34" height="30" rx="5" fill="#5b7a8c"/><circle cx="323" cy="240" r="17" fill="#fff6e3" stroke="#41565f" stroke-width="3.5"/>
  <path d="M323,240 L${t ? 334 : 315},${t ? 230 : 228}" stroke="#c0392b" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M300,222 h46 l-8,12 h-30 z" fill="#8fa8b5"/>${loaf(323, 216, 0.8)}</g>
  <g><path d="M356,326 v-34 a20,16 0 0 1 40,0 v34 z" fill="#e8dcc0" stroke="#b8a67e" stroke-width="3"/>
  <text x="376" y="306" font-size="11" font-weight="800" text-anchor="middle" fill="#7a5a2b">FLOUR</text>
  <text x="376" y="323" font-size="17" font-weight="800" text-anchor="middle" fill="#7a5a2b">${t ? "05" : "50"}</text></g>
  <g transform="translate(416,300)"><ellipse rx="34" ry="19" fill="#e8913a"/><circle cx="30" cy="-13" r="15" fill="#e8913a"/>
  <path d="M20,-25 l-3,-12 l12,7 M38,-26 l4,-12 l8,11" fill="#e8913a"/>
  <circle cx="35" cy="-14" r="2.4" fill="#222"/><path d="M-32,2 q-20,-4 -16,-24" stroke="#e8913a" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${t ? `<path d="M-14,-16 v30 M2,-18 v34 M18,-14 v26" stroke="#b35f14" stroke-width="5"/>` : `<path d="M-6,-17 v32" stroke="#b35f14" stroke-width="5"/>`}
  <path d="M-18,17 v9 M20,17 v9" stroke="#c9741f" stroke-width="7" stroke-linecap="round"/></g>
  <!-- customer silhouettes -->
  <g opacity=".92"><circle cx="464" cy="238" r="13" fill="#4a5a75"/><path d="M448,326 v-58 a16,18 0 0 1 32,0 v58 z" fill="#4a5a75"/>
  <path d="M452,222 a13,10 0 0 1 24,0 z" fill="#33415c"/></g>
  <g opacity=".85"><circle cx="150" cy="120" r="0" fill="none"/></g>
  ${[120, 246, 372].map(x => `<g><path d="M${x},0 v26" stroke="#8a5a2b" stroke-width="3"/><path d="M${x - 17},44 a17,13 0 0 1 34,0 z" fill="#c94f42"/><circle cx="${x}" cy="47" r="5" fill="#ffd23f"/></g>`).join("")}
  ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${18 + i * 58}" y="272" width="50" height="40" rx="6" fill="none" stroke="#00000014" stroke-width="3"/>`).join("")}
  ${opts.lens ? `<rect x="243" y="0" width="243" height="180" fill="#ffe27a" opacity=".28"/><rect x="243" y="0" width="243" height="180" fill="none" stroke="#e9b44c" stroke-width="4" stroke-dasharray="10 7"/><text x="364" y="24" font-size="15" font-weight="800" text-anchor="middle" fill="#7a4a00">LENS · NE QUADRANT</text>` : ""}
  ${rings}
  <g><rect x="12" y="12" width="${t ? 62 : 86}" height="26" rx="13" fill="${t ? "#c0392b" : "#274d43"}"/>
  <text x="${t ? 43 : 55}" y="30" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">${t ? "TWIN" : "MASTER"}</text></g>
  </svg>`;
}
