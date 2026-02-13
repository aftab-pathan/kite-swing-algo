import { initDB } from "../db/db";
import { runTrader } from "../trader/runTrader";

async function main() {
  initDB();
  await runTrader();
}

main();
