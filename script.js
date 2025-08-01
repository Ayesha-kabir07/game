const board = document.getElementById("board");
const message = document.getElementById("message");
let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];

function createBoard() {
    board.innerHTML = "";
    gameState.forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.classList.add("cell");
        cellElement.dataset.index = index;
        cellElement.innerText = cell;
        cellElement.addEventListener("click", handleMove);
        board.appendChild(cellElement);
    });
}

function handleMove(event) {
    const index = event.target.dataset.index;
    if (gameState[index] !== "" || checkWinner()) return;
    
    gameState[index] = currentPlayer;
    event.target.innerText = currentPlayer;
    
    if (checkWinner()) {
        message.innerText = `${currentPlayer} Wins!`;
        return;
    }
    if (!gameState.includes("")) {
        message.innerText = "It's a Draw!";
        return;
    }
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c];
    });
}

function resetGame() {
    gameState = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    message.innerText = "";
    createBoard();
}

createBoard();