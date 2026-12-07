// Safe, lightweight syntax coloring for displayed examples.
export function formatSource(el, source) {
  el.replaceChildren();
  const parts = source.split(
    /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\b(?:void|int|bool|boolean|static|const|let|var|function|def|class|struct|typedef|return|if|else|elif|while|for|break|continue|new|delete|public|private|import|include|using|namespace|global|in|None|null|nullptr|NULL|true|false|True|False)\b|\b\d+\b)/g,
  );
  for (const part of parts) {
    if (!part) continue;
    const span = document.createElement("span");
    span.textContent = part;
    if (/^['"]/.test(part)) span.className = "source-string";
    else if (/^\/\//.test(part)) span.className = "source-comment";
    else if (/^\d+$/.test(part)) span.className = "number";
    else if (
      /^(void|int|bool|boolean|static|const|let|var|function|def|class|struct|typedef|return|if|else|elif|while|for|break|continue|new|delete|public|private|import|include|using|namespace|global|in|None|null|nullptr|NULL|true|false|True|False)$/.test(
        part,
      )
    )
      span.className = "keyword";
    el.append(span);
  }
}
