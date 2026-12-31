import { ChevronDown, Terminal } from "lucide-react";

export default function GraveyardDrawer({ entries }) {
  return (
    <details className="graveyard-section">
      <summary className="graveyard-summary">
        <span className="graveyard-title">
          <Terminal size={15} aria-hidden="true" />
          <span>// 2026 Graveyard &amp; Debug Logs</span>
        </span>
        <span className="graveyard-summary-meta">
          <span>{String(entries.length).padStart(2, "0")} ENTRIES</span>
          <ChevronDown className="graveyard-chevron" size={16} aria-hidden="true" />
        </span>
      </summary>
      <div className="graveyard-logs">
        {entries.map((entry, index) => (
          <article className="graveyard-log" key={entry.id}>
            <div className="graveyard-log-meta">
              <span className="log-index">[{String(index + 1).padStart(2, "0")}]</span>
              <span>{entry.date}</span>
              <span className="log-level">DEBUG LOG</span>
            </div>
            <h3>{entry.title}</h3>
            <p>{entry.friction}</p>
          </article>
        ))}
      </div>
    </details>
  );
}
