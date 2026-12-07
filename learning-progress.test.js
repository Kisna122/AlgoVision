import test from "node:test";
import assert from "node:assert/strict";
import {
  orderedTopics,
  nextTopic,
  readCompletion,
  toggleCompletion,
  summarize,
} from "./learning-progress.js";
const store = () => {
  const m = new Map();
  return { getItem: (k) => m.get(k), setItem: (k, v) => m.set(k, v) };
};
test("curriculum order covers all 29 unique topics without battle", () => {
  assert.equal(orderedTopics.length, 29);
  assert.equal(new Set(orderedTopics.map((t) => t.key)).size, 29);
  assert.equal(nextTopic("insert").key, "delete");
  assert.equal(nextTopic("binary").key, "bubble");
  assert.equal(nextTopic(orderedTopics.at(-1).key), null);
});
test("completion persists and undo removes exactly one topic", () => {
  const s = store();
  toggleCompletion("binary", s);
  toggleCompletion("stack", s);
  assert.deepEqual(readCompletion(s), ["binary", "stack"]);
  toggleCompletion("binary", s);
  assert.deepEqual(readCompletion(s), ["stack"]);
});
test("invalid stored completion values excluded", () => {
  const s = store();
  s.setItem("av-completed", "{}");
  assert.deepEqual(readCompletion(s), []);
  s.setItem(
    "av-completed",
    JSON.stringify(["binary", "binary", "battle", "bad"]),
  );
  assert.deepEqual(readCompletion(s), ["binary"]);
});
test("progress totals use active topics and validated quiz attempts", () => {
  const v = summarize(["binary", "stack", "battle"], {
    binary: [
      { score: 4, total: 5 },
      { score: 7, total: 5 },
    ],
    battle: [{ score: 1, total: 1 }],
  });
  assert.equal(v.count, 2);
  assert.equal(v.total, 29);
  assert.equal(v.attempts, 1);
  assert.equal(v.attempted, 1);
  assert.equal(
    v.categories.reduce((n, c) => n + c.count, 0),
    2,
  );
  assert.equal(summarize(orderedTopics.map((t) => t.key)).percent, 100);
});
