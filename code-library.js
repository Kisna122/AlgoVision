import { cAdvanced } from "./c-advanced.js";
import { isLinear, linearExamples } from "./manual-linear.js";
import { listExamples } from "./manual-list.js";
import { treeGraphExamples } from "./manual-tree-graph.js";
import { advancedProgram } from "./programs.js";
import { operationCode as oldCode } from "./operation-guide.js";
const list = (k) => ["singly", "doubly", "circular"].includes(k);
export const supported = (k) =>
  k === "battle" ? [] : ["cpp", "c", "python", "java", "js"];
export function examples(k, l = "cpp") {
  if (isLinear(k)) return linearExamples(k, l);
  if (l === "c") return cAdvanced(k);
  if (l === "cpp" && ["bst", "bfs", "dfs", "dijkstra"].includes(k)) {
    const ex = cAdvanced(k);
    const convert = (s) =>
      s
        .replace(
          "#include <stdio.h>\n",
          "#include <iostream>\nusing namespace std;\n",
        )
        .replace("#include <stdbool.h>\n", "")
        .replace("#include <stdlib.h>\n", "")
        .replace(
          /Node\* node = malloc\(sizeof \*node\);\n    +if \(node == NULL\) exit\(EXIT_FAILURE\);/g,
          "Node* node = new Node;",
        )
        .replaceAll("NULL", "nullptr")
        .replace(/free\(([^)]+)\);/g, "delete $1;")
        .replace(/printf\("%d\\n", ([^;]+)\);/g, 'cout << $1 << "\\n";')
        .replace(/printf\("%d ", ([^;]+)\);/g, 'cout << $1 << " ";');
    return {
      program: convert(ex.program),
      operation: (op) => convert(ex.operation(op)),
      note: ex.note.replace(
        "Manual node allocation",
        "Explicit node allocation",
      ),
    };
  }
  if (list(k) && l !== "cpp") return listExamples(k, l);
  if (l !== "cpp") return treeGraphExamples(k, l);
  let program = advancedProgram(k);
  if (!program) return null;
  // Expand helper lookup calls in C++ linked list insert/erase; keep the same full program.
  if (list(k))
    program = program
      .replace(
        "Node* before = pos == 0 ? nullptr : at(pos-1);\n        Node* after = at(pos);",
        "Node* before = nullptr;\n        Node* after = head;\n        for (int i = 0; i < pos; ++i) {\n            before = after;\n            after = after->next;\n        }\n        if (pos == n) after = nullptr;",
      )
      .replace(
        "Node* p = at(pos);\n        if (!p) return;\n        Node* before = pos == 0 ? nullptr : at(pos-1);",
        "if (pos < 0 || pos >= n) return;\n        Node* before = nullptr;\n        Node* p = head;\n        for (int i = 0; i < pos; ++i) {\n            before = p;\n            p = p->next;\n        }",
      );
  return {
    program,
    operation: (op) => {
      if (!list(k)) return oldCode(k, op);
      const n =
        {
          insertFront: "insert",
          insertRear: "insert",
          delete: "erase",
          deleteFront: "erase",
          deleteRear: "erase",
          reverse: "reverseLinks",
          sort: "bubbleSort",
        }[op] || op;
      const lines = program.split("\n");
      let i = lines.findIndex((x) =>
        new RegExp("^\\s*(void|int|bool) " + n + "\\(").test(x),
      );
      if (i < 0) return "";
      let depth = 0,
        out = [];
      for (; i < lines.length; i++) {
        let x = lines[i];
        out.push(x.replace(/^    /, ""));
        depth += (x.match(/\{/g) || []).length - (x.match(/\}/g) || []).length;
        if (!depth) break;
      }
      const call = {
        insertFront: "list.insert(0, value);",
        insertRear: "list.insert(list.size(), value);",
        deleteFront: "list.erase(0);",
        deleteRear: "list.erase(list.size() - 1);",
      }[op];
      return (call ? "// " + call + "\n\n" : "") + out.join("\n");
    },
    note: list(k)
      ? "Explicit pointer traversal; node references are updated directly."
      : "C++ reference example.",
  };
}
