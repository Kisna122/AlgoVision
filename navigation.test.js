import { test } from "node:test";
import assert from "node:assert/strict";
import { remember, readRecent } from "./navigation.js";
import { search } from "./search.js";
import { topics } from "./catalog.js";
import { jsExample } from "./teaching-js.js";
import { newTopics } from "./expansion.js";
test("recent history deduplicates, orders and caps visits", () => {
  const data = new Map(),
    store = { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
  for (let i = 0; i < 10; i++)
    remember({ url: "lab.html?topic=" + i, name: String(i) }, store);
  remember({ url: "lab.html?topic=5", name: "5" }, store);
  const list = readRecent(store);
  assert.equal(list.length, 8);
  assert.equal(list[0].name, "5");
  assert.equal(list.filter((e) => e.name === "5").length, 1);
});
test("battle hidden from catalog and search", () => {
  assert.equal(topics.length, 29);
  assert.ok(!topics.some((t) => t.key === "battle"));
  assert.equal(search("algorithm battle").length, 0);
});
test("all eight standalone JS examples execute without simulation internals", () => {
  for (const [key] of newTopics) {
    const ref = jsExample(key);
    assert.ok(ref.operation.includes("\n"));
    assert.ok(!ref.program.includes("simulate("));
    new Function("console", ref.program)({ log() {} });
  }
  for (const op of ["insert", "delete", "backward"])
    new Function("console", jsExample("dcircular", op).program)({ log() {} });
});
