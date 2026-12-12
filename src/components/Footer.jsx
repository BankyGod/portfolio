export default function Footer({ name }) {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-line bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p className="font-medium text-slate">
          © {year} {name}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="w-fit cursor-pointer font-semibold text-accent-soft transition hover:text-ink"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
