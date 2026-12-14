import { test } from "node:test"; import assert from "node:assert/strict";
import { addHabit } from "../src/habits.js";
test("adds a named habit", () => assert.deepEqual(addHabit([], "Read"), [{ name: "Read", days: [] }]));
test("rejects an empty name", () => assert.deepEqual(addHabit([], ""), []));
test("rejects a whitespace-only name", () => assert.deepEqual(addHabit([], "   "), []));
