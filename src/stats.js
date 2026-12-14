import { calc } from "./streak.js";
export function bestHabit(habits, today) {
  let best = null;
  for (const h of habits) {
    let total = 0;
    for (const a of h.days) for (const b of h.days) if (a === b) total++;
    const s = calc(h.days, today);
    if (!best || s > best.s) best = { name: h.name, s, total };
  }
  return best;
}
