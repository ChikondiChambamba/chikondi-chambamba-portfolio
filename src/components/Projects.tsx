import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [featured, ...others] = projects
  return (
    <section id="projects" tabIndex={-1} className="band">
      <div className="shell">
        <SectionHeading
          title={others.length ? 'Selected Projects' : 'Selected Project'}
          ghost="Projects"
          text="Software engineering and data analysis applied to a practical institutional problem."
        />
        <Reveal className="mt-16">
          <ProjectCard project={featured} featured />
        </Reveal>
        {others.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {others.map((project) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
