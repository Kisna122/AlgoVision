import { stackTrace, linkedStackExample } from "./linked-stack.js";
const deepOp = new URLSearchParams(location.search).get("op");
if (new URLSearchParams(location.search).get("topic") === "battle")
  location.replace("index.html");
import { formatSource } from "./source-format.js";
import { ringView } from "./ring-view.js";
import { examples, supported } from "./code-library.js";
import { operationInputs } from "./operation-guide.js";
import { simulate } from "./advanced.js";
import { algorithms, trace } from "./algorithms.js";
const $ = (id) => document.getElementById(id),
  kinds = {
    singly: [
      "Singly Linked List",
      "Follow next pointers; insertion and deletion update links.",
      "O(n) indexed operation",
    ],
    doubly: [
      "Doubly Linked List",
      "Each node connects to its previous and next node.",
      "O(n) indexed operation",
    ],
    circular: [
      "Circular Linked List",
      "The tail connects back to the head.",
      "O(n) indexed operation",
    ],
    stack: [
      "Stack",
      "Last in, first out. The rightmost element is the top.",
      "O(1) push/pop with fixed array storage",
    ],
    queue: [
      "Queue",
      "First in, first out. Front is left, rear is right.",
      "Array reference: O(n) dequeue; O(1) enqueue",
    ],
    deque: [
      "Deque",
      "Insert or remove at either end by selecting index 0 or the last index.",
      "Circular-array reference: O(1) end operations",
    ],
    cqueue: [
      "Circular Queue",
      "Capacity eight. Slots wrap using modulo arithmetic. Fixed physical slots and logical FIFO order.",
      "O(1) enqueue/dequeue",
    ],
    bst: [
      "Binary Search Tree",
      "Smaller values go left; equal or greater values go right.",
      "O(h) update; O(n) traversal",
    ],
    bfs: [
      "Breadth First Search",
      "Explore neighbors in FIFO order. Finds shortest unweighted routes.",
      "O(V+E)",
    ],
    dfs: [
      "Depth First Search",
      "Explore using a LIFO frontier. Route need not be shortest.",
      "O(V+E)",
    ],
    dijkstra: [
      "Dijkstra",
      "Choose the lowest tentative distance; cell labels are entry costs.",
      "O(V² log V) upper bound for this simple sorted frontier implementation",
    ],
    battle: [
      "Algorithm Battle",
      "Compare actual trace counts on identical input; animation speed is not execution time.",
      "See comparison and write counts",
    ],
  };
let session = null,
  key = "singly",
  frames = [],
  step = 0,
  timer = null,
  blocked = new Set([8, 14, 20]);
const linkedMode = () => key === "stack" && $("stackMode").value === "linked";
const graph = () => ["bfs", "dfs", "dijkstra"].includes(key);
function el(tag, txt, cls) {
  let n = document.createElement(tag);
  n.textContent = txt;
  if (cls) n.className = cls;
  return n;
}
function stop() {
  clearTimeout(timer);
  timer = null;
  $("play").textContent = "▶ Play";
}
function render() {
  let f = frames[step];
  if (!f) return;
  let v = $("visual");
  v.replaceChildren();
  if (key === "cqueue") {
    let grid = el("div", "", "ring-slots");
    f.slots.forEach((x, i) => {
      let slot = el(
        "div",
        "",
        "ring-slot " + (f.active.includes(i) ? "active" : ""),
      );
      slot.append(
        el("small", "Index " + i),
        el("strong", x ?? "—"),
        el(
          "small",
          (f.count && i === f.front ? "FRONT " : "") +
            (i === f.rear ? "REAR" : ""),
        ),
      );
      grid.append(slot);
    });
    v.append(
      ringView(f),
      grid,
      el("p", `Size ${f.count}/8 · FIFO: ${f.a.join(", ") || "empty"}`),
      el("p", "Next insertion slot: " + ((f.front + f.count) % 8), "note"),
    );
  } else if (key === "battle") {
    for (let [name, t] of f.b) {
      v.append(
        el("p", `${name} · comparisons ${t.comparisons} · writes ${t.writes}`),
      );
      let row = el("div", "", "battlebar");
      for (let x of t.a) {
        let b = el("div", x);
        b.style.height = (x / Math.max(...t.a)) * 100 + "%";
        row.append(b);
      }
      v.append(row);
    }
  } else if (graph()) {
    let grid = el("div", "", "gridgraph");
    for (let n of f.nodes) {
      let b = el(
        "button",
        n.id === 0 ? "S" : n.id === 35 ? "G" : key === "dijkstra" ? n.v : n.id,
        "cell " +
          (n.blocked
            ? "blocked"
            : f.path.includes(n.id)
              ? "path"
              : f.active.includes(n.id)
                ? "active"
                : f.visited.includes(n.id)
                  ? "visited"
                  : ""),
      );
      b.title = `Cell ${n.id}; click to toggle obstacle`;
      b.disabled = n.id === 0 || n.id === 35;
      b.onclick = () => {
        blocked.has(n.id) ? blocked.delete(n.id) : blocked.add(n.id);
        run();
      };
      grid.append(b);
    }
    v.append(
      grid,
      el(
        "p",
        "Click any cell except S/G to toggle an obstacle. Green = route.",
        "note",
      ),
    );
  } else if (key === "bst") {
    let ns = "http://www.w3.org/2000/svg",
      svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 600 360");
    svg.classList.add("treeview");
    let coords = {},
      order = [];
    function walk(i, d) {
      if (i === null || !f.nodes[i]) return;
      let n = f.nodes[i];
      walk(n.left, d + 1);
      order.push([i, d]);
      walk(n.right, d + 1);
    }
    walk(0, 0);
    let depth = Math.max(1, ...order.map((x) => x[1]));
    order.forEach(
      ([i, d], j) =>
        (coords[i] = [
          30 + (j * 540) / Math.max(1, order.length - 1),
          25 + (d * 310) / depth,
        ]),
    );
    function shape(tag, attrs) {
      let n = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
      svg.append(n);
      return n;
    }
    for (let [a, b] of f.edges)
      if (coords[a] && coords[b])
        shape("line", {
          x1: coords[a][0],
          y1: coords[a][1],
          x2: coords[b][0],
          y2: coords[b][1],
          stroke: "#8196ac",
          "stroke-width": 2,
        });
    for (let n of f.nodes) {
      if (!coords[n.id]) continue;
      let [x, y] = coords[n.id];
      shape("circle", {
        cx: x,
        cy: y,
        r: 16,
        fill: f.active.includes(n.id)
          ? "#ba7920"
          : f.visited.includes(n.id)
            ? "#15966d"
            : "#315fb5",
      });
      shape("text", {
        x,
        y: y + 4,
        "text-anchor": "middle",
        fill: "white",
        "font-size": 11,
      }).textContent = n.v;
    }
    v.append(svg);
  } else {
    let row = el("div", "", "nodechain");
    const list = ["singly", "doubly", "circular"].includes(key);
    if (list) {
      row.append(el("span", "HEAD →"));
      f.a.forEach((x, i) => {
        if (i)
          row.append(el("span", key === "doubly" ? "⇄" : "→", "linkarrow"));
        let wrap = el("div", "", "pointerwrap"),
          node = el(
            "div",
            "",
            "pointer-node " +
              (f.active.includes(i)
                ? "active"
                : f.visited.includes(i)
                  ? "visited"
                  : ""),
          );
        const field = (label, value) => {
          let c = el("div", "", "pointer-field");
          c.append(el("small", label), el("strong", value));
          node.append(c);
        };
        const link = f.links[i],
          ref = (id) => (id === null ? "NULL" : "N" + id);
        if (key === "doubly") field("prev", ref(link.prev));
        field("data", x);
        field("next", ref(link.next));
        wrap.append(el("small", "N" + link.id), node);
        row.append(wrap);
      });
      row.append(
        el("span", key === "circular" && f.a.length ? "↩ HEAD" : "NULL"),
      );
      v.append(
        row,
        el(
          "p",
          "Stable node IDs represent actual JavaScript object references, not physical addresses.",
          "note",
        ),
      );
      if ($("op").value === "sort") {
        let bars = el("div", "", "battlebar");
        for (let x of f.a) {
          let b = el("div", x);
          b.style.height = (x / Math.max(...f.a, 1)) * 100 + "%";
          bars.append(b);
        }
        v.append(bars);
      }
    } else if (linkedMode()) {
      row.classList.add("vertical-stack");
      row.append(el("span", "TOP ↓"));
      for (const [i, n] of f.stackNodes.entries()) {
        const item = el(
          "div",
          "",
          "pointer-node " +
            (f.active.includes(f.a.length - 1 - i) ? "active" : ""),
        );
        for (const [label, val] of [
          ["NODE", "N" + n.id],
          ["DATA", n.v],
          ["NEXT", n.next === null ? "NULL" : "N" + n.next],
        ]) {
          const field = el("div", "", "pointer-field");
          field.append(el("small", label), el("strong", val));
          item.append(field);
        }
        row.append(item);
        if (n.next !== null) row.append(el("span", "↓ next", "note"));
      }
      row.append(el("span", "NULL"));
      v.append(row);
    } else if (key === "stack") {
      row.classList.add("vertical-stack");
      row.append(el("span", "TOP ↓"));
      [...f.a].reverse().forEach((x, j) => {
        let i = f.a.length - 1 - j;
        row.append(
          el(
            "div",
            x,
            "nodebox " +
              (f.active.includes(i)
                ? "active"
                : f.visited.includes(i)
                  ? "visited"
                  : ""),
          ),
        );
      });
      row.append(el("span", "BOTTOM"));
      v.append(row);
    } else {
      const labels = el("div", "", "trace-queue-labels");
      labels.append(
        el(
          "span",
          key === "deque" ? "↔ FRONT (both operations)" : "← FRONT · Dequeue",
        ),
        el(
          "span",
          key === "deque" ? "REAR (both operations) ↔" : "Enqueue · REAR ←",
        ),
      );
      const slots = el("div", "", "trace-queue");
      for (let i = 0; i < 8; i++) {
        const occupied = i < f.a.length,
          slot = el(
            "div",
            "",
            "trace-slot " +
              (f.active.includes(i)
                ? "trace-focus"
                : f.visited.includes(i)
                  ? "trace-source"
                  : ""),
          );
        slot.append(
          el("small", "Index " + i),
          el("strong", occupied ? String(f.a[i]) : "—"),
          el(
            "small",
            occupied
              ? [i === 0 ? "FRONT" : "", i === f.a.length - 1 ? "REAR" : ""]
                  .filter(Boolean)
                  .join(" / ")
              : "Empty",
          ),
        );
        slots.append(slot);
      }
      v.append(
        labels,
        slots,
        el(
          "p",
          `Size: ${f.a.length}/8 · ${key === "deque" ? "Logical order from front to rear" : "FIFO order"}: ${f.a.join(", ") || "empty"}`,
          "trace-callout",
        ),
      );
      if (key === "deque")
        v.append(
          el(
            "p",
            "Logical positions shown; the reference implementation can use circular storage.",
            "note",
          ),
        );
    }
  }
  showAdvancedMetrics(f);
  showPointerDiff(f, frames[step - 1]);
  highlightStackPhase(f);
  $("message").textContent = f.message;
  $("counter").textContent = `Step ${step} / ${frames.length - 1}`;
  $("progress").max = frames.length - 1;
  $("progress").value = step;
  $("prev").disabled = step === 0;
  $("next").disabled = step === frames.length - 1;
}
function refreshOperation() {
  const select = $("advancedLanguage");
  const langs = supported(key);
  const previous = localStorage.getItem("av-language") || "cpp";
  for (const opt of select.options) opt.disabled = !langs.includes(opt.value);
  if (!langs.includes(select.value))
    select.value = langs.includes(previous) ? previous : "cpp";
  select.disabled = !langs.length;
  const ex = linkedMode()
    ? linkedStackExample(select.value)
    : examples(key, select.value);
  formatSource(
    $("operationCode"),
    ex?.operation($("op").value) ||
      "Compare algorithms using the sorting lessons.",
  );
  $("operationNote").textContent = ex?.note || "";
  if (linkedMode() && frames[step]) highlightStackPhase(frames[step]);
}
$("advancedLanguage").value = localStorage.getItem("av-language") || "cpp";
$("advancedLanguage").onchange = () => {
  localStorage.setItem("av-language", $("advancedLanguage").value);
  refreshOperation();
  window.dispatchEvent(new Event("languagechange"));
};
$("copyOperation").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("operationCode").textContent);
    $("copyOperation").textContent = "Copied";
  } catch {
    $("copyOperation").textContent = "Copy failed";
  }
};
function run(commit = false) {
  stop();
  const op = $("op").value,
    fields = operationInputs(key, op);
  $("value").closest("label").hidden = !fields.value;
  $("pos").closest("label").hidden = !fields.index;
  $("op").closest("label").hidden = graph() || key === "battle";
  refreshOperation();
  $("operationTitle").textContent =
    $("op").selectedOptions[0]?.textContent || "Current operation";
  try {
    let a = $("input").value.trim()
      ? $("input")
          .value.split(",")
          .map((x) => Number(x.trim()))
      : [];
    if (
      !graph() &&
      (a.length > 15 || a.some((x) => !Number.isInteger(x) || x < 1 || x > 999))
    )
      throw Error("Enter up to 15 integers from 1 to 999");
    let value = fields.value ? Number($("value").value) : 42,
      pos = fields.index ? Number($("pos").value) : 0;
    if (
      (fields.value &&
        ($("value").value.trim() === "" ||
          !Number.isInteger(value) ||
          value < 1 ||
          value > 999)) ||
      (fields.index &&
        ($("pos").value.trim() === "" || !Number.isInteger(pos) || pos < 0))
    )
      throw Error("Invalid value or index");
    if (
      ["cqueue", "stack", "queue", "deque"].includes(key) &&
      a.length > 8 &&
      !linkedMode()
    )
      throw Error("Capacity is 8");
    if (key === "battle") {
      let k1 = $("first").value,
        k2 = $("second").value,
        t1 = trace(k1, a),
        t2 = trace(k2, a);
      frames = Array.from(
        { length: Math.max(t1.length, t2.length) },
        (_, i) => ({
          b: [
            [algorithms[k1].name, t1[Math.min(i, t1.length - 1)]],
            [algorithms[k2].name, t2[Math.min(i, t2.length - 1)]],
          ],
          message: "Same input; independent algorithm steps",
        }),
      );
    } else {
      const persistent = [
        "singly",
        "doubly",
        "circular",
        "stack",
        "queue",
        "deque",
        "cqueue",
      ].includes(key);
      if (persistent && session) a = session.a;
      frames = linkedMode()
        ? stackTrace(a, $("op").value, value, session)
        : simulate(
            key,
            graph() ? [...blocked] : a,
            $("op").value,
            value,
            pos,
            persistent ? session : null,
          );
      if (persistent && commit === true) session = frames.at(-1);
    }
    step = 0;
    $("error").textContent = "";
    render();
  } catch (e) {
    $("error").textContent = e.message;
  }
}
const options = (e, items) =>
  e.replaceChildren(
    ...items.map(([v, t]) => {
      let o = el("option", t);
      o.value = v;
      return o;
    }),
  );
options(
  $("first"),
  Object.entries(algorithms).map(([k, v]) => [k, v.name]),
);
options(
  $("second"),
  Object.entries(algorithms).map(([k, v]) => [k, v.name]),
);
$("second").value = "merge";
function select(k) {
  session = null;
  key = k;
  history.replaceState(null, "", "?topic=" + k);
  window.dispatchEvent(new Event("topicchange"));
  $("stackMode").closest("label").hidden = k !== "stack";
  $("title").textContent = kinds[k][0];
  $("description").textContent = kinds[k][1];
  $("guide").textContent = kinds[k][1];
  $("complexity").textContent = kinds[k][2];
  $("battleOptions").hidden = k !== "battle";
  $("inputLabel").hidden = graph();
  $("inputLabel").hidden = graph();
  options(
    $("op"),
    graph() || k === "battle"
      ? [["run", "Run"]]
      : k === "bst"
        ? [
            ["inorder", "Inorder"],
            ["preorder", "Preorder"],
            ["postorder", "Postorder"],
            ["insert", "Insert"],
            ["delete", "Delete"],
          ]
        : ["singly", "doubly", "circular"].includes(k)
          ? [
              ["insert", "Insert at index"],
              ["insertFront", "Insert at beginning"],
              ["insertRear", "Insert at end"],
              ["delete", "Delete at index"],
              ["deleteFront", "Delete beginning"],
              ["deleteRear", "Delete end"],
              ["traverse", "Forward traversal"],
              ...(k === "doubly" ? [["backward", "Backward traversal"]] : []),
              ["search", "Search"],
              ["reverse", "Reverse links"],
              ["sort", "Bubble sort values"],
              ["size", "Count nodes"],
              ["empty", "Is empty"],
              ["clear", "Clear"],
            ]
          : k === "deque"
            ? [
                ["insertFront", "Insert front"],
                ["insertRear", "Insert rear"],
                ["deleteFront", "Remove front"],
                ["deleteRear", "Remove rear"],
                ["peek", "Peek front"],
                ["traverse", "Traverse"],
                ["size", "Size"],
                ["empty", "Is empty"],
                ["clear", "Clear"],
              ]
            : [
                ["insert", k === "stack" ? "Push" : "Enqueue"],
                ["delete", k === "stack" ? "Pop" : "Dequeue"],
                ["peek", k === "stack" ? "Peek top" : "Peek front"],
                ["traverse", "Traverse"],
                ["size", "Size"],
                ["empty", "Is empty"],
                ...(k === "cqueue" ? [["full", "Is full"]] : []),
                ["clear", "Clear"],
              ],
  );
  $("quiz").replaceChildren(
    el("p", "Predict: does this operation change the structure?"),
  );
  for (let answer of [true, false]) {
    let b = el("button", answer ? "Yes" : "No");
    b.onclick = () => {
      let correct = /^(insert|delete|clear|sort|reverse)/.test($("op").value);
      $("feedback").textContent =
        answer === correct
          ? "Correct!"
          : "Not quite. Check the operation type.";
    };
    $("quiz").append(b);
  }
  let feedback = el("p", "");
  feedback.id = "feedback";
  $("quiz").append(feedback);
  document
    .querySelectorAll("nav button")
    .forEach((b) => b.classList.toggle("active", b.dataset.key === k));
  run();
  window.dispatchEvent(new Event("operationchange"));
}
for (let [k, v] of Object.entries(kinds).filter(([k]) => k !== "battle")) {
  let b = el("button", v[0]);
  b.dataset.key = k;
  b.onclick = () => select(k);
  $("nav").append(b);
}
$("stackMode").onchange = () => {
  session = null;
  $("complexity").textContent = linkedMode()
    ? "O(1) push/pop/peek; O(n) traversal"
    : kinds[key][2];
  run();
  window.dispatchEvent(new Event("operationchange"));
};
$("run").onclick = () => run(true);
$("newStructure").onclick = () => {
  session = null;
  run();
};
$("input").onchange = () => {
  session = null;
  run();
};
$("op").onchange = () => {
  run();
  window.dispatchEvent(new Event("operationchange"));
};
$("first").onchange = run;
$("second").onchange = run;
$("reset").onclick = () => {
  stop();
  step = 0;
  render();
};
$("prev").onclick = () => {
  stop();
  step = Math.max(0, step - 1);
  render();
};
$("next").onclick = () => {
  stop();
  step = Math.min(frames.length - 1, step + 1);
  render();
};
$("progress").oninput = () => {
  stop();
  step = Number($("progress").value);
  render();
};
function tick() {
  if (step >= frames.length - 1) {
    stop();
    return;
  }
  step++;
  render();
  timer = setTimeout(tick, 1050 - Number($("speed").value) * 95);
}
$("play").onclick = () => {
  if (timer !== null) {
    stop();
    return;
  }
  if (step === frames.length - 1) step = 0;
  $("play").textContent = "Ⅱ Pause";
  tick();
};
select(
  Object.hasOwn(kinds, new URLSearchParams(location.search).get("topic"))
    ? new URLSearchParams(location.search).get("topic")
    : key,
);

if (deepOp && Array.from($("op").options).some((o) => o.value === deepOp)) {
  $("op").value = deepOp;
  $("op").dispatchEvent(new Event("change"));
}

function showAdvancedMetrics(f) {
  let host = $("traceMetrics");
  if (!host) {
    host = document.createElement("div");
    host.id = "traceMetrics";
    host.className = "trace-metrics";
    $("message").before(host);
  }
  let parts = [];
  if (f.b) {
    for (const [name, t] of f.b)
      parts.push(
        name +
          ": " +
          (t.phase || "") +
          " " +
          (t.iteration || 0) +
          " · " +
          t.comparisons +
          " comparisons",
      );
  } else {
    parts.push("Trace step: " + step);
    if (f.iteration != null)
      parts.push(
        "Pass: " + f.iteration,
        "Comparisons: " + f.comparisons,
        "Swaps: " + f.swaps,
      );
    if (f.visited?.length) parts.push("Visited: " + f.visited.length);
    if (f.active?.length)
      parts.push("Active positions / IDs: " + f.active.join(", "));
    if (f.a && !graph() && key !== "bst") parts.push("Elements: " + f.a.length);
    if (graph() && f.path?.length) parts.push("Route cells: " + f.path.length);
  }
  host.replaceChildren(...parts.map((t) => el("span", t)));
}

function showPointerDiff(f, prev) {
  const host = $("visual");
  if (!f.links || !prev?.links) return;
  const before = new Map(prev.links.map((n) => [n.id, n]));
  const changes = [];
  const ref = (x) => (x === null ? "NULL" : "N" + x);
  for (const n of f.links) {
    const old = before.get(n.id);
    if (!old) changes.push("Allocate N" + n.id + " (data " + n.v + ")");
    for (const field of ["next", "prev"])
      if ((old?.[field] ?? null) !== n[field])
        changes.push(
          "N" +
            n.id +
            "." +
            field +
            ": " +
            ref(old?.[field] ?? null) +
            " → " +
            ref(n[field]),
        );
    before.delete(n.id);
  }
  for (const id of before.keys()) changes.push("Remove N" + id);
  if (f.head !== prev.head)
    changes.push("HEAD: " + ref(prev.head) + " → " + ref(f.head));
  if (f.tail !== prev.tail)
    changes.push("TAIL: " + ref(prev.tail) + " → " + ref(f.tail));
  if (changes.length) {
    const d = el("div", "", "pointer-diff");
    d.append(
      el("strong", "Reference changes in this step"),
      ...changes.map((x) => el("div", x)),
    );
    host.append(d);
  }
}

function highlightStackPhase(f) {
  if (!linkedMode()) return;
  const code = $("operationCode");
  const patterns = {
    allocate: /new Node|malloc|Node\(value/,
    push: /top = node|top = new|count\+\+|count \+=/,
    inspect: /old = top/,
    pop: /top = top(?:->|\.)next|delete old|free\(old\)|count--|count -=/,
    guard: /if.*(?:null|NULL|None)/i,
    peek: /cout|printf|print\(|console\.log|System\.out/,
    traverse: /p(?:->|\.)data|p = p(?:->|\.)next/,
    clear: /while|pop\(/,
    query: /return/,
  };
  const pattern = patterns[f.phase];
  const src = code.textContent.replace(/\n+$/, "");
  code.replaceChildren();
  for (const line of src.split("\n")) {
    const row = el("span", "", "source-phase-line");
    formatSource(row, line);
    if (pattern?.test(line)) row.classList.add("source-phase-active");
    code.append(row, document.createTextNode("\n"));
  }
}
