export function formatSignalMessage(data: any) {
  return `
📌 *Swing Signal Generated*

🏷 Stock: *${data.symbol}*
📌 Strategy: *${data.strategy}*

✅ Entry: *${data.entry}*
🛑 Stoploss: *${data.stoploss}*
🎯 Target: *${data.target}*

⭐ Score: *${data.score}*
📝 Reason: ${data.reason}
`.trim();
}

export function formatTradeTriggeredMessage(
  symbol: string,
  ltp: number,
  entry: number,
) {
  return `
🚀 *ENTRY TRIGGERED*

Stock: *${symbol}*
LTP: *${ltp}*
Entry: *${entry}*
`.trim();
}

export function formatOrderPlacedMessage(
  symbol: string,
  qty: number,
  orderId: string,
) {
  return `
✅ *BUY ORDER PLACED*

Stock: *${symbol}*
Qty: *${qty}*
OrderId: *${orderId}*
`.trim();
}

export function formatSLTargetPlaced(
  symbol: string,
  slId: string,
  targetId: string,
) {
  return `
🛡 *SL & Target Placed*

Stock: *${symbol}*
SL OrderId: *${slId}*
Target OrderId: *${targetId}*
`.trim();
}
