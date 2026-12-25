import SectionHeading from '../components/SectionHeading'

const services = [
  {
    icon: 'bi-window-stack',
    title: 'Full-Stack Web Development',
    description: 'Responsive web applications built across frontend and backend layers.',
  },
  {
    icon: 'bi-stars',
    title: 'AI-Powered Application Development',
    description: 'Applications enhanced with AI features and AI API integrations.',
  },
  {
    icon: 'bi-code-slash',
    title: 'Frontend Development',
    description: 'Interactive user interfaces using React, JavaScript, HTML, CSS and Bootstrap.',
  },
  {
    icon: 'bi-hdd-network',
    title: 'Backend and API Development',
    description: 'Server-side application development with Node.js, Express and REST APIs.',
  },
  {
    icon: 'bi-database',
    title: 'Database Integration',
    description: 'Application data integration using MySQL.',
  },
]

function Services() {
  return (
    <section className="services section section--light" id="services">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="My Services"
              description="Web and application development services."
            />
          </div>
        </div>
        <div className="row">
          {services.map(({ icon, title, description }) => (
            <div className="col-xl-4 col-lg-6 col-md-6" key={title}>
              <article className="service service-card card card--white">
                <i className={`service-card__icon bi ${icon}`} aria-hidden="true"></i>
                <div className="service__content">
                  <h5 className="service__content__title">{title}</h5>
                  <p className="service__content__desc">{description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
