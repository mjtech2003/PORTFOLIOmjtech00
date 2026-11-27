import Link from 'next/link'
import { site, whatsappLink } from '@/lib/site'
import { ArrowRightIcon, DownloadIcon, MailIcon, WhatsappIcon } from './Icons'
import { btnOutline, btnWarm } from './Page'

// The closing call to action, repeated at the bottom of the main pages.
export default function Cta({ title = 'Have a project or a role in mind?' }: { title?: string }) {
  const wa = whatsappLink()
  return (
    <section className="mt-16 rounded-xl bg-rail px-6 py-9 text-rail-ink sm:px-10 sm:py-12">
      <h2 className="max-w-xl text-balance font-display text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-3 max-w-xl text-lg text-rail-muted">
        Tell me what you need. I reply {site.replyTime}, and you get a clear answer, not a sales pitch.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/contact" className={btnWarm}>Hire me <ArrowRightIcon width={18} height={18} /></Link>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btnOutline} border-white/25 text-white hover:border-white hover:text-white`}>
            <WhatsappIcon width={18} height={18} /> WhatsApp me
          </a>
        )}
        <a href={`mailto:${site.email}`} className={`${btnOutline} border-white/25 text-white hover:border-white hover:text-white`}>
          <MailIcon width={18} height={18} /> {site.email}
        </a>
        <a href={site.resume} download className={`${btnOutline} border-white/25 text-white hover:border-white hover:text-white`}>
          <DownloadIcon width={18} height={18} /> CV
        </a>
      </div>
    </section>
  )
}
