export default function BentoGrid({ projects, onSelect }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <p className="eyebrow">ROOM TO GROW</p>
        <h3>The first entry is waiting.</h3>
        <p>Add your projects and experiments to <code>src/data/archive_2026.json</code> to start filling the archive.</p>
      </div>
    );
  }

  return (
    <div className="bento-grid">
      {projects.map((project, index) => (
        <button
          className={`project-card project-card-${index % 4}`}
          key={project.id}
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`View ${project.title}`}
        >
          <span className="card-topline">
            <span className="card-category">{project.category}</span>
            <span className={`card-status status-${project.status?.toLowerCase()}`}>{project.status}</span>
          </span>
          <span className="card-symbol" aria-hidden="true">{project.symbol || "✳"}</span>
          <span className="card-content">
            <span className="card-date">{project.date}</span>
            <span className="card-title">{project.title}</span>
            <span className="card-description">{project.description}</span>
          </span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </button>
      ))}
    </div>
  );
}
