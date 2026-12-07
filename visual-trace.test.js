import { test } from "node:test";
import assert from "node:assert/strict";
import { simulate, newTopics } from "./expansion.js";
import { content } from "./expansion-content.js";
import { drawTrace } from "./visual-trace.js";
test("infix trace records scanned symbols and final output", () => {
  const t = simulate("infix", "(A/(B-C)*D+E)");
  assert.equal(t[0].meta.token, "(");
  assert.equal(t.at(-1).rows[1][1].join(""), "ABC-/D*E+");
});
test("postfix trace displays correct operand order", () =>
  assert.equal(
    simulate("postfix", "8 3 -").at(-1).meta.calculation,
    "8 - 3 = 5",
  ));
test("priority candidates and removals preserve arrival order", () => {
  const t = simulate("priority", "10:3 20:1 30:2 40:1");
  assert.deepEqual(
    t.at(-1).meta.removed.map((x) => x.v),
    [20, 40, 30, 10],
  );
  assert.equal(t[1].meta.candidate, 1);
});
test("circular node reference metadata follows actual links", () => {
  const m = simulate("dcircular", "10 20;insert;15;1").at(-1).meta;
  assert.equal(m.head, 0);
  assert.equal(m.tail, 1);
  for (const n of m.nodes) {
    assert.equal(m.nodes.find((x) => x.id === n.next).prev, n.id);
  }
});
test("hash probing reports both home and collision slot", () => {
  const t = simulate("hashing", "12 23 34");
  assert.equal(t.at(-1).meta.home, 1);
  assert.equal(t.at(-1).meta.index, 3);
});
test("DP update metadata matches recurrence", () => {
  for (const f of simulate("knapsack", "7 2 4 3 5 4 7")) {
    const m = f.meta;
    assert.equal(m.result, Math.max(m.old, m.source + m.value));
    assert.equal(f.rows[0][1][m.capacity], m.result);
  }
});
test("recursion stack metadata tracks base and returns", () => {
  const t = simulate("recursion", "5");
  assert.ok(t.some((f) => f.meta.phase === "base"));
  assert.equal(t.at(-1).meta.result, 120);
});
test("queen board size comes from snapshot", () =>
  assert.equal(simulate("queens", "6").at(-1).meta.size, 6));
test("all eight visualization renderers accept every default frame", () => {
  class E {
    constructor() {
      this.children = [];
      this.style = {};
    }
    append(...x) {
      this.children.push(...x);
    }
    replaceChildren() {
      this.children = [];
    }
    setAttribute() {}
  }
  globalThis.document = { createElement: () => new E() };
  for (const [k] of newTopics) {
    const t = simulate(k, content[k][3]);
    for (let i = 0; i < t.length; i++) {
      let host = new E();
      drawTrace(host, k, t, i);
      assert.ok(host.children.length, k);
    }
  }
  delete globalThis.document;
});
