import { topics, categories, completed } from "./catalog.js";
const $ = (id) => document.getElementById(id);
let selected = "All";
const done = completed();
function render() {
  const q = $("search").value.toLowerCase().trim(),
    level = $("level").value;
  const visible = topics.filter(
    (t) =>
      (selected === "All" || t.group === selected) &&
      (!level || t.level === level) &&
      `${t.name} ${t.group} ${t.desc}`.toLowerCase().includes(q),
  );
  $("count").textContent = `${visible.length} topics`;
  $("cards").replaceChildren(
    ...visible.map((t) => {
      const a = document.createElement("a");
      a.className = "topic-card";
      a.href = t.url;
      a.innerHTML = `<div class="topic-top"><span class="topic-icon">${t.icon}</span><span class="difficulty">${done.includes(t.key) ? "✓ Completed" : t.level}</span></div><small>${t.group}</small><h3>${t.name}</h3><p>${t.desc}</p><strong>Open visualizer →</strong>`;
      return a;
    }),
  );
  if (!visible.length)
    $("cards").textContent = "No matching topics. Try another search.";
  for (const b of $("categories").children) {
    b.classList.toggle("selected", b.textContent === selected);
    b.setAttribute("aria-pressed", b.textContent === selected);
  }
}
for (const name of ["All", ...categories.map((c) => c.name)]) {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => {
    selected = name;
    render();
  };
  $("categories").append(b);
}
$("search").oninput = render;
$("level").onchange = render;
$("progressBar").max = topics.length;
$("progressBar").value = topics.filter((t) => done.includes(t.key)).length;
$("progressText").textContent =
  `${$("progressBar").value} of ${topics.length} topics completed`;
function theme(v) {
  document.documentElement.dataset.theme = v;
  localStorage.setItem("algovision-theme", v);
  $("theme").textContent = v === "light" ? "☾ Dark" : "☀ Light";
}
theme(localStorage.getItem("algovision-theme") || "dark");
$("theme").onclick = () =>
  theme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
render();
