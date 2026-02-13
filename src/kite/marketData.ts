import { kite } from "./kiteClient";

export type Candle = {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export async function fetchDailyCandles(
  token: number,
  from: string,
  to: string,
): Promise<Candle[]> {
  const data = await kite.getHistoricalData(token, "day", from, to, false);

  return data.map((c: any) => ({
    date: new Date(c.date),
    open: c.open,
    high: c.high,
    low: c.low,
    close: c.close,
    volume: c.volume,
  }));
}

export async function fetchLTP(token: number) {
  const ltpData = await kite.getLTP([token]);
  return ltpData[token].last_price;
}
