import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import rateLimit from "express-rate-limit";
import { analyze } from "./ai.js";
import { saveAnalysis, listAnalyses, deleteAnalysis } from "./db.js";

const app = express();
app.set("trust proxy", 1);
app.use(cors());
app.use(express.json({ limit: "100kb" }));

const analyzeLimiter = rateLimit({ windowMs: 60_000, max: 10, message: { error: "Too many requests. Wait a minute and try again." } });

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.post("/api/analyze", analyzeLimiter, async (req, res) => {
  const text = String(req.body?.text || "").trim();
  if (text.length < 10) return res.status(400).json({ error: "Enter at least 10 characters of feedback." });
  if (text.length > 4000) return res.status(400).json({ error: "Feedback must be under 4,000 characters." });
  try {
    res.status(201).json(saveAnalysis(text, await analyze(text)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed. Try again." });
  }
});

app.get("/api/history", (_req, res) => res.json(listAnalyses()));

app.delete("/api/history/:id", (req, res) =>
  deleteAnalysis(Number(req.params.id)) ? res.status(204).end() : res.status(404).json({ error: "Not found." })
);

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "../client/dist");
app.use(express.static(dist));
app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));

// const PORT = process.env.PORT || 5001;
// app.listen(PORT, () => console.log(`Running on port ${PORT}`));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});