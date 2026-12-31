import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";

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
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close project details"><X size={18} /></button>
        <p className="eyebrow">{project.category} <span className="modal-divider">/</span> {project.date}</p>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-description">{project.summary}</p>
        {project.stack?.length > 0 && (
          <div className="tag-list">
            {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
        )}
        <div className="friction-note">
          <p className="eyebrow">WHAT BROKE / WHAT'S UNFINISHED</p>
          <p>{project.friction}</p>
        </div>
        {project.link && (
          <a className="text-link modal-link" href={project.link} target="_blank" rel="noreferrer">
            Visit project <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </section>
    </div>
  );
}
