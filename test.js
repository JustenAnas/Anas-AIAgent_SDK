import { OpenAIProvider } from "./src/providers/openAIProvider.js";
import { Agent } from "./src/agent.js";
import { Tool } from "./src/tools/tool.js";
import { z } from "zod";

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

const agent = new Agent({
  name: "ANAS_AGENT",
  instruction: "You are a helpful assistant,for AI and coding related tasks.",
  model,
  tools: [toolCalculator],
});

// console.log(agent.tools);
await agent.run("What is 10 plus 20?");
// await agent.run("Hello");
// console.log(toolCalculator.toOpenAITool());