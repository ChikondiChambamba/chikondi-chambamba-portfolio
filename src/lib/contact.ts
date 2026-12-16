import { site } from '../data/site'

export type ContactMessage = { name: string; email: string; subject: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactMessage, string>>

const endpoint: string = import.meta.env.VITE_CONTACT_ENDPOINT ?? ''

/** False until an email service is connected through VITE_CONTACT_ENDPOINT. */
export const hasEmailService = endpoint !== ''

export function validate(values: ContactMessage): ContactErrors {
  const errors: ContactErrors = {}
  if (!values.name.trim()) errors.name = 'Enter your full name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter an email address like name@example.com.'
  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (!values.message.trim()) errors.message = 'Enter your message.'
  return errors
}

/** Resolves only when the service accepts the message; throws otherwise. */
export async function sendToService(values: ContactMessage): Promise<void> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  })
  if (!response.ok) throw new Error(`Contact service responded with ${response.status}`)
}

export function mailtoLink(subject: string, body = ''): string {
  const query = [`subject=${encodeURIComponent(subject)}`]
  if (body) query.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${site.email}?${query.join('&')}`
}
