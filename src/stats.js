import { calc } from "./streak.js";
export function bestHabit(habits, today) {
  let best = null;
  for (const h of habits) {
    let total = 0;
    const counts = new Map();
    for (const d of h.days) counts.set(d, (counts.get(d) || 0) + 1);
    for (const c of counts.values()) total += c * c;
    const s = calc(h.days, today);
    if (!best || s > best.s) best = { name: h.name, s, total };
  }
  return best;
}
