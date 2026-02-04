import TicTacToe from "./components/TicTacToe";
import OpenGames from "./components/OpenGames";
import { useState, useEffect } from "react";
import { Amplify } from "aws-amplify";
import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { fetchAuthSession } from "aws-amplify/auth";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";

Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: "eu-north-1_4fotrVotm",
            userPoolClientId: "440utcu7gjju3m4bbk4elk6vnb"
        }
    }
});




async function loadAccessToken() {
    try {
        const session = await fetchAuthSession();
        const token = session.tokens.accessToken.toString();
        return token;
    } catch (err) {
        console.error("Failed to fetch the token", err);
    }
}

function App({ signOut, user }) {
    const [socket, setSocket] = useState(null);
    // connecting, connected, disconnected
    const [socketState, setSocketState] = useState("connecting");

    useEffect(() => {
        loadAccessToken().then((accessToken) => {
            const newSocket = new WebSocket("wss://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production?Authorizer=" + accessToken);

            newSocket.addEventListener("open", () => {
                setSocketState("connected");
                setSocket(newSocket);
            });

            newSocket.addEventListener("close", () => {
                setSocketState("disconnected");
            });
        });

        return () => {
            if (socket) {
                socket.close();
            }
        };
    }, []);

    const reconnect = () => {
        loadAccessToken().then((accessToken) => {
            const newSocket = new WebSocket("wss://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production?Authorizer=" + accessToken);

            newSocket.addEventListener("open", () => {
                setSocketState("connected");
                setSocket(newSocket);
            });

            newSocket.addEventListener("close", () => {
                setSocketState("disconnected");
            });
        });
    }

    const testDisconnect = () => {
        socket.close();
    }

    return (
        <>
            <div style={{ textAlign: "center" }}>
                Welcome { user.username }
                <Button onClick={signOut}>Sign out</Button>
            </div>

                
            {socketState === "connected" &&
            <>
                <Button onClick={testDisconnect}>test disconnect</Button>
                <Container fluid>
                    <Row>
                        <Col lg="2" style={{ backgroundColor: "#c2c6cc"}}>
                            <OpenGames socket={socket} username={user.username} />
                        </Col>
                        <Col lg="8" style={{ backgroundColor: "gray" }}>
                            <Row>
                                <Col lg="6"><TicTacToe socket={socket} /></Col>
                                <Col lg="6"><TicTacToe socket={socket} /></Col>
                                <Col lg="6"><TicTacToe socket={socket} /></Col>
                            </Row>
                        </Col>
                        <Col lg="2" style={{ backgroundColor: "#c2c6cc"}}>
                            User stats
                            <br/>
                            ------------
                            <br/>
                            Leaderboard
                        </Col>
                    </Row>
                </Container>
            </>
            }
            {socketState === "disconnected" &&
                <Button onClick={reconnect}>You are disconnected. Please, click here to reconnect</Button>
            }
            {socketState === "connecting" &&
                <h1>Connecting...</h1>
            }
        </>
    );
}

export default withAuthenticator(App, {
    signUpAttributes: ["email"]
});



