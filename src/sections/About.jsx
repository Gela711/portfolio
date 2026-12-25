// import profileImage from '../assets/images/about/me.jpg'
import cvFile from '../assets/images/cv.pdf'
import SectionHeading from '../components/SectionHeading'
import gela from '../assets/images/gela.jpeg'

function About() {
  return (
    <section className="about section section--white" id="about">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="About me"
              description="A short introduction to my work and training."
            />
          </div>
        </div>
        <div className="row">
          <div className="col-xl-5 mb-24">
            <div className="profile card card--img">
              <img src={gela} alt="Gela Serda" className="profile__img" />
            </div>
          </div>
          <div className="col-xl-7">
            <div className="details card card--light">
              <h3 className="details__title">
                Hello,<br />I'm Gela Serda, an AI-Powered Full-Stack Application Developer
              </h3>
              <p className="details__desc">
                I develop responsive web applications across the frontend and backend, with experience
                in React and Vite, JavaScript ES6+, Bootstrap, Node.js, Express.js, REST APIs,
                authentication, MySQL and AI API integration.
              </p>
              <p className="details__desc">
                I completed the AI-Powered Full-Stack Application Development certificate
                program at Evangadi Tech Bootcamp. I am based in the USA and available for professional
                opportunities.
              </p>
              <ul className="details__list">
                <li><span>Phone:</span> +1978-549-5171</li>
                <li><span>Email:</span> gelaserda5@gmail.com</li>
                <li><span>Nationality:</span> Ethiopian</li>
                <li><span>Address:</span> 10 ceder st USA</li>
                <li><span>Skype:</span> Gela A Serda</li>
                <li><span>Freelancer:</span> Available</li>
              </ul>
              <div className="details__btn">
                <a href={cvFile} className="btn-default" download>
                  <i className="bi bi-cloud-arrow-down-fill"></i>
                  <span> Download My CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
