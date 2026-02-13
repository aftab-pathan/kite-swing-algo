import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  KITE_API_KEY: process.env.KITE_API_KEY || "",
  KITE_API_SECRET: process.env.KITE_API_SECRET || "",
  KITE_ACCESS_TOKEN: process.env.KITE_ACCESS_TOKEN || "",

  CAPITAL: Number(process.env.CAPITAL || 30000),
  RISK_PERCENT: Number(process.env.RISK_PERCENT || 1.5),
  MAX_OPEN_TRADES: Number(process.env.MAX_OPEN_TRADES || 3),

  MODE: process.env.MODE || "SEMI_AUTO",

  EXCHANGE: process.env.EXCHANGE || "NSE",
  PRODUCT: process.env.PRODUCT || "CNC",
  ORDER_VARIETY: process.env.ORDER_VARIETY || "regular",

  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || "",
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || "",
};

if (!ENV.KITE_API_KEY) throw new Error("Missing KITE_API_KEY");
if (!ENV.KITE_API_SECRET) throw new Error("Missing KITE_API_SECRET");
