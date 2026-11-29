const TONE = {
  positive: "text-pos bg-green-50",
  neutral: "text-neu bg-slate-100",
  negative: "text-neg bg-red-50",
};

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="bg-white rounded-xl border border-dashed border-slate-300 p-4 h-full flex items-center justify-center text-neu text-center">
        Your analysis appears here. Paste some feedback and select Analyze feedback.
      </div>
    );
  }

  const pct = Math.round(((result.score + 1) / 2) * 100);
  const barColor = result.sentiment === "positive" ? "bg-pos" : result.sentiment === "negative" ? "bg-neg" : "bg-neu";

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 h-full">
      <div className="flex items-center justify-between mb-3">
        <span className={`px-3 py-1 rounded-full font-semibold capitalize ${TONE[result.sentiment]}`}>{result.sentiment}</span>
        <span className="text-neu small">via {result.engine}</span>
      </div>

      <div className="mb-3">
        <div className="flex justify-between small text-neu mb-1"><span>Negative</span><span>Positive</span></div>
        <div className="h-2 rounded-full bg-slate-200 overflow-hidden" role="img" aria-label={`Sentiment score ${result.score.toFixed(2)}`}>
          <div className={`h-full ${barColor}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <h2 className="font-display text-base font-bold mb-1">Summary</h2>
      <p>{result.summary}</p>

      {result.topics.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {result.topics.map((t) => (
            <span key={t} className="px-2 py-1 rounded bg-slate-100 small">{t}</span>
          ))}
        </div>
      )}

      <h2 className="font-display text-base font-bold mb-1">Suggested reply</h2>
      <p className="border-l-4 border-signal pl-3 mb-3">{result.reply}</p>
      <button className="btn btn-outline-primary btn-sm" onClick={() => navigator.clipboard.writeText(result.reply)}>Copy reply</button>
    </div>
  );
}
