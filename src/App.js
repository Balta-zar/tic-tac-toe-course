import { useState } from "react";

function App() {
    const [squares, setSquares] = useState(Array(9).fill(" "));
    const [xIsNext, setXIsNext] = useState(true);
    const [winner, setWinner] = useState("");

    const isSquareOcuppied = (squares, move) => {
        return squares[move] !== " ";
    }

    const winnerStyle = {
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold",
        color: winner === "X" ? "blue" : "orange",
        margin: "10px 0",
        textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
        backgroundColor: "white",
    };

    const tieStyle = {
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold",
        color: "black",
        margin: "10px 0",
        backgroundColor: "white",
    };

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

    const boardStyle = {
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        maxWidth: "300px",
        gap: "5px",
        backgroundColor: "white",
        borderRadius: "10px",
        padding: "10px",
    }

    const squareStyle = {
        border: "1px solid black",
        minWidth: "90px",
        minHeight: "90px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "50px",
        cursor: "pointer",
        backgroundColor: "lightgray",
        transition: "background-color 0.3s",
    }

    const xColor = "blue";
    const oColor = "orange";

    const handleSquareHover = (event) => {
        event.target.style.backgroundColor = "gray";
    };

    const handleSquareLeave = (event) => {
        event.target.style.backgroundColor = "lightgray";
    };

    const handleClick = (move) => {
        if (!isMoveValid(squares, move)) { return; }

        setXIsNext((currentXIsNext) => {
            setSquares((currentSquares) => {
                const newSquares = [...currentSquares];
                newSquares[move] = xIsNext ? "X" : "O";
                const winner = calculateWinner(newSquares);
                if (winner) {
                    setWinner(winner);
                }
                return newSquares;
            });
            return !currentXIsNext;
        });
    }

    return (
        <div style={{ backgroundColor: "gray" }}>
            {(winner === "O" || winner === "X") && (
                <div style={winnerStyle}>Winner is {winner}</div>
            )}
            {winner === "draw" && (
                <div style={tieStyle}>It is a tie</div>
            )}
            <div style={boardStyle}>
                {squares.map((value, index) => {
                    return (
                        <div key={index}
                            style={{ ...squareStyle, color: squares[index] === "X" ? xColor : oColor }}
                            onMouseEnter={handleSquareHover}
                            onMouseLeave={handleSquareLeave}
                            onClick={() => handleClick(index)}>{value}</div>
                    )
                })}
            </div>
        </div>
    );
}

export default App;
