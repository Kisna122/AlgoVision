import { content } from "./expansion-content.js";
import { topics } from "./catalog.js";
export const sections = [
  [
    "arrays",
    "Arrays",
    "▤",
    "Indexed collection of elements stored in contiguous memory.",
    "Array indexing starts at zero. Access an element by index, shift elements for insertion or deletion, and visit elements sequentially for traversal.",
    "Random access, insertion, deletion, traversal, searching and sorting.",
    [
      ["Array operations", ["insert", "delete", "traverse"]],
      ["Searching", ["linear", "binary"]],
      ["Sorting", ["bubble", "selection", "insertion", "merge", "quick"]],
    ],
  ],
  [
    "linked",
    "Linked Lists",
    "⇄",
    "A collection of nodes connected by references or pointers.",
    "Start at the head, follow links to reach a node, and update neighboring links when inserting or deleting.",
    "Insertion, deletion, traversal and pointer manipulation.",
    [["Types and operations", ["singly", "doubly", "circular"]]],
  ],
  [
    "stack",
    "Stack",
    "▥",
    "A linear structure following Last In, First Out (LIFO).",
    "Push adds at the top, pop removes the top, and peek reads the top without removing it.",
    "Push, pop, peek and traversal.",
    [["Stack operations", ["stack"]]],
  ],
  [
    "queue",
    "Queue",
    "⇥",
    "A linear structure commonly following First In, First Out (FIFO).",
    "Enqueue adds at the rear and dequeue removes from the front. A circular queue reuses slots; a deque supports both ends.",
    "Enqueue, dequeue, peek and traversal.",
    [["Queue variants", ["queue", "cqueue", "deque"]]],
  ],
  [
    "trees",
    "Trees",
    "♧",
    "A hierarchical structure consisting of nodes and edges.",
    "A binary search tree compares keys to choose left or right subtrees. Traversals visit nodes in a prescribed order.",
    "Insertion, deletion, inorder, preorder and postorder.",
    [["Binary search tree", ["bst"]]],
  ],
  [
    "graphs",
    "Graphs",
    "◇",
    "A set of vertices connected by edges.",
    "Represent neighboring vertices, maintain a frontier and track visited vertices or tentative distances.",
    "Breadth-first search, depth-first search and shortest paths.",
    [["Graph algorithms", ["bfs", "dfs", "dijkstra"]]],
  ],
].map(([id, name, icon, definition, working, operations, groups]) => ({
  id,
  name,
  icon,
  definition,
  working,
  operations,
  groups,
}));
export const topicByKey = (k) => topics.find((t) => t.key === k);
export const sectionFor = (k) =>
  sections.find((s) => s.groups.some(([, keys]) => keys.includes(k)));
export const lessons = {
  insert: [
    "Choose a valid index from 0 through the current length.",
    "Shift elements at and after that index one slot to the right, starting at the end.",
    "Write the new value at the index.",
  ],
  delete: [
    "Choose an existing index.",
    "Shift subsequent elements one position left.",
    "Reduce the logical length.",
  ],
  traverse: [
    "Start at index zero.",
    "Read or process the current element.",
    "Advance until every element has been visited.",
  ],
  linear: [
    "Start at the first element.",
    "Compare each element with the target.",
    "Stop when found or after the last element.",
  ],
  binary: [
    "Use sorted input; this visualizer sorts it before searching.",
    "Compare the target with the middle element.",
    "Discard the incompatible half and repeat until found or the interval is empty.",
  ],
  bubble: [
    "Compare adjacent elements.",
    "Swap them if they are out of order.",
    "Repeat passes until the array is sorted.",
  ],
  selection: [
    "Find the smallest element in the unsorted suffix.",
    "Exchange it with the first unsorted element.",
    "Move the boundary forward and repeat.",
  ],
  insertion: [
    "Treat the first element as a sorted prefix.",
    "Hold the next element as the key and shift larger elements right.",
    "Place the key in the gap and repeat.",
  ],
  merge: [
    "Split the array into smaller halves.",
    "Sort each half recursively.",
    "Merge the sorted halves by repeatedly taking the smaller leading element.",
  ],
  quick: [
    "Choose a pivot.",
    "Partition the range relative to the pivot.",
    "Recursively sort the remaining partitions.",
  ],
  singly: [
    "Follow next links from the head.",
    "Locate the insertion or deletion position.",
    "Update the affected next links and head if necessary.",
  ],
  doubly: [
    "Locate the target node or position.",
    "Update both next and previous links of affected neighbors.",
    "Maintain head and tail boundaries.",
  ],
  circular: [
    "Follow links from the head without relying on NULL to stop.",
    "Insert or remove the chosen node.",
    "Maintain the last node’s link to the head.",
  ],
  stack: [
    "Push adds an item at the top.",
    "Pop removes the top item if the stack is not empty.",
    "Peek reads the top item without changing the stack.",
  ],
  queue: [
    "Enqueue adds an item to the rear.",
    "Dequeue removes the front item if present.",
    "Peek reads the front without removing it.",
  ],
  cqueue: [
    "Use a fixed capacity and track front, rear and size.",
    "Advance indices modulo capacity after insertion or deletion.",
    "Check full and empty conditions before changing the queue. The animation shows physical slots and logical FIFO order.",
  ],
  deque: [
    "Choose the front or rear.",
    "Insert or remove at that end.",
    "Check empty conditions before removing.",
  ],
  bst: [
    "Compare a key against the current node.",
    "Move left for smaller keys and right for larger or equal keys.",
    "Insert at an empty link, delete while maintaining ordering, or traverse in the selected order.",
  ],
  bfs: [
    "Add the start vertex to a queue.",
    "Remove the front vertex and enqueue unvisited neighbors.",
    "Repeat until the goal is reached or the queue is empty.",
  ],
  dfs: [
    "Start with a stack or recursive call.",
    "Explore an unvisited neighbor before backtracking.",
    "Continue until the goal is reached or reachable vertices are exhausted.",
  ],
  dijkstra: [
    "Set the starting distance to zero and others to infinity.",
    "Select the unsettled vertex with the smallest tentative distance.",
    "Relax neighboring edges and repeat; reconstruct the route using predecessors.",
  ],
  battle: [
    "Select two sorting algorithms and an identical input.",
    "Generate independent operation traces.",
    "Compare counts rather than animation duration.",
  ],
};
export const details = {
  insert: [
    "Insertion at beginning shifts every existing element; insertion at the end does not shift any.",
    "A fixed-size array needs spare capacity. This demonstration uses resizable storage to show the shifting process.",
    "Valid insertion indices are 0 through n inclusive.",
  ],
  delete: [
    "Deleting from the beginning shifts all remaining elements; deleting the last item requires no shifts.",
    "The logical size decreases by one. In fixed storage, bytes may remain until overwritten.",
    "Valid deletion indices are 0 through n−1.",
  ],
  traverse: [
    "Traversal processes each element once, so it takes linear time.",
    "Typical uses include finding a sum, displaying values and finding a maximum.",
  ],
  singly: [
    "Each node has data and a next pointer. The last next pointer is NULL. Nodes need not occupy contiguous memory.",
    "Insertion at the head changes head; insertion elsewhere changes the preceding link. Deletion must preserve the successor before releasing the node.",
    "Traversal and searching take O(n). Sorting here exchanges values rather than relinking nodes. Reverse links changes actual next references.",
  ],
  doubly: [
    "Each node stores prev, data and next. The head prev and tail next are NULL.",
    "Both neighboring links must be updated on insertion or deletion. Backward traversal begins at the tail.",
    "An already known node can be removed in O(1); finding a position takes O(n).",
  ],
  circular: [
    "The final next pointer refers to the head, not NULL. A single node points to itself.",
    "Stop traversal after returning to the head or visiting the known node count.",
    "An empty list has no head; deletion of the last node must clear head and tail.",
  ],
  stack: [
    "LIFO means the newest item is processed first. A fixed array uses a top index; linked storage can use the head.",
    "Underflow occurs on removing from an empty stack. Fixed-capacity stacks may overflow.",
    "Applications include undo, recursion and expression evaluation. Traversal in this lab starts at the top.",
  ],
  queue: [
    "FIFO preserves arrival order. Enqueue adds at the rear and dequeue removes at the front.",
    "Typical applications include task scheduling, buffering and BFS.",
    "A queue can be implemented using linked nodes or a circular array for constant-time end operations.",
  ],
  cqueue: [
    "Modulo wraps an index from capacity−1 back to zero. A size counter distinguishes full and empty.",
    "This lab shows both physical slots and logical FIFO order using a fixed-size circular buffer.",
  ],
  deque: [
    "A double-ended queue supports adding and removing at either end.",
    "It is useful for sliding-window algorithms and work scheduling.",
  ],
  bst: [
    "A binary search tree maintains an ordering invariant at each node. Search and updates cost O(h), where h is height.",
    "Deletion has three cases: leaf, one child and two children. For two children, use the inorder successor.",
    "Inorder traversal produces sorted keys. Preorder visits root first; postorder visits root last.",
  ],
  bfs: [
    "A FIFO frontier explores vertices by distance in an unweighted graph.",
    "Use a visited set to prevent repeated processing.",
  ],
  dfs: [
    "A LIFO frontier explores branches deeply. It does not guarantee a shortest route.",
    "Applications include reachability, component discovery and cycle detection.",
  ],
  dijkstra: [
    "All edge weights must be nonnegative. Relax an edge when a shorter tentative distance is found.",
    "A priority queue efficiently chooses the next minimum-distance vertex.",
  ],
  bubble: [
    "Each pass moves the largest remaining element toward the end.",
    "This version has no early exit, so even sorted input takes quadratic comparisons.",
  ],
  selection: [
    "Selection sort performs quadratic comparisons but only O(n) swaps.",
    "The usual swap-based version is not stable.",
  ],
  insertion: [
    "Insertion sort is adaptive: sorted input requires only linear comparisons.",
    "Useful for small or nearly sorted arrays.",
  ],
  merge: [
    "Merge sort is stable when equal elements are taken from the left half first.",
    "It uses O(n) temporary array storage and O(n log n) time.",
  ],
  quick: [
    "Partitioning places a pivot in its final position before recursion.",
    "A poor pivot can produce quadratic time and linear recursion depth.",
  ],
  linear: ["No sorted-input requirement. Worst case examines every element."],
  binary: [
    "Random access to the middle element allows logarithmic search time.",
    "The sorted index may differ from the original index when preprocessing sorts the input.",
  ],
};

sections
  .find((s) => s.id === "stack")
  .groups.push(["Expressions", ["infix", "postfix"]]);
sections.find((s) => s.id === "queue").groups.push(["Priority", ["priority"]]);
sections
  .find((s) => s.id === "linked")
  .groups.push(["Circular variants", ["dcircular"]]);
for (const [id, name, key] of [
  ["recursion", "Recursion", "recursion"],
  ["hashing", "Hashing", "hashing"],
  ["dp", "Dynamic Programming", "knapsack"],
  ["backtracking", "Backtracking", "queens"],
])
  sections.push({
    id,
    name,
    icon: "◇",
    definition: content[key][0],
    working: content[key][2],
    operations: content[key][5].replaceAll(";", ", "),
    groups: [[name, [key]]],
  });
for (const [key, c] of Object.entries(content)) lessons[key] = c[2].split(";");
