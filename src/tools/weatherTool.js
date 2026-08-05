import axios from "axios";
import { Tool } from "./tool.js";
import { z } from "zod";

 export const  WeatherTool = new Tool({
  name: "Weather_By_Anas",

  description:
    "This is a weather tool for telling the weather of states citys countrys etc.",

  schema: z.object({
    city: z.string(),
  }),

  execute: async ({ city }) => {

    const response = await axios.get(
      "http://api.weatherapi.com/v1/current.json",
      {
        params: {
          q:city,
          key: process.env.WEATHER_API_KEY,
        },
      }
    );
   return {
  success: true,
  data: {
    city: response.data.location.name,
    country: response.data.location.country,
    temperature: response.data.current.temp_c,
    condition: response.data.current.condition.text,
  },
};
  },
  },
);