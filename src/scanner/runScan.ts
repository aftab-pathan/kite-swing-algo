import { SYMBOLS } from "../config/symbols";
import { STRATEGIES } from "../strategies";
import { fetchDailyCandles } from "../kite/marketData";
import { getInstrumentToken, downloadInstruments } from "../kite/instruments";
import { db } from "../db/db";
import { log, errorLog } from "../utils/logger";
import { sendTelegramMessage } from "../alerts/telegram";
import { formatSignalMessage } from "../alerts/format";

function isoDate(daysBack: number) {
  const d = new Date();
  d.setDate(d.getDate() - daysBack);
  return d.toISOString().split("T")[0];
}

export async function runScanner() {
  log("Starting scanner...");

  await downloadInstruments();

  const from = isoDate(220);
  const to = isoDate(0);

  const results: any[] = [];

  for (const symbol of SYMBOLS) {
    try {
      const token = getInstrumentToken(symbol);
      if (!token) continue;

      const candles = await fetchDailyCandles(token, from, to);
      if (candles.length < 60) continue;

      for (const strategy of STRATEGIES) {
        const res = strategy.scan(symbol, candles);
        if (res) results.push(res);
      }
    } catch (err) {
      errorLog("Scanner error:", symbol, err);
    }
  }

  results.sort((a, b) => b.score - a.score);

  const top = results.slice(0, 20);

  db.prepare("DELETE FROM watchlist").run();

  const stmt = db.prepare(`
    INSERT INTO watchlist(symbol,strategy,entry,stoploss,target,score,status,reason,createdAt)
    VALUES(?,?,?,?,?,?,?,?,?)
  `);

  for (const r of top) {
    stmt.run(
      r.symbol,
      r.strategy,
      r.entry,
      r.stoploss,
      r.target,
      r.score,
      "WATCHLIST",
      r.reason,
      new Date().toISOString(),
    );

    await sendTelegramMessage(formatSignalMessage(r));
  }

  log("Scanner completed. Watchlist count:", top.length);
  await sendTelegramMessage(`📊 Scanner Completed. Watchlist: ${top.length}`);
}
