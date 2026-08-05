import { SessionMemory } from "./memory/sessionMemory.js";

export class Agent {
  constructor(option) {
    this.name = option.name;
    this.instruction = option.instruction;
    this.model = option.model;
    this.tools = option.tools || [];
    this.memory = new SessionMemory();
  }

  async run(input, sessionId) {

    // Create session if it does not exist
    if (!this.memory.getMessages(sessionId)) {
      this.memory.createSession(
        sessionId,
        this.instruction
      );
    }


    // Store user message
    this.memory.addMessage(
      sessionId,
      {
        role: "user",
        content: input,
      }
    );


    // Ask model
    const response = await this.model.generate(
      this.memory.getMessages(sessionId),
      this.tools.map((tool) => tool.toOpenAITool()),
    );


    // No tools needed
    if (!response.tool_calls) {

      this.memory.addMessage(
        sessionId,
        response
      );

      return response.content;
    }


    // Store assistant tool request
    this.memory.addMessage(
      sessionId,
      response
    );


    // Execute tools
    for (const toolCall of response.tool_calls) {

      const tool = this.tools.find(
        (tool) => tool.name === toolCall.function.name,
      );


      if (!tool) {
        console.log("Tool not found.");
        continue;
      }


      const args = JSON.parse(
        toolCall.function.arguments
      );


      const parsed = tool.schema.safeParse(args);


      if (!parsed.success) {
        console.log("Invalid arguments");
        continue;
      }


      try {

        const result = await tool.execute(
          parsed.data
        );


        this.memory.addMessage(
          sessionId,
          {
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify(result),
          }
        );


        console.log("Tool used:", tool.name);
        console.log("Result:", result);


      } catch (error) {


        this.memory.addMessage(
          sessionId,
          {
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify({
              success: false,
              error: error.message,
            }),
          }
        );


        console.log(
          "Tool execution failed:",
          error.message
        );
      }
    }


    // Final answer after tool result
    const finalResponse = await this.model.generate(
      this.memory.getMessages(sessionId)
    );


    this.memory.addMessage(
      sessionId,
      finalResponse
    );


    return finalResponse.content;
  }
}