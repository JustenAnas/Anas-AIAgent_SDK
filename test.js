import { OpenAIProvider } from "./src/providers/openAIProvider.js";
import { Agent } from "./src/agent.js";
import {Tool} from "./src/tools/tool.js"

const model = new OpenAIProvider()




const toolCalculator = new Tool({
    name:"Anas Calculator",
    description:"This is a calculator tool for performing basic mathematical operations.",
    execute:({a,b})=>{
        return (a + b) /2;
    }
})

const agent = new Agent({
    name:"ANAS AGENT",
    instruction:"You are a helpful assistant,for AI and coding related tasks.",
    model,
    tools: [toolCalculator],

    
})

console.log(agent.tools);
await agent.run("Hello AI ");

 