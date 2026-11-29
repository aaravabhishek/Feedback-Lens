import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(process.env.DB_PATH || new URL("./data.db", import.meta.url).pathname);

db.exec(`
  CREATE TABLE IF NOT EXISTS analyses (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    text       TEXT NOT NULL,
    sentiment  TEXT NOT NULL,
    score      REAL NOT NULL,
    summary    TEXT NOT NULL,
    topics     TEXT NOT NULL,
    reply      TEXT NOT NULL,
    engine     TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

const toRow = (r) => ({ ...r, topics: JSON.parse(r.topics) });

export function saveAnalysis(text, a) {
  const info = db
    .prepare(
      `INSERT INTO analyses (text, sentiment, score, summary, topics, reply, engine)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(text, a.sentiment, a.score, a.summary, JSON.stringify(a.topics), a.reply, a.engine);
  return getAnalysis(Number(info.lastInsertRowid));
}

export const getAnalysis = (id) =>
  toRow(db.prepare("SELECT * FROM analyses WHERE id = ?").get(id));

export const listAnalyses = (limit = 50) =>
  db.prepare("SELECT * FROM analyses ORDER BY id DESC LIMIT ?").all(limit).map(toRow);

export const deleteAnalysis = (id) =>
  db.prepare("DELETE FROM analyses WHERE id = ?").run(id).changes > 0;
