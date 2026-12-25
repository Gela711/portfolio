function SkillCard({ title, icon, skills }) {
  return (
    <article className="skill-card card card--white">
      <div className="skill-card__header">
        <i className={`bi ${icon}`} aria-hidden="true"></i>
        <h5>{title}</h5>
      </div>
      <ul className="skill-card__list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  )
}

export default SkillCard
