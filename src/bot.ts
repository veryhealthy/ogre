import { Bot } from "gramio";
import { config } from "./config.ts";
import bannedWords from "./words.json";

export const bot = new Bot(config.BOT_TOKEN)
  .on("message", async (context, next) => {
    if (!context.text) return next();

    const messageText = context.text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // enlève les accents

    const containsBannedWord = bannedWords.some((word) => messageText.includes(word.toLowerCase()));

    if (containsBannedWord) {
      await bot.api.deleteMessage({ chat_id: context.chat.id, message_id: context.id });
      // optionnel : avertissement ou ban
    }
  })
  .onStart(({ info }) => console.log(`✨ Bot ${info.username} was started!`));
