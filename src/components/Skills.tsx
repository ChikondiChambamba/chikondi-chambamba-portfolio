import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="band">
      <div className="shell">
        <SectionHeading
          title="My Skills"
          ghost="Skills"
          text="A combination of engineering knowledge, software development and systems thinking drives my approach to building technology solutions."
        />
        <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {skillGroups.map(({ title, skills }) => (
            <Reveal key={title}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <div aria-hidden="true" className="mt-3 h-1.5 bg-surface-2">
                <div className="h-full w-14 bg-gold" />
              </div>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line bg-surface px-4 py-1.5 text-[0.9375rem] font-medium transition-colors hover:border-gold"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
