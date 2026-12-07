import { Server } from "socket.io";
import { env } from "../config/env.js";
import { PresenceService } from "./services/presence.service.js";
import { registerConnectionHandlers } from "./handlers/connection.handler.js";

let ioInstance;

export const initializeSocket = (httpServer) => {
  if (ioInstance) return ioInstance;

  const io = new Server(httpServer, {
    cors: {
      origin: env.clientOrigins,
      credentials: true,
    },
  });

  const presence = new PresenceService();

  io.on("connection", (socket) => {
    registerConnectionHandlers({ io, socket, presence });
  });

  ioInstance = io;
  return io;
};

export const getIO = () => {
  if (!ioInstance) {
    throw new Error("Socket.IO has not been initialized. Call initializeSocket first.");
  }
  return ioInstance;
};
