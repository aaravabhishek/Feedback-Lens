import { useState } from "react";

export default function AnalyzeForm({ onSubmit, loading }) {
  const [text, setText] = useState("");

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 h-full">
      <label htmlFor="feedback" className="font-display font-bold text-lg mb-2 d-block">Customer feedback</label>
      <textarea
        id="feedback"
        className="form-control mb-3"
        rows={9}
        maxLength={4000}
        placeholder="The checkout was fast, but the app crashed twice when I tried to apply a coupon…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="d-flex justify-content-between align-items-center">
        <span className="text-neu small">{text.length} / 4000</span>
        <button className="btn btn-primary px-4" disabled={loading || text.trim().length < 10} onClick={() => onSubmit(text)}>
          {loading ? (<><span className="spinner-border spinner-border-sm me-2" />Analyzing</>) : "Analyze feedback"}
        </button>
      </div>
    </div>
  );
}
