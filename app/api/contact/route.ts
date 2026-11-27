import { NextResponse } from 'next/server'

// Sends the contact form to your inbox through Resend (https://resend.com).
// Needs RESEND_API_KEY and CONTACT_TO_EMAIL. Without them it answers { fallback: true }
// and the form opens the visitor's email app instead.

const topics: Record<string, string> = {
  project: 'Wants a website or app built',
  hiring: 'Hiring a developer',
  internship: 'Internship, attachment or junior role',
  other: 'Something else',
}

// Best-effort limit per instance: 5 messages per IP per 10 minutes.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ ok: false }, { status: 400 }) }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()
  const topic = topics[String(body.topic ?? 'other')] ?? topics.other

  if (body.company) return NextResponse.json({ ok: true }) // honeypot: pretend success to bots
  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200 || message.length < 10 || message.length > 5000) {
    return NextResponse.json({ ok: false, error: 'Invalid input' }, { status: 400 })
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many messages. Try again later.' }, { status: 429 })

  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!key || !to) return NextResponse.json({ ok: false, fallback: true }, { status: 503 })

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject: `Portfolio enquiry: ${topic} (${name})`,
      text: `${topic}\n\nFrom: ${name} <${email}>\n\n${message}`,
    }),
  })
  if (!res.ok) return NextResponse.json({ ok: false, error: 'Email service error' }, { status: 502 })
  return NextResponse.json({ ok: true })
}
