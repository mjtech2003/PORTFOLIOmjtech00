import type { Metadata } from 'next'
import Link from 'next/link'
import { faqs, projectSteps as steps, site } from '@/lib/site'
import { getProject } from '@/lib/projects'
import { services } from '@/lib/services'
import { Page, PageHeader, SectionHeading, btnOutline, btnWarm } from '@/components/Page'
import Cta from '@/components/Cta'
import { CheckIcon, DownloadIcon, PlusIcon } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'Services',
  description: `Hire ${site.name} in ${site.location} for web apps, marketplaces, business websites, mobile money payments and offline-first systems.`,
  alternates: { canonical: '/services' },
}

export default function Services() {
  return (
    <Page>
      <PageHeader title="Services" subtitle="What I can build for you, who it suits, and the work that proves I can do it." />

      <div className="divide-y divide-line border-y border-line">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="grid gap-6 py-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
            <div>
              <h2 className="font-display text-2xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-lg text-muted">{s.pitch}</p>
              <p className="mt-3 text-sm text-muted"><span className="font-semibold text-ink">Good for:</span> {s.goodFor}</p>
            </div>
            <div>
              <ul className="space-y-2.5">
                {s.includes.map((x) => (
                  <li key={x} className="flex gap-3 leading-snug">
                    <CheckIcon className="mt-0.5 shrink-0 text-accent" width={18} height={18} /> {x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                See it in action:{' '}
                {s.proof.map((slug, i) => {
                  const p = getProject(slug)
                  return p ? (
                    <span key={slug}>
                      {i > 0 && ', '}
                      <Link href={`/work/${slug}`} className="font-semibold text-accent hover:underline">{p.title}</Link>
                    </span>
                  ) : null
                })}
              </p>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12 grid items-center gap-6 rounded-xl border border-line bg-surface p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Hiring for a role, not a project?</h2>
          <p className="mt-2 text-muted">
            I am studying for a BcICT and open to internships, attachments and junior developer roles. My CV and my full project list are one click away.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link href="/contact?topic=hiring" className={btnWarm}>Talk to me</Link>
          <a href={site.resume} download className={btnOutline}><DownloadIcon width={18} height={18} /> CV</a>
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="How a project runs" />
        <ol className="grid gap-x-8 gap-y-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line pt-4">
              <span className="font-display text-sm font-semibold text-accent">Step {i + 1}</span>
              <h3 className="mt-1 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <SectionHeading title="Questions people ask" />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-semibold">
                {f.q}
                <PlusIcon className="faq-plus shrink-0 text-accent transition-transform" />
              </summary>
              <p className="mt-2 max-w-2xl text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Cta title="Ready to start? Tell me what you need." />
    </Page>
  )
}
