import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";

const OpenGames = (props) => {
    const [openGames, setOpenGames] = useState([]);

    const handleServerMessage = (event) => {
        const message = JSON.parse(event["data"]);
        if (message.event_name === "new_game") {
            setOpenGames(currentGames => [...currentGames, message.data])
        } else if (message.event_name === "open_games") {
            setOpenGames(message.data);
        }
    }

    const createGame = () => {
        props.socket.send(JSON.stringify({"action": "create_game"}));
    }

    const joinGame = (gameId, gameCreator) => {
        props.socket.send(JSON.stringify({
            "action": "join_game",
            "game_id": gameId,
            "game_creator": gameCreator
        }));
    }

    useEffect(() => {
        if (props.socket) {
            props.socket.addEventListener("message", handleServerMessage);
            props.socket.send(JSON.stringify({"action": "get_open_games"}));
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
            {openGames.map((game) => {
                return (
                    <div key={game["game_id"]} style={{ marginBotom: "5px" }}>
                        {game["game_creator"]}
                        {game["game_creator"] !== props.username &&
                            <Button onClick={ () => joinGame(game["game_id"], game["game_creator"]) }>
                                Join game
                            </Button>
                        }
                    </div>
                )
            })}
        </>
    )
}

export default OpenGames;
