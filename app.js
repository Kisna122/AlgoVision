import { reference } from "./languages.js";
import { algorithms, trace } from "./algorithms.js";
import { extras, arrayTrace } from "./arrays.js";
const all = { ...algorithms, ...extras };
const $ = (id) => document.getElementById(id);
let key = Object.hasOwn(all, new URLSearchParams(location.search).get("topic"))
    ? new URLSearchParams(location.search).get("topic")
    : "bubble",
  array = [60, 25, 45, 15, 80, 35, 50],
  frames = [],
  step = 0,
  timer = null;
let options = { target: 45, pos: 0, value: 42 };
function stop() {
  clearTimeout(timer);
  timer = null;
  $("play").textContent = "▶ Play";
}
function render() {
  const f = frames[step],
    max = Math.max(...array, ...f.a, options.value, 1);
  $("bars").classList.toggle(
    "array-slots",
    ["insert", "delete", "traverse", "linear", "binary"].includes(key),
  );
  $("bars").replaceChildren(
    ...f.a.map((v, i) => {
      const w = document.createElement("div");
      w.className = "barwrap";
      const label = document.createElement("span");
      label.className = "value";
      label.textContent = v;
      const b = document.createElement("div");
      b.className =
        "bar " +
        (f.active.includes(i) ? "active" : f.fixed.includes(i) ? "sorted" : "");
      b.style.height = `${Math.max(2, (v / max) * 78)}%`;
      if (["insert", "delete", "traverse", "linear", "binary"].includes(key)) {
        b.textContent = v;
        label.textContent = "";
      }
      if (f.focus.includes(i)) b.classList.add("focus");
      const idx = document.createElement("small");
      idx.className = "index";
      idx.textContent = i;
      w.append(label, b, idx);
      return w;
    }),
  );
  showMetrics(f);
  $("message").textContent =
    f.message + (f.held !== null ? " · Held value: " + f.held : "");
  $("counter").textContent = `Step ${step} / ${frames.length - 1}`;
  $("comparisons").textContent = f.comparisons;
  $("moves").textContent = `${f.swaps} / ${f.writes}`;
  $("progress").max = frames.length - 1;
  $("progress").value = step;
  $("prev").disabled = step === 0;
  $("next").disabled = step === frames.length - 1;
  Array.from($("code").children).forEach((el, i) =>
    el.classList.toggle(
      "active",
      i === (reference(key, $("language").value).map?.[f.line] ?? f.line),
    ),
  );
}
function init() {
  stop();
  step = 0;
  const extra = !!extras[key],
    search = ["linear", "binary"].includes(key);
  options.pos = Math.min(
    options.pos,
    key === "insert" ? array.length : Math.max(0, array.length - 1),
  );
  $("pos").value = options.pos;
  $("pos").max = key === "insert" ? array.length : array.length - 1;
  $("operation").hidden = !extra || key === "traverse";
  $("targetBox").hidden = !search;
  $("posBox").hidden = !["insert", "delete"].includes(key);
  $("valueBox").hidden = key !== "insert";
  $("category").textContent = extra
    ? search
      ? "SEARCHING"
      : "ARRAYS"
    : "SORTING";
  $("legend").innerHTML = extra
    ? "<i></i> Element <i></i> Active <i></i> Found / Visited / Inserted <i></i> Search range"
    : "<i></i> Unsorted <i></i> Active <i></i> Sorted <i></i> Key / Pivot / Range";
  frames = extra ? arrayTrace(key, array, options) : trace(key, array);
  let a = all[key];
  $("heading").textContent = a.name;
  $("description").textContent = a.desc;
  $("time").textContent = a.time;
  $("space").textContent = a.space;
  renderCode();
  $("best").textContent =
    a.best ??
    (key === "insertion"
      ? "O(n)"
      : key === "bubble" || key === "selection"
        ? "O(n²)"
        : "O(n log n)");
  $("average").textContent =
    a.average ?? (["merge", "quick"].includes(key) ? "O(n log n)" : "O(n²)");
  $("size").value = array.length;
  $("sizeLabel").textContent = array.length;
  document
    .querySelectorAll("nav button")
    .forEach((b) => b.classList.toggle("active", b.dataset.key === key));
  render();
}
function tick() {
  if (step >= frames.length - 1) {
    stop();
    return;
  }
  step++;
  render();
  if (step === frames.length - 1) {
    stop();
    return;
  }
  timer = setTimeout(tick, 1050 - Number($("speed").value) * 95);
}
Object.entries(all).forEach(([k, a]) => {
  if (["bubble", "linear", "insert"].includes(k)) {
    const h = document.createElement("small");
    h.className = "navgroup";
    h.textContent = {
      bubble: "SORTING",
      linear: "SEARCHING",
      insert: "ARRAY OPERATIONS",
    }[k];
    $("nav").append(h);
  }
  const b = document.createElement("button");
  b.textContent = a.name;
  b.dataset.key = k;
  b.onclick = () => {
    key = k;
    history.replaceState(null, "", "?topic=" + k);
    window.dispatchEvent(new Event("topicchange"));
    $("error").textContent = "";
    init();
  };
  $("nav").append(b);
});
$("apply").onclick = () => {
  let parts = $("array")
    .value.split(",")
    .map((x) => x.trim());
  if (
    parts.length < 2 ||
    parts.length > 20 ||
    parts.some((x) => !/^\d+$/.test(x) || Number(x) < 1 || Number(x) > 999)
  ) {
    $("error").textContent =
      "Enter 2–20 comma-separated integers between 1 and 999.";
    return;
  }
  $("error").textContent = "";
  array = parts.map(Number);
  init();
};
$("random").onclick = () => {
  array = Array.from(
    { length: Number($("size").value) },
    () => 10 + Math.floor(Math.random() * 90),
  );
  $("array").value = array.join(", ");
  $("error").textContent = "";
  init();
};
$("play").onclick = () => {
  if (timer !== null) {
    stop();
    return;
  }
  if (step === frames.length - 1) step = 0;
  $("play").textContent = "Ⅱ Pause";
  tick();
};
$("reset").onclick = () => {
  stop();
  step = 0;
  render();
};
$("prev").onclick = () => {
  stop();
  step = Math.max(0, step - 1);
  render();
};
$("next").onclick = () => {
  stop();
  step = Math.min(frames.length - 1, step + 1);
  render();
};
$("progress").oninput = (e) => {
  stop();
  step = Number(e.target.value);
  render();
};
function renderCode() {
  const ref = reference(key, $("language").value);
  $("code").replaceChildren(
    ...ref.code.map((line, i) => {
      const row = document.createElement("span");
      row.className = "line";
      const num = document.createElement("span");
      num.className = "line-number";
      num.textContent = String(i + 1).padStart(2, "0") + "  ";
      row.append(num);
      for (const token of line.split(
        /(\b(?:void|static|int|let|function|def|for|while|if|else|return|vector|range|new|in)\b|\b\d+\b)/g,
      )) {
        const t = document.createElement("span");
        t.textContent = token;
        if (/^\d+$/.test(token)) t.className = "number";
        else if (
          /^(void|static|int|let|function|def|for|while|if|else|return|vector|range|new|in)$/.test(
            token,
          )
        )
          t.className = "keyword";
        row.append(t);
      }
      return row;
    }),
  );
}
$("language").value = ["cpp", "c", "python", "java", "js"].includes(
  localStorage.getItem("av-language"),
)
  ? localStorage.getItem("av-language")
  : "cpp";
$("language").onchange = () => {
  localStorage.setItem("av-language", $("language").value);
  renderCode();
  render();
  window.dispatchEvent(new Event("languagechange"));
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      reference(key, $("language").value).code.join("\n"),
    );
    $("copy").textContent = "Copied";
  } catch {
    $("copy").textContent = "Copy failed";
  }
  setTimeout(() => ($("copy").textContent = "Copy"), 1200);
};

$("size").oninput = () => {
  $("sizeLabel").textContent = $("size").value;
};
$("size").onchange = () => $("random").click();
document.addEventListener("keydown", (e) => {
  if (
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    ["INPUT", "SELECT", "BUTTON", "TEXTAREA"].includes(e.target.tagName)
  )
    return;
  const action = {
    " ": "play",
    ArrowLeft: "prev",
    ArrowRight: "next",
    r: "reset",
  }[e.key];
  if (action) {
    e.preventDefault();
    $(action).click();
  }
});
$("configure").onclick = () => {
  const ids = ["linear", "binary"].includes(key)
    ? ["target"]
    : key === "insert"
      ? ["pos", "value"]
      : ["pos"];
  const next = { ...options };
  for (const id of ids) {
    const el = $(id),
      n = Number(el.value);
    if (
      el.value.trim() === "" ||
      !Number.isInteger(n) ||
      n < Number(el.min) ||
      n > Number(el.max)
    ) {
      $("error").textContent = "Enter a valid " + id + " in the allowed range.";
      return;
    }
    next[id] = n;
  }
  options = next;
  $("error").textContent = "";
  init();
};
if (key === "binary") {
  array = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  options.target = 23;
  $("array").value = array.join(", ");
  $("target").value = 23;
}
history.replaceState(null, "", "?topic=" + key);
init();

function showMetrics(f) {
  let host = $("traceMetrics");
  if (!host) {
    host = document.createElement("div");
    host.id = "traceMetrics";
    host.className = "trace-metrics";
    $("message").before(host);
  }
  const label = ["bubble", "selection", "insertion"].includes(key)
    ? "Pass"
    : key === "merge"
      ? "Merges started"
      : key === "quick"
        ? "Partitions started"
        : ["linear", "binary"].includes(key)
          ? "Search iteration"
          : key === "traverse"
            ? "Visits"
            : "Shifts";
  let parts = [label + ": " + f.iteration];
  if (f.phase) parts.push("Phase: " + f.phase);
  if (f.range)
    parts.push(
      (key === "binary" ? "Low / High: " : "Range: ") + f.range.join(" / "),
    );
  if (f.midpoint != null) parts.push("Mid: " + f.midpoint);
  if (f.active.length) parts.push("Active indices: " + f.active.join(", "));
  if (f.held != null) parts.push("Key / pivot: " + f.held);
  host.replaceChildren(
    ...parts.map((t) => {
      let span = document.createElement("span");
      span.textContent = t;
      return span;
    }),
  );
}
