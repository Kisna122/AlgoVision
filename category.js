import { sections, topicByKey, lessons } from "./curriculum.js";
const s =
  sections.find(
    (x) => x.id === new URLSearchParams(location.search).get("group"),
  ) || sections[0];
const $ = (id) => document.getElementById(id);
$("title").textContent = s.name;
$("overview").innerHTML =
  `<h2>Definition</h2><p>${s.definition}</p><h2>How does it work?</h2><p>${s.working}</p><h2>Operations</h2><p>${s.operations}</p>`;
$("nav").innerHTML =
  `<a class="course-link current" href="category.html?group=${s.id}">Overview</a>`;
for (const [name, keys] of s.groups) {
  $("nav").insertAdjacentHTML(
    "beforeend",
    `<small class="navgroup">${name}</small>`,
  );
  const group = document.createElement("section");
  group.className = "course-group";
  group.innerHTML = `<h2>${name}</h2>`;
  for (const key of keys) {
    const t = topicByKey(key);
    $("nav").insertAdjacentHTML(
      "beforeend",
      `<a class="course-link" href="${t.url}">${t.name}</a>`,
    );
    group.insertAdjacentHTML(
      "beforeend",
      `<article class="panel operation-card"><h3>${t.name}</h3><h4>Definition</h4><p>${t.desc}</p><h4>How it works</h4><ol>${lessons[key].map((x) => `<li>${x}</li>`).join("")}</ol><a class="cta" href="${t.url}">Open interactive visualizer →</a></article>`,
    );
  }
  $("operations").append(group);
}
