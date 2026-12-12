import ScrollReveal, { Stagger, StaggerItem } from './ScrollReveal'

export default function Experience({ experience }) {
  return (
    <section id="experience" className="scroll-mt-24 bg-navy py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="mb-10 max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-soft uppercase">
            Experience
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold tracking-tight text-ink">
            Where I&apos;ve been building
          </h2>
        </ScrollReveal>

        <Stagger className="space-y-4" delay={0.06}>
          {experience.map((item) => (
            <StaggerItem
              key={`${item.org}-${item.role}`}
              className="rounded-2xl border border-line bg-panel px-6 py-7 sm:px-8"
            >
              <div className="grid gap-3 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <p className="text-sm font-semibold text-accent-soft">{item.period}</p>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{item.role}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate">{item.org}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mute">{item.detail}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
