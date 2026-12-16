import { ArrowUp, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sections, site } from '../data/site'
import LinkedInIcon from './LinkedInIcon'

const iconLink =
  'grid size-11 place-items-center rounded-full border border-[#3a3a3a] transition-colors hover:border-gold hover:text-gold'

export default function Footer() {
  return (
    <footer className="py-14">
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-xl font-bold tracking-tight">
              CHIKONDI<span className="text-gold">.</span>
            </p>
            <p className="mt-2 max-w-[24rem] text-muted">
              Systems analysis, software development and IT infrastructure, from Malawi.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <Link to={`/#${id}`} className="block py-1.5 transition-colors hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-3">
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconLink}>
              <LinkedInIcon />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className={iconLink}>
              <Mail aria-hidden="true" className="size-5" />
            </a>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between gap-6 border-t border-line pt-6 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap py-2 font-semibold text-white transition-colors hover:text-gold"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
