import { trace } from "./algorithms.js";
export const isList = (k) => ["singly", "doubly", "circular"].includes(k);
export function linkedTrace(kind, input, op, value, pos, previous) {
  let head = null,
    tail = null,
    n = 0,
    nextId = previous?.nextId ?? 0,
    frames = [],
    visited = [];
  const order = () => {
    let result = [],
      p = head;
    for (let i = 0; i < n; i++, p = p.next) result.push(p);
    return result;
  };
  const close = () => {
    if (tail) tail.next = kind === "circular" ? head : null;
    if (head && kind === "doubly") head.prev = null;
  };
  const append = (v, id) => {
    let p = { id: id ?? nextId++, v, next: null, prev: null };
    if (tail) {
      tail.next = p;
      if (kind === "doubly") p.prev = tail;
    } else head = p;
    tail = p;
    n++;
    close();
  };
  if (previous) previous.links.forEach((p) => append(p.v, p.id));
  else input.forEach((v) => append(v));
  const emit = (message, active = [], metrics = {}) => {
    let list = order(),
      links = list.map((p) => ({
        id: p.id,
        v: p.v,
        next: p.next?.id ?? null,
        prev: p.prev?.id ?? null,
      }));
    frames.push({
      a: list.map((p) => p.v),
      links,
      nextId,
      head: head?.id ?? null,
      tail: tail?.id ?? null,
      message,
      active,
      visited: [...visited],
      edges: [],
      nodes: [],
      path: [],
      ...metrics,
    });
  };
  const at = (i) => {
    let p = head;
    while (i-- > 0) p = p.next;
    return p;
  };
  emit("Initial structure");
  if (op === "sort") {
    for (const f of trace(
      "bubble",
      order().map((p) => p.v),
    ).slice(1)) {
      order().forEach((p, i) => (p.v = f.a[i]));
      emit(f.message, f.active ?? [], {
        iteration: f.iteration,
        comparisons: f.comparisons,
        swaps: f.swaps,
        writes: f.writes,
      });
    }
    return frames;
  }
  if (op === "reverse") {
    if (tail && kind === "circular") tail.next = null;
    let p = head,
      prev = null;
    while (p) {
      let next = p.next;
      p.next = prev;
      if (kind === "doubly") p.prev = next;
      prev = p;
      p = next;
    }
    [head, tail] = [tail, head];
    close();
    emit("Reversed actual next links; head and tail exchanged");
    return frames;
  }
  if (op === "clear") {
    head = tail = null;
    n = 0;
    emit("Structure cleared");
    return frames;
  }
  if (op === "size" || op === "empty") {
    emit(op === "size" ? `Size: ${n}` : `Empty: ${n === 0}`);
    return frames;
  }
  if (op === "search" || op === "traverse" || op === "backward") {
    let p = op === "backward" ? tail : head;
    for (let i = 0; i < n; i++) {
      let j = op === "backward" ? n - 1 - i : i;
      visited.push(j);
      emit(`Visit ${p.v}`, [j]);
      if (op === "search" && p.v === value) {
        emit(`Found at index ${j}`, [j]);
        return frames;
      }
      p = op === "backward" ? p.prev : p.next;
    }
    emit(op === "search" ? "Not found" : "Traversal complete");
    return frames;
  }
  if (op.endsWith("Front")) pos = 0;
  if (op.endsWith("Rear")) pos = op.startsWith("insert") ? n : n - 1;
  if (op.startsWith("insert")) {
    if (pos < 0 || pos > n) throw Error("Invalid insertion index");
    for (let i = 0; i < pos; i++)
      emit(`Follow next pointer at index ${i}`, [i]);
    let before = pos ? at(pos - 1) : null,
      after = pos < n ? at(pos) : null,
      p = {
        id: nextId++,
        v: value,
        next: after,
        prev: kind === "doubly" ? before : null,
      };
    if (before) before.next = p;
    else head = p;
    if (after && kind === "doubly") after.prev = p;
    if (pos === n) tail = p;
    n++;
    close();
    emit(`Created N${p.id}; updated links`, [pos]);
  } else if (op.startsWith("delete")) {
    if (!n) {
      emit("Structure is empty");
      return frames;
    }
    if (pos < 0 || pos >= n) throw Error("Invalid index");
    for (let i = 0; i <= pos; i++) emit(`Visit node ${at(i).v}`, [i]);
    let p = at(pos),
      before = pos ? at(pos - 1) : null,
      after = pos < n - 1 ? p.next : null;
    if (before) before.next = after;
    else head = after;
    if (after && kind === "doubly") after.prev = before;
    if (pos === n - 1) tail = before;
    n--;
    close();
    emit(`Removed N${p.id}; updated links`);
  }
  return frames;
}
export function ringTrace(input, op, value, previous) {
  let slots = previous ? [...previous.slots] : Array(8).fill(null),
    front = previous?.front ?? 0,
    count = previous?.count ?? input.length,
    frames = [],
    visited = [];
  if (!previous) {
    if (input.length > 8) throw Error("Capacity is 8");
    input.forEach((v, i) => (slots[i] = v));
  }
  const emit = (message, active = []) =>
    frames.push({
      a: Array.from({ length: count }, (_, i) => slots[(front + i) % 8]),
      slots: [...slots],
      front,
      count,
      rear: count ? (front + count - 1) % 8 : null,
      message,
      active,
      visited: [...visited],
      nodes: [],
      edges: [],
      path: [],
    });
  emit("Initial circular buffer");
  if (op === "insert") {
    if (count === 8) throw Error("Queue full (capacity 8)");
    let i = (front + count) % 8;
    slots[i] = value;
    count++;
    emit(`Write to slot ${i} using modulo 8`, [i]);
  } else if (op === "delete") {
    if (!count) emit("Structure is empty");
    else {
      let i = front,
        v = slots[i];
      slots[i] = null;
      front = (front + 1) % 8;
      count--;
      emit(`Removed ${v}; front advances to ${front}`, [i]);
    }
  } else if (op === "peek")
    emit(
      count ? `Front value: ${slots[front]}` : "Structure is empty",
      count ? [front] : [],
    );
  else if (op === "clear") {
    slots.fill(null);
    front = 0;
    count = 0;
    emit("Structure cleared");
  } else if (op === "size" || op === "empty" || op === "full")
    emit(
      op === "size"
        ? `Size: ${count}`
        : op === "empty"
          ? `Empty: ${count === 0}`
          : `Full: ${count === 8}`,
    );
  else {
    for (let j = 0; j < count; j++) {
      let i = (front + j) % 8;
      visited.push(i);
      emit(`Visit slot ${i}`, [i]);
    }
    emit("Traversal complete");
  }
  return frames;
}
