const Database = require("better-sqlite3");
const fs = require("node:fs");
const path = require("node:path");
const dataDir = process.env.VERCEL
  ? path.join("/tmp", "habit-tracker")
  : path.join(__dirname, "../../data");
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, "habits.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.exec(
  `CREATE TABLE IF NOT EXISTS habits (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL CHECK(length(trim(name)) > 0), icon TEXT NOT NULL DEFAULT '✦', color TEXT NOT NULL DEFAULT '#8072dc', created_at TEXT NOT NULL DEFAULT (date('now'))); CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY AUTOINCREMENT, habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE, day TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN ('done','missed')), UNIQUE(habit_id, day));`,
);
module.exports = db;
