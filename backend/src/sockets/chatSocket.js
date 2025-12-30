const Message = require("../models/Message");
const shortenUrl = require("../controllers/urlController");

const onlineUsers = new Map();
const messageRateStore = new Map();

const MESSAGE_LIMIT = 20;
const WINDOW_MS = 60 * 1000;
const urlRegex = /(https?:\/\/[^\s]+)/g;

module.exports = (io) => {
  io.on("connection", (socket) => {
    socket.on("user_online", (userId) => {
      onlineUsers.set(userId, socket.id);
      io.emit("online_users", [...onlineUsers.keys()]);
    });

    // Typing start
socket.on("typing", ({ senderId, receiverId }) => {
  const receiverSocketId = onlineUsers.get(receiverId);
  if (receiverSocketId) {
    io.to(receiverSocketId).emit("typing", { senderId });
  }
});

// Typing stop
socket.on("stop_typing", ({ senderId, receiverId }) => {
  const receiverSocketId = onlineUsers.get(receiverId);
  if (receiverSocketId) {
    io.to(receiverSocketId).emit("stop_typing", { senderId });
  }
});

    socket.on("send_message", async ({ senderId, receiverId, content }) => {
      const now = Date.now();
      const timestamps = messageRateStore.get(senderId) || [];

      const recent = timestamps.filter((t) => now - t < WINDOW_MS);
      if (recent.length >= MESSAGE_LIMIT) {
        return socket.emit("rate_limit_error", {
          error: "Too many messages",
        });
      }

      recent.push(now);
      messageRateStore.set(senderId, recent);

      const urls = content.match(urlRegex);
      if (urls) {
        for (let url of urls) {
          const short = await shortenUrl(url, senderId);
          content = content.replace(
            url,
            `http://localhost:5000/u/${short.shortCode}`
          );
        }
      }

      const msg = await Message.create({ senderId, receiverId, content });

      const receiverSocket = onlineUsers.get(receiverId);
      if (receiverSocket) {
        io.to(receiverSocket).emit("receive_message", msg);
      }

      socket.emit("receive_message", msg);
    });

    socket.on("disconnect", () => {
      for (let [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) onlineUsers.delete(userId);
      }
      io.emit("online_users", [...onlineUsers.keys()]);
    });
  });

  
};
