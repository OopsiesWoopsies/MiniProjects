const myCanvas = document.getElementById("myCanvas");
const ctx = myCanvas.getContext("2d");

myCanvas.width = window.innerWidth;
myCanvas.height = window.innerHeight;

const trailOfShapes = [];
const circleRadius = 10;
const circleLifetime = 200;

const colours = [
  "pink",
  "tomato",
  "red",
  "orange",
  "gold",
  "green",
  "lime",
  "blue",
  "cyan",
  "blueviolet",
];
let colourIndex = 9;

class CircleInfo {
  constructor(x, y, lifetime, colour, radius) {
    this.x = x;
    this.y = y;
    this.originalLifetime = lifetime;
    this.lifetime = lifetime;
    this.colour = colour;
    this.radius = radius;
    this.transparency = 1.0;
  }
  decreaseLifetime() {
    if (this.lifetime >= 0) this.lifetime--;
    this.transparency = this.lifetime / this.originalLifetime;
  }
}

function drawTrail() {
  ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);
  let len = trailOfShapes.length;
  for (let i = 0; i < len; i++) {
    ctx.globalAlpha = trailOfShapes[i].transparency;
    ctx.fillStyle = trailOfShapes[i].colour;
    const x = trailOfShapes[i].x;
    const y = trailOfShapes[i].y;
    const radius = trailOfShapes[i].radius;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
    trailOfShapes[i].decreaseLifetime();
    if (trailOfShapes[i].lifetime >= 0) continue;
    [trailOfShapes[i], trailOfShapes[len - 1]] = [
      trailOfShapes[len - 1],
      trailOfShapes[i],
    ];
    trailOfShapes.pop();
    i--;
    len--;
  }

  requestAnimationFrame(drawTrail);
}

let lastX;
let lastY;
myCanvas.focus();

requestAnimationFrame(drawTrail);

myCanvas.addEventListener("mousemove", (event) => {
  x = event.offsetX;
  y = event.offsetY;

  xDir = x - lastX;
  yDir = y - lastY;

  const length = Math.sqrt(xDir * xDir + yDir * yDir);
  const normDir = [xDir / length, yDir / length];

  trailOfShapes.push(
    new CircleInfo(x, y, circleLifetime, colours[colourIndex], circleRadius),
  );

  const step = circleRadius;
  const circleCount = parseInt(length / step);

  for (let i = 1; i <= circleCount; i++) {
    const xStep = lastX + step * i * normDir[0];
    const yStep = lastY + step * i * normDir[1];
    trailOfShapes.push(
      new CircleInfo(
        xStep,
        yStep,
        circleLifetime,
        colours[colourIndex],
        circleRadius,
      ),
    );
  }

  [lastX, lastY] = [event.offsetX, event.offsetY];
});

myCanvas.addEventListener("mouseenter", (event) => {
  lastX = event.clientX;
  lastY = event.clientY;
});

myCanvas.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "1":
      colourIndex = 0;
      break;
    case "2":
      colourIndex = 1;
      break;
    case "3":
      colourIndex = 2;
      break;
    case "4":
      colourIndex = 3;
      break;
    case "5":
      colourIndex = 4;
      break;
    case "6":
      colourIndex = 5;
      break;
    case "7":
      colourIndex = 6;
      break;
    case "8":
      colourIndex = 7;
      break;
    case "9":
      colourIndex = 8;
      break;
    case "0":
      colourIndex = 9;
      break;
  }
});
