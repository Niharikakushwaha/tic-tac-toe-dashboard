let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let moves = 0;
let scores = { X: 2, O: 1 }; // Initial scores like image

const statusText = document.getElementById('statusText');
const cells = document.querySelectorAll('.cell');
const moveDisplay = document.getElementById('move-count');
const xScoreDisplay = document.getElementById('x-score-val');
const oScoreDisplay = document.getElementById('o-score-val');

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedIndex] !== "" || !gameActive) return;

    // Update Logic
    gameState[clickedIndex] = currentPlayer;
    clickedCell.innerText = currentPlayer;
    clickedCell.setAttribute('data-player', currentPlayer);
    
    moves++;
    moveDisplay.innerText = moves;

    checkResult();
}

function checkResult() {
    let roundWon = false;
    let winCombo = [];

    for (let condition of winningConditions) {
        let [a, b, c] = condition;
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            roundWon = true;
            winCombo = condition;
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = `Player ${currentPlayer} Wins!`;
        scores[currentPlayer]++;
        updateScoreboard();
        highlightWinner(winCombo);
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        statusText.innerText = "Draw!";
        gameActive = false;
        return;
    }

    // Switch Player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Player ${currentPlayer}'s Turn`;
    document.getElementById('turn-dot').style.backgroundColor = 
        currentPlayer === "X" ? "#2962FF" : "#FF8000";
}

function highlightWinner(combo) {
    combo.forEach(index => cells[index].classList.add('winner'));
}

function updateScoreboard() {
    xScoreDisplay.innerText = scores.X;
    oScoreDisplay.innerText = scores.O;
}

function resetGame() {
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    moves = 0;
    moveDisplay.innerText = "0";
    statusText.innerText = "Player X's Turn";
    document.getElementById('turn-dot').style.backgroundColor = "#2962FF";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('winner');
        cell.removeAttribute('data-player');
    });
}

// Timer Logic
let seconds = 38; // Starting at 38 like image
setInterval(() => {
    if(gameActive) {
        seconds++;
        let mins = Math.floor(seconds / 60);
        let secs = seconds % 60;
        document.getElementById('timer').innerText = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
}, 1000);

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
document.getElementById('resetBtn').addEventListener('click', resetGame);