function CertificateCard({ certificate }) {
  const { title, institution, year, image, verificationUrl } = certificate

  return (
    <article className="certificate-card card card--white">
      <div className="certificate-card__image">
        {image ? (
          <img src={image} alt={`${title} certificate`} />
        ) : (
          <div className="certificate-card__placeholder">
            Certificate image
          </div>
        )}
      </div>
      <div className="certificate-card__content">
        <p className="certificate-card__institution">{institution}</p>
        <h5>{title}</h5>
        <p className="certificate-card__year">Completed: {year}</p>
        {verificationUrl ? (
          <a
            href={verificationUrl}
            className="btn-default"
            target="_blank"
            rel="noreferrer"
          >
            Verify Certificate
          </a>
        ) : (
          <span className="certificate-card__verification">Verification URL coming soon</span>
        )}
      </div>
    </article>
  )
}

export default CertificateCard
