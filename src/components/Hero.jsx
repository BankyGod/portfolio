import { motion, useReducedMotion } from 'motion/react'
import { assetUrl } from '../utils/assetUrl'

const ease = [0.22, 1, 0.36, 1]

export default function Hero({ site }) {
  const reduceMotion = useReducedMotion()
  const heroImage = `url(${assetUrl('images/hero-bg.jpg')})`

  const item = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        animate: { opacity: 1, y: 0 },
      }

  return (
    <section
      id="top"
      className="hero-scene relative flex min-h-svh items-end overflow-hidden px-5 pb-16 pt-28 sm:items-center sm:px-8 sm:pb-20 lg:px-10 lg:pt-24"
      style={{ '--hero-image': heroImage }}
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="relative z-10 max-w-xl">
          <motion.p
            className="text-sm font-semibold text-accent-soft"
            {...item}
            transition={{ duration: 0.6, ease }}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="mt-3 font-display text-[clamp(2.8rem,8vw,4.75rem)] font-extrabold leading-[1.05] tracking-tight text-ink"
            {...item}
            transition={{ duration: 0.7, delay: 0.05, ease }}
          >
            {site.name}
          </motion.h1>

          <motion.p
            className="mt-3 font-display text-[clamp(1.4rem,4vw,2.25rem)] font-bold text-accent-bright"
            {...item}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            {site.title}
          </motion.p>

          <motion.p
            className="mt-5 max-w-md text-[15px] leading-relaxed text-slate sm:text-base"
            {...item}
            transition={{ duration: 0.7, delay: 0.16, ease }}
          >
            {site.tagline}
          </motion.p>

          <motion.div
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            {...item}
            transition={{ duration: 0.7, delay: 0.22, ease }}
          >
            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-bright"
            >
              View My Work
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 text-sm font-semibold text-ink backdrop-blur-sm transition hover:border-white/45 hover:bg-white/10"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            className="mt-10 border-t border-white/10 pt-5"
            {...item}
            transition={{ duration: 0.7, delay: 0.28, ease }}
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-mute uppercase">
              Shipped with
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              {['Greenbrain', 'Autobus', 'Nexus', 'Google Play'].map((brand) => (
                <li
                  key={brand}
                  className="font-display text-sm font-bold tracking-wide text-white/45 transition hover:text-white/80 sm:text-[15px]"
                >
                  {brand}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto flex w-full max-w-[22rem] items-end justify-center sm:max-w-[26rem] lg:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease }}
        >
          <div
            className="pointer-events-none absolute inset-x-10 bottom-4 h-1/3 rounded-full bg-accent/25 blur-3xl"
            aria-hidden="true"
          />
          <img
            src={assetUrl('images/michael-owusu-hero.png')}
            alt={`${site.name} — Software Engineer`}
            className="relative z-10 mx-auto h-auto w-full max-w-[24rem] object-contain object-bottom drop-shadow-[0_28px_55px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] lg:max-w-[28rem]"
            width={819}
            height={819}
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  )
}
