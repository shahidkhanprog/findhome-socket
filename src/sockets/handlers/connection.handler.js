import { registerMessageHandlers } from "./message.handler.js";
import { registerTypingHandlers } from "./typing.handler.js";

export const registerConnectionHandlers = ({ io, socket, presence }) => {
  console.log("Client connected:", socket.id);

  socket.on("newUser", (user = {}) => {
    const { userId, username, avatar } = user;
    if (!userId) return;

    socket.userId = String(userId);
    presence.register({
      userId: socket.userId,
      socketId: socket.id,
      username,
      avatar,
    });

    console.log(`User registered: ${username ?? "Unknown"} (${socket.userId})`);
  });

  registerMessageHandlers({ socket, io, presence });
  registerTypingHandlers({ socket, io, presence });

  socket.on("disconnect", (reason) => {
    const userId = presence.removeSocket(socket.id);
    if (userId) {
      console.log(`User socket disconnected: ${userId} (${reason})`);
    }
  });
};
