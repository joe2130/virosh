import { AlertCircle, Check, ChevronDown, LoaderCircle, Mail } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { services } from '@/data/services'
import { emptyEnquiry, mailtoHref, sendEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from '@/lib/contact'

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

function Field({ id, label, error, optional, children, className = '' }: {
  id: string; label: string; error?: string; optional?: boolean; children: ReactNode; className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.98rem] font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.93rem] leading-snug text-[#b3211e]">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" /> {error}
        </p>
      )}
    </div>
  )
}

/** `full` adds the subject field used on the contact page. */
export function ContactForm({ full = false }: { full?: boolean }) {
  const uid = useId()
  const [params] = useSearchParams()
  const wanted = services.find((s) => s.slug === params.get('service'))?.name ?? ''
  const [values, setValues] = useState<Enquiry>({ ...emptyEnquiry, service: wanted })
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => { if (status === 'sent' || status === 'mailto') result.current?.focus() }, [status])

  const bind = (name: keyof Enquiry) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const next = { ...values, [name]: e.target.value }
      setValues(next)
      // Once a field has an error, recheck it as the visitor types.
      if (errors[name]) setErrors({ ...errors, [name]: validateEnquiry(next)[name] })
    },
    onBlur: () => { if (values[name].trim()) setErrors((x) => ({ ...x, [name]: validateEnquiry(values)[name] })) },
  })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const found = validateEnquiry(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    if (values.website) return // honeypot filled: a bot, so nothing is sent
    setStatus('sending')
    try {
      setStatus(await sendEnquiry(values))
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent' || status === 'mailto') {
    const sent = status === 'sent'
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-2xl bg-white p-8 outline-none sm:p-12">
        <span className="grid size-14 place-items-center rounded-lg bg-brand text-ink">
          {sent ? <Check aria-hidden className="size-7" /> : <Mail aria-hidden className="size-7" />}
        </span>
        <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">{sent ? 'Enquiry sent' : 'One more step: press send in your email app'}</h3>
        <p className="mt-4 max-w-[48ch] text-muted">
          {sent
            ? `Thank you, ${values.name.trim()}. We will reply to ${values.email.trim()}.`
            : 'We have opened an email to sales@virosh.com with your details filled in. Your enquiry reaches us once you send it.'}
        </p>
        {!sent && (
          <p className="mt-4 max-w-[48ch] text-muted">
            Nothing opened? <a className="link-line font-semibold text-ink" href={mailtoHref(values)}>Open the email again</a> or write to{' '}
            <span className="font-semibold text-ink">sales@virosh.com</span>.
          </p>
        )}
        <button
          type="button"
          className="link-line mt-8 font-semibold"
          onClick={() => { if (sent) setValues(emptyEnquiry); setStatus('idle') }}
        >
          {sent ? 'Send another enquiry' : 'Back to the form'}
        </button>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate className="rounded-2xl bg-white p-6 sm:p-10">
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Full name" error={errors.name}>
          <input {...bind('name')} className="field" autoComplete="name" required />
        </Field>
        <Field id={`${uid}-email`} label={full ? 'Business email' : 'Email address'} error={errors.email}>
          <input {...bind('email')} type="email" className="field" autoComplete="email" required />
        </Field>
        <Field id={`${uid}-phone`} label="Phone number" optional error={errors.phone}>
          <input {...bind('phone')} type="tel" className="field" autoComplete="tel" />
        </Field>
        <Field id={`${uid}-company`} label={full ? 'Company or organisation' : 'Company name'} optional>
          <input {...bind('company')} className="field" autoComplete="organization" />
        </Field>
        <Field id={`${uid}-service`} label="Service interested in" optional className={full ? '' : 'sm:col-span-2'}>
          <div className="relative">
            <select {...bind('service')} className="field appearance-none pr-11">
              <option value="">Choose a service</option>
              {services.map((s) => <option key={s.slug}>{s.name}</option>)}
              <option>Other</option>
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" />
          </div>
        </Field>
        {full && (
          <Field id={`${uid}-subject`} label="Subject" optional>
            <input {...bind('subject')} className="field" />
          </Field>
        )}
        <Field id={`${uid}-message`} label="Message" error={errors.message} className="sm:col-span-2">
          <textarea {...bind('message')} rows={full ? 6 : 4} className="field resize-y" required />
        </Field>
        <div aria-hidden className="absolute -left-[9999px]">
          <label>Website <input {...bind('website')} id={undefined} tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 rounded-lg border border-[#b3211e]/40 bg-[#fdf0ef] p-4 text-[#8f1a17]">
          Your enquiry was not sent. Check your connection and try again, or{' '}
          <a className="font-semibold underline" href={mailtoHref(values)}>send it by email</a>. Your details are still here.
        </p>
      )}

      <Button type="submit" variant="dark" disabled={status === 'sending'} className="mt-8 w-full sm:w-auto">
        {status === 'sending' ? (
          <span className="flex items-center gap-2"><LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending</span>
        ) : 'Send Enquiry'}
      </Button>
    </form>
  )
}
