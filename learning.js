import {
  nextTopic,
  readCompletion,
  toggleCompletion,
  summarize,
} from "./learning-progress.js";
import { recordQuiz } from "./progress-store.js";
import { topics } from "./catalog.js";
import { bank } from "./quiz-bank.js";
function render() {
  const key =
      new URLSearchParams(location.search).get("topic") ||
      (location.pathname.endsWith("expansion.html")
        ? "infix"
        : location.pathname.endsWith("advanced.html")
          ? "singly"
          : "bubble"),
    t = topics.find((x) => x.key === key),
    panel = document.getElementById("learning");
  if (!t || !panel) return;
  const qs = bank[key];
  let i = 0,
    score = 0,
    answered = false;
  panel.innerHTML =
    '<div class="section-title"><h2>Learning checkpoint</h2></div><p>Test your understanding. Five questions, one at a time.</p><div id="quizBody"></div><section class="lesson-finish" aria-label="Lesson completion"><div><small>YOUR LEARNING JOURNEY</small><h3 id="finishTitle"></h3><p id="finishDetail" aria-live="polite"></p><progress id="finishProgress" max="100" value="0"></progress></div><div class="finish-actions"><button class="primary finish-complete" id="complete" type="button"></button><a class="finish-next" id="nextTopic"></a><a href="progress.html">View my progress</a></div></section>';
  const button = panel.querySelector("#complete"),
    body = panel.querySelector("#quizBody"),
    next = nextTopic(key),
    link = panel.querySelector("#nextTopic");
  link.href = next ? next.url : "progress.html";
  link.textContent = next
    ? "Next topic: " + next.name + " →"
    : "View learning progress →";
  const update = () => {
    const done = readCompletion(),
      isDone = done.includes(key),
      stats = summarize(done);
    button.textContent = isDone ? "✓ Completed · Undo" : "✓ Mark as complete";
    button.setAttribute("aria-pressed", String(isDone));
    panel
      .querySelector(".lesson-finish")
      .classList.toggle("is-complete", isDone);
    panel.querySelector("#finishTitle").textContent = isDone
      ? "Lesson completed!"
      : "Finished learning this topic?";
    panel.querySelector("#finishDetail").textContent =
      `${stats.count} of ${stats.total} topics completed · ${stats.percent}%`;
    panel.querySelector("#finishProgress").value = stats.percent;
  };
  button.onclick = () => {
    try {
      toggleCompletion(key);
      update();
    } catch {
      panel.querySelector("#finishDetail").textContent =
        "Progress could not be saved. Check browser storage permissions.";
    }
  };
  update();
  function show() {
    answered = false;
    body.replaceChildren();
    if (i === qs.length) {
      recordQuiz(key, score, qs.length);
      const h = document.createElement("h3");
      h.textContent = `Quiz complete · ${score}/${qs.length}`;
      const p = document.createElement("p");
      p.textContent =
        score === qs.length
          ? "All answers correct."
          : "Review the lesson and try again.";
      const retry = document.createElement("button");
      retry.textContent = "Retry quiz";
      retry.onclick = () => {
        i = 0;
        score = 0;
        show();
      };
      body.append(h, p, retry);
      return;
    }
    const [question, correct, wrong, explanation] = qs[i];
    const top = document.createElement("small");
    top.textContent = `Question ${i + 1} of ${qs.length} · Score ${score}`;
    const progress = document.createElement("div");
    progress.className = "quiz-progress";
    const fill = document.createElement("div");
    fill.style.width = `${(i / qs.length) * 100}%`;
    progress.append(fill);
    const h = document.createElement("h3");
    h.textContent = question;
    const options = document.createElement("div");
    options.className = "quiz-options";
    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    feedback.setAttribute("aria-live", "polite");
    const footer = document.createElement("div");
    footer.className = "quiz-footer";
    const next = document.createElement("button");
    next.className = "primary";
    next.textContent = i === qs.length - 1 ? "Finish quiz" : "Next question →";
    next.disabled = true;
    next.onclick = () => {
      if (answered) {
        i++;
        show();
      }
    };
    for (const answer of i % 2 ? [wrong, correct] : [correct, wrong]) {
      const b = document.createElement("button");
      b.textContent = answer;
      b.onclick = () => {
        if (answered) return;
        answered = true;
        if (answer === correct) score++;
        for (const item of options.children) {
          item.disabled = true;
          if (item.textContent === correct) item.classList.add("correct");
          else if (item === b) item.classList.add("wrong");
        }
        feedback.textContent =
          (answer === correct ? "Correct! " : "Not quite. ") + explanation;
        top.textContent = `Question ${i + 1} of ${qs.length} · Score ${score}`;
        fill.style.width = `${((i + 1) / qs.length) * 100}%`;
        next.disabled = false;
      };
      options.append(b);
    }
    footer.append(feedback, next);
    body.append(top, progress, h, options, footer);
  }
  show();
}
window.addEventListener("topicchange", render);
render();
