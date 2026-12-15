// Four gameplay states for the contact sheet — no poster shots.
export const SHOTS = {
  cover: { found: [1, 2, 3, 4, 5, 6], pts: 1175, clock: "0:52", stake: 60, chain: 3,
    you: 6, piotr: 5, nextClaim: 7, caption: "Six found, eight hiding · the stake settles on your next tap." },
  diagnosis: { found: [1, 2, 3, 4, 5, 6, 7, 8, 9], pts: 1640, clock: "0:41", stake: 60, chain: 2,
    you: 9, piotr: 8, nextClaim: 12, lens: true, theme: "kiln", district: "Kiln Row · bakery 7/24", lastMiss: "label swap",
    caption: "LENS lit the NE quadrant · DIAGNOSE named the class: label swap." },
  pressure: { found: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], pts: 1890, clock: "0:23", stake: 120, chain: 4,
    you: 10, piotr: 11, nextClaim: 3, night: true, pressure: true, theme: "night", district: "Night Market · bakery 18/24",
    caption: "Piotr leads 11–10 · stake doubled to 120 · 23 seconds of oven light left." },
  finale: { found: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], pts: 2610, clock: "0:09", stake: 120, chain: 5,
    you: 13, piotr: 12, nextClaim: 15, finale: true, theme: "harbour", district: "Harbour Crumb · bakery 24/24",
    caption: "One detail left · name the dawn rival: PIOTR the porter, or MIRA the miller?" },
};
