import { m } from 'framer-motion'
import { Link } from 'react-router-dom'
import portrait from '../assets/images/image 1.png'
import { site } from '../data/site'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function Hero() {
  const [firstName, lastName] = site.name.split(' ')
  const [primaryRole, ...otherRoles] = site.roles
  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative overflow-hidden lg:h-svh lg:max-h-[70rem] lg:min-h-[40rem]"
    >
      <div className="shell grid h-full pt-28 lg:grid-cols-[1.1fr_1fr] lg:pt-18">
        <div className="relative z-10 lg:self-center lg:pb-8">
          <m.p {...rise(0)} className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-gold">
            Hello!
          </m.p>
          <m.h1
            {...rise(0.08)}
            className="mt-4 text-[clamp(2.375rem,11vw,3.5rem)] lg:text-[clamp(3.5rem,6.1vw,5.5rem)] font-bold leading-[1.06] tracking-[-0.03em]"
          >
            I’m <span className="text-gold">{firstName}</span>
            <br />
            <span className="text-gold">{lastName}.</span>
          </m.h1>
          <m.p {...rise(0.16)} className="mt-6 font-display font-medium leading-relaxed">
            <span className="block text-xl font-semibold">{primaryRole}</span>
            {otherRoles.map((role, i) => (
              <span key={role} className="block sm:inline xl:text-lg">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-3 hidden text-gold sm:inline">
                    |
                  </span>
                )}
                {role}
              </span>
            ))}
          </m.p>
          <m.p {...rise(0.24)} className="mt-5 max-w-[33rem] text-muted">
            {site.intro}
          </m.p>
          <m.div {...rise(0.32)} className="mt-9 flex flex-wrap gap-3">
            <Link to="/#contact" className="btn btn-gold">
              Hire me
            </Link>
            <Link to="/#projects" className="btn btn-line">
              View my work
            </Link>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.15 }}
          className="relative mt-10 lg:mt-0"
        >
          <img
            src={portrait}
            alt="Chikondi Chambamba smiling, wearing glasses, a dark green blazer and a white open-collar shirt"
            width={1200}
            height={1489}
            fetchPriority="high"
            className="mx-auto block h-auto w-full max-w-[30rem] mask-b-from-80% mask-b-to-100% lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[calc(100%-1.5rem)] lg:w-auto lg:max-h-[58rem] lg:max-w-none lg:-translate-x-1/2"
          />
        </m.div>
      </div>
    </section>
  )
}
