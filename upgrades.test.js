import { test } from "node:test";
import assert from "node:assert/strict";
import { simulate } from "./expansion.js";
import { recordQuiz, history } from "./progress-store.js";
import { search } from "./search.js";
test("doubly circular inserts between nodes and reconnects boundaries", () => {
  assert.deepEqual(
    simulate("dcircular", "10 20;insert;15;1").at(-1).rows[0][1],
    ["N1 | 10 | N2", "N0 | 15 | N1", "N2 | 20 | N0"],
  );
  assert.deepEqual(
    simulate("dcircular", "10;delete;0;0").at(-1).rows[0][1],
    [],
  );
  assert.deepEqual(simulate("dcircular", ";insert;7;0").at(-1).rows[0][1], [
    "N0 | 7 | N0",
  ]);
  assert.throws(() => simulate("dcircular", "10;delete;0;2"));
});
test("doubly circular backwards traversal", () =>
  assert.deepEqual(
    simulate("dcircular", "10 20 30;backward").map((f) => f.message),
    ["Visit N2", "Visit N1", "Visit N0"],
  ));
test("persistent quiz attempts", () => {
  const data = new Map(),
    store = { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
  recordQuiz("binary", 3, 5, store);
  recordQuiz("binary", 5, 5, store);
  assert.deepEqual(
    history(store).binary.map((a) => a.score),
    [3, 5],
  );
  assert.throws(() => recordQuiz("binary", 6, 5, store));
});
test("search includes circular list operations", () =>
  assert.ok(
    search("doubly circular delete").some((t) => t.url.endsWith("&op=delete")),
  ));
