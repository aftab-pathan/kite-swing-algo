import cron from "node-cron";
import { initDB } from "./db/db";
import { runScanner } from "./scanner/runScan";
import { runTrader } from "./trader/runTrader";
import { log } from "./utils/logger";

async function main() {
  initDB();
  log("🚀 Kite Swing Algo Started");

  cron.schedule("45 15 * * 1-5", async () => {
    log("Running Scanner Cron...");
    await runScanner();
  });

  cron.schedule("*/1 9-14 * * 1-5", async () => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();

    if (hour === 9 && minute < 20) return;
    if (hour === 14 && minute > 45) return;

    await runTrader();
  });

  log("✅ Cron jobs scheduled");
}

main();
