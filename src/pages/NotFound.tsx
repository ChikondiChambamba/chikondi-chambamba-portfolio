import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found | Chikondi Chambamba')
  return (
    <section className="shell flex min-h-[70svh] flex-col items-start justify-center pt-28">
      <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-bold leading-tight tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">This address does not match any page on the site.</p>
      <Link to="/" className="btn btn-gold mt-8">
        Go to the home page
      </Link>
    </section>
  )
}
