import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export class OpenAIProvider {
  async generate(input, tools = []) {

    const response = await client.chat.completions.create({
      model: "gpt-4.1",
      messages: [
      {
        role: "user",
        content: input
      }
    ],
     tools,
    });
     
     return response.choices[0].message;
  }
}
