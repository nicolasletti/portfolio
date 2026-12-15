import { projects } from '../../data/projects'
import './projects.css'

function Projects() {
  return (
    <section className="projects-section" id="projetos">
      <h2>Projetos em Destaque<span className="title-dot">.</span></h2>
      <div className="div">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.name}</h3>
            <p>{project.subtitle}</p>
            {project.image && <img src={project.image} alt={project.imageAlt ?? project.name} />}
            <button>Ver Mais</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
