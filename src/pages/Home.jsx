import {
  site,
  about,
  projects,
  skills,
  experience,
} from '../data/portfolio'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Work from '../components/Work'
import About from '../components/About'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-svh bg-navy">
      <Navbar name={site.name} resumeUrl={site.resumeUrl} email={site.email} />
      <main>
        <Hero site={site} />
        <About about={about} site={site} />
        <Skills skills={skills} />
        <Work projects={projects} />
        <Experience experience={experience} />
        <Contact site={site} />
      </main>
      <Footer name={site.name} />
    </div>
  )
}
