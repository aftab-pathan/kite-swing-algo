import axios from "axios";
import { db } from "../db/db";
import { log } from "../utils/logger";

export async function downloadInstruments() {
  const url = "https://api.kite.trade/instruments";
  const res = await axios.get(url);

  const lines = res.data.split("\n");
  const header = lines[0].split(",");

  const symbolIndex = header.indexOf("tradingsymbol");
  const tokenIndex = header.indexOf("instrument_token");
  const exchangeIndex = header.indexOf("exchange");

  const stmt = db.prepare(`
    INSERT OR REPLACE INTO instruments(symbol, instrumentToken)
    VALUES (?, ?)
  `);

  let count = 0;

  for (let i = 1; i < lines.length; i++) {
    const row = lines[i].split(",");
    if (row.length < 5) continue;

    const exchange = row[exchangeIndex];
    if (exchange !== "NSE") continue;

    const symbol = row[symbolIndex];
    const token = Number(row[tokenIndex]);

    if (!symbol || !token) continue;

    stmt.run(symbol, token);
    count++;
  }

  log("Instruments saved:", count);
}

export function getInstrumentToken(symbol: string): number | null {
  const row = db
    .prepare("SELECT instrumentToken FROM instruments WHERE symbol=?")
    .get(symbol);
  return row?.instrumentToken ?? null;
}
