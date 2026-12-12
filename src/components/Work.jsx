import { Link } from 'react-router'
import ScrollReveal, { Stagger, StaggerItem } from './ScrollReveal'

export default function Work({ projects }) {
  return (
    <section id="work" className="scroll-mt-24 bg-navy-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-soft uppercase">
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
            const gallery = project.gallery || []
            const primary = gallery[0]
            const left = gallery[1]
            const right = gallery[2]

            return (
              <StaggerItem key={project.id} className="h-full">
                <Link
                  to={`/work/${project.id}`}
                  className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-accent/50"
                >
                  <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden bg-gradient-to-br from-[#132038] via-panel-2 to-navy px-4 py-5">
                    <div
                      className="pointer-events-none absolute inset-x-12 bottom-0 h-1/2 rounded-full bg-accent/15 blur-2xl transition duration-500 group-hover:bg-accent/25"
                      aria-hidden="true"
                    />
                    {left ? (
                      <img
                        src={left.src}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="relative -mr-3 h-[74%] w-auto rounded-xl border border-white/10 object-contain opacity-80 shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition duration-500 group-hover:-translate-x-1 group-hover:opacity-95"
                      />
                    ) : null}
                    {primary ? (
                      <img
                        src={primary.src}
                        alt={primary.alt}
                        loading="lazy"
                        className="relative z-10 h-[88%] w-auto rounded-xl border border-white/15 object-contain shadow-[0_20px_45px_rgba(0,0,0,0.6)] transition duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
                      />
                    ) : null}
                    {right ? (
                      <img
                        src={right.src}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="relative -ml-3 h-[74%] w-auto rounded-xl border border-white/10 object-contain opacity-80 shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition duration-500 group-hover:translate-x-1 group-hover:opacity-95"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-ink transition group-hover:text-accent-soft">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{project.pitch}</p>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                      <p className="text-xs font-semibold tracking-wide text-accent-soft uppercase">
                        {project.stack.slice(0, 3).join(' / ')}
                      </p>
                      <span className="shrink-0 text-xs font-semibold text-slate transition group-hover:translate-x-0.5 group-hover:text-ink">
                        Case study →
                      </span>
                    </div>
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
