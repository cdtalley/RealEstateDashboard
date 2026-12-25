import assert from "node:assert/strict";
import test from "node:test";
import { generateProperties } from "../lib/data-generator.ts";
import { apiPath } from "../lib/paths.ts";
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

test("apiPath prefixes when a base path env var is set", () => {
  const previousPublic = process.env.NEXT_PUBLIC_BASE_PATH;
  const previousRouter = process.env.__NEXT_ROUTER_BASEPATH;
  delete process.env.NEXT_PUBLIC_BASE_PATH;
  delete process.env.__NEXT_ROUTER_BASEPATH;

  process.env.__NEXT_ROUTER_BASEPATH = "/RealEstateDashboard";
  assert.equal(apiPath("/api/portfolio"), "/RealEstateDashboard/api/portfolio");

  delete process.env.__NEXT_ROUTER_BASEPATH;
  assert.equal(apiPath("/api/portfolio"), "/api/portfolio");

  if (previousPublic !== undefined) {
    process.env.NEXT_PUBLIC_BASE_PATH = previousPublic;
  }
  if (previousRouter !== undefined) {
    process.env.__NEXT_ROUTER_BASEPATH = previousRouter;
  }
});
