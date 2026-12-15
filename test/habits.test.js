import { test } from "node:test"; import assert from "node:assert/strict";
import { addHabit } from "../src/habits.js";
test("adds a named habit", () => assert.deepEqual(addHabit([], "Read"), [{ name: "Read", days: [] }]));
test("rejects an empty name", () => assert.deepEqual(addHabit([], ""), []));
test("rejects a whitespace-only name", () => assert.deepEqual(addHabit([], "   "), []));

import { toggleDay, loadHabits, saveHabits } from "../src/habits.js";
const memStore = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)) }; };
test("toggleDay adds a missing day", () => assert.deepEqual(toggleDay({ name: "R", days: ["2026-12-13"] }, "2026-12-14").days, ["2026-12-13", "2026-12-14"]));
test("toggleDay removes a present day (undo)", () => assert.deepEqual(toggleDay({ name: "R", days: ["2026-12-13", "2026-12-14"] }, "2026-12-14").days, ["2026-12-13"]));
test("loadHabits falls back when nothing is saved", () => assert.deepEqual(loadHabits(memStore(), () => ["seed"]), ["seed"]));
test("loadHabits falls back on corrupt data", () => {
  const s = memStore(); s.setItem("habits", "{not json"); assert.deepEqual(loadHabits(s, () => ["seed"]), ["seed"]);
});
test("loadHabits falls back on valid JSON with the wrong shape", () => {
  for (const bad of [[null], [1], [{ name: "x" }], [{ name: 5, days: [] }], [{ name: "x", days: "no" }], [{ name: "ok", days: [] }, null], {}, "str"]) {
    const s = memStore(); s.setItem("habits", JSON.stringify(bad));
    assert.deepEqual(loadHabits(s, () => ["seed"]), ["seed"], JSON.stringify(bad));
  }
});
test("saved habits round-trip", () => {
  const s = memStore(), h = [{ name: "Read", days: ["2026-12-14"] }];
  saveHabits(s, h); assert.deepEqual(loadHabits(s, () => []), h);
});
test("an empty saved list is kept, not reseeded", () => {
  const s = memStore(); saveHabits(s, []); assert.deepEqual(loadHabits(s, () => ["seed"]), []);
});
