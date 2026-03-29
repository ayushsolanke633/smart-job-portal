import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext";

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (user) {
      // Connect to socket server
      const newSocket = io("http://localhost:5000", {
        transports: ["websocket"],
      });

      newSocket.on("connect", () => {
        console.log("Socket connected!");
        // Join with user ID
        newSocket.emit("join", user._id);
      });

      // Track online users
      newSocket.on("onlineUsers", (users) => {
        setOnlineUsers(users);
      });

      setSocket(newSocket);

      return () => newSocket.close();
    } else {
      if (socket) {
        socket.close();
        setSocket(null);
      }
    }
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);