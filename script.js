const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const resetScoresBtn = document.getElementById('reset-scores');
const cells = Array.from(document.querySelectorAll('.cell'));

let board = Array(9).fill('');
let currentPlayer = 'X';
let moves = 0;
let gameOver = false;
let scores = { X: 0, O: 0, D: 0 };

function render() {
  cells.forEach((cell, i) => {
    const mark = board[i];
    cell.textContent = mark;
    cell.classList.toggle('x', mark === 'X');
    cell.classList.toggle('o', mark === 'O');
    cell.disabled = gameOver || mark !== '';
  });
}

function setStatus(text) { statusEl.textContent = text; }

function switchTurn() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  setStatus(`Player ${currentPlayer}'s turn`);
}

function handleMove(index) {
  if (gameOver || board[index] !== '') return;
  board[index] = currentPlayer;
  moves += 1;
  render();
  if (endRoundIfFinished()) return;
  switchTurn();
}

function getWinningLine() {
  return WIN_LINES.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  ) || null;
}

function highlight(line) { line.forEach(i => cells[i].classList.add('win')); }

function updateScoreboard() {
  document.getElementById('score-x').textContent = scores.X;
  document.getElementById('score-o').textContent = scores.O;
  document.getElementById('score-d').textContent = scores.D;
}

function endRoundIfFinished() {
  const line = getWinningLine();

  if (line) {
    gameOver = true;
    highlight(line);
    render();
    setStatus(`Player ${currentPlayer} wins! 🎉`);
    scores[currentPlayer] += 1;
    updateScoreboard();
    return true;
  }

  if (moves === 9) {
    gameOver = true;
    render();
    setStatus("It's a draw! 🤝");
    scores.D += 1;
    updateScoreboard();
    return true;
  }
  return false;
}

function restart() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  moves = 0;
  gameOver = false;
  cells.forEach(cell => cell.classList.remove('win', 'x', 'o'));
  render();
  setStatus("Player X's turn");
}

boardEl.addEventListener('click', event => {
  const cell = event.target.closest('.cell');
  if (!cell) return;
  handleMove(Number(cell.dataset.index));
});

restartBtn.addEventListener('click', restart);

resetScoresBtn.addEventListener('click', () => {
  scores = { X: 0, O: 0, D: 0 };
  updateScoreboard();
});

restart();