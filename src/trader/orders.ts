import { kite } from "../kite/kiteClient";
import { ENV } from "../config/env";

export async function placeBuy(symbol: string, qty: number) {
  return kite.placeOrder(ENV.ORDER_VARIETY, {
    exchange: ENV.EXCHANGE,
    tradingsymbol: symbol,
    transaction_type: "BUY",
    quantity: qty,
    product: ENV.PRODUCT,
    order_type: "MARKET",
  });
}

export async function placeStoplossSell(
  symbol: string,
  qty: number,
  sl: number,
) {
  return kite.placeOrder(ENV.ORDER_VARIETY, {
    exchange: ENV.EXCHANGE,
    tradingsymbol: symbol,
    transaction_type: "SELL",
    quantity: qty,
    product: ENV.PRODUCT,
    order_type: "SL-M",
    trigger_price: sl,
  });
}

export async function placeTargetSell(
  symbol: string,
  qty: number,
  target: number,
) {
  return kite.placeOrder(ENV.ORDER_VARIETY, {
    exchange: ENV.EXCHANGE,
    tradingsymbol: symbol,
    transaction_type: "SELL",
    quantity: qty,
    product: ENV.PRODUCT,
    order_type: "LIMIT",
    price: target,
  });
}
