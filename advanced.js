import { isList, linkedTrace, ringTrace } from "./structures.js";
import { trace } from "./algorithms.js";
// Independent, deterministic traces for the advanced laboratory.
export function simulate(
  kind,
  input,
  op,
  value = 42,
  pos = 0,
  previous = null,
) {
  if (isList(kind)) return linkedTrace(kind, input, op, value, pos, previous);
  if (kind === "cqueue") return ringTrace(input, op, value, previous);
  let a = [...input],
    frames = [],
    visited = [],
    edges = [],
    nodes = [],
    path = [];
  const emit = (message, active = []) =>
    frames.push({
      a: [...a],
      message,
      active: [...active],
      visited: [...visited],
      edges: edges.map((e) => [...e]),
      nodes: nodes.map((n) => ({ ...n })),
      path: [...path],
    });
  if (
    [
      "singly",
      "doubly",
      "circular",
      "stack",
      "queue",
      "deque",
      "cqueue",
    ].includes(kind)
  ) {
    emit("Initial structure");
    if (op === "sort") {
      return trace("bubble", a).map((f) => ({
        ...f,
        visited: f.fixed,
        edges: [],
        nodes: [],
        path: [],
      }));
    }
    if (op === "reverse") {
      for (let i = 0, j = a.length - 1; i < j; i++, j--) {
        [a[i], a[j]] = [a[j], a[i]];
        emit("Exchange values at " + i + " and " + j, [i, j]);
      }
      emit("Values reversed");
      return frames;
    }
    if (op === "search") {
      for (let i = 0; i < a.length; i++) {
        visited.push(i);
        emit("Compare " + a[i] + " with " + value, [i]);
        if (a[i] === value) {
          emit("Found at index " + i, [i]);
          return frames;
        }
      }
      emit("Not found");
      return frames;
    }
    if (op === "size" || op === "empty" || op === "full") {
      emit(
        op === "size"
          ? "Size: " + a.length
          : op === "empty"
            ? "Empty: " + (a.length === 0)
            : "Full: " + (a.length === 8),
      );
      return frames;
    }
    if (op === "clear") {
      a = [];
      emit("Structure cleared");
      return frames;
    }
    if (
      op === "insertFront" ||
      op === "insertRear" ||
      op === "deleteFront" ||
      op === "deleteRear"
    ) {
      pos = op.endsWith("Front")
        ? 0
        : op.startsWith("insert")
          ? a.length
          : a.length - 1;
      op = op.startsWith("insert") ? "insert" : "delete";
    }
    if (op === "insert") {
      if (["stack", "queue", "deque"].includes(kind) && a.length >= 8)
        throw Error("Structure full (capacity 8)");
      let p =
        kind === "stack"
          ? a.length
          : kind === "queue" || kind === "cqueue"
            ? a.length
            : pos;
      if (p < 0 || p > a.length) throw Error("Invalid insertion index");
      if (kind === "cqueue" && a.length >= 8)
        throw Error("Queue full (capacity 8)");
      for (
        let i = 0;
        i < p && ["singly", "doubly", "circular"].includes(kind);
        i++
      )
        emit(`Follow next pointer at index ${i}`, [i]);
      a.splice(p, 0, value);
      emit(`Insert ${value} at index ${p}; update links / boundary`, [p]);
    } else if (op === "delete" || op === "peek") {
      if (!a.length) {
        emit("Structure is empty");
        return frames;
      }
      let p =
        kind === "stack"
          ? a.length - 1
          : kind === "queue" || kind === "cqueue"
            ? 0
            : pos;
      if (p < 0 || p >= a.length) throw Error("Invalid index");
      for (
        let i = 0;
        i <= p && ["singly", "doubly", "circular"].includes(kind);
        i++
      )
        emit(`Visit node ${a[i]}`, [i]);
      let v = a[p];
      if (op === "delete") {
        a.splice(p, 1);
        emit(`Removed ${v}; update links / boundary`);
      } else emit(`Read ${v} without removing`, [p]);
    } else {
      let order = Array.from({ length: a.length }, (_, i) => i);
      if (kind === "stack" || op === "backward") order.reverse();
      for (let i of order) {
        visited.push(i);
        emit(`Visit ${a[i]}`, [i]);
      }
      emit("Traversal complete");
    }
    return frames;
  }
  if (kind === "bst") {
    const add = (v) => {
      if (!nodes.length) {
        nodes.push({ id: 0, v, left: null, right: null });
        emit(`Create root ${v}`, [0]);
        return;
      }
      let i = 0;
      while (true) {
        emit(`Compare ${v} with ${nodes[i].v}`, [i]);
        let side = v < nodes[i].v ? "left" : "right";
        if (nodes[i][side] === null) {
          let id = nodes.length;
          nodes[i][side] = id;
          nodes.push({ id, v, left: null, right: null });
          edges.push([i, id]);
          emit(`Attach ${v} as ${side} child`, [id]);
          break;
        }
        i = nodes[i][side];
      }
    };
    for (const v of a) add(v);
    if (op === "insert") add(value);
    else if (op === "delete") {
      let values = [...a],
        p = values.indexOf(value);
      if (p < 0) emit("Value not found");
      else {
        // standard successor deletion, preserving other nodes
        const remove = (id, v) => {
          if (id === null) return null;
          let n = nodes[id];
          emit(`Inspect ${n.v}`, [id]);
          if (v < n.v) n.left = remove(n.left, v);
          else if (v > n.v) n.right = remove(n.right, v);
          else {
            if (n.left === null) return n.right;
            if (n.right === null) return n.left;
            let s = n.right;
            while (nodes[s].left !== null) s = nodes[s].left;
            n.v = nodes[s].v;
            n.right = remove(n.right, n.v);
          }
          return id;
        };
        let root = remove(0, value),
          keep = [];
        const walk = (id) => {
          if (id === null) return;
          keep.push(id);
          walk(nodes[id].left);
          walk(nodes[id].right);
        };
        walk(root);
        let old = nodes;
        nodes = keep.map((id) => ({
          ...old[id],
          id: keep.indexOf(id),
          left: old[id].left === null ? null : keep.indexOf(old[id].left),
          right: old[id].right === null ? null : keep.indexOf(old[id].right),
        }));
        edges = nodes.flatMap((n) =>
          [n.left, n.right].filter((x) => x !== null).map((x) => [n.id, x]),
        );
        emit(`Deleted ${value}`);
      }
    } else {
      const walk = (id) => {
        if (id === null) return;
        let n = nodes[id];
        const visit = () => {
          visited.push(id);
          emit(
            `Visit ${n.v}; order: ${visited.map((i) => nodes[i].v).join(", ")}`,
            [id],
          );
        };
        if (op === "preorder") visit();
        walk(n.left);
        if (op === "inorder") visit();
        walk(n.right);
        if (op === "postorder") visit();
      };
      if (nodes.length) walk(0);
    }
    return frames;
  }
  // Grid graph: orthogonal neighbors, blocked cells, nonnegative entry weights.
  const count = 36,
    blocked = new Set(input),
    weights = Array.from({ length: count }, (_, i) => 1 + ((i * 7) % 5));
  for (let i = 0; i < count; i++)
    nodes.push({ id: i, v: weights[i], blocked: blocked.has(i) });
  const neighbors = (i) =>
    [i - 6, i + 6, i % 6 ? i - 1 : -1, i % 6 < 5 ? i + 1 : -1].filter(
      (j) => j >= 0 && j < count && !blocked.has(j),
    );
  let q = [0],
    dist = Array(count).fill(Infinity),
    parent = Array(count).fill(-1),
    seen = new Set();
  dist[0] = 0;
  emit("Start at cell 0; goal is cell 35");
  while (q.length) {
    if (kind === "dijkstra") q.sort((x, y) => dist[x] - dist[y]);
    let i = kind === "dfs" ? q.pop() : q.shift();
    if (seen.has(i)) continue;
    seen.add(i);
    visited.push(i);
    emit(`Visit cell ${i}; cost ${dist[i]}`, [i]);
    if (i === 35) break;
    for (let j of neighbors(i)) {
      let d = dist[i] + (kind === "dijkstra" ? weights[j] : 1);
      if (!seen.has(j) && d < dist[j]) {
        dist[j] = d;
        parent[j] = i;
        q.push(j);
        emit(`Discover ${j} from ${i}`, [j]);
      }
    }
  }
  if (seen.has(35)) {
    for (let i = 35; i !== -1; i = parent[i]) path.unshift(i);
    emit(`Route found: ${path.length - 1} edges, cost ${dist[35]}`);
  } else emit("No route exists");
  return frames;
}
