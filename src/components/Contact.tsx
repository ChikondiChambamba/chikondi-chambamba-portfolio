import { Mail } from 'lucide-react'
import { site } from '../data/site'
import ContactForm from './ContactForm'
import LinkedInIcon from './LinkedInIcon'
import Reveal from './Reveal'

const primary =
  'flex items-center gap-4 border-b border-ink/25 py-4 font-display font-semibold transition-colors hover:border-ink'

export default function Contact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="band bg-gold text-ink selection:bg-ink selection:text-gold [&_dl_a:focus-visible]:outline-ink [&_.contact-links_a:focus-visible]:outline-ink"
    >
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="min-w-0">
          <h2 className="text-[clamp(2.75rem,6.2vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            Let’s work together.
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg font-medium leading-relaxed">
            Have a project, technical challenge or opportunity in mind? I would be glad to discuss how we can turn your
            ideas into practical technology solutions.
          </p>
          <div className="contact-links mt-9 max-w-[32rem] border-t border-ink/25">
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={primary}>
              <LinkedInIcon className="size-6 shrink-0" />
              Connect on LinkedIn
            </a>
            <a href={`mailto:${site.email}`} className={primary}>
              <Mail aria-hidden="true" className="size-6 shrink-0" />
              <span className="min-w-0 break-words">{site.email}</span>
            </a>
          </div>
          <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            {site.phones.length > 0 && (
              <>
                <dt className="font-bold">Phone</dt>
                <dd>
                  {site.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="block hover:underline">
                      {phone}
                    </a>
                  ))}
                </dd>
              </>
            )}
            {site.github && (
              <>
                <dt className="font-bold">GitHub</dt>
                <dd>
                  <a href={site.github} target="_blank" rel="noreferrer" className="break-all hover:underline">
                    {site.github.replace('https://', '')}
                  </a>
                </dd>
              </>
            )}
            <dt className="font-bold">Location</dt>
            <dd>{site.location}</dd>
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
