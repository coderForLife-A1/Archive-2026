export default function GraveyardDrawer({ isOpen, projects, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="drawer-layer">
      <button className="drawer-backdrop" type="button" onClick={onClose} aria-label="Close graveyard" />
      <aside className="graveyard-drawer" role="dialog" aria-modal="true" aria-labelledby="graveyard-title">
        <div className="drawer-heading">
          <div>
            <p className="eyebrow">SOME IDEAS REST HERE</p>
            <h2 id="graveyard-title">The graveyard<span className="accent">.</span></h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close graveyard">×</button>
        </div>
        <p className="drawer-intro">Not every idea makes it to the finish line. These are still part of the process.</p>
        {projects.length === 0 ? (
          <div className="drawer-empty">
            <span aria-hidden="true">☾</span>
            <p>No abandoned ideas yet.</p>
            <small>Add an entry to the <code>graveyard</code> list in the archive data.</small>
          </div>
        ) : (
          <div className="graveyard-list">
            {projects.map((project) => (
              <article className="graveyard-item" key={project.id}>
                <span className="graveyard-date">{project.date}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.lesson && <p className="graveyard-lesson"><strong>Takeaway:</strong> {project.lesson}</p>}
              </article>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
