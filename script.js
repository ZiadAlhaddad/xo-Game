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
}function switchTurn() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function handleMove(index) {
  if (gameOver || board[index] !== '') return;
  board[index] = currentPlayer;
  moves += 1;
  render();
  switchTurn();
}

boardEl.addEventListener('click', event => {
  const cell = event.target.closest('.cell');
  if (!cell) return;
  handleMove(Number(cell.dataset.index));
});const WIN_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function checkWin() {
  return WIN_LINES.find(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
}

function restart() {
  board = Array(9).fill(''); currentPlayer = 'X'; moves = 0; gameOver = false;
  cells.forEach(cell => { cell.classList.remove('x', 'o'); });
  render();
}
document.getElementById('restart').addEventListener('click', restart);
restart();// Scoreboard logic placeholder
