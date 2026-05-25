import { aiClient } from "../client";
import { ChatMessage } from "../types";

export const generateReply = async (messages: ChatMessage[]) => {
  const reply = await aiClient.gemini(messages);
  return reply;
};
