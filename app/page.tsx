import Link from 'next/link'
import { education, faqs, projectSteps as steps, site, skills, strengths, whatsappLink } from '@/lib/site'
import { featuredProjects, projects } from '@/lib/projects'
import { services } from '@/lib/services'
import { Page, SectionHeading, btnOutline, btnWarm } from '@/components/Page'
import ProjectRow from '@/components/ProjectRow'
import Cta from '@/components/Cta'
import { ArrowRightIcon, DownloadIcon, WhatsappIcon } from '@/components/Icons'

export default function Home() {
  const wa = whatsappLink()
  return (
    <Page>
      {/* Hero */}
      <section className="py-4 lg:py-10">
        <p className="flex items-start gap-2 text-muted">
          <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-green-500" />
          {site.availability}
        </p>
        <h1 className="mt-5 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {site.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{site.intro}</p>
        <p className="mt-4 text-muted">
          {site.name}, {site.role.toLowerCase()} in {site.location}.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className={btnWarm}>Hire me <ArrowRightIcon width={18} height={18} /></Link>
          <Link href="/work" className={btnOutline}>See my work</Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={btnOutline}><WhatsappIcon width={18} height={18} /> WhatsApp</a>}
          <a href={site.resume} download className={btnOutline}><DownloadIcon width={18} height={18} /> CV</a>
        </div>

        <dl className="mt-12 grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-4 sm:px-5 sm:first:pl-0">
            <dt className="text-sm text-muted">Built so far</dt>
            <dd className="mt-1 font-medium">{projects.length} products: marketplaces, payments, AI and offline-first systems</dd>
          </div>
          <div className="py-4 sm:px-5">
            <dt className="text-sm text-muted">Payments</dt>
            <dd className="mt-1 font-medium">Mobile money and card through Lipila, Flutterwave, PawaPay and Stripe</dd>
          </div>
          <div className="py-4 sm:px-5 sm:last:pr-0">
            <dt className="text-sm text-muted">Studying</dt>
            <dd className="mt-1 font-medium">{education.degree}, {education.institution}</dd>
          </div>
        </dl>
      </section>

      {/* Why hire me */}
      <section className="mt-14">
        <SectionHeading title="Why work with me" />
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {strengths.map((s) => (
            <div key={s.title} className="border-t-2 border-accent pt-4">
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="mt-16">
        <SectionHeading title="Selected work" href="/work" linkText="All projects" />
        <ul className="divide-y divide-line border-y border-line">
          {featuredProjects().map((p) => <ProjectRow key={p.slug} project={p} />)}
        </ul>
      </section>

      {/* Services */}
      <section className="mt-16">
        <SectionHeading title="What I can build for you" href="/services" linkText="How I work" />
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.id} className="border-t border-line pt-4">
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-muted">{s.pitch}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Tools */}
      <section className="mt-16">
        <SectionHeading title="Tools I use" href="/about" linkText="About me" />
        <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              <p className="mt-1 text-muted">{g.items.join(', ')}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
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

      {/* Quick answers */}
      <section className="mt-16">
        <SectionHeading title="Quick answers" />
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {faqs.slice(0, 2).map((f) => (
            <li key={f.q}>
              <h3 className="font-display text-lg font-semibold">{f.q}</h3>
              <p className="mt-1 text-muted">{f.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <Cta />
    </Page>
  )
}
