const gridContainer = document.querySelector('#grid-container');
const restartBtn = document.querySelector('#restart-btn');
const playerXScore = document.querySelector('#playerX');
const playerOScore = document.querySelector('#playerO');

// The logic that deals with the gameboard is written in this module
const Gameboard = (function () {
    const gameboard = [
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ];

    // The next function emptys the gameboard
    const emptyBoard = () => {
        for (let row = 0; row < gameboard.length; row++) {
            for (let column = 0; column < gameboard[row].length; column++) {
                gameboard[row][column] = null;
            }    
        }    
    }    
    
    // The next function checks if gameboard has been filled
    const isGameboardFull = () => {
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                
                if (gameboard[row][col] === null) {
                    return false;
                }    
        }        
    }    
        return true; // All elements checked and none were null so it returns true
    } 
    
    // The next function checks the eight possible winning lines
    const checkIfPlayerWins = (playerSign) => {
        // 1. Check rows 
        for (let row = 0; row < 3; row++) {
            if (gameboard[row][0] === playerSign && gameboard[row][1] ===  playerSign && gameboard[row][2] === playerSign) {
                return true
            }
        }

        // 2. Check Columns
        for (let column = 0; column < 3; column++) {
            if (gameboard[0][column] === playerSign && gameboard[1][column] === playerSign && gameboard[2][column] === playerSign) {
                return true;
            }
        }

        // 3. Check Main Diagonal (Top-Left to Bottom-Right)
        if (gameboard[0][0] === playerSign && gameboard[1][1] === playerSign && gameboard[2][2] === playerSign) {
            return true;
        }

        // 4. Check Anti-Diagonal (Top-Right to Bottom-Left)
        if (gameboard[0][2] === playerSign && gameboard[1][1] === playerSign && gameboard[2][0] === playerSign) {
            return true;
        }

        return false;
    }

    // This function input the value on the targetted cells
    const fillSquare = (row, column, value) => {
        if (gameboard[row][column] === null){
            gameboard[row][column] = value;
        }
    }        

    return {gameboard, fillSquare, emptyBoard, checkIfPlayerWins, isGameboardFull};
})();

function Player (playerSign) {
    let score = 0;

    function increaseScore() {
        return this.score + 1 // This line of code needs my attention because the score is not increasing whenever a player wins a game
    }
    //Every time the play function is ran: one of the cells of the board should be filled and it should check if a player is winning
    const play = (row, column) => {
        Gameboard.fillSquare(row, column, playerSign)

        // This next if statement checks if any player is winning everytime the play function is called
        if(Gameboard.checkIfPlayerWins(playerSign)) {
            score = increaseScore(); //This line of code needs my attention too
            Gameboard.emptyBoard();
            console.log(`Player ${playerSign} wins the match`);
        }

        if (Gameboard.isGameboardFull()) {
            Gameboard.emptyBoard();
            console.log("gameover")
        } else {
            console.log("Game is still on")
        }
    
    }; 

    return {score, play,}
};

const player1 = Player("X");
const player2 = Player("O");

// This module controls the flow of the Game
const Game = (function () {
    let lastPlayer = null;

    // This function switches the player that is playing each time the play function is called
    const play = (row, column) => {
        if(lastPlayer === null || lastPlayer === player2) {
            player1.play(row, column);
            lastPlayer = player1;
        } else {
            player2.play(row, column);
            lastPlayer = player2;
        }}

    const restart = () => {
        lastPlayer = null;
    }
    

    return { play, restart};  
})();

// The next module handles the dom logic

const Dom = (function () {
    
    renderGrid = () => {
        gridContainer.innerHTML = '';

        // Iterate over each row
        for (let row = 0; row < 3; row++) {
            // Iterate over each column in the current row
            for (let column = 0; column < 3; column++) {

                // Assign the value in a cell to a variable
                const cellValue = Gameboard.gameboard[row][column];

                const cellElement = document.createElement('div');
                cellElement.classList.add('grid-cells');

                cellElement.textContent = cellValue;

                // This ensures that when the cellelement are clicked, they are played on the appropriate row and column
                cellElement.addEventListener('click', function () {

                    // play the game and re-render the grid if the square has not been clicked before
                    if (this.textContent ==="") {
                         Game.play(row, column);
                         renderGrid();
                    }
                })

                gridContainer.appendChild(cellElement);
            }
        }

        playerXScore.textContent = player1.score;
        playerOScore.textContent = player2.score;

    }

    return {renderGrid}
})();

Dom.renderGrid();


restartBtn.addEventListener('click', function() {
    Gameboard.emptyBoard();
    Game.restart();
    Dom.renderGrid();
})