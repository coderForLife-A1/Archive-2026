export default function HeroStats({ stats }) {
  return (
    <header className="archive-header">
      <p className="eyebrow">PERSONAL FIELD NOTES / 2026</p>
      <h1>EKANSH PATIL <span>//</span> 2026 ARCHIVE</h1>
      <p className="archive-subtitle">
        Local-first AI, embedded hardware, and raw engineering friction — zero cloud APIs, zero highlight-reel fluff.
      </p>
      <div className="stats-strip" aria-label="2026 archive statistics">
        {stats.map((stat) => (
          <div className="stat-chip" key={stat.label} title={stat.detail}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-copy">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-detail">{stat.detail}</span>
            </span>
          </div>
        ))}
      </div>
    </header>
  );
}
