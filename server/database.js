import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { foods } from '../src/data.js';

const databasePath = resolve(process.env.DB_PATH || 'data/food.sqlite');
mkdirSync(dirname(databasePath), { recursive: true });

export const db = new DatabaseSync(databasePath);
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
db.exec(`
  CREATE TABLE IF NOT EXISTS menu_items (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    image TEXT NOT NULL,
    alt TEXT NOT NULL,
    weight TEXT NOT NULL,
    rating TEXT NOT NULL,
    tag TEXT NOT NULL,
    available INTEGER NOT NULL DEFAULT 1 CHECK (available IN (0, 1))
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    total INTEGER NOT NULL CHECK (total >= 0),
    status TEXT NOT NULL DEFAULT 'Received',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id TEXT NOT NULL,
    name_snapshot TEXT NOT NULL,
    unit_price INTEGER NOT NULL CHECK (unit_price >= 0),
    quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20)
  );
  CREATE INDEX IF NOT EXISTS orders_order_number_idx ON orders(order_number);
`);

const menuCount = db.prepare('SELECT COUNT(*) AS count FROM menu_items').get().count;
if (menuCount === 0) {
  const insert = db.prepare(`
    INSERT INTO menu_items (id, name, category, description, price, image, alt, weight, rating, tag)
    VALUES (@id, @name, @category, @description, @price, @image, @alt, @weight, @rating, @tag)
  `);
  db.exec('BEGIN IMMEDIATE');
  try {
    foods.forEach((item) => insert.run(item));
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export const menuStatements = {
  list: db.prepare('SELECT id, name, category, description, price, image, alt, weight, rating, tag FROM menu_items WHERE available = 1 ORDER BY rowid'),
  byId: db.prepare('SELECT id, name, price FROM menu_items WHERE id = ? AND available = 1'),
};
