import Link from 'next/link'
import { Page } from '@/components/Page'

export default function NotFound() {
  return (
    <Page center>
      <h1 className="font-display text-5xl font-semibold">Page not found</h1>
      <p className="mt-4 text-lg text-muted">That page does not exist. Try one of these instead.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-md bg-accent px-5 py-2.5 font-semibold text-accent-ink">Home</Link>
        <Link href="/work" className="rounded-md border border-line px-5 py-2.5 font-semibold hover:border-accent">See my work</Link>
      </div>
    </Page>
  )
}
