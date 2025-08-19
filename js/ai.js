export class AI {
    constructor(paddle, ball) {
      this.paddle = paddle;
      this.ball = ball;
    }
  
    update() {
      const targetY = this.ball.y - this.paddle.height / 2;
      // this.paddle.y += (targetY - this.paddle.y) * 0.05;
      this.paddle.y += (targetY - this.paddle.y) * this.ball.cpuValue;
    }
  }
  