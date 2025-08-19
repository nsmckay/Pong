const preloadedSounds = [
  new Audio('sound/pong-1.mp3'),
  new Audio('sound/pong-2.mp3'),
  new Audio('sound/pong-3.mp3')
];

function playRandomSound() {
  const randomIndex = Math.floor(Math.random() * preloadedSounds.length);
  preloadedSounds[randomIndex].cloneNode().play(); // cloneNode avoids playing same Audio object multiple times
}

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
      this.cpuValue = 0.08;
    }
  
    update(p1, p2) {
      this.x += this.speedX;
      this.y += this.speedY;
  
      // Collide with top/bottom
      //if (this.y < 0 || this.y > 600) this.speedY *= -1;
      if (this.y < 0 || this.y > 600) {
        this.speedY *= -1;
        playRandomSound()
      }
  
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
        this.cpuValue = Math.random() * (0.09 - 0.06) + 0.06;
        console.log(this.cpuValue);
        playRandomSound()
      }

      // Remove out-of-bounds reset; let Game handle it
      // if (this.x < 0 || this.x > 800) {
      //   this.reset(400, 300);
      // }
    }
  
    draw(ctx) {
      const rootStyles = getComputedStyle(document.documentElement);
      const ballColor = rootStyles.getPropertyValue('--main-color').trim();
      ctx.fillStyle = ballColor;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  