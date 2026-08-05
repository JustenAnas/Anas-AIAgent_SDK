export class MemoryManager {

  constructor() {
    this.sessions = new Map();
  }


  createSession(id, instruction) {

    this.sessions.set(id, [
      {
        role: "system",
        content: instruction,
      },
    ]);

  }


  getMessages(id) {

    return this.sessions.get(id);

  }


  addMessage(id, message) {

    this.sessions.get(id).push(message);

  }


  deleteSession(id) {

    this.sessions.delete(id);

  }

}