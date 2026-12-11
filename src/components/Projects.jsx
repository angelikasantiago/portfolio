import { projects } from '../data/siteData'
import Icon from './Icon'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Projects() {
  const reveal = useScrollReveal('fade-up')
  const projectsReveal = useScrollReveal('fade-up', 100)

  return (
    <section id="projects" className="section projects">
      <div {...reveal} className={`wrap ${reveal.className}`}>
        <h2 className="section-heading">Projects</h2>
        {/* <p className="projects-intro">
          A collection of websites and digital platforms across commerce, content, community, and healthcare.
        </p> */}
        <div
          {...projectsReveal}
          className={`projects-container grid gap-6 md:grid-cols-2 desktop:grid-cols-3 ${projectsReveal.className}`}
        >
          {projects.map(project => (
            <article key={project.name} className="projects-card">
              <div className="projects-card-media">
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
              </div>
              <div className="projects-card-body">
                <span className="projects-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p className="projects-description">{project.description}</p>
                {project.role && <p className="projects-role">Role: {project.role}</p>}
                {project.url ? (
                  <a
                    className="projects-action"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} website`}
                  >
                    <span>Visit Website</span>
                    <Icon name="link" />
                  </a>
                ) : (
                  <span className="projects-action projects-action-pending">
                    Project link to be added
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
