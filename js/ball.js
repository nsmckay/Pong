export class Ball {
    constructor(x, y) {
      this.reset(x, y);
    }
  
    reset(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 10;
      this.speedX = 5 * (Math.random() > 0.5 ? 1 : -1);
      this.speedY = 3 * (Math.random() > 0.5 ? 1 : -1);
    }
  
    update(p1, p2) {
      this.x += this.speedX;
      this.y += this.speedY;
  
      // Collide with top/bottom
      if (this.y < 0 || this.y > 600) this.speedY *= -1;
  
      // Check collision with paddles
      const paddleCollision = (paddle) => {
        return (
          this.x - this.radius < paddle.x + paddle.width &&
          this.x + this.radius > paddle.x &&
          this.y > paddle.y &&
          this.y < paddle.y + paddle.height
        );
      };
  
      if (paddleCollision(p1) || paddleCollision(p2)) {
        this.speedX *= -1;
      }

      // Remove out-of-bounds reset; let Game handle it
      // if (this.x < 0 || this.x > 800) {
      //   this.reset(400, 300);
      // }
    }
  
    draw(ctx) {
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  