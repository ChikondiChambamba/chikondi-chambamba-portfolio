import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { sections } from '../data/site'

/** The id of the home page section currently being read, or null on other pages. */
export function useActiveSection(): string | null {
  const { pathname } = useLocation()
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    if (pathname !== '/') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-40% 0px -59% 0px' },
    )
    for (const { id } of sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [pathname])

  if (pathname === '/') return active
  return pathname.startsWith('/projects/') ? 'projects' : null
}
