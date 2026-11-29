const DOT = { positive: "bg-pos", neutral: "bg-neu", negative: "bg-neg" };

export default function History({ items, onSelect, onDelete }) {
  return (
    <section className="mt-5">
      <h2 className="font-display text-2xl font-bold mb-3">History</h2>
      {items.length === 0 ? (
        <p className="text-neu">Nothing saved yet. Each analysis you run is stored here.</p>
      ) : (
        <div className="table-responsive bg-white rounded-xl border border-slate-200">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr><th>Sentiment</th><th>Summary</th><th>Topics</th><th>Date</th><th /></tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} role="button" onClick={() => onSelect(it)}>
                  <td><span className={`inline-block w-2.5 h-2.5 rounded-full mr-2 ${DOT[it.sentiment]}`} />{it.sentiment}</td>
                  <td style={{ maxWidth: 360 }} className="text-truncate">{it.summary}</td>
                  <td>{it.topics.join(", ")}</td>
                  <td className="text-nowrap">{new Date(it.created_at + "Z").toLocaleDateString()}</td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      aria-label={`Delete analysis ${it.id}`}
                      onClick={(e) => { e.stopPropagation(); onDelete(it.id); }}
                    >Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
