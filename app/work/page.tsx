import type { Metadata } from 'next'
import { projects, smallBuilds } from '@/lib/projects'
import { site } from '@/lib/site'
import { Page, PageHeader, SectionHeading } from '@/components/Page'
import ProjectRow from '@/components/ProjectRow'
import Cta from '@/components/Cta'

export const metadata: Metadata = {
  title: 'Work',
  description: `Marketplaces, payment platforms, AI tools and offline-first systems built by ${site.name}, a web developer in ${site.location}.`,
  alternates: { canonical: '/work' },
}

export default function Work() {
  return (
    <Page>
      <PageHeader title="Work" subtitle="Products I have designed and built, with what each one does and the decisions behind it. Open one for the full story." />
      <ul className="divide-y divide-line border-y border-line">
        {projects.map((p) => <ProjectRow key={p.slug} project={p} />)}
      </ul>

      <section className="mt-14">
        <SectionHeading title="Smaller builds" />
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-3">
          {smallBuilds.map((b) => (
            <li key={b.title} className="border-t border-line pt-4">
              <h3 className="font-display text-lg font-semibold">{b.title}</h3>
              <p className="mt-1 text-muted">{b.text}</p>
              <p className="mt-2 text-sm text-muted">{b.tech.join(', ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <Cta title="Want something like this built for you?" />
    </Page>
  )
}
