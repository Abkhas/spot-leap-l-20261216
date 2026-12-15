// THE SECOND OVEN — data tables. Every count on the sheet is computed
// from these tables, never typed by hand into the HUD.
export const DISTRICTS = ["Flour Lane", "Kiln Row", "Saffron Steps", "Harbour Crumb", "Night Market", "Cathedral Close"];
export const BAKERIES_PER_DISTRICT = 4;
export const FINDS_PER_BAKERY = 14;
export const DECOYS_PER_BAKERY = 10;
export const DETAILS_PER_PANEL = 180; // clickable details drawn per panel

export const BAKERIES = DISTRICTS.flatMap((d, di) =>
  Array.from({ length: BAKERIES_PER_DISTRICT }, (_, i) => ({
    name: `${d} No.${i + 1}`, district: d, dawn: di === 0 && i === 1,
  })));

export const DIFF_CLASSES = [
  "label swap", "sign letter", "flame out", "hat stripe", "needle swing",
  "cat stripes", "clock hands", "bunting colour", "menu price", "sack number",
  "window bird", "loaf missing", "plant flowers", "apron pocket",
];

// The 14 changed details in the cover bakery, panel-local coordinates.
export const DIFFS = [
  { id: 1, cls: "sign letter", x: 246, y: 48, note: "the sign reads FLOUR LANF, not LANE" },
  { id: 2, cls: "flame out", x: 74, y: 196, note: "the oven flame is out in the twin" },
  { id: 3, cls: "hat stripe", x: 238, y: 160, note: "a red stripe appeared on the baker's hat" },
  { id: 4, cls:  "cat stripes", x: 416, y: 300, note: "the cat gained two stripes" },
  { id: 5, cls: "needle swing", x: 323, y: 238, note: "the scale needle swung to 2 kg" },
  { id: 6, cls: "label swap", x: 151, y: 228, note: "the middle jar label changed from JAM to HAM" },
  { id: 7, cls: "loaf missing", x: 196, y: 300, note: "one scored loaf vanished from the counter" },
  { id: 8, cls: "clock hands", x: 70, y: 52, note: "the wall clock jumped from 5:55 to 6:40" },
  { id: 9, cls: "bunting colour", x: 293, y: 80, note: "one bunting flag turned from gold to teal" },
  { id: 10, cls: "menu price", x: 52, y: 262, note: "rye on the menu board rose from 2 to 9" },
  { id: 11, cls: "sack number", x: 376, y: 306, note: "the flour sack reads 05, not 50" },
  { id: 12, cls: "window bird", x: 390, y: 102, note: "a sparrow landed on the window sill" },
  { id: 13, cls: "plant flowers", x: 458, y: 132, note: "the herb pot flowered pink overnight" },
  { id: 14, cls: "apron pocket", x: 256, y: 205, note: "a spoon appeared in the apron pocket" },
];

export const TOOLS = [
  { key: "L", name: "LENS", price: 40, charges: 3, effect: "lights one quadrant" },
  { key: "D", name: "DIAGNOSE", price: 0, charges: 99, effect: "names the class you missed" },
  { key: "F", name: "FREEZE", price: 70, charges: 2, effect: "stops Piotr 20s" },
  { key: "M", name: "MANIFEST", price: 55, charges: 2, effect: "lists classes still hidden" },
];

export const ECONOMY = {
  findPay: 120, wrongPts: -60, wrongSecs: -5,
  stakeOptions: [0, 60, 120], stakePayMultiple: 2, // hit: stake back + stake profit
  chainAt: 3, chainMult: 1.5, rivalClaimSecs: 18,
};

// Exact blind-tap EV at cover state: 8 real targets among 180 details.
export function blindEV(left) {
  const p = left / DETAILS_PER_PANEL;
  return p * ECONOMY.findPay + (1 - p) * ECONOMY.wrongPts;
}

export const SCALE = {
  bakeries: BAKERIES.length,
  districts: DISTRICTS.length,
  changed: BAKERIES.length * FINDS_PER_BAKERY,
  decoys: BAKERIES.length * DECOYS_PER_BAKERY,
  classes: DIFF_CLASSES.length,
};

// Deterministic per-bakery generation: every one of the 24 bakeries
// gets its own 14 changed details (one per class, shuffled by seed)
// and 10 lookalike decoy pastries that never change. The cover
// bakery (Flour Lane No.2) uses the hand-placed DIFFS above.
function seeded(seed) {
  let s = seed * 2654435761 % 4294967296;
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
}
export function bakeryPlan(index) {
  const rnd = seeded(index + 7);
  const classes = [...DIFF_CLASSES];
  for (let i = classes.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [classes[i], classes[j]] = [classes[j], classes[i]];
  }
  const anchor = DIFFS.map(d => ({ x: d.x, y: d.y }));
  const diffs = classes.map((cls, i) => ({
    id: i + 1, cls,
    x: anchor[i].x + Math.round((rnd() - 0.5) * 24),
    y: anchor[i].y + Math.round((rnd() - 0.5) * 18),
  }));
  const decoys = Array.from({ length: DECOYS_PER_BAKERY }, (_, i) => ({
    id: i + 1, kind: ["loaf", "croissant", "bun", "tart", "roll"][i % 5],
    x: 40 + Math.round(rnd() * 400), y: 90 + Math.round(rnd() * 220),
  }));
  return { bakery: BAKERIES[index], diffs, decoys,
    changed: diffs.length, decoyCount: decoys.length };
}
export const CAMPAIGN = BAKERIES.map((_, i) => bakeryPlan(i));
export const CAMPAIGN_TOTALS = {
  changed: CAMPAIGN.reduce((a, b) => a + b.changed, 0),
  decoys: CAMPAIGN.reduce((a, b) => a + b.decoyCount, 0),
};
