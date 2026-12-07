// Head is the top. Input is supplied bottom-to-top, as in the array lab.
export function stackTrace(input, op, value, previous) {
  let top = null,
    nextId = previous?.nextId ?? 0,
    count = 0,
    frames = [],
    visited = [];
  function push(v, id = nextId++) {
    top = { id, v, next: top };
    count++;
  }
  if (previous)
    for (const node of [...previous.stackNodes].reverse())
      push(node.v, node.id);
  else for (const v of input) push(v);
  function emit(message, active = [], phase = "") {
    const stackNodes = [];
    for (let p = top; p; p = p.next)
      stackNodes.push({ id: p.id, v: p.v, next: p.next?.id ?? null });
    frames.push({
      stackNodes,
      nextId,
      a: stackNodes.map((p) => p.v).reverse(),
      active,
      visited: [...visited],
      nodes: [],
      edges: [],
      path: [],
      message,
      phase,
    });
  }
  emit("Initial linked stack", [], "initial");
  if (op === "insert") {
    emit(
      "Create a new node whose next reference will point to the current top",
      [],
      "allocate",
    );
    push(value);
    emit("Assign top to the new node", [count - 1], "push");
  } else if (op === "delete") {
    if (!top) emit("Underflow: stack is empty", [], "guard");
    else {
      emit("Save current top before unlinking it", [count - 1], "inspect");
      let removed = top.v;
      top = top.next;
      count--;
      emit(
        "Removed " + removed + "; top now points to the next node",
        count ? [count - 1] : [],
        "pop",
      );
    }
  } else if (op === "peek")
    emit(
      top ? "Top value: " + top.v : "Underflow: stack is empty",
      top ? [count - 1] : [],
      "peek",
    );
  else if (op === "clear") {
    while (top) {
      top = top.next;
      count--;
      emit(
        "Advance top and release the old node",
        count ? [count - 1] : [],
        "clear",
      );
    }
  } else if (op === "size" || op === "empty")
    emit(op === "size" ? "Size: " + count : "Empty: " + !top, [], "query");
  else {
    let i = count - 1;
    for (let p = top; p; p = p.next, i--) {
      visited.push(i);
      emit("Visit " + p.v, [i], "traverse");
    }
    emit("Traversal complete", [], "done");
  }
  return frames;
}
const templates = {
  cpp: {
    head: "#include <iostream>\nusing namespace std;\n\nstruct Node { int data; Node* next; };\nNode* top = nullptr;\nint count = 0;",
    push: "void push(int value) {\n    Node* node = new Node{value, top};\n    top = node;\n    count++;\n}",
    pop: "void pop() {\n    if (top == nullptr) return;\n    Node* old = top;\n    top = top->next;\n    delete old;\n    count--;\n}",
    peek: 'void peek() {\n    if (top != nullptr) cout << top->data << "\\n";\n}',
    traverse:
      'void traverse() {\n    for (Node* p = top; p != nullptr; p = p->next)\n        cout << p->data << " ";\n}',
    size: "int size() { return count; }",
    empty: "bool empty() { return top == nullptr; }",
    clear: "void clear() {\n    while (top != nullptr) pop();\n}",
    end: "int main() {\n    push(10); push(20); push(30);\n    pop(); peek(); traverse(); clear();\n    return 0;\n}",
  },
  c: {
    head: "#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\ntypedef struct Node { int data; struct Node* next; } Node;\nNode* top = NULL;\nint count = 0;",
    push: "void push(int value) {\n    Node* node = malloc(sizeof *node);\n    if (!node) return;\n    node->data = value;\n    node->next = top;\n    top = node;\n    count++;\n}",
    pop: "void pop(void) {\n    if (top == NULL) return;\n    Node* old = top;\n    top = top->next;\n    free(old);\n    count--;\n}",
    peek: 'void peek(void) {\n    if (top != NULL) printf("%d\\n", top->data);\n}',
    traverse:
      'void traverse(void) {\n    for (Node* p = top; p != NULL; p = p->next)\n        printf("%d ", p->data);\n}',
    size: "int size(void) { return count; }",
    empty: "bool empty(void) { return top == NULL; }",
    clear: "void clear(void) {\n    while (top != NULL) pop();\n}",
    end: "int main(void) {\n    push(10); push(20); push(30);\n    pop(); peek(); traverse(); clear();\n    return 0;\n}",
  },
  python: {
    head: "class Node:\n    def __init__(self, data, next_node):\n        self.data = data\n        self.next = next_node\n\ntop = None\ncount = 0",
    push: "def push(value):\n    global top, count\n    node = Node(value, top)\n    top = node\n    count += 1",
    pop: "def pop():\n    global top, count\n    if top is None:\n        return\n    top = top.next\n    count -= 1",
    peek: "def peek():\n    if top is not None:\n        print(top.data)",
    traverse:
      "def traverse():\n    p = top\n    while p is not None:\n        print(p.data)\n        p = p.next",
    size: "def size():\n    return count",
    empty: "def empty():\n    return top is None",
    clear: "def clear():\n    while top is not None:\n        pop()",
    end: 'if __name__ == "__main__":\n    push(10)\n    push(20)\n    push(30)\n    pop()\n    peek()\n    traverse()\n    clear()',
  },
  js: {
    head: "class Node {\n    constructor(data, next) {\n        this.data = data;\n        this.next = next;\n    }\n}\nlet top = null;\nlet count = 0;",
    push: "function push(value) {\n    const node = new Node(value, top);\n    top = node;\n    count++;\n}",
    pop: "function pop() {\n    if (top === null) return;\n    top = top.next;\n    count--;\n}",
    peek: "function peek() {\n    if (top !== null) console.log(top.data);\n}",
    traverse:
      "function traverse() {\n    for (let p = top; p !== null; p = p.next)\n        console.log(p.data);\n}",
    size: "function size() { return count; }",
    empty: "function empty() { return top === null; }",
    clear: "function clear() {\n    while (top !== null) pop();\n}",
    end: "push(10);\npush(20);\npush(30);\npop();\npeek();\ntraverse();\nclear();",
  },
  java: {
    head: "public class Main {\n    static class Node {\n        int data; Node next;\n        Node(int data, Node next) {\n            this.data = data; this.next = next;\n        }\n    }\n    static Node top = null;\n    static int count = 0;",
    push: "static void push(int value) {\n    Node node = new Node(value, top);\n    top = node;\n    count++;\n}",
    pop: "static void pop() {\n    if (top == null) return;\n    top = top.next;\n    count--;\n}",
    peek: "static void peek() {\n    if (top != null) System.out.println(top.data);\n}",
    traverse:
      "static void traverse() {\n    for (Node p = top; p != null; p = p.next)\n        System.out.println(p.data);\n}",
    size: "static int size() { return count; }",
    empty: "static boolean empty() { return top == null; }",
    clear: "static void clear() {\n    while (top != null) pop();\n}",
    end: "    public static void main(String[] args) {\n        push(10); push(20); push(30);\n        pop(); peek(); traverse(); clear();\n    }\n}",
  },
};
export function linkedStackExample(lang) {
  const t = templates[lang] || templates.cpp;
  const ops = ["push", "pop", "peek", "traverse", "size", "empty", "clear"];
  return {
    program: [
      t.head,
      ...ops.map((k) =>
        lang === "java"
          ? t[k]
              .split("\n")
              .map((x) => "    " + x)
              .join("\n")
          : t[k],
      ),
      t.end,
    ].join("\n\n"),
    operation: (op) => t[{ insert: "push", delete: "pop" }[op] || op] || "",
    note: "Linked stack: top is the head node. Push, pop and peek are O(1); traversal is O(n). No fixed array capacity.",
  };
}
