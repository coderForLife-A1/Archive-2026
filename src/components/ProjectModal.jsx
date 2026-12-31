import { useEffect } from "react";
import { AlertTriangle, ArrowUpRight, X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close project details">
          <X size={18} />
        </button>
        <p className="eyebrow">{project.category} <span className="modal-divider">/</span> {project.date}</p>
        <div className="modal-title-row">
          <h2 id="modal-title">{project.title}</h2>
          <span className={`card-status status-${project.status.toLowerCase()}`}>{project.status}</span>
        </div>
        <p className="modal-description">{project.summary}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
        <div className="friction-note">
          <div className="friction-heading">
            <AlertTriangle size={14} aria-hidden="true" />
            <span>// Reality Check / Friction</span>
          </div>
          <p>{project.friction}</p>
        </div>
        {project.link === "#" ? (
          <span className="project-link is-disabled" aria-disabled="true">
            Link coming soon <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        ) : (
          <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
            Open project <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </section>
    </div>
  );
}
