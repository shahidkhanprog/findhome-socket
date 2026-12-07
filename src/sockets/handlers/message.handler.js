export const registerMessageHandlers = ({ socket, io, presence }) => {
  socket.on("sendMessage", (payload = {}) => {
    const { chatId, message, receiverId } = payload;
    if (!chatId || !message || !receiverId || !socket.userId) return;

    const sender = presence.getUser(socket.userId);
    if (!sender) return;

    const enrichedMessage = {
      ...message,
      senderUsername: sender.username,
      senderAvatar: sender.avatar,
    };

    for (const receiverSocketId of presence.getSocketIds(receiverId)) {
      io.to(receiverSocketId).emit("receiveMessage", {
        chatId,
        message: enrichedMessage,
      });
    }
  });
};
