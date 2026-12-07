# Realtime Socket Service

A small Socket.IO service for real-time direct messaging and typing indicators.

## Requirements

- Node.js 18+
- npm

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The service listens on port `4000` by default.

## Environment

| Variable | Default | Description |
|---|---|---|
| `PORT` | `4000` | HTTP / Socket.IO server port |
| `CLIENT_ORIGINS` | `https://findhome-jet.vercel.app/` | Comma-separated allowed frontend origins |

## Structure

```text
realtime/
├── app.js
├── socket.js
├── package.json
├── .env.example
└── src/
    ├── config/
    │   └── env.js
    └── sockets/
        ├── index.js
        ├── handlers/
        │   ├── connection.handler.js
        │   ├── message.handler.js
        │   └── typing.handler.js
        └── services/
            └── presence.service.js
```

## Existing client event contract

The following event names and principal payloads are retained:

- `newUser`: `{ userId, username, avatar }`
- `sendMessage`: `{ chatId, message, receiverId }`
- `receiveMessage`: `{ chatId, message }`
- `typing`: `{ chatId, receiverId }`
- `stopTyping`: `{ chatId, receiverId }`

The server sends `typing` with `{ chatId, userId }`. It sends `stopTyping` with `{ chatId, userId }`; the additional `userId` is backward-compatible for clients that ignore unknown fields.

## Important security note

The current `newUser` event still trusts the supplied `userId`, matching the original implementation. Before production deployment, authenticate the Socket.IO handshake using a verified server-side token/session and derive the user ID from that identity. Do not treat a client-provided user ID as proof of identity.

Presence is held in memory. Multiple server instances require a shared presence/adapter strategy (for example, Redis) to route events across instances.
