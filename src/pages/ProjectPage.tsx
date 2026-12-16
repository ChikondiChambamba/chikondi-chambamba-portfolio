import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SystemMap from '../components/SystemMap'
import { projects, type Project } from '../data/projects'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'

/** Case study row: heading on the left, content on the right. */
function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-12 lg:py-16">
      <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2.2fr]">
        <h2 className="text-2xl font-semibold leading-tight">{title}</h2>
        <div className="min-w-0">{children}</div>
      </Reveal>
    </section>
  )
}

function Definitions({ items }: { items: { title: string; description: string }[] }) {
  return (
    <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
      {items.map(({ title, description }) => (
        <div key={title}>
          <dt className="font-display font-semibold">{title}</dt>
          <dd className="mt-1.5 text-muted">{description}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  return project ? <CaseStudy project={project} /> : <NotFound />
}

function CaseStudy({ project }: { project: Project }) {
  usePageTitle(`${project.shortTitle} case study | Chikondi Chambamba`)
  return (
    <article className="shell pb-16 pt-32">
      <Link to="/#projects" className="inline-flex items-center gap-2.5 py-2 font-semibold hover:text-gold">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All projects
      </Link>

      <header className="mb-16 mt-8">
        <p className="font-semibold text-gold">{project.category}</p>
        <h1 className="mt-3 max-w-[22ch] text-[clamp(2.125rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-[44rem] text-lg text-[#c4c4c4]">{project.summary}</p>
        <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-5">
          {project.client && (
            <div>
              <dt className="text-sm text-muted">Client</dt>
              <dd className="font-semibold">{project.client}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-muted">Status</dt>
            <dd className="font-semibold">{project.status.label}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Technologies</dt>
            <dd className="font-semibold">{project.technologies.join(', ')}</dd>
          </div>
        </dl>
        {(project.repository || project.demo) && (
          <div className="mt-9 flex flex-wrap gap-3">
            {project.demo && (
              <a href={project.demo} className="btn btn-gold">
                Live demo
              </a>
            )}
            {project.repository && (
              <a href={project.repository} className="btn btn-line">
                GitHub
              </a>
            )}
          </div>
        )}
      </header>

      <Row title="The problem">
        <p className="max-w-[44rem] text-lg text-[#c4c4c4]">{project.problem}</p>
      </Row>
      <Row title="Objectives">
        <ul className="max-w-[44rem] space-y-3 text-muted">
          {project.objectives.map((objective) => (
            <li
              key={objective}
              className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-gold"
            >
              {objective}
            </li>
          ))}
        </ul>
      </Row>
      <Row title="System overview">
        <p className="max-w-[44rem] text-muted">{project.overview}</p>
        {project.systemMap && (
          <figure className="mt-8">
            <div className="bg-surface-2 px-4 py-9 sm:p-12">
              <SystemMap map={project.systemMap} />
            </div>
            <figcaption className="mt-3 text-sm text-muted">
              Simplified diagram of the system, not a screenshot.
            </figcaption>
          </figure>
        )}
      </Row>
      <Row title="Main features">
        <Definitions items={project.features} />
      </Row>
      <Row title="My contribution">
        <Definitions items={project.contribution} />
      </Row>
      <Row title="Current status">
        <p className="max-w-[44rem] text-muted">{project.status.description}</p>
        <Link to="/#contact" className="btn btn-gold mt-8">
          Ask about this project
        </Link>
      </Row>
    </article>
  )
}
