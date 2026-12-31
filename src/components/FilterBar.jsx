export default function FilterBar({ items, activeFilter, onFilterChange }) {
  const categories = [...new Set(items.map((item) => item.category))];
  const filters = ["All", ...categories];

  return (
    <div className="filter-bar" aria-label="Filter archive">
      {filters.map((filter) => (
        <button
          className={`filter-chip${activeFilter === filter ? " is-active" : ""}`}
          key={filter}
          type="button"
          aria-pressed={activeFilter === filter}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
          {filter === "All" && <span className="filter-count">{items.length}</span>}
        </button>
      ))}
    </div>
  );
}
