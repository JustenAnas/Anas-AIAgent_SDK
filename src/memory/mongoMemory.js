import { Session } from "./sessionModel.js";


export class MongoMemory {


  constructor() {

    this.db = Session;

  }



  async createSession(sessionId, instruction) {


    return await this.db.create({

      sessionId,

      messages:[
        {
          role:"system",
          content:instruction
        }
      ]

    });

  }




  async addMessage(sessionId,message){


    const cleanMessage = {
      role: message.role
    };



    // keep content only if it exists
    if(
      message.content !== undefined &&
      message.content !== null
    ){

      cleanMessage.content = message.content;

    }



    // keep valid tool calls only
    if(
      Array.isArray(message.tool_calls) &&
      message.tool_calls.length > 0
    ){

      cleanMessage.tool_calls =
        message.tool_calls;

    }



    // tool response id
    if(message.tool_call_id){

      cleanMessage.tool_call_id =
        message.tool_call_id;

    }



    await this.db.findOneAndUpdate(

      {
        sessionId
      },

      {
        $push:{
          messages:cleanMessage
        }
      }

    );

  }




  async getMessages(sessionId){


    const session = await this.db
      .findOne({
        sessionId
      })
      .lean();



    if(!session){
      return [];
    }



    return session.messages.map(message=>{


      const clean = {

        role:message.role

      };



      if(
        message.content !== undefined &&
        message.content !== null
      ){

        clean.content = message.content;

      }



      if(
        Array.isArray(message.tool_calls) &&
        message.tool_calls.length > 0
      ){

        clean.tool_calls =
          message.tool_calls;

      }



      if(message.tool_call_id){

        clean.tool_call_id =
          message.tool_call_id;

      }



      return clean;

    });


  }


}