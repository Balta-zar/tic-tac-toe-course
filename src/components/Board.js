const Board = (props) => {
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

    return (
        <div style={boardStyle}>
            {props.squares.map((value, index) => {
                return (
                    <div key={index}
                        style={{ ...squareStyle, color: props.squares[index] === "X" ? xColor : oColor }}
                        onMouseEnter={handleSquareHover}
                        onMouseLeave={handleSquareLeave}
                        onClick={() => props.handleClick(index)}>{value}</div>
                )
            })}
        </div>
    )
}

export default Board;
