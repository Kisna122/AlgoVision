import { bank } from "./quiz-bank.js";
function render() {
  const key = new URLSearchParams(location.search).get("topic") || "bubble",
    questions = bank[key],
    target = document.querySelector("#learning");
  if (!questions || !target) return;
  let section = document.querySelector("#interviewPrep");
  if (!section) {
    section = document.createElement("section");
    section.id = "interviewPrep";
    section.className = "panel lesson-panel interview-prep";
    target.before(section);
  }
  section.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = "Interview preparation";
  section.append(h);
  for (const [q, a, , why] of questions) {
    const d = document.createElement("details"),
      s = document.createElement("summary"),
      p = document.createElement("p");
    s.textContent = q;
    p.textContent = a + ". " + why;
    d.append(s, p);
    section.append(d);
  }
}
render();
window.addEventListener("topicchange", render);
