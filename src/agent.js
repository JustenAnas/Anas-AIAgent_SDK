import { MongoMemory } from "./memory/mongoMemory.js";
import { AgentRunner } from "./runner/agentRunner.js";

export class Agent {

  constructor(option) {
    this.name = option.name;
    this.instruction = option.instruction;
    this.model = option.model;
    this.tools = option.tools || [];
    this.memory = new MongoMemory();

    this.runner = new AgentRunner(this);
  }


  async run(input,sessionId){

    return await this.runner.run(
      input,
      sessionId
    );

  }

  stream(input, sessionId) {
  return  this.runner.stream(input, sessionId);
}

}