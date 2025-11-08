const svg = document.getElementById("drawingArea");

let drawing = false;
let currentPath = null;

svg.addEventListener("mousedown", (event) => {
  drawing = true;

  currentPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  currentPath.setAttribute("stroke", "blue");
  currentPath.setAttribute("stroke-width", "2");
  currentPath.setAttribute("fill", "none");

  let x = event.offsetX;
  let y = event.offsetY;

  currentPath.setAttribute("d", `M ${x},${y}`);
  svg.appendChild(currentPath);
});

svg.addEventListener("mousemove", (event) => {
  if (!drawing) return;

  let x = event.offsetX;
  let y = event.offsetY;

  let d = currentPath.getAttribute("d");
  currentPath.setAttribute("d", `${d} L ${x},${y}`);
});

svg.addEventListener("mouseup", () => {
  drawing = false;
});
