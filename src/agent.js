
export class Agent {
  constructor(option) {
    this.name = option.name;
    this.instruction = option.instruction;
    this.model = option.model;
    this.tools = option.tools || [];
    this.messages = [
  {
    role: "system",
    content: this.instruction,
  },
];
  }

  async run(input) {
  this.messages.push({
  role: "user",
  content: input,
});

const response = await this.model.generate(
  this.messages,
  this.tools.map((tool) => tool.toOpenAITool()),
);

   if (!response.tool_calls) {
  console.log(response.content);
  return;
}

this.messages.push(response);

for (const toolCall of response.tool_calls) {

    const tool = this.tools.find(
      (tool) => tool.name === toolCall.function.name,
    );

    const args = JSON.parse(toolCall.function.arguments);

    const result = await tool.execute(args);

    this.messages.push({
  role: "tool",
  tool_call_id: toolCall.id,
  content: JSON.stringify(result),
  });

  console.log("Tool used:", tool.name);
  console.log("Result:", result);
    
  }
   const finalResponse = await this.model.generate(this.messages);

  //  this.messages.push(finalResponse);

   console.log(finalResponse.content);

}
}
