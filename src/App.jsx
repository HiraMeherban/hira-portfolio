import { useTheme } from "./hooks/useTheme"
import Sidebar from "./components/Sidebar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Timeline from "./components/Timeline"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import "./App.css"

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="shell">
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      <div className="content">
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
