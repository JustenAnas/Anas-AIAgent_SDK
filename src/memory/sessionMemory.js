export class SessionMemory {
  constructor() {
    this.sessions = new Map();
  }

  createSession(sessionId, instruction) {
    this.sessions.set(sessionId, [
      {
        role: "system",
        content: instruction,
      },
    ]);
  }

  getMessages(sessionId) {
    return this.sessions.get(sessionId);
  }

  addMessage(sessionId, message) {
    const messages = this.sessions.get(sessionId);

    if (!messages) {
      throw new Error("Session not found");
    }

    messages.push(message);
  }

  deleteSession(sessionId) {
    this.sessions.delete(sessionId);
  }
}