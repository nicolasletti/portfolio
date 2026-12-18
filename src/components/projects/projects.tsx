import { projects } from '../../data/projects'
import './projects.css'

function Projects() {
  return (
    <section className="projects-section" id="projetos">
      <h2>Projetos em Destaque<span className="title-dot">.</span></h2>
      <div className="div">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-card__header">
              <h3>{project.name}</h3>
              {project.demoUrl && (
                <a
                  className="btn btn--outline btn--sm"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver Mais
                </a>
              )}
            </div>
            <p className="project-card__description">{project.subtitle}</p>
            {project.image && <img src={project.image} alt={project.imageAlt ?? project.name} />}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
