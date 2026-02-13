import { Candle } from "../kite/marketData";

export type ScanResult = {
  symbol: string;
  strategy: string;
  entry: number;
  stoploss: number;
  target: number;
  score: number;
  reason: string;
};

export interface Strategy {
  name: string;
  scan(symbol: string, candles: Candle[]): ScanResult | null;
}
