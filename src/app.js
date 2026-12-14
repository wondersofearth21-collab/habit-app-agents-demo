import { calc } from "./streak.js";
import { bestHabit } from "./stats.js";
import { addHabit } from "./habits.js";
const today = "2026-12-14";
function seed() {
  const names = ["Drink water", "Read 20 pages", "Walk 8,000 steps", "No phone after 10pm", "Stretch"];
  return names.map((name, i) => ({ name, days: Array.from({ length: 1200 }, (_, k) => {
    const d = new Date(today); d.setDate(d.getDate() - (k % (3 + i))); return d.toISOString().slice(0, 10); }) }));
}
let habits = seed();
function render() {
  const list = document.getElementById("list"); list.innerHTML = "";
  for (const h of habits) {
    const li = document.createElement("li");
    li.innerHTML = `<b>${h.name}</b> streak: ${calc(h.days, today)} <button>done</button>`;
    li.querySelector("button").onclick = () => { h.days.push(today); render(); };
    list.appendChild(li);
  }
  const b = bestHabit(habits, today);
  document.getElementById("best").textContent = "Best: " + b.name + " (" + b.s + ")";
}
document.getElementById("add").onclick = () => {
  const v = document.getElementById("name").value;
  habits = addHabit(habits, v); render();
};
render();
