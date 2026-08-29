import { useState, useMemo } from "react"
import { skills } from "../data/profile"

export default function Skills() {
  const categories = useMemo(() => ["All", ...skills.map((s) => s.category)], [])
  const [active, setActive] = useState("All")

  const visible =
    active === "All" ? skills : skills.filter((s) => s.category === active)

  return (
    <section id="skills" className="section section--alt">
      <div className="section__inner">
        <div className="section__head">
          <span className="section__num">02</span>
          <span className="badge badge--muted">Skills</span>
          <h2 className="section__title">What I work with</h2>
        </div>

        <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`chip ${active === cat ? "chip--active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skill-groups">
          {visible.map((group) => (
            <div className="skill-group" key={group.category}>
              <p className="skill-group__title">{group.category}</p>
              <div className="skill-tiles">
                {group.items.map((item) => (
                  <div className="skill-tile" key={item.name}>
                    <div className="skill-tile__top">
                      <span className="skill-tile__name">{item.name}</span>
                      <span className="skill-tile__value">{item.level}%</span>
                    </div>
                    <div className="skill-tile__bar">
                      <span
                        className="skill-tile__bar-fill"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
