import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import TicTacToe from "./TicTacToe";

const PlayingGames = (props) => {
    const [playingGames, setPlayingGames] = useState([]);

    const handleServerMessage = (event) => {
        const message = JSON.parse(event["data"]);
        if (message.event_name === "playing_games") {
            setPlayingGames(message.data);
        }
    }

    useEffect(() => {
        if (props.socket) {
            props.socket.addEventListener("message", handleServerMessage);
            props.socket.send(JSON.stringify({"action": "get_playing_games"}));
        }

        return () => {
            if (props.socket) {
                props.socket.removeEventListener("message", handleServerMessage);
            }
        }
    }, [props.socket]);

    return (
        <>
            <Row>
                {playingGames.map((game) => {
                    return (
                        <Col lg="6" key={game["game_id"]}>
                            <TicTacToe
                                game={game}
                                username={props.username}
                                socket={props.socket} />
                        </Col>
                    )
                })}
            </Row>
        </>
    )
}

export default PlayingGames;
