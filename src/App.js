import TicTacToe from "./components/TicTacToe";
import { useState, useEffect } from "react";

function App() {
    const [socket, setSocket] = useState(null);
    // connecting, connected, disconnected
    const [socketState, setSocketState] = useState("connecting");

    useEffect(() => {
        const newSocket = new WebSocket("wss://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production/");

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
        const newSocket = new WebSocket("wss://li6fy1ipz4.execute-api.eu-north-1.amazonaws.com/production/");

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

export default App;
