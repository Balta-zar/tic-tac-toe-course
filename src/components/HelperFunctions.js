const isSquareOcuppied = (squares, move) => {
    return squares[move] !== " ";
}

const calculateWinner = (squares) => {
    const winningPositions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const winningPosition of winningPositions) {
        const [a, b, c] = winningPosition;
        if (squares[a] !== " " && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    if (!squares.includes(" ")) {
        return "draw";
    }
    return null;
}

const isMoveValid = (squares, move) => {
    if (isSquareOcuppied(squares, move)) { return false; }
    if (calculateWinner(squares, move)) { return false; }
    return true;
}

export { calculateWinner, isMoveValid }
