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
    if (input.toLowerCase().includes("calculate")) {
      const calculator = this.tools.find(
        (tool) => tool.name === "Anas Calculator",
      );

      if (calculator) {
        const numbers = input.match(/\d+/g);
        const toolInput = {
          a: Number(numbers[0]),
          b: Number(numbers[1]),
          operation: "add",
        };

       const validation = calculator.schema.safeParse(toolInput);

       if (!validation.success) {
       console.log("❌ Validation failed");

    validation.error.issues.forEach((issue) => {
    console.log(`Field: ${issue.path.join(".")}`);
    console.log(`Message: ${issue.message}`);
        });
         return;
      }
        const result = calculator.execute(validation.data);

        console.log("Tool used:", calculator.name);
        console.log("Result:", result);

        return result;
      }
    }
    const response = await this.model.generate(input);

    console.log(response);
  }
}
