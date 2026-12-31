import { ArrowUpRight } from "lucide-react";

export default function BentoGrid({ items, onSelect }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p className="eyebrow">NO MATCHES</p>
        <h3>Nothing in this slice of the archive.</h3>
        <p>Try another category or turn off the WIP-only filter.</p>
      </div>
    );
  }

  return (
    <div className="bento-grid">
      {items.map((item) => (
        <button
          className="project-card"
          key={item.id}
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`View ${item.title} details`}
        >
          <span className="card-topline">
            <span className="card-category">{item.category}</span>
            <span className={`card-status status-${item.status.toLowerCase()}`}>{item.status}</span>
          </span>
          <span className="card-date">{item.date}</span>
          <span className="card-title">{item.title}</span>
          <span className="card-description">{item.summary}</span>
          <span className="card-footer">
            <span className="card-stack">
              {item.stack.slice(0, 3).map((tag) => (
                <span className="stack-pill" key={tag}>{tag}</span>
              ))}
            </span>
            <ArrowUpRight className="card-arrow" size={16} aria-hidden="true" />
          </span>
        </button>
      ))}
    </div>
  );
}
