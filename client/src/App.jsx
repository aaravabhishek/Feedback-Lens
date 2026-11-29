import { useEffect, useState } from "react";
import AnalyzeForm from "./components/AnalyzeForm.jsx";
import ResultCard from "./components/ResultCard.jsx";
import History from "./components/History.jsx";
import { analyzeText, getHistory, removeAnalysis } from "./api.js";

export default function App() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getHistory().then(setHistory).catch((e) => setError(e.message));
  }, []);

  async function handleAnalyze(text) {
    setLoading(true);
    setError("");
    try {
      const saved = await analyzeText(text);
      setResult(saved);
      setHistory((h) => [saved, ...h]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    await removeAnalysis(id);
    setHistory((h) => h.filter((x) => x.id !== id));
    if (result?.id === id) setResult(null);
  }

  return (
    <>
      <nav className="navbar bg-body-tertiary border-bottom">
        <div className="container">
          <span className="navbar-brand fw-bold mb-0">Feedback Lens</span>
          <span className="text-secondary small">{history.length} saved</span>
        </div>
      </nav>

      <main className="container py-4 py-md-5">
        <h1 className="font-display text-4xl font-bold mb-2">What are your customers telling you?</h1>
        <p className="text-neu mb-4" style={{ maxWidth: "60ch" }}>
          Paste a review, email or support message. You get the sentiment, a one-line summary and a reply you can send.
        </p>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}

        <div className="row g-4">
          <div className="col-lg-6"><AnalyzeForm onSubmit={handleAnalyze} loading={loading} /></div>
          <div className="col-lg-6"><ResultCard result={result} /></div>
        </div>

        <History items={history} onSelect={setResult} onDelete={handleDelete} />
      </main>
    </>
  );
}
