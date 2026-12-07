import { advancedProgram } from "./programs.js";
import { treeGraphExamples } from "./manual-tree-graph.js";
export function cAdvanced(k) {
  if (["singly", "doubly", "circular"].includes(k)) {
    let program = advancedProgram(k)
      .replace(
        /^.*?struct Node \{/s,
        "#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\n\ntypedef struct Node {",
      )
      .replace(/    Node\* next;/, "    struct Node* next;")
      .replace(/    Node\* prev;/, "    struct Node* prev;")
      .replace(/    Node\(int v\).*\n/, "")
      .replace("};\nclass List {", "} Node;\n")
      .replace("public:\n", "")
      .replace(/\) const/g, ")")
      .replaceAll("nullptr", "NULL")
      .replace(
        "Node* p = new Node(value);",
        "Node* p = malloc(sizeof *p);\n        if (p == NULL) return;\n        p->data = value;",
      )
      .replace(
        "Node* before = pos == 0 ? NULL : at(pos-1);\n        Node* after = at(pos);",
        "Node* before = NULL;\n        Node* after = head;\n        for (int i = 0; i < pos; ++i) {\n            before = after;\n            after = after->next;\n        }\n        if (pos == n) after = NULL;",
      )
      .replace(
        "Node* p = at(pos);\n        if (!p) return;\n        Node* before = pos == 0 ? NULL : at(pos-1);",
        "if (pos < 0 || pos >= n) return;\n        Node* before = NULL;\n        Node* p = head;\n        for (int i = 0; i < pos; ++i) {\n            before = p;\n            p = p->next;\n        }",
      )
      .replace("delete p;", "free(p);")
      .replaceAll('cout << p->data << " ";', 'printf("%d ", p->data);')
      .replaceAll('cout << "\\n";', 'printf("\\n");')
      .replace(
        "swap(head, tail);",
        "Node* oldHead = head;\n        head = tail;\n        tail = oldHead;",
      )
      .replace(
        "if(p->data>p->next->data) swap(p->data,p->next->data);",
        "if (p->data > p->next->data) {\n                    int temp = p->data;\n                    p->data = p->next->data;\n                    p->next->data = temp;\n                }",
      )
      .replace("    ~List() { clear(); }\n};", "")
      .replace("    List list;\n", "")
      .replaceAll("list.", "")
      .replace(
        'cout << "Index: " << search(10) << "\\n";',
        'printf("Index: %d\\n", search(10));',
      )
      .replace("    return 0;\n}", "    clear();\n    return 0;\n}");
    const alias = {
      insertFront: "insert",
      insertRear: "insert",
      delete: "erase",
      deleteFront: "erase",
      deleteRear: "erase",
      reverse: "reverseLinks",
      sort: "bubbleSort",
    };
    return {
      program,
      operation: (op) => {
        const n = alias[op] || op;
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
          depth +=
            (x.match(/\{/g) || []).length - (x.match(/\}/g) || []).length;
          if (!depth) break;
        }
        let call = {
          insertFront: "insert(0, value);",
          insertRear: "insert(n, value);",
          deleteFront: "erase(0);",
          deleteRear: "erase(n - 1);",
        }[op];
        return (call ? "// " + call + "\n\n" : "") + out.join("\n");
      },
      note: "Manual pointer operations with malloc and free.",
    };
  }
  if (k === "bst") {
    const ops = {
      insert: `Node* insert(Node* root, int value) {
    if (root == NULL) {
        Node* node = malloc(sizeof *node);
        if (node == NULL) exit(EXIT_FAILURE);
        node->data = value;
        node->left = node->right = NULL;
        return node;
    }
    if (value < root->data) root->left = insert(root->left, value);
    else root->right = insert(root->right, value);
    return root;
}`,
      delete: `Node* erase(Node* root, int value) {
    if (root == NULL) return NULL;
    if (value < root->data) root->left = erase(root->left, value);
    else if (value > root->data) root->right = erase(root->right, value);
    else {
        if (root->left == NULL || root->right == NULL) {
            Node* child = root->left ? root->left : root->right;
            free(root);
            return child;
        }
        Node* successor = root->right;
        while (successor->left != NULL) successor = successor->left;
        root->data = successor->data;
        root->right = erase(root->right, successor->data);
    }
    return root;
}`,
    };
    for (const n of ["inorder", "preorder", "postorder"])
      ops[n] =
        `void ${n}(Node* root) {\n    if (root == NULL) return;\n` +
        {
          inorder: [
            `${n}(root->left);`,
            'printf("%d ", root->data);',
            `${n}(root->right);`,
          ],
          preorder: [
            'printf("%d ", root->data);',
            `${n}(root->left);`,
            `${n}(root->right);`,
          ],
          postorder: [
            `${n}(root->left);`,
            `${n}(root->right);`,
            'printf("%d ", root->data);',
          ],
        }[n]
          .map((x) => "    " + x)
          .join("\n") +
        "\n}";
    return {
      program:
        "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node *left, *right;\n} Node;\n\n" +
        Object.values(ops).join("\n\n") +
        "\n\nvoid clear(Node* root) {\n    if (root == NULL) return;\n    clear(root->left);\n    clear(root->right);\n    free(root);\n}\n\nint main(void) {\n    Node* root = NULL;\n    int a[] = {8, 3, 10, 1, 6};\n    for (int i = 0; i < 5; i++) root = insert(root, a[i]);\n    inorder(root);\n    root = erase(root, 8);\n    preorder(root);\n    postorder(root);\n    clear(root);\n    return 0;\n}",
      operation: (op) => ops[op],
      note: "Manual node allocation, recursive tree operations and memory release.",
    };
  }
  if (["bfs", "dfs", "dijkstra"].includes(k)) {
    let operation = treeGraphExamples(k, "java")
      .operation("run")
      .replace(
        "static void " + k + "(int[][] graph, int start)",
        "void " + k + "(int graph[5][5], int start)",
      )
      .replace("int n = graph.length;", "int n = 5;")
      .replace("int[] dist = new int[n];", "int dist[5];")
      .replace(
        "boolean[] visited = new boolean[n];",
        "bool visited[5] = {false};",
      )
      .replace("int[] frontier = new int[n*n+1];", "int frontier[26];")
      .replace(/System\.out\.println\((.*?)\);/g, 'printf("%d\\n", $1);');
    return {
      program:
        "#include <stdio.h>\n#include <stdbool.h>\n\n" +
        operation +
        "\n\nint main(void) {\n    int graph[5][5] = {{0,2,5,0,0},{2,0,0,1,0},{5,0,0,0,2},{0,1,0,0,3},{0,0,2,3,0}};\n    " +
        k +
        "(graph, 0);\n    return 0;\n}",
      operation: () => operation,
      note: "Adjacency matrix reference, explicit frontier or minimum-distance scan; O(V²). Lab uses a grid.",
    };
  }
  return null;
}
