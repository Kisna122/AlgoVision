import fs from "node:fs";
import path from "node:path";
import { examples, supported } from "./code-library.js";
import { cFull, cRecursive } from "./c-basic.js";
import { fullReference } from "./programs.js";
import { recursiveBinary } from "./binary-recursive.js";
const root = process.argv[2] || "examples";
fs.mkdirSync(root, { recursive: true });
const write = (k, l, code) => {
  const dir = path.join(root, k, l);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(
      dir,
      l === "java" ? "Main.java" : "main." + (l === "python" ? "py" : l),
    ),
    code,
  );
};
for (const k of [
  "singly",
  "doubly",
  "circular",
  "stack",
  "queue",
  "cqueue",
  "deque",
  "bst",
  "bfs",
  "dfs",
  "dijkstra",
])
  for (const l of supported(k)) write(k, l, examples(k, l).program);
for (const k of [
  "bubble",
  "selection",
  "insertion",
  "merge",
  "quick",
  "linear",
  "binary",
  "insert",
  "delete",
  "traverse",
])
  for (const l of ["cpp", "c", "python", "java", "js"])
    write(k, l, fullReference(k, l).code.join("\n"));
for (const l of ["cpp", "c", "python", "java", "js"])
  write("binary-recursive", l, l === "c" ? cRecursive : recursiveBinary[l]);
