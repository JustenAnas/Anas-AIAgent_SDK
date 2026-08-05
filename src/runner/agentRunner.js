export class AgentRunner {

  constructor(agent) {
    this.agent = agent;
  }

  async loadSession(sessionId) {

    const {
      memory,
      instruction
    } = this.agent;

    let messages = await memory.getMessages(sessionId);

    if (messages.length === 0) {

      await memory.createSession(
        sessionId,
        instruction
      );

      messages = await memory.getMessages(sessionId);

    }

    return messages;

  }


  async addUserMessage(sessionId, input) {

    const { memory } = this.agent;

    await memory.addMessage(
      sessionId,
      {
        role: "user",
        content: input
      }
    );

  }


  async askModel(sessionId) {

    const {
      memory,
      model,
      tools
    } = this.agent;

    const messages = await memory.getMessages(sessionId);

    return await model.generate(
      messages,
      tools.map(tool => tool.toOpenAITool())
    );

  }

  async askModelStream(sessionId) {

  const {
    memory,
    model,
    tools
  } = this.agent;

  const messages = await memory.getMessages(
    sessionId
  );

  return await model.generateStream(
    messages,
    tools.map(tool => tool.toOpenAITool())
  );

}

  async saveAssistantMessage(sessionId, response) {

    const { memory } = this.agent;

    await memory.addMessage(
      sessionId,
      response
    );

  }


  async executeToolCalls(sessionId, response) {

    const {
      memory,
      tools
    } = this.agent;

    for (const toolCall of response.tool_calls) {

      const tool = tools.find(
        tool => tool.name === toolCall.function.name
      );

      if (!tool) {

        await memory.addMessage(
          sessionId,
          {
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify({
              success: false,
              error: "Tool not found"
            })
          }
        );

        continue;

      }

      const args = JSON.parse(
        toolCall.function.arguments
      );

      const parsed = tool.schema.safeParse(args);

      if (!parsed.success) {

        await memory.addMessage(
          sessionId,
          {
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify({
              success: false,
              error: "Invalid arguments"
            })
          }
        );

        continue;

      }

      try {

        const result = await tool.execute(
          parsed.data
        );

        await memory.addMessage(
          sessionId,
          {
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify(result)
          }
        );

        console.log(
          "Tool used:",
          tool.name
        );

      } catch (error) {

        await memory.addMessage(
          sessionId,
          {
            role: "tool",
            tool_call_id: toolCall.id,
            content: JSON.stringify({
              success: false,
              error: error.message
            })
          }
        );

      }

    }

  }


  async run(input, sessionId) {

    await this.loadSession(sessionId);

    await this.addUserMessage(
      sessionId,
      input
    );

    const maxIterations = 10;

    let iterations = 0;

    while (iterations < maxIterations) {

      iterations++;

      const response = await this.askModel(
        sessionId
      );

      if (!response.tool_calls) {

        await this.saveAssistantMessage(
          sessionId,
          response
        );

        return response.content;

      }

      await this.saveAssistantMessage(
        sessionId,
        response
      );

      await this.executeToolCalls(
        sessionId,
        response
      );

    }

    throw new Error(
      `Maximum tool iterations (${maxIterations}) reached.`
    );

  }
  async *stream(input, sessionId) {

  await this.loadSession(sessionId);

  await this.addUserMessage(
    sessionId,
    input
  );

  const stream = await this.askModelStream(
    sessionId
  );


  let fullResponse = "";

for await (const chunk of stream) {

  const token =
    chunk.choices[0]?.delta?.content;


  if(token){

    fullResponse += token;

    process.stdout.write(token);

    yield token;

  }

}


await this.saveAssistantMessage(
  sessionId,
  {
    role:"assistant",
    content:fullResponse
  }
);

}

}