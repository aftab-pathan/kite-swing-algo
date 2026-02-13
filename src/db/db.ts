import Database from "better-sqlite3";
import { log } from "../utils/logger";

export const db = new Database("kite_swing_algo.db");

export function initDB() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS instruments (
      symbol TEXT PRIMARY KEY,
      instrumentToken INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS watchlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      symbol TEXT NOT NULL,
      strategy TEXT NOT NULL,
      entry REAL NOT NULL,
      stoploss REAL NOT NULL,
      target REAL NOT NULL,
      score REAL NOT NULL,
      status TEXT NOT NULL,
      reason TEXT,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS trades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      symbol TEXT NOT NULL,
      strategy TEXT NOT NULL,
      entry REAL NOT NULL,
      stoploss REAL NOT NULL,
      target REAL NOT NULL,
      qty INTEGER NOT NULL,

      buyOrderId TEXT,
      slOrderId TEXT,
      targetOrderId TEXT,

      status TEXT NOT NULL,
      pnl REAL DEFAULT 0,

      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_watchlist_status ON watchlist(status);
    CREATE INDEX IF NOT EXISTS idx_trades_status ON trades(status);
  `);

  log("Database initialized");
}
