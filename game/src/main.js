// Playable loop: stake -> tap either panel -> settle at once ->
// Piotr's claim clock keeps running between taps.
import { DIFFS } from "./data.js";
import { scene } from "./scene.js";
import { header, decisionRow } from "./hud.js";
import { SHOTS } from "./shots.js";
import { settle } from "./stake.js";

const q = new URLSearchParams(location.search);
const shotName = q.get("shot") || "cover";
const state = structuredClone(SHOTS[shotName] || SHOTS.cover);
const app = document.getElementById("app");

function render() {
  app.innerHTML = `${header(state)}
    <div class="panels">
      <div class="panel ${state.pressure ? "pressure" : ""}" data-panel="0">${scene(0, state.found, state)}</div>
      <div class="panel ${state.pressure ? "pressure" : ""}" data-panel="1">${scene(1, state.found, state)}</div>
    </div>
    <p class="caption">${state.caption}</p>
    ${decisionRow(state)}`;
  app.querySelectorAll(".panel").forEach(p => p.addEventListener("click", onTap));
}

function onTap(e) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) * 486 / r.width;
  const y = (e.clientY - r.top) * 360 / r.height;
  const hit = DIFFS.find(d => !state.found.includes(d.id) && Math.hypot(d.x - x, d.y - y) < 30);
  if (hit) {
    state.found.push(hit.id); state.you++; state.chain++;
    state.pts += settle(state.stake, state.chain, true);
    state.caption = `Found: ${hit.note}. Stake settled, chain ${state.chain}.`;
  } else {
    state.chain = 0; state.pts += settle(state.stake, 0, false);
    state.lastMiss = "label swap";
    state.caption = "Wrong tap: stake forfeited, −5s. DIAGNOSE: check words and numbers first.";
  }
  render();
}

// Piotr claims on his own clock while you think.
if (!q.has("shot")) setInterval(() => {
  if (state.frozen) return;
  if (--state.nextClaim <= 0) { state.piotr++; state.nextClaim = 18; }
  render();
}, 1000);

render();

// Keyboard: 1/2/3 set the stake for the next tap; L/D/F/M buy tools
// from points already earned. Tools settle immediately, like stakes.
const TOOL_KEYS = { l: "LENS", d: "DIAGNOSE", f: "FREEZE", m: "MANIFEST" };
const TOOL_PRICE = { LENS: 40, DIAGNOSE: 0, FREEZE: 70, MANIFEST: 55 };
addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if (["1", "2", "3"].includes(k)) {
    state.stake = [0, 60, 120][Number(k) - 1];
    state.caption = `Stake set to ${state.stake} for the next tap.`;
  } else if (TOOL_KEYS[k]) {
    const name = TOOL_KEYS[k];
    state.used = state.used || {};
    if (state.pts < TOOL_PRICE[name]) {
      state.caption = `${name} costs ${TOOL_PRICE[name]} — not enough points yet.`;
    } else {
      state.pts -= TOOL_PRICE[name];
      state.used[name] = (state.used[name] || 0) + 1;
      if (name === "LENS") state.lens = true;
      if (name === "FREEZE") state.frozen = true;
      if (name === "DIAGNOSE") state.lastMiss = state.lastMiss || "label swap";
      if (name === "MANIFEST") {
        const hidden = DIFFS.filter(d => !state.found.includes(d.id)).map(d => d.cls);
        state.caption = `MANIFEST: still hidden — ${hidden.join(", ")}.`;
      } else {
        state.caption = `${name} bought for ${TOOL_PRICE[name]} pts.`;
      }
    }
  } else return;
  render();
});
