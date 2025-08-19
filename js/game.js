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
    this.playerScore = 0;
    this.cpuScore = 0;
    this.isGameOver = false;
    this.winner = null;
  }

  start() {
    this.lastTime = 0;
    const gameLoop = (timestamp) => {
      if (this.isGameOver) return;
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
    if (this.isGameOver) return;
    // Check if the ball is out of bounds before updating
    if (this.ball.x < 0) {
      this.cpuScore++;
      this.ball.reset(this.canvas.width / 2, this.canvas.height / 2);
      const missSound = document.getElementById('miss-sound');
      missSound.play();
    } else if (this.ball.x > this.canvas.width) {
      this.playerScore++;
      this.ball.reset(this.canvas.width / 2, this.canvas.height / 2);
      const scoreSound = document.getElementById('score-sound');
      scoreSound.play();
    }
    // Check win condition
    const targetScore = document.getElementById('targetScore').value
    if (this.playerScore >= targetScore) {
      this.isGameOver = true;
      this.winner = 'Player';
      setTimeout(() => this.draw(), 0); // Ensure winner message is drawn
      setTimeout(() => window.location.reload(), 2000); // Reload after 2 seconds
      return;
    } else if (this.cpuScore >= targetScore) {
      this.isGameOver = true;
      this.winner = 'CPU';
      setTimeout(() => this.draw(), 0);
      setTimeout(() => window.location.reload(), 2000);
      return;
    }
    this.ball.update(this.paddle, this.cpu);
    this.ai.update();
  }

  draw() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    // Draw scores inside the play area
    const rootStyles = getComputedStyle(document.documentElement);
    const scoreColor = rootStyles.getPropertyValue('--main-color').trim();
    this.context.fillStyle = scoreColor;
    this.context.font = '32px Arial';
    this.context.textAlign = 'left';
    this.context.fillText(this.playerScore, 40, 50);
    this.context.textAlign = 'right';
    this.context.fillText(this.cpuScore, this.canvas.width - 40, 50);
    // Draw paddles and ball
    this.paddle.draw(this.context);
    this.cpu.draw(this.context);
    if (!this.isGameOver) {
      this.ball.draw(this.context);
    }
    // Draw winner message if game over
    if (this.isGameOver && this.winner) {
      const rootStyles = getComputedStyle(document.documentElement);
      const winnerColor = rootStyles.getPropertyValue('--main-color').trim();
      this.context.fillStyle = winnerColor;
      this.context.font = '48px Arial';
      this.context.textAlign = 'center';
      this.context.fillText(`${this.winner} Wins!`, this.canvas.width / 2, this.canvas.height / 2);
    }
  }
}
