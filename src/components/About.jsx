import { about } from "../data/profile"

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__inner about">
        <div className="section__head">
          <span className="section__num">01</span>
          <span className="badge badge--muted">About</span>
          <h2 className="section__title">The short version</h2>
        </div>

        <div className="about__body">
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="about__aside">
            <div className="callout">
              <p className="callout__label">What's next</p>
              <p className="callout__text">{about.goals}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
