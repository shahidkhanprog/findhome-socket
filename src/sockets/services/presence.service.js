/**
 * Tracks every active socket for a user. A user is considered connected
 * while at least one of their sockets remains connected.
 */
export class PresenceService {
  constructor() {
    this.users = new Map();
    this.socketUsers = new Map();
  }

  register({ userId, socketId, username = null, avatar = null }) {
    if (!userId || !socketId) return null;

    const previousUserId = this.socketUsers.get(socketId);
    if (previousUserId && previousUserId !== userId) {
      this.removeSocket(socketId);
    }

    const existing = this.users.get(userId) ?? {
      username,
      avatar,
      socketIds: new Set(),
    };

    existing.username = username ?? existing.username;
    existing.avatar = avatar ?? existing.avatar;
    existing.socketIds.add(socketId);

    this.users.set(userId, existing);
    this.socketUsers.set(socketId, userId);
    return this.getUser(userId);
  }

  removeSocket(socketId) {
    const userId = this.socketUsers.get(socketId);
    if (!userId) return null;

    this.socketUsers.delete(socketId);
    const user = this.users.get(userId);
    if (!user) return userId;

    user.socketIds.delete(socketId);
    if (user.socketIds.size === 0) {
      this.users.delete(userId);
    }
    return userId;
  }

  getUser(userId) {
    const user = this.users.get(userId);
    if (!user) return null;

    return {
      userId,
      username: user.username,
      avatar: user.avatar,
      socketIds: [...user.socketIds],
    };
  }

  getSocketIds(userId) {
    return this.users.get(userId)
      ? [...this.users.get(userId).socketIds]
      : [];
  }

  hasUser(userId) {
    return this.users.has(userId);
  }
}
