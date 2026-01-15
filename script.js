let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let mode = "";

const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function setMode(selectedMode) {
  mode = selectedMode;
  gameActive = true;
  resetGame();
  statusText.innerText = `Mode: Play vs ${mode}`;
}

function makeMove(index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  cells[index].innerText = currentPlayer;

  if (checkWin()) {
    statusText.innerText = `${currentPlayer} Wins 🎉`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "It's a Draw 😐";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Turn: ${currentPlayer}`;

  if (mode === "computer" && currentPlayer === "O") {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  let emptyCells = board
    .map((val, idx) => val === "" ? idx : null)
    .filter(val => val !== null);

  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  makeMove(randomIndex);
}

function checkWin() {
  return winPatterns.some(pattern => {
    return pattern.every(index => board[index] === currentPlayer);
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  cells.forEach(cell => cell.innerText = "");
  if (mode) statusText.innerText = `Turn: ${currentPlayer}`;
}
