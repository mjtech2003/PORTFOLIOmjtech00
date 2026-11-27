'use client'
import { useState } from 'react'
import { site } from '@/lib/site'

const topics = [
  { value: 'project', label: 'I need a website or app built' },
  { value: 'hiring', label: 'I am hiring a developer' },
  { value: 'internship', label: 'Internship, attachment or junior role' },
  { value: 'other', label: 'Something else' },
]

type Values = { name: string; email: string; topic: string; message: string; company: string }
const field = 'w-full rounded-md border bg-surface px-3.5 py-2.5 text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

export default function ContactForm({ defaultTopic = 'project' }: { defaultTopic?: string }) {
  const [values, setValues] = useState<Values>({
    name: '', email: '', message: '', company: '',
    topic: topics.some((t) => t.value === defaultTopic) ? defaultTopic : 'project',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle')

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name as keyof Values]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const openEmailApp = () => {
    const topic = topics.find((t) => t.value === values.topic)?.label ?? ''
    const subject = encodeURIComponent(`${topic} (from ${values.name.trim()})`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const found: typeof errors = {}
    if (values.name.trim().length < 2) found.name = 'Enter your name (at least 2 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) found.email = 'Enter a valid email address.'
    if (values.message.trim().length < 10) found.message = 'Write at least 10 characters so I know how to help.'
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        setStatus('sent')
        setValues((v) => ({ ...v, name: '', email: '', message: '' }))
      } else if (data.fallback) {
        openEmailApp() // the server has no email service configured yet
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const border = (k: keyof Values) => (errors[k] ? 'border-red-600 dark:border-red-400' : 'border-line')
  const label = 'mb-1.5 block text-sm font-semibold'
  const err = 'mt-1 text-sm text-red-700 dark:text-red-400'

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-lg border border-accent bg-surface p-6">
        <h2 className="font-display text-2xl font-semibold">Message sent</h2>
        <p className="mt-2 text-muted">Thank you. I will reply to your email {site.replyTime}.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-4 text-sm font-semibold text-accent hover:underline">Send another message</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="space-y-4">
      {/* Honeypot: hidden from people, filled in by spam bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} /></label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={onChange} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className={`${field} ${border('name')}`} />
          {errors.name && <p id="name-err" className={err}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} className={`${field} ${border('email')}`} />
          {errors.email && <p id="email-err" className={err}>{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="topic" className={label}>What do you need?</label>
        <select id="topic" name="topic" value={values.topic} onChange={onChange} className={`${field} border-line`}>
          {topics.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={label}>Message</label>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={onChange} placeholder="What are you building, who is it for, and when do you need it?" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={`${field} ${border('message')}`} />
        {errors.message && <p id="message-err" className={err}>{errors.message}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="rounded-md bg-accent px-6 py-2.5 font-semibold text-accent-ink transition hover:opacity-90 disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p aria-live="polite" className="text-sm">
          {status === 'mailto' && <span className="font-medium text-accent">Your email app should open with the message ready to send.</span>}
          {status === 'error' && <span className="font-medium text-red-700 dark:text-red-400">Could not send. Please email {site.email} directly.</span>}
        </p>
      </div>
    </form>
  )
}
