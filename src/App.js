import TicTacToe from "./components/TicTacToe";
import { useState, useEffect } from "react";
import { Amplify } from "aws-amplify";
import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { fetchAuthSession } from "aws-amplify/auth";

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
                <button onClick={signOut}>Sign out</button>
            </div>

                
            {socketState === "connected" &&
                <div>
                    <TicTacToe socket={socket} />
                    <button onClick={testDisconnect}>test disconnect</button>
                </div>
            }
            {socketState === "disconnected" &&
                <button onClick={reconnect}>You are disconnected. Please, click here to reconnect</button>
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



