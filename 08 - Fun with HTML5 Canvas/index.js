const canvas = document.querySelector("#draw");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let randomHue = Math.floor(Math.random() * 360 + 1);
let randomSaturation = Math.floor(Math.random() * 70);
let randomLight = Math.floor(Math.random() * 40);

let isDrawing = true;
ctx.lineJoin = "round";
ctx.lineCap = "round";
ctx.lineWidth = 0;
let direction = true;

let positionX = 0;
let positionY = 0;

function draw(e) {
  if (isDrawing) {
    return; // exit the function early
  }
  /*
  comment out if you want rainbow color always, and comment the exact line above it line 7 to 9

  personally i want the color to be the same on every drag and on refresh i want different color

  let randomHue = Math.floor(Math.random() * 360 + 1);
  let randomSaturation = Math.floor(Math.random() * 70 + 1);
  let randomLight = Math.floor(Math.random() * 40 + 1);
  */

  ctx.beginPath(); // start your drawing
  ctx.moveTo(positionX, positionY); // starting position of your drawing
  ctx.lineTo(e.offsetX, e.offsetY); // where your drawing will move to
  ctx.stroke(); // shows your drawing on the canvas

  ctx.strokeStyle = `hsl(${randomHue}, ${randomSaturation}%, ${randomLight}%)`; // set random color of hue, saturation, and lightness

  [positionX, positionY] = [e.offsetX, e.offsetY]; // array destructuring for the positions of x and y

  if (ctx.lineWidth >= 40 || ctx.lineWidth <= 1) {
    direction = !direction;
  }

  if (direction) {
    ctx.lineWidth++;
  } else {
    ctx.lineWidth--;
  }
}

canvas.addEventListener("mousemove", draw);

canvas.addEventListener("mousedown", (e) => {
  isDrawing = false;
  [positionX, positionY] = [e.offsetX, e.offsetY]; // array destructuring for the positions of x and y
});

canvas.addEventListener("mouseup", () => {
  isDrawing = true;
});

canvas.addEventListener("mouseout", () => {
  isDrawing = true;
});
