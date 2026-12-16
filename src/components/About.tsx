import portrait from '../assets/images/image 2.png'
import { about } from '../data/site'
import CvButton from './CvButton'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="band">
      <div className="shell grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[26rem] lg:mt-12 lg:max-w-none lg:self-start">
          <div className="relative border-b-4 border-gold pt-[10%]">
            <div className="absolute inset-x-0 bottom-0 top-[18%] bg-surface-2" />
            <img
              src={portrait}
              alt="Black and white portrait of Chikondi Chambamba smiling, in a suit and white shirt"
              width={1075}
              height={1537}
              loading="lazy"
              className="relative mx-auto block h-auto w-[86%]"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading title="About Me" ghost="About" align="left" />
          <Reveal className="mt-6 space-y-5 text-[#c4c4c4]">
            {about.paragraphs.map((text) => (
              <p key={text} className="max-w-[42rem]">
                {text}
              </p>
            ))}
          </Reveal>
          <Reveal>
            <dl className="mt-10 grid gap-y-3.5">
              {about.facts.map(({ label, value }) => (
                <div key={label} className="grid gap-x-6 sm:grid-cols-[8.5rem_1fr]">
                  <dt className="font-semibold">{label}:</dt>
                  <dd className="text-muted">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <CvButton />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
