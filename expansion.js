export const newTopics = [
  [
    "infix",
    "Infix to Postfix",
    "Stacks",
    "Convert expressions using an operator stack.",
  ],
  [
    "postfix",
    "Postfix Evaluation",
    "Stacks",
    "Evaluate postfix expressions using a value stack.",
  ],
  [
    "priority",
    "Priority Queue",
    "Queues",
    "Remove the highest-priority item first.",
  ],
  [
    "dcircular",
    "Doubly Circular Linked List",
    "Linked Lists",
    "Maintain two-way links with wraparound.",
  ],
  [
    "recursion",
    "Recursion and Call Stack",
    "Recursion",
    "Trace recursive factorial calls and returns.",
  ],
  [
    "hashing",
    "Hashing with Linear Probing",
    "Hashing",
    "Resolve collisions by probing consecutive slots.",
  ],
  [
    "knapsack",
    "0/1 Knapsack",
    "Dynamic Programming",
    "Build a table of optimal subproblem values.",
  ],
  [
    "queens",
    "N-Queens",
    "Backtracking",
    "Place queens and undo conflicting choices.",
  ],
];
export function simulate(key, input) {
  const frames = [];
  const add = (message, rows, meta = {}) =>
    frames.push({
      message,
      rows: structuredClone(rows),
      meta: structuredClone(meta),
    });
  const fail = (m) => {
    throw Error(m);
  };
  const nums = () => {
    const a = input
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (!input.trim() || a.some((v) => !Number.isSafeInteger(v)))
      fail("Enter integers separated by spaces or commas.");
    return a;
  };
  if (key === "infix") {
    let out = [],
      st = [],
      p = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 },
      tokens = input.match(/\d+|[A-Za-z]+|[+*/^()-]/g) || [];
    if (tokens.join("") !== input.replace(/\s/g, "") || !tokens.length)
      fail("Use operands, parentheses and + - * / ^.");
    let need = true;
    for (const t of tokens) {
      if (/^[\da-z]/i.test(t)) {
        if (!need) fail("Missing operator");
        out.push(t);
        need = false;
      } else if (t === "(") {
        if (!need) fail("Missing operator");
        st.push(t);
      } else if (t === ")") {
        if (need) fail("Missing operand");
        while (st.length && st.at(-1) !== "(") out.push(st.pop());
        if (!st.length) fail("Unmatched parenthesis");
        st.pop();
      } else {
        if (need) fail("Missing operand");
        while (
          st.length &&
          p[st.at(-1)] &&
          (p[st.at(-1)] > p[t] || (p[st.at(-1)] === p[t] && t !== "^"))
        )
          out.push(st.pop());
        st.push(t);
        need = true;
      }
      add(
        "Read " + t,
        [
          ["Operator stack", st],
          ["Output", out],
        ],
        { token: t },
      );
    }
    if (need) fail("Missing operand");
    while (st.length) {
      let t = st.pop();
      if (t === "(") fail("Unmatched parenthesis");
      out.push(t);
      add(
        "Pop " + t,
        [
          ["Operator stack", st],
          ["Output", out],
        ],
        { token: "End", popped: t },
      );
    }
    return frames;
  }
  if (key === "postfix") {
    let st = [];
    for (const t of input.trim().split(/\s+/)) {
      let calculation = null;
      if (/^[-+]?\d+(\.\d+)?$/.test(t)) st.push(Number(t));
      else {
        if (!["+", "-", "*", "/", "^"].includes(t) || st.length < 2)
          fail("Invalid postfix expression");
        let b = st.pop(),
          a = st.pop();
        if (t === "/" && b === 0) fail("Division by zero");
        let v =
          t === "+"
            ? a + b
            : t === "-"
              ? a - b
              : t === "*"
                ? a * b
                : t === "/"
                  ? a / b
                  : a ** b;
        if (!Number.isFinite(v)) fail("Nonfinite result");
        st.push(v);
        calculation = `${a} ${t} ${b} = ${v}`;
      }
      add("Process " + t, [["Value stack (top at right)", st]], {
        token: t,
        calculation,
      });
    }
    if (st.length !== 1) fail("Expression must leave exactly one result");
    return frames;
  }
  if (key === "priority") {
    let a = input
      .trim()
      .split(/\s+/)
      .map((s, i) => {
        let [v, p] = s.split(":").map(Number);
        if (!Number.isFinite(v) || !Number.isFinite(p))
          fail("Use value:priority pairs");
        return { v, p, i };
      });
    const row = () => a.map((x) => `${x.v} (p=${x.p})`);
    let removed = [];
    add("Initial queue; smaller priority number wins", [["Queue", row()]], {
      items: a,
      removed,
    });
    while (a.length) {
      let j = 0;
      for (let i = 1; i < a.length; i++) {
        if (a[i].p < a[j].p) j = i;
        add("Compare priorities; candidate " + a[j].v, [["Queue", row()]], {
          items: a,
          removed,
          active: a[i].i,
          candidate: a[j].i,
        });
      }
      let x = a.splice(j, 1)[0];
      removed.push(x);
      add("Remove " + x.v, [["Queue", row()]], {
        items: a,
        removed,
        candidate: null,
      });
    }
    return frames;
  }
  if (key === "dcircular") {
    let [raw, operation = "traverse", arg = "0", position = "0"] = input
      .split(";")
      .map((x) => x.trim());
    let a = raw ? raw.split(/[\s,]+/).map(Number) : [];
    if (a.length > 12 || a.some((v) => !Number.isSafeInteger(v)))
      fail("Enter at most 12 integers");
    let head = null,
      tail = null,
      count = 0,
      nextId = 0;
    function insert(value, pos) {
      if (
        !Number.isSafeInteger(value) ||
        !Number.isInteger(pos) ||
        pos < 0 ||
        pos > count ||
        count === 12
      )
        fail("Invalid insertion or capacity reached");
      let n = { id: nextId++, v: value };
      if (!count) {
        head = tail = n;
        n.next = n.prev = n;
      } else {
        let after = head;
        for (let j = 0; j < pos; j++) after = after.next;
        let before = after.prev;
        n.next = after;
        n.prev = before;
        before.next = n;
        after.prev = n;
        if (pos === 0) head = n;
        if (pos === count) tail = n;
      }
      count++;
    }
    function remove(pos) {
      if (!Number.isInteger(pos) || pos < 0 || pos >= count)
        fail("Invalid deletion index");
      let p = head;
      for (let j = 0; j < pos; j++) p = p.next;
      if (count === 1) head = tail = null;
      else {
        p.prev.next = p.next;
        p.next.prev = p.prev;
        if (p === head) head = p.next;
        if (p === tail) tail = p.prev;
      }
      count--;
    }
    function snapshot(message, active) {
      let rows = [],
        nodes = [],
        p = head;
      for (let j = 0; j < count; j++, p = p.next) {
        rows.push(`N${p.prev.id} | ${p.v} | N${p.next.id}`);
        nodes.push({ id: p.id, prev: p.prev.id, next: p.next.id, value: p.v });
      }
      add(
        message,
        [
          ["PREV | DATA | NEXT", rows],
          ["Active node", active == null ? [] : ["N" + active]],
        ],
        { nodes, active, head: head?.id, tail: tail?.id, operation },
      );
    }
    for (const v of a) insert(v, count);
    if (operation === "traverse" || operation === "backward") {
      let p = operation === "backward" ? tail : head;
      if (!count) snapshot("Empty list");
      for (let j = 0; j < count; j++) {
        snapshot("Visit N" + p.id, p.id);
        p = operation === "backward" ? p.prev : p.next;
      }
    } else {
      snapshot("Initial circular links");
      if (operation === "insert") insert(Number(arg), Number(position));
      else if (operation === "delete") remove(Number(position));
      else fail("Unknown operation");
      snapshot("Updated circular links");
    }
    return frames;
  }
  if (key === "recursion") {
    let [n] = nums();
    if (n < 0 || n > 12 || nums().length !== 1)
      fail("Enter one integer from 0 to 12");
    let st = [];
    function fact(x) {
      st.push("fact(" + x + ")");
      add("Call fact(" + x + ")", [["Call stack", st]], {
        n: x,
        phase: x <= 1 ? "base" : "call",
      });
      let r = x <= 1 ? 1 : x * fact(x - 1);
      st.pop();
      add(
        "Return " + r,
        [
          ["Call stack", st],
          ["Return value", [r]],
        ],
        { n: x, phase: "return", result: r },
      );
      return r;
    }
    fact(n);
    return frames;
  }
  if (key === "hashing") {
    let a = nums(),
      table = Array(11).fill(null);
    if (a.length > 11) fail("At most 11 values");
    for (const x of a) {
      let i = ((x % 11) + 11) % 11;
      while (table[i] !== null) {
        add("Collision at index " + i, [["Slots", table]], {
          key: x,
          home: ((x % 11) + 11) % 11,
          index: i,
          phase: "collision",
        });
        i = (i + 1) % 11;
      }
      table[i] = x;
      add("Insert " + x + " at index " + i, [["Slots", table]], {
        key: x,
        home: ((x % 11) + 11) % 11,
        index: i,
        phase: "insert",
      });
    }
    return frames;
  }
  if (key === "knapsack") {
    let [cap, ...pairs] = nums();
    if (
      cap < 0 ||
      cap > 15 ||
      pairs.length % 2 ||
      !pairs.length ||
      pairs.length > 16
    )
      fail("Use capacity then weight,value pairs; capacity 0–15");
    let dp = Array(cap + 1).fill(0);
    for (let i = 0; i < pairs.length; i += 2) {
      let w = pairs[i],
        v = pairs[i + 1];
      if (w <= 0 || v < 0)
        fail("Positive weights and nonnegative values required");
      for (let c = cap; c >= w; c--) {
        let old = dp[c],
          source = dp[c - w],
          take = source + v;
        dp[c] = Math.max(old, take);
        add(
          `Item ${i / 2 + 1}, capacity ${c}`,
          [["Best value by capacity", dp]],
          {
            item: i / 2 + 1,
            weight: w,
            value: v,
            capacity: c,
            sourceIndex: c - w,
            old,
            source,
            take,
            result: dp[c],
            items: Array.from({ length: pairs.length / 2 }, (_, j) => ({
              weight: pairs[j * 2],
              value: pairs[j * 2 + 1],
            })),
          },
        );
      }
    }
    if (!frames.length) add("No item fits", [["Best value by capacity", dp]]);
    return frames;
  }
  if (key === "queens") {
    let [n] = nums();
    if (n < 1 || n > 6 || nums().length !== 1) fail("Enter board size 1–6");
    let a = [];
    function visit(r) {
      if (r === n) return true;
      for (let c = 0; c < n; c++) {
        if (a.some((x, i) => x === c || Math.abs(x - c) === r - i)) continue;
        a.push(c);
        add("Place queen at " + r + "," + c, [["Queen column by row", a]], {
          size: n,
          row: r,
          col: c,
        });
        if (visit(r + 1)) return true;
        a.pop();
        add("Backtrack row " + r, [["Queen column by row", a]], {
          size: n,
          row: r,
          col: c,
          backtrack: true,
        });
      }
      return false;
    }
    let ok = visit(0);
    add(ok ? "Solution found" : "No solution", [["Queen column by row", a]], {
      size: n,
      done: true,
    });
    return frames;
  }
  fail("Unknown topic");
}
