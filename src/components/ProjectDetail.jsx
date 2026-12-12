import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import { projects, site } from '../data/portfolio'
import Navbar from './Navbar'
import Footer from './Footer'
import ProjectGallery from './ProjectGallery'
import ScrollReveal from './ScrollReveal'
import StackGrid from './StackGrid'

const ease = [0.22, 1, 0.36, 1]

export default function ProjectDetail() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <div className="flex min-h-svh flex-col bg-navy">
        <Navbar resumeUrl={site.resumeUrl} email={site.email} />
        <main className="flex flex-1 flex-col justify-center px-5 py-28">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-bold text-ink">Project not found</h1>
            <Link
              to="/#work"
              className="mt-6 inline-flex text-sm font-semibold text-accent-soft transition hover:text-ink"
            >
              ← Back to projects
            </Link>
          </div>
        </main>
        <Footer name={site.name} />
      </div>
    )
  }

  const showcaseScreens = (project.gallery || []).slice(0, 3)

  return (
    <div id="top" className="min-h-svh bg-navy">
      <Navbar resumeUrl={site.resumeUrl} email={site.email} />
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

              <p className="mt-8 text-xs font-semibold tracking-[0.18em] text-accent-soft uppercase">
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

            {showcaseScreens.length ? (
              <motion.div
                className="relative mt-10 flex items-center justify-center gap-4 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#132038] via-panel-2 to-navy px-5 py-8 sm:gap-7 sm:px-10 sm:py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease }}
              >
                <div
                  className="pointer-events-none absolute inset-x-1/4 bottom-0 h-1/2 rounded-full bg-accent/20 blur-3xl"
                  aria-hidden="true"
                />
                {showcaseScreens[1] ? (
                  <img
                    src={showcaseScreens[1].src}
                    alt={showcaseScreens[1].alt}
                    className="relative hidden h-[19rem] w-auto rounded-2xl border border-white/10 object-contain opacity-85 shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:block md:h-[22rem]"
                  />
                ) : null}
                {showcaseScreens[0] ? (
                  <img
                    src={showcaseScreens[0].src}
                    alt={showcaseScreens[0].alt}
                    className="relative z-10 h-[21rem] w-auto rounded-2xl border border-white/15 object-contain shadow-[0_24px_55px_rgba(0,0,0,0.6)] sm:h-[23rem] md:h-[26rem]"
                  />
                ) : null}
                {showcaseScreens[2] ? (
                  <img
                    src={showcaseScreens[2].src}
                    alt={showcaseScreens[2].alt}
                    className="relative hidden h-[19rem] w-auto rounded-2xl border border-white/10 object-contain opacity-85 shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:block md:h-[22rem]"
                  />
                ) : null}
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
              <StackGrid items={project.stack} columns="row" className="mt-5" />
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
