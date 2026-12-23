"use strict";
const status = document.querySelector("#status");

async function start() {
  const response = await fetch("../data/garden.json");
  if (!response.ok) throw new Error("Scene data could not be loaded.");
  const scene = await response.json();
  const doorWidth = scene.landmarks.find(item => item.id === "living-room-door").insideWidth;
  const firstDrop = -scene.landmarks.find(item => item.id === "first-plank").topZ;
  const walk = GardenWalk.makeWalk(doorWidth);
  const { left, right, inside, garden } = walk.bounds;
  const canvas = document.querySelector("#scene");
  const ctx = canvas.getContext("2d");
  let player = walk.start();
  let shown = "";
  let last = null;
  const down = new Set();
  const touch = new Map();
  const keys = new Set(["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright"]);

  const reset = () => { player = walk.start(); };
  document.querySelector("#reset").addEventListener("click", reset);
  window.addEventListener("keydown", e => {
    const key = e.key.toLowerCase();
    if (keys.has(key)) {
      e.preventDefault();
      down.add(key);
    }
    if (key === "r") reset();
  });
  window.addEventListener("keyup", e => down.delete(e.key.toLowerCase()));
  window.addEventListener("blur", () => { down.clear(); touch.clear(); });
  for (const button of document.querySelectorAll("[data-key]")) {
    button.addEventListener("pointerdown", e => {
      button.setPointerCapture(e.pointerId);
      touch.set(e.pointerId, button.dataset.key);
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
      button.addEventListener(event, e => touch.delete(e.pointerId));
    }
    button.addEventListener("click", e => {
      if (e.detail !== 0) return;
      const [x, y] = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, 1], arrowdown: [0, -1] }[button.dataset.key];
      player = walk.move(player, x * 9, y * 9);
    });
  }

  const scale = Math.min((canvas.width - 32) / (right - left), (canvas.height - 32) / (garden - inside));
  const px = x => (canvas.width - (right - left) * scale) / 2 + (x - left) * scale;
  const py = y => (canvas.height - (garden - inside) * scale) / 2 + (garden - y) * scale;
  function box(x1, y1, x2, y2, color) {
    ctx.fillStyle = color;
    ctx.fillRect(px(x1), py(y2), (x2 - x1) * scale, (y2 - y1) * scale);
  }
  function label(text, x, y) {
    ctx.fillStyle = "#263d34";
    ctx.font = "bold 16px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(text, px(x), py(y));
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    box(left, inside, right, 0, "#dec6a1");
    box(left, 0, right, garden, "#bdcca3");
    box(left, -2, 0, 2, "#4e554f");
    box(doorWidth, -2, right, 2, "#4e554f");
    box(0, -2, doorWidth, 2, "#b46749");
    // Schematic offsets for the three observed planks. Not survey data.
    for (const y of [9, 24, 39]) box(-8, y, doorWidth + 8, y + 6, "#977758");
    label("GARDEN", (left + right) / 2, 116);
    label("LIVING ROOM", (left + right) / 2, -89);
    ctx.beginPath();
    ctx.arc(px(player.x), py(player.y), walk.radius * scale, 0, Math.PI * 2);
    ctx.fillStyle = "#284d42";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
  }
  function active(...values) {
    return values.some(key => down.has(key) || [...touch.values()].includes(key));
  }
  function frame(now) {
    const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    const x = +active("d", "arrowright") - +active("a", "arrowleft");
    const y = +active("w", "arrowup") - +active("s", "arrowdown");
    const n = Math.hypot(x, y);
    if (n) player = walk.move(player, 85 * dt * x / n, 85 * dt * y / n);
    const next = walk.zone(player);
    if (next !== shown) {
      shown = next;
      status.textContent = next + " · " + doorWidth + "″ doorway · " + firstDrop + "″ first drop";
    }
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

start().catch(() => {
  status.textContent = "Open this prototype through the local server in the README.";
});
