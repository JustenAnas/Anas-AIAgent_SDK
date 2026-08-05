import mongoose from "mongoose";


const messageSchema = new mongoose.Schema({

  role: {
    type: String,
    required: true,
  },


  content: {
    type: String,
  },


  tool_calls: {
    type: Array,
    default: undefined,
  },


  tool_call_id: {
    type: String,
  }

});


const sessionSchema = new mongoose.Schema({

  sessionId: {
    type: String,
    required: true,
    unique: true,
  },


  messages: [
    messageSchema
  ]

});


export const Session = mongoose.model(
  "Session",
  sessionSchema
);