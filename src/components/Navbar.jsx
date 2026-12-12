import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'

const links = [
  { href: '/#top', id: 'top', label: 'Home' },
  { href: '/#about', id: 'about', label: 'About' },
  { href: '/#skills', id: 'skills', label: 'Services' },
  { href: '/#work', id: 'work', label: 'Projects' },
  { href: '/#experience', id: 'experience', label: 'Experience' },
  { href: '/#contact', id: 'contact', label: 'Contact' },
]

export default function Navbar({ resumeUrl, email }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const media = window.matchMedia('(min-width: 1024px)')
    const onMediaChange = (event) => {
      if (event.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onMediaChange)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onMediaChange)
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) {
      setActive('')
      return undefined
    }

    const ids = links.map((l) => l.id)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [isHome])

  const handleNavClick = (event, link) => {
    setOpen(false)
    if (!isHome) return

    if (link.id === 'top') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setActive('top')
      return
    }

    const target = document.getElementById(link.id)
    if (target) {
      event.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActive(link.id)
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-300 ${
          scrolled || open
            ? 'border-b border-line bg-navy/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-end gap-4 px-5 sm:px-8 lg:justify-between lg:px-10">
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                data-active={isHome && active === link.id}
                onClick={(event) => handleNavClick(event, link)}
                className="nav-link relative py-1 text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="hidden min-h-10 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-bright sm:inline-flex"
            >
              Hire Me
            </a>

            <button
              type="button"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-line text-ink lg:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="flex w-4 flex-col gap-1.5">
                <span
                  className={`h-px w-full bg-current transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
                />
                <span
                  className={`h-px w-full bg-current transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-navy px-5 pt-24 pb-10 lg:hidden">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-display text-3xl font-bold text-ink transition hover:text-accent-soft"
                onClick={(event) => handleNavClick(event, link)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`mailto:${email}`}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 text-base font-semibold text-white transition hover:bg-accent-bright"
              onClick={() => setOpen(false)}
            >
              Hire Me
            </a>
            <a
              href={resumeUrl}
              download="Michael-Owusu-Resume.pdf"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-accent-soft transition hover:text-ink"
              onClick={() => setOpen(false)}
            >
              Download resume →
            </a>
          </nav>
        </div>
      ) : null}
    </>
  )
}
