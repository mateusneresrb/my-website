import assert from "node:assert/strict";
import { test } from "node:test";
import { parseContributions } from "./contributions.ts";

const day = (date: string, id: string, text: string) =>
  `<td data-date="${date}" id="${id}" data-level="1"></td><tool-tip id="t-${id}" for="${id}">${text}</tool-tip>`;

test("reads the total and groups days into weeks by date", () => {
  const html = [
    "<h2>1,234\n contributions\n in the last year</h2>",
    day("2026-01-04", "d-0-1", "1,000 contributions on January 4th."),
    day("2025-12-28", "d-0-0", "2 contributions on December 28th."),
    ...[29, 30, 31].map((n) => day(`2025-12-${n}`, `d-${n}`, "1 contribution on that day.")),
    ...[1, 2, 3].map((n) => day(`2026-01-0${n}`, `e-${n}`, "No contributions on that day.")),
  ].join("");
  assert.deepEqual(parseContributions(html), { total: 1234, weeks: [5, 1000] });
});

test("rejects a page it does not understand", () => {
  assert.throws(() => parseContributions("<html></html>"), /unexpected format/);
});
