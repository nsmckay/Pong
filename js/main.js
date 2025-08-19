import { Game } from './game.js';

const canvas = document.getElementById('gameCanvas');
const context = canvas.getContext('2d');
const menu = document.getElementById('menu');
const optionsMenu = document.getElementById('optionsMenu');
const backBtn = document.getElementById('backBtn');
const optionsBtn = document.getElementById('optionsBtn');
const startBtn = document.getElementById('startBtn');
const musicCheckbox = document.getElementById('musicCheckbox');
const colorPicker = document.getElementById('mainColor');

const buttonClickSound = document.getElementById('button-click-sound');
const gameMusic = document.getElementById('gameMusic');

let game;

startBtn.addEventListener('click', () => {
  menu.style.display = 'none';
  canvas.style.display = '';
  game = new Game(canvas, context);
  if (musicCheckbox.checked) {  
    gameMusic.play();
  } else {
    gameMusic.pause();
  }
  game.start();
});

optionsBtn.addEventListener('click', () => {
  optionsMenu.style.display = 'flex';
  menu.style.display = 'none';
});

colorPicker.addEventListener('change', () => {
  const mainColor = colorPicker.value;
  document.documentElement.style.setProperty('--main-color', mainColor);
});

backBtn.addEventListener("click", function () {
  optionsMenu.style.display = "none"; // Hide the options menu
  menu.style.display = "flex"; // Show the main menu
});

// Function to play button click sound
function playButtonClickSound() {
  buttonClickSound.currentTime = 0; // Reset sound to start
  buttonClickSound.play(); // Play sound
}

// Attach click sound to all relevant buttons
const buttons = [startBtn, optionsBtn, backBtn];
buttons.forEach(button => {
    button.addEventListener("click", playButtonClickSound);
});