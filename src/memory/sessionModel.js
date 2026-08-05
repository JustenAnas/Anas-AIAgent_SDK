import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({

  sessionId:{
    type:String,
    required:true,
    unique:true,
  },

  messages:[
    {
      role:{
        type:String,
        required:true,
      },

      content:{
        type:String,
        default:"",
      },

      tool_call_id:{
        type:String,
      },

      tool_calls:{
        type:Array,
      }
    }
  ]

});


export const Session = mongoose.model(
  "Session",
  sessionSchema
);