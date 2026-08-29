import { useEffect, useState } from "react"
import { profile } from "../data/profile"

const LINKS = [
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "contact", num: "05", label: "Contact" },
]

export default function Sidebar({ theme, toggleTheme }) {
  const [active, setActive] = useState("about")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="topbar">
        <a href="#hero" className="topbar__mark">
          {profile.name}
        </a>
        <div className="topbar__actions">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            className="topbar__burger"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <aside className={`sidebar ${open ? "sidebar--open" : ""}`} id="top">
        <div className="sidebar__head">
          <p className="sidebar__eyebrow">Front-End Web Developer</p>
          <h1 className="sidebar__name">{profile.name}</h1>
          <p className="sidebar__tagline">{profile.tagline}</p>
        </div>

        <nav className="sidebar__nav" aria-label="Section navigation">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`sidebar__link ${active === link.id ? "is-active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <span className="sidebar__link-line" />
              <span className="sidebar__link-num">{link.num}</span>
              <span className="sidebar__link-label">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar__foot">
          <div className="sidebar__socials">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
          <div className="sidebar__theme">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <span>{theme === "dark" ? "Dark mode" : "Light mode"}</span>
          </div>
        </div>
      </aside>
    </>
  )
}

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <span className={`theme-toggle__track ${theme === "dark" ? "is-dark" : ""}`}>
        <span className="theme-toggle__thumb" />
      </span>
    </button>
  )
}
