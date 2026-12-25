import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { skillCategories } from '../data/skills'

function Skills() {
  return (
    <section className="skills section section--white" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="Skills"
              description="Technologies used in my application development training."
            />
          </div>
        </div>
        <div className="row">
          {skillCategories.map((category) => (
            <div className="col-xl-4 col-lg-6 col-md-6" key={category.title}>
              <SkillCard
                title={category.title}
                icon={category.icon}
                skills={category.skills}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
