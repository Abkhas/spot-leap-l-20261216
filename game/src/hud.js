// Header HUD + decision row: stake, priced tools, rival race —
// all three settle continuously, on every single tap.
import { SCALE, blindEV, FINDS_PER_BAKERY } from "./data.js";
import { stakeLine } from "./stake.js";
import { raceLine } from "./race.js";
import { toolChips, diagnose } from "./tools.js";

export function header(s) {
  const left = FINDS_PER_BAKERY - s.found.length;
  const dots = Array.from({ length: FINDS_PER_BAKERY }, (_, i) =>
    `<span class="dot ${i < s.found.length ? "on" : ""}"></span>`).join("");
  return `<header>
    <div class="title"><h1>THE SECOND OVEN</h1>
    <p>${s.district || "Flour Lane · bakery 2/24"} · find ${FINDS_PER_BAKERY} changed details before Piotr does</p></div>
    <div class="hud"><div class="found">FOUND ${dots}</div>
    <div class="nums"><b>${left} LEFT</b><b>${s.pts.toLocaleString()} PTS</b>
    <b class="${s.pressure ? "red" : ""}">${s.clock}</b></div>
    <div class="timerbar"><i style="width:${s.pressure ? 18 : 46}%"></i></div></div>
  </header>`;
}

export function decisionRow(s) {
  const left = FINDS_PER_BAKERY - s.found.length;
  const st = stakeLine(s.stake, s.chain);
  const race = raceLine(s.you, s.piotr, s.nextClaim, s.frozen);
  const chips = toolChips(s.used).map(t =>
    `<span class="chip"><b>${t.label}</b><small>${t.effect} [${t.key}]</small></span>`).join("");
  const ev = blindEV(left).toFixed(0);
  return `<section class="decision">
    <div class="box stake"><h2>${st.text}</h2><p>${st.refund} · chain ×${s.chain >= 3 ? "1.5" : "1.0"} (${s.chain} straight)</p>
    <p class="ev">blind tap EV ${ev} pts — ${left} real targets among 180 details, guessing loses</p></div>
    <div class="box tools"><h2>PRICED TOOLS</h2><div class="chips">${chips}</div>
    <p>${diagnose(s.lastMiss)}</p></div>
    <div class="box race"><h2>${race.text}</h2>
    <div class="racebar"><i class="you" style="width:${race.youPct}%"></i><i class="pio" style="width:${race.piotrPct}%"></i></div>
    <p>${race.sub}</p></div>
  </section>
  <footer>${SCALE.bakeries} bakeries in ${SCALE.districts} districts · ${SCALE.changed} changed details vs ${SCALE.decoys} lookalike pastries · ${SCALE.classes} classes · wrong tap −60 pts −5s · finale: name the dawn rival<br>
  <span>click either picture · stake settles on every tap · L lens · D diagnose · F freeze · M manifest</span></footer>`;
}
