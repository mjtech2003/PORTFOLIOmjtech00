import type { Metadata } from 'next'
import { education, site, skills, strengths } from '@/lib/site'
import { Page, PageHeader, SectionHeading, btnOutline } from '@/components/Page'
import Cta from '@/components/Cta'
import { DownloadIcon } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'About',
  description: `${site.name} is a web developer and BcICT student in ${site.location} who builds complete products: marketplaces, payment flows and dashboards.`,
  alternates: { canonical: '/about' },
}

export default function About() {
  return (
    <Page>
      <PageHeader title="About me" subtitle={`I am a web developer and a ${education.status.toLowerCase()} ${education.degree.replace('Bachelor of ICT ', '')} student in ${site.location}.`} />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div className="max-w-xl space-y-5 text-lg leading-relaxed text-muted">
          <p className="text-ink">
            I build complete products on my own: the database, sign-in, payments, admin panel and the screens people actually use.
          </p>
          <p>
            Most of what I make is for Zambian users: marketplaces for artisans and cars, a directory for tradespeople, a live football score portal and a document generator. That means designing for phones first and for the payment methods people really use, like mobile money.
          </p>
          <p>
            My research asks how branch software can keep working through poor connections and loadshedding. I turned it into LedgerSync, one code base for microfinance institutions, universities and multi-branch companies.
          </p>
          <p>
            My goal is to keep shipping clean, accessible software that people here can rely on, as a freelancer, an intern or a junior developer on a team.
          </p>
          <div className="pt-2">
            <a href={site.resume} download className={btnOutline}><DownloadIcon width={18} height={18} /> Download my CV</a>
          </div>
        </div>

        <aside>
          <h2 className="font-display text-xl font-semibold">Education</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            <div className="py-3.5"><dt className="text-sm text-muted">Degree</dt><dd className="font-medium">{education.degree}</dd></div>
            <div className="py-3.5"><dt className="text-sm text-muted">Institution</dt><dd className="font-medium">{education.institution}</dd></div>
            <div className="py-3.5"><dt className="text-sm text-muted">Status</dt><dd className="font-medium">{education.status}</dd></div>
            <div className="py-3.5"><dt className="text-sm text-muted">Research</dt><dd className="font-medium leading-snug">{education.research}</dd></div>
          </dl>
        </aside>
      </div>

      <section className="mt-16">
        <SectionHeading title="What you get when you hire me" />
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {strengths.map((s) => (
            <div key={s.title} className="border-t-2 border-accent pt-4">
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading title="Skills" />
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <section key={g.title} className="border-t border-line pt-4">
              <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              <ul className="mt-2 divide-y divide-line">
                {g.items.map((i) => <li key={i} className="py-2">{i}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <Cta />
    </Page>
  )
}
