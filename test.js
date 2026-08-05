import { OpenAIProvider } from "./src/providers/openAIProvider.js";
import { Agent } from "./src/agent.js";
import { AgentBuilder } from "./src/agentBuilder.js";
import { WeatherTool } from "./src/tools/weatherTool.js";
import { toolCalculator } from "./src/tools/calculatorTool.js";

const model = new OpenAIProvider();


const builder = new AgentBuilder();

builder
  .setName("ANAS_AGENT")
  .setInstruction(
    "You are a helpful AI assistant.who are sweet and optimistic in nature.",
  )
  .setModel("gpt-4.1")
  .setTool(toolCalculator)
  .setTool(WeatherTool);

 

const agent = new AgentBuilder()
  .setName("ANAS_AGENT")
  .setInstruction("You are a helpful assistant.Use tools whenever needed.")
  .setModel(model)
  .setTool(toolCalculator)
  .setTool(WeatherTool)
  .build();


  const answer = await agent.run(
  "What is the weather in Kerala?",
  "anas-session-1"
);

console.log(answer);

// await agent.run("What is 60 plus 7?");
// await agent.run("What is the weather in Kanpur?");
