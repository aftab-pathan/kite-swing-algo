import { EMA, RSI } from "technicalindicators";
import { Strategy } from "./types";
import { round2 } from "../utils/math";

export const PullbackStrategy: Strategy = {
  name: "PULLBACK_EMA20",

  scan(symbol, candles) {
    if (candles.length < 80) return null;

    const closes = candles.map((c) => c.close);
    const lows = candles.map((c) => c.low);
    const volumes = candles.map((c) => c.volume);

    const ema20 = EMA.calculate({ period: 20, values: closes });
    const ema50 = EMA.calculate({ period: 50, values: closes });
    const rsi14 = RSI.calculate({ period: 14, values: closes });

    const lastClose = closes[closes.length - 1];
    const lastEMA20 = ema20[ema20.length - 1];
    const lastEMA50 = ema50[ema50.length - 1];
    const lastRSI = rsi14[rsi14.length - 1];

    const avgVol20 = volumes.slice(-20).reduce((a, b) => a + b, 0) / 20;
    const volRatio = volumes[volumes.length - 1] / avgVol20;

    const nearEMA20 =
      lastClose >= lastEMA20 * 0.98 && lastClose <= lastEMA20 * 1.02;

    if (!(lastClose > lastEMA50)) return null;
    if (!(lastEMA20 > lastEMA50)) return null;
    if (!nearEMA20) return null;

    if (!(lastRSI >= 45 && lastRSI <= 65)) return null;
    if (!(volRatio >= 1)) return null;

    const last7Low = Math.min(...lows.slice(-7));

    const entry = round2(lastClose * 1.003);
    const stoploss = round2(last7Low);
    const target = round2(entry + 2 * (entry - stoploss));

    if (stoploss >= entry) return null;

    return {
      symbol,
      strategy: this.name,
      entry,
      stoploss,
      target,
      score: round2(volRatio * lastRSI),
      reason: `Pullback near EMA20 | RSI=${round2(lastRSI)} | Vol=${round2(volRatio)}x`,
    };
  },
};
