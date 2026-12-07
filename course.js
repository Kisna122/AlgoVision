import { linkedStackExample } from "./linked-stack.js";
import { formatSource } from "./source-format.js";
import { cFull, cRecursive } from "./c-basic.js";
import { examples, supported } from "./code-library.js";
import { content, operationDetails } from "./lesson-content.js";
import { recursiveBinary } from "./binary-recursive.js";
import { renderIllustrations } from "./illustrations.js";
import { sectionFor, topicByKey, lessons, details } from "./curriculum.js";
const panel = document.createElement("section");
panel.className = "panel lesson-panel";
document.querySelector("main header").after(panel);
function update() {
  const key = new URLSearchParams(location.search).get("topic") || "bubble",
    s = sectionFor(key),
    t = topicByKey(key);
  if (!t) return;
  const c = content[key];
  const list = (items, tag = "ul") =>
    `<${tag}>${items.map((x) => `<li>${x}</li>`).join("")}</${tag}>`;
  panel.innerHTML = `<h2>Definition</h2><p>${c[0]}</p><h2>Conditions to apply ${t.name}</h2>${list(c[1])}<h2>Algorithm</h2>${list(c[2], "ol")}<h2>Working</h2><p>${c[3]}</p><div id="illustrations"></div><h2>Applications</h2>${list(c[5])}<h2>Important points and edge cases</h2>${list(c[6])}<h2>Complexity and implementation notes</h2><p>${c[4]}</p>`;
  renderIllustrations();
  const nav = document.querySelector("#nav");
  if (!s) return;
  nav.replaceChildren();
  const a = document.createElement("a");
  a.className = "course-link";
  a.href = "category.html?group=" + s.id;
  a.textContent = s.name + " overview";
  nav.append(a);
  for (const [name, keys] of s.groups) {
    const h = document.createElement("small");
    h.className = "navgroup";
    h.textContent = name;
    nav.append(h);
    for (const k of keys) {
      const t = topicByKey(k),
        a = document.createElement("a");
      a.className = "course-link" + (k === key ? " current" : "");
      a.href = t.url;
      a.textContent = t.name;
      nav.append(a);
    }
  }
  document.querySelector("aside .back-explore").textContent =
    "← All data structures";
  document.querySelector("aside .lablink")?.remove();
  document.querySelector("aside .foot")?.remove();
}
update();
window.addEventListener("topicchange", update);

import { advancedProgram, fullReference } from "./programs.js";
const full = document.createElement("section");
full.className = "panel full-program";
document.querySelector("#learning").before(full);
function codeBox(title, program, note) {
  const box = document.createElement("section");
  box.className = "implementation-box";
  const h = document.createElement("h3");
  h.textContent = title;
  const p = document.createElement("p");
  p.textContent = note;
  const pre = document.createElement("pre");
  const code = document.createElement("code");
  formatSource(code, program);
  pre.append(code);
  const copy = document.createElement("button");
  copy.textContent = "Copy full program";
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(program);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Copy failed";
    }
  };
  box.append(h, p, copy, pre);
  return box;
}
function showProgram() {
  const key = new URLSearchParams(location.search).get("topic") || "bubble",
    basic = document.querySelector("#language"),
    advanced = document.querySelector("#advancedLanguage"),
    language = (basic || advanced)?.value || "cpp",
    program = basic
      ? language === "c"
        ? cFull(key)
        : fullReference(key, language).code.join("\n")
      : (key === "stack" &&
        document.querySelector("#stackMode")?.value === "linked"
          ? linkedStackExample(language)
          : examples(key, language)
        )?.program;
  full.hidden = !program;
  if (!program) return;
  full.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = "Implementations";
  const p = document.createElement("p");
  p.textContent = content[key][4];
  full.append(h, p);
  const source = basic || advanced;
  if (source) {
    const label = document.createElement("label");
    label.textContent = "Programming language ";
    const select = source.cloneNode(true);
    select.removeAttribute("id");
    select.value = source.value;
    select.onchange = () => {
      source.value = select.value;
      source.dispatchEvent(new Event("change"));
    };
    label.append(select);
    full.append(label);
  }
  const lang =
    { cpp: "C++", c: "C", python: "Python", java: "Java", js: "JavaScript" }[
      language
    ] || "C++";
  if (key === "binary") {
    let iterative = program
      .replace(/8,\s*3,\s*4,\s*1/g, "2, 5, 8, 12, 16, 23, 38, 56, 72, 91")
      .replace(/search\(a, 4\)/g, "search(a, 23)")
      .replace(/^.*(?:sort\(a\.begin|a\.sort\(|Arrays\.sort\(a\)).*\n/gm, "");
    full.append(
      codeBox(
        "Iterative Binary Search — O(log n) time, O(1) space · " + lang,
        iterative,
        "Uses a while loop to narrow the interval. Expected matching index: 5.",
      ),
      codeBox(
        "Recursive Binary Search — O(log n) time, O(log n) space · " + lang,
        language === "c" ? cRecursive : recursiveBinary[language || "cpp"],
        "Each call searches a smaller interval. Expected output: 5. The interactive lab demonstrates the iterative version.",
      ),
    );
  } else
    full.append(
      codeBox(
        "Complete " + lang + " program",
        program,
        "Standalone example with initialization and an example run. " +
          (advanced
            ? (key === "stack" &&
              document.querySelector("#stackMode")?.value === "linked"
                ? linkedStackExample(language)
                : examples(key, language)
              )?.note || ""
            : "") +
          " ",
      ),
    );
}
showProgram();
window.addEventListener("topicchange", showProgram);
window.addEventListener("languagechange", showProgram);
window.addEventListener("operationchange", showProgram);

window.addEventListener("operationchange", renderIllustrations);
function operationNav() {
  const op = document.querySelector("#op");
  const nav = document.querySelector("#nav");
  if (!op || !nav || op.options.length < 2) return;
  nav.querySelector(".operation-nav")?.remove();
  const details = document.createElement("details");
  details.className = "operation-nav";
  details.open = true;
  const summary = document.createElement("summary");
  summary.textContent = "Operations";
  details.append(summary);
  for (const option of op.options) {
    const b = document.createElement("button");
    b.textContent = option.textContent;
    b.className = "course-link" + (option.value === op.value ? " current" : "");
    b.onclick = () => {
      op.value = option.value;
      op.dispatchEvent(new Event("change"));
    };
    details.append(b);
  }
  const current = nav.querySelector(".current");
  if (current) current.after(details);
  else nav.append(details);
}
operationNav();
window.addEventListener("operationchange", operationNav);

function operationLesson() {
  const op = document.querySelector("#op")?.value;
  if (!op) return;
  const key = new URLSearchParams(location.search).get("topic");
  const map = {
    insert: [
      "Insertion adds an element at the selected position or designated end.",
      "Validate the position or capacity, then update the structure.",
    ],
    delete: [
      "Deletion removes an existing element.",
      "Check for underflow first, then update links or boundaries.",
    ],
    insertFront: ["Insert at the front.", "Update the head or front boundary."],
    insertRear: ["Insert at the rear.", "Update the tail or rear boundary."],
    deleteFront: [
      "Remove the first element.",
      "Advance the head or front boundary.",
    ],
    deleteRear: [
      "Remove the last element.",
      "Update the tail or rear boundary.",
    ],
    peek: [
      "Peek reads an element without removing it.",
      "Check for an empty structure before reading.",
    ],
    traverse: [
      "Traversal visits each element in order.",
      "Follow next links or visit occupied slots.",
    ],
    backward: [
      "Backward traversal follows previous links from the tail.",
      "Stop after visiting all nodes.",
    ],
    search: [
      "Search compares each visited value with the target.",
      "Stop at the first match or the end.",
    ],
    reverse: [
      "Reverse changes the direction of the node links.",
      "Save the next reference, reverse the link, then advance. Exchange head and tail.",
    ],
    sort: [
      "Bubble sort orders the node values by comparing adjacent nodes.",
      "Swap values if out of order; node identities stay unchanged.",
    ],
    size: [
      "Size returns the number of elements.",
      "Read the maintained count or collection length.",
    ],
    empty: [
      "Is empty checks whether there are zero elements.",
      "Compare size with zero.",
    ],
    full: [
      "Is full checks whether all eight slots are occupied.",
      "Compare count with capacity.",
    ],
    clear: ["Clear removes all elements.", "Reset the structure to empty."],
  };
  let entry = map[op];
  if (key === "stack" && op === "insert")
    entry = [
      "Push adds an element at the top (LIFO).",
      "Append the value and update the top.",
    ];
  if (key === "stack" && op === "delete")
    entry = [
      "Pop removes the top element (LIFO).",
      "Check for underflow, then remove the last value.",
    ];
  if (["queue", "cqueue"].includes(key) && op === "insert")
    entry = [
      "Enqueue adds an element at the rear (FIFO).",
      key === "cqueue"
        ? "Write at (front + count) % 8, then increment count."
        : "Append at the rear.",
    ];
  if (["queue", "cqueue"].includes(key) && op === "delete")
    entry = [
      "Dequeue removes the front element (FIFO).",
      key === "cqueue"
        ? "Clear the front slot and advance front using modulo 8."
        : "Remove the first element.",
    ];
  let box = document.querySelector("#opLesson");
  if (!box) {
    box = document.createElement("div");
    box.id = "opLesson";
    document.querySelector("#illustrations")?.before(box);
  }
  box.replaceChildren();
  if (!entry) return;
  let h = document.createElement("h3");
  h.textContent = document.querySelector("#op").selectedOptions[0]?.textContent;
  let p = document.createElement("p");
  p.textContent = entry.join(" ");
  box.append(h, p);
  const d = operationDetails[op];
  if (d) {
    const q = document.createElement("p");
    q.textContent = "Algorithm";
    q.style.fontWeight = "600";
    const steps = document.createElement("ol");
    for (const text of d[2].split(";")) {
      let li = document.createElement("li");
      li.textContent = text.trim().replace(/^./, (c) => c.toUpperCase());
      steps.append(li);
    }
    box.append(q, steps);
  }
}
operationLesson();
window.addEventListener("operationchange", operationLesson);
window.addEventListener("topicchange", operationLesson);
