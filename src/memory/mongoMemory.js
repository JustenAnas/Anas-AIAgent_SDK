import { Session } from "./sessionModel.js";

export class MongoMemory {

  constructor() {
    this.db = Session;
  }


  async createSession(sessionId, instruction) {

    return await this.db.create({
      sessionId,

      messages: [
        {
          role: "system",
          content: instruction,
        },
      ],
    });

  }



  async addMessage(sessionId, message) {

    const cleanMessage = {
      role: message.role,
    };


    // Save content only if it is valid
    if (
      message.content !== undefined &&
      message.content !== null &&
      message.content !== ""
    ) {
      cleanMessage.content = message.content;
    }


    // Save tool calls only if they exist
    if (
      Array.isArray(message.tool_calls) &&
      message.tool_calls.length > 0
    ) {
      cleanMessage.tool_calls = message.tool_calls;
    }


    // Save tool call id for tool messages
    if (message.tool_call_id) {
      cleanMessage.tool_call_id = message.tool_call_id;
    }



    await this.db.findOneAndUpdate(
      {
        sessionId,
      },
      {
        $push: {
          messages: cleanMessage,
        },
      }
    );

  }



  async getMessages(sessionId) {

    const session = await this.db
      .findOne({
        sessionId,
      })
      .lean();


    if (!session) {
      return [];
    }


    return session.messages.map(message => {

      const cleanMessage = {
        role: message.role,
      };


      if (
        message.content !== undefined &&
        message.content !== null &&
        message.content !== ""
      ) {
        cleanMessage.content = message.content;
      }


      if (
        Array.isArray(message.tool_calls) &&
        message.tool_calls.length > 0
      ) {
        cleanMessage.tool_calls = message.tool_calls;
      }


      if (message.tool_call_id) {
        cleanMessage.tool_call_id = message.tool_call_id;
      }


      return cleanMessage;

    });

  }

}