import { Link } from 'react-router'
import ScrollReveal, { Stagger, StaggerItem } from './ScrollReveal'

export default function Work({ projects }) {
  return (
    <section id="work" className="scroll-mt-24 bg-navy-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-accent-soft uppercase">
              Featured Projects
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold tracking-tight text-ink">
              Work that shipped
            </h2>
          </div>
          <a href="#contact" className="text-sm font-semibold text-accent-soft transition hover:text-ink">
            Let&apos;s build yours →
          </a>
        </ScrollReveal>

        <Stagger className="grid gap-6 md:grid-cols-2" delay={0.08}>
          {projects.map((project) => {
            const cover = project.gallery?.[0]

            return (
              <StaggerItem key={project.id}>
                <Link
                  to={`/work/${project.id}`}
                  className="project-card group block overflow-hidden rounded-2xl border border-line bg-panel"
                >
                  <div className="aspect-[16/11] overflow-hidden bg-panel-2">
                    {cover ? (
                      <img
                        src={cover.src}
                        alt={cover.alt}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-ink transition group-hover:text-accent-soft">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{project.pitch}</p>
                    <p className="mt-4 text-xs font-semibold tracking-wide text-accent-soft uppercase">
                      {project.stack.slice(0, 3).join(' / ')}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
