import { FaCheckCircle, FaMapMarkerAlt, FaEnvelope, FaGlobe, FaBriefcase } from 'react-icons/fa'
import ScrollReveal, { Stagger, StaggerItem } from './ScrollReveal'

export default function About({ about, site }) {
  const facts = [
    { Icon: FaMapMarkerAlt, label: 'Location', value: site.location },
    { Icon: FaEnvelope, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { Icon: FaBriefcase, label: 'Status', value: 'Open to opportunities' },
    { Icon: FaGlobe, label: 'Focus', value: 'Web, mobile & product' },
  ]

  return (
    <section id="about" className="scroll-mt-24 bg-navy-2 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-10">
        <div>
          <ScrollReveal>
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-soft uppercase">
              About Me
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-tight tracking-tight text-ink">
              Building solutions that make an impact
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-mute sm:text-base">
              {about.intro}
            </p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-[15px] leading-relaxed text-mute sm:text-base">
                {paragraph}
              </p>
            ))}
          </ScrollReveal>

          <Stagger className="mt-8 grid gap-3 sm:grid-cols-2" delay={0.08}>
            {about.highlights.map((item) => (
              <StaggerItem key={item} className="flex items-start gap-3">
                <FaCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
                <span className="text-sm font-medium text-slate">{item}</span>
              </StaggerItem>
            ))}
          </Stagger>

          <ScrollReveal delay={0.12}>
            <a
              href={site.resumeUrl}
              download="Michael-Owusu-Resume.pdf"
              className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-bright"
            >
              Download CV
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-ink">Quick info</h3>
            <ul className="mt-6 space-y-5">
              {facts.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-soft">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-mute uppercase">
                      {label}
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="mt-1 block break-all text-sm font-medium text-ink transition hover:text-accent-soft"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="mt-1 block text-sm font-medium text-ink">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
