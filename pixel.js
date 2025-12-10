// pixel.js

class Pixel {

  constructor(posX, posY, diam, isHeart) {
    this.baseX = posX;
    this.baseY = posY;

    this.x = posX;
    this.y = posY;
    this.d = diam;

    if (isHeart) {
      // left→right gradient
      let t = map(posX, 0, width, 0, 1);

      let r1 = 255, g1 = 120, b1 = 180;
      let r2 = 255, g2 = 100, b2 = 255;

      this.r = lerp(r1, r2, t);
      this.g = lerp(g1, g2, t);
      this.b = lerp(b1, b2, t);

    } else {
      // orange bg
      this.r = 255;
      this.g = 165;
      this.b = 0;
    }

    // noise offsets
    this.nPos1 = random(-1000, 1000);
    this.nPos2 = random(-1000, 1000);
  }

  display(a) {
    fill(this.r, this.g, this.b, a);
    rect(this.x, this.y, this.d, this.d);
  }

  update(nSpeed) {
    this.nPos1 += nSpeed;
    this.nPos2 += nSpeed;

    let xNoise = noise(this.nPos1);
    let yNoise = noise(this.nPos2);

    let xOffset = map(xNoise, 0, 1, -2, 2);
    let yOffset = map(yNoise, 0, 1, -2, 2);

    this.x = this.baseX + xOffset;
    this.y = this.baseY + yOffset;
  }
}
