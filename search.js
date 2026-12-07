import { sections, topicByKey } from "./curriculum.js";
import { topics } from "./catalog.js";
const ops = {
  singly:
    "insert:Insert at index,insertFront:Insert at beginning,insertRear:Insert at end,delete:Delete at index,deleteFront:Delete beginning,deleteRear:Delete end,traverse:Traversal,search:Search,reverse:Reverse links,sort:Bubble sort values,size:Count nodes,empty:Is empty,clear:Clear",
  stack:
    "insert:Push,delete:Pop,peek:Peek top,traverse:Traversal,size:Size,empty:Is empty,clear:Clear",
  queue:
    "insert:Enqueue,delete:Dequeue,peek:Peek front,traverse:Traversal,size:Size,empty:Is empty,clear:Clear",
  deque:
    "insertFront:Insert front,insertRear:Insert rear,deleteFront:Remove front,deleteRear:Remove rear,peek:Peek front,traverse:Traversal,size:Size,empty:Is empty,clear:Clear",
  bst: "insert:Insertion,delete:Deletion,inorder:Inorder,preorder:Preorder,postorder:Postorder",
};
ops.dcircular =
  "insert:Insert at index,delete:Delete at index,traverse:Forward traversal,backward:Backward traversal";
ops.doubly = ops.singly + ",backward:Backward traversal";
ops.circular = ops.singly;
ops.cqueue = ops.queue + ",full:Is full";
export const entries = [
  ...sections.map((s) => ({
    name: s.name,
    group: "Data structure",
    url: "category.html?group=" + s.id,
    keywords: s.operations,
  })),
  ...topics.flatMap((t) => [
    {
      ...t,
      keywords:
        t.desc +
        " " +
        ({
          bst: "BST binary tree",
          bfs: "BFS breadth first",
          dfs: "DFS depth first",
          cqueue: "ring buffer circular FIFO",
          stack: "LIFO",
          queue: "FIFO",
          binary: "divide conquer sorted search",
          doubly: "DLL",
          singly: "SLL",
          circular: "CLL",
        }[t.key] || ""),
    },
    ...(ops[t.key] || "")
      .split(",")
      .filter(Boolean)
      .map((x) => {
        const [op, name] = x.split(":");
        return {
          name: t.name + " · " + name,
          group: "Operation",
          url: t.url + "&op=" + op,
          keywords: name + " " + t.name,
        };
      }),
  ]),
];
export function search(q) {
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((e) => {
      const name = e.name.toLowerCase(),
        hay = (e.name + " " + e.group + " " + e.keywords).toLowerCase();
      return {
        e,
        score: words.every((w) => hay.includes(w))
          ? words.reduce((n, w) => n + (name.includes(w) ? 5 : 1), 0) +
            (name === q.toLowerCase().trim() ? 20 : 0)
          : 0,
      };
    })
    .filter((x) => x.score)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.e)
    .slice(0, 10);
}
if (typeof document !== "undefined") {
  const host = document.createElement("div");
  host.className = "global-search";
  host.innerHTML =
    '<label for="globalSearch">Search the DSA library <span>Ctrl / ⌘ K</span></label><input id="globalSearch" type="search" placeholder="Search algorithms, topics or operations…" autocomplete="off" aria-controls="searchResults" aria-expanded="false"><div id="searchResults" class="search-results" hidden></div>';
  const anchor =
    document.querySelector(".category-home .section-title") ||
    document.querySelector("main > header");
  anchor?.after(host);
  const input = host.querySelector("input"),
    results = host.querySelector("#searchResults");
  let active = -1;
  function close() {
    results.hidden = true;
    input.setAttribute("aria-expanded", "false");
    active = -1;
  }
  function render() {
    active = -1;
    results.replaceChildren();
    if (!input.value.trim()) {
      close();
      return;
    }
    for (const e of search(input.value)) {
      const a = document.createElement("a");
      a.href = e.url;
      const title = document.createElement("strong");
      title.textContent = e.name;
      const sub = document.createElement("small");
      sub.textContent = e.group;
      a.append(title, sub);
      results.append(a);
    }
    if (!results.children.length)
      results.textContent = "No matching topics. Try stack, BFS, or insertion.";
    results.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }
  input.addEventListener("input", render);
  input.addEventListener("focus", render);
  input.addEventListener("keydown", (e) => {
    const links = [...results.querySelectorAll("a")];
    if (e.key === "Escape") {
      close();
      return;
    }
    if (["ArrowDown", "ArrowUp"].includes(e.key) && links.length) {
      e.preventDefault();
      active =
        (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) %
        links.length;
      links.forEach((a, i) => a.classList.toggle("selected", i === active));
      links[active].scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter" && links.length) {
      e.preventDefault();
      location.href = links[Math.max(0, active)].href;
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!host.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      input.focus();
    }
  });
}
