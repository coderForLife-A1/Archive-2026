import { SlidersHorizontal } from "lucide-react";

const categories = ["All", "Local-First AI", "Hardware", "Data & Research"];

export default function FilterBar({
  activeFilter,
  onFilterChange,
  showOnlyWip,
  onToggleWip,
}) {
  return (
    <div className="filter-row">
      <div className="filter-bar" aria-label="Filter archive by category">
        {categories.map((category) => (
          <button
            className={`filter-chip${activeFilter === category ? " is-active" : ""}`}
            key={category}
            type="button"
            aria-pressed={activeFilter === category}
            onClick={() => onFilterChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <button
        className={`wip-toggle${showOnlyWip ? " is-active" : ""}`}
        type="button"
        aria-pressed={showOnlyWip}
        onClick={onToggleWip}
      >
        <SlidersHorizontal size={14} aria-hidden="true" />
        WIP only
        <span className="toggle-track" aria-hidden="true"><span /></span>
      </button>
    </div>
  );
}
