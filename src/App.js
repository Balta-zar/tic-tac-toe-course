import TicTacToe from "./components/TicTacToe";
import { useState, useEffect } from "react";
import { Amplify } from "aws-amplify";
import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: "eu-north-1_eeln00bBd",
            userPoolClientId: "52ta5begrr1ve3t7tlr5lfg3i0"
        }
    }
});

function App({ signOut, user }) {
    const [socket, setSocket] = useState(null);
    // connecting, connected, disconnected
    const [socketState, setSocketState] = useState("connecting");

    useEffect(() => {
        const newSocket = new WebSocket("wss://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production?Authorizer=something_secret");

        newSocket.addEventListener("open", () => {
            setSocketState("connected");
            setSocket(newSocket);
        });

        newSocket.addEventListener("close", () => {
            setSocketState("disconnected");
        });

        return () => {
            if (socket) {
                socket.close();
            }
        };
    }, []);

    const reconnect = () => {
        const newSocket = new WebSocket("wss://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production?Authorizer=something_secret");

        newSocket.addEventListener("open", () => {
            setSocketState("connected");
            setSocket(newSocket);
        });

        newSocket.addEventListener("close", () => {
            setSocketState("disconnected");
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



