// Standalone teaching examples. These use the same conventions as the visualizers.
const samples = {
  recursion: {
    c: [
      "long factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}",
      'printf("%ld\\n", factorial(5));',
    ],
    java: [
      "static long factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}",
      "System.out.println(factorial(5));",
    ],
    python: [
      "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)",
      "print(factorial(5))",
    ],
  },
  knapsack: {
    c: [
      "int knapsack(int w[], int v[], int n, int capacity) {\n    int dp[16] = {0};\n    for (int i = 0; i < n; i++) {\n        for (int c = capacity; c >= w[i]; c--) {\n            int take = dp[c - w[i]] + v[i];\n            if (take > dp[c]) dp[c] = take;\n        }\n    }\n    return dp[capacity];\n}",
      'int w[] = {2, 3, 4}, v[] = {4, 5, 7};\nprintf("%d\\n", knapsack(w, v, 3, 7));',
    ],
    java: [
      "static int knapsack(int[] w, int[] v, int capacity) {\n    int[] dp = new int[capacity + 1];\n    for (int i = 0; i < w.length; i++) {\n        for (int c = capacity; c >= w[i]; c--) {\n            int take = dp[c - w[i]] + v[i];\n            if (take > dp[c]) dp[c] = take;\n        }\n    }\n    return dp[capacity];\n}",
      "System.out.println(knapsack(new int[]{2,3,4}, new int[]{4,5,7}, 7));",
    ],
    python: [
      "def knapsack(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for i in range(len(weights)):\n        for c in range(capacity, weights[i] - 1, -1):\n            take = dp[c - weights[i]] + values[i]\n            if take > dp[c]:\n                dp[c] = take\n    return dp[capacity]",
      "print(knapsack([2,3,4], [4,5,7], 7))",
    ],
  },
  hashing: {
    c: [
      "int insert(int table[], int used[], int key) {\n    int i = ((key % 11) + 11) % 11;\n    for (int probes = 0; probes < 11; probes++) {\n        if (!used[i]) {\n            table[i] = key;\n            used[i] = 1;\n            return i;\n        }\n        i = (i + 1) % 11;\n    }\n    return -1;\n}",
      'int table[11] = {0}, used[11] = {0};\nint keys[] = {12,23,34,5};\nfor (int i = 0; i < 4; i++) printf("%d ", insert(table, used, keys[i]));',
    ],
    java: [
      "static int insert(Integer[] table, int key) {\n    int i = ((key % table.length) + table.length) % table.length;\n    for (int probes = 0; probes < table.length; probes++) {\n        if (table[i] == null) {\n            table[i] = key;\n            return i;\n        }\n        i = (i + 1) % table.length;\n    }\n    return -1;\n}",
      'Integer[] table = new Integer[11];\nfor (int key : new int[]{12,23,34,5}) System.out.print(insert(table,key)+" ");',
    ],
    python: [
      "def insert(table, key):\n    i = key % len(table)\n    for _ in range(len(table)):\n        if table[i] is None:\n            table[i] = key\n            return i\n        i = (i + 1) % len(table)\n    return -1",
      'table = [None] * 11\nfor key in [12, 23, 34, 5]:\n    print(insert(table, key), end=" ")',
    ],
  },
  priority: {
    c: [
      "int removeMin(int values[], int priorities[], int *count) {\n    if (*count == 0) return -1;\n    int best = 0;\n    for (int i = 1; i < *count; i++)\n        if (priorities[i] < priorities[best]) best = i;\n    int value = values[best];\n    for (int i = best; i < *count - 1; i++) {\n        values[i] = values[i+1];\n        priorities[i] = priorities[i+1];\n    }\n    (*count)--;\n    return value;\n}",
      'int values[] = {10,20,30,40}, priorities[] = {3,1,2,1}, count = 4;\nwhile (count > 0) printf("%d ", removeMin(values, priorities, &count));',
    ],
    java: [
      "static int removeMin(int[] values, int[] priorities, int count) {\n    int best = 0;\n    for (int i = 1; i < count; i++)\n        if (priorities[i] < priorities[best]) best = i;\n    int value = values[best];\n    for (int i = best; i < count-1; i++) {\n        values[i] = values[i+1];\n        priorities[i] = priorities[i+1];\n    }\n    return value;\n}",
      'int[] values = {10,20,30,40}, priorities = {3,1,2,1};\nfor (int count = 4; count > 0; count--) System.out.print(removeMin(values,priorities,count)+" ");',
    ],
    python: [
      "def remove_min(values, priorities, count):\n    best = 0\n    for i in range(1, count):\n        if priorities[i] < priorities[best]:\n            best = i\n    value = values[best]\n    for i in range(best, count-1):\n        values[i] = values[i+1]\n        priorities[i] = priorities[i+1]\n    return value",
      'values = [10,20,30,40]\npriorities = [3,1,2,1]\nfor count in range(4, 0, -1):\n    print(remove_min(values, priorities, count), end=" ")',
    ],
  },
  queens: {
    c: [
      "int solve(int row, int n, int board[]) {\n    if (row == n) return 1;\n    for (int col = 0; col < n; col++) {\n        int safe = 1;\n        for (int r = 0; r < row; r++)\n            if (board[r] == col || abs(board[r]-col) == row-r) safe = 0;\n        if (safe) {\n            board[row] = col;\n            if (solve(row+1,n,board)) return 1;\n            board[row] = -1;\n        }\n    }\n    return 0;\n}",
      'int board[4] = {-1,-1,-1,-1};\nif (solve(0,4,board)) for (int i=0;i<4;i++) printf("%d ",board[i]);',
    ],
    java: [
      "static boolean solve(int row, int n, int[] board) {\n    if (row == n) return true;\n    for (int col = 0; col < n; col++) {\n        boolean safe = true;\n        for (int r = 0; r < row; r++)\n            if (board[r] == col || Math.abs(board[r]-col) == row-r) safe = false;\n        if (safe) {\n            board[row] = col;\n            if (solve(row+1,n,board)) return true;\n            board[row] = -1;\n        }\n    }\n    return false;\n}",
      'int[] board = {-1,-1,-1,-1};\nif (solve(0,4,board)) for(int col:board) System.out.print(col+" ");',
    ],
    python: [
      "def solve(row, n, board):\n    if row == n:\n        return True\n    for col in range(n):\n        safe = True\n        for r in range(row):\n            if board[r] == col or abs(board[r]-col) == row-r:\n                safe = False\n        if safe:\n            board[row] = col\n            if solve(row+1, n, board):\n                return True\n            board[row] = -1\n    return False",
      "board = [-1] * 4\nif solve(0, 4, board):\n    print(*board)",
    ],
  },
};
export function expansionExample(key, lang) {
  const entry = samples[key]?.[lang === "cpp" ? "c" : lang];
  if (!entry) return null;
  const [operation, main] = entry;
  let program;
  if (lang === "python") program = operation + "\n\n" + main;
  else if (lang === "java")
    program =
      "public class Main {\n" +
      operation
        .split("\n")
        .map((l) => "    " + l)
        .join("\n") +
      "\n\n    public static void main(String[] args) {\n" +
      main
        .split("\n")
        .map((l) => "        " + l)
        .join("\n") +
      "\n    }\n}";
  else
    program =
      "#include <stdio.h>\n#include <stdlib.h>\n\n" +
      operation +
      "\n\nint main(void) {\n" +
      main
        .split("\n")
        .map((l) => "    " + l)
        .join("\n") +
      "\n    return 0;\n}";
  return { operation, program };
}
export const expandedLanguageKeys = Object.keys(samples);
