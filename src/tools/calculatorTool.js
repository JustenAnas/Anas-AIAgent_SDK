import { Tool } from "./tool.js";
import { z } from "zod";

export const toolCalculator = new Tool({
  name: "Anas_Calculator",

  description:
    "This is a calculator tool for performing basic mathematical operations.",

  schema: z.object({
    a: z.number(),
    b: z.number(),
    operation: z.string(),
  }),

  execute: ({ a, b, operation }) => {
    switch (operation) {
      case "add":
        return {
          success: true,
          data: a + b,
        };
      case "subtract":
        return {
          success: true,
          data: a - b,
        };

      case "multiply":
        return {
          success: true,
          data: a * b,
        };

      case "divide":
        return {
          success: true,
          data: a / b,
        };

      default:
        return {
          success: false,
          error: "Invalid operation.Please check again.",
        };
    }
  },
});