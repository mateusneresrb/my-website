import assert from "node:assert/strict";
import { test } from "node:test";
import { monthColumn, yearsSince } from "./dates.ts";

test("counts a year only after the anniversary", () => {
  assert.equal(yearsSince("2000-08-15", new Date("2026-08-14T12:00:00Z")), 25);
  assert.equal(yearsSince("2000-08-15", new Date("2026-08-15T12:00:00Z")), 26);
});

test("places a month on the career chart", () => {
  assert.equal(monthColumn(2016, 1, 2016), 1);
  assert.equal(monthColumn(2023, 5, 2016), 89);
});
