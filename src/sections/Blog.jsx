import SectionHeading from '../components/SectionHeading'
import blog1 from '../assets/images/blog/1.jpg'
import blog2 from '../assets/images/blog/2.jpg'
import blog3 from '../assets/images/blog/3.jpg'
import blog4 from '../assets/images/blog/4.jpg'

const posts = [
  [blog1, "What's The Different Between Graphic And Web Design"],
  [blog2, 'How To Create Successful Website For Your Business'],
  [blog3, 'What Is Imposter Syndrome? And How You Can Beat It!'],
  [blog4, '5 Best Tools Will Help You To Grow Your Mobile App'],
]

function Blog() {
  return (
    <section className="blog section section--white" id="blog">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <SectionHeading
              title="My Blog"
              description="The Last Posts About Graphic And Web Design."
            />
          </div>
        </div>
        <div className="row">
          {posts.map(([image, title]) => (
            <div className="col-lg-6 col-md-6" key={title}>
              <article className="article card card--white">
                <div className="article__image">
                  <img className="article__image__img" src={image} alt={`${title} article thumbnail`} />
                </div>
                <div className="article__content">
                  <div className="article__content__meta">
                    <a href="#blog" className="category">web design</a>
                    <div className="date">
                      <span>Jan 13, 2024</span>
                      <span className="dot"></span>
                      <span>3 Min Read</span>
                    </div>
                  </div>
                  <h4 className="article__content__title">
                    <a href="#blog">{title}</a>
                  </h4>
                  <a className="btn-default" href="#blog">
                    <span>Read More</span>
                    <i className="bi bi-arrow-up-right-circle"></i>
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
