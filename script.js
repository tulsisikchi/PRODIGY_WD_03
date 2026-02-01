const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let gameMode = null; // PVP or AI
let currentPlayer = "X";
let gameActive = false;
let gameState = ["", "", "", "", "", "", "", "", ""];

const HUMAN = "X";
const AI = "O";

const winningConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", handleCellClick));

function setMode(mode) {
  gameMode = mode;
  restartGame();
  statusText.textContent =
    mode === "PVP" ? "Player X's turn" : "Your turn (X)";
}

function handleCellClick() {
  const index = this.getAttribute("data-index");

  if (!gameActive || gameState[index] !== "") return;

  if (gameMode === "PVP") {
    makeMove(index, currentPlayer);
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }

  if (gameMode === "AI") {
    makeMove(index, HUMAN);
    if (gameActive) setTimeout(aiMove, 500);
  }
}

function makeMove(index, player) {
  gameState[index] = player;
  cells[index].textContent = player;

  if (checkWinner(player)) {
    statusText.textContent =
      player === HUMAN ? "You win 🎉" :
      player === AI ? "AI wins 🤖" :
      `Player ${player} wins 🎉`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
  }
}

function aiMove() {
  let move = findBestMove();
  makeMove(move, AI);
}

function findBestMove() {
  // Try to win
  for (let i = 0; i < 9; i++) {
    if (gameState[i] === "") {
      gameState[i] = AI;
      if (checkWinner(AI)) {
        gameState[i] = "";
        return i;
      }
      gameState[i] = "";
    }
  }

  // Block human
  for (let i = 0; i < 9; i++) {
    if (gameState[i] === "") {
      gameState[i] = HUMAN;
      if (checkWinner(HUMAN)) {
        gameState[i] = "";
        return i;
      }
      gameState[i] = "";
    }
  }

  // Random
  const empty = gameState
    .map((v, i) => v === "" ? i : null)
    .filter(v => v !== null);

  return empty[Math.floor(Math.random() * empty.length)];
}

function checkWinner(player) {
  return winningConditions.some(condition =>
    condition.every(i => gameState[i] === player)
  );
}

function restartGame() {
  gameActive = true;
  currentPlayer = "X";
  gameState = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => cell.textContent = "");
}
