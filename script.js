const board = document.getElementById('board');
const status_turn = document.getElementById('status');
let cells = [];
let currPlayer = "X";
let gameOver = false;
let winningCells = [];

function createNewBoard(){
    board.innerHTML = "";      
    cells = [];               
    currPlayer = "X";
    gameOver = false;
    winningCells = [];

    checkTurn();

    for (let i = 0; i < 9; i++){
        let cell = document.createElement('div');
        cell.classList.add('cell');
        cell.id = i;
        cell.addEventListener('click', () => handleClick(i));
        board.appendChild(cell);
        cells.push(cell);
    }
}

function checkTurn() {
    status_turn.textContent = "Giliran : " + currPlayer;
}

function handleClick(i) {
    if (cells[i].textContent === "" && !gameOver){
        cells[i].textContent = currPlayer;

        const winPattern = checkWinner(currPlayer);

        if (winPattern) {
            gameOver = true;
            highlightWin(winPattern);
            alert(currPlayer + " MENANG!");
            return;
        }

        if (cells.every(c => c.textContent !== "")) {
            gameOver = true;
            alert("SERII!");
            return;
        }

        currPlayer = currPlayer === "X" ? "O" : "X";
        checkTurn();
    }
}

function checkWinner(player){
    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    for (let pattern of winPatterns){
        if (pattern.every(index => cells[index].textContent === player)){
            return pattern;   
        }
    }
    return null;
}

function highlightWin(pattern){
    pattern.forEach(i => {
        cells[i].classList.add("win");
    });
}

function resetGame(){
    createNewBoard();
}

createNewBoard();
