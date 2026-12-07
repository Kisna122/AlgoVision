import { sections, topicByKey } from "./curriculum.js";
const cards = document.querySelector("#cards");
for (const s of sections) {
  const a = document.createElement("a");
  a.className = "category-card";
  a.href = "category.html?group=" + s.id;
  a.innerHTML = `<span class="topic-icon">${s.icon}</span><h2>${s.name}</h2><p>${s.definition}</p><div class="category-tags">${s.groups.map(([name, keys]) => `<span>${name} · ${keys.length}</span>`).join("")}</div><p class="operation-preview">${s.operations}</p><strong>Explore ${s.name} →</strong>`;
  cards.append(a);
}

for (const card of cards.children) {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

import {
  readCompletion,
  summarize,
  orderedTopics,
} from "./learning-progress.js";
function showHomeProgress() {
  const done = readCompletion(),
    stats = summarize(done);
  for (const [i, s] of sections.entries()) {
    const card = cards.children[i],
      c = stats.categories[i];
    let area = card.querySelector(".home-card-progress");
    if (!area) {
      area = document.createElement("div");
      area.className = "home-card-progress";
      area.append(
        document.createElement("small"),
        document.createElement("progress"),
      );
      card.append(area);
    }
    area.firstChild.textContent = `${c.count}/${c.total} completed`;
    area.lastChild.max = 100;
    area.lastChild.value = c.percent;
    area.lastChild.setAttribute("aria-label", c.name + " progress");
  }
  const p = document.querySelector("#homeProgress");
  p.querySelector("strong").textContent =
    `${stats.count} of ${stats.total} topics completed · ${stats.percent}%`;
  p.querySelector("progress").value = stats.percent;
  const next = orderedTopics.find((t) => !done.includes(t.key)),
    link = p.querySelector("a");
  link.href = next ? next.url : "progress.html";
  link.textContent = next
    ? "Continue: " + next.name + " →"
    : "View completed learning →";
}
showHomeProgress();
window.addEventListener("pageshow", showHomeProgress);
window.addEventListener("storage", showHomeProgress);
