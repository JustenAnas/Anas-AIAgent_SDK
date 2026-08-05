export class AgentRunner {

  constructor(agent) {
    this.agent = agent;
  }


  async run(input, sessionId) {

    const {
      memory,
      model,
      tools,
      instruction
    } = this.agent;



    // Get previous conversation
    let messages = await memory.getMessages(sessionId);



    // Create new session if first time
    if (messages.length === 0) {

      await memory.createSession(
        sessionId,
        instruction
      );

    }



    // Store user message
    await memory.addMessage(
      sessionId,
      {
        role: "user",
        content: input
      }
    );

    const maxIterations = 10;
   let iterations = 0;


    while (iterations < maxIterations) {
        iterations++;

      // Get latest conversation
      messages = await memory.getMessages(sessionId);



      // Ask model what to do
      const response = await model.generate(
        messages,
        tools.map(tool => tool.toOpenAITool())
      );



      // If model answered normally, finish
      if (!response.tool_calls) {


        await memory.addMessage(
          sessionId,
          response
        );


        return response.content;

      }



      // Save assistant tool request
      await memory.addMessage(
        sessionId,
        response
      );



      // Execute every requested tool
      for (const toolCall of response.tool_calls) {



        const tool = tools.find(
          tool =>
            tool.name === toolCall.function.name
        );



        // Tool doesn't exist
        if (!tool) {


          await memory.addMessage(
            sessionId,
            {
              role: "tool",
              tool_call_id: toolCall.id,
              content: JSON.stringify({
                success:false,
                error:"Tool not found"
              })
            }
          );


          continue;

        }



        const args = JSON.parse(
          toolCall.function.arguments
        );



        // Validate tool arguments
        const parsed = tool.schema.safeParse(args);



        if (!parsed.success) {


          await memory.addMessage(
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


          // Run tool
          const result = await tool.execute(
            parsed.data
          );



          // Save tool output
          await memory.addMessage(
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



          // Tool crashed
          await memory.addMessage(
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


    }

    throw new Error(
  `Maximum tool iterations (${maxIterations}) reached.`
);

  }

}