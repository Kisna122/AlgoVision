import test from "node:test";
import assert from "node:assert/strict";
import { stackTrace, linkedStackExample } from "./linked-stack.js";
test("linked stack preserves LIFO and stable identities across operations", () => {
  let f = stackTrace([10, 20], "insert", 30).at(-1);
  assert.deepEqual(f.a, [10, 20, 30]);
  assert.deepEqual(
    f.stackNodes.map((n) => n.next),
    [1, 0, null],
  );
  let p = stackTrace([], "delete", 0, f).at(-1);
  assert.deepEqual(p.a, [10, 20]);
  assert.equal(p.stackNodes[0].id, 1);
  let r = stackTrace([], "insert", 40, p).at(-1);
  assert.equal(r.stackNodes[0].id, 3);
  assert.equal(r.stackNodes[0].next, 1);
});
test("empty linked stack guards and clear", () => {
  assert.match(stackTrace([], "delete", 0).at(-1).message, /Underflow/);
  assert.deepEqual(stackTrace([1, 2, 3], "clear", 0).at(-1).a, []);
  assert.match(stackTrace([], "empty", 0).at(-1).message, /true/);
});
test("linked stack traversal visits top first", () => {
  const f = stackTrace([1, 2, 3], "traverse", 0);
  assert.deepEqual(f.at(-1).visited, [2, 1, 0]);
  assert.match(stackTrace([1, 2, 3], "peek", 0).at(-1).message, /3/);
});
test("all five linked stack programs and operations available", () => {
  for (const l of ["cpp", "c", "java", "python", "js"]) {
    const e = linkedStackExample(l);
    for (const op of [
      "insert",
      "delete",
      "peek",
      "traverse",
      "size",
      "empty",
      "clear",
    ])
      assert.ok(e.operation(op).length > 10);
    assert.ok(e.program.length > 200);
  }
});

import { normalizeTheme, palettes } from "./theme.js";
test("theme migration and invalid preference fallback", () => {
  assert.equal(normalizeTheme("dark"), "obsidian");
  assert.equal(normalizeTheme(null), "obsidian");
  assert.equal(normalizeTheme("invalid"), "obsidian");
  for (const p of palettes) assert.equal(normalizeTheme(p), p);
});
