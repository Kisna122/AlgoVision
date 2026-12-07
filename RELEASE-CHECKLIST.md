# Release acceptance checklist

Run locally with Live Server; use browser DevTools Console to report any errors.

- [ ] Home: all category cards open; hover glow and animations work without blocking clicks.
- [ ] Search: binary search, stack pop, circular queue enqueue, infix postfix; keyboard navigation and Ctrl+K.
- [ ] Back returns to previous internal page; All data structures returns home; recent visits survive reload, no duplicates, clear history works.
- [ ] Theme switch works on all pages; verify all six palettes.
- [ ] Stack: choose Linked nodes, push 40 then 50, pop, peek; top is 40; switch all five languages; full program matches linked implementation.
- [ ] Empty linked stack pop/peek; traverse top first; clear; switch array mode and verify eight-element overflow.
- [ ] Linked lists: insert/delete at head, middle and tail, reverse, inspect pointer changes, empty and single-node cases.
- [ ] Circular queue: fill, dequeue twice, enqueue twice, check wraparound and FIFO order; verify full/empty.
- [ ] Sorting: duplicate values, already sorted array, pass counters, reset, previous/next, pause, language switches.
- [ ] Binary search: target 23 in example, missing target; check low/mid/high and code.
- [ ] Expressions: (A/(B-C)*D+E), postfix 8 3 - 2 *; step table and output.
- [ ] Priority queue: equal priority order; recursion base case; hashing collision; knapsack and N-Queens final state.
- [ ] Quiz: five questions, next, score, retry, completion; reload progress dashboard.
- [ ] Completion: mark and undo at lesson end; next topic follows curriculum; home and category progress update after refresh; final topic links to progress.
- [ ] Responsive: 360, 390, 768, 1280px widths; no page-wide horizontal overflow; readable code, controls, sidebar, trace tables.
- [ ] Browser: Chrome and Edge; keyboard-only focus; reduced motion enabled.
- [ ] GitHub Pages: open every direct topic link on deployed site; no console errors or missing modules.
