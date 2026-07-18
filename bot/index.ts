import { Markup, Telegraf } from "telegraf";
import { getConfig } from "./config.js";
import { helpMessage, linkMessage, localhostMessage, startMessage } from "./messages.js";

const config = getConfig();
const bot = new Telegraf(config.token);

const urls = {
  apartments: `${config.publicWebUrl}/apartments`,
  map: `${config.publicWebUrl}/map`,
  admin: `${config.publicWebUrl}/admin/dashboard`,
};

function customerKeyboard() {
  if (!config.isPublicWebUrl) {
    return undefined;
  }

  return Markup.inlineKeyboard([
    [Markup.button.url("🏠 Mở danh sách căn hộ", urls.apartments)],
    [Markup.button.url("🗺️ Xem bản đồ", urls.map)],
  ]);
}

function replyWithOptionalKeyboard(label: string, url: string) {
  const keyboard = customerKeyboard();
  const message = keyboard ? linkMessage(label, url) : localhostMessage(url);

  return {
    message,
    keyboard,
  };
}

function isAdminChat(chatId: number | undefined) {
  return chatId !== undefined && config.adminChatIds.has(chatId);
}

bot.start((ctx) => {
  const firstName = ctx.from?.first_name || "Huy";
  const keyboard = customerKeyboard();
  const message = keyboard ? startMessage(firstName) : `${startMessage(firstName)}

${localhostMessage(urls.apartments)}`;

  return keyboard ? ctx.reply(message, keyboard) : ctx.reply(message);
});

bot.command("apartments", (ctx) => {
  const reply = replyWithOptionalKeyboard("Danh sách căn hộ", urls.apartments);
  return reply.keyboard ? ctx.reply(reply.message, reply.keyboard) : ctx.reply(reply.message);
});

bot.command("map", (ctx) => {
  const reply = replyWithOptionalKeyboard("Bản đồ", urls.map);
  return reply.keyboard ? ctx.reply(reply.message, reply.keyboard) : ctx.reply(reply.message);
});

bot.command("admin", (ctx) => {
  if (!isAdminChat(ctx.chat?.id)) {
    return ctx.reply("Bạn không có quyền truy cập trang quản trị.");
  }

  if (!config.isPublicWebUrl) {
    return ctx.reply(localhostMessage(urls.admin));
  }

  return ctx.reply(
    linkMessage("Dashboard quản trị", urls.admin),
    Markup.inlineKeyboard([[Markup.button.url("⚙️ Trang quản trị", urls.admin)]]),
  );
});

bot.help((ctx) => {
  const keyboard = customerKeyboard();
  return keyboard ? ctx.reply(helpMessage(), keyboard) : ctx.reply(helpMessage());
});

bot.catch((error) => {
  console.error("Telegram bot error:", error);
});

bot.launch().then(() => {
  console.log("Telegram bot is running.");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
