export class Paddle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.width = 10;
      this.height = 80;
      this.speed = 5;
    }
  
    draw(ctx) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  }
  