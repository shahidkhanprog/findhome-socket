export const registerTypingHandlers = ({ socket, io, presence }) => {
  socket.on("typing", ({ chatId, receiverId } = {}) => {
    if (!chatId || !receiverId || !socket.userId) return;

    for (const receiverSocketId of presence.getSocketIds(receiverId)) {
      io.to(receiverSocketId).emit("typing", {
        chatId,
        userId: socket.userId,
      });
    }
  });

  socket.on("stopTyping", ({ chatId, receiverId } = {}) => {
    if (!chatId || !receiverId || !socket.userId) return;

    for (const receiverSocketId of presence.getSocketIds(receiverId)) {
      io.to(receiverSocketId).emit("stopTyping", {
        chatId,
        userId: socket.userId,
      });
    }
  });
};
