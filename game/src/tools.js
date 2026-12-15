// Priced tools, bought mid-hunt from points already earned.
import { TOOLS } from "./data.js";
export function toolChips(used = {}) {
  return TOOLS.map(t => {
    const left = t.charges - (used[t.name] || 0);
    return { ...t, left, label: `${t.name} ${t.price === 0 ? "FREE" : t.price} · ${left > 90 ? "∞" : "×" + left}` };
  });
}
export function diagnose(lastMissClass) {
  return lastMissClass
    ? `WHY YOU MISSED: it was a ${lastMissClass}, not a shape change — FIX: read every word and number first`
    : "DIAGNOSE is free: after a miss it names the class you overlooked";
}
