import { advancedProgram } from "./programs.js";
const list = (k) => ["singly", "doubly", "circular"].includes(k);
export function operationInputs(k, op) {
  return {
    value:
      ["insert", "insertFront", "insertRear", "search"].includes(op) ||
      (k === "bst" && op === "delete"),
    index: list(k) && ["insert", "delete"].includes(op),
  };
}
function extract(src, name) {
  const lines = src.split("\n");
  let start = lines.findIndex(
    (l) =>
      new RegExp("\\b" + name + "\\s*\\(").test(l) &&
      /^\s*(?:void|int|bool|Node\*)\s+/.test(l),
  );
  if (start < 0) return "";
  let out = [],
    depth = 0;
  for (let i = start; i < lines.length; i++) {
    let l = lines[i];
    out.push(l);
    depth += (l.match(/\{/g) || []).length - (l.match(/\}/g) || []).length;
    if (depth === 0) break;
  }
  return out.join("\n");
}
export function operationCode(k, op) {
  let src = advancedProgram(k);
  if (!src) return "// Select two sorting algorithms to compare their traces.";
  if (["bfs", "dfs", "dijkstra"].includes(k))
    return src
      .slice(
        src.indexOf(
          k === "dijkstra" ? "    vector<int> d" : "    vector<bool> seen",
        ),
        src.lastIndexOf("    return 0;"),
      )
      .trim();
  let name = op,
    call = "";
  if (list(k)) {
    name =
      {
        insertFront: "insert",
        insertRear: "insert",
        delete: "erase",
        deleteFront: "erase",
        deleteRear: "erase",
        reverse: "reverseLinks",
        sort: "bubbleSort",
      }[op] || op;
    call =
      {
        insertFront: "list.insert(0, value);",
        insertRear: "list.insert(list.size(), value);",
        deleteFront: "list.erase(0);",
        deleteRear: "list.erase(list.size()-1);",
      }[op] || "";
  } else if (k === "bst") {
    name = op === "delete" ? "erase" : op;
  } else if (k === "deque") {
    name = { deleteFront: "removeFront", deleteRear: "removeRear" }[op] || op;
  } else {
    name =
      op === "insert"
        ? k === "stack"
          ? "push"
          : "enqueue"
        : op === "delete"
          ? k === "stack"
            ? "pop"
            : "dequeue"
          : op;
  }
  return (
    (call ? "// Selected operation\n" + call + "\n\n" : "") + extract(src, name)
  );
}
