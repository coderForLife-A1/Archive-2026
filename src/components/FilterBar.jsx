export default function FilterBar({ projects, activeFilter, onFilterChange }) {
  const categories = [...new Set(projects.map((project) => project.category))];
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
          {filter === "All" && <span className="filter-count">{projects.length}</span>}
        </button>
      ))}
    </div>
  );
}
