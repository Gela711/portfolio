import SectionHeading from '../components/SectionHeading'
import { education, experience } from '../data/resume'

function Resume() {
  return (
    <section className="resume section section--light" id="resume">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="Resume"
              description="Verified education and professional training."
            />
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="timeline card card--white">
              <h4 className="timeline__single__title">Education & Training</h4>
              {education.map((item) => (
                <div className="timeline__item" key={item.title}>
                  <div className="timeline__item__content">
                    <h6>{item.title}</h6>
                    <p>{item.institution}</p>
                    <div>{item.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="timeline card card--white">
              <h4 className="timeline__single__title">Professional Experience</h4>
              {experience.length > 0 ? (
                experience.map((item) => (
                  <div className="timeline__item" key={item.title}>
                    <div className="timeline__item__content">
                      <h6>{item.title}</h6>
                      <p>{item.organization}</p>
                      <div>{item.period}</div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="resume__empty">
                  Professional experience details will be added when verified.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
