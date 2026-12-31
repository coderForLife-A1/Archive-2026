import { useMemo, useState } from "react";
import archive from "./data/archive_2026.json";
import BentoGrid from "./components/BentoGrid.jsx";
import FilterBar from "./components/FilterBar.jsx";
import Goals2027 from "./components/Goals2027.jsx";
import GraveyardDrawer from "./components/GraveyardDrawer.jsx";
import HeroStats from "./components/HeroStats.jsx";
import ProjectModal from "./components/ProjectModal.jsx";

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isGraveyardOpen, setIsGraveyardOpen] = useState(false);

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All"
        ? archive.projects
        : archive.projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Archive 2026 home">
          <span className="wordmark-mark">A</span>
          <span>EKANSH<span className="wordmark-muted">.ARCHIVE</span></span>
        </a>
        <span className="topbar-year">INDEPENDENTLY COLLECTED · 2026</span>
      </header>

      <section id="home" className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> A YEAR IN PROGRESS</p>
          <h1>Building things.<br /><span>Learning out loud.</span></h1>
          <p className="hero-description">
            {archive.description}
          </p>
          <a className="text-link" href="#archive">Explore the archive <span aria-hidden="true">↓</span></a>
        </div>
        <HeroStats projects={archive.projects} goals={archive.goals2027} />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <span className="hero-index" aria-hidden="true">01 / 26</span>
      </section>

      <section id="archive" className="archive-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>Things I made<span className="accent">.</span></h2>
          </div>
          <button className="quiet-button" onClick={() => setIsGraveyardOpen(true)}>
            <span aria-hidden="true">↗</span> The graveyard
            <span className="button-count">{archive.graveyard.length}</span>
          </button>
        </div>
        <FilterBar
          projects={archive.projects}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <BentoGrid projects={filteredProjects} onSelect={setSelectedProject} />
      </section>

      <Goals2027 goals={archive.goals2027} />

      <footer className="footer">
        <span>AN OPEN NOTEBOOK, NOT A FINISHED STORY.</span>
        <span>MADE BY EKANSH · 2026</span>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <GraveyardDrawer
        isOpen={isGraveyardOpen}
        projects={archive.graveyard}
        onClose={() => setIsGraveyardOpen(false)}
      />
    </main>
  );
}
