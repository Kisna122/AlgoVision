export function history(store = localStorage) {
  try {
    const data = JSON.parse(store.getItem("av-quiz-history") || "{}");
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}
export function recordQuiz(key, score, total, store = localStorage) {
  if (
    !Number.isInteger(score) ||
    !Number.isInteger(total) ||
    total < 1 ||
    score < 0 ||
    score > total
  )
    throw Error("Invalid score");
  const all = history(store),
    previous = Array.isArray(all[key]) ? all[key] : [];
  all[key] = [
    ...previous,
    { score, total, date: new Date().toISOString() },
  ].slice(-50);
  try {
    store.setItem("av-quiz-history", JSON.stringify(all));
  } catch {}
  return all[key];
}
