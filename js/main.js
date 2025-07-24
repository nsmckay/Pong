import { Game } from './game.js';

const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');
const menu = document.getElementById('menu');
const startBtn = document.getElementById('startBtn');

let game;

startBtn.addEventListener('click', () => {
  menu.style.display = 'none';
  canvas.style.display = '';
  game = new Game(canvas, context);
  game.start();
});
