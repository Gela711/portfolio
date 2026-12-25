function SectionHeading({ title, description }) {
  return (
    <div className="heading">
      <div className="heading__shape" aria-hidden="true"></div>
      <div className="heading__content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default SectionHeading
