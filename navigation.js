import { topicByKey, sectionFor, sections } from "./curriculum.js";
const storageKey = "av-recent-visits";
export function readRecent(store = localStorage) {
  try {
    const x = JSON.parse(store.getItem(storageKey) || "[]");
    return Array.isArray(x)
      ? x.filter(
          (e) => e && typeof e.url === "string" && typeof e.name === "string",
        )
      : [];
  } catch {
    return [];
  }
}
export function remember(entry, store = localStorage) {
  const list = [
    entry,
    ...readRecent(store).filter((e) => e.url !== entry.url),
  ].slice(0, 8);
  try {
    store.setItem(storageKey, JSON.stringify(list));
  } catch {}
  return list;
}
function init() {
  const page = location.pathname.split("/").pop() || "index.html";
  const params = new URLSearchParams(location.search);
  const key =
    params.get("topic") ||
    (page === "lab.html"
      ? "bubble"
      : page === "advanced.html"
        ? "singly"
        : page === "expansion.html"
          ? "infix"
          : null);
  const topic = topicByKey(key);
  const section = topic
    ? sectionFor(key)
    : sections.find((s) => s.id === params.get("group"));
  const select = document.querySelector("#op, #dcOp");
  function visit() {
    if (!topic && !(page === "category.html" && section)) return;
    const op =
      select && !select.closest("label")?.hidden && select.value !== "run"
        ? select.value
        : "";
    const url = topic
      ? topic.url + (op ? "&op=" + encodeURIComponent(op) : "")
      : "category.html?group=" + section.id;
    const name = topic
      ? topic.name + (op ? " · " + select.selectedOptions[0].textContent : "")
      : section.name + " Overview";
    remember({ url, name, category: section?.name || topic.group });
  }
  visit();
  select?.addEventListener("change", visit);
  window.addEventListener("operationchange", visit);
  const home = document.querySelector(".back-explore");
  if (home) {
    home.textContent = "All data structures";
    const back = document.createElement("a");
    back.className = "back-explore navigation-back";
    back.textContent = "← Back";
    back.href =
      topic && section ? "category.html?group=" + section.id : "index.html";
    back.addEventListener("click", (e) => {
      try {
        const previous = new URL(document.referrer);
        if (
          previous.origin === location.origin &&
          previous.pathname.startsWith(
            location.pathname.slice(0, location.pathname.lastIndexOf("/") + 1),
          ) &&
          previous.href !== location.href &&
          history.length > 1
        ) {
          e.preventDefault();
          history.back();
        }
      } catch {}
    });
    home.before(back);
  }
  const recent = document.querySelector("#recentVisits");
  if (recent) {
    function render() {
      const list = readRecent().filter(
        (e) =>
          /^(lab|advanced|expansion|category)\.html\?/.test(e.url) &&
          !e.url.includes("topic=battle"),
      );
      recent.replaceChildren();
      recent.hidden = !list.length;
      if (!list.length) return;
      const head = document.createElement("div");
      head.className = "recent-heading";
      const title = document.createElement("h2");
      title.textContent = "Recently visited";
      const clear = document.createElement("button");
      clear.textContent = "Clear history";
      clear.onclick = () => {
        localStorage.removeItem(storageKey);
        render();
      };
      head.append(title, clear);
      recent.append(head);
      const grid = document.createElement("div");
      grid.className = "recent-grid";
      for (const entry of list) {
        const a = document.createElement("a");
        a.href = entry.url;
        a.className = "recent-card";
        const name = document.createElement("strong");
        name.textContent = entry.name;
        const sub = document.createElement("small");
        sub.textContent = entry.category;
        a.append(name, sub);
        grid.append(a);
      }
      recent.append(grid);
    }
    render();
    window.addEventListener("pageshow", render);
  }
}
if (typeof document !== "undefined") init();
