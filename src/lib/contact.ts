/**
 * Contact form delivery.
 *
 * With VITE_CONTACT_ENDPOINT set, the enquiry is sent as a JSON POST and any 2xx
 * response counts as success. The endpoint must validate and rate-limit on its own,
 * and should drop requests where `website` (the honeypot) is filled in.
 *
 * Without it, we open the visitor's email app with the enquiry filled in. The form
 * then says so plainly and never claims that anything was sent.
 */
export interface Enquiry {
  name: string
  email: string
  phone: string
  company: string
  service: string
  subject: string
  message: string
  /** Honeypot. People never see it; bots tend to fill it in. */
  website: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>
export type SendResult = 'sent' | 'mailto'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
const TO = 'sales@virosh.com'

export const emptyEnquiry: Enquiry = {
  name: '', email: '', phone: '', company: '', service: '', subject: '', message: '', website: '',
}

export function validateEnquiry(v: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {}
  if (!v.name.trim()) e.name = 'Enter your full name.'
  if (!v.email.trim()) e.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter an email address like name@company.com.'
  if (v.phone.trim() && !/^\+?[\d\s().-]{7,20}$/.test(v.phone.trim())) e.phone = 'Enter a phone number using digits, or leave it empty.'
  if (!v.message.trim()) e.message = 'Tell us briefly what you need.'
  return e
}

export function mailtoHref(v: Enquiry) {
  const subject = v.subject.trim() || `Website enquiry${v.service ? `: ${v.service}` : ''}`
  const lines = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    ...(v.phone ? [`Phone: ${v.phone}`] : []),
    ...(v.company ? [`Company: ${v.company}`] : []),
    ...(v.service ? [`Service: ${v.service}`] : []),
    '',
    v.message,
  ]
  return `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`
}

export async function sendEnquiry(v: Enquiry): Promise<SendResult> {
  if (!ENDPOINT) {
    window.location.href = mailtoHref(v)
    return 'mailto'
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(v),
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) throw new Error(`Contact endpoint responded ${res.status}`)
  return 'sent'
}
