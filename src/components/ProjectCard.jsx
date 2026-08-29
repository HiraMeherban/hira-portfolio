export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <div className="project-card__head">
        <span className="project-card__index">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="project-card__name">{project.name}</h3>
      </div>

      <p className="project-card__desc">{project.description}</p>

      <ul className="project-card__tech">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-card__links">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="project-card__link">
            GitHub ↗
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="project-card__link">
            Live Demo ↗
          </a>
        )}
      </div>
    </article>
  )
}
