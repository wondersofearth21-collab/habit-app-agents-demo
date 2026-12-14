import { test } from "node:test"; import assert from "node:assert/strict";
import { calc } from "../src/streak.js";
test("no days means no streak", () => assert.equal(calc([], "2026-12-14"), 0));
test("three days in a row", () => assert.equal(calc(["2026-12-12","2026-12-13","2026-12-14"], "2026-12-14"), 3));
