import OpenAI from "openai";
import { ChatMessage } from "../types";

const geminiClient = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export const geminiProvider = async (messages: ChatMessage[]) => {
  const response = await geminiClient.chat.completions.create({
    model: "gemini-2.5-flash",
    messages,
  });
  return response.choices[0].message.content || "";
};
