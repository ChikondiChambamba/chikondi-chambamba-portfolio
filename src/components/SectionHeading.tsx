import Reveal from './Reveal'

type Props = { title: string; ghost: string; text?: string; align?: 'center' | 'left' }

/** Section title standing in front of a large, barely visible word. */
export default function SectionHeading({ title, ghost, text, align = 'center' }: Props) {
  const centred = align === 'center'
  return (
    <Reveal className={centred ? 'text-center' : ''}>
      <div className="relative">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[0.16em] select-none font-display text-[clamp(4.25rem,12vw,9rem)] font-bold leading-none tracking-tight text-surface-2 ${
            centred ? 'left-1/2 -translate-x-1/2' : '-left-[0.06em]'
          }`}
        >
          {ghost}
        </span>
        <h2 className="relative pt-[clamp(2rem,6vw,4.5rem)] text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-tight tracking-tight">
          {title}
        </h2>
      </div>
      {text && <p className={`mt-4 max-w-[38rem] text-muted ${centred ? 'mx-auto' : ''}`}>{text}</p>}
    </Reveal>
  )
}
