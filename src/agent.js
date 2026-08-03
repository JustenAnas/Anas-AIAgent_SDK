//  export class AgentBuilder{

//  }

export class Agent {
  constructor(option) {
    this.name = option.name;
    this.instruction = option.instruction;
    this.model = option.model;
    this.tools = option.tools || [];
  }

  async run(input) {
    const tool = this.tools[0];

    const result = tool.execute({
      a: 10,
      b: 20,
    });

    console.log("Tool result:", result);
    // const response = await this.model.generate(input);
    //  console.log(response);
  }
}
