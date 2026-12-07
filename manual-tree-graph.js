export function treeGraphExamples(k, l) {
  if (!["python", "js", "java"].includes(l)) return null;
  const py = l === "python",
    j = l === "java";
  let ops = {},
    prefix = "",
    calls = [];
  if (k === "bst") {
    if (py) {
      prefix =
        "class Node:\n    def __init__(self, value):\n        self.data = value\n        self.left = self.right = None\n";
      ops.insert = `def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.data:
        root.left = insert(root.left, value)
    else:
        root.right = insert(root.right, value)
    return root`;
      ops.delete = `def erase(root, value):
    if root is None:
        return None
    if value < root.data:
        root.left = erase(root.left, value)
    elif value > root.data:
        root.right = erase(root.right, value)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        successor = root.right
        while successor.left is not None:
            successor = successor.left
        root.data = successor.data
        root.right = erase(root.right, successor.data)
    return root`;
      for (const n of ["inorder", "preorder", "postorder"])
        ops[n] =
          `def ${n}(root):\n    if root is None:\n        return\n` +
          {
            inorder: [
              `${n}(root.left)`,
              "print(root.data)",
              `${n}(root.right)`,
            ],
            preorder: [
              "print(root.data)",
              `${n}(root.left)`,
              `${n}(root.right)`,
            ],
            postorder: [
              `${n}(root.left)`,
              `${n}(root.right)`,
              "print(root.data)",
            ],
          }[n]
            .map((x) => "    " + x)
            .join("\n");
      calls = [
        "root = None",
        "for value in [8, 3, 10, 1, 6]:",
        "    root = insert(root, value)",
        "inorder(root)",
        "root = erase(root, 8)",
        "preorder(root)",
        "postorder(root)",
      ];
    } else {
      prefix = j
        ? "static class Node {\n    int data;\n    Node left, right;\n    Node(int value) { data = value; }\n}"
        : "class Node {\n    constructor(value) {\n        this.data = value;\n        this.left = this.right = null;\n    }\n}";
      const fn = (n, a, b, r = "void") =>
        `${j ? "static " + r : "function"} ${n}(${a}) {\n${b}\n}`;
      let args = j ? "Node root, int value" : "root, value";
      ops.insert = fn(
        "insert",
        args,
        `    if (root == null) return new Node(value);
    if (value < root.data) root.left = insert(root.left, value);
    else root.right = insert(root.right, value);
    return root;`,
        "Node",
      );
      ops.delete = fn(
        "erase",
        args,
        `    if (root == null) return null;
    if (value < root.data) root.left = erase(root.left, value);
    else if (value > root.data) root.right = erase(root.right, value);
    else {
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        ${j ? "Node" : "let"} successor = root.right;
        while (successor.left != null) successor = successor.left;
        root.data = successor.data;
        root.right = erase(root.right, successor.data);
    }
    return root;`,
        "Node",
      );
      for (const n of ["inorder", "preorder", "postorder"]) {
        const p = j
          ? "System.out.println(root.data);"
          : "console.log(root.data);";
        ops[n] = fn(
          n,
          j ? "Node root" : "root",
          "    if (root == null) return;\n" +
            {
              inorder: [`${n}(root.left);`, p, `${n}(root.right);`],
              preorder: [p, `${n}(root.left);`, `${n}(root.right);`],
              postorder: [`${n}(root.left);`, `${n}(root.right);`, p],
            }[n]
              .map((x) => "    " + x)
              .join("\n"),
        );
      }
      calls = [
        `${j ? "Node" : "let"} root = null;`,
        j
          ? "for (int value : new int[]{8, 3, 10, 1, 6}) root = insert(root, value);"
          : "for (const value of [8, 3, 10, 1, 6]) root = insert(root, value);",
        "inorder(root);",
        "root = erase(root, 8);",
        "preorder(root);",
        "postorder(root);",
      ];
    }
  } else {
    // Matrix-based reference algorithms, with explicit frontier scans.
    const dij = k === "dijkstra",
      dfs = k === "dfs";
    if (py) {
      prefix =
        "graph = [[0, 2, 5, 0, 0],\n         [2, 0, 0, 1, 0],\n         [5, 0, 0, 0, 2],\n         [0, 1, 0, 0, 3],\n         [0, 0, 2, 3, 0]]";
      ops.run = dij
        ? `def dijkstra(graph, start):
    n = len(graph)
    dist = [float('inf')] * n
    visited = [False] * n
    dist[start] = 0
    for step in range(n):
        u = -1
        for i in range(n):
            if not visited[i] and (u == -1 or dist[i] < dist[u]):
                u = i
        if u == -1 or dist[u] == float('inf'):
            break
        visited[u] = True
        for v in range(n):
            if graph[u][v] > 0 and dist[u] + graph[u][v] < dist[v]:
                dist[v] = dist[u] + graph[u][v]
    print(dist)`
        : `def ${k}(graph, start):
    n = len(graph)
    visited = [False] * n
    frontier = [0] * (n * n + 1)
    front = 0
    rear = 1
    frontier[0] = start
    while front < rear:
${dfs ? "        rear -= 1\n        u = frontier[rear]" : "        u = frontier[front]\n        front += 1"}
        if visited[u]:
            continue
        visited[u] = True
        print(u)
        for v in range(n):
            if graph[u][v] > 0 and not visited[v]:
                frontier[rear] = v
                rear += 1`;
      calls = [`${k}(graph, 0)`];
    } else {
      const v = j ? "int" : "let";
      prefix = j
        ? "static int[][] graph = {{0,2,5,0,0},{2,0,0,1,0},{5,0,0,0,2},{0,1,0,0,3},{0,0,2,3,0}};"
        : "const graph = [[0,2,5,0,0],[2,0,0,1,0],[5,0,0,0,2],[0,1,0,0,3],[0,0,2,3,0]];";
      const print = (x) =>
        j ? `System.out.println(${x});` : `console.log(${x});`;
      const sig = `${j ? "static void" : "function"} ${k}(${j ? "int[][] graph, int start" : "graph, start"}) {`;
      ops.run = dij
        ? `${sig}
    ${v} n = graph.length;
    ${j ? "int[] dist = new int[n];" : "let dist = new Array(n);"}
    ${j ? "boolean[] visited = new boolean[n];" : "let visited = new Array(n).fill(false);"}
    for (${v} i = 0; i < n; i++) dist[i] = 1000000000;
    dist[start] = 0;
    for (${v} step = 0; step < n; step++) {
        ${v} u = -1;
        for (${v} i = 0; i < n; i++) {
            if (!visited[i] && (u == -1 || dist[i] < dist[u])) u = i;
        }
        if (u == -1 || dist[u] == 1000000000) break;
        visited[u] = true;
        for (${v} w = 0; w < n; w++) {
            if (graph[u][w] > 0 && dist[u] + graph[u][w] < dist[w]) {
                dist[w] = dist[u] + graph[u][w];
            }
        }
    }
    for (${v} i = 0; i < n; i++) ${print("dist[i]")}
}`
        : `${sig}
    ${v} n = graph.length;
    ${j ? "boolean[] visited = new boolean[n];" : "let visited = new Array(n).fill(false);"}
    ${j ? "int[] frontier = new int[n*n+1];" : "let frontier = new Array(n*n+1);"}
    ${v} front = 0, rear = 1;
    frontier[0] = start;
    while (front < rear) {
        ${v} u = frontier[${dfs ? "--rear" : "front++"}];
        if (visited[u]) continue;
        visited[u] = true;
        ${print("u")}
        for (${v} w = 0; w < n; w++) {
            if (graph[u][w] > 0 && !visited[w]) frontier[rear++] = w;
        }
    }
}`;
      calls = [`${k}(graph, 0);`];
    }
  }
  let program = prefix + "\n\n" + Object.values(ops).join("\n\n");
  if (j)
    program =
      "public class Main {\n" +
      program
        .split("\n")
        .map((x) => "    " + x)
        .join("\n") +
      "\n    public static void main(String[] args) {\n" +
      calls.map((x) => "        " + x).join("\n") +
      "\n    }\n}";
  else program += "\n\n" + calls.join("\n");
  return {
    program,
    operation: (op) => ops[op] || ops.run || "",
    note:
      k === "bst"
        ? "Explicit node references and recursive tree operations."
        : "Reference uses an adjacency matrix (positive weights; zero means no edge); visualizer uses a grid. Matrix traversal is O(V²).",
  };
}
