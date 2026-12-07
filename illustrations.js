import { ringView } from "./ring-view.js";
import { simulate } from "./advanced.js";
import { trace } from "./algorithms.js";
import { arrayTrace } from "./arrays.js";
const ns = "http://www.w3.org/2000/svg";
const make = (tag, attrs = {}, text) => {
  let e = document.createElementNS(ns, tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  if (text !== undefined) e.textContent = text;
  return e;
};
function picture(a, active, key) {
  const list = ["singly", "doubly", "circular"].includes(key),
    stack = key === "stack",
    queue = ["queue", "cqueue", "deque"].includes(key),
    w = list ? 112 : 62,
    width = stack ? 300 : Math.max(340, 40 + a.length * w),
    height = stack ? 58 + a.length * 38 : 112;
  let svg = make("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": `Example ${key}: ${a.join(", ")}`,
  });
  const txt = (x, y, t, size = 13) =>
    svg.append(
      make(
        "text",
        {
          x,
          y,
          "text-anchor": "middle",
          "font-size": size,
          fill: "currentColor",
        },
        t,
      ),
    );
  const line = (x1, y1, x2, y2) =>
    svg.append(
      make("path", {
        d: `M${x1} ${y1} L${x2} ${y2} m-5 -4 l5 4 -5 4`,
        stroke: "currentColor",
        fill: "none",
      }),
    );
  a.forEach((v, i) => {
    let x = stack ? 118 : 20 + i * w,
      y = stack ? 28 + (a.length - 1 - i) * 38 : 26;
    let box = list ? 98 : stack ? 64 : 54;
    svg.append(
      make("rect", {
        x,
        y,
        width: box,
        height: 34,
        rx: 5,
        fill: active.includes(i) ? "#b77a24" : "#315fb5",
      }),
    );
    if (list) {
      let labels =
        key === "doubly"
          ? [
              i ? "N" + (i - 1) : "NULL",
              v,
              i < a.length - 1 ? "N" + (i + 1) : "NULL",
            ]
          : [
              v,
              i < a.length - 1
                ? "N" + (i + 1)
                : key === "circular"
                  ? "N0"
                  : "NULL",
            ];
      labels.forEach((t, j) => {
        let dx = box / labels.length;
        if (j)
          svg.append(
            make("line", {
              x1: x + j * dx,
              x2: x + j * dx,
              y1: y,
              y2: y + 34,
              stroke: "#a9c4e8",
            }),
          );
        svg.append(
          make(
            "text",
            {
              x: x + (j + 0.5) * dx,
              y: y + 21,
              fill: "#fff",
              "font-size": 11,
              "text-anchor": "middle",
            },
            t,
          ),
        );
      });
      txt(x + box / 2, y - 7, "N" + i, 10);
      if (i < a.length - 1) line(x + box, y + 17, x + w, y + 17);
    } else {
      svg.append(
        make(
          "text",
          {
            x: x + box / 2,
            y: y + 22,
            fill: "#fff",
            "font-size": 14,
            "text-anchor": "middle",
          },
          v,
        ),
      );
      if (!stack && !queue) txt(x + box / 2, y + 49, i, 10);
    }
  });
  if (stack && a.length) txt(83, 49, "TOP →", 11);
  if (queue && a.length) {
    txt(47, 18, "FRONT", 10);
    txt(47 + (a.length - 1) * w, 78, "REAR", 10);
  }
  if (list && a.length) {
    txt(45, 78, "HEAD", 10);
    if (key === "circular") {
      svg.append(
        make("path", {
          d: `M${20 + (a.length - 1) * w + 80} 60 V91 H35 V62`,
          stroke: "#28a98b",
          fill: "none",
          "stroke-width": 2,
        }),
      );
      txt(width / 2, 105, "Tail links back to head", 10);
    }
  }
  if (!a.length) txt(width / 2, height / 2, "Empty structure");
  return svg;
}
function graphPicture(frame, key) {
  let svg = make("svg", {
    viewBox: "0 0 330 190",
    role: "img",
    "aria-label": "Graph example",
  });
  if (key === "bst") {
    let nodes = frame.nodes || [],
      coords = {};
    function walk(i, d, x, span) {
      if (i == null || !nodes[i]) return;
      coords[i] = [x, 20 + d * 48];
      walk(nodes[i].left, d + 1, x - span / 2, span / 2);
      walk(nodes[i].right, d + 1, x + span / 2, span / 2);
    }
    walk(0, 0, 165, 150);
    for (let [a, b] of frame.edges || []) {
      if (!coords[a] || !coords[b]) continue;
      svg.append(
        make("line", {
          x1: coords[a][0],
          y1: coords[a][1],
          x2: coords[b][0],
          y2: coords[b][1],
          stroke: "currentColor",
        }),
      );
    }
    for (let n of nodes) {
      if (!coords[n.id]) continue;
      let [x, y] = coords[n.id];
      svg.append(
        make("circle", {
          cx: x,
          cy: y,
          r: 14,
          fill: frame.active.includes(n.id) ? "#b77a24" : "#315fb5",
        }),
        make(
          "text",
          {
            x,
            y: y + 4,
            "text-anchor": "middle",
            fill: "white",
            "font-size": 12,
          },
          n.v,
        ),
      );
    }
  } else
    for (let n of frame.nodes || []) {
      let x = 83 + (n.id % 6) * 28,
        y = 9 + Math.floor(n.id / 6) * 28;
      svg.append(
        make("rect", {
          x,
          y,
          width: 25,
          height: 25,
          rx: 4,
          fill: n.blocked
            ? "#59616e"
            : frame.path.includes(n.id)
              ? "#15966d"
              : frame.active.includes(n.id)
                ? "#b77a24"
                : frame.visited.includes(n.id)
                  ? "#518acb"
                  : "#315fb5",
        }),
        make(
          "text",
          {
            x: x + 12.5,
            y: y + 16,
            "text-anchor": "middle",
            fill: "white",
            "font-size": 10,
          },
          n.id === 0
            ? "S"
            : n.id === 35
              ? "G"
              : key === "dijkstra"
                ? n.v
                : n.id,
        ),
      );
    }
  return svg;
}
export function renderIllustrations() {
  let root = document.querySelector("#illustrations");
  if (!root) return;
  let key = new URLSearchParams(location.search).get("topic") || "bubble",
    op = document.querySelector("#op")?.value || "insert",
    a =
      key === "binary"
        ? [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
        : [30, 10, 20, 40],
    frames;
  try {
    if (
      ["bubble", "selection", "insertion", "merge", "quick", "battle"].includes(
        key,
      )
    )
      frames = trace(key === "battle" ? "bubble" : key, a);
    else if (["insert", "delete", "traverse", "linear", "binary"].includes(key))
      frames = arrayTrace(key, a, {
        pos: 1,
        value: 25,
        target: key === "binary" ? 23 : 20,
      });
    else
      frames = simulate(
        key,
        ["bfs", "dfs", "dijkstra"].includes(key)
          ? [8, 14, 20]
          : key === "bst"
            ? [30, 10, 40, 20]
            : a,
        op,
        25,
        1,
      );
  } catch {
    return;
  }
  if (!frames?.length) return;
  root.replaceChildren();
  let h = document.createElement("h3");
  h.textContent =
    "Illustrated walkthrough" +
    (document.querySelector("#op")
      ? " · " +
        (document.querySelector("#op").selectedOptions[0]?.textContent || "")
      : "");
  root.append(h);
  let grid = document.createElement("div");
  grid.className = "illustration-grid";
  let indices =
    key === "binary"
      ? frames
          .map((f, i) => i)
          .filter(
            (i) =>
              i === 0 ||
              frames[i].message.startsWith("Low=") ||
              i === frames.length - 1,
          )
      : [
          ...new Set([
            0,
            ...frames
              .map((f, i) => i)
              .filter((i) =>
                /^(Compare|Shift|Hold|Pivot:|Write|Follow next pointer|Created|Removed|Visit slot|Reversed)/.test(
                  frames[i].message,
                ),
              )
              .slice(0, 4),
            frames.length - 1,
          ]),
        ];
  for (let [i, index] of indices.entries()) {
    let f = frames[index],
      card = document.createElement("figure"),
      cap = document.createElement("figcaption");
    cap.textContent = `${i + 1}. ${f.message}`;
    card.append(
      cap,
      key === "cqueue"
        ? ringView(f)
        : ["bst", "bfs", "dfs", "dijkstra"].includes(key)
          ? graphPicture(f, key)
          : picture(
              f.a || a,
              key === "binary"
                ? [...(f.active || []), ...(f.fixed || [])]
                : f.active || [],
              key,
            ),
    );
    grid.append(card);
  }
  root.append(grid);
  let p = document.createElement("p");
  p.className = "note";
  p.textContent =
    "Fixed worked example. Use the interactive lab below to try your own values.";
  root.append(p);
}
