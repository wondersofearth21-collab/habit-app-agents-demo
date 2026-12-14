// days: array of "YYYY-MM-DD" strings when the habit was done
export function calc(days, today) {
  const set = new Set(days);
  let n = 0; let d = new Date(today);
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n + 1;
}
