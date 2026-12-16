import { services } from '../data/services'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section id="services" tabIndex={-1} className="band">
      <div className="shell">
        <SectionHeading
          title="My Services"
          ghost="Services"
          text="From understanding the problem to building, documenting and supporting the solution."
        />
        <Reveal className="mt-16">
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="group relative bg-ink p-8 transition-colors duration-300 after:absolute after:inset-x-0 after:top-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:bg-surface hover:after:scale-x-100 lg:p-10"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-9 text-gold transition-transform duration-300 group-hover:-translate-y-1"
                />
                <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-muted">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
