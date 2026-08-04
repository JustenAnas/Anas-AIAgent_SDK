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
    const response = await this.model.generate(
      input,
      this.tools.map((tool) => tool.toOpenAITool()),
    );

   if (!response.tool_calls) {
  console.log(response.content);
  return;
}

const toolCall = response.tool_calls[0];

    const tool = this.tools.find(
      (tool) => tool.name === toolCall.function.name,
    );

    const args = JSON.parse(toolCall.function.arguments);

    const result = tool.execute(args);

    console.log("Tool used:", tool.name);
    console.log("Result:", result);
  }
}
