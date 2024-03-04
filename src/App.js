import { useState } from "react";

function App() {
    const [squares, setSquares] = useState(Array(9).fill(" "));
    const [xIsNext, setXIsNext] = useState(true);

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
        setXIsNext((currentXIsNext) => {
            setSquares((currentSquares) => {
                const newSquares = [...currentSquares];
                newSquares[move] = xIsNext ? "X" : "O";
                return newSquares;
            });
            return !currentXIsNext;
        });
    }

    return (
        <div style={{ backgroundColor: "gray" }}>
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
