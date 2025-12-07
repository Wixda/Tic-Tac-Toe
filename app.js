// The logic that deals with the gameboard is written in this module
const Gameboard = (function () {
    const gameboard = [
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ];

    // This function input the value on the targetted cells
    const fillSquare = (row, column, value) => {
        if (gameboard[row][column] === null){
            gameboard[row][column] = value;
        }
    }

    // The next function emptys the gameboard
    const emptyBoard = () => {
        for (let row = 0; row < gameboard.length; row++) {
            for (let column = 0; column < gameboard[row].length; column++) {
                gameboard[row][column] = null;
            }
        }
    }

    return {gameboard, fillSquare, emptyBoard};
})();

