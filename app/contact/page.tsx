import type { Metadata } from 'next'
import { site, whatsappLink } from '@/lib/site'
import { Page, PageHeader } from '@/components/Page'
import ContactForm from '@/components/ContactForm'
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, PinIcon, WhatsappIcon } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Hire ${site.name} or ask about a project. Reply ${site.replyTime}.`,
  alternates: { canonical: '/contact' },
}

export default async function Contact({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams
  const wa = whatsappLink()
  const links = [
    wa && { Icon: WhatsappIcon, label: 'WhatsApp (fastest)', text: 'Chat with me now', href: wa, external: true },
    { Icon: MailIcon, label: 'Email', text: site.email, href: `mailto:${site.email}` },
    { Icon: GithubIcon, label: 'GitHub', text: site.github.replace('https://', ''), href: site.github, external: true },
    site.linkedin && { Icon: LinkedinIcon, label: 'LinkedIn', text: site.linkedin.replace('https://', ''), href: site.linkedin, external: true },
    { Icon: DownloadIcon, label: 'CV', text: 'Download my CV (PDF)', href: site.resume, download: true },
  ].filter(Boolean) as { Icon: typeof MailIcon; label: string; text: string; href: string; external?: boolean; download?: boolean }[]

  return (
    <Page>
      <PageHeader title="Let's talk" subtitle={`Tell me what you need, whether that is a project or a role. I reply ${site.replyTime}.`} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {links.map(({ Icon, label, text, href, external, download }) => (
              <li key={label}>
                <a href={href} download={download || undefined} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="flex items-center gap-4 py-3.5 hover:text-accent">
                  <Icon className="shrink-0 text-accent" />
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block truncate font-medium">{text}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 py-3.5">
              <PinIcon className="shrink-0 text-accent" />
              <span>
                <span className="block text-sm text-muted">Based in</span>
                <span className="block font-medium">{site.location}</span>
              </span>
            </li>
          </ul>

          <h2 className="mt-8 font-display text-xl font-semibold">What happens next</h2>
          <ol className="mt-3 space-y-3 text-muted">
            <li><span className="font-semibold text-ink">1.</span> I read your message and reply {site.replyTime}.</li>
            <li><span className="font-semibold text-ink">2.</span> We talk through what you need.</li>
            <li><span className="font-semibold text-ink">3.</span> For a project, you get a written scope and a price before any work starts.</li>
          </ol>
        </div>

        <ContactForm defaultTopic={topic} />
      </div>
    </Page>
  )
}
