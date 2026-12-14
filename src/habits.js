export function addHabit(habits, name) {
  if (!name.trim()) return habits;
  return [...habits, { name, days: [] }];
}
