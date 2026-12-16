import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { sections } from '../data/site'
import { useActiveSection } from '../lib/useActiveSection'

export default function Navbar() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => desktop.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-ink' : 'border-transparent'
      }`}
    >
      <nav aria-label="Main" className="shell flex h-18 items-center justify-between">
        <Link
          to="/#home"
          onClick={() => setOpen(false)}
          className="font-display text-xl font-bold tracking-tight"
          aria-label="Chikondi, home"
        >
          CHIKONDI<span className="text-gold">.</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link
                to={`/#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative block py-2 font-display text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:text-gold ${
                  active === id ? 'text-gold after:scale-x-100' : 'after:scale-x-0'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          ref={toggle}
          type="button"
          className="-mr-3 grid size-12 cursor-pointer place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink lg:hidden">
        <ul className="shell flex flex-col py-4">
          {sections.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <Link
                to={`/#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? 'location' : undefined}
                className={`block py-4 font-display text-2xl font-semibold ${active === id ? 'text-gold' : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
