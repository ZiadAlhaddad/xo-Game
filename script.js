// ---------- State ----------
const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetBtn = document.getElementById("reset");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
const scores = { X: 0, O: 0, draw: 0 };

// ---------- Turns & placing marks ----------
function handleCellClick(e) {
  const index = Number(e.target.dataset.index);
  if (gameOver || board[index] !== "") return; // block used cells

  placeMark(index);

  const winLine = getWinningLine();
  if (winLine) {
    endGame(winLine);
  } else if (isDraw()) {
    endDraw();
  } else {
    switchPlayer();
  }
}

function placeMark(index) {
  board[index] = currentPlayer;
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;
}

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

// ---------- Win & draw detection ----------
function getWinningLine() {
  return WIN_LINES.find(([a, b, c]) =>
    board[a] !== "" && board[a] === board[b] && board[a] === board[c]
  );
}

function isDraw() {
  return board.every(cell => cell !== "");
}

function endGame(winLine) {
  gameOver = true;
  winLine.forEach(i => cells[i].classList.add("win"));
  statusEl.textContent = `Player ${currentPlayer} wins!`;
  scores[currentPlayer]++;
  updateScoreboard();
  lockBoard();
}

function endDraw() {
  gameOver = true;
  statusEl.textContent = "It's a draw!";
  scores.draw++;
  updateScoreboard();
}

function lockBoard() {
  cells.forEach(cell => (cell.disabled = true));
}

// ---------- Scoreboard, restart & reset ----------
function updateScoreboard() {
  document.getElementById("score-x").textContent = scores.X;
  document.getElementById("score-o").textContent = scores.O;
  document.getElementById("score-draw").textContent = scores.draw;
}

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusEl.textContent = "Player X's turn";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "win");
  });
}

function resetScores() {
  scores.X = scores.O = scores.draw = 0;
  updateScoreboard();
  restartGame();
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
resetBtn.addEventListener("click", resetScores);