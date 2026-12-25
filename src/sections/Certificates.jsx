import SectionHeading from '../components/SectionHeading'
import CertificateCard from '../components/CertificateCard'
import { certificates } from '../data/certificates'

function Certificates() {
  return (
    <section className="certificates section section--white" id="certificates">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="Certificates"
              description="Professional certificate and training credentials."
            />
          </div>
        </div>
        <div className="row justify-content-center">
          {certificates.map((certificate) => (
            <div className="col-xl-6 col-lg-8" key={certificate.title}>
              <CertificateCard certificate={certificate} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates
