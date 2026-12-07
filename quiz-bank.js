import { content } from "./expansion-content.js";
// Each item: question, correct answer, distractor, explanation.
const parse = (s) =>
  s
    .trim()
    .split("\n")
    .map((l) => l.split("|"));
export const bank = {
  bubble:
    parse(`What is compared in one inner-loop step?|Adjacent elements|Random elements|Bubble sort compares neighboring values.
What reaches its final position after the first ascending pass?|Largest value|Smallest value|Successive swaps move the maximum to the end.
Worst-case time?|O(n²)|O(log n)|Nested passes perform quadratic comparisons.
When should adjacent values be swapped for ascending order?|Left > right|Left < right|Only inverted pairs need swapping.
Is standard bubble sort stable with strict comparisons?|Yes|No|Equal values are never swapped.`),
  selection:
    parse(`What is selected each pass?|Minimum remaining value|Middle index|The smallest unsorted value is selected.
Where is the selected minimum placed?|First unsorted position|Last position always|The sorted prefix grows by one.
Worst-case time?|O(n²)|O(n)|Finding each minimum requires a scan.
Auxiliary space?|O(1)|O(n)|Only a few indices are needed.
Is standard swap-based selection sort stable?|No|Yes|A long-distance swap can reorder equal keys.`),
  insertion:
    parse(`Where is the held key inserted?|Sorted prefix|Always at the end|The prefix stays sorted.
Which values shift right for ascending order?|Values greater than key|Values smaller than key|Larger elements make room for the key.
Best-case time for sorted input?|O(n)|O(n²)|Each key needs only a constant amount of work.
Worst-case time?|O(n²)|O(log n)|Reverse order requires many shifts.
Auxiliary space?|O(1)|O(n)|The held key and indices require constant space.`),
  merge:
    parse(`What is combined?|Sorted halves|Random unsorted values|Merge combines two already sorted sequences.
Which technique is used?|Divide and conquer|Linear probing|The array is recursively divided.
Worst-case time?|O(n log n)|O(n²)|Each level merges O(n) elements.
Typical array auxiliary space?|O(n)|O(1)|Temporary storage holds merged values.
Which equal element preserves stability?|Left half first|Right half first|Taking the left equal value first preserves input order.`),
  quick:
    parse(`What separates partitions?|Pivot|Array length|Partitioning compares values against a pivot.
Worst-case time?|O(n²)|O(n log n)|Highly unbalanced partitions lead to quadratic work.
Average time?|O(n log n)|O(n³)|Reasonably balanced partitions give logarithmic depth.
What follows partitioning?|Recursively sort partitions|Merge all elements into a new array|Each partition is sorted independently.
What is a base case?|Range has at most one element|Range has ten elements|A zero- or one-element range is sorted.`),
  linear:
    parse(`Must input be sorted?|No|Yes|Linear search scans values directly.
Best-case time?|O(1)|O(n²)|The first value may match.
Worst-case time?|O(n)|O(log n)|Every element may need inspection.
What is returned for no match in the example?|-1|0|-1 is the not-found sentinel.
What happens on the first match?|Return its index|Sort the array|The search terminates at the first match.`),
  binary:
    parse(`What is required for ordinary array binary search?|Sorted input|Random input|Ordering lets us discard half of the interval.
If target is greater than a[mid], what changes?|low = mid + 1|high = mid - 1|Only the right interval can contain the target.
When is an unsuccessful search finished?|low > high|low == high|An empty interval means no match.
Worst-case time?|O(log n)|O(n²)|Each iteration halves the interval.
Iterative auxiliary space?|O(1)|O(n)|Only a few indices are maintained.`),
  insert:
    parse(`Which direction do elements shift?|Right|Left|Space must be opened at the insertion index.
Which end is shifted first?|Last occupied element|Insertion index|Moving backward prevents overwriting values.
Can insertion at index n be valid?|Yes, with spare capacity|Never|Index n appends to the logical array.
Worst-case time?|O(n)|O(log n)|Inserting at the beginning shifts all existing values.
What happens to logical length?|Increases by one|Decreases by one|One new element is stored.`),
  delete:
    parse(`Which direction do later elements shift?|Left|Right|The removed position is filled by following elements.
Is index n valid for deleting from length n?|No|Yes|The last valid index is n-1.
What happens to logical length?|Decreases by one|Increases by one|Deletion removes one logical element.
Worst-case time?|O(n)|O(log n)|Deleting near the front shifts many elements.
Which deletion needs no shifting?|Last element|First element of a long array|No elements follow the last element.`),
  traverse:
    parse(`How many elements are visited in a full traversal?|All elements|Only the first|Traversal visits every occupied index.
Where does zero-based traversal start?|Index 0|Index 1|Zero is the first index.
When does a forward loop stop?|Index reaches length|Index reaches length + 1|Valid indices end at length-1.
Time complexity?|O(n)|O(1)|Each element is visited once.
Does read-only traversal modify data?|No|Yes|Visiting elements need not write them.`),
  singly:
    parse(`Which field points to the next node?|next|prev|Singly linked nodes store a forward reference.
What does the final next reference contain?|NULL|Head always|An ordinary singly linked list terminates at NULL.
How is insertion at the head performed?|Point new node to old head, update head|Delete old head|Both references must be preserved.
What does link reversal change?|Next references|Only data values|Reversal changes the chain direction.
Worst-case search time?|O(n)|O(1)|Nodes must be inspected sequentially.`),
  doubly:
    parse(`Which field permits backward traversal?|prev|data|prev refers to the preceding node.
What must head.prev contain?|NULL|Tail always|The ordinary doubly linked head has no predecessor.
Which links need updating when inserting between nodes?|Both neighboring directions|Only data fields|Forward and backward links must agree.
What is the extra cost compared with singly linked nodes?|One extra reference per node|No extra storage|Each node stores prev as well as next.
Where does backward traversal begin?|Tail|Head|Follow prev from the last node.`),
  circular:
    parse(`Where does tail.next point?|Head|NULL|A circular list closes the chain.
How can traversal terminate?|When it returns to head|Only when next is NULL|A valid circular list has no terminal NULL link.
For a one-node circular list, next points to?|The same node|NULL|The node is both head and tail.
What must change when a new head is inserted?|Tail next reference|Only the new data value|The tail must link to the new head.
What is the empty-list head?|NULL|A random node|No node exists in an empty list.`),
  stack:
    parse(`Which value is removed first?|Last inserted|First inserted|A stack uses LIFO.
What does peek do?|Read top without removal|Remove bottom|Peek is read-only.
When does underflow occur?|Pop on an empty stack|Push into an empty stack|There is no value to remove.
When does a fixed-capacity push overflow?|Stack is full|Stack is empty|No free slot remains.
Time for array stack push with available capacity?|O(1)|O(n)|Only the top slot and boundary change.`),
  queue:
    parse(`Which value is removed first?|First inserted|Last inserted|A queue uses FIFO.
Where is enqueue performed?|Rear|Front|New elements join the end.
Where does dequeue occur?|Front|Rear|The oldest item leaves first.
Does peek remove a value?|No|Yes|Peek reads the front.
What does dequeue on an empty queue cause?|Underflow|Overflow|There is nothing to remove.`),
  cqueue:
    parse(`What enables wraparound?|Modulo arithmetic|Multiplication|Modulo maps indices back into the fixed range.
For capacity 8, what follows index 7?|0|8|The next index is (7+1)%8.
When is the count-based buffer full?|count == capacity|front == 0|Count distinguishes full from empty.
What changes when a nonempty queue dequeues?|Front advances and count decreases|Rear always advances|The oldest slot is released.
What is enqueue time with fixed slots?|O(1)|O(n²)|No element shifting is needed.`),
  deque:
    parse(`Where can insertion occur?|Both ends|Only rear|Deque means double-ended queue.
Where can removal occur?|Both ends|Only front|Either boundary can be used.
Does peek front remove the element?|No|Yes|Peek only reads.
What happens when deleting from an empty deque?|Underflow|Overflow|There is no element to remove.
Can a deque emulate a stack?|Yes|No|Use the same end for insertion and removal.`),
  bst: parse(`Where do strictly smaller keys go?|Left subtree|Right subtree|BST ordering directs smaller keys left.
Which traversal yields sorted keys?|Inorder|Preorder|Visit left, root, then right.
Which node is visited first in preorder?|Root|Rightmost leaf|Preorder starts at the root.
How can a two-child node be deleted?|Replace with inorder successor, then remove successor|Remove both subtrees|The successor maintains ordering.
Worst-case search time in a skewed BST?|O(n)|O(log n) always|A skewed tree resembles a list.`),
  bfs: parse(`Which frontier structure is used?|Queue|Stack|FIFO explores by distance in edges.
What is explored first?|Neighbors at current depth|Deepest branch|BFS processes levels.
What prevents repeated visits?|Visited tracking|Sorting values|Mark discovered vertices.
Does BFS find shortest paths in unweighted graphs?|Yes|No|First discovery uses the fewest edges.
Adjacency-list traversal time?|O(V+E)|O(V²E)|Vertices and edges are processed linearly.`),
  dfs: parse(`Which frontier structure is typical?|Stack or recursion|FIFO queue|DFS explores a branch before backtracking.
What happens at a dead end?|Backtrack|Restart all vertices|Return to the previous unexplored branch.
What prevents cycles from causing endless visits?|Visited tracking|Sorting edges|Visited vertices are not explored again.
Does DFS guarantee shortest unweighted paths?|No|Yes|The first path can be longer.
Adjacency-list traversal time?|O(V+E)|O(E²V)|Each vertex and edge is examined a bounded number of times.`),
  dijkstra:
    parse(`What weights are supported?|Nonnegative|Arbitrary negative|Negative edges invalidate greedy finalization.
Which tentative vertex is selected next?|Smallest distance|Largest distance|The nearest unsettled vertex is finalized.
What is relaxation?|Improve a distance via an edge|Delete an edge|Compare the known distance with a candidate route.
What is the source distance initially?|0|Infinity|The source is zero distance from itself.
How can the final path be reconstructed?|Follow predecessor links|Sort all vertex IDs|Predecessors record the best known route.`),
  battle:
    parse(`What makes a fair comparison?|Identical input arrays|Different input sizes|Both algorithms should receive the same data.
Are animation steps equal to runtime?|No|Yes|Rendering and instrumentation add overhead.
Which count measures value comparisons?|Comparisons|Array capacity|Comparisons track ordering tests.
Does fewer swaps always mean faster runtime?|No|Yes|Other work and memory also matter.
What should both sorting outputs satisfy?|Same sorted multiset|Different element counts|Both must preserve values and order them.`),
};

for (const [key, c] of Object.entries(content))
  bank[key] = c
    .slice(6)
    .map((a, i) => [
      "Which statement is correct about " + c[5].split(";")[i] + "?",
      a,
      [
        "The algorithm always takes constant time and space.",
        "No data structure or state is needed.",
        "The input conditions never matter.",
        "Every operation is independent of previous steps.",
        "There are no edge cases.",
      ][i],
      a,
    ]);
