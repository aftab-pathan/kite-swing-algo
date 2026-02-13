import { initDB } from "../db/db";
import { runScanner } from "../scanner/runScan";

async function main() {
  initDB();
  await runScanner();
}

main();
