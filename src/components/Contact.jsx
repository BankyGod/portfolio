import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from 'react-icons/fa'
import { SiX } from 'react-icons/si'
import { motion } from 'motion/react'
import { assetUrl } from '../utils/assetUrl'
import ScrollReveal, { Stagger, StaggerItem } from './ScrollReveal'

const socialItems = [
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'x', label: 'X', Icon: SiX },
  { key: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { key: 'whatsapp', label: 'WhatsApp', Icon: FaWhatsapp },
  { key: 'github', label: 'GitHub', Icon: FaGithub },
]

export default function Contact({ site }) {
  const socials = site.socials || {}
  const ctaImage = `url(${assetUrl('images/cta-bg.jpg')})`

  return (
    <section id="contact" className="scroll-mt-24 bg-navy-2 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <div
            className="cta-scene overflow-hidden rounded-2xl px-7 py-14 text-center sm:px-12 sm:py-16"
            style={{ '--cta-image': ctaImage }}
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-accent-soft uppercase">
              Contact
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold tracking-tight text-ink">
              Let&apos;s work together
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate sm:text-base">
              Roles, freelance, or founder collaborations — tell me what you&apos;re building.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-12 items-center rounded-lg bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-bright"
              >
                Get in Touch
              </a>
              <a
                href={site.resumeUrl}
                download="Michael-Owusu-Resume.pdf"
                className="inline-flex min-h-12 items-center rounded-lg border border-white/25 px-6 text-sm font-semibold text-ink transition hover:bg-white/10"
              >
                Download CV
              </a>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block break-all text-sm font-medium text-accent-soft transition hover:text-ink"
            >
              {site.email}
            </a>
          </div>
        </ScrollReveal>

        <Stagger className="mt-8 flex flex-wrap justify-center gap-3" delay={0.1}>
          {socialItems.map(({ key, label, Icon }) => {
            const href = socials[key]
            if (!href) return null

            return (
              <StaggerItem key={key}>
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-panel text-slate transition hover:border-accent hover:bg-accent hover:text-white"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
