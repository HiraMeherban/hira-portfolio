import { profile } from "../data/profile"

const STATS = [
  { value: "6th", label: "Semester — BS Software Engineering" },
  { value: "8+", label: "Projects built & shipped" },
  { value: "1", label: "Front-end internship completed" },
]

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <h2 className="hero__statement">
        I build interfaces that are clean, responsive, and{" "}
        <span className="hero__statement-accent">easy to trust.</span>
      </h2>
      <p className="hero__intro">{profile.intro}</p>

      <div className="hero__cta">
        <a href="#projects" className="btn btn--primary">
          View Projects
        </a>
        <a href="#contact" className="btn btn--ghost">
          Contact Me
        </a>
      </div>

      <div className="hero__stats">
        {STATS.map((s) => (
          <div className="hero__stat" key={s.label}>
            <p className="hero__stat-value">{s.value}</p>
            <p className="hero__stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
