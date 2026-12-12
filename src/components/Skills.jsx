import { FaCode, FaMobileAlt, FaRocket, FaCogs } from 'react-icons/fa'
import ScrollReveal, { Stagger, StaggerItem } from './ScrollReveal'
import StackGrid from './StackGrid'

const icons = [FaCode, FaMobileAlt, FaRocket, FaCogs]

const blurbs = {
  Frontend: 'Interfaces for web and mobile that feel fast, clear, and production-ready.',
  'Backend & data': 'API-connected experiences with solid data flows and auth patterns.',
  'AI & tooling': 'Practical AI integrations and workflows that speed up delivery.',
  Delivery: 'From architecture decisions to Play Store and web deployment.',
}

export default function Skills({ skills }) {
  return (
    <section id="skills" className="scroll-mt-24 bg-navy py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-soft uppercase">
            Services
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold tracking-tight text-ink">
            What I can do for you
          </h2>
        </ScrollReveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2" delay={0.06}>
          {skills.map((group, index) => {
            const Icon = icons[index % icons.length]
            return (
              <StaggerItem
                key={group.group}
                className="service-card flex h-full flex-col rounded-2xl border border-line bg-panel p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/40 text-accent-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{group.group}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mute">
                      {blurbs[group.group] || group.items.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </div>
                <StackGrid items={group.items} className="mt-6" />
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
