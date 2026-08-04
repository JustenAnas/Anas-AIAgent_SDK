import { Agent } from "./agent.js";

export class AgentBuilder {
  constructor() {
    this.name = "";
    this.instruction = "";
    this.model = null;
    this.tools = [];
  }

   setName(name) {
    this.name = name;

    return this;
  }

  setInstruction(instruction) {
  this.instruction = instruction;

  return this;
}

  setModel(model){
    this.model = model;

    return this;
  }

  setTool(tool){
     this.tools.push(tool);

    return this;
  }


  build() {
  return new Agent({
    name: this.name,
    instruction: this.instruction,
    model: this.model,
    tools: this.tools,
  });
}

}


 