import { useEffect } from "react";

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
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close project details">×</button>
        <p className="eyebrow">{project.category} <span className="modal-divider">/</span> {project.date}</p>
        <h2 id="modal-title">{project.title}</h2>
        <p className="modal-description">{project.details || project.description}</p>
        {project.stack?.length > 0 && (
          <div className="tag-list">
            {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
        )}
        {project.link && (
          <a className="text-link modal-link" href={project.link} target="_blank" rel="noreferrer">
            Visit project <span aria-hidden="true">↗</span>
          </a>
        )}
      </section>
    </div>
  );
}
