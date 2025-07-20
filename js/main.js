import { Game } from './game.js';

const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');

const game = new Game(canvas, context);
game.start();
