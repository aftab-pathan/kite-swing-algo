import axios from "axios";
import { ENV } from "../config/env";
import { errorLog } from "../utils/logger";

export async function sendTelegramMessage(message: string) {
  try {
    if (!ENV.TELEGRAM_BOT_TOKEN || !ENV.TELEGRAM_CHAT_ID) return;

    const url = `https://api.telegram.org/bot${ENV.TELEGRAM_BOT_TOKEN}/sendMessage`;

    await axios.post(url, {
      chat_id: ENV.TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: "Markdown",
    });
  } catch (err) {
    errorLog("Telegram error:", err);
  }
}
