import OpenAI from "openai";
import { config } from "./config.js";

const client = new OpenAI({ apiKey: config.openaiApiKey });

const SYSTEM_PROMPT =
  "You are a helpful assistant in a Telegram chat. Answer concisely and clearly.";

export async function getChatReply(userMessage) {
  const response = await client.chat.completions.create({
    model: config.openaiModel,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
  });

  const reply = response.choices[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error("OpenAI returned an empty response");
  }
  return reply;
}
