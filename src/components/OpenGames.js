import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";

const OpenGames = (props) => {
    const [openGames, setOpenGames] = useState([]);

    const handleServerMessage = (event) => {
        const message = JSON.parse(event["data"]);
        if (message.event_name === "new_game") {
            setOpenGames(currentGames => [...currentGames, message.data])
        }
    }

    const createGame = () => {
        props.socket.send(JSON.stringify({"action": "create_game"}));
    }

    useEffect(() => {
        if (props.socket) {
            props.socket.addEventListener("message", handleServerMessage);
        }

        return () => {
            if (props.socket) {
                props.socket.removeEventListener("message", handleServerMessage);
            }
        }
    }, [props.socket]);

    return (
        <>
            <Button onClick={createGame}>Create new game</Button>
            <br/>
            List all open games:
            <br/>
            {JSON.stringify(openGames)}
        </>
    )
}

export default OpenGames;
