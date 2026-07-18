import { config as loadDotenv } from "dotenv";
import { resolve } from "node:path";

export interface BotConfig {
  token: string;
  publicWebUrl: string;
  isPublicWebUrl: boolean;
  adminChatIds: Set<number>;
}

const TOKEN_PLACEHOLDERS = new Set(["put_your_telegram_bot_token_here", "xxx", ""]);
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1"]);

function normalizePublicWebUrl(rawValue: string): Pick<BotConfig, "publicWebUrl" | "isPublicWebUrl"> {
  const trimmed = rawValue.trim().replace(/\/$/, "");

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`PUBLIC_WEB_URL must be a valid URL. Received: ${rawValue}`);
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("PUBLIC_WEB_URL must start with http:// or https://.");
  }

  const hostname = parsed.hostname.toLowerCase();
  const isLocalhost = LOCAL_HOSTS.has(hostname);
  const isPlaceholder = hostname === "your-public-domain.com";
  const isPublicWebUrl = parsed.protocol === "https:" && !isLocalhost && !isPlaceholder;

  if (isLocalhost) {
    console.warn(
      "PUBLIC_WEB_URL hiện là localhost, Telegram không mở được inline button. Hãy dùng URL public HTTPS như Cloudflare Tunnel/Vercel.",
    );
  } else if (parsed.protocol !== "https:") {
    console.warn("PUBLIC_WEB_URL should be a public HTTPS URL for Telegram inline buttons.");
  } else if (isPlaceholder) {
    console.warn("PUBLIC_WEB_URL is still the example placeholder. Replace it with your deployed or tunnel HTTPS URL.");
  }

  return {
    publicWebUrl: trimmed,
    isPublicWebUrl,
  };
}

export function getConfig(): BotConfig {
  loadDotenv({ path: resolve(process.cwd(), ".env") });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const publicWebUrlRaw = process.env.PUBLIC_WEB_URL || "http://localhost:5173";
  const adminChatIds = new Set(
    (process.env.ADMIN_CHAT_IDS || "")
      .split(",")
      .map((chatId) => Number(chatId.trim()))
      .filter((chatId) => Number.isInteger(chatId)),
  );

  if (!token || TOKEN_PLACEHOLDERS.has(token.trim())) {
    throw new Error("Missing TELEGRAM_BOT_TOKEN. Create .env from .env.example and set your Telegram bot token.");
  }

  if (!process.env.PUBLIC_WEB_URL) {
    console.warn("PUBLIC_WEB_URL is missing. Defaulting to http://localhost:5173");
  }

  return {
    token,
    adminChatIds,
    ...normalizePublicWebUrl(publicWebUrlRaw),
  };
}
