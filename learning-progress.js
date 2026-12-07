import { topics } from "./catalog.js";
import { sections } from "./curriculum.js";
export const orderedTopics = sections.flatMap((s) =>
  s.groups.flatMap(([, keys]) =>
    keys.map((k) => topics.find((t) => t.key === k)).filter(Boolean),
  ),
);
export function nextTopic(key) {
  const i = orderedTopics.findIndex((t) => t.key === key);
  return i < 0 ? null : orderedTopics[i + 1] || null;
}
export function readCompletion(store = localStorage) {
  try {
    const raw = JSON.parse(store.getItem("av-completed") || "[]");
    return Array.isArray(raw)
      ? [...new Set(raw.filter((k) => orderedTopics.some((t) => t.key === k)))]
      : [];
  } catch {
    return [];
  }
}
export function toggleCompletion(key, store = localStorage) {
  const done = readCompletion(store);
  if (!orderedTopics.some((t) => t.key === key)) return done;
  const next = done.includes(key)
    ? done.filter((k) => k !== key)
    : [...done, key];
  store.setItem("av-completed", JSON.stringify(next));
  return next;
}
export function summarize(done, history = {}) {
  const keys = new Set(done);
  const count = orderedTopics.filter((t) => keys.has(t.key)).length;
  const attempts = (t) =>
    Array.isArray(history[t.key])
      ? history[t.key].filter(
          (a) =>
            a &&
            Number.isInteger(a.score) &&
            Number.isInteger(a.total) &&
            a.total > 0 &&
            a.score >= 0 &&
            a.score <= a.total,
        )
      : [];
  return {
    count,
    total: orderedTopics.length,
    percent: Math.round((count / Math.max(1, orderedTopics.length)) * 100),
    attempted: orderedTopics.filter((t) => attempts(t).length).length,
    attempts: orderedTopics.reduce((n, t) => n + attempts(t).length, 0),
    categories: sections.map((s) => {
      const all = s.groups.flatMap(([, k]) => k);
      const n = all.filter((k) => keys.has(k)).length;
      return {
        name: s.name,
        count: n,
        total: all.length,
        percent: Math.round((n / Math.max(1, all.length)) * 100),
        next:
          orderedTopics.find((t) => all.includes(t.key) && !keys.has(t.key)) ||
          null,
      };
    }),
  };
}
