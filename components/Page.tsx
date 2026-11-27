import Link from 'next/link'
import { ArrowRightIcon } from './Icons'

export function Page({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-5 py-6 sm:px-8 lg:px-12 lg:py-10 ${center ? 'flex min-h-full flex-col justify-center' : ''}`}>
      {children}
    </div>
  )
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-10 max-w-2xl">
      <h1 className="text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-3 text-lg leading-relaxed text-muted">{subtitle}</p>}
    </header>
  )
}

export function SectionHeading({ title, href, linkText }: { title: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4">
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
          {linkText} <ArrowRightIcon width={16} height={16} />
        </Link>
      )}
    </div>
  )
}

export const btnPrimary = 'inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 font-semibold text-accent-ink transition hover:opacity-90'
export const btnWarm = 'inline-flex items-center justify-center gap-2 rounded-md bg-warm px-5 py-2.5 font-semibold text-[#2b1400] transition hover:brightness-110'
export const btnOutline = 'inline-flex items-center justify-center gap-2 rounded-md border border-line px-5 py-2.5 font-semibold transition hover:border-accent hover:text-accent'
