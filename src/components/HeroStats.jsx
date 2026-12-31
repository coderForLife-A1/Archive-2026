export default function HeroStats({ stats }) {
  return (
    <div className="stats-panel" aria-label="Archive statistics">
      <div className="stats-panel-heading">
        <span>YEAR TO DATE</span>
        <span className="stats-spark" aria-hidden="true">✳</span>
      </div>
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat" key={stat.label} title={stat.detail}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-detail">{stat.detail}</span>
          </div>
        ))}
      </div>
      <div className="stats-footnote"><span /> UPDATING AS I GO</div>
    </div>
  );
}
