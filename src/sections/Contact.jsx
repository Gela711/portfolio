import SectionHeading from '../components/SectionHeading'
import ContactCard from '../components/ContactCard'
import { contactMethods } from '../data/contactMethods'

function Contact() {
  return (
    <section className="contact section section--light" id="contact">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="Contact Me"
              description="Feel Free To Contact Me Any Time"
            />
          </div>
        </div>
        <div className="row">
          {contactMethods.map((method) => (
            <div className="col-xl-3 col-sm-6" key={method.label}>
              <ContactCard {...method} />
            </div>
          ))}
        </div>
        <div className="row">
          <div className="col-xl-7">
            <form className="contact-form needs-validation card card--white" noValidate>
              <div className="row">
                <div className="col-md-6 mb-24">
                  <input
                    type="text"
                    name="name"
                    aria-label="Your name"
                    className="form-control contact-form__input"
                    placeholder="Enter Your Name"
                    required
                  />
                </div>
                <div className="col-md-6 mb-24">
                  <input
                    type="email"
                    name="email"
                    aria-label="Your email address"
                    className="form-control contact-form__input"
                    placeholder="Enter Your Email"
                    required
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12 mb-24">
                  <input
                    type="text"
                    name="subject"
                    aria-label="Message subject"
                    className="form-control contact-form__input"
                    placeholder="Enter Your Subject"
                    required
                  />
                </div>
                <div className="col-lg-12 mb-24">
                  <textarea
                    name="message"
                    aria-label="Your message"
                    className="form-control contact-form__input"
                    rows="5"
                    placeholder="Enter Your Message"
                    required
                  ></textarea>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn-default">
                    <i className="bi bi-send-fill"></i>
                    <span> Send Message</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="col-xl-5">
            <div className="contact__info card card--white">
              <h4>Let's talk about everything!</h4>
              <p>Reach me through one of the contact options above or use the contact form.</p>
              <div className="contact__info__items">
                <div className="contact-item">
                  <p className="contact-item__name">Phone:</p>
                  <p className="contact-item__text">
                    <i className="bi bi-telephone-fill contact-item__text__icon"></i>
                    <span>+1978-549-5171</span>
                  </p>
                </div>
                <div className="contact-item">
                  <p className="contact-item__name">Email:</p>
                  <p className="contact-item__text">
                    <i className="bi bi-envelope-fill contact-item__text__icon"></i>
                    <span>gelaserda5@gmail.com</span>
                  </p>
                </div>
                <div className="contact-item">
                  <p className="contact-item__name">Address:</p>
                  <p className="contact-item__text">
                    <i className="bi bi-geo-alt-fill contact-item__text__icon"></i>
                    <span>10 ceader st leominster USA.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
