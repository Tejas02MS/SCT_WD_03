let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameMode = '';
let gameOver = false;

const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const boardDiv = document.getElementById('game-board');
const modeSelection = document.getElementById('mode-selection');

function startGame(mode) {
    gameMode = mode;
    boardDiv.classList.remove('hidden');
    document.getElementById('reset-btn').classList.remove('hidden');
    modeSelection.classList.add('hidden');
    message.textContent = `Current Player: ${currentPlayer}`;
    cells.forEach(cell => cell.addEventListener('click', handleClick));
}

function handleClick(e) {
    const index = e.target.dataset.index;
    if (board[index] !== '' || gameOver) return;
    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    
    if (checkWinner(currentPlayer)) {
        message.textContent = `${currentPlayer} Wins!`;
        gameOver = true;
        return;
    }

    if (!board.includes('')) {
        message.textContent = "It's a Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    message.textContent = `Current Player: ${currentPlayer}`;

    if (gameMode === 'pvc' && currentPlayer === 'O' && !gameOver) {
        computerMove();
    }
}

function computerMove() {
    let emptyIndices = board.map((val, i) => val === '' ? i : null).filter(val => val !== null);
    let randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    board[randomIndex] = currentPlayer;
    cells[randomIndex].textContent = currentPlayer;

    if (checkWinner(currentPlayer)) {
        message.textContent = `${currentPlayer} Wins!`;
        gameOver = true;
        return;
    }

    if (!board.includes('')) {
        message.textContent = "It's a Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = 'X';
    message.textContent = `Current Player: ${currentPlayer}`;
}

function checkWinner(player) {
    const winConditions = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return winConditions.some(condition => 
        condition.every(index => board[index] === player)
    );
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameOver = false;
    cells.forEach(cell => cell.textContent = '');
    message.textContent = `Current Player: ${currentPlayer}`;
    modeSelection.classList.remove('hidden');
    boardDiv.classList.add('hidden');
    document.getElementById('reset-btn').classList.add('hidden');
}
