import test from "node:test";
import assert from "node:assert/strict";
import { algorithms, trace } from "./algorithms.js";
for (const key of Object.keys(algorithms))
  test(key, () => {
    for (const input of [
      [60, 25, 45, 15, 80, 35, 50],
      [2, 1],
      [1, 2],
      [5, 5, 1, 5],
      [9, 8, 7, 6, 5],
      [1],
      [999, 1, 500],
    ]) {
      const copy = [...input],
        f = trace(key, input);
      assert.deepEqual(
        f.at(-1).a,
        [...input].sort((a, b) => a - b),
      );
      assert.deepEqual(input, copy);
      assert.equal(f.at(-1).fixed.length, input.length);
      for (let i = 1; i < f.length; i++) {
        assert.ok(f[i].comparisons >= f[i - 1].comparisons);
        assert.ok(f[i].writes >= f[i - 1].writes);
      }
    }
  });
import { arrayTrace, extras } from "./arrays.js";
import { reference } from "./languages.js";
test("array operations and searches", () => {
  const a = [8, 2, 4];
  assert.match(
    arrayTrace("linear", a, { target: 2 }).at(-1).message,
    /index 1/,
  );
  assert.match(
    arrayTrace("binary", a, { target: 8 }).at(-1).message,
    /index 2/,
  );
  assert.match(
    arrayTrace("binary", a, { target: 9 }).at(-1).message,
    /not found/,
  );
  assert.match(
    arrayTrace("linear", a, { target: 9 }).at(-1).message,
    /not found/,
  );
  for (let pos = 0; pos <= a.length; pos++) {
    let b = [...a];
    b.splice(pos, 0, 7);
    assert.deepEqual(arrayTrace("insert", a, { pos, value: 7 }).at(-1).a, b);
  }
  for (let pos = 0; pos < a.length; pos++) {
    let b = [...a];
    b.splice(pos, 1);
    assert.deepEqual(arrayTrace("delete", a, { pos }).at(-1).a, b);
  }
  assert.deepEqual(arrayTrace("traverse", a).at(-1).fixed, [0, 1, 2]);
  assert.deepEqual(a, [8, 2, 4]);
  assert.throws(() => arrayTrace("delete", a, { pos: 3 }));
});
test("reference lines", () => {
  for (const k of Object.keys(extras))
    for (const lang of ["cpp", "python", "java", "js"])
      for (const f of arrayTrace(k, [8, 2, 4], {
        target: 4,
        pos: 1,
        value: 9,
      })) {
        const r = reference(k, lang);
        assert.ok(f.line < r.code.length);
      }
});
import { simulate } from "./advanced.js";
test("list and stack operations", () => {
  for (const k of ["singly", "doubly", "circular", "deque"]) {
    assert.deepEqual(simulate(k, [1, 2], "insert", 3, 1).at(-1).a, [1, 3, 2]);
    assert.deepEqual(simulate(k, [1, 2], "delete", 3, 1).at(-1).a, [1]);
  }
  assert.deepEqual(simulate("stack", [1, 2], "delete").at(-1).a, [1]);
  for (const k of ["queue", "cqueue"])
    assert.deepEqual(simulate(k, [1, 2], "delete").at(-1).a, [2]);
  assert.throws(() => simulate("cqueue", Array(8).fill(1), "insert"));
});
test("BST traversal and deletion", () => {
  let f = simulate("bst", [8, 3, 10, 1, 6], "inorder").at(-1);
  assert.deepEqual(
    f.visited.map((i) => f.nodes[i].v),
    [1, 3, 6, 8, 10],
  );
  f = simulate("bst", [8, 3, 10, 1, 6], "delete", 8).at(-1);
  assert.deepEqual(
    f.nodes.map((n) => n.v).sort((a, b) => a - b),
    [1, 3, 6, 10],
  );
});
test("graph routes and blocked goal", () => {
  for (const k of ["bfs", "dfs", "dijkstra"]) {
    let f = simulate(k, [8, 14, 20], "run").at(-1);
    assert.equal(f.path[0], 0);
    assert.equal(f.path.at(-1), 35);
    assert.ok(f.path.every((i) => ![8, 14, 20].includes(i)));
    assert.equal(simulate(k, [1, 6], "run").at(-1).path.length, 0);
  }
  assert.equal(simulate("bfs", [], "run").at(-1).path.length, 11);
});
test("expanded structure operations", () => {
  for (const k of ["singly", "doubly", "circular"]) {
    assert.deepEqual(simulate(k, [3, 1, 2], "sort").at(-1).a, [1, 2, 3]);
    assert.deepEqual(simulate(k, [3, 1, 2], "reverse").at(-1).a, [2, 1, 3]);
    assert.deepEqual(
      simulate(k, [3, 1, 2], "insertRear", 9).at(-1).a,
      [3, 1, 2, 9],
    );
    assert.deepEqual(simulate(k, [3, 1, 2], "deleteFront").at(-1).a, [1, 2]);
    assert.match(simulate(k, [3, 1, 2], "search", 1).at(-1).message, /index 1/);
  }
  assert.deepEqual(
    simulate("doubly", [1, 2, 3], "backward").at(-1).visited,
    [2, 1, 0],
  );
  assert.deepEqual(
    simulate("stack", [1, 2, 3], "traverse").at(-1).visited,
    [2, 1, 0],
  );
  assert.deepEqual(
    simulate("deque", [1, 2], "insertFront", 3).at(-1).a,
    [3, 1, 2],
  );
  assert.deepEqual(simulate("queue", [1, 2], "clear").at(-1).a, []);
});
test("stable node identity and actual pointer reversal", () => {
  for (const k of ["singly", "doubly", "circular"]) {
    let f = simulate(k, [10, 20, 30], "reverse").at(-1);
    assert.deepEqual(
      f.links.map((n) => n.id),
      [2, 1, 0],
    );
    assert.deepEqual(
      f.links.map((n) => n.next),
      [1, 0, k === "circular" ? 2 : null],
    );
    if (k === "doubly")
      assert.deepEqual(
        f.links.map((n) => n.prev),
        [null, 2, 1],
      );
    let g = simulate(k, f.a, "insert", 99, 1, f).at(-1);
    assert.deepEqual(
      g.links.map((n) => n.id),
      [2, 3, 1, 0],
    );
    let h = simulate(k, g.a, "delete", 0, 1, g).at(-1);
    assert.deepEqual(
      h.links.map((n) => n.id),
      [2, 1, 0],
    );
    assert.deepEqual(simulate(k, [], "reverse").at(-1).a, []);
    assert.deepEqual(simulate(k, [1], "deleteFront").at(-1).a, []);
  }
});
test("circular buffer repeated wraparound and overflow", () => {
  let f = simulate("cqueue", [1, 2, 3, 4, 5, 6, 7, 8], "delete").at(-1);
  assert.equal(f.front, 1);
  f = simulate("cqueue", f.a, "insert", 9, 0, f).at(-1);
  assert.equal(f.rear, 0);
  assert.deepEqual(f.slots, [9, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(f.a, [2, 3, 4, 5, 6, 7, 8, 9]);
  assert.throws(() => simulate("cqueue", f.a, "insert", 10, 0, f));
  for (let i = 0; i < 8; i++)
    f = simulate("cqueue", f.a, "delete", 0, 0, f).at(-1);
  assert.equal(f.count, 0);
  assert.ok(f.slots.every((x) => x === null));
});

import { content } from "./lesson-content.js";
import { topics } from "./catalog.js";
import { recursiveBinary } from "./binary-recursive.js";
test("structured lessons cover every catalog topic", () => {
  for (const t of topics) {
    assert.ok(content[t.key], t.key);
    assert.equal(content[t.key].length, 7);
    assert.ok(content[t.key][2].length >= 3);
  }
});
test("binary lesson example and recursive JavaScript program", () => {
  const a = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  const f = arrayTrace("binary", a, { target: 23 });
  assert.match(f.at(-1).message, /index 5/);
  let output;
  new Function("console", recursiveBinary.js)({ log: (v) => (output = v) });
  assert.equal(output, 5);
});

import { examples, supported } from "./code-library.js";
import { cFull, cRecursive } from "./c-basic.js";
import { fullReference } from "./programs.js";
const langs = ["cpp", "c", "python", "java", "js"];
const advancedOps = {
  singly: [
    "insert",
    "insertFront",
    "insertRear",
    "delete",
    "deleteFront",
    "deleteRear",
    "traverse",
    "search",
    "reverse",
    "sort",
    "size",
    "empty",
    "clear",
  ],
  doubly: [
    "insert",
    "delete",
    "insertFront",
    "insertRear",
    "deleteFront",
    "deleteRear",
    "traverse",
    "backward",
    "search",
    "reverse",
    "sort",
    "size",
    "empty",
    "clear",
  ],
  circular: [
    "insert",
    "delete",
    "insertFront",
    "insertRear",
    "deleteFront",
    "deleteRear",
    "traverse",
    "search",
    "reverse",
    "sort",
    "size",
    "empty",
    "clear",
  ],
  stack: ["insert", "delete", "peek", "traverse", "size", "empty", "clear"],
  queue: ["insert", "delete", "peek", "traverse", "size", "empty", "clear"],
  cqueue: [
    "insert",
    "delete",
    "peek",
    "traverse",
    "size",
    "empty",
    "full",
    "clear",
  ],
  deque: [
    "insertFront",
    "insertRear",
    "deleteFront",
    "deleteRear",
    "peek",
    "traverse",
    "size",
    "empty",
    "clear",
  ],
  bst: ["insert", "delete", "inorder", "preorder", "postorder"],
  bfs: ["run"],
  dfs: ["run"],
  dijkstra: ["run"],
};
test("five languages and complete code for every advanced operation", () => {
  for (const [k, ops] of Object.entries(advancedOps)) {
    assert.deepEqual(supported(k), langs);
    for (const l of langs) {
      const ex = examples(k, l);
      assert.ok(ex.program.length > 100, `${k}/${l}`);
      for (const op of ops)
        assert.ok(ex.operation(op).length > 20, `${k}/${l}/${op}`);
    }
  }
});
test("manual linear operation examples do not delegate to built-in container operations", () => {
  for (const k of ["stack", "queue", "cqueue", "deque"])
    for (const l of langs) {
      const ex = examples(k, l);
      assert.doesNotMatch(
        ex.program,
        /\.push_back\(|\.pop_back\(|\.pop_front\(|\.append\(|\.pop\(|\.splice\(/,
      );
      assert.match(ex.operation("peek"), /count/);
    }
});
test("manual array insertion and deletion references use explicit shifts", () => {
  for (const k of ["insert", "delete"])
    for (const l of langs) {
      assert.doesNotMatch(
        reference(k, l).code.join("\n"),
        /\.push_back\(|\.pop_back\(|\.append\(|\.pop\(|\.splice\(|\.remove\(/,
      );
      assert.ok(fullReference(k, l).code.length > 10);
    }
});
test("fixed-capacity stack queue and deque detect overflow", () => {
  for (const k of ["stack", "queue", "deque"])
    assert.throws(() =>
      simulate(
        k,
        Array(8).fill(1),
        k === "deque" ? "insertRear" : "insert",
        99,
      ),
    );
});
test("all basic C references are available", () => {
  for (const k of [...Object.keys(algorithms), ...Object.keys(extras)]) {
    assert.ok(reference(k, "c").code.length > 3);
    assert.ok(cFull(k).includes("int main"));
  }
  assert.ok(cRecursive.includes("search(a, key, low, mid - 1)"));
});

import { search } from "./search.js";
import { bank } from "./quiz-bank.js";
test("global search returns operation deep links and acronym matches", () => {
  assert.match(search("stack pop")[0].url, /topic=stack&op=delete/);
  assert.match(
    search("circular queue enqueue")[0].url,
    /topic=cqueue&op=insert/,
  );
  assert.equal(search("BFS")[0].key, "bfs");
  assert.equal(search("unmatchable gibberish").length, 0);
});
test("five unique explained checkpoint questions for each topic", () => {
  for (const t of topics) {
    const qs = bank[t.key];
    assert.equal(qs.length, 5);
    assert.equal(new Set(qs.map((q) => q[0])).size, 5);
    for (const q of qs) {
      assert.equal(q.length, 4);
      assert.ok(q.every(Boolean));
      assert.notEqual(q[1], q[2]);
    }
  }
});
test("trace pass counts are independent of animation frame count", () => {
  for (const key of ["bubble", "selection", "insertion"])
    assert.equal(trace(key, [5, 4, 3, 2, 1]).at(-1).iteration, 4);
  assert.equal(trace("merge", [5, 4, 3, 2, 1]).at(-1).iteration, 4);
  assert.equal(
    arrayTrace("binary", [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], {
      target: 23,
    }).at(-1).iteration,
    3,
  );
  assert.equal(arrayTrace("traverse", [1, 2, 3]).at(-1).iteration, 3);
});
