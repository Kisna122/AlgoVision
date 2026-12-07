import { cReference, cFull } from "./c-basic.js";
// Fixed storage + logical length: avoid built-in insertion/removal methods.
export function arrayExample(k, l) {
  if (!["insert", "delete"].includes(k)) return null;
  const ins = k === "insert";
  let code, program;
  if (l === "c") return { reference: cReference(k), program: cFull(k) };
  if (l === "cpp") {
    code = ins
      ? `void insert(int a[], int &n, int capacity, int pos, int value) {
    if (n == capacity || pos < 0 || pos > n) return;
    for (int i = n; i > pos; i--)
        a[i] = a[i - 1];
    a[pos] = value;
    n++;
}`
      : `void erase(int a[], int &n, int pos) {
    if (pos < 0 || pos >= n) return;
    for (int i = pos; i < n - 1; i++)
        a[i] = a[i + 1];
    n--;
}`;
    program =
      "#include <iostream>\nusing namespace std;\n\n" +
      code +
      "\n\nint main() {\n    int a[20] = {8, 3, 4, 1};\n    int n = 4;\n    " +
      (ins ? "insert(a, n, 20, 1, 7);" : "erase(a, n, 1);") +
      '\n    for (int i = 0; i < n; i++) cout << a[i] << " ";\n    return 0;\n}';
  } else if (l === "python") {
    code = ins
      ? `def insert(a, n, capacity, pos, value):
    if n == capacity or pos < 0 or pos > n:
        return n
    for i in range(n, pos, -1):
        a[i] = a[i - 1]
    a[pos] = value
    return n + 1`
      : `def erase(a, n, pos):
    if pos < 0 or pos >= n:
        return n
    for i in range(pos, n - 1):
        a[i] = a[i + 1]
    return n - 1`;
    program =
      code +
      "\n\na = [0] * 20\na[0], a[1], a[2], a[3] = 8, 3, 4, 1\nn = 4\n" +
      (ins ? "n = insert(a, n, 20, 1, 7)" : "n = erase(a, n, 1)") +
      '\nfor i in range(n):\n    print(a[i], end=" ")';
  } else {
    const j = l === "java";
    code = ins
      ? `${j ? "static int" : "function"} insert(${j ? "int[] a, int n, int capacity, int pos, int value" : "a, n, capacity, pos, value"}) {
    if (n == capacity || pos < 0 || pos > n) return n;
    for (${j ? "int" : "let"} i = n; i > pos; i--)
        a[i] = a[i - 1];
    a[pos] = value;
    return n + 1;
}`
      : `${j ? "static int" : "function"} erase(${j ? "int[] a, int n, int pos" : "a, n, pos"}) {
    if (pos < 0 || pos >= n) return n;
    for (${j ? "int" : "let"} i = pos; i < n - 1; i++)
        a[i] = a[i + 1];
    return n - 1;
}`;
    let call = ins ? "n = insert(a, n, 20, 1, 7);" : "n = erase(a, n, 1);";
    let init = "a[0] = 8; a[1] = 3; a[2] = 4; a[3] = 1;";
    program = j
      ? "public class Main {\n" +
        code
          .split("\n")
          .map((x) => "    " + x)
          .join("\n") +
        "\n\n    public static void main(String[] args) {\n        int[] a = new int[20];\n        " +
        init +
        "\n        int n = 4;\n        " +
        call +
        '\n        for (int i = 0; i < n; i++) System.out.print(a[i] + " ");\n    }\n}'
      : code +
        "\n\nconst a = new Array(20).fill(0);\n" +
        init +
        "\nlet n = 4;\n" +
        call +
        "\nfor (let i = 0; i < n; i++) console.log(a[i]);";
  }
  return {
    program,
    reference: {
      code: code.split("\n"),
      map: ins
        ? l === "python"
          ? { 1: 1, 3: 4, 4: 5 }
          : { 1: 1, 3: 3, 4: 4 }
        : l === "python"
          ? { 1: 1, 2: 4, 3: 5 }
          : { 1: 1, 2: 3, 3: 4 },
    },
  };
}
