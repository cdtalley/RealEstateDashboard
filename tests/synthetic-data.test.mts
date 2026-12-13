import assert from "node:assert/strict";
import test from "node:test";
import { generateProperties } from "../lib/data-generator.ts";
import { formatPercent } from "../lib/utils.ts";

test("formatPercent keeps one decimal", () => {
  assert.equal(formatPercent(12.34, 1), "12.3%");
});

test("generator returns the requested number of synthetic properties", () => {
  const rows = generateProperties(4);
  assert.equal(rows.length, 4);
  for (const row of rows) {
    assert.equal(typeof row.currentValue, "number");
    assert.ok(row.city);
    assert.ok(row.id);
  }
});
