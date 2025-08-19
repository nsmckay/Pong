export class Paddle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.width = 10;
      this.height = 80;
      this.speed = 5;
    }
  
    draw(ctx) {
      const rootStyles = getComputedStyle(document.documentElement);
      const paddleColor = rootStyles.getPropertyValue('--main-color').trim();
      ctx.fillStyle = paddleColor;
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }
  }
  