const boardEl = document.getElementById('board');
const cells = Array.from(document.querySelectorAll('.cell'));
let board = Array(9).fill('');
let currentPlayer = 'X';
let moves = 0;
let gameOver = false;

function render() {
  cells.forEach((cell, i) => {
    cell.textContent = board[i];
    cell.classList.toggle('x', board[i] === 'X');
    cell.classList.toggle('o', board[i] === 'O');
    cell.disabled = gameOver || board[i] !== '';
  });
}