import { timeline, certifications } from "../data/profile"

export default function Timeline() {
  return (
    <section id="experience" className="section section--alt">
      <div className="section__inner">
        <div className="section__head">
          <span className="section__num">04</span>
          <span className="badge badge--muted">Experience</span>
          <h2 className="section__title">Education &amp; experience</h2>
        </div>

        <ol className="rail">
          {timeline.map((entry) => (
            <li className="rail__item" key={entry.title}>
              <div className="rail__marker">
                <span className={`rail__dot rail__dot--${entry.type}`} />
              </div>
              <div className="rail__content">
                <p className="rail__period">{entry.period}</p>
                <h3 className="rail__title">{entry.title}</h3>
                <p className="rail__org">{entry.org}</p>
                {entry.points.length > 0 && (
                  <ul className="rail__points">
                    {entry.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="certs">
          <p className="certs__label">Certifications &amp; other credentials</p>
          <div className="certs__grid">
            {certifications.map((c) => (
              <div className="certs__card" key={c.name}>
                <p className="certs__name">{c.name}</p>
                <p className="certs__meta">
                  {c.org} · {c.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
