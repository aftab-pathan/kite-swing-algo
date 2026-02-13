import { EMA, RSI } from "technicalindicators";
import { Strategy } from "./types";
import { round2 } from "../utils/math";

export const BreakoutStrategy: Strategy = {
  name: "BREAKOUT_10D",

  scan(symbol, candles) {
    if (candles.length < 120) return null;

    const closes = candles.map((c) => c.close);
    const highs = candles.map((c) => c.high);
    const lows = candles.map((c) => c.low);
    const volumes = candles.map((c) => c.volume);

    const ema20 = EMA.calculate({ period: 20, values: closes });
    const ema50 = EMA.calculate({ period: 50, values: closes });
    const rsi14 = RSI.calculate({ period: 14, values: closes });

    const lastClose = closes[closes.length - 1];
    const lastHigh = highs[highs.length - 1];
    const lastVolume = volumes[volumes.length - 1];

    const lastEMA20 = ema20[ema20.length - 1];
    const lastEMA50 = ema50[ema50.length - 1];
    const lastRSI = rsi14[rsi14.length - 1];

    const last10High = Math.max(...highs.slice(-10));
    const last10Low = Math.min(...lows.slice(-10));

    const avgVol20 = volumes.slice(-20).reduce((a, b) => a + b, 0) / 20;
    const volRatio = lastVolume / avgVol20;

    if (!(lastClose > lastEMA20)) return null;
    if (!(lastClose > lastEMA50)) return null;
    if (!(lastEMA20 > lastEMA50)) return null;

    if (!(lastClose > last10High)) return null;
    if (!(volRatio > 1.5)) return null;

    if (!(lastRSI > 55 && lastRSI < 78)) return null;

    const entry = round2(lastHigh * 1.002);
    const stoploss = round2(last10Low);
    const target = round2(entry + 2 * (entry - stoploss));

    if (stoploss >= entry) return null;

    return {
      symbol,
      strategy: this.name,
      entry,
      stoploss,
      target,
      score: round2(volRatio * lastRSI),
      reason: `Breakout above 10D high | RSI=${round2(lastRSI)} | Vol=${round2(volRatio)}x`,
    };
  },
};
