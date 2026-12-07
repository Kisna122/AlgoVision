import { history } from "./progress-store.js";
import {
  orderedTopics,
  readCompletion,
  summarize,
} from "./learning-progress.js";
function render() {
  const h = history(),
    done = readCompletion(),
    stats = summarize(done, h),
    summary = document.querySelector("#summary"),
    rows = document.querySelector("#rows"),
    categories = document.querySelector("#categoryProgress");
  summary.replaceChildren();
  rows.replaceChildren();
  categories.replaceChildren();
  for (const [label, value] of [
    ["Topics completed", `${stats.count}/${stats.total}`],
    ["Overall completion", `${stats.percent}%`],
    ["Topics with quizzes", `${stats.attempted}/${stats.total}`],
    ["Saved quiz attempts", stats.attempts],
  ]) {
    const card = document.createElement("div");
    card.className = "progress-metric";
    const small = document.createElement("small");
    small.textContent = label;
    const strong = document.createElement("strong");
    strong.textContent = value;
    card.append(small, strong);
    summary.append(card);
  }
  const bar = document.querySelector("#overallProgress");
  bar.value = stats.percent;
  bar.setAttribute(
    "aria-label",
    "Overall completion " + stats.percent + " percent",
  );
  const resume = document.querySelector("#resumeLearning"),
    next = orderedTopics.find((t) => !done.includes(t.key));
  resume.href = next ? next.url : "index.html";
  resume.textContent = next
    ? "Continue learning: " + next.name + " →"
    : "Explore all topics →";
  for (const c of stats.categories) {
    const card = document.createElement("article");
    card.className = "category-progress-card";
    const title = document.createElement("h3");
    title.textContent = c.name;
    const label = document.createElement("p");
    label.textContent = `${c.count}/${c.total} completed · ${c.percent}%`;
    const progress = document.createElement("progress");
    progress.max = 100;
    progress.value = c.percent;
    progress.setAttribute("aria-label", c.name + " completion");
    card.append(title, label, progress);
    if (c.next) {
      const a = document.createElement("a");
      a.href = c.next.url;
      a.textContent = "Continue →";
      card.append(a);
    } else {
      const a = document.createElement("span");
      a.textContent = "✓ Completed";
      card.append(a);
    }
    categories.append(card);
  }
  const filter = document.querySelector("#progressFilter").value;
  for (const t of orderedTopics) {
    const isDone = done.includes(t.key);
    if ((filter === "complete" && !isDone) || (filter === "pending" && isDone))
      continue;
    const attempts = Array.isArray(h[t.key])
        ? h[t.key].filter(
            (a) =>
              a &&
              Number.isInteger(a.score) &&
              Number.isInteger(a.total) &&
              a.total > 0 &&
              a.score >= 0 &&
              a.score <= a.total,
          )
        : [],
      last = attempts.at(-1),
      best = attempts.reduce((m, a) => Math.max(m, a.score / a.total), 0),
      tr = document.createElement("tr"),
      td = document.createElement("td"),
      a = document.createElement("a");
    a.href = t.url;
    a.textContent = t.name;
    td.append(a);
    tr.append(td);
    for (const value of [
      isDone ? "✓ Completed" : "Not yet",
      attempts.length,
      last ? `${last.score}/${last.total}` : "—",
      attempts.length ? `${Math.round(best * 100)}%` : "—",
    ]) {
      const cell = document.createElement("td");
      cell.textContent = value;
      tr.append(cell);
    }
    rows.append(tr);
  }
  if (!rows.children.length) {
    const tr = document.createElement("tr"),
      td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "No topics match this filter.";
    tr.append(td);
    rows.append(tr);
  }
}
document.querySelector("#progressFilter").addEventListener("change", render);
window.addEventListener("pageshow", render);
window.addEventListener("storage", render);
render();
