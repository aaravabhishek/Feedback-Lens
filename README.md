# Feedback Lens: full-stack AI project

Paste customer feedback. An AI model returns the sentiment, a summary, key topics and a suggested reply. Every analysis is saved to a database and shown in a history table.

| Layer     | Tech                                                      |
|-----------|-----------------------------------------------------------|
| Frontend  | React (Vite), Tailwind CSS (custom UI), Bootstrap (navbar, grid, table, buttons) |
| Backend   | Node.js + Express REST API                                |
| Database  | SQLite via better-sqlite3 (file: `server/data.db`)        |
| AI model  | Anthropic Claude via `@anthropic-ai/sdk`                  |

## Run it

```bash
# 1. API
cd server
cp .env.example .env        # add your ANTHROPIC_API_KEY
npm install
npm run dev                 # http://localhost:5000

# 2. Web app (new terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

No API key? The server falls back to a simple keyword-based analyzer so the app still runs end to end. The result card shows which engine was used.

## API

| Method | Route               | Purpose                          |
|--------|---------------------|----------------------------------|
| POST   | `/api/analyze`      | `{ text }` -> analysis, saved    |
| GET    | `/api/history`      | Last 50 analyses                 |
| DELETE | `/api/history/:id`  | Remove one analysis              |
| GET    | `/api/health`       | Health check                     |

## Structure

```
server/  index.js (routes) · db.js (SQLite) · ai.js (model call + fallback)
client/  src/App.jsx · src/api.js · src/components/{AnalyzeForm,ResultCard,History}.jsx
```
