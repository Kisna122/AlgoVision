import { content as expansionContent } from "./expansion-content.js";
// Original educational content. Complexity refers to the described algorithm, not animation overhead.
export const content = {
  binary: [
    "Binary search is a searching algorithm that operates on a sorted or monotonic search space. It repeatedly halves the candidate interval to locate a target or a boundary in logarithmic time. This lesson demonstrates exact-match search in an ascending array.",
    [
      "The array must be sorted in ascending order for this implementation.",
      "Random access to the middle element should take constant time to achieve O(log n) time.",
      "For binary search on an answer, the feasibility predicate must be monotonic.",
    ],
    [
      "Initialize low = 0 and high = n − 1.",
      "While low ≤ high, compute mid = low + floor((high − low)/2).",
      "Compare the key with arr[mid]. If equal, return mid.",
      "If the key is smaller, set high = mid − 1; otherwise set low = mid + 1.",
      "Repeat until the key is found or the interval is empty. Return −1 if absent.",
    ],
    "Consider arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91} and target = 23. The middle indices visited are 4, 7 and 5. The target is found at index 5.",
    "Iterative binary search uses a while loop and constant auxiliary space. Recursive binary search uses a smaller interval in each call and O(log n) call-stack space. Both take O(log n) worst-case time. Sorting unsorted input is a separate preprocessing cost.",
    [
      "Searching sorted records",
      "Finding boundaries in monotonic predicates",
      "Lookup in ordered arrays",
    ],
    [
      "An empty array returns −1.",
      "With duplicates, ordinary binary search may return any matching index.",
      "The lab sorts input automatically; the index refers to the sorted array.",
    ],
  ],
  linear: [
    "Linear search examines elements sequentially until a matching key is found or all elements have been checked. It works on both sorted and unsorted collections.",
    [
      "Elements must support equality comparison.",
      "No sorted order is required.",
    ],
    [
      "Start at index 0.",
      "Compare the current element with the key.",
      "Return the index if equal.",
      "Otherwise advance one position.",
      "Return −1 if the collection is exhausted.",
    ],
    "For [30, 10, 20, 40], searching for 20 compares 30, 10 and then 20, returning index 2.",
    "An iterative scan uses O(1) auxiliary space and O(n) worst-case time. A recursive scan can use O(n) stack space.",
    ["Small unsorted datasets", "Scanning records"],
    [
      "Empty input returns −1.",
      "The first match is returned when duplicates exist.",
    ],
  ],
  insert: [
    "Array insertion adds a value at a specified index by making room and shifting subsequent elements to the right.",
    [
      "The index must be between 0 and n inclusive.",
      "Fixed-capacity arrays require an unused slot.",
    ],
    [
      "Check the index and available capacity.",
      "Increase logical size or reserve an extra slot.",
      "Starting at the last element, shift each element at or after the index one place right.",
      "Write the new value into the gap.",
    ],
    "Insert 25 at index 1 in [30, 10, 20, 40]. Shift 40, 20 and 10 right before writing 25.",
    "Insertion costs O(n) in the worst case and O(1) auxiliary space for in-place shifting. Resizing dynamic storage may allocate additional memory.",
    ["Ordered lists", "Editing sequences"],
    [
      "Index n appends the value.",
      "Shift from right to left to avoid overwriting unread values.",
    ],
  ],
  delete: [
    "Array deletion removes a value at a specified index and closes the gap by shifting following elements left.",
    ["The array must not be empty.", "The index must be between 0 and n − 1."],
    [
      "Validate the index.",
      "Save the removed value if needed.",
      "Shift each subsequent value one position left, in increasing index order.",
      "Decrease the logical size.",
    ],
    "Delete index 1 from [30, 10, 20, 40]. Move 20 and 40 left; the result is [30, 20, 40].",
    "Worst-case time is O(n), auxiliary space O(1). Removing the final element requires no shifting.",
    ["Removing records", "Maintaining compact sequences"],
    [
      "Invalid indices must not modify the array.",
      "Logical deletion does not necessarily erase physical memory.",
    ],
  ],
  traverse: [
    "Array traversal visits each element in index order to read or process its value.",
    ["Know the logical length.", "Only access valid indices."],
    ["Set i = 0.", "Process arr[i].", "Increment i.", "Repeat while i < n."],
    "Visit 30, 10, 20 and 40 in order.",
    "A loop takes O(n) time and O(1) auxiliary space when no extra output collection is needed.",
    ["Sum and average", "Finding extrema", "Displaying elements"],
    ["Empty input performs zero visits.", "Use i < n rather than i ≤ n."],
  ],
  bubble: [
    "Bubble sort repeatedly compares adjacent values and exchanges inverted pairs. Each complete pass places the largest remaining value at the end of the unsorted region.",
    [
      "Elements must be comparable.",
      "The array must be mutable for in-place sorting.",
    ],
    [
      "Start with the entire array unsorted.",
      "Compare each neighboring pair from left to right.",
      "Swap if the left value is greater.",
      "Shrink the unsorted suffix after each pass.",
      "Repeat until all passes are complete.",
    ],
    "In [30, 10, 20, 40], swap 30 and 10, then 30 and 20; later passes confirm the order.",
    "This unoptimized implementation takes O(n²) time in all cases and O(1) auxiliary space. An early-exit variant has O(n) best-case time.",
    ["Teaching comparison sorting", "Small datasets"],
    [
      "Swap only strictly inverted pairs to preserve stability.",
      "Do not compare beyond the unsorted boundary.",
    ],
  ],
  selection: [
    "Selection sort builds a sorted prefix by selecting the minimum remaining element and moving it to the next position.",
    [
      "Elements must be comparable.",
      "In-place version requires mutable storage.",
    ],
    [
      "Set the boundary to index 0.",
      "Scan the unsorted suffix for its minimum.",
      "Swap that minimum with the boundary element.",
      "Advance the boundary and repeat.",
    ],
    "In [30, 10, 20, 40], choose 10 first, then 20; the sorted prefix grows from left to right.",
    "The standard implementation takes O(n²) comparisons, O(n) swaps and O(1) auxiliary space.",
    ["Small arrays", "Situations where writes are costly"],
    [
      "The standard swap version is not stable.",
      "Skip self-swaps where appropriate.",
    ],
  ],
  insertion: [
    "Insertion sort grows a sorted prefix by inserting each new key into its proper position among previously processed values.",
    [
      "Elements must support ordering.",
      "The in-place version needs writable storage.",
    ],
    [
      "Treat the first element as sorted.",
      "Save the next element as key.",
      "Shift larger prefix elements right.",
      "Place key in the vacated position.",
      "Repeat for the next element.",
    ],
    "For [30, 10, 20, 40], insert 10 before 30 and then insert 20 between 10 and 30.",
    "Iterative insertion sort takes O(n²) worst-case time, O(n) best-case time and O(1) auxiliary space.",
    ["Nearly sorted inputs", "Small subarrays in hybrid sorts"],
    [
      "Save key before shifting.",
      "Strict comparison preserves equal-element order.",
    ],
  ],
  merge: [
    "Merge sort is a divide-and-conquer algorithm that recursively sorts halves and combines them into one ordered sequence.",
    [
      "Elements must be comparable.",
      "Array implementation needs temporary merge storage.",
    ],
    [
      "Stop when a range has at most one element.",
      "Split the range at its middle.",
      "Recursively sort both halves.",
      "Merge by choosing the smaller leading value.",
      "Copy remaining values and return the merged range.",
    ],
    "Split [30, 10, 20, 40] into [30, 10] and [20, 40], sort each, then merge to [10, 20, 30, 40].",
    "Top-down array merge sort takes O(n log n) time and O(n) auxiliary storage including temporary arrays.",
    ["Stable sorting", "External sorting"],
    [
      "Choose the left item first on equality for stability.",
      "Copy the remainder when one half runs out.",
    ],
  ],
  quick: [
    "Quick sort partitions a range around a pivot, then recursively sorts the ranges on either side.",
    [
      "Elements must be comparable.",
      "Recursive calls must use strictly smaller ranges.",
    ],
    [
      "Choose a pivot (the lab uses the last element).",
      "Partition values around the pivot.",
      "Place the pivot in its final position.",
      "Recursively sort the left and right partitions.",
      "Stop at ranges of length zero or one.",
    ],
    "For [30, 10, 20, 40], partition around 40, then partition the remaining range around 20.",
    "Average time O(n log n), worst time O(n²). Recursive stack space is O(log n) on balanced partitions and O(n) in the worst case.",
    ["General in-memory sorting", "Partition-based selection"],
    [
      "Poor pivot choices can create unbalanced partitions.",
      "Standard in-place quick sort is not stable.",
    ],
  ],
};
Object.assign(content, {
  singly: [
    "A singly linked list stores data in nodes connected by next references. The head identifies the first node and the last node points to NULL.",
    [
      "Maintain a valid head reference.",
      "Validate positions before modifying links.",
    ],
    [
      "Start at head and follow next references.",
      "Locate the preceding node when inserting or deleting.",
      "Connect the new node or bypass the removed node.",
      "Update head and tail when a boundary changes.",
    ],
    "The example uses nodes containing 30, 10, 20 and 40. Select an operation to see how links or values change.",
    "A node class stores data and next. Head insertion is O(1); indexed access and search are O(n). Reversal changes links in O(n) time and O(1) auxiliary space.",
    ["Dynamic collections", "Linked stacks"],
    [
      "Handle empty and single-node lists.",
      "Sorting in this lab swaps values, while reversal changes actual links.",
    ],
  ],
  doubly: [
    "A doubly linked list stores data, a previous reference and a next reference in each node, allowing traversal in either direction.",
    [
      "Head.prev and tail.next must be NULL.",
      "Adjacent nodes must have reciprocal links.",
    ],
    [
      "Locate the node or insertion position.",
      "Update the new node’s previous and next references.",
      "Reconnect both neighboring nodes.",
      "Update head and tail if needed.",
    ],
    "The example begins with 30, 10, 20 and 40. Inspect both pointer fields when applying an operation.",
    "Insertion or removal of a known node takes O(1); finding a position takes O(n). Each node requires two link fields.",
    ["Browser history", "Bidirectional navigation"],
    [
      "Update both directions, not just next.",
      "Backward traversal starts at tail.",
    ],
  ],
  circular: [
    "A circular singly linked list connects its last node back to the first node, forming a cycle. There is no NULL link in a nonempty list.",
    [
      "Maintain tail.next = head.",
      "Use a node count or return-to-head condition to terminate traversal.",
    ],
    [
      "Locate the appropriate node by following links.",
      "Perform insertion or deletion.",
      "Update head and tail where required.",
      "Restore the link from tail to head.",
    ],
    "Start with four nodes linked in a ring; the last node connects back to the first.",
    "A tail reference supports constant-time insertion at either end; locating an arbitrary position costs O(n).",
    ["Round-robin scheduling", "Repeating playlists"],
    [
      "A single node links to itself.",
      "Deleting the final node clears both head and tail.",
    ],
  ],
  stack: [
    "A stack is a linear data structure following Last In, First Out (LIFO): the most recently inserted item is removed first.",
    [
      "Push and pop operate only at the top.",
      "Check underflow before pop or peek; fixed arrays also require an overflow check.",
    ],
    [
      "Push: add a value at the top.",
      "Pop: remove the top value if present.",
      "Peek: read the top without removal.",
      "Traverse from top toward bottom when displaying removal order.",
    ],
    "With 10, 20 and 30 in a stack, pushing 40 makes 40 the top; popping removes it first.",
    "Stacks can use arrays with a top index or linked nodes with head as top. Push and pop are O(1) for fixed capacity or linked storage; dynamic array push is amortized O(1).",
    ["Undo operations", "Function calls", "Expression processing"],
    [
      "No index input is needed for push or pop.",
      "Traversal is O(n), not O(1).",
    ],
  ],
  queue: [
    "A queue follows First In, First Out (FIFO), so items are removed in the order they arrive.",
    [
      "Insert at rear and remove at front.",
      "Check underflow before dequeue or peek.",
    ],
    [
      "Enqueue a value at rear.",
      "Dequeue the oldest value from front.",
      "Peek reads front without changing the queue.",
      "Traverse from front toward rear.",
    ],
    "With [10, 20, 30], enqueue 40 at rear; dequeue removes 10.",
    "Linked queues or circular buffers achieve O(1) enqueue and dequeue. A JavaScript array shift may take O(n); this lab uses an array for the linear queue.",
    ["Task scheduling", "Buffering", "Breadth-first search"],
    ["Front and rear are different ends.", "No arbitrary index is needed."],
  ],
  cqueue: [
    "A circular queue is a fixed-capacity FIFO structure that reuses freed array slots by wrapping indices modulo capacity.",
    [
      "Capacity must be positive.",
      "A size counter distinguishes empty from full.",
      "Do not overwrite occupied slots.",
    ],
    [
      "Check count against capacity before enqueue.",
      "Write at (front + count) % capacity and increment count.",
      "For dequeue, clear the front slot.",
      "Advance front = (front + 1) % capacity and decrement count.",
    ],
    "The lab uses eight physical slots. Fill the queue, dequeue several items, then enqueue again to see the rear wrap to index zero.",
    "A fixed array plus front and count implements O(1) enqueue, dequeue and peek with O(capacity) storage.",
    ["Ring buffers", "Round-robin scheduling"],
    [
      "Full means count equals capacity.",
      "Empty means count is zero.",
      "Physical index order can differ from FIFO order.",
    ],
  ],
  deque: [
    "A double-ended queue allows insertion and removal at both the front and rear.",
    [
      "Check for emptiness before removing.",
      "Respect capacity if using fixed storage.",
    ],
    [
      "Choose the operation and end.",
      "Insert or remove the corresponding value.",
      "Update the boundary references or indices.",
      "Preserve the order of remaining elements.",
    ],
    "Start with [30, 10, 20, 40]; inserting 25 at front makes it the first item.",
    "A doubly linked list or circular buffer supports O(1) operations at both ends. Array shifts in the JavaScript lab may cost O(n).",
    ["Sliding-window algorithms", "Work queues"],
    ["Do not confuse deque with dequeue.", "Peek must not remove a value."],
  ],
  bst: [
    "A binary search tree organizes keys so that smaller keys belong to the left subtree and larger keys to the right, with a consistent duplicate policy.",
    [
      "Maintain the ordering invariant.",
      "Use a consistent policy for duplicate keys.",
    ],
    [
      "Compare the key with the current node.",
      "Follow the appropriate subtree until a match or empty link.",
      "For deletion, handle leaf, one-child and two-child cases.",
      "For traversal, visit nodes in the selected order.",
    ],
    "Insert values into a tree and inspect the branches; inorder traversal visits keys in sorted order.",
    "A linked node implementation uses O(h) time for search and updates, where h is tree height. Traversal is O(n).",
    ["Ordered dictionaries", "Range queries"],
    [
      "An unbalanced tree can have height n.",
      "Two-child deletion uses a successor or predecessor.",
    ],
  ],
  bfs: [
    "Breadth-first search explores a graph level by level using a FIFO queue. In an unweighted graph it finds shortest paths in number of edges.",
    [
      "Choose a start vertex.",
      "Track visited vertices to avoid cycles.",
      "Shortest-path guarantee assumes equal edge costs.",
    ],
    [
      "Mark the start visited and enqueue it.",
      "Remove the front vertex.",
      "Mark and enqueue each unvisited neighbor.",
      "Repeat until goal or queue exhaustion.",
    ],
    "The grid example explores reachable neighboring cells around obstacles.",
    "Adjacency-list BFS costs O(V + E) time and O(V) auxiliary space. A predecessor map reconstructs paths.",
    ["Unweighted shortest paths", "Connectivity"],
    ["Mark visited on enqueue.", "An unreachable goal has no path."],
  ],
  dfs: [
    "Depth-first search explores a branch as far as possible before backtracking. It uses recursion or an explicit stack.",
    ["Choose a start vertex.", "Track visited vertices in graphs with cycles."],
    [
      "Mark the current vertex visited.",
      "Explore an unvisited neighbor.",
      "Backtrack when no unvisited neighbors remain.",
      "Continue until the goal or reachable region is exhausted.",
    ],
    "The grid example follows a branch and backtracks around obstacles.",
    "Adjacency-list DFS takes O(V + E) time and O(V) auxiliary space in the worst case.",
    ["Reachability", "Cycle detection", "Topological ordering"],
    [
      "DFS does not guarantee a shortest path.",
      "Recursive DFS may overflow the call stack on deep graphs.",
    ],
  ],
  dijkstra: [
    "Dijkstra’s algorithm finds shortest paths from a source in a graph with nonnegative edge weights by settling vertices in increasing tentative-distance order.",
    [
      "All edge weights must be nonnegative.",
      "Initialize distances and choose a source.",
    ],
    [
      "Set source distance to zero and others to infinity.",
      "Choose the unsettled vertex with smallest tentative distance.",
      "Relax each outgoing edge when a shorter distance is found.",
      "Record predecessors and repeat until done.",
    ],
    "The weighted grid example compares tentative distances and reconstructs a path around blocked cells.",
    "With adjacency lists and a binary heap, time is O((V + E) log V); a simple linear minimum scan takes O(V² + E).",
    ["Route planning", "Network routing"],
    [
      "Negative edges invalidate the usual algorithm.",
      "Skip stale priority-queue entries.",
    ],
  ],
  battle: [
    "Algorithm Battle compares two sorting algorithms using identical input and independent operation traces.",
    [
      "Use the same initial values.",
      "Compare counts with consistent definitions.",
    ],
    [
      "Choose two algorithms.",
      "Generate traces from copies of the same array.",
      "Observe comparisons, swaps and writes.",
      "Compare results and complexity.",
    ],
    "The demonstration uses the same four values for each sorting algorithm.",
    "The complexity depends on the selected algorithms; animation duration is not a reliable benchmark.",
    ["Comparing tradeoffs", "Learning complexity"],
    [
      "Different algorithms may count writes differently.",
      "Use larger datasets for meaningful timing experiments.",
    ],
  ],
});
export const operationDetails = {
  insert: [
    "Insertion",
    "Add a value without losing existing elements.",
    "Validate capacity or position; locate the insertion boundary; write the value and repair affected links or indices.",
  ],
  delete: [
    "Deletion",
    "Remove a value while preserving the structure invariant.",
    "Check for empty input; locate the removal boundary; preserve neighboring references; update size and boundaries.",
  ],
  insertFront: [
    "Insert at beginning",
    "Add a new first element.",
    "Connect the new node or slot to the former first element; update head/front.",
  ],
  insertRear: [
    "Insert at end",
    "Add a new last element.",
    "Connect after the former last element; update tail/rear.",
  ],
  deleteFront: [
    "Delete at beginning",
    "Remove the first element.",
    "Check underflow; advance the head/front; clear boundaries if empty.",
  ],
  deleteRear: [
    "Delete at end",
    "Remove the last element.",
    "Check underflow; locate the predecessor if necessary; update tail/rear.",
  ],
  peek: [
    "Peek",
    "Read an end value without removing it.",
    "Check underflow; return the top/front value; leave size unchanged.",
  ],
  traverse: [
    "Traversal",
    "Visit all stored elements.",
    "Start at the appropriate boundary; visit each element exactly once; stop at the end or count.",
  ],
  backward: [
    "Backward traversal",
    "Visit doubly linked nodes in reverse order.",
    "Start at tail; follow previous references until the boundary.",
  ],
  search: [
    "Search",
    "Find the first matching value.",
    "Compare each visited value; stop at a match or after the last element.",
  ],
  reverse: [
    "Reverse links",
    "Reverse the direction of a linked list.",
    "Save successor; redirect next; update prev if applicable; exchange head and tail.",
  ],
  sort: [
    "Sort",
    "Order node values using adjacent comparisons.",
    "Compare neighboring values; swap inverted values; repeat passes.",
  ],
  size: [
    "Size",
    "Return the number of stored elements.",
    "Read maintained count or count nodes; do not modify structure.",
  ],
  empty: [
    "Is empty",
    "Test whether the structure contains no elements.",
    "Compare size with zero or check head against NULL.",
  ],
  full: [
    "Is full",
    "Test whether fixed capacity is exhausted.",
    "Compare count with capacity before writing.",
  ],
  clear: [
    "Clear",
    "Remove all elements.",
    "Release or detach nodes or clear occupied slots; reset boundaries and count.",
  ],
  inorder: [
    "Inorder",
    "Visit left subtree, root, then right subtree.",
    "Recursively visit left; process root; visit right.",
  ],
  preorder: [
    "Preorder",
    "Visit root before its subtrees.",
    "Process root; visit left; visit right.",
  ],
  postorder: [
    "Postorder",
    "Visit subtrees before root.",
    "Visit left; visit right; process root.",
  ],
};

for (const [key, c] of Object.entries(expansionContent))
  content[key] = [
    c[0],
    [c[1]],
    c[2]
      .split(";")
      .flatMap((x) => x.split(/;|; /))
      .map((x) => x.trim()),
    "Example input: " + c[3],
    c[4],
    c[5].split(";"),
    [c[1]],
  ];
