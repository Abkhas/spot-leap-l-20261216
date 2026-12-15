// Continuous stake: chosen before EVERY tap, settled on that tap.
// Hit pays stake back + equal profit; miss forfeits the stake at once.
import { ECONOMY } from "./data.js";
export function stakeLine(stake, chain) {
  const mult = chain >= ECONOMY.chainAt ? ECONOMY.chainMult : 1;
  const hit = Math.round((ECONOMY.findPay + stake) * mult);
  return {
    hit, miss: ECONOMY.wrongPts - stake,
    text: `STAKE ${stake} ON NEXT FIND → +${hit} if right · ${ECONOMY.wrongPts - stake} and ${ECONOMY.wrongSecs}s if wrong`,
    refund: `stake refunded +${stake} profit on a hit, forfeited on a miss`,
  };
}
export function settle(stake, chain, correct) {
  const l = stakeLine(stake, chain);
  return correct ? l.hit : l.miss;
}
