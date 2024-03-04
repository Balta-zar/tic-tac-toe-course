import { useState } from "react";
import Board from "./Board";
import { calculateWinner, isMoveValid } from "./HelperFunctions";

const TicTacToe = (props) => {
    const [squares, setSquares] = useState(Array(9).fill(" "));
    const [xIsNext, setXIsNext] = useState(true);
    const [winner, setWinner] = useState("");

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
            <Board squares={squares} handleClick={(move) => handleClick(move)} />
        </div>
    )
}

export default TicTacToe;
