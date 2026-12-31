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
  const [showOnlyWip, setShowOnlyWip] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isGraveyardOpen, setIsGraveyardOpen] = useState(false);

  const filteredProjects = useMemo(
    () => archive.items.filter((item) => {
      const matchesCategory = activeFilter === "All" || item.category === activeFilter;
      const matchesStatus = !showOnlyWip || item.status === "WIP";
      return matchesCategory && matchesStatus;
    }),
    [activeFilter, showOnlyWip],
  );

  return (
    <main className="page-shell font-sans">
      <HeroStats stats={archive.stats} />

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
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          showOnlyWip={showOnlyWip}
          onToggleWip={() => setShowOnlyWip((current) => !current)}
        />
        <BentoGrid items={filteredProjects} onSelect={setSelectedProject} />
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
