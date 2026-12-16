import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import SystemMap from './SystemMap'

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { slug, title, client, category, summary, technologies, image, systemMap, status, repository } = project
  return (
    <article
      className={`group relative h-full border border-line bg-surface transition-colors duration-300 hover:border-gold/70 ${
        featured ? 'grid lg:grid-cols-[1.15fr_1fr]' : 'flex flex-col'
      }`}
    >
      <div className="grid place-items-center overflow-hidden bg-surface-2">
        <div className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {image ? (
            <img src={image.src} alt={image.alt} loading="lazy" className="size-full object-cover" />
          ) : (
            systemMap && (
              <div className={featured ? 'px-5 py-9 sm:p-10' : 'p-5'}>
                <SystemMap map={systemMap} />
              </div>
            )
          )}
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? 'justify-center lg:p-12' : ''}`}>
        <p className="text-sm font-semibold text-gold">{category}</p>
        <h3
          className={`mt-3 font-bold leading-tight tracking-tight ${
            featured ? 'text-[clamp(1.5rem,2.6vw,2.125rem)]' : 'text-xl'
          }`}
        >
          {title}
        </h3>
        {client && <p className="mt-2 font-semibold">{client}</p>}
        <p className="mt-4 text-muted">{summary}</p>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {technologies.map((name) => (
            <li key={name} className="rounded-full border border-[#3a3a3a] px-3 py-1 text-sm">
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          <span className="font-semibold text-white">Status:</span> {status.label}
        </p>
        <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 pt-7 ${featured ? '' : 'mt-auto'}`}>
          {/* The stretched link makes the whole card clickable. */}
          <Link
            to={`/projects/${slug}`}
            aria-label={`View details: ${title}`}
            className="inline-flex items-center gap-2.5 py-1 font-display font-semibold text-gold after:absolute after:inset-0"
          >
            View details
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          {repository && (
            <a href={repository} className="relative z-10 py-1 font-display font-semibold hover:text-gold">
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
