import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


export class OpenAIProvider{
    async generate(input,tools=[]){
         const response = await client.responses.create({
            model: "gpt-4.1",
            input:input,

         })
         return response.output_text;
    }
}