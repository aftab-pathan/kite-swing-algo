import { ENV } from "../config/env";

export function calculateQty(entry: number, stoploss: number) {
  const riskAmount = (ENV.CAPITAL * ENV.RISK_PERCENT) / 100;
  const riskPerShare = entry - stoploss;
  if (riskPerShare <= 0) return 0;
  return Math.floor(riskAmount / riskPerShare);
}

export function isStoplossTooWide(entry: number, stoploss: number) {
  const percent = ((entry - stoploss) / entry) * 100;
  return percent > 6;
}
