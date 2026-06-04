import { Telegraf } from "telegraf";
import { config } from "./src/config.js";
import { getChatReply } from "./src/openai.js";

const bot = new Telegraf(config.telegramToken);

bot.start((ctx) =>
  ctx.reply(
    "Привет! Отправь мне любое текстовое сообщение — я отвечу с помощью OpenAI."
  )
);

bot.on("text", async (ctx) => {
  const userText = ctx.message.text;

  try {
    await ctx.sendChatAction("typing");
    const reply = await getChatReply(userText);
    await ctx.reply(reply);
  } catch (error) {
    console.error("Error handling message:", error);
    await ctx.reply(
      "Не удалось получить ответ. Проверьте ключи API и попробуйте позже."
    );
  }
});

bot.launch().then(() => {
  console.log("Bot is running. Press Ctrl+C to stop.");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
