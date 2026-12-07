// Explicit fixed-array algorithms, independent of collection ADTs.
const names = {
  stack: "Stack",
  queue: "Queue",
  cqueue: "Circular Queue",
  deque: "Deque",
};
export const isLinear = (k) => Object.hasOwn(names, k);
export function linearExamples(k, lang) {
  const stack = k === "stack",
    ring = k === "cqueue" || k === "deque",
    deque = k === "deque";
  const push = stack ? "push" : deque ? "insertRear" : "enqueue",
    pop = stack ? "pop" : deque ? "removeFront" : "dequeue";
  const ops = {};
  const body = {
    [push]: [
      "if (count == CAPACITY) {",
      '    PRINT("Overflow");',
      "    return;",
      "}",
      ring ? "int rear = (front + count) % CAPACITY;" : "int rear = count;",
      "a[rear] = value;",
      "count++;",
    ],
    [pop]: [
      "if (count == 0) {",
      '    PRINT("Underflow");',
      "    return;",
      "}",
      ...(stack
        ? ["count--;"]
        : ring
          ? ["front = (front + 1) % CAPACITY;", "count--;"]
          : [
              "for (int i = 0; i < count - 1; i++) {",
              "    a[i] = a[i + 1];",
              "}",
              "count--;",
            ]),
    ],
    peek: [
      "if (count == 0) {",
      '    PRINT("Underflow");',
      "    return;",
      "}",
      `PRINT(a[${stack ? "count - 1" : "front"}]);`,
    ],
    traverse: [
      stack
        ? "for (int i = count - 1; i >= 0; i--) {"
        : "for (int i = 0; i < count; i++) {",
      `    PRINT(a[${ring ? "(front + i) % CAPACITY" : "i"}]);`,
      "}",
    ],
    size: ["return count;"],
    empty: ["return count == 0;"],
    full: ["return count == CAPACITY;"],
    clear: ["count = 0;", "front = 0;"],
  };
  if (deque) {
    body.insertFront = [
      "if (count == CAPACITY) {",
      '    PRINT("Overflow");',
      "    return;",
      "}",
      "front = (front + CAPACITY - 1) % CAPACITY;",
      "a[front] = value;",
      "count++;",
    ];
    body.removeRear = [
      "if (count == 0) {",
      '    PRINT("Underflow");',
      "    return;",
      "}",
      "count--;",
    ];
  }
  const pythonBodies = {
    [push]: [
      "if count == CAPACITY:",
      '    print("Overflow")',
      "    return",
      `rear = ${ring ? "(front + count) % CAPACITY" : "count"}`,
      "a[rear] = value",
      "count += 1",
    ],
    [pop]: [
      "if count == 0:",
      '    print("Underflow")',
      "    return",
      ...(stack
        ? ["count -= 1"]
        : ring
          ? ["front = (front + 1) % CAPACITY", "count -= 1"]
          : [
              "for i in range(count - 1):",
              "    a[i] = a[i + 1]",
              "count -= 1",
            ]),
    ],
    peek: [
      "if count == 0:",
      '    print("Underflow")',
      "    return",
      `print(a[${stack ? "count - 1" : "front"}])`,
    ],
    traverse: [
      stack ? "for i in range(count - 1, -1, -1):" : "for i in range(count):",
      `    print(a[${ring ? "(front + i) % CAPACITY" : "i"}])`,
    ],
    size: ["return count"],
    empty: ["return count == 0"],
    full: ["return count == CAPACITY"],
    clear: ["count = 0", "front = 0"],
    insertFront: [
      "if count == CAPACITY:",
      '    print("Overflow")',
      "    return",
      "front = (front + CAPACITY - 1) % CAPACITY",
      "a[front] = value",
      "count += 1",
    ],
    removeRear: [
      "if count == 0:",
      '    print("Underflow")',
      "    return",
      "count -= 1",
    ],
  };
  const ret = (n) =>
    n === "size"
      ? "int"
      : ["empty", "full"].includes(n)
        ? lang === "java"
          ? "boolean"
          : "bool"
        : "void";
  for (const [n, lines] of Object.entries(body)) {
    let takes = n === push || n === "insertFront";
    if (lang === "python") {
      ops[n] =
        `def ${n}(${takes ? "value" : ""}):\n    global count, front\n` +
        pythonBodies[n].map((s) => "    " + s).join("\n");
      continue;
    }
    let code = lines.map((s) => {
      if (s.includes("PRINT(")) {
        let x = s.slice(s.indexOf("PRINT(") + 6, s.lastIndexOf(")"));
        s = s.replace(
          /PRINT\(.*\);/,
          lang === "cpp"
            ? `cout << ${x} << "\\n";`
            : lang === "c"
              ? `printf(${x.startsWith('"') ? '"%s\\n"' : '"%d\\n"'}, ${x});`
              : lang === "java"
                ? `System.out.println(${x});`
                : `console.log(${x});`,
        );
      }
      if (lang === "js") s = s.replace(/\bint /g, "let ");
      return "    " + s;
    });
    ops[n] =
      `${lang === "js" ? "function" : lang === "java" ? "static " + ret(n) : ret(n)} ${n}(${takes ? (lang === "js" ? "value" : "int value") : ""}) {\n${code.join("\n")}\n}`;
  }
  const calls = [
    `${push}(10)`,
    `${push}(20)`,
    ...(deque ? ["insertFront(5)"] : []),
    "traverse()",
    `${pop}()`,
    "peek()",
  ];
  let program;
  if (lang === "python")
    program =
      "CAPACITY = 8\na = [0] * CAPACITY\nfront = 0\ncount = 0\n\n" +
      Object.values(ops).join("\n\n") +
      '\n\nif __name__ == "__main__":\n' +
      calls.map((s) => "    " + s).join("\n");
  else if (lang === "js")
    program =
      "const CAPACITY = 8;\nconst a = new Array(CAPACITY).fill(0);\nlet front = 0, count = 0;\n\n" +
      Object.values(ops).join("\n\n") +
      "\n\n" +
      calls.map((s) => s + ";").join("\n");
  else if (lang === "java")
    program =
      "public class Main {\n    static final int CAPACITY = 8;\n    static int[] a = new int[CAPACITY];\n    static int front = 0, count = 0;\n\n" +
      Object.values(ops)
        .join("\n\n")
        .split("\n")
        .map((s) => "    " + s)
        .join("\n") +
      "\n\n    public static void main(String[] args) {\n" +
      calls.map((s) => "        " + s + ";").join("\n") +
      "\n    }\n}";
  else
    program =
      (lang === "c"
        ? "#include <stdio.h>\n#include <stdbool.h>\n#define CAPACITY 8\n"
        : "#include <iostream>\nusing namespace std;\nconst int CAPACITY = 8;\n") +
      "int a[CAPACITY] = {0};\nint front = 0, count = 0;\n\n" +
      Object.values(ops).join("\n\n") +
      "\n\nint main() {\n" +
      calls.map((s) => "    " + s + ";").join("\n") +
      "\n    return 0;\n}";
  const aliases = {
    insert: push,
    delete: pop,
    deleteFront: "removeFront",
    deleteRear: "removeRear",
  };
  return {
    program,
    operation: (op) => ops[aliases[op] || op] || "",
    note:
      k === "queue"
        ? "Simple array queue: dequeue shifts elements left, O(n)."
        : "Fixed capacity of eight; explicit index and count updates.",
  };
}
