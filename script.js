const WIN_LINES = [
  { line: [0, 1, 2], style: { top: '16.66%', left: '6%', width: '88%', transform: 'rotate(0deg)' } },
  { line: [3, 4, 5], style: { top: '50%', left: '6%', width: '88%', transform: 'rotate(0deg)' } },
  { line: [6, 7, 8], style: { top: '83.33%', left: '6%', width: '88%', transform: 'rotate(0deg)' } },
  { line: [0, 3, 6], style: { top: '50%', left: '-38%', width: '88%', transform: 'rotate(90deg)' } },
  { line: [1, 4, 7], style: { top: '50%', left: '6%', width: '88%', transform: 'rotate(90deg)' } },
  { line: [2, 5, 8], style: { top: '50%', left: '50%', width: '88%', transform: 'rotate(90deg)' } },
  { line: [0, 4, 8], style: { top: '50%', left: '-12%', width: '124%', transform: 'rotate(45deg)' } },
  { line: [2, 4, 6], style: { top: '50%', left: '-12%', width: '124%', transform: 'rotate(-45deg)' } }
];

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const turnBannerEl = document.getElementById('turn-banner');
const strikeLineEl = document.getElementById('strike-line');
const restartBtn = document.getElementById('restart');
const resetScoresBtn = document.getElementById('reset-scores');
const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));
const labelOEl = document.getElementById('label-o');
const cells = Array.from(document.querySelectorAll('.cell'));

let board = Array(9).fill('');
let currentPlayer = 'X';
let moves = 0;
let gameOver = false;
let mode = 'pvp'; // 'pvp' | 'ai'
let scores = { X: 0, O: 0, D: 0 };

function render() {
  cells.forEach((cell, i) => {
    const mark = board[i];
    cell.textContent = mark;
    cell.classList.toggle('x', mark === 'X');
    cell.classList.toggle('o', mark === 'O');
    cell.disabled = gameOver || mark !== '' || (mode === 'ai' && currentPlayer === 'O');
  });
  turnBannerEl.dataset.turn = currentPlayer;
}

function setStatus(text) {
  statusEl.textContent = text;
}

function switchTurn() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  const nextLabel = mode === 'ai' && currentPlayer === 'O' ? "Smart Bot's turn..." : `Player ${currentPlayer}'s turn`;
  setStatus(nextLabel);
  render();

  if (!gameOver && mode === 'ai' && currentPlayer === 'O') {
    setTimeout(makeBotMove, 260);
  }
}

function getWinningInfo(state = board) {
  for (const item of WIN_LINES) {
    const [a, b, c] = item.line;
    if (state[a] && state[a] === state[b] && state[a] === state[c]) {
      return { winner: state[a], ...item };
    }
  }
  return null;
}

function showStrikeLine(styleObj) {
  Object.assign(strikeLineEl.style, styleObj, { opacity: '1' });
}

function hideStrikeLine() {
  strikeLineEl.style.opacity = '0';
}

function highlight(line) {
  line.forEach(i => cells[i].classList.add('win'));
}

function updateScoreboard() {
  document.getElementById('score-x').textContent = scores.X;
  document.getElementById('score-o').textContent = scores.O;
  document.getElementById('score-d').textContent = scores.D;
  labelOEl.textContent = mode === 'ai' ? 'Smart Bot (O)' : 'Player O';
}

function endRoundIfFinished() {
  const winInfo = getWinningInfo();

  if (winInfo) {
    gameOver = true;
    render();
    highlight(winInfo.line);
    showStrikeLine(winInfo.style);
    const winnerText = mode === 'ai' && winInfo.winner === 'O'
      ? 'Smart Bot wins! 🤖'
      : `Player ${winInfo.winner} wins! 🎉`;
    setStatus(winnerText);
    scores[winInfo.winner] += 1;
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

function findBestMoveForBot() {
  // 1. Win if possible
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'O';
      if (getWinningInfo()?.winner === 'O') {
        board[i] = '';
        return i;
      }
      board[i] = '';
    }
  }

  // 2. Block X if X is about to win
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'X';
      if (getWinningInfo()?.winner === 'X') {
        board[i] = '';
        return i;
      }
      board[i] = '';
    }
  }

  // 3. Take center
  if (!board[4]) return 4;

  // 4. Take an open corner
  const corners = [0, 2, 6, 8].filter(i => !board[i]);
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  // 5. Take any open cell
  const available = board.map((val, idx) => (val === '' ? idx : -1)).filter(idx => idx !== -1);
  return available[Math.floor(Math.random() * available.length)];
}

function makeBotMove() {
  if (gameOver || currentPlayer !== 'O') return;
  const moveIdx = findBestMoveForBot();
  if (moveIdx === undefined || moveIdx < 0) return;
  handleMove(moveIdx);
}

function handleMove(index) {
  if (gameOver || board[index] !== '') return;
  board[index] = currentPlayer;
  moves += 1;
  render();
  if (endRoundIfFinished()) return;
  switchTurn();
}

function restart() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  moves = 0;
  gameOver = false;
  hideStrikeLine();
  cells.forEach(cell => cell.classList.remove('win', 'x', 'o'));
  setStatus("Player X's turn");
  render();
}

boardEl.addEventListener('click', event => {
  const cell = event.target.closest('.cell');
  if (!cell || (mode === 'ai' && currentPlayer === 'O')) return;
  handleMove(Number(cell.dataset.index));
});

modeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedMode = btn.dataset.mode;
    if (selectedMode === mode) return;
    mode = selectedMode;
    modeButtons.forEach(b => b.classList.toggle('active', b === btn));
    scores = { X: 0, O: 0, D: 0 };
    updateScoreboard();
    restart();
  });
});

restartBtn.addEventListener('click', restart);

resetScoresBtn.addEventListener('click', () => {
  scores = { X: 0, O: 0, D: 0 };
  updateScoreboard();
});

updateScoreboard();
restart();