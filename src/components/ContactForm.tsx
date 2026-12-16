import { useRef, useState, type FormEvent } from 'react'
import { site } from '../data/site'
import {
  hasEmailService,
  mailtoLink,
  sendToService,
  validate,
  type ContactErrors,
  type ContactMessage,
} from '../lib/contact'

const empty: ContactMessage = { name: '', email: '', subject: '', message: '' }

const fields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { name: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
] as const

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'handed-off'

const EmailLink = () => (
  <a className="text-link break-all" href={`mailto:${site.email}`}>
    {site.email}
  </a>
)

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  function change(name: keyof ContactMessage, value: string) {
    const next = { ...values, [name]: value }
    setValues(next)
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] })
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = fields.find(({ name }) => found[name])
    if (firstInvalid) {
      setStatus('idle')
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus()
      return
    }
    if (!hasEmailService) {
      window.location.href = mailtoLink(values.subject, `${values.message}\n\n${values.name}\n${values.email}`)
      setStatus('handed-off')
      return
    }
    setStatus('sending')
    try {
      await sendToService(values)
      setValues(empty)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="bg-ink p-6 text-white sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map(({ name, label, type, autoComplete }) => {
          const error = errors[name]
          const shared = {
            id: `contact-${name}`,
            name,
            value: values[name],
            autoComplete,
            required: true,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? `contact-${name}-error` : undefined,
            className: 'field',
          }
          return (
            <div key={name} className={name === 'subject' || name === 'message' ? 'sm:col-span-2' : ''}>
              <label htmlFor={shared.id} className="mb-1.5 block text-[0.9375rem] font-semibold">
                {label}
              </label>
              {type === 'textarea' ? (
                <textarea {...shared} rows={5} onChange={(e) => change(name, e.target.value)} />
              ) : (
                <input {...shared} type={type} onChange={(e) => change(name, e.target.value)} />
              )}
              {error && (
                <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-[#ff9d8f]">
                  {error}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={status === 'sending'} className="btn btn-gold disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {!hasEmailService && <p className="text-sm text-muted">Opens in your email app.</p>}
      </div>

      <div role="status" className="text-[0.9375rem]">
        {status === 'sent' && <p className="mt-5">Message sent. I will reply to your email address.</p>}
        {status === 'handed-off' && (
          <p className="mt-5">
            Your email app should now show your message. Press send there to deliver it. If nothing opened, write to{' '}
            <EmailLink />.
          </p>
        )}
        {status === 'failed' && (
          <p className="mt-5">
            Your message was not sent. Try again, or write to <EmailLink />.
          </p>
        )}
      </div>
    </form>
  )
}
