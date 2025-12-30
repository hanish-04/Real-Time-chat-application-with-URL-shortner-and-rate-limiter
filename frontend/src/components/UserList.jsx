import { useEffect, useState } from "react";
import { getUsers } from "../api/users";

export default function UserList({
  socket,
  selectedUser,
  onSelect,
  logout,
  username,
}) {
  const [users, setUsers] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    getUsers().then((res) => setUsers(res.data));
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on("online_users", setOnlineUsers);
  }, [socket]);

  return (
    <div className="w-1/4 bg-gray-100 flex flex-col border-r border-gray-200">
      {/* App Name */}
      <div className="p-4">
        <h1 className="text-3xl font-bold text-center">
          ChatApp
        </h1>
      </div>

      {/* Horizontal Divider */}
      <div className="border-t border-gray-200 ml-9" />

      {/* CHAT AREA */}
      <div className="flex-1 relative overflow-y-auto">
        {/* Vertical Divider (slightly moved right) */}
        <div className="absolute left-9 top-0 bottom-0 w-px bg-gray-300" />

        {/* Welcome (EXACTLY CENTERED) */}
        <div className="pt-4 text-sm text-gray-500 text-center">
          Welcome,{" "}
          <span className="text-gray-800 font-medium">
            {username.charAt(0).toUpperCase() + username.slice(1)}
          </span>
        </div>

        {/* Chats label (right of divider) */}
        <div className="pl-14 pt-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
          Chats
        </div>

        

        {/* Users */}
        <div>
          {users.map((u) => {
            const isSelected = selectedUser?._id === u._id;

            return (
              <div
                key={u._id}
                onClick={() => onSelect(u)}
                className={`flex items-center px-4 py-3 cursor-pointer transition
                  border-l-4
                  ${
                    isSelected
                      ? "bg-white border-blue-500"
                      : "border-transparent hover:bg-gray-200"
                  }`}
              >
                {/* Online / Offline Indicator (MORE LEFT, CLEAR GAP) */}
                <div className="w-3 flex justify-center mr-2 -ml-1">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      onlineUsers.includes(u._id)
                        ? "bg-green-500"
                        : "bg-gray-400"
                    }`}
                  />
                </div>

                {/* Username */}
                <span className="ml-4 font-medium">
                  {u.username.charAt(0).toUpperCase() +
                    u.username.slice(1)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
