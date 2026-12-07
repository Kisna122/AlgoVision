// Node-based teaching examples; generated from the same pointer algorithms in each language.
export function listExamples(k, lang) {
  const d = k === "doubly",
    c = k === "circular";
  if (lang === "cpp" || lang === "c") return null;
  const py = lang === "python",
    java = lang === "java";
  let ops = {};
  if (py) {
    ops.insert = `def insert(pos, value):
    global head, tail, count
    if pos < 0 or pos > count:
        return
    node = Node(value)
    before = None
    after = head
    for i in range(pos):
        before = after
        after = after.next
    if pos == count:
        after = None
    node.next = after
    if before is None:
        head = node
    else:
        before.next = node
${d ? "    node.prev = before\n    if after is not None:\n        after.prev = node\n" : ""}    if pos == count:
        tail = node
    count += 1${c ? "\n    tail.next = head" : ""}`;
    ops.erase = `def erase(pos):
    global head, tail, count
    if pos < 0 or pos >= count:
        return
    before = None
    node = head
    for i in range(pos):
        before = node
        node = node.next
    after = None if pos == count - 1 else node.next
    if before is None:
        head = after
    else:
        before.next = after
${d ? "    if after is not None:\n        after.prev = before\n" : ""}    if pos == count - 1:
        tail = before
    count -= 1${c ? "\n    if tail is not None:\n        tail.next = head" : ""}`;
    ops.reverse = `def reverse():
    global head, tail
    if head is None:
        return
${c ? "    tail.next = None\n" : ""}    previous = None
    current = head
    while current is not None:
        following = current.next
        current.next = previous
${d ? "        current.prev = following\n" : ""}        previous = current
        current = following
    head, tail = tail, head${c ? "\n    tail.next = head" : ""}`;
    ops.traverse = `def traverse():
    current = head
    for i in range(count):
        print(current.data)
        current = current.next`;
    if (d)
      ops.backward = `def backward():
    current = tail
    while current is not None:
        print(current.data)
        current = current.prev`;
    ops.search = `def search(value):
    current = head
    for i in range(count):
        if current.data == value:
            return i
        current = current.next
    return -1`;
    ops.sort = `def sort():
    for i in range(count - 1):
        current = head
        for j in range(count - i - 1):
            if current.data > current.next.data:
                temp = current.data
                current.data = current.next.data
                current.next.data = temp
            current = current.next`;
    ops.size = "def size():\n    return count";
    ops.empty = "def empty():\n    return count == 0";
    ops.clear =
      "def clear():\n    global head, tail, count\n    head = tail = None\n    count = 0";
  } else {
    const v = java ? "Node" : "let",
      i = java ? "int" : "let";
    const fn = (name, args, body, ret = "void") =>
      (java ? "static " + ret : "function") +
      " " +
      name +
      "(" +
      args.map((x) => (java ? "int " + x : x)).join(", ") +
      ") {\n" +
      body +
      "\n}";
    const print = (x) =>
      java ? `System.out.println(${x});` : `console.log(${x});`;
    ops.insert = fn(
      "insert",
      ["pos", "value"],
      `    if (pos < 0 || pos > count) return;
    ${v} node = new Node(value);
    ${v} before = null, after = head;
    for (${i} j = 0; j < pos; j++) {
        before = after;
        after = after.next;
    }
    if (pos == count) after = null;
    node.next = after;
    if (before == null) head = node;
    else before.next = node;
${d ? "    node.prev = before;\n    if (after != null) after.prev = node;\n" : ""}    if (pos == count) tail = node;
    count++;${c ? "\n    tail.next = head;" : ""}`,
    );
    ops.erase = fn(
      "erase",
      ["pos"],
      `    if (pos < 0 || pos >= count) return;
    ${v} before = null, node = head;
    for (${i} j = 0; j < pos; j++) {
        before = node;
        node = node.next;
    }
    ${v} after = pos == count - 1 ? null : node.next;
    if (before == null) head = after;
    else before.next = after;
${d ? "    if (after != null) after.prev = before;\n" : ""}    if (pos == count - 1) tail = before;
    count--;${c ? "\n    if (tail != null) tail.next = head;" : ""}`,
    );
    ops.reverse = fn(
      "reverse",
      [],
      `    if (head == null) return;
${c ? "    tail.next = null;\n" : ""}    ${v} previous = null, current = head;
    while (current != null) {
        ${v} following = current.next;
        current.next = previous;
${d ? "        current.prev = following;\n" : ""}        previous = current;
        current = following;
    }
    tail = head;
    head = previous;${c ? "\n    tail.next = head;" : ""}`,
    );
    ops.traverse = fn(
      "traverse",
      [],
      `    ${v} current = head;
    for (${i} j = 0; j < count; j++) {
        ${print("current.data")}
        current = current.next;
    }`,
    );
    if (d)
      ops.backward = fn(
        "backward",
        [],
        `    ${v} current = tail;
    while (current != null) {
        ${print("current.data")}
        current = current.prev;
    }`,
      );
    ops.search = fn(
      "search",
      ["value"],
      `    ${v} current = head;
    for (${i} j = 0; j < count; j++) {
        if (current.data == value) return j;
        current = current.next;
    }
    return -1;`,
      "int",
    );
    ops.sort = fn(
      "sort",
      [],
      `    for (${i} j = 0; j < count - 1; j++) {
        ${v} current = head;
        for (${i} m = 0; m < count - j - 1; m++) {
            if (current.data > current.next.data) {
                ${i} temp = current.data;
                current.data = current.next.data;
                current.next.data = temp;
            }
            current = current.next;
        }
    }`,
    );
    ops.size = fn("size", [], "    return count;", "int");
    ops.empty = fn("empty", [], "    return count == 0;", "boolean");
    ops.clear = fn("clear", [], "    head = tail = null;\n    count = 0;");
  }
  const calls = [
    "insert(0, 30)",
    "insert(1, 10)",
    "insert(1, 20)",
    "traverse()",
    "erase(1)",
    "reverse()",
    "sort()",
    "traverse()",
    ...(d ? ["backward()"] : []),
  ];
  let program = py
    ? `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None${d ? "\n        self.prev = None" : ""}\n\nhead = tail = None\ncount = 0\n\n` +
      Object.values(ops).join("\n\n") +
      '\n\nif __name__ == "__main__":\n' +
      calls.map((x) => "    " + x).join("\n")
    : java
      ? "public class Main {\n    static class Node {\n        int data;\n        Node next" +
        (d ? ", prev" : "") +
        ";\n        Node(int value) { data = value; }\n    }\n    static Node head, tail;\n    static int count = 0;\n\n" +
        Object.values(ops)
          .join("\n\n")
          .split("\n")
          .map((x) => "    " + x)
          .join("\n") +
        "\n    public static void main(String[] args) {\n" +
        calls.map((x) => "        " + x + ";").join("\n") +
        "\n    }\n}"
      : `class Node {\n    constructor(data) {\n        this.data = data;\n        this.next = null;${d ? "\n        this.prev = null;" : ""}\n    }\n}\nlet head = null, tail = null, count = 0;\n\n` +
        Object.values(ops).join("\n\n") +
        "\n\n" +
        calls.map((x) => x + ";").join("\n");
  const aliases = {
    insertFront: "insert",
    insertRear: "insert",
    delete: "erase",
    deleteFront: "erase",
    deleteRear: "erase",
  };
  const call = {
    insertFront: "insert(0, value)",
    insertRear: "insert(count, value)",
    deleteFront: "erase(0)",
    deleteRear: "erase(count - 1)",
  };
  return {
    program,
    operation: (op) =>
      (call[op] ? (py ? "# " : "// ") + call[op] + "\n\n" : "") +
      (ops[aliases[op] || op] || ""),
    note: "Explicit node references; position-based operations traverse the links.",
  };
}
