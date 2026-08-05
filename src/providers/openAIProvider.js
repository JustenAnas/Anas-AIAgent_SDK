import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


export class OpenAIProvider {

  async generate(messages, tools = []) {

    const response = await client.chat.completions.create({

      model: "gpt-4.1",

      messages,

      tools,

    });


    return response.choices[0].message;

  }


  async generateStream(messages, tools = []) {

    const stream = await client.chat.completions.create({

      model: "gpt-4.1",

      messages,

      tools,

      stream: true,

    });


    return stream;

  }

}