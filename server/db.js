import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'database.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    amount REAL NOT NULL,
    category TEXT,
    description TEXT,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    type TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS budgets (
    id TEXT PRIMARY KEY,
    category TEXT UNIQUE NOT NULL,
    \`limit\` REAL NOT NULL,
    month INTEGER NOT NULL,
    year INTEGER NOT NULL
  );
`);

// Prepared statements
const insertTransaction = db.prepare(`
  INSERT INTO transactions (id, amount, category, description, date, type)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const getTransactions = db.prepare(`
  SELECT * FROM transactions
  WHERE (? IS NULL OR category = ?)
  AND (? IS NULL OR date >= ?)
  AND (? IS NULL OR date <= ?)
  ORDER BY date DESC
`);

const deleteTransaction = db.prepare(`
  DELETE FROM transactions WHERE id = ?
`);

const upsertBudget = db.prepare(`
  INSERT INTO budgets (id, category, \`limit\`, month, year)
  VALUES (?, ?, ?, ?, ?)
  ON CONFLICT(category) DO UPDATE SET
    \`limit\` = excluded.\`limit\`,
    month = excluded.month,
    year = excluded.year
`);

const getBudgets = db.prepare(`
  SELECT * FROM budgets
`);

export {
  db,
  insertTransaction,
  getTransactions,
  deleteTransaction,
  upsertBudget,
  getBudgets
};