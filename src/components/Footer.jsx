import { assetUrl } from '../utils/assetUrl'

export default function Footer({ name }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <img src={assetUrl('logo.svg')} alt="" width={28} height={28} />
          <p className="font-medium text-slate">
            © {year} {name}
          </p>
        </div>
        <a href="#top" className="font-semibold text-accent-soft transition hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
