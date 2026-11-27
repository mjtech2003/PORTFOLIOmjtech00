import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, projects } from '@/lib/projects'
import { site } from '@/lib/site'
import { Page, btnPrimary } from '@/components/Page'
import Cta from '@/components/Cta'
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, ExternalIcon, GithubIcon } from '@/components/Icons'

export const dynamicParams = false
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  return {
    title: `${p.title}: ${p.category}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} | ${site.name}`, description: p.summary, type: 'article' },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()

  const i = projects.findIndex((x) => x.slug === slug)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <Page>
      <Link href="/work" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
        <ArrowLeftIcon width={16} height={16} /> All work
      </Link>

      <header className="max-w-3xl">
        <h1 className="text-balance font-display text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-3 text-xl leading-relaxed text-muted">{p.tagline}</p>
      </header>

      <dl className="mt-8 grid gap-y-4 divide-line border-y border-line py-4 sm:grid-cols-3 sm:gap-x-6">
        <div><dt className="text-sm text-muted">Type</dt><dd className="font-medium">{p.category}</dd></div>
        {p.status && <div><dt className="text-sm text-muted">Status</dt><dd className="font-medium">{p.status}</dd></div>}
        <div><dt className="text-sm text-muted">My role</dt><dd className="font-medium">Solo developer: design, build and deploy</dd></div>
      </dl>

      {(p.liveUrl || p.codeUrl) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>Open live site <ExternalIcon /></a>}
          {p.codeUrl && <a href={p.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 font-semibold hover:border-accent hover:text-accent"><GithubIcon width={18} height={18} /> Code</a>}
        </div>
      )}

      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={`${p.title} screenshot`} className="mt-8 w-full rounded-lg border border-line" />
      )}

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl font-semibold">The problem</h2>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{p.problem}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold">What it does</h2>
            <ul className="mt-4 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-lg leading-snug">
                  <CheckIcon className="mt-1 shrink-0 text-accent" width={18} height={18} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {p.decisions && (
            <section>
              <h2 className="font-display text-2xl font-semibold">A decision I made</h2>
              {p.decisions.map((d) => <p key={d} className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{d}</p>)}
            </section>
          )}
        </div>

        <aside>
          <h2 className="font-display text-xl font-semibold">Built with</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {p.stack.map((s) => <li key={s} className="py-2.5">{s}</li>)}
          </ul>
        </aside>
      </div>

      <Cta title={`Need something like ${p.title}?`} />

      <nav aria-label="More projects" className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href={`/work/${prev.slug}`} className="group rounded-lg border border-line p-4 hover:border-accent">
          <span className="flex items-center gap-1.5 text-sm text-muted"><ArrowLeftIcon width={14} height={14} /> Previous</span>
          <span className="mt-1 block font-display text-lg font-semibold group-hover:text-accent">{prev.title}</span>
        </Link>
        <Link href={`/work/${next.slug}`} className="group rounded-lg border border-line p-4 text-right hover:border-accent">
          <span className="flex items-center justify-end gap-1.5 text-sm text-muted">Next <ArrowRightIcon width={14} height={14} /></span>
          <span className="mt-1 block font-display text-lg font-semibold group-hover:text-accent">{next.title}</span>
        </Link>
      </nav>
    </Page>
  )
}
