import { Paddle } from './paddle.js';
import { Ball } from './ball.js';
import { AI } from './ai.js';

export class Game {
  constructor(canvas, context) {
    this.canvas = canvas;
    this.context = context;
    this.paddle = new Paddle(10, canvas.height / 2 - 40);
    this.cpu = new Paddle(canvas.width - 20, canvas.height / 2 - 40);
    this.ball = new Ball(canvas.width / 2, canvas.height / 2);
    this.ai = new AI(this.cpu, this.ball);
  }

  start() {
    this.lastTime = 0;
    const gameLoop = (timestamp) => {
      const deltaTime = timestamp - this.lastTime;
      this.lastTime = timestamp;
      this.update(deltaTime);
      this.draw();
      requestAnimationFrame(gameLoop);
    };
    requestAnimationFrame(gameLoop);

    window.addEventListener('mousemove', (e) => {
      this.paddle.y = e.clientY - this.paddle.height / 2;
    });
  }

  update(dt) {
    this.ball.update(this.paddle, this.cpu);
    this.ai.update();
  }

  draw() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.paddle.draw(this.context);
    this.cpu.draw(this.context);
    this.ball.draw(this.context);
  }
}
