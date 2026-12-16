import { currentRole, earlierRoles, education } from '../data/experience'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function Duties({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-muted">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-gold"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

const marker =
  'relative pl-8 before:absolute before:-left-[6.5px] before:top-2.5 before:size-3 before:rounded-full sm:pl-12'

export default function Resume() {
  return (
    <section id="resume" tabIndex={-1} className="band">
      <div className="shell">
        <SectionHeading
          title="My Resume"
          ghost="Resume"
          text="Systems analysis at the Malawi Revenue Authority, built on hands-on infrastructure and electronics work."
        />

        <h3 className="mt-16 text-2xl font-semibold">Experience</h3>
        <ol className="ml-1.5 mt-8 border-l border-line">
          <li className={`${marker} pb-16 before:bg-gold before:ring-6 before:ring-ink`}>
            <Reveal>
              <p className="font-semibold text-gold">{currentRole.period}</p>
              <h4 className="mt-1 text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-tight tracking-tight">
                {currentRole.organisation}
              </h4>
              <p className="mt-2 text-lg font-semibold">{currentRole.position}</p>
              <p className="mt-2 max-w-[42rem] text-muted">{currentRole.focus}</p>

              <ol
                aria-label="How a requirement moves through my work"
                className="mt-9 grid bg-surface px-6 py-7 max-md:gap-5 md:grid-cols-5 md:px-8"
              >
                {currentRole.workflow.map(({ stage, output }) => (
                  <li key={stage} className="group relative max-md:pl-7 md:pr-5 md:pt-7">
                    <span
                      aria-hidden="true"
                      className="absolute bg-gold/40 group-last:hidden max-md:-bottom-7 max-md:left-[3.5px] max-md:top-3 max-md:w-px md:inset-x-0 md:top-[3.5px] md:h-px"
                    />
                    <span aria-hidden="true" className="absolute left-0 size-2 bg-gold max-md:top-2.5 md:top-0" />
                    <p className="font-display font-semibold">{stage}</p>
                    <p className="text-[0.9375rem] leading-snug text-muted">{output}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-9 grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
                {currentRole.groups.map(({ title, items }) => (
                  <div key={title}>
                    <h5 className="mb-4 text-lg font-semibold">{title}</h5>
                    <Duties items={items} />
                  </div>
                ))}
              </div>
            </Reveal>
          </li>

          {earlierRoles.map((role) => (
            <li
              key={role.organisation}
              className={`${marker} pb-14 last:pb-2 before:border-2 before:border-gold before:bg-ink`}
            >
              <Reveal className="grid gap-x-16 gap-y-5 lg:grid-cols-[1fr_1.7fr]">
                <div>
                  <p className="font-semibold text-gold">{role.period}</p>
                  <h4 className="mt-1 text-xl font-semibold leading-snug">{role.organisation}</h4>
                  <p className="mt-1.5 font-semibold">{role.position}</p>
                  <p className="mt-1.5 text-muted">{role.focus}</p>
                </div>
                {role.groups.map(({ items }, i) => (
                  <Duties key={i} items={items} />
                ))}
              </Reveal>
            </li>
          ))}
        </ol>

        <h3 className="mt-20 text-2xl font-semibold">Education & training</h3>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {education.map(({ title, provider, detail }) => (
            <li key={title} className="border-t border-line pt-6">
              <Reveal>
                <p className="font-semibold text-gold">{detail}</p>
                <h4 className="mt-1 max-w-[30rem] text-xl font-semibold leading-snug">{title}</h4>
                <p className="mt-2 text-muted">{provider}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
