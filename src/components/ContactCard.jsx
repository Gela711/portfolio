function ContactCard({ label, value, href, icon }) {
  const isExternal = href.startsWith('https://')

  return (
    <a
      className="contact-card card card--white"
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
    >
      <span className="contact-card__icon">
        <i className={`bi ${icon}`} aria-hidden="true"></i>
      </span>
      <span className="contact-card__label">{label}</span>
      <span className="contact-card__value">{value}</span>
    </a>
  )
}

export default ContactCard
