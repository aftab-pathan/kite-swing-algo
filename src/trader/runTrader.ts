import { db } from "../db/db";
import { getInstrumentToken } from "../kite/instruments";
import { fetchLTP } from "../kite/marketData";
import { calculateQty, isStoplossTooWide } from "./risk";
import { placeBuy, placeStoplossSell, placeTargetSell } from "./orders";
import { ENV } from "../config/env";
import { log, errorLog } from "../utils/logger";
import { sendTelegramMessage } from "../alerts/telegram";
import {
  formatTradeTriggeredMessage,
  formatOrderPlacedMessage,
  formatSLTargetPlaced,
} from "../alerts/format";

export async function runTrader() {
  log("Trader cycle running...");

  const openTrades = db
    .prepare(
      "SELECT COUNT(*) as c FROM trades WHERE status NOT IN ('EXITED','CANCELLED')",
    )
    .get().c;

  if (openTrades >= ENV.MAX_OPEN_TRADES) {
    log("Max open trades reached:", openTrades);
    return;
  }

  const watchlist = db
    .prepare("SELECT * FROM watchlist WHERE status='WATCHLIST'")
    .all();

  for (const w of watchlist) {
    try {
      const token = getInstrumentToken(w.symbol);
      if (!token) continue;

      const ltp = await fetchLTP(token);

      if (ltp < w.entry) continue;

      await sendTelegramMessage(
        formatTradeTriggeredMessage(w.symbol, ltp, w.entry),
      );

      if (isStoplossTooWide(w.entry, w.stoploss)) continue;

      const qty = calculateQty(w.entry, w.stoploss);

      if (qty <= 0) continue;

      if (ENV.MODE === "SEMI_AUTO") {
        log("SEMI_AUTO mode entry hit:", w.symbol);
        continue;
      }

      const buyOrderId = await placeBuy(w.symbol, qty);

      db.prepare(
        `
        INSERT INTO trades(symbol,strategy,entry,stoploss,target,qty,buyOrderId,status,createdAt,updatedAt)
        VALUES(?,?,?,?,?,?,?,?,?,?)
      `,
      ).run(
        w.symbol,
        w.strategy,
        w.entry,
        w.stoploss,
        w.target,
        qty,
        buyOrderId,
        "BOUGHT",
        new Date().toISOString(),
        new Date().toISOString(),
      );

      db.prepare("UPDATE watchlist SET status='TRIGGERED' WHERE id=?").run(
        w.id,
      );

      await sendTelegramMessage(
        formatOrderPlacedMessage(w.symbol, qty, buyOrderId),
      );

      const slOrderId = await placeStoplossSell(w.symbol, qty, w.stoploss);
      const targetOrderId = await placeTargetSell(w.symbol, qty, w.target);

      db.prepare(
        "UPDATE trades SET slOrderId=?, targetOrderId=?, status='SL_TARGET_PLACED', updatedAt=? WHERE buyOrderId=?",
      ).run(slOrderId, targetOrderId, new Date().toISOString(), buyOrderId);

      await sendTelegramMessage(
        formatSLTargetPlaced(w.symbol, slOrderId, targetOrderId),
      );
    } catch (err) {
      errorLog("Trader error:", w.symbol, err);
    }
  }
}
