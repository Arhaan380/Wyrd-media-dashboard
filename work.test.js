import test from "node:test";
import assert from "node:assert/strict";
import { items, group, dataset, compare, matches } from "./work.js";
test("dates and completion", () => {
  assert.equal(items.filter((j) => group(j) === 0).length, 10);
  assert.equal(items.filter((j) => group(j) === 1).length, 5);
  assert.equal(group({ ...items[0], status: "done" }), 3);
});
test("ranking and scope", () => {
  const sorted = [...items].sort(compare);
  assert.equal(sorted[0].id, "WRD-104");
  assert.equal(sorted.at(-1).status, "done");
  assert.ok(
    matches(items[0], {
      search: "riya",
      owners: "RM",
      client: "Sunrise Foods",
    }),
  );
  assert.equal(dataset("Empty").length, 0);
  assert.equal(new Set(dataset("Overloaded").map((j) => j.id)).size, 250);
});
