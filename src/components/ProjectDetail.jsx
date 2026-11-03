import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import { projects, site } from '../data/portfolio'
import Navbar from './Navbar'
import Footer from './Footer'
import ProjectGallery from './ProjectGallery'
import ScrollReveal from './ScrollReveal'

const ease = [0.22, 1, 0.36, 1]

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <div className="min-h-svh bg-navy">
        <Navbar name={site.name} resumeUrl={site.resumeUrl} email={site.email} />
        <div className="flex min-h-svh flex-col justify-center px-5">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-ink">Project not found</h1>
            <Link to="/#work" className="mt-6 inline-flex text-sm font-semibold text-accent-soft">
              ← Back to projects
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const cover = project.gallery?.[0]

  return (
    <div className="min-h-svh bg-navy">
      <Navbar name={site.name} resumeUrl={site.resumeUrl} email={site.email} />
      <main>
        <section className="bg-navy-2 px-5 pb-12 pt-28 sm:px-8 lg:px-10 lg:pt-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
            >
              <Link
                to="/#work"
                className="inline-flex text-sm font-semibold text-mute transition hover:text-ink"
              >
                ← Back to projects
              </Link>

              <p className="mt-8 text-sm font-semibold text-accent-soft">
                Case study · {project.year}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,6vw,4rem)] font-extrabold leading-tight tracking-tight text-ink">
                {project.name}
              </h1>
              <p className="mt-3 text-base text-mute sm:text-lg">{project.role}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
                {project.pitch}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-bright"
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            </motion.div>

            {cover ? (
              <motion.div
                className="mt-10 overflow-hidden rounded-2xl border border-line"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease }}
              >
                <img
                  src={cover.src}
                  alt={cover.alt}
                  className="max-h-[28rem] w-full object-cover object-top"
                />
              </motion.div>
            ) : null}
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto grid max-w-6xl gap-14">
            <ScrollReveal>
              <dl className="grid grid-cols-1 gap-6 rounded-2xl border border-line bg-panel px-6 py-7 sm:grid-cols-3 sm:gap-8 sm:px-8">
                {project.outcomes.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-mute uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Overview</h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-mute sm:text-lg">
                {project.overview}
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <ProjectGallery images={project.gallery} projectName={project.name} />
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                The challenge
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-mute sm:text-lg">
                {project.challenge}
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                What I built
              </h2>
              <ul className="mt-5 max-w-3xl space-y-3">
                {project.contribution.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-mute">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Stack</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-line bg-panel px-3 py-1.5 text-sm font-semibold text-slate"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Results</h2>
              <ul className="mt-5 max-w-3xl space-y-3">
                {project.results.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-mute">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal className="rounded-2xl border border-line bg-panel px-7 py-8">
              <p className="text-sm text-mute">Want to talk about a similar build?</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-bright"
              >
                Email me
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer name={site.name} />
    </div>
  )
}
