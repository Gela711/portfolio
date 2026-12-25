import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Portfolio() {
  return (
    <section className="portfolio section section--white" id="portfolio">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="My Portfolio"
              description="Selected projects and portfolio work."
            />
          </div>
        </div>
        <div className="row portfolio__items">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
