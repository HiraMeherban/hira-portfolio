import { useState } from "react"
import { projects } from "../data/profile"
import ProjectCard from "./ProjectCard"

const INITIAL_COUNT = 4

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT)

  return (
    <section id="projects" className="section">
      <div className="section__inner">
        <div className="section__head">
          <span className="section__num">03</span>
          <span className="badge badge--muted">Projects</span>
          <h2 className="section__title">Selected work</h2>
        </div>

        <div className="project-grid">
          {visible.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.slug} />
          ))}
        </div>

        {projects.length > INITIAL_COUNT && (
          <div className="project-grid__toggle">
            <button className="btn btn--ghost" onClick={() => setShowAll((s) => !s)}>
              {showAll ? "Show fewer projects" : `Show all ${projects.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
