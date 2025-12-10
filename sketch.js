// sketch.js
let pixels = [];
let spacing = 12;

function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER); 
  noStroke();

  for (let x = 0; x < width; x += spacing) {
    for (let y = 0; y < height; y += spacing) {

      let heart = isInHeartShape(x, y);
      pixels.push(new Pixel(x, y, spacing * 0.9, heart));
    }
  }
}

function draw() {
  background(10);

  for (let p of pixels) {
    p.update(0.01);
    p.display(255);
  }
}

function isInHeartShape(x, y) {
  let nx = map(x, 0, width, -1.4, 1.4);
  let ny = map(y, height, 0, -1.4, 1.4);

  let a = nx * nx + ny * ny - 1;
  let h = a * a * a - nx * nx * ny * ny * ny;

  return h <= 0;
}