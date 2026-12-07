import { sections, topicByKey } from "./curriculum.js";
export function arrayNavigation() {
  const params = new URLSearchParams(location.search),
    key = params.get("topic") || "bubble",
    section = sections.find((s) => s.id === "arrays");
  if (params.has("group") && params.get("group") !== "arrays") return;
  if (
    params.get("group") !== "arrays" &&
    !section.groups.some(([, keys]) => keys.includes(key))
  )
    return;
  if (
    !location.pathname.endsWith("lab.html") &&
    !location.pathname.endsWith("category.html")
  )
    return;
  const nav = document.querySelector("#nav");
  if (!nav) return;
  nav.replaceChildren();
  nav.classList.add("array-nav");
  const overview = document.createElement("a");
  overview.href = "category.html?group=arrays";
  overview.className =
    "course-link" + (params.get("group") === "arrays" ? " current" : "");
  overview.textContent = "Arrays overview";
  nav.append(overview);
  for (const [name, keys] of section.groups) {
    const group = document.createElement("details");
    group.className = "operation-nav array-group";
    group.open = keys.includes(key) || params.get("group") === "arrays";
    const title = document.createElement("summary");
    title.textContent = name;
    group.append(title);
    for (const k of keys) {
      const t = topicByKey(k),
        a = document.createElement("a");
      a.href = t.url;
      a.className =
        "course-link" +
        (k === key && params.get("group") !== "arrays" ? " current" : "");
      if (a.classList.contains("current"))
        a.setAttribute("aria-current", "page");
      a.textContent = t.name;
      group.append(a);
    }
    nav.append(group);
  }
}
arrayNavigation();
window.addEventListener("topicchange", arrayNavigation);
