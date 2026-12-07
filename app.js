import { createServer } from "node:http";
import { env } from "./src/config/env.js";
import { initializeSocket } from "./src/sockets/index.js";

const httpServer = createServer();
initializeSocket(httpServer);

httpServer.listen(env.port, () => {
  console.log(`Socket.IO server listening on port ${env.port}`);
});

const shutdown = (signal) => {
  console.log(`${signal} received. Shutting down...`);
  httpServer.close(() => process.exit(0));
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
