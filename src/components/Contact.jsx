import { useState } from "react"
import { profile } from "../data/profile"

const initialForm = { name: "", email: "", message: "" }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sent

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = "Please add your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email."
    if (!form.message.trim()) next.message = "Say a little about why you're reaching out."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setStatus("sent")
    setForm(initialForm)
  }

  return (
    <section id="contact" className="section">
      <div className="section__inner contact">
        <div className="section__head">
          <span className="section__num">05</span>
          <span className="badge badge--muted">Contact</span>
          <h2 className="section__title">Let's work together</h2>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <p className="contact__lead">
              Open to front-end roles, internships and freelance work. The fastest way to
              reach me is email — I'll usually reply within a day or two.
            </p>

            <ul className="contact__list">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>Phone</span>
                <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}>{profile.phone}</a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  github.com/HiraMeherban
                </a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/hira-meherban
                </a>
              </li>
            </ul>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
              {errors.name && <p className="field__error">{errors.name}</p>}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              {errors.email && <p className="field__error">{errors.email}</p>}
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} />
              {errors.message && <p className="field__error">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn--primary contact__submit">
              Send Message
            </button>

            {status === "sent" && (
              <p className="contact__success">
                Your email app should be opening — thanks for reaching out.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
