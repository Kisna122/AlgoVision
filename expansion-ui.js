import { finalExample, finalKeys } from "./final-examples.js";
import { jsExample } from "./teaching-js.js";
import { drawTrace } from "./visual-trace.js";
import {
  expansionExample,
  expandedLanguageKeys,
} from "./expansion-programs.js";
import { formatSource } from "./source-format.js";

import { newTopics, simulate } from "./expansion.js";
import { content } from "./expansion-content.js";
import { sectionFor, topicByKey } from "./curriculum.js";
const key = new URLSearchParams(location.search).get("topic") || "infix",
  topic = newTopics.find((t) => t[0] === key) || newTopics[0],
  k = topic[0],
  c = content[k],
  $ = (id) => document.getElementById(id);
$("title").textContent = topic[1];
const section = sectionFor(k);
for (const [name, keys] of section.groups) {
  let h = document.createElement("small");
  h.className = "navgroup";
  h.textContent = name;
  $("nav").append(h);
  for (const id of keys) {
    let t = topicByKey(id),
      a = document.createElement("a");
    a.href = t.url;
    a.textContent = t.name;
    a.className = "course-link" + (id === k ? " current" : "");
    $("nav").append(a);
  }
}
$("theory").innerHTML =
  `<h2>Definition</h2><p>${c[0]}</p><h2>Conditions</h2><p>${c[1]}</p><h2>Algorithm</h2><ol>${c[2]
    .split(";")
    .map((x) => `<li>${x.trim()}</li>`)
    .join(
      "",
    )}</ol><h2>Complexity</h2><p>${c[4]}</p><h2>Important concepts</h2><ul>${c[5]
    .split(";")
    .map((x) => `<li>${x}</li>`)
    .join("")}</ul>`;
$("input").value = c[3];
if (k === "dcircular") {
  const help = document.createElement("p");
  help.className = "note";
  help.textContent =
    "Enter values, then choose an operation. Index is zero-based.";
  const controls = document.createElement("div");
  controls.className = "toolbar";
  controls.innerHTML =
    '<label>Operation<select id="dcOp"><option value="traverse">Forward traversal</option><option value="backward">Backward traversal</option><option value="insert">Insert at index</option><option value="delete">Delete at index</option></select></label><label id="dcValueBox">Value<input id="dcValue" type="number" value="25"></label><label id="dcIndexBox">Index<input id="dcIndex" type="number" min="0" value="1"></label>';
  $("input").closest("label").after(help, controls);
  const sync = () => {
    $("dcValueBox").hidden = $("dcOp").value !== "insert";
    $("dcIndexBox").hidden = !["insert", "delete"].includes($("dcOp").value);
  };
  $("dcOp").onchange = sync;
  const requested = new URLSearchParams(location.search).get("op");
  if ([...$("dcOp").options].some((o) => o.value === requested))
    $("dcOp").value = requested;
  sync();
}
const example = simulate(k, c[3]);
for (const idx of ["infix", "postfix"].includes(k)
  ? [example.length - 1]
  : [...new Set([0, Math.floor(example.length / 2), example.length - 1])]) {
  const f = example[idx];
  let h = document.createElement("h4"),
    d = document.createElement("div");
  h.textContent = f.message;
  $("example").append(h, d);
  drawTrace(d, k, example, idx);
}
let frames = [],
  i = 0,
  timer;
function stop() {
  clearInterval(timer);
  timer = null;
  $("play").textContent = "Play";
}
function render() {
  const f = frames[i];
  if (!f) return;
  drawTrace($("visual"), k, frames, i);
  $("message").textContent = `Step ${i + 1}/${frames.length}: ${f.message}`;
  $("progress").value = i;
  $("prev").disabled = i === 0;
  $("next").disabled = i === frames.length - 1;
}
function run() {
  stop();
  try {
    if ($("input").value.length > 300) throw Error("Input too long");
    frames = simulate(
      k,
      k === "dcircular"
        ? [
            $("input").value,
            $("dcOp").value,
            $("dcValue").value,
            $("dcIndex").value,
          ].join(";")
        : $("input").value,
    );
    i = 0;
    $("progress").max = frames.length - 1;
    $("error").textContent = "";
    render();
  } catch (e) {
    $("error").textContent = e.message;
  }
}
$("run").onclick = run;
$("reset").onclick = () => {
  stop();
  i = 0;
  render();
};
$("prev").onclick = () => {
  stop();
  i = Math.max(0, i - 1);
  render();
};
$("next").onclick = () => {
  stop();
  i = Math.min(frames.length - 1, i + 1);
  render();
};
$("progress").oninput = (e) => {
  stop();
  i = +e.target.value;
  render();
};
$("play").onclick = () => {
  if (timer) {
    stop();
    return;
  }
  if (i === frames.length - 1) i = 0;
  render();
  $("play").textContent = "Pause";
  timer = setInterval(() => {
    if (i >= frames.length - 1) {
      stop();
      return;
    }
    i++;
    render();
  }, 500);
};
run();
const langs = [...expandedLanguageKeys, ...finalKeys].includes(k)
  ? ["cpp", "c", "python", "java", "js"]
  : ["js"];
const options = {
  cpp: "C++",
  c: "C",
  python: "Python",
  java: "Java",
  js: "JavaScript",
};
let selected = localStorage.getItem("algovision-language") || "cpp";
if (!langs.includes(selected)) selected = langs[0];
const selectors = [];
for (const target of [$("stepCode"), $("program")]) {
  const label = document.createElement("label");
  label.textContent = "Programming language";
  const select = document.createElement("select");
  for (const l of langs) {
    const opt = document.createElement("option");
    opt.value = l;
    opt.textContent = options[l];
    select.append(opt);
  }
  label.append(select);
  target.before(label);
  selectors.push(select);
  select.onchange = () => {
    selected = select.value;
    localStorage.setItem("algovision-language", selected);
    showCode();
  };
}
function showCode() {
  for (const select of selectors) select.value = selected;
  const ref =
    selected === "js"
      ? jsExample(k, $("dcOp")?.value)
      : finalExample(k, selected, $("dcOp")?.value) ||
        expansionExample(k, selected);
  formatSource($("stepCode"), ref.operation);
  formatSource($("program"), ref.program);
  $("stepCode").parentElement.querySelector("h3").textContent =
    "Current algorithm · " + options[selected];
}
showCode();
$("dcOp")?.addEventListener("change", showCode);
$("copy").onclick = () =>
  navigator.clipboard.writeText($("program").textContent);
if (k === "infix") {
  const note = document.createElement("p");
  note.className = "note";
  note.textContent =
    "C, C++, Python and Java examples assume valid expressions with single-character operands, no unary operators, and at most 255 characters. JavaScript also demonstrates multi-character tokens.";
  $("program").before(note);
}
$("interview").innerHTML =
  "<h2>Interview preparation</h2>" +
  c
    .slice(6)
    .map(
      (a, i) =>
        `<details><summary>Explain: ${c[5].split(";")[i]}</summary><p>${a}</p></details>`,
    )
    .join("");
