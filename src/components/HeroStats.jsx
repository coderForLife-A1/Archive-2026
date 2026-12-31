export default function HeroStats({ projects, goals }) {
  const shipped = projects.filter((project) => project.status === "Shipped").length;
  const experiments = projects.filter((project) => project.category === "Experiment").length;

  return (
    <div className="stats-panel" aria-label="Archive statistics">
      <div className="stats-panel-heading">
        <span>YEAR TO DATE</span>
        <span className="stats-spark" aria-hidden="true">✳</span>
      </div>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-value">{String(projects.length).padStart(2, "0")}</span>
          <span className="stat-label">PROJECTS</span>
        </div>
        <div className="stat">
          <span className="stat-value">{String(shipped).padStart(2, "0")}</span>
          <span className="stat-label">SHIPPED</span>
        </div>
        <div className="stat">
          <span className="stat-value">{String(experiments).padStart(2, "0")}</span>
          <span className="stat-label">EXPERIMENTS</span>
        </div>
        <div className="stat">
          <span className="stat-value">{String(goals.length).padStart(2, "0")}</span>
          <span className="stat-label">NEXT YEAR GOALS</span>
        </div>
      </div>
      <div className="stats-footnote"><span /> UPDATING AS I GO</div>
    </div>
  );
}
