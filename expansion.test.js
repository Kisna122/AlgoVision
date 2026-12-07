import { test } from "node:test";
import assert from "node:assert/strict";
import { simulate, newTopics } from "./expansion.js";
import { content } from "./expansion-content.js";
import { topics } from "./catalog.js";
import { sectionFor } from "./curriculum.js";
const last = (k, s) => simulate(k, s).at(-1).rows;
test("infix precedence and right associativity", () => {
  assert.deepEqual(last("infix", "A+B*C")[1][1], ["A", "B", "C", "*", "+"]);
  assert.deepEqual(last("infix", "A^B^C")[1][1], ["A", "B", "C", "^", "^"]);
  assert.throws(() => simulate("infix", "A+("));
});
test("postfix operand order", () => {
  assert.deepEqual(last("postfix", "8 3 - 2 *")[0][1], [10]);
  assert.throws(() => simulate("postfix", "1 0 /"));
});
test("priority stable order", () =>
  assert.deepEqual(
    simulate("priority", "10:3 20:1 30:2 40:1")
      .filter((f) => f.message.startsWith("Remove"))
      .map((f) => f.message),
    ["Remove 20", "Remove 40", "Remove 30", "Remove 10"],
  ));
test("doubly circular links", () =>
  assert.deepEqual(last("dcircular", "10 20")[0][1], [
    "N1 | 10 | N1",
    "N0 | 20 | N0",
  ]));
test("factorial", () => assert.deepEqual(last("recursion", "5")[1][1], [120]));
test("hash collision", () =>
  assert.deepEqual(
    last("hashing", "12 23 34")[0][1].slice(1, 4),
    [12, 23, 34],
  ));
test("knapsack", () =>
  assert.equal(last("knapsack", "7 2 4 3 5 4 7")[0][1][7], 12));
test("queens", () => {
  assert.equal(last("queens", "4")[0][1].length, 4);
  assert.equal(simulate("queens", "2").at(-1).message, "No solution");
});
test("new lessons routed", () => {
  for (const [key] of newTopics) {
    assert.ok(topics.find((t) => t.key === key));
    assert.ok(sectionFor(key));
    assert.equal(content[key].slice(6).length, 5);
  }
});
