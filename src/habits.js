export function addHabit(habits, name) {
  if (!name.trim()) return habits;
  return [...habits, { name, days: [] }];
}

// Check or uncheck a day: adds it if missing, removes it if present.
export function toggleDay(habit, day) {
  const days = habit.days.includes(day) ? habit.days.filter(d => d !== day) : [...habit.days, day];
  return { ...habit, days };
}

const KEY = "habits";
// storage is anything with getItem/setItem (localStorage in the browser).
export function loadHabits(storage, fallback) {
  try {
    const saved = JSON.parse(storage.getItem(KEY));
    if (Array.isArray(saved) && saved.every(h => typeof h?.name === "string" && Array.isArray(h.days))) return saved;
  } catch {}
  return fallback();
}
export function saveHabits(storage, habits) {
  try { storage.setItem(KEY, JSON.stringify(habits)); } catch {}
}
