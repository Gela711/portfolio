import background from '../assets/images/bg/bg-1.jpg'
import { contactMethods } from '../data/contactMethods'

function Hero() {
  return (
    <section className="home vh-100" id="home" style={{ backgroundImage: `url(${background})` }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="home__content vh-100">
              <div className="home__social-media">
                <ul className="social-media">
                  {contactMethods.map(({ label, icon, href }) => {
                    const isExternal = href.startsWith('https://')

                    return (
                      <li className="social-media__item" key={label}>
                        <a
                          href={href}
                          className="social-media__link"
                          aria-label={label}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                        >
                          <i className={`bi ${icon}`} aria-hidden="true"></i>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="home__banner">
                <div className="banner">
                  <h6 className="banner__subtitle">Hello, I'm Gela Serda</h6>
                  <h1 className="banner__title">
                    <span>AI-Powered Full-Stack</span>
                    <br />
                    Application Developer
                  </h1>
                  <p className="banner__desc">
                    I build modern web applications using React, Node.js, databases and AI-powered
                    integrations. Recently completed the Evangadi Tech Bootcamp.
                  </p>
                  <div className="banner__actions">
                    <a href="#contact" className="btn-default">
                      <i className="bi bi-envelope-fill"></i>
                      <span> Hire Me</span>
                    </a>
                    <a href="#portfolio" className="btn-default btn-default--outline">
                      <i className="bi bi-grid-fill"></i>
                      <span> View Projects</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="home__info">
                <div className="info">
                  <div className="info__item">
                    <p className="mb-0">Email:</p>
                    <p className="mb-0">gelaserda5@gmail.com</p>
                  </div>
                  <div className="info__item">
                    <p className="mb-0">Phone:</p>
                    <p className="mb-0">+1978-549-5171</p>
                  </div>
                  <div className="info__item">
                    <p className="mb-0">Location:</p>
                    <p className="mb-0">boston, USA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
