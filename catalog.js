import { newTopics } from "./expansion.js";
import { algorithms } from "./algorithms.js";
import { extras } from "./arrays.js";
const groups = [
  [
    "Sorting",
    "↕",
    "Compare and rearrange data",
    ["bubble", "selection", "insertion", "merge", "quick"],
  ],
  ["Searching", "⌕", "Find values efficiently", ["linear", "binary"]],
  [
    "Arrays",
    "▤",
    "Work with indexed storage",
    ["insert", "delete", "traverse"],
  ],
  [
    "Linked Lists",
    "⇄",
    "Explore nodes and links",
    ["singly", "doubly", "circular"],
  ],
  ["Stacks", "▥", "Last in, first out", ["stack"]],
  [
    "Queues",
    "⇥",
    "First in, first out and variants",
    ["queue", "cqueue", "deque"],
  ],
  ["Trees", "♧", "Hierarchical data structures", ["bst"]],
  ["Graphs", "◇", "Explore paths and connectivity", ["bfs", "dfs", "dijkstra"]],
];
const advanced = {
  singly: ["Singly Linked List", "Each node links to the next node."],
  doubly: ["Doubly Linked List", "Nodes have next and previous links."],
  circular: ["Circular Linked List", "The last node links back to the head."],
  stack: ["Stack", "The last item added is the first removed."],
  queue: ["Queue", "The first item added is the first removed."],
  cqueue: ["Circular Queue", "Reuse fixed capacity through wraparound."],
  deque: ["Deque", "Insert and remove at either end."],
  bst: ["Binary Search Tree", "Maintain ordered left and right subtrees."],
  bfs: ["Breadth First Search", "Visit neighbors before deeper nodes."],
  dfs: ["Depth First Search", "Explore a branch before backtracking."],
  dijkstra: ["Dijkstra", "Find shortest paths with nonnegative weights."],
  battle: ["Algorithm Battle", "Compare operation counts on the same input."],
};
const base = { ...algorithms, ...extras };
export const topics = groups.flatMap(([group, icon, summary, keys]) =>
  keys.map((key) => ({
    key,
    group,
    icon,
    summary,
    name: base[key]?.name ?? advanced[key][0],
    desc: base[key]?.desc ?? advanced[key][1],
    level: [
      "merge",
      "quick",
      "bst",
      "bfs",
      "dfs",
      "dijkstra",
      "battle",
    ].includes(key)
      ? "Intermediate"
      : "Beginner",
    url: (base[key] ? "lab.html" : "advanced.html") + "?topic=" + key,
  })),
);
topics.push(
  ...newTopics.map(([key, name, group, desc]) => ({
    key,
    name,
    group,
    desc,
    icon: "◇",
    summary: desc,
    level: "Intermediate",
    url: "expansion.html?topic=" + key,
  })),
);
export const categories = groups.map(([name, icon, summary]) => ({
  name,
  icon,
  summary,
}));
export function completed() {
  try {
    return JSON.parse(localStorage.getItem("av-completed") || "[]");
  } catch {
    return [];
  }
}
