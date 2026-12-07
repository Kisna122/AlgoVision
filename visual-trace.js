// Presentation only: all values come from immutable algorithm snapshots.
export function drawTrace(host, key, frames, index) {
  const f = frames[index],
    m = f.meta || {},
    a = f.rows[0][1];
  host.replaceChildren();
  const el = (tag, text = "", cls = "") => {
    const n = document.createElement(tag);
    n.textContent = text;
    n.className = cls;
    return n;
  };
  const add = (tag, text, cls) => {
    const n = el(tag, text, cls);
    host.append(n);
    return n;
  };
  const table = (headers, rows, active = -1) => {
    const wrap = add("div", "", "trace-scroll"),
      t = el("table", "", "trace-table"),
      h = el("thead"),
      hr = el("tr");
    headers.forEach((x) => hr.append(el("th", x)));
    h.append(hr);
    t.append(h);
    const b = el("tbody");
    rows.forEach((r, i) => {
      const tr = el("tr", "", i === active ? "trace-active" : "");
      r.forEach((x) => tr.append(el("td", String(x ?? "—"))));
      b.append(tr);
    });
    t.append(b);
    wrap.append(t);
    return wrap;
  };
  const cells = (values, labels, active, secondary) => {
    const row = add("div", "", "trace-slots");
    values.forEach((v, i) => {
      let b = el(
        "div",
        "",
        "trace-slot" +
          (i === active
            ? " trace-focus"
            : i === secondary
              ? " trace-source"
              : ""),
      );
      b.append(el("small", labels[i]), el("strong", String(v ?? "—")));
      row.append(b);
    });
    return row;
  };
  const stack = (values) => {
    const box = add("div", "", "trace-stack");
    box.append(el("small", "TOP ↓"));
    [...values]
      .reverse()
      .forEach((v, i) =>
        box.append(el("div", String(v), i === 0 ? "trace-focus" : "")),
      );
    if (!values.length) box.append(el("div", "Empty"));
    box.append(el("small", "BOTTOM"));
  };
  if (key === "infix" || key === "postfix") {
    const inf = key === "infix";
    add(
      "p",
      inf
        ? "Stack shown bottom → top (rightmost is top). Output accumulates left to right."
        : "Scan left to right. Pop the right operand first, then the left operand.",
      "trace-caption",
    );
    table(
      inf
        ? ["Symbol scanned", "Stack", "Output"]
        : ["Symbol scanned", "Stack", "Output / calculation"],
      frames
        .slice(0, index + 1)
        .map((x, i) => [
          x.meta?.token || x.message,
          x.rows[0][1].join(" ") || "—",
          inf
            ? x.rows[1][1].join(" ") || "—"
            : x.meta?.calculation ||
              (i === frames.length - 1
                ? "Result: " + x.rows[0][1][0]
                : "Push operand"),
        ]),
      index,
    );
    if (!inf) {
      add("h4", "Current operand stack");
      stack(a);
      if (m.calculation) add("p", m.calculation, "trace-callout");
    }
  } else if (key === "dcircular") {
    const nodes = m.nodes || [];
    if (!nodes.length) {
      add("p", "HEAD = NULL · TAIL = NULL", "trace-callout");
      return;
    }
    add("p", `HEAD = N${m.head}   ·   TAIL = N${m.tail}`, "trace-callout");
    const scroll = add("div", "", "trace-scroll"),
      track = el("div", "", "dc-track");
    scroll.append(track);
    track.append(
      el("div", `↶  NEXT wrap: N${m.tail} → N${m.head}`, "dc-wrap dc-next"),
    );
    const chain = el("div", "", "dc-chain");
    nodes.forEach((n, i) => {
      const node = el(
        "div",
        "",
        "dc-node" + (n.id === m.active ? " trace-focus" : ""),
      );
      node.append(
        el(
          "strong",
          "N" +
            n.id +
            (n.id === m.head ? " · HEAD" : "") +
            (n.id === m.tail ? " · TAIL" : ""),
        ),
      );
      const fields = el("div", "", "dc-fields");
      [
        ["PREV", "N" + n.prev],
        ["DATA", n.value],
        ["NEXT", "N" + n.next],
      ].forEach(([k, v]) => {
        const f = el("div");
        f.append(el("small", k), el("b", String(v)));
        fields.append(f);
      });
      node.append(fields);
      chain.append(node);
      if (i < nodes.length - 1) {
        const arrows = el("div", "", "dc-arrows");
        arrows.append(el("span", "→"), el("span", "←"));
        chain.append(arrows);
      }
    });
    track.append(
      chain,
      el("div", `↷  PREV wrap: N${m.head} → N${m.tail}`, "dc-wrap dc-prev"),
    );
    add(
      "p",
      "Blue arrows: next · Purple arrows: prev · Amber: active node. IDs represent references, not memory addresses.",
      "trace-caption",
    );
  } else if (key === "priority") {
    add(
      "p",
      "Lower priority number = higher priority. Equal priorities retain arrival order.",
      "trace-caption",
    );
    const items = m.items || [];
    table(
      ["Arrival #", "Value", "Priority", "State"],
      items.map((x) => [
        x.i + 1,
        x.v,
        x.p,
        x.i === m.candidate
          ? "Best candidate"
          : x.i === m.active
            ? "Comparing"
            : "Waiting",
      ]),
      items.findIndex((x) => x.i === m.candidate),
    );
    if (!items.length) add("p", "Queue empty", "trace-callout");
    add("h4", "Removal order");
    cells(
      (m.removed || []).map((x) => x.v),
      (m.removed || []).map((x, i) => `#${i + 1} · p=${x.p}`),
    );
  } else if (key === "recursion") {
    add(
      "p",
      m.phase === "return"
        ? `Return from factorial(${m.n}) = ${m.result}`
        : m.phase === "base"
          ? `Base case: factorial(${m.n}) = 1`
          : `Call factorial(${m.n})`,
      "trace-callout",
    );
    stack(a.map((x) => x.replace("fact", "factorial")));
    add("h4", "Return / unwind history");
    table(
      ["Function", "Returned value"],
      frames
        .slice(0, index + 1)
        .filter((x) => x.meta?.phase === "return")
        .map((x) => [`factorial(${x.meta.n})`, x.meta.result]),
    );
    if (m.phase === "return" && m.n > 1)
      add("p", `${m.n} × ${m.result / m.n} = ${m.result}`, "trace-callout");
  } else if (key === "hashing") {
    add(
      "p",
      `Key ${m.key} · h(key) = ${m.home} · ${m.phase === "collision" ? "Collision at" : "Insert at"} slot ${m.index}`,
      "trace-callout",
    );
    cells(
      a,
      a.map((_, i) => `Index ${i}`),
      m.index,
      m.home,
    );
    add(
      "p",
      m.phase === "collision"
        ? `Occupied by ${a[m.index]}. Next probe = (${m.index} + 1) % 11 = ${(m.index + 1) % 11}.`
        : "Slot occupied by the new key.",
      "trace-caption",
    );
  } else if (key === "knapsack") {
    if (m.items) {
      table(
        ["Item", "Weight", "Value"],
        m.items.map((x, i) => [i + 1, x.weight, x.value]),
        m.item - 1,
      );
      add(
        "p",
        `Item ${m.item} · capacity ${m.capacity} · weight ${m.weight} · value ${m.value}`,
        "trace-callout",
      );
    }
    cells(
      a,
      a.map((_, i) => `Capacity ${i}`),
      m.capacity,
      m.sourceIndex,
    );
    if (m.item)
      add(
        "p",
        `dp[${m.capacity}] = max(${m.old}, dp[${m.sourceIndex}] + ${m.value}) = max(${m.old}, ${m.source} + ${m.value}) = ${m.result}`,
        "trace-callout",
      );
    add(
      "p",
      "Amber: updated cell · Blue outline: source cell. Capacities run right to left so each item is used at most once.",
      "trace-caption",
    );
    add("p", `Best value at full capacity: ${a.at(-1)}`);
  } else if (key === "queens") {
    const n = m.size || 4,
      board = add("div", "", "queen-board");
    board.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
    board.style.maxWidth = `${n * 64}px`;
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        let b = el(
          "div",
          a[r] === c ? "♛" : "",
          `queen-cell ${(r + c) % 2 ? "queen-dark" : "queen-light"} ${r === m.row && c === m.col ? "queen-active" : ""}`,
        );
        b.setAttribute(
          "aria-label",
          `Row ${r + 1}, column ${c + 1}${a[r] === c ? ", queen" : ""}`,
        );
        board.append(b);
      }
    add(
      "p",
      `${a.length}/${n} queens placed${m.backtrack ? " · Undo last placement" : ""}`,
      "trace-callout",
    );
  }
}
