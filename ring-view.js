export function ringView(frame) {
  const ns = "http://www.w3.org/2000/svg",
    svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 400 340");
  svg.setAttribute("role", "img");
  svg.setAttribute(
    "aria-label",
    "Circular queue: eight indexed slots, front and rear",
  );
  svg.classList.add("ring-view");
  const add = (tag, attrs, text) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text !== undefined) e.textContent = text;
    svg.append(e);
    return e;
  };
  add("circle", {
    cx: 200,
    cy: 170,
    r: 100,
    fill: "none",
    stroke: "currentColor",
    "stroke-dasharray": "5 5",
    opacity: 0.35,
  });
  frame.slots.forEach((value, i) => {
    const t = -Math.PI / 2 + (i * Math.PI) / 4,
      x = 200 + 100 * Math.cos(t),
      y = 170 + 100 * Math.sin(t),
      f = frame.count && i === frame.front,
      r = i === frame.rear,
      active = frame.active?.includes(i);
    add("rect", {
      x: x - 32,
      y: y - 23,
      width: 64,
      height: 46,
      rx: 8,
      fill: active ? "#a76e16" : value === null ? "#64748b" : "#315fb5",
      stroke: f ? "#25c697" : r ? "#e0ab45" : "#8196ac",
      "stroke-width": f || r ? 3 : 1,
    });
    add(
      "text",
      { x, y: y - 5, "text-anchor": "middle", fill: "white", "font-size": 10 },
      "Index " + i,
    );
    add(
      "text",
      {
        x,
        y: y + 13,
        "text-anchor": "middle",
        fill: "white",
        "font-size": 16,
        "font-weight": 700,
      },
      value ?? "—",
    );
    if (f || r) {
      let label =
        (f ? "FRONT" : "") + (f && r ? " / " : "") + (r ? "REAR" : "");
      add(
        "text",
        {
          x,
          y: y + 38,
          "text-anchor": "middle",
          fill: "currentColor",
          "font-size": 10,
          "font-weight": 700,
        },
        label,
      );
    }
  });
  add(
    "text",
    {
      x: 200,
      y: 161,
      "text-anchor": "middle",
      fill: "currentColor",
      "font-size": 16,
      "font-weight": 700,
    },
    `Size ${frame.count}/8`,
  );
  add(
    "text",
    {
      x: 200,
      y: 180,
      "text-anchor": "middle",
      fill: "currentColor",
      "font-size": 12,
    },
    "Next: " + ((frame.front + frame.count) % 8),
  );
  add(
    "text",
    {
      x: 200,
      y: 196,
      "text-anchor": "middle",
      fill: "currentColor",
      "font-size": 10,
    },
    "Modulo 8 wraparound",
  );
  return svg;
}
