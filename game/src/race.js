// Rival race: Piotr claims one detail every 18s unless frozen.
// The race bar moves on every find, not at round boundaries.
import { ECONOMY } from "./data.js";
export function raceLine(you, piotr, nextClaimSecs, frozen) {
  return {
    text: `YOU ${you} — PIOTR ${piotr}`,
    sub: frozen ? "FREEZE active · Piotr stopped 20s"
      : `Piotr claims a lie in 0:${String(nextClaimSecs).padStart(2, "0")} · every ${ECONOMY.rivalClaimSecs}s`,
    youPct: Math.round(100 * you / 14), piotrPct: Math.round(100 * piotr / 14),
  };
}
