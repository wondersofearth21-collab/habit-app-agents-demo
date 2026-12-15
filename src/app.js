import { calc } from "./streak.js";
import { bestHabit } from "./stats.js";
import { addHabit, toggleDay, loadHabits, saveHabits } from "./habits.js";
const today = "2026-12-14";
function seed() {
  const names = ["Drink water", "Read 20 pages", "Walk 8,000 steps", "No phone after 10pm", "Stretch"];
  return names.map((name, i) => ({ name, days: Array.from({ length: 1200 }, (_, k) => {
    const d = new Date(today); d.setDate(d.getDate() - (k % (3 + i))); return d.toISOString().slice(0, 10); }) }));
}
let habits = loadHabits(localStorage, seed);

const CHECK = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

// The last seven ISO dates ending today, oldest first (same date arithmetic as calc).
function lastWeek() {
  const out = []; const d = new Date(today);
  for (let i = 0; i < 7; i++) { out.unshift(d.toISOString().slice(0, 10)); d.setDate(d.getDate() - 1); }
  return out;
}
const dayLetter = iso => new Date(iso + "T00:00:00Z").toLocaleDateString("en", { weekday: "narrow", timeZone: "UTC" });
const dayName = iso => new Date(iso + "T00:00:00Z").toLocaleDateString("en", { weekday: "long", timeZone: "UTC" });
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function render() {
  const list = document.getElementById("list"); list.innerHTML = "";
  const week = lastWeek();
  let doneCount = 0;
  for (const h of habits) {
    const set = new Set(h.days);
    const done = set.has(today);
    const streak = calc(h.days, today);
    if (done) doneCount++;

    const li = document.createElement("li");
    li.className = "habit" + (done ? " is-done" : "");
    li.innerHTML = `
      <button class="check" type="button" aria-pressed="${done}">${CHECK}</button>
      <div class="habit-body">
        <span class="habit-name"></span>
        <ol class="week"></ol>
      </div>
      <p class="streak"><span class="streak-n"></span><span class="streak-unit"></span></p>`;
    li.querySelector(".habit-name").textContent = h.name;
    const btn = li.querySelector(".check");
    btn.setAttribute("aria-label", done ? `${h.name}: done today` : `Mark ${h.name} done for today`);
    btn.onclick = () => { habits = habits.map(x => x === h ? toggleDay(h, today) : x); saveHabits(localStorage, habits); render(); };

    const ol = li.querySelector(".week");
    ol.setAttribute("aria-label", `Last 7 days: ${week.filter(d => set.has(d)).length} of 7 done`);
    for (const d of week) {
      const dot = document.createElement("li");
      dot.className = "day" + (set.has(d) ? " hit" : "") + (d === today ? " today" : "");
      dot.textContent = dayLetter(d);
      dot.title = `${dayName(d)} ${d}: ${set.has(d) ? "done" : "missed"}`;
      ol.appendChild(dot);
    }

    li.querySelector(".streak-n").textContent = streak;
    li.querySelector(".streak-unit").textContent = streak === 1 ? "day" : "days";
    li.querySelector(".streak").setAttribute("aria-label", `Streak: ${plural(streak, "day")}`);
    if (streak === 0) li.querySelector(".streak").classList.add("is-zero");
    list.appendChild(li);
  }

  const total = habits.length;
  document.getElementById("progress").textContent =
    total === 0 ? "No habits yet" : doneCount === total ? `All ${total} done. Nice work.` : `${doneCount} of ${total} done`;
  document.getElementById("progress").classList.toggle("is-complete", total > 0 && doneCount === total);

  const b = bestHabit(habits, today);
  const best = document.getElementById("best");
  best.textContent = "";
  if (b) {
    best.append("Best streak ");
    const strong = document.createElement("strong"); strong.textContent = b.name;
    best.append(strong, ` · ${plural(b.s, "day")}`);
  }
}

document.getElementById("date").textContent =
  new Date(today + "T00:00:00Z").toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

document.getElementById("add-form").onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById("name");
  const before = habits;
  habits = addHabit(habits, input.value);
  if (habits !== before) { input.value = ""; saveHabits(localStorage, habits); }
  input.focus();
  render();
};
render();
