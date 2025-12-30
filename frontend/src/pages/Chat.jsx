import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";

export default function Chat() {
  const token = localStorage.getItem("token");
  const user = jwtDecode(token);
  const navigate = useNavigate();

  const [socket, setSocket] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const s = io("http://localhost:5000", {
      transports: ["websocket"],
    });

    s.emit("user_online", user.id);
    setSocket(s);

    return () => s.disconnect();
  }, [user.id]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="h-screen flex bg-white text-gray-900">
      <UserList
        socket={socket}
        selectedUser={selectedUser}
        onSelect={setSelectedUser}
        logout={logout}
        username={user.username}
      />

      <ChatWindow
        socket={socket}
        selectedUser={selectedUser}
        myId={user.id}
      />
    </div>
  );
}
