import { MongoMemory } from "./memory/mongoMemory.js";

export class Agent {

  constructor(option) {
    this.name = option.name;
    this.instruction = option.instruction;
    this.model = option.model;
    this.tools = option.tools || [];
    this.memory = new MongoMemory();
  }


  async run(input, sessionId) {

    let messages = await this.memory.getMessages(sessionId);


    if (messages.length === 0) {

      await this.memory.createSession(
        sessionId,
        this.instruction
      );

    }


    await this.memory.addMessage(
      sessionId,
      {
        role: "user",
        content: input,
      }
    );


    messages = await this.memory.getMessages(sessionId);


    const response = await this.model.generate(
      messages,
      this.tools.map(tool => tool.toOpenAITool())
    );


    // No tool call
    if (
      !response.tool_calls ||
      response.tool_calls.length === 0
    ) {

      await this.memory.addMessage(
        sessionId,
        response
      );

      return response.content;

    }


    // Save assistant tool request
    await this.memory.addMessage(
      sessionId,
      response
    );


    for (const toolCall of response.tool_calls) {


      const tool = this.tools.find(
        tool =>
          tool.name === toolCall.function.name
      );


      if (!tool) {
        continue;
      }


      const args = JSON.parse(
        toolCall.function.arguments
      );


      const parsed = tool.schema.safeParse(args);


      if (!parsed.success) {


        await this.memory.addMessage(
          sessionId,
          {
            role:"tool",
            tool_call_id:toolCall.id,
            content:JSON.stringify({
              success:false,
              error:"Invalid arguments"
            })
          }
        );


        continue;
      }



      try {


        const result = await tool.execute(
          parsed.data
        );


        await this.memory.addMessage(
          sessionId,
          {
            role:"tool",
            tool_call_id:toolCall.id,
            content:JSON.stringify(result)
          }
        );


        console.log(
          "Tool used:",
          tool.name
        );


      } catch(error) {


        await this.memory.addMessage(
          sessionId,
          {
            role:"tool",
            tool_call_id:toolCall.id,
            content:JSON.stringify({
              success:false,
              error:error.message
            })
          }
        );

      }

    }



    messages = await this.memory.getMessages(sessionId);



    const finalResponse = await this.model.generate(
      messages
    );


    await this.memory.addMessage(
      sessionId,
      finalResponse
    );


    return finalResponse.content;

  }

}