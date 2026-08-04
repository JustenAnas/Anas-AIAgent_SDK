import { OpenAIProvider } from "./src/providers/openAIProvider.js";
import { Agent } from "./src/agent.js";
import { Tool } from "./src/tools/tool.js";
import { z } from "zod";
import { AgentBuilder } from "./src/agentBuilder.js";
import { WeatherTool } from "./src/tools/weatherTool.js";

const model = new OpenAIProvider();

const toolCalculator = new Tool({
  name: "Anas_Calculator",

  description:
    "This is a calculator tool for performing basic mathematical operations.",

  schema: z.object({
    a: z.number(),
    b: z.number(),
    operation: z.string(),
  }),

  execute: ({ a, b, operation }) => {
    switch (operation) {
      case "add":
        return a + b;

      case "subtract":
        return a - b;

      case "multiply":
        return a * b;

      case "divide":
        return a / b;

      default:
        return "Invalid operation.Please cheack again.";
    }
  },
});

const builder = new AgentBuilder();

builder
  .setName("ANAS_AGENT")
  .setInstruction("You are a helpful AI assistant.who are sweet and optimistic in nature.")
  .setModel("gpt-4.1")
  .setTool(toolCalculator)
  .setTool(WeatherTool);

console.log(builder);

const agent = new AgentBuilder()
  .setName("ANAS_AGENT")
  .setInstruction("You are a helpful assistant.Use tools whenever needed.")
  .setModel(model)
  .setTool(toolCalculator)
  .setTool(WeatherTool)
  .build();
 
await agent.run("What is 60 plus 7?");
await agent.run("What is the weather in Kanpur?");