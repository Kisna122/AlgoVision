export const palettes = [
  "obsidian",
  "midnight",
  "ocean",
  "graphite",
  "indigo",
  "light",
];
export function normalizeTheme(v) {
  return v === "dark" ? "obsidian" : palettes.includes(v) ? v : "obsidian";
}
const names = {
  obsidian: "Obsidian",
  midnight: "Midnight Blue",
  ocean: "Deep Ocean",
  graphite: "Graphite",
  indigo: "Cyber Indigo",
  light: "Light",
};
export function installTheme() {
  const root = document.documentElement,
    button = document.getElementById("theme");
  if (!button) return;
  let saved, previous;
  try {
    saved = localStorage.getItem("algovision-theme");
    previous = localStorage.getItem("algovision-dark-theme");
  } catch {}
  let last = normalizeTheme(previous);
  if (last === "light") last = "obsidian";
  const group = document.createElement("div");
  group.className = "theme-control";
  button.before(group);
  group.append(button);
  const details = document.createElement("details");
  details.className = "theme-menu";
  const toggle = document.createElement("summary");
  toggle.textContent = "⌄";
  toggle.title = "Choose theme";
  toggle.setAttribute("aria-label", "Choose color theme");
  details.append(toggle);
  const menu = document.createElement("div");
  menu.className = "theme-options";
  details.append(menu);
  group.append(details);
  const choices = new Map();
  for (const id of palettes) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "theme-choice";
    option.dataset.palette = id;
    const dot = document.createElement("span");
    dot.className = "theme-swatch";
    const label = document.createElement("span");
    label.textContent = names[id];
    option.append(dot, label);
    option.onclick = () => {
      apply(id);
      details.open = false;
      toggle.focus();
    };
    menu.append(option);
    choices.set(id, option);
  }
  function apply(value) {
    const theme = normalizeTheme(value);
    root.dataset.theme = theme;
    if (theme !== "light") last = theme;
    button.textContent = theme === "light" ? "☾ Dark mode" : "☀ Light mode";
    button.title = "Current theme: " + names[theme];
    button.setAttribute(
      "aria-label",
      "Switch to " + (theme === "light" ? "dark" : "light") + " mode",
    );
    for (const [id, opt] of choices) {
      opt.setAttribute("aria-pressed", String(id === theme));
    }
    try {
      localStorage.setItem("algovision-theme", theme);
      localStorage.setItem("algovision-dark-theme", last);
    } catch {}
  }
  button.onclick = () => apply(root.dataset.theme === "light" ? last : "light");
  document.addEventListener("click", (e) => {
    if (!group.contains(e.target)) details.open = false;
  });
  group.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && details.open) {
      details.open = false;
      toggle.focus();
    }
  });
  apply(saved);
}
if (typeof document !== "undefined") installTheme();
