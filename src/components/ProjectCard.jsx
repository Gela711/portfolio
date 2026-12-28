function ProjectCard({ project }) {
  const {
    title,
    subtitle,
    description,
    technologies,
    repositoryUrl,
    liveUrl,
    image,
    legacy,
  } = project

  return (
    <div className="col-xl-4 col-lg-6 col-md-6">
      <article className="portfolio-item project-card card card--light">
        <div className="project-card__image">
          {image ? (
            <img className="portfolio-item__image__img" src={image} alt={`${title} thumbnail`} />
          ) : (
            <div className="project-card__placeholder" role="img" aria-label={`${title} thumbnail placeholder`}>
              <i className="bi bi-image" aria-hidden="true"></i>
              <span>Project thumbnail coming soon</span>
            </div>
          )}
        </div>

        <div className="portfolio-item__content">
          <div className="portfolio-item__content__info">
            <h5 className="portfolio-item__content__title">{title}</h5>
            {subtitle && <p className="portfolio-item__content__subtitle">{subtitle}</p>}
          </div>
        </div>

        <p className="project-card__description">{description}</p>

        <div className="project-card__technologies">
          <strong>Technologies:</strong>
          {technologies.length > 0 ? (
            <ul>
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          ) : (
            <span>To be confirmed</span>
          )}
        </div>

        <div className="project-card__links">
          {repositoryUrl ? (
            <a className="btn-read-more" href={repositoryUrl} target="_blank" rel="noopener noreferrer">
              <i className="bi bi-github" aria-hidden="true"></i> GitHub
            </a>
          ) : (
            <span className="project-card__link-placeholder"></span>
          )}
          {liveUrl ? (
            <a className="btn-read-more" href={liveUrl} target="_blank" rel="noopener noreferrer">
              <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i> Live Demo
            </a>
          ) : (
            <span className="project-card__link-placeholder"></span>
          )}
        </div>

        {legacy && (
          <span className="project-card__legacy-note"></span>
        )}
      </article>
    </div>
  )
}

export default ProjectCard
